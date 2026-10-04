import LogoMark from "./LogoMark";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between px-6 pb-10 pt-12 md:px-10">
      <div className="label flex justify-between text-ink-soft">
        <span>CV / Portfolio</span>
        <span>Valencia — {new Date().getFullYear()}</span>
      </div>

      <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
        <h1 className="font-display text-[12.5vw] font-black uppercase leading-[0.84] tracking-tight md:text-[10.5vw]">
          Andrés
          <br />
          Sbrancia
        </h1>
        <LogoMark height={220} priority className="h-auto w-20 max-w-[180px] md:w-[11vw]" />
      </div>

      <div className="flex flex-col justify-between gap-6 border-t border-ink pt-6 md:flex-row md:items-end">
        <p className="max-w-xl text-lg leading-snug md:text-2xl">
          Dirección creativa, producción y gestión cultural. Más de veinte años
          entre Madrid, Buenos Aires y Valencia creando proyectos que cruzan
          arte, marcas y comunidad.
        </p>
        <a href="#trabajos" className="label inline-flex items-center gap-2 self-start rounded-full border border-ink px-5 py-3 transition-colors hover:bg-ink hover:text-paper md:self-auto">
          Ver trabajos ↓
        </a>
      </div>
    </section>
  );
}
