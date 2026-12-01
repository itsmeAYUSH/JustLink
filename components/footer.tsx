import { BigName } from "@/components/big-name";
import { Logo } from "@/components/logo";
import { APP_URL } from "@/lib/config";

const LINKS = [
  { href: "#demo", label: "Demo" },
  { href: "#features", label: "Features" },
  { href: "#faq", label: "FAQ" },
  { href: APP_URL, label: "Open app" },
];

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="shell flex flex-col items-center gap-6 py-12 md:grid md:grid-cols-[1fr_auto_1fr]">
        <a href="#top" aria-label="Back to top" className="group justify-self-start py-2">
          <Logo />
        </a>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-10">
          {LINKS.map((link) => (
            <a key={link.label} href={link.href} className="min-w-10 py-2.5 text-center text-sm font-medium text-muted transition-[color] hover:text-primary">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="justify-self-end text-sm text-muted">© {new Date().getFullYear()} JustLink</p>
      </div>

      {/* The last thing on the page, standing on its bottom edge. */}
      <div className="shell name-track pt-2">
        <BigName />
      </div>
    </footer>
  );
}
