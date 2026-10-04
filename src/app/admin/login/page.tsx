"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import LogoMark from "@/components/LogoMark";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (res.ok) {
      router.push("/admin/works");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "No se pudo entrar");
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center px-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-6">
        <LogoMark height={64} />
        <h1 className="font-display text-3xl font-black uppercase">Panel</h1>
        <div>
          <label htmlFor="password" className="label mb-2 block text-ink-soft">
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-ink"
          />
        </div>
        {error && <p className="label text-accent">{error}</p>}
        <button
          type="submit"
          disabled={loading || !password}
          className="label w-full rounded-full bg-ink px-6 py-3 text-paper hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </main>
  );
}
