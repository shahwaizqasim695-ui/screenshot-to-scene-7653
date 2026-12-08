import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/shared/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  component: DisclaimerPage,
  head: () => pageHead({ title: "Disclaimer | The Seed Club", description: "Important information about the educational and reflective activities in The Seed Club and on this website.", path: "/disclaimer" }),
});

function DisclaimerPage() {
  return <><PageHero eyebrow="A caring note" title="Disclaimer" description="The Seed Club is a shared reading and reflection experience, not professional health care." /><article className="mx-auto max-w-3xl px-5 py-16 leading-8 text-muted-foreground sm:px-8 sm:py-20">
    <h2 className="font-display text-2xl font-semibold text-primary">Educational and reflective use</h2><p className="mt-3">The affirmations, gratitude prompts, breathing exercises, grounding activities, and grown-up notes are intended for general educational and reflective use by children and their caregivers.</p>
    <h2 className="mt-10 font-display text-2xl font-semibold text-primary">Not a substitute for professional care</h2><p className="mt-3">The book and this website do not provide medical or mental health advice, diagnosis, or treatment. They are not a substitute for care from a qualified health professional. No specific outcome is promised or guaranteed.</p>
    <h2 className="mt-10 font-display text-2xl font-semibold text-primary">When to seek support</h2><p className="mt-3">If you are worried about a child’s health, safety, or wellbeing, consult an appropriately qualified professional. If someone is in immediate danger, contact your local emergency service.</p>
    <h2 className="mt-10 font-display text-2xl font-semibold text-primary">Shared activities</h2><p className="mt-3">Grown-ups should use their judgment about which activities suit each child. Stop any activity that feels uncomfortable, and adapt the experience to the child’s needs.</p>
    <p className="mt-10 rounded-2xl bg-sunshine-pale p-5 text-sm leading-7 text-brown">The complete book PDF has not been supplied to this website build. The book’s full printed disclaimer can be added here verbatim when that file is available.</p>
  </article></>;
}
