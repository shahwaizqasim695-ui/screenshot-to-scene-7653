import { cn } from "@/lib/utils";
import { bookArtwork } from "@/lib/book-assets";

export function BookCover({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn("book-perspective relative mx-auto w-full max-w-[390px]", className)}>
      <div className="absolute -inset-8 -z-10 rounded-full bg-sunshine/25 blur-3xl" />
      <div className="animate-book relative aspect-[901/1382] rounded-r-[1.1rem] rounded-l-[0.35rem] shadow-book">
        <div className="absolute inset-y-0 left-0 z-10 w-[3.5%] rounded-l-[0.35rem] bg-gradient-to-r from-brown/35 via-primary/15 to-transparent" />
        <img
          src={bookArtwork.front}
          alt="The Seed Club front cover: two children planting a seedling beside a stream"
          className="h-full w-full rounded-r-[1.1rem] rounded-l-[0.35rem] object-cover"
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
        />
        <div className="pointer-events-none absolute inset-0 rounded-r-[1.1rem] rounded-l-[0.35rem] bg-gradient-to-br from-cream/15 via-transparent to-brown/10" />
      </div>
    </div>
  );
}
