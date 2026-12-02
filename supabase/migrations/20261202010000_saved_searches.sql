-- Saved searches: a search (words, #tag, section or folder) kept under a name in the sidebar.
-- Run after 20261202000000_vault_idle_timeout.sql.

create table if not exists public.saved_searches (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name          text not null check (char_length(btrim(name)) between 1 and 60),
  q             text not null default '' check (char_length(q) <= 200),
  tag           text check (tag is null or char_length(tag) <= 40),
  scope         text not null default 'all' check (scope in ('all', 'favorites', 'unsorted', 'archived', 'trash', 'broken')),
  -- A search inside one folder goes when the folder does.
  collection_id uuid references public.collections (id) on delete cascade,
  created_at    timestamptz not null default now()
);

create index if not exists saved_searches_user_id_idx on public.saved_searches (user_id, created_at);

alter table public.saved_searches enable row level security;

drop policy if exists "Users manage their own saved searches" on public.saved_searches;
create policy "Users manage their own saved searches"
  on public.saved_searches for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and (
      collection_id is null
      or exists (select 1 from public.collections c where c.id = collection_id and c.user_id = (select auth.uid()))
    )
  );

-- A switched-off account reaches none of its data (see 20261124060000_account_deactivation.sql).
drop policy if exists "Only active accounts" on public.saved_searches;
create policy "Only active accounts"
  on public.saved_searches as restrictive for all
  to authenticated
  using ((select public.account_is_active()))
  with check ((select public.account_is_active()));
