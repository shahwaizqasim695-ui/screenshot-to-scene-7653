import frontCover from "@/assets/seed-club-front-cover.jpg.asset.json";
import backCover from "@/assets/seed-club-back-cover.jpg.asset.json";
import fullCover from "@/assets/seed-club-full-cover.jpg.asset.json";

export const bookArtwork = {
  front: frontCover.url,
  back: backCover.url,
  full: fullCover.url,
} as const;
