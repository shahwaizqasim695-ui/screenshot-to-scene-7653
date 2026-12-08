import { Check, Clock3, Coffee, Car, MoonStar } from "lucide-react";
import { FamilyIllustration } from "@/components/illustrations/FamilyIllustration";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { parentBenefits } from "@/data/book";

export function ParentBenefits() {
  return (
    <section className="bg-cream py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="absolute inset-12 rounded-full bg-sunshine/25 blur-3xl" />
          <FamilyIllustration />
          <div className="relative mx-auto -mt-3 flex max-w-md flex-wrap justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-sunshine-pale px-4 py-2 text-sm font-bold text-brown"><Coffee className="h-4 w-4" />At breakfast</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-pale px-4 py-2 text-sm font-bold text-primary"><Car className="h-4 w-4" />In the car</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-peach-pale px-4 py-2 text-sm font-bold text-brown"><MoonStar className="h-4 w-4" />At bedtime</span>
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal><SectionHeading align="left" eyebrow="For the grown-ups, too" title="Growing Together, One Day at a Time." description="The Seed Club turns a few spare minutes into a shared pause—an opportunity to listen, talk, and grow alongside your child." /></Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {parentBenefits.map((benefit, index) => (
              <Reveal key={benefit} delay={index * 0.04}>
                <div className="flex h-full gap-3 rounded-2xl bg-card p-4 shadow-soft">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-pale text-primary"><Check className="h-4 w-4" aria-hidden="true" /></span>
                  <p className="font-bold leading-6 text-foreground">{benefit}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-7 flex items-center gap-3 rounded-2xl border border-primary/10 bg-leaf-pale p-5 text-primary">
            <Clock3 className="h-6 w-6 shrink-0" aria-hidden="true" /><p className="font-display text-lg font-medium">No long setup. No perfect routine. Just a few minutes together.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
