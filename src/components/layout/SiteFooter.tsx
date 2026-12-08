import { Link } from "@tanstack/react-router";
import { BookOpen, Heart, Leaf } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { navigation, siteConfig } from "@/data/book";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1fr]">
          <div>
            <Logo inverted />
            <p className="mt-6 max-w-sm leading-7 text-primary-foreground/80">
              A year-long invitation for children and their grown-ups to grow kindness, courage, and calm—one small moment at a time.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-primary-foreground/75">
              <Heart className="h-4 w-4 text-secondary" aria-hidden="true" /> Written with care for little humans and their grown-ups.
            </div>
          </div>
          <div>
            <h2 className="font-display text-lg font-medium">Explore</h2>
            <ul className="mt-5 space-y-3">
              {navigation.slice(0, 5).map((item) => (
                <li key={item.to}><Link to={item.to} className="text-primary-foreground/75 transition-colors hover:text-primary-foreground">{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-medium">For families</h2>
            <ul className="mt-5 space-y-3">
              <li><Link to="/for-parents" className="text-primary-foreground/75 hover:text-primary-foreground">For Parents & Caregivers</Link></li>
              <li><Link to="/how-it-works" className="text-primary-foreground/75 hover:text-primary-foreground">The Daily Practice</Link></li>
              <li><Link to="/contact" className="text-primary-foreground/75 hover:text-primary-foreground">Contact</Link></li>
              <li><Link to="/privacy" className="text-primary-foreground/75 hover:text-primary-foreground">Privacy Policy</Link></li>
              <li><Link to="/disclaimer" className="text-primary-foreground/75 hover:text-primary-foreground">Disclaimer</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-medium">The book</h2>
            <ul className="mt-5 space-y-3 text-primary-foreground/75">
              <li className="flex gap-2"><BookOpen className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />365 days for ages 6–12</li>
              <li className="flex gap-2"><Leaf className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />Published by {siteConfig.publisher}</li>
              <li>ISBN 978-0-7334-2609-4</li>
            </ul>
            <p className="mt-6 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-4 text-sm leading-6 text-primary-foreground/70">
              Purchase and social links will be added here when they are available.
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-primary-foreground/15 pt-7 text-sm text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Summer Evans. All Rights Reserved.</p>
          <p>Published by Small Roots Press.</p>
        </div>
      </div>
    </footer>
  );
}
