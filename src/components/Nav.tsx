import Link from "next/link";
import LogoMark from "./LogoMark";

const links = [
  { href: "/#bio", label: "Bio" },
  { href: "/#trayectoria", label: "Trayectoria" },
  { href: "/#trabajos", label: "Trabajos" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
      <nav className="flex h-16 items-center justify-between px-6 md:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Inicio">
          <LogoMark height={34} />
          <span className="label hidden sm:inline">Andrés Sbrancia</span>
        </Link>
        <ul className="flex items-center gap-5 md:gap-8">
          {links.map((link) => (
            <li key={link.href} className={link.label === "Bio" ? "hidden sm:block" : undefined}>
              <Link href={link.href} className="label text-ink-soft transition-colors hover:text-ink">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
