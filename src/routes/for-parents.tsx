import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/shared/PageHero";
import { ParentBenefits } from "@/components/sections/ParentBenefits";
import { ParentGuide } from "@/components/sections/ParentGuide";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/for-parents")({
  component: ForParentsPage,
  head: () => pageHead({ title: "For Parents & Caregivers | The Seed Club", description: "Learn how to share The Seed Club with children, create small moments of connection, and make the 365-day journey fit your family.", path: "/for-parents" }),
});

function ForParentsPage() {
  return <><PageHero eyebrow="For parents & caregivers" title="Grow Alongside Your Little One" description="No special setup and no perfect routine—just a few minutes to read, listen, share, and breathe together." /><ParentBenefits /><ParentGuide /><FaqSection /><FinalCta /></>;
}
