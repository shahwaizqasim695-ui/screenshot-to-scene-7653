import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Mail, MessageCircleHeart } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => pageHead({ title: "Contact | The Seed Club & Summer Evans", description: "Contact information for Summer Evans, The Seed Club, and Small Roots Press will be added here when available.", path: "/contact" }),
});

function ContactPage() {
  return (
    <><PageHero eyebrow="Let’s connect" title="We’d Love to Hear From You" description="Contact details for book inquiries, events, and publishing questions are being prepared." />
      <section className="bg-cream px-5 py-20 sm:px-8 sm:py-24">
        <Reveal className="mx-auto max-w-3xl rounded-[2.5rem] border border-primary/10 bg-card p-8 text-center shadow-soft sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-peach-pale text-primary"><MessageCircleHeart className="h-8 w-8" /></div>
          <h2 className="mt-6 font-display text-3xl font-semibold text-primary">Contact information coming soon</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-muted-foreground">An official contact email has not been supplied, so this website does not display an invented address or send messages to one.</p>
          <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
            <div className="rounded-2xl bg-leaf-pale p-5"><Mail className="h-5 w-5 text-primary" /><p className="mt-3 font-display text-lg font-medium text-primary">General & event inquiries</p><p className="mt-2 text-sm leading-6 text-muted-foreground">The official contact address will appear here.</p></div>
            <div className="rounded-2xl bg-sunshine-pale p-5"><BookOpen className="h-5 w-5 text-brown" /><p className="mt-3 font-display text-lg font-medium text-primary">Book availability</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Explore the official cover while purchase details are added.</p></div>
          </div>
          <Button asChild size="lg" className="mt-8"><Link to="/the-book">Discover The Seed Club</Link></Button>
        </Reveal>
      </section>
    </>
  );
}
