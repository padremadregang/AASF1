import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-40 grid grid-cols-12 gap-x-gutter px-gutter pb-gutter text-ink-soft">
      <a href={`mailto:${site.email}`} className="link col-span-6 md:col-span-4">
        {site.email}
      </a>
      <p className="col-span-6 text-right md:col-span-4 md:col-start-9">
        © {site.name} {new Date().getFullYear()}
      </p>
    </footer>
  );
}
