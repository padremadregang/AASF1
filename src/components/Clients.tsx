import { clients } from "@/lib/data";

export default function Clients() {
  return (
    <section className="bg-paper-dim px-6 py-24 md:px-10 md:py-32">
      <h2 className="label mb-12 text-ink-soft">04 — Clientes y colaboraciones</h2>
      <p className="font-display text-3xl font-black uppercase leading-[1.1] md:text-6xl">
        {clients.map((client, i) => (
          <span key={client}>
            {client}
            {i < clients.length - 1 && <span className="mx-3 text-ink-soft/50">/</span>}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
