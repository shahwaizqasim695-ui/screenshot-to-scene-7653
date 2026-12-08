import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, MessageCircleQuestion, NotebookPen, Sun, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const guide = [
  { text: "Read the affirmation together.", Icon: BookOpen },
  { text: "Explore the explanation of why it helps.", Icon: MessageCircleQuestion },
  { text: "Try the gratitude prompt and Go Deeper activity.", Icon: NotebookPen },
  { text: "Practice the breathing or grounding exercise.", Icon: Sun },
  { text: "Read the optional For Grown-Ups notes.", Icon: UserRound },
];

export function ParentGuide() {
  return (
    <section className="bg-sky-pale py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <SectionHeading align="left" eyebrow="Make it your own" title="A Little Guidance for the Grown-Ups" description="You do not need a special setup or a perfect schedule. Simply open the book, share a moment, and let the conversation unfold naturally." />
          <div className="mt-7 rounded-[1.75rem] border border-primary/10 bg-card p-6 shadow-soft">
            <p className="font-display text-xl font-semibold text-primary">There is no falling behind.</p>
            <p className="mt-2 leading-7 text-muted-foreground">Skip days, repeat favorite pages, or start anywhere. The Seed Club is here to fit your family—not the other way around.</p>
          </div>
          <Button asChild size="lg" className="mt-7"><Link to="/the-book" hash="cover-gallery">Start Your Family’s Journey <ArrowRight aria-hidden="true" /></Link></Button>
        </Reveal>
        <div className="relative">
          <div className="absolute bottom-8 left-7 top-8 w-px bg-primary/20" />
          <div className="space-y-4">
            {guide.map((item, index) => (
              <Reveal key={item.text} delay={index * 0.06}>
                <div className="relative flex items-center gap-5 rounded-[1.5rem] border border-primary/10 bg-card p-5 pl-4 shadow-soft sm:p-6 sm:pl-5">
                  <div className="z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-leaf-pale text-primary ring-8 ring-sky-pale"><item.Icon className="h-6 w-6" aria-hidden="true" /></div>
                  <div><p className="text-xs font-extrabold uppercase tracking-widest text-brown">Step {index + 1}</p><p className="mt-1 font-display text-lg font-medium leading-6 text-primary">{item.text}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
