"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewWorkForm() {
  const router = useRouter();
  const [fields, setFields] = useState({ title: "", category: "", year: "", client: "" });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function set(key: keyof typeof fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const res = await fetch("/api/admin/works", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    const data = await res.json();
    setSaving(false);
    if (!res.ok) {
      setError(data.error ?? "No se pudo crear el trabajo");
      return;
    }
    // Se crea sin publicar: en el editor se suben imágenes y se publica.
    router.push(`/admin/works/${data.id}`);
  }

  const input = "w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-ink";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label className="label mb-2 block text-ink-soft">Título *</label>
        <input value={fields.title} onChange={(e) => set("title", e.target.value)} className={input} autoFocus />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label mb-2 block text-ink-soft">Categoría</label>
          <input value={fields.category} onChange={(e) => set("category", e.target.value)} className={input} />
        </div>
        <div>
          <label className="label mb-2 block text-ink-soft">Año</label>
          <input value={fields.year} onChange={(e) => set("year", e.target.value)} className={input} />
        </div>
      </div>
      <div>
        <label className="label mb-2 block text-ink-soft">Cliente</label>
        <input value={fields.client} onChange={(e) => set("client", e.target.value)} className={input} />
      </div>
      {error && <p className="label text-accent">{error}</p>}
      <button
        type="submit"
        disabled={saving || !fields.title.trim()}
        className="label rounded-full bg-ink px-6 py-3 text-paper hover:opacity-90 disabled:opacity-50"
      >
        {saving ? "Creando…" : "Crear y seguir editando"}
      </button>
    </form>
  );
}
