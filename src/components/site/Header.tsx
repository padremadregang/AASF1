"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoMark from "@/components/LogoMark";
import { site } from "@/lib/site";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="grid grid-cols-12 gap-x-gutter px-gutter pt-gutter">
      <Link href="/" aria-label="Home" className="col-span-3 self-start md:col-span-1">
        <LogoMark height={38} className="h-[38px] w-auto" />
      </Link>

      <p className="text-justified col-span-12 order-last mt-4 md:order-none md:col-span-5 md:mt-0">
        {site.description}
      </p>

      <nav className="col-span-4 col-start-6 flex items-start gap-3 md:col-span-3 md:col-start-7">
        {nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link key={item.href} href={item.href} className="link" aria-current={active ? "page" : undefined}>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="col-span-3 col-start-10 flex items-start justify-end gap-3 md:col-span-2 md:col-start-11">
        <a href={`mailto:${site.email}`} className="link">
          Email
        </a>
        {site.instagram && (
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link">
            Instagram
          </a>
        )}
      </div>
    </header>
  );
}
