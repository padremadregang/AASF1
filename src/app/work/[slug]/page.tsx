import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import WorkGallery from "@/components/site/WorkGallery";
import { getNextWork, getWork, getWorks } from "@/lib/works";
import { toEmbed } from "@/lib/embed";
import type { MediaItem } from "@/lib/types";

// Una página por trabajo, generada al hacer el build.
export const dynamicParams = false;

export function generateStaticParams() {
  return getWorks().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return { title: getWork((await params).slug)?.title ?? "Work" };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const next = getNextWork(slug);
  const images = [work.cover, ...(work.images ?? [])].filter((u): u is MediaItem => !!u);
  const embed = work.video ? toEmbed(work.video) : null;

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
          {work.video && !embed && (
            <a href={work.video} target="_blank" rel="noopener noreferrer" className="link inline-block">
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

        {next && (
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
