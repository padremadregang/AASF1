import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Reveal from "@/components/site/Reveal";
import Media from "@/components/site/Media";
import { getWorkCards } from "@/lib/works";

export const metadata: Metadata = { title: "Work" };

export default function WorkIndex() {
  const works = getWorkCards();

  return (
    <>
      <Header />
      <main className="mt-24 grid grid-cols-2 gap-x-gutter gap-y-12 px-gutter md:grid-cols-4 lg:grid-cols-6">
        {works.map((work, i) => (
          <Reveal key={work.slug} delay={(i % 6) * 70}>
            <Link href={`/work/${work.slug}`} className="group block">
              <div className={`relative aspect-[4/5] overflow-hidden ${work.coverFit === "contain" ? "" : "bg-paper-dim"}`}>
                {work.cover && (
                  <Media
                    src={work.cover}
                    fit={work.coverFit}
                    alt={work.title}
                    eager={i < 6}
                    imgClassName="transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <p className="mt-2 uppercase">{work.title}</p>
              <p className="text-ink-soft transition-colors group-hover:text-ink">{work.category}</p>
            </Link>
          </Reveal>
        ))}
      </main>
      <Footer />
    </>
  );
}
