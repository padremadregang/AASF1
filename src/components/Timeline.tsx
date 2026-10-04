import { timeline } from "@/lib/data";

export default function Timeline() {
  return (
    <section id="trayectoria" className="px-6 py-24 md:px-10 md:py-32">
      <h2 className="label mb-12 text-ink-soft">02 — Trayectoria</h2>

      <ol className="border-b border-ink">
        {timeline.map((entry) => (
          <li key={entry.years} className="grid gap-4 border-t border-ink py-8 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="font-display text-2xl font-black uppercase md:text-3xl">{entry.years}</p>
              <p className="label mt-2 text-ink-soft">{entry.place}</p>
            </div>
            <p className="font-display text-xl font-bold uppercase leading-tight md:col-span-3 md:text-2xl">
              {entry.org}
            </p>
            <p className="leading-relaxed text-ink-soft md:col-span-6 md:text-lg">{entry.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
