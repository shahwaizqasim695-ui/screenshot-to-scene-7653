import { Droplets, Sprout, Sun } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { practices } from "@/data/book";

const stepDetails = [
  { label: "Plant a Seed", action: "Read the daily affirmation together.", Icon: Sprout, color: "bg-leaf-pale text-primary" },
  { label: "Water It with Gratitude", action: "Answer a gratitude prompt and try the Go Deeper activity.", Icon: Droplets, color: "bg-sky-pale text-primary" },
  { label: "Give It Sunshine", action: "Practice a breathing or grounding exercise.", Icon: Sun, color: "bg-sunshine-pale text-brown" },
];

function GrowingPlant() {
  return (
    <svg viewBox="0 0 680 155" className="mx-auto mt-12 w-full max-w-3xl" fill="none" aria-hidden="true">
      <path d="M65 122C215 107 444 132 615 112" stroke="var(--brown)" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 14" />
      <ellipse cx="90" cy="117" rx="20" ry="12" fill="var(--brown)" />
      <path d="M329 120V88M329 102C315 101 308 92 310 82C322 82 330 90 329 102ZM330 96C332 84 342 79 351 82C349 93 341 98 330 96Z" fill="var(--leaf)" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M570 116V42M570 73C545 72 534 58 537 43C555 43 569 54 570 73ZM571 60C575 40 591 32 607 38C603 55 590 64 571 60Z" fill="var(--leaf)" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M557 117C564 107 579 107 586 117" stroke="var(--brown)" strokeWidth="5" strokeLinecap="round" />
      <g fill="var(--sunshine)"><circle cx="92" cy="47" r="6" /><circle cx="337" cy="40" r="7" /><circle cx="630" cy="41" r="8" /></g>
    </svg>
  );
}

export function HowItWorks() {
  return (
    <section className="bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal><SectionHeading eyebrow="The daily rhythm" title="Three Little Practices. One Beautiful Journey." description="A simple, repeatable rhythm gives families a gentle way to connect without adding pressure to the day." /></Reveal>
        <GrowingPlant />
        <div className="relative mt-10 grid gap-5 lg:grid-cols-3">
          {stepDetails.map((step, index) => (
            <Reveal key={step.label} delay={index * 0.1}>
              <article className="relative h-full rounded-[2rem] border border-primary/10 bg-card p-7 shadow-soft sm:p-8">
                <div className="flex items-center justify-between">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.color}`}><step.Icon className="h-7 w-7" aria-hidden="true" /></div>
                  <span className="font-editorial text-5xl italic text-primary/20">0{index + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold leading-tight text-primary">{step.label}</h3>
                <p className="mt-3 text-lg leading-7 text-muted-foreground">{step.action}</p>
                <p className="mt-5 border-t border-primary/10 pt-4 text-sm font-bold uppercase tracking-wide text-brown">{practices[index]?.name}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-12 max-w-3xl text-center">
          <p className="font-editorial text-2xl italic leading-relaxed text-brown">“Each day takes just a few minutes. Read together, share a thought, take a breath, and let little moments become meaningful memories.”</p>
        </Reveal>
      </div>
    </section>
  );
}
