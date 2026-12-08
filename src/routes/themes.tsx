import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/shared/PageHero";
import { GrowthJourney } from "@/components/sections/GrowthJourney";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/themes")({
  component: ThemesPage,
  head: () => pageHead({ title: "Explore the 12 Themes | The Seed Club", description: "Explore all 12 parts and 365 days of The Seed Club, from Fresh Starts and Courage to Big Feelings, Gratitude & Family, and Giving.", path: "/themes" }),
});

function ThemesPage() {
  return <><PageHero eyebrow="A garden of ideas" title="A New Theme to Grow Each Month" description="Twelve parts guide families through a year of kindness, courage, curiosity, calm, connection, gratitude, and more." /><GrowthJourney /><FinalCta /></>;
}
