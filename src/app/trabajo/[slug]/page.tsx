import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = await prisma.work.findUnique({
    where: { slug },
    include: { images: { orderBy: { order: "asc" } } },
  });

  if (!work || !work.published) notFound();

  return (
    <>
      <Nav />
      <main>
        <section className="px-6 pb-10 pt-16 md:px-10">
          <Link href="/#trabajos" className="label mb-8 inline-block text-ink-soft hover:text-ink">
            ← Volver a trabajos
          </Link>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="font-display max-w-4xl text-[9vw] font-black uppercase leading-[0.88] tracking-tight md:text-[5.5vw]">
              {work.title}
            </h1>
            <dl className="label space-y-2 text-ink-soft">
              {[
                ["Categoría", work.category],
                ["Año", work.year],
                ["Cliente", work.client],
              ]
                .filter(([, value]) => value)
                .map(([term, value]) => (
                  <div key={term} className="flex gap-6 md:justify-end">
                    <dt className="w-20 md:order-2 md:w-auto">{term}</dt>
                    <dd className="text-ink">{value}</dd>
                  </div>
                ))}
            </dl>
          </div>

          {work.description && (
            <p className="mt-10 max-w-2xl text-lg text-ink-soft md:text-xl">
              {work.description}
            </p>
          )}

          {work.videoUrl && (
            <a
              href={work.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="label mt-8 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-3 transition-colors hover:bg-ink hover:text-paper"
            >
              Ver video ↗
            </a>
          )}
        </section>

        {work.coverImage && (
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={work.coverImage}
              alt={work.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>
        )}

        {work.images.length > 0 && (
          <section className="grid gap-px bg-line px-0 py-px sm:grid-cols-2">
            {work.images.map((img) => (
              <div key={img.id} className="relative aspect-[4/3] w-full bg-paper-dim">
                <Image
                  src={img.url}
                  alt={work.title}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
