import { Droplets, NotebookPen, Sprout, Sun } from "lucide-react";
import { BookCover } from "@/components/book/BookCover";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { practices } from "@/data/book";

const styles = {
  leaf: { wrapper: "bg-leaf-pale", icon: "bg-primary text-primary-foreground", Icon: Sprout },
  sky: { wrapper: "bg-sky-pale", icon: "bg-sky text-primary", Icon: Droplets },
  sunshine: { wrapper: "bg-sunshine-pale", icon: "bg-sunshine text-brown", Icon: Sun },
};

export function BookIntro() {
  return (
    <section className="bg-garden-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal><SectionHeading eyebrow="A small ritual with room to grow" title="Meet The Seed Club" description="More than a book, The Seed Club is a year-long invitation to grow together, one small moment at a time." /></Reveal>
        <div className="mt-16 grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="relative">
            <div className="absolute inset-10 -z-0 rounded-full bg-peach/35 blur-3xl" />
            <BookCover className="relative max-w-[320px]" />
            <div className="mx-auto mt-10 flex max-w-sm flex-wrap justify-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-peach-pale px-4 py-2 text-sm font-bold text-brown"><NotebookPen className="h-4 w-4" />Go Deeper activities</span>
              <span className="rounded-full bg-leaf-pale px-4 py-2 text-sm font-bold text-primary">For Grown-Ups notes</span>
            </div>
          </Reveal>
          <div className="space-y-5">
            {practices.map((practice, index) => {
              const style = styles[practice.color];
              const Icon = style.Icon;
              return (
                <Reveal key={practice.name} delay={index * 0.08}>
                  <article className={`group grid gap-5 rounded-[2rem] p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:grid-cols-[auto_1fr] sm:p-8 ${style.wrapper}`}>
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${style.icon}`}><Icon className="h-8 w-8" aria-hidden="true" /></div>
                    <div>
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-brown">{practice.name}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-primary">{practice.title}</h3>
                      <p className="mt-2 text-lg leading-7 text-muted-foreground">{practice.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
