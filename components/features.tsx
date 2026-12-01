import { Download, Link2, Lock, Search, Share2, Trash2 } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const TONES = {
  primary: { card: "bg-primary-soft", icon: "text-primary", ring: "hover:shadow-primary/25" },
  secondary: { card: "bg-secondary-soft", icon: "text-secondary-ink", ring: "hover:shadow-secondary/25" },
  accent: { card: "bg-accent-soft", icon: "text-accent-ink", ring: "hover:shadow-accent/30" },
};

/** In three columns, no colour sits beside or above itself. */
const FEATURES: { icon: typeof Search; title: string; text: string; tone: keyof typeof TONES }[] = [
  { icon: Search, title: "Search", text: "Words, phrases and #tags.", tone: "primary" },
  { icon: Lock, title: "Locked folders", text: "Private links behind a PIN.", tone: "accent" },
  { icon: Link2, title: "Clean links", text: "No tracking junk or duplicates.", tone: "secondary" },
  { icon: Share2, title: "Sharing", text: "One read-only link per folder.", tone: "secondary" },
  { icon: Download, title: "Import", text: "Bring your bookmarks with you.", tone: "primary" },
  { icon: Trash2, title: "Trash", text: "Seven days to change your mind.", tone: "accent" },
];

export function Features() {
  return (
    <section id="features" className="shell py-24 sm:py-32 lg:py-40">
      <Reveal>
        <h2 className="heading max-w-md">
          Only what you need<span className="text-secondary">.</span>
        </h2>
      </Reveal>

      <ul className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-6 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, text, tone }, i) => (
          <li key={title}>
            <Reveal delay={(i % 3) * 110} className="h-full">
              <div
                className={`group h-full rounded-3xl p-5 transition-[translate,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-8 ${TONES[tone].card} ${TONES[tone].ring}`}
              >
                {/* The icon bobs gently, each a little out of step, and tips over on hover. */}
                <span className="block w-fit animate-float" style={{ animationDelay: `${i * -0.9}s` }}>
                  <span
                    className={`grid size-12 place-items-center rounded-2xl bg-white shadow-sm transition-[rotate,scale] duration-300 group-hover:scale-110 group-hover:-rotate-12 sm:size-14 ${TONES[tone].icon}`}
                  >
                    <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </span>
                <h3 className="mt-6 text-base sm:mt-10 sm:text-xl">{title}</h3>
                <p className="mt-2 text-sm text-muted sm:text-base">{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
