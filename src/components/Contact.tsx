const EMAIL = "asbrancia@gmail.com";
const PHONE = "+34 627 300 111";

export default function Contact() {
  return (
    <section id="contacto" className="px-6 py-24 md:px-10 md:py-40">
      <h2 className="label mb-12 text-ink-soft">05 — Contacto</h2>
      <p className="font-display text-[9.5vw] font-black uppercase leading-[0.85] tracking-tight md:text-[8vw]">
        ¿Hablamos?
      </p>
      <div className="mt-12 flex flex-col gap-6 border-t border-ink pt-8 md:flex-row md:gap-16">
        <a href={`mailto:${EMAIL}`} className="group">
          <span className="label block text-ink-soft">Email</span>
          <span className="text-2xl underline-offset-4 group-hover:underline md:text-3xl">{EMAIL}</span>
        </a>
        <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="group">
          <span className="label block text-ink-soft">Teléfono</span>
          <span className="text-2xl underline-offset-4 group-hover:underline md:text-3xl">{PHONE}</span>
        </a>
      </div>
    </section>
  );
}
