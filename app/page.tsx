import { BookingSection } from "@/components/sections/BookingSection";
import { ComingToLife } from "@/components/sections/ComingToLife";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <a
        href="#book"
        className="bg-orange text-navy sr-only z-[70] rounded-full px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to court booking
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <BookingSection />
        <Experience />
        <ComingToLife />
        <Visit />
      </main>
      <SiteFooter />
    </>
  );
}
