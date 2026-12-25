import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import WorkGallery from "@/components/site/WorkGallery";
import { prisma } from "@/lib/prisma";
import { toEmbed } from "@/lib/embed";

export const dynamic = "force-dynamic";

async function getWork(slug: string) {
  return prisma.work.findUnique({
    where: { slug },
    include: { images: { orderBy: { order: "asc" } } },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const work = await getWork((await params).slug);
  return { title: work?.title ?? "Work" };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work || !work.published) notFound();

  // Siguiente trabajo publicado (vuelve al primero al final).
  const all = await prisma.work.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
    select: { slug: true },
  });
  const next = all[(all.findIndex((w) => w.slug === slug) + 1) % all.length];

  const images = [work.coverImage, ...work.images.map((i) => i.url)].filter((u): u is string => !!u);
  const embed = work.videoUrl ? toEmbed(work.videoUrl) : null;

  return (
    <>
      <Header />
      <main className="mt-24 grid grid-cols-12 gap-x-gutter gap-y-10 px-gutter md:mt-40">
        <dl className="col-span-12 md:col-span-2">
          <dt className="uppercase">{work.title}</dt>
          {work.category && <dd>{work.category}</dd>}
          {work.year && <dd>{work.year}</dd>}
          {work.client && <dd className="text-ink-soft">{work.client}</dd>}
        </dl>

        <div className="col-span-12 space-y-4 md:col-span-4">
          {work.description?.split(/\n{2,}/).map((p, i) => (
            <p key={i} className="text-justified">
              {p}
            </p>
          ))}
          {work.videoUrl && !embed && (
            <a href={work.videoUrl} target="_blank" rel="noopener noreferrer" className="link inline-block">
              View video ↗
            </a>
          )}
        </div>

        <div className="col-span-12 space-y-10 md:col-span-5 md:col-start-8">
          {embed && (
            <div className={`relative w-full ${embed.aspect} max-h-[80svh] bg-paper-dim`}>
              <iframe
                src={embed.src}
                title={work.title}
                className="absolute inset-0 h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
                loading="lazy"
              />
            </div>
          )}
          <WorkGallery images={images} title={work.title} />
        </div>

        {next && next.slug !== slug && (
          <div className="col-span-12 text-right">
            <Link href={`/work/${next.slug}`} className="link">
              Next
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
