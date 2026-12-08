import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  compact?: boolean;
  inverted?: boolean;
};

export function SproutIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="var(--sunshine)" />
      <path d="M24 33V20" stroke="var(--forest)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M23.5 22C15 22 12 16 12 11C19 10.5 24 14.5 23.5 22Z" fill="var(--leaf)" />
      <path d="M25 18C25.5 10.5 31 7.5 37 8C37 14.5 33 19 25 18Z" fill="var(--forest)" />
      <path d="M15 34C19 31.5 29 31.5 33 34" stroke="var(--brown)" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className, compact = false, inverted = false }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="The Seed Club home"
      className={cn("group inline-flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring", className)}
    >
      <SproutIcon className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:rotate-6" />
      <span className={cn("font-display text-[1.05rem] font-semibold uppercase leading-[0.92] tracking-tight", inverted ? "text-cream" : "text-primary")}>
        The Seed
        <br />
        Club
      </span>
      {!compact && <span className={cn("hidden border-l pl-3 font-editorial text-xs italic sm:block", inverted ? "border-cream/30 text-cream/80" : "border-primary/20 text-brown")}>Grow a little every day</span>}
    </Link>
  );
}
