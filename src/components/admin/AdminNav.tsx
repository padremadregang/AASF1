"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import LogoMark from "@/components/LogoMark";

export default function AdminNav() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <Link href="/admin/works" className="flex items-center gap-3">
          <LogoMark height={30} />
          <span className="label">Panel</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/" target="_blank" className="label text-ink-soft hover:text-ink">
            Ver sitio ↗
          </Link>
          <button onClick={logout} className="label text-ink-soft hover:text-ink">
            Salir
          </button>
        </div>
      </nav>
    </header>
  );
}
