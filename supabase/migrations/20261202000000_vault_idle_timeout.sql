-- An open locked folder now stays open through an idle period (15 minutes after the last sign of
-- life) instead of 3, so switching tabs or windows doesn't lock it. The app locks it straight away
-- when the browser tab is closed, so reopening the site asks for the PIN again.
-- "PIN just checked" (no folder) keeps its short 3-minute window.
-- Run after 20261124060000_account_deactivation.sql.

create or replace function public.unlock_vault(pin text, folder uuid default null)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  session uuid := public.current_session_id();
  vault public.vaults;
begin
  if auth.uid() is null or session is null then
    raise exception 'Sign in first.' using errcode = '42501';
  end if;

  select * into vault from public.vaults where user_id = auth.uid() for update;
  if not found then
    return json_build_object('ok', false, 'error', 'no-pin');
  end if;
  if vault.blocked_until > now() then
    return json_build_object('ok', false, 'error', 'blocked', 'attemptsLeft', 0, 'blockedUntil', vault.blocked_until);
  end if;

  if public.pin_digest(vault.pin_salt, coalesce(pin, '')) = vault.pin_hash then
    update public.vaults set failed_attempts = 0, blocked_until = null where user_id = auth.uid();
    insert into public.vault_unlocks (user_id, session_id, folder_id, expires_at)
    values (auth.uid(), session, coalesce(folder, '00000000-0000-0000-0000-000000000000'), now() + case when folder is null then interval '3 minutes' else interval '15 minutes' end)
    on conflict (user_id, session_id, folder_id) do update set expires_at = excluded.expires_at;
    delete from public.vault_unlocks where user_id = auth.uid() and expires_at <= now();
    return json_build_object('ok', true);
  end if;

  update public.vaults
  set failed_attempts = failed_attempts + 1,
      blocked_until = case
        when failed_attempts + 1 >= 5
          then now() + least(interval '60 minutes', interval '1 minute' * power(2, failed_attempts + 1 - 5))
        else null
      end
  where user_id = auth.uid()
  returning * into vault;

  return json_build_object(
    'ok', false,
    'error', case when vault.blocked_until is not null then 'blocked' else 'wrong-pin' end,
    'attemptsLeft', greatest(0, 5 - vault.failed_attempts),
    'blockedUntil', vault.blocked_until
  );
end;
$$;

/** While a locked folder is open and the page is in view, the app calls this every minute. */
create or replace function public.keep_folder_open(folder uuid)
returns boolean
language sql
security definer
set search_path = ''
as $$
  with kept as (
    update public.vault_unlocks
    set expires_at = now() + interval '15 minutes'
    where user_id = auth.uid()
      and session_id = public.current_session_id()
      and folder_id = folder
      and expires_at > now()
    returning 1
  )
  select exists (select 1 from kept);
$$;
