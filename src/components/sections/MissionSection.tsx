import { Heart } from "lucide-react";
import { SproutIcon } from "@/components/brand/Logo";
import { Reveal } from "@/components/shared/Reveal";
import { mission } from "@/data/book";

export function MissionSection() {
  return (
    <section className="bg-mission relative isolate overflow-hidden py-24 text-primary-foreground sm:py-32">
      <div className="absolute -left-20 -top-20 -z-10 h-80 w-80 rounded-full border-[55px] border-primary-foreground/5" />
      <div className="absolute -bottom-28 -right-20 -z-10 h-96 w-96 rounded-full bg-leaf/15 blur-2xl" />
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="mx-auto flex w-max items-center gap-3 rounded-full border border-primary-foreground/15 bg-primary-foreground/5 px-5 py-2 font-display text-sm font-medium uppercase tracking-[0.22em]"><Heart className="h-4 w-4 text-secondary" />Our Mission</div>
          <blockquote className="mt-10 text-balance font-editorial text-4xl italic leading-[1.25] sm:text-5xl lg:text-6xl">“{mission}”</blockquote>
          <div className="mx-auto mt-10 h-px w-24 bg-secondary/70" />
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-primary-foreground/70">Small moments of kindness, courage, and calm can ripple outward—from one child, to one family, to a more loving world.</p>
          <SproutIcon className="mx-auto mt-8 h-14 w-14" />
        </Reveal>
      </div>
    </section>
  );
}
