import LogoMark from "./LogoMark";

export default function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-ink px-6 py-8 md:px-10">
      <span className="label text-ink-soft">© {new Date().getFullYear()} Andrés Sbrancia</span>
      <LogoMark height={28} />
    </footer>
  );
}
