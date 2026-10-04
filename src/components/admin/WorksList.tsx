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
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Work } from "@/generated/prisma/client";

export default function WorksList({ works: initial }: { works: Work[] }) {
  const [works, setWorks] = useState(initial);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  async function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = works.findIndex((w) => w.id === active.id);
    const newIndex = works.findIndex((w) => w.id === over.id);
    const reordered = arrayMove(works, oldIndex, newIndex);
    setWorks(reordered);
    await fetch("/api/admin/works/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: reordered.map((w) => w.id) }),
    });
  }

  if (works.length === 0) {
    return <p className="text-ink-soft">Todavía no hay trabajos. Creá el primero.</p>;
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={works.map((w) => w.id)} strategy={verticalListSortingStrategy}>
        <ul className="border-b border-line">
          {works.map((work) => (
            <WorkRow key={work.id} work={work} />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}

function WorkRow({ work }: { work: Work }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: work.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li ref={setNodeRef} style={style} className="flex items-center gap-4 border-t border-line bg-paper py-3">
      <button
        {...attributes}
        {...listeners}
        aria-label="Arrastrar para reordenar"
        className="touch-none cursor-grab px-1 text-xl text-ink-soft active:cursor-grabbing"
      >
        ⠿
      </button>
      <div className="relative h-14 w-20 shrink-0 overflow-hidden bg-paper-dim">
        {work.coverImage && <Image src={work.coverImage} alt="" fill sizes="80px" className="object-cover" />}
      </div>
      <Link href={`/admin/works/${work.id}`} className="min-w-0 flex-1 hover:underline">
        <p className="truncate font-bold">{work.title}</p>
        <p className="label truncate text-ink-soft">
          {[work.category, work.year].filter(Boolean).join(" · ") || "Sin datos"}
        </p>
      </Link>
      <span className={`label shrink-0 ${work.published ? "text-ink" : "text-ink-soft"}`}>
        {work.published ? "Publicado" : "Borrador"}
      </span>
    </li>
  );
}
