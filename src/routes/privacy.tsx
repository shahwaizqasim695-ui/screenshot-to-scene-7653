import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/shared/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => pageHead({ title: "Privacy Policy | The Seed Club", description: "Read the website privacy information for The Seed Club and Small Roots Press.", path: "/privacy" }),
});

function PrivacyPage() {
  return <><PageHero eyebrow="The fine print" title="Privacy Policy" description="Clear information about this website and your information." /><article className="mx-auto max-w-3xl px-5 py-16 leading-8 text-muted-foreground sm:px-8 sm:py-20">
    <p className="text-sm font-bold uppercase tracking-wider text-primary">Last updated: December 8, 2026</p>
    <h2 className="mt-10 font-display text-2xl font-semibold text-primary">Information you provide</h2><p className="mt-3">This website currently has no account registration, contact form, checkout, or newsletter signup. It does not ask you to submit personal information through the site.</p>
    <h2 className="mt-10 font-display text-2xl font-semibold text-primary">External services</h2><p className="mt-3">Fonts are loaded from Google Fonts, and the book artwork is delivered through the website’s content hosting. These providers may receive standard technical request information, such as an IP address and browser details, when those resources load.</p>
    <h2 className="mt-10 font-display text-2xl font-semibold text-primary">Future links and features</h2><p className="mt-3">If retailer, contact, or social links are added, those services will have their own privacy policies. This policy should be updated before any new data collection begins.</p>
    <h2 className="mt-10 font-display text-2xl font-semibold text-primary">Questions</h2><p className="mt-3">An official privacy contact has not yet been supplied. Contact information will be added to the Contact page when available.</p>
  </article></>;
}
