"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { WorkCard } from "@/lib/types";

const INTERVAL_MS = 5000;

// Tres trabajos a la vez (izquierda, centro, derecha) que van rotando con un
// fundido escalonado. Se detiene al pasar el cursor por encima.
export default function HomeTriptych({ works }: { works: WorkCard[] }) {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (works.length <= 3) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % works.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [works.length]);

  if (works.length === 0) return null;
  const at = (offset: number) => works[(index + offset) % works.length];

  return (
    <section
      className="grid min-h-[calc(100svh-8rem)] grid-cols-12 items-center gap-x-gutter px-gutter py-16"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <Slot work={at(0)} delay={0} className="hidden md:col-span-3 md:block" aspect="aspect-[4/5]" />
      <Slot
        work={at(1)}
        delay={180}
        className="col-span-12 md:col-span-4 md:col-start-5"
        aspect="aspect-[4/5]"
        priority
      />
      <Slot work={at(2)} delay={360} className="hidden md:col-span-3 md:col-start-10 md:block" aspect="aspect-[4/5]" />
    </section>
  );
}

function Slot({
  work,
  delay,
  className,
  aspect,
  priority = false,
}: {
  work: WorkCard;
  delay: number;
  className: string;
  aspect: string;
  priority?: boolean;
}) {
  // La imagen anterior queda debajo mientras la nueva aparece encima.
  const [layers, setLayers] = useState<WorkCard[]>([work]);
  const top = layers[layers.length - 1];
  if (top.id !== work.id) setLayers([top, work]);

  useEffect(() => {
    if (layers.length < 2) return;
    const cleanup = setTimeout(() => setLayers((l) => [l[l.length - 1]]), 1400 + delay);
    return () => clearTimeout(cleanup);
  }, [layers, delay]);

  const current = layers[layers.length - 1];

  return (
    <Link href={`/work/${current.slug}`} className={`group block ${className}`}>
      <div className={`relative ${aspect} overflow-hidden bg-paper-dim`}>
        {layers.map((layer, i) =>
          layer.coverImage ? (
            <img
              key={layer.id}
              src={layer.coverImage}
              alt={layer.title}
              loading={priority ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.02] ${
                i > 0 ? "animate-fade-in" : ""
              }`}
              style={i > 0 ? { animationDelay: `${delay}ms` } : undefined}
            />
          ) : null
        )}
      </div>
      <div key={current.id} className="animate-fade-in mt-2" style={{ animationDelay: `${delay}ms` }}>
        <p className="uppercase">{current.title}</p>
        {current.category && <p className="text-ink-soft">{current.category}</p>}
      </div>
    </Link>
  );
}
