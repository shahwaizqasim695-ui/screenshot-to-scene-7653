import { ThemeIllustration } from "@/components/illustrations/ThemeIllustration";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { themes } from "@/data/book";

const palette = {
  leaf: "bg-leaf-pale",
  peach: "bg-peach-pale",
  sky: "bg-sky-pale",
  sunshine: "bg-sunshine-pale",
};

export function GrowthJourney() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 text-primary-foreground sm:py-28">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[60px] border-primary-foreground/5" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.22em] text-secondary">The 12-month growth journey</p>
            <h2 className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">12 Parts. 365 Days.<br />A Whole Lot of Growing.</h2>
            <p className="mt-5 text-lg leading-8 text-primary-foreground/75">Follow the year’s themes in order, or open to the part that meets your family where you are.</p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {themes.map((theme, index) => (
            <Reveal key={theme.part} delay={(index % 4) * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-card text-card-foreground shadow-soft transition-transform duration-300 hover:-translate-y-1.5">
                <div className={`relative px-6 pt-5 ${palette[theme.palette]}`}>
                  <span className="absolute left-5 top-5 font-display text-xs font-semibold uppercase tracking-widest text-primary">Part {String(theme.part).padStart(2, "0")}</span>
                  <ThemeIllustration part={theme.part} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-extrabold uppercase tracking-wider text-brown">{theme.days}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-primary">{theme.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{theme.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
