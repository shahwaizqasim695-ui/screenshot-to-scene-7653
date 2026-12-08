import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/shared/PageHero";
import { BookIntro } from "@/components/sections/BookIntro";
import { BookPreview } from "@/components/sections/BookPreview";
import { PurchasePanel } from "@/components/book/PurchasePanel";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/the-book")({
  component: TheBookPage,
  head: () => pageHead({ title: "The Book | The Seed Club by Summer Evans", description: "Meet The Seed Club: 365 days of affirmations, gratitude prompts, calming breaths, and thoughtful activities for children ages 6–12.", path: "/the-book" }),
});

function TheBookPage() {
  return <><PageHero eyebrow="The featured book" title="A Year of Little Moments That Matter" description="Discover the official artwork, the three daily practices, and the warm world of The Seed Club by Summer Evans." /><BookIntro /><BookPreview /><PurchasePanel /></>;
}
