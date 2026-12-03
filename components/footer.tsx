import { BigName } from "@/components/big-name";
import { Logo } from "@/components/logo";
import { APP_URL, AUTHOR_URL } from "@/lib/config";
import { INFO_PAGES, shortTitle } from "@/lib/content";
import { TAGLINE } from "@/lib/seo";

const pagesOf = (slugs: string[]) =>
  slugs.flatMap((slug) => {
    const page = INFO_PAGES.find((p) => p.slug === slug);
    return page ? [{ href: `/${slug}`, label: shortTitle(page) }] : [];
  });

const GROUPS = [
  {
    title: "Product",
    links: [
      { href: "/#demo", label: "Demo" },
      { href: "/#features", label: "Features" },
      { href: "/#faq", label: "FAQ" },
      { href: APP_URL, label: "Open app" },
    ],
  },
  { title: "Company", links: pagesOf(["about", "contact", "security"]) },
  { title: "Legal", links: pagesOf(["privacy", "terms", "cookies", "acceptable-use"]) },
];

/** `credit` adds the "Built by" line; only the landing page asks for it, the info pages leave it off. */
export function Footer({ credit = false }: { credit?: boolean }) {
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="shell grid gap-10 py-12 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="sm:col-span-3 lg:col-span-1">
          <a href="/#top" aria-label="Back to top" className="group inline-block py-2">
            <Logo />
          </a>
          <p className="mt-3 max-w-xs text-sm text-muted">{TAGLINE}</p>
        </div>
        {GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-xs font-semibold tracking-wider text-muted uppercase">{group.title}</h2>
            <ul className="mt-3 space-y-1">
              {group.links.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="inline-block py-1.5 text-sm font-medium text-ink/80 transition-[color] hover:text-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line py-5 text-sm text-muted">
        <p>© {new Date().getFullYear()} JustLink. All rights reserved.</p>
        {credit && (
          <p>
            Built by{" "}
            <a
              href={AUTHOR_URL}
              target="_blank"
              rel="noopener"
              className="font-medium text-ink/80 transition-[color] hover:text-primary"
            >
              ayushsagar
            </a>
          </p>
        )}
      </div>

      {/* The last thing on the page, standing on its bottom edge. */}
      <div className="shell name-track pt-2">
        <BigName />
      </div>
    </footer>
  );
}
