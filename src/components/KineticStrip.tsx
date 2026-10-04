export default function KineticStrip({ items }: { items: string[] }) {
  // Se duplica la lista para que la animación (translateX -50%) sea continua.
  const loop = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-5 text-paper" aria-label={items.join(", ")}>
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {loop.map((item, i) => (
              <span key={`${copy}-${i}`} className="font-display flex items-center whitespace-nowrap px-6 text-3xl font-black uppercase md:text-5xl">
                {item}
                <span className="ml-12 text-accent">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
