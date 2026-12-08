import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { BookIntro } from "@/components/sections/BookIntro";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { GrowthJourney } from "@/components/sections/GrowthJourney";
import { BookPreview } from "@/components/sections/BookPreview";
import { ParentBenefits } from "@/components/sections/ParentBenefits";
import { AuthorSection } from "@/components/sections/AuthorSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { ParentGuide } from "@/components/sections/ParentGuide";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageHead } from "@/lib/seo";

const description = "Discover The Seed Club by Summer Evans, a 365-day journey of affirmations, gratitude, and calming breaths for children ages 6–12 and their grown-ups.";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    ...pageHead({ title: "The Seed Club | Planting Kindness, Courage & Calm — Summer Evans", description, path: "/" }),
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Book",
        name: "The Seed Club: A Year of Planting Kindness, Courage and Calm",
        author: { "@type": "Person", name: "Summer Evans" },
        publisher: { "@type": "Organization", name: "Small Roots Press" },
        isbn: "9780733426094",
        description,
      }),
    }],
  }),
});

function HomePage() {
  return (
    <>
      <Hero />
      <BookIntro />
      <HowItWorks />
      <GrowthJourney />
      <BookPreview />
      <ParentBenefits />
      <AuthorSection />
      <MissionSection />
      <ParentGuide />
      <FaqSection />
      <FinalCta />
    </>
  );
}
