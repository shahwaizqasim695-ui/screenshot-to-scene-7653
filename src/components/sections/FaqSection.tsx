import { MessageCircleQuestion } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/shared/Reveal";
import { faqs } from "@/data/book";

export function FaqSection() {
  return (
    <section className="bg-cream py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sunshine text-brown"><MessageCircleQuestion className="h-7 w-7" aria-hidden="true" /></div>
            <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">A few good questions</p>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold leading-tight text-primary sm:text-5xl">Before You Begin</h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-muted-foreground">Everything you need to know about sharing The Seed Club with your family.</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <Accordion type="single" collapsible className="rounded-[2rem] border border-primary/10 bg-card px-6 shadow-soft sm:px-8">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`} className="border-primary/10">
                <AccordionTrigger className="py-6 font-display text-lg font-medium leading-6 text-primary no-underline hover:no-underline sm:text-xl">{faq.question}</AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-7 text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
