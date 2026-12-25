import { prisma } from "@/lib/prisma";
import type { WorkCard } from "@/lib/types";

export async function getPublishedWorks(): Promise<WorkCard[]> {
  return prisma.work.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
    select: { id: true, slug: true, title: true, category: true, year: true, coverImage: true },
  });
}
