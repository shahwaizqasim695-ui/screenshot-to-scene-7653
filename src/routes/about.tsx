import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/shared/PageHero";
import { AuthorSection } from "@/components/sections/AuthorSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => pageHead({ title: "Meet Summer Evans | Author of The Seed Club", description: "Meet Summer Evans, the author and mom behind The Seed Club, and discover the mission of helping little humans grow up more whole.", path: "/about" }),
});

function AboutPage() {
  return <><PageHero eyebrow="Author & founder" title="Written by a Mom, for Little Humans Everywhere" description="Summer Evans created The Seed Club to share practical, gentle ways for children to grow kindness, courage, and calm early in life." /><AuthorSection /><MissionSection /><FinalCta /></>;
}
