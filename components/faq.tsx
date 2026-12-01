"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const FAQS = [
  { q: "Can I bring my bookmarks?", a: "Yes, from the major browsers, Raindrop, Pocket, linkding or a list of URLs." },
  { q: "How private are locked folders?", a: "The database hides them until you enter your PIN. It isn’t encryption." },
  { q: "Do I need the extension?", a: "No. It just makes saving quicker in Chrome and Edge." },
  { q: "Can I take my links out?", a: "Any time, as HTML or JSON." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="shell py-24 sm:py-32 lg:py-40">
      {/* Heading in the first third, questions in the rest. */}
      <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
        <Reveal>
          <h2 className="heading">
            Questions<span className="text-accent">?</span>
          </h2>
        </Reveal>

        <div className="space-y-3 lg:col-span-2">
          {FAQS.map((faq, i) => {
            const expanded = open === i;
            return (
              <Reveal key={faq.q} delay={i * 80}>
                <div
                  className={`rounded-3xl border transition-[background-color,border-color] duration-300 ${
                    expanded ? "border-transparent bg-primary-soft" : "border-line hover:border-primary/50"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={expanded}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(expanded ? null : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-3xl py-5 pr-4 pl-6 text-left text-base font-semibold sm:text-lg"
                    >
                      {faq.q}
                      <span
                        className={`grid size-10 shrink-0 place-items-center rounded-full transition-[background-color,color,rotate] duration-300 ${
                          expanded ? "rotate-45 bg-primary text-white" : "bg-primary-soft text-primary"
                        }`}
                      >
                        <Plus aria-hidden="true" className="size-5" />
                      </span>
                    </button>
                  </h3>
                  {/* Grid rows animate from nothing to the answer's own height. */}
                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    inert={!expanded}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-lg px-6 pb-6 text-muted">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
