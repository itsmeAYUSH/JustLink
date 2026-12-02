"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { APP_URL } from "@/lib/config";

const LINKS = [
  { href: "/#demo", label: "Demo" },
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
];

/** A solid white bar, with a three-colour line that fills as the page is read. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8);
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.scale = `${room > 0 ? Math.min(1, window.scrollY / room) : 0} 1`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white transition-[border-color] ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        <a href="/#top" aria-label="JustLink home" className="group justify-self-start py-2">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => (
            // An underline that grows from the left under the pointer.
            <a
              key={link.href}
              href={link.href}
              className="relative py-2.5 text-sm font-medium text-muted transition-[color] after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-[scale] after:duration-300 hover:text-ink hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <a href={APP_URL} className="btn btn-solid h-10 px-5">
            Open app
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-10 cursor-pointer place-items-center rounded-full md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        ref={progress}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-[3px] origin-left scale-x-0 bg-gradient-to-r from-primary via-secondary to-accent"
      />

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="shell absolute inset-x-0 top-full border-b border-line bg-white pb-4 md:hidden">
          {LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ animationDelay: `${index * 60}ms` }}
              className="block animate-rise border-t border-line py-4 text-lg font-semibold"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
