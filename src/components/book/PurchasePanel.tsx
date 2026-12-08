import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/book";

export function PurchasePanel() {
  return (
    <section id="purchase" className="mx-auto max-w-5xl scroll-mt-28 px-5 py-20 sm:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-leaf-pale p-8 text-center shadow-soft sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <BookOpen className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-6 font-display text-3xl font-semibold text-primary sm:text-4xl">Get Your Copy of The Seed Club</h2>
        {siteConfig.purchaseUrl ? (
          <>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-muted-foreground">Begin a year of little moments that can help kindness, courage, and calm grow.</p>
            <Button asChild size="xl" className="mt-7"><a href={siteConfig.purchaseUrl} target="_blank" rel="noreferrer">Buy The Seed Club <ArrowRight aria-hidden="true" /></a></Button>
          </>
        ) : (
          <>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-muted-foreground">Purchase details are coming soon. No retailer link has been added yet, so there is no checkout on this website.</p>
            <div className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 font-display font-medium text-primary shadow-soft">
              <Clock3 className="h-5 w-5 text-leaf" aria-hidden="true" /> Availability update coming soon
            </div>
            <div className="mt-8"><Button asChild variant="outline"><Link to="/how-it-works">Explore the daily journey <ArrowRight aria-hidden="true" /></Link></Button></div>
          </>
        )}
      </div>
    </section>
  );
}
