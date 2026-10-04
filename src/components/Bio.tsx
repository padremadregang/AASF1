import Image from "next/image";

export default function Bio() {
  return (
    <section id="bio" className="grid gap-10 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
      <h2 className="label text-ink-soft md:col-span-12">01 — Bio</h2>

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper-dim md:col-span-5">
        <Image
          src="/images/andres-sbrancia.jpg"
          alt="Andrés Sbrancia"
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="space-y-6 text-lg leading-relaxed md:col-span-6 md:col-start-7 md:text-xl">
        <p className="font-display text-2xl font-bold uppercase leading-tight md:text-3xl">
          Buenos Aires, 1981.
        </p>
        <p>
          Estudié diseño gráfico en el <strong>I.E.D Madrid</strong>. En 2003
          empecé a trabajar en una editorial a la par que hacía trabajos
          freelance; siempre me gustó más la creatividad y la gestión que la
          gráfica, así que en 2006 volví a Argentina a desarrollar mi carrera en
          comunicación.
        </p>
        <p>
          Durante diez años trabajé en agencias, estudios y productoras,
          realizando <strong>campañas, eventos, exposiciones y rodajes</strong>.
          Amplié mis estudios con <strong>Project Management</strong> en la UBA
          y cursos de especialización en creatividad, ilustración y gestión
          cultural.
        </p>
        <p>
          En 2016 volví a España como director creativo en Viela Digital,
          trabajando principalmente para <strong>#0 de Movistar+</strong>.
        </p>
        <p>
          En 2020 me mudé a <strong>Valencia</strong> para hacer gestión
          cultural en todo tipo de proyectos: audiovisuales, artísticos,
          producción textil y la producción general y el comisariado del
          festival internacional <strong>TRImarchi</strong>.
        </p>
      </div>
    </section>
  );
}
