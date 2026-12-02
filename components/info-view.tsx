import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { CONTACT_EMAIL } from "@/lib/config";
import { INFO_PAGES, shortTitle, type InfoPage } from "@/lib/content";

/** An information page: a title, an intro, sections, and links to the other pages in its group. */
export function InfoView({ page }: { page: InfoPage }) {
  const related = INFO_PAGES.filter((other) => other.group === page.group);

  return (
    <>
      <Navbar />
      <main className="shell py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">{page.group}</p>
            <nav aria-label={page.group} className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {related.map((other) => (
                <a
                  key={other.slug}
                  href={`/${other.slug}`}
                  aria-current={other.slug === page.slug ? "page" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors lg:rounded-xl ${
                    other.slug === page.slug ? "bg-primary-soft text-primary" : "text-muted hover:bg-soft hover:text-ink"
                  }`}
                >
                  {shortTitle(other)}
                </a>
              ))}
            </nav>
          </aside>

          <article className="max-w-3xl">
            <h1 className="heading">{page.title}</h1>
            <p className="mt-3 text-sm text-muted">Last updated {page.updated}</p>
            <p className="mt-8 text-lg leading-relaxed text-ink/80">{page.intro}</p>

            <div className="mt-4">
              {page.sections.map((section) => (
                <section key={section.heading} aria-labelledby={`s-${page.slug}-${section.heading}`}>
                  <h2 id={`s-${page.slug}-${section.heading}`} className="mt-10 text-xl">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-primary">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {page.contact && (
              <div className="mt-14 rounded-3xl bg-primary-soft p-6 sm:p-8">
                <h2 className="text-xl">Contact</h2>
                <p className="mt-2 text-muted">
                  {CONTACT_EMAIL ? "Write to us and we will reply as soon as we can." : "Contact details will be listed here soon."}
                </p>
                {CONTACT_EMAIL && (
                  <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-solid mt-5">
                    {CONTACT_EMAIL}
                  </a>
                )}
              </div>
            )}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
