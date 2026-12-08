import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Camera, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { authorBio } from "@/data/book";

export function AuthorSection() {
  return (
    <section className="overflow-hidden bg-garden-paper py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-sunshine/40 blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[12rem_12rem_2rem_2rem] border-8 border-card bg-peach-pale shadow-lift">
            <div className="absolute inset-x-0 bottom-0 h-1/3 rounded-t-[50%] bg-leaf-pale" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-primary/15 bg-card shadow-soft"><Camera className="h-10 w-10 text-primary/50" aria-hidden="true" /></div>
              <p className="mt-6 font-display text-2xl font-medium text-primary">Summer Evans</p>
              <p className="mt-2 max-w-[210px] text-sm leading-6 text-muted-foreground">An authentic author portrait will be placed here when supplied.</p>
            </div>
          </div>
          <div className="absolute -bottom-5 left-1/2 flex w-max -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-5 py-3 font-display text-sm font-medium text-primary-foreground shadow-lift"><Heart className="h-4 w-4 text-secondary" />Author · Wellness practitioner · Mom</div>
        </Reveal>
        <div>
          <Reveal>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">The heart behind the book</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">Meet Summer Evans</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-7 space-y-5 text-lg leading-8 text-muted-foreground">
              {authorBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-leaf-pale px-4 py-2 text-sm font-bold text-primary"><BadgeCheck className="h-4 w-4" />Certified through the American Council of Hypnotist Examiners</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-sunshine-pale px-4 py-2 text-sm font-bold text-brown"><Users className="h-4 w-4" />Mom of two boys</span>
            </div>
            <blockquote className="mt-8 border-l-4 border-secondary pl-6 font-editorial text-2xl italic leading-relaxed text-brown">
              “Every child deserves tools for big feelings, and taking a different road from the pack is okay.”
            </blockquote>
            <Button asChild variant="soft" size="lg" className="mt-8"><Link to="/the-book">Discover her book <ArrowRight aria-hidden="true" /></Link></Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
