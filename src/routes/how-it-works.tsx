import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/shared/PageHero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ParentGuide } from "@/components/sections/ParentGuide";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  component: HowItWorksPage,
  head: () => pageHead({ title: "How It Works | The Seed Club", description: "Plant a Seed, Water It with Gratitude, and Give It Sunshine: discover The Seed Club’s simple daily family practice.", path: "/how-it-works" }),
});

function HowItWorksPage() {
  return <><PageHero eyebrow="Read. Share. Breathe." title="A Few Minutes. A Meaningful Moment." description="The Seed Club turns affirmations, gratitude, and calming breaths into an easy ritual children and grown-ups can share." /><HowItWorks /><ParentGuide /><FinalCta /></>;
}
