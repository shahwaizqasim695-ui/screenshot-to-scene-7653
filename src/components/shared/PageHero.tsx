import { GardenScene } from "@/components/illustrations/NatureScene";
import { Reveal } from "@/components/shared/Reveal";

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-garden-sky">
      <div className="mx-auto max-w-4xl px-5 pb-36 pt-20 text-center sm:px-8 sm:pb-40 sm:pt-24">
        <Reveal>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
          <h1 className="mt-5 text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-brown sm:text-xl">{description}</p>
        </Reveal>
      </div>
      <GardenScene simple className="absolute inset-x-0 bottom-0 -z-10 h-32 sm:h-40" />
    </section>
  );
}
