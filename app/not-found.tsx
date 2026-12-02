import type { Metadata } from "next";
import { LogoMark } from "@/components/logo";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <LogoMark className="mx-auto size-14" />
        <h1 className="heading mt-8">This link went missing.</h1>
        <p className="mt-3 text-muted">The page you wanted isn’t here.</p>
        <a href="/" className="btn btn-solid mt-8">Back home</a>
      </div>
    </main>
  );
}
