import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BookCover } from "@/components/book/BookCover";
import { Cloud } from "@/components/illustrations/NatureScene";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

export function FinalCta() {
  return (
    <section className="bg-cream px-5 py-20 sm:px-8 sm:py-24">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-[3rem] bg-secondary px-6 py-14 shadow-lift sm:px-12 lg:px-20">
          <Cloud className="animate-cloud absolute right-[8%] top-8 -z-10 w-36 opacity-70" />
          <Cloud className="animate-cloud-slow absolute bottom-10 left-[38%] -z-10 w-24 opacity-60" />
          <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-primary">Your next little moment starts here</p>
              <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-6xl">Every Little Seed Deserves a Chance to Grow.</h2>
              <p className="mt-6 text-xl leading-8 text-brown">Start planting little moments of kindness, courage, and calm today.</p>
              <Button asChild size="xl" className="mt-8"><Link to="/the-book" hash="cover-gallery">Get Your Copy of The Seed Club <ArrowRight aria-hidden="true" /></Link></Button>
              <p className="mt-4 text-sm font-bold text-primary">Explore the official cover while purchase details are being added.</p>
            </div>
            <BookCover className="max-w-[260px] rotate-3 lg:max-w-[290px]" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
