import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, Info, X } from "lucide-react";
import { useState } from "react";
import { bookArtwork } from "@/lib/book-assets";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const artwork = [
  { src: bookArtwork.front, label: "Front cover", alt: "Official front cover of The Seed Club by Summer Evans", wide: false },
  { src: bookArtwork.full, label: "Full wraparound cover", alt: "Full official front, spine, and back cover artwork for The Seed Club", wide: true },
  { src: bookArtwork.back, label: "Back cover", alt: "Official back cover describing The Seed, The Water, and The Sunshine", wide: false },
] as const;

export function BookPreview() {
  const [current, setCurrent] = useState(0);
  const reduceMotion = useReducedMotion();
  const item = artwork[current] ?? artwork[0];
  const move = (direction: number) => setCurrent((value) => (value + direction + artwork.length) % artwork.length);

  return (
    <section id="cover-gallery" className="scroll-mt-24 bg-peach-pale py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal><SectionHeading eyebrow="The official artwork" title="A Little Look Inside" description="Explore the book’s real cover artwork, from its sunny front cover to the helpful guide for grown-ups on the back." /></Reveal>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-[2.5rem] border border-primary/10 bg-garden-paper p-6 shadow-soft sm:min-h-[560px] sm:p-12">
            <AnimatePresence mode="wait">
              <motion.img
                key={item.src}
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className={cn("max-h-[480px] w-auto max-w-full rounded-lg object-contain shadow-book", item.wide ? "max-h-[360px]" : "max-h-[480px]")}
                initial={reduceMotion ? false : { opacity: 0, x: 24, rotateY: -4 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
              />
            </AnimatePresence>
            <button onClick={() => move(-1)} aria-label="Previous cover view" className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-card text-primary shadow-soft transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" /></button>
            <button onClick={() => move(1)} aria-label="Next cover view" className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-card text-primary shadow-soft transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ring"><ArrowRight aria-hidden="true" /></button>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">Cover gallery · {current + 1} of {artwork.length}</p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-primary">{item.label}</h3>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">Every color and detail comes directly from the official cover—an invitation into the warm, natural world of The Seed Club.</p>
            <div className="mt-7 flex flex-wrap gap-2" aria-label="Choose a cover view">
              {artwork.map((entry, index) => (
                <button key={entry.label} onClick={() => setCurrent(index)} aria-pressed={current === index} className={cn("rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-ring", current === index ? "border-primary bg-primary text-primary-foreground" : "border-primary/15 bg-card text-primary hover:bg-leaf-pale")}>{entry.label}</button>
              ))}
            </div>
            <Dialog.Root>
              <Dialog.Trigger asChild><Button variant="soft" size="lg" className="mt-7"><Expand aria-hidden="true" />View full cover</Button></Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[70] bg-primary/75 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-[80] max-h-[92vh] w-[94vw] max-w-6xl -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-3xl bg-cream p-4 shadow-lift focus:outline-none sm:p-7">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div><Dialog.Title className="font-display text-2xl font-semibold text-primary">The Seed Club · Full cover</Dialog.Title><Dialog.Description className="mt-1 text-muted-foreground">The official front, spine, and back cover artwork.</Dialog.Description></div>
                    <Dialog.Close className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-leaf-pale text-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring" aria-label="Close full cover"><X aria-hidden="true" /></Dialog.Close>
                  </div>
                  <img src={bookArtwork.full} alt="The complete official cover artwork for The Seed Club" className="w-full rounded-xl" />
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
            <div className="mt-8 flex gap-3 rounded-2xl border border-primary/10 bg-card/70 p-4 text-sm leading-6 text-muted-foreground">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <p>Authentic interior page previews will be added after the official book PDF is supplied. No sample pages have been invented.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
