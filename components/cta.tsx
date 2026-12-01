import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/reveal";
import { APP_URL } from "@/lib/config";

/** The page's boldest block of colour: indigo, with teal light and coral shapes. */
export function CTA() {
  return (
    <section className="shell pb-16 sm:pb-24">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-primary px-6 py-24 text-center text-white sm:py-32">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="orb -bottom-48 -left-24 size-[32rem] animate-drift" style={{ "--orb": "rgb(13 148 136 / 0.95)" } as CSSProperties} />
            <div className="orb -top-52 -right-24 size-[30rem] animate-drift-slow" style={{ "--orb": "rgb(255 122 89 / 0.8)" } as CSSProperties} />
            {/* A coral disc, a ring and a tile, drifting at their own pace. */}
            <span className="absolute top-12 left-[9%] size-10 animate-float rounded-full bg-accent sm:size-16" />
            <span className="absolute right-[10%] bottom-12 size-16 animate-float rounded-full border-[10px] border-white/25 [animation-delay:-2s] sm:size-28 sm:border-[16px]" />
            <span className="absolute top-16 right-[18%] hidden animate-float [animation-delay:-4s] sm:block">
              <span className="block size-12 animate-spin-slow rounded-2xl bg-white/20" />
            </span>
            <span className="absolute bottom-16 left-[18%] hidden size-6 animate-float rounded-full bg-white/40 [animation-delay:-3s] sm:block" />
          </div>

          <h2 className="heading">Your links, finally tidy.</h2>
          <a href={APP_URL} className="btn btn-white group mt-10 px-8">
            Start free
            <ArrowRight className="size-4 text-primary transition-[translate] group-hover:translate-x-1" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
