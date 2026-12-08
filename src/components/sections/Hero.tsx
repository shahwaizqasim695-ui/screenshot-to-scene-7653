import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, BookOpen, Sparkles, Users } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { BookCover } from "@/components/book/BookCover";
import { Butterfly, Cloud, GardenScene } from "@/components/illustrations/NatureScene";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const entrance = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-garden-sky">
      <Cloud className="animate-cloud absolute left-[4%] top-[8%] -z-10 w-28 opacity-80 sm:w-40" />
      <Cloud className="animate-cloud-slow absolute right-[8%] top-[13%] -z-10 w-24 opacity-70 sm:w-32" />
      <Butterfly className="absolute right-[45%] top-[13%] hidden w-10 rotate-12 lg:block" />
      <GardenScene className="absolute inset-x-0 bottom-0 -z-10 h-[29%] min-h-44" />

      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-56 pt-14 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-4 lg:pb-48 lg:pt-16 xl:min-h-[calc(100svh-5rem)]">
        <div className="relative z-10 max-w-3xl">
          <motion.div {...entrance(0.05)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/75 px-4 py-2 font-display text-sm font-medium text-primary shadow-soft backdrop-blur">
            <Sparkles className="h-4 w-4 text-leaf" aria-hidden="true" /> A year of growing together
          </motion.div>
          <motion.h1 {...entrance(0.12)} className="text-balance font-display text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.035em] text-primary sm:text-7xl lg:text-[4.8rem] xl:text-[5.6rem]">
            Little Seeds.<br />Big Hearts.<br /><span className="font-editorial font-medium italic tracking-[-0.045em] text-brown">A Brighter Tomorrow.</span>
          </motion.h1>
          <motion.p {...entrance(0.2)} className="mt-7 font-display text-xl font-medium leading-8 text-primary sm:text-2xl">
            365 Days of Planting Kindness, Courage and Calm.
          </motion.p>
          <motion.p {...entrance(0.26)} className="mt-4 max-w-xl text-pretty text-lg leading-8 text-brown">
            An uplifting daily journey for children and their grown-ups, filled with affirmations, gratitude prompts, and calming breaths to help little hearts grow.
          </motion.p>
          <motion.div {...entrance(0.33)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <Link to="/the-book">Discover The Book <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild variant="soft" size="xl">
              <Link to="/how-it-works">Explore the Journey <ArrowDownRight aria-hidden="true" /></Link>
            </Button>
          </motion.div>
          <motion.div {...entrance(0.4)} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold text-primary">
            <span className="inline-flex items-center gap-2"><Users className="h-4 w-4" aria-hidden="true" />For children ages 6–12</span>
            <span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4" aria-hidden="true" />By Summer Evans</span>
          </motion.div>
        </div>

        <motion.div
          className="relative z-10 mx-auto w-full max-w-[460px] lg:max-w-none"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <BookCover priority className="max-w-[320px] sm:max-w-[370px] lg:max-w-[390px]" />
          <motion.div animate={reduceMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -right-1 top-[8%] rounded-2xl border border-primary/10 bg-card/95 px-4 py-3 shadow-lift backdrop-blur sm:-right-4 lg:right-0">
            <p className="font-display text-2xl font-semibold text-primary">365</p>
            <p className="text-xs font-bold uppercase tracking-wider text-brown">daily moments</p>
          </motion.div>
          <div className="absolute -left-1 bottom-[10%] rounded-2xl border border-primary/10 bg-card/95 px-4 py-3 shadow-lift backdrop-blur sm:-left-5 lg:left-0">
            <p className="font-display text-sm font-medium text-primary">Read. Share. Breathe.</p>
            <p className="mt-1 text-xs font-bold text-brown">Just a few minutes a day</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
