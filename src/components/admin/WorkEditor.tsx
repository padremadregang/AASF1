"use client";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Media from "@/components/site/Media";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { Work, WorkImage } from "@/generated/prisma/client";

type WorkWithImages = Work & { images: WorkImage[] };

export default function WorkEditor({ work }: { work: WorkWithImages }) {
  const router = useRouter();
  const [fields, setFields] = useState({
    title: work.title,
    category: work.category ?? "",
    year: work.year ?? "",
    client: work.client ?? "",
    description: work.description ?? "",
    videoUrl: work.videoUrl ?? "",
    published: work.published,
  });
  const [coverImage, setCoverImage] = useState(work.coverImage);
  const [images, setImages] = useState(work.images);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  const coverInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof typeof fields>(key: K, value: (typeof fields)[K]) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  async function save() {
    setSaving(true);
    await fetch(`/api/admin/works/${work.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    setSaving(false);
    setSavedAt(Date.now());
    router.refresh();
  }

  async function onCoverChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    const form = new FormData();
    form.append("file", file);
    form.append("workId", work.id);
    form.append("kind", "cover");
    const res = await fetch("/api/admin/upload", { method: "POST", body: form });
    const data = await res.json();
    if (res.ok) setCoverImage(data.url);
    setUploadingCover(false);
    if (coverInputRef.current) coverInputRef.current.value = "";
  }

  async function onGalleryChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploadingGallery(true);
    for (const file of files) {
      const form = new FormData();
      form.append("file", file);
      form.append("workId", work.id);
      form.append("kind", "gallery");
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await res.json();
      if (res.ok) setImages((prev) => [...prev, data.image]);
    }
    setUploadingGallery(false);
    if (galleryInputRef.current) galleryInputRef.current.value = "";
  }

  // Agrega un post de Instagram / video de YouTube como portada o a la galería.
  async function addLink(kind: "cover" | "gallery", input: HTMLInputElement) {
    const link = input.value.trim();
    if (!link) return;
    const form = new FormData();
    form.append("link", link);
    form.append("workId", work.id);
    form.append("kind", kind);
    const res = await fetch("/api/admin/upload", { method: "POST", body: form });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error ?? "No se pudo agregar el link");
      return;
    }
    if (kind === "cover") setCoverImage(data.url);
    else setImages((prev) => [...prev, data.image]);
    input.value = "";
  }

  async function deleteImage(id: string) {
    setImages((prev) => prev.filter((img) => img.id !== id));
    await fetch(`/api/admin/images/${id}`, { method: "DELETE" });
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  async function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = images.findIndex((i) => i.id === active.id);
    const newIndex = images.findIndex((i) => i.id === over.id);
    const reordered = arrayMove(images, oldIndex, newIndex);
    setImages(reordered);
    await fetch("/api/admin/images/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: reordered.map((i) => i.id) }),
    });
  }

  async function deleteWork() {
    if (!confirm(`¿Borrar “${work.title}” definitivamente?`)) return;
    await fetch(`/api/admin/works/${work.id}`, { method: "DELETE" });
    router.push("/admin/works");
  }

  return (
    <div className="space-y-12 pb-24">
      <div className="flex items-center justify-between">
        <Link href="/admin/works" className="label text-ink-soft hover:text-ink">
          ← Todos los trabajos
        </Link>
        <button onClick={deleteWork} className="label text-ink-soft hover:text-accent">
          Borrar trabajo
        </button>
      </div>

      <section>
        <h2 className="label mb-4 text-ink-soft">Portada</h2>
        <div className="relative aspect-video w-full overflow-hidden bg-paper-dim">
          {coverImage && (
            <Media src={coverImage} alt="" />
          )}
        </div>
        <input
          ref={coverInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onCoverChange}
        />
        <button
          onClick={() => coverInputRef.current?.click()}
          disabled={uploadingCover}
          className="label mt-3 rounded-full border border-ink px-5 py-2 hover:bg-ink hover:text-paper disabled:opacity-50"
        >
          {uploadingCover ? "Subiendo…" : coverImage ? "Cambiar portada" : "Subir portada"}
        </button>
        <LinkField
          placeholder="…o pegá un link de Instagram / YouTube para la portada"
          onAdd={(input) => addLink("cover", input)}
        />
      </section>

      <section className="space-y-5">
        <h2 className="label text-ink-soft">Datos del trabajo</h2>

        <div>
          <label className="label mb-2 block text-ink-soft">Título</label>
          <input
            value={fields.title}
            onChange={(e) => set("title", e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-ink"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label mb-2 block text-ink-soft">Categoría</label>
            <input
              value={fields.category}
              onChange={(e) => set("category", e.target.value)}
              className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-ink"
            />
          </div>
          <div>
            <label className="label mb-2 block text-ink-soft">Año</label>
            <input
              value={fields.year}
              onChange={(e) => set("year", e.target.value)}
              className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-ink"
            />
          </div>
        </div>

        <div>
          <label className="label mb-2 block text-ink-soft">Cliente</label>
          <input
            value={fields.client}
            onChange={(e) => set("client", e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-ink"
          />
        </div>

        <div>
          <label className="label mb-2 block text-ink-soft">
            Video (link de YouTube o Vimeo: se muestra embebido junto al texto)
          </label>
          <input
            value={fields.videoUrl}
            onChange={(e) => set("videoUrl", e.target.value)}
            placeholder="https://…"
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-ink"
          />
        </div>

        <div>
          <label className="label mb-2 block text-ink-soft">Descripción</label>
          <textarea
            value={fields.description}
            onChange={(e) => set("description", e.target.value)}
            rows={5}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-ink"
          />
        </div>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={fields.published}
            onChange={(e) => set("published", e.target.checked)}
            className="h-4 w-4"
          />
          <span className="label text-ink-soft">
            Publicado (visible en el sitio)
          </span>
        </label>

        <div className="flex items-center gap-4">
          <button
            onClick={save}
            disabled={saving}
            className="label rounded-full bg-ink px-6 py-3 text-paper hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Guardando…" : "Guardar cambios"}
          </button>
          {savedAt && !saving && (
            <span className="label text-ink-soft">Guardado ✓</span>
          )}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="label text-ink-soft">
            Galería ({images.length}) — arrastrá para reordenar
          </h2>
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={onGalleryChange}
          />
          <button
            onClick={() => galleryInputRef.current?.click()}
            disabled={uploadingGallery}
            className="label rounded-full border border-ink px-5 py-2 hover:bg-ink hover:text-paper disabled:opacity-50"
          >
            {uploadingGallery ? "Subiendo…" : "+ Agregar imágenes"}
          </button>
        </div>

        <LinkField
          placeholder="Pegá un link de Instagram / YouTube para sumarlo a la galería"
          onAdd={(input) => addLink("gallery", input)}
        />

        {images.length === 0 ? (
          <p className="text-ink-soft">Todavía no hay imágenes en la galería.</p>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={onDragEnd}
          >
            <SortableContext
              items={images.map((i) => i.id)}
              strategy={rectSortingStrategy}
            >
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {images.map((img) => (
                  <GalleryTile key={img.id} image={img} onDelete={() => deleteImage(img.id)} />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </section>
    </div>
  );
}

function GalleryTile({
  image,
  onDelete,
}: {
  image: WorkImage;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: image.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group relative aspect-square touch-none overflow-hidden bg-paper-dim"
      {...attributes}
      {...listeners}
    >
      <Media src={image.url} alt="" />
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="label absolute right-2 top-2 rounded-full bg-ink/80 px-3 py-1 text-paper opacity-0 transition-opacity group-hover:opacity-100"
      >
        Borrar
      </button>
    </div>
  );
}

function LinkField({
  placeholder,
  onAdd,
}: {
  placeholder: string;
  onAdd: (input: HTMLInputElement) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <form
      className="mb-4 mt-3 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (ref.current) onAdd(ref.current);
      }}
    >
      <input
        ref={ref}
        type="url"
        placeholder={placeholder}
        className="min-w-0 flex-1 border-b border-line bg-transparent py-2 outline-none focus:border-ink"
      />
      <button className="label rounded-full border border-ink px-5 py-2 hover:bg-ink hover:text-paper">
        Agregar
      </button>
    </form>
  );
}
