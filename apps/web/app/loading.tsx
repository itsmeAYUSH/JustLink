import { LogoLoader } from "@/components/logo-loader";

/** What shows while a page loads: the logo curling into a ring and back. */
export default function Loading() {
  return (
    <div className="grid min-h-dvh flex-1 place-items-center">
      <LogoLoader className="size-16" />
    </div>
  );
}
