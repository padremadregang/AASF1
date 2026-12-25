/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { clients, services, timeline } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const sections = [
  {
    title: "Experience",
    body: (
      <ul className="space-y-4">
        {timeline.map((entry) => (
          <li key={entry.years} className="grid grid-cols-6 gap-x-gutter">
            <span className="col-span-2 tabular-nums">{entry.years}</span>
            <span className="col-span-4">
              {entry.org}
              <span className="block text-ink-soft">{entry.place}</span>
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  { title: "Disciplines", body: <p>{services.join(", ")}.</p> },
  { title: "Selected Clients", body: <p className="text-justified">{clients.join(", ")}.</p> },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="mt-24 grid grid-cols-12 gap-x-gutter gap-y-16 px-gutter md:mt-40">
        <div className="col-span-12 space-y-4 md:col-span-6 md:col-start-7">
          {site.bio.map((p, i) => (
            <p key={i} className="text-justified">
              {p}
            </p>
          ))}
        </div>

        <div className="col-span-12 md:col-span-6 md:row-start-2">
          {sections.map((section) => (
            <details key={section.title} className="group border-b border-line first:border-t">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-2 [&::-webkit-details-marker]:hidden">
                <span className="inline-block transition-transform duration-300 group-open:rotate-90">›</span>
                {section.title}
              </summary>
              <div className="pb-6 pl-6 pt-2">{section.body}</div>
            </details>
          ))}
        </div>

        <div className="col-span-12 md:col-span-6 md:col-start-7 md:row-start-2">
          <div className="grid grid-cols-6 gap-x-gutter">
            <img
              src="/images/andres-sbrancia.jpg"
              alt={site.name}
              className="col-span-3 col-start-4 aspect-[4/5] w-full object-cover md:col-span-2 md:col-start-4"
            />
          </div>
          <p className="mt-16">
            Contact:{" "}
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
