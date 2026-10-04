import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/generated/prisma/client";

export default function WorkGrid({ works }: { works: Work[] }) {
  return (
    <section id="trabajos" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mb-12 flex items-end justify-between gap-6">
        <h2 className="label text-ink-soft">03 — Trabajos</h2>
        <p className="label text-ink-soft">{works.length} proyectos</p>
      </div>

      {works.length === 0 ? (
        <p className="font-display border-t border-ink pt-8 text-3xl font-black uppercase md:text-5xl">
          Próximamente.
        </p>
      ) : (
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work, i) => (
            <li key={work.id}>
              <Link href={`/trabajo/${work.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-paper-dim">
                  {work.coverImage && (
                    <Image
                      src={work.coverImage}
                      alt={work.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="mt-4 flex items-start justify-between gap-4 border-t border-ink pt-3">
                  <h3 className="font-display text-lg font-black uppercase leading-tight md:text-xl">
                    <span className="mr-2 text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
                    {work.title}
                  </h3>
                  {work.year && <span className="label shrink-0 pt-1 text-ink-soft">{work.year}</span>}
                </div>
                {work.category && <p className="label mt-2 text-ink-soft">{work.category}</p>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
