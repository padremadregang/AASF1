import works from "../../content/works.json";
import type { Work, WorkCard } from "@/lib/types";
import { fitOf, thumbOf } from "@/lib/media";

// Los trabajos se muestran en el orden del archivo.
const all = works as Work[];

export function getWorks(): Work[] {
  return all;
}

export function getWorkCards(): WorkCard[] {
  return all.map(({ slug, title, category, year, cover }) => ({
    slug,
    title,
    category,
    year,
    cover: cover ? thumbOf(cover) : undefined,
    coverFit: cover ? fitOf(cover) : undefined,
  }));
}

export function getWork(slug: string): Work | undefined {
  return all.find((w) => w.slug === slug);
}

export function getNextWork(slug: string): Work | undefined {
  const i = all.findIndex((w) => w.slug === slug);
  return i < 0 || all.length < 2 ? undefined : all[(i + 1) % all.length];
}
