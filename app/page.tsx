import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Showcase } from "@/components/showcase";
import { Features } from "@/components/features";
import { FAQ } from "@/components/faq";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      {/* Keeps the soft glows that spill past the edges from scrolling a phone sideways. */}
      <main className="overflow-x-clip">
        <Hero />
        <Showcase />
        <Features />
        <FAQ />
        <CTA />
      </main>
      <Footer credit />
    </>
  );
}
