"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import Media from "@/components/site/Media";
import type { WorkCard } from "@/lib/types";

// Home: tira horizontal de portadas 4:5 a pantalla completa, sin fin.
// Se pasa con la rueda del ratón / trackpad, con clic (derecha avanza,
// izquierda retrocede), con las flechas del teclado o deslizando en el móvil.
const WHEEL_LOCK_MS = 550;

export default function HomeCarousel({ works }: { works: WorkCard[] }) {
  const track = useRef<HTMLDivElement>(null);
  const items = works.filter((w) => w.cover);
  const n = items.length;
  const loop = n > 2;
  // Tres copias seguidas: al llegar a un extremo se salta (sin animación) a la copia del medio.
  const list = loop ? [...items, ...items, ...items] : items;

  const slides = useCallback(() => Array.from(track.current?.children ?? []) as HTMLElement[], []);

  const offsetFor = useCallback((el: HTMLElement) => {
    const t = track.current!;
    return el.offsetLeft + el.offsetWidth / 2 - t.clientWidth / 2;
  }, []);

  const currentIndex = useCallback(() => {
    const t = track.current;
    if (!t) return 0;
    let best = 0;
    let bestDist = Infinity;
    slides().forEach((el, i) => {
      const d = Math.abs(offsetFor(el) - t.scrollLeft);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    return best;
  }, [slides, offsetFor]);

  const go = useCallback(
    (i: number, smooth = true) => {
      const t = track.current;
      const el = slides()[Math.max(0, Math.min(i, list.length - 1))];
      if (!t || !el) return;
      t.scrollTo({ left: offsetFor(el), behavior: smooth ? "smooth" : "auto" });
    },
    [slides, offsetFor, list.length]
  );

  useEffect(() => {
    const t = track.current;
    if (!t) return;

    // Empieza con el primer trabajo centrado.
    go(loop ? n : 0, false);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let locked = false;
    let settleTimer: ReturnType<typeof setTimeout>;

    // Cuando el desplazamiento termina, si estamos en una copia de los extremos,
    // saltamos a la misma imagen en la copia del medio.
    const settle = () => {
      if (!loop) return;
      const i = currentIndex();
      if (i < n || i >= 2 * n) go((i % n) + n, false);
    };
    const onScroll = () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 140);
    };

    const step = (dir: 1 | -1) => go(currentIndex() + dir, !reduce);

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 4) return;
      e.preventDefault();
      if (locked) return;
      locked = true;
      step(delta > 0 ? 1 : -1);
      setTimeout(() => (locked = false), WHEEL_LOCK_MS);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    const onResize = () => go(currentIndex(), false);

    t.addEventListener("scroll", onScroll, { passive: true });
    t.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(settleTimer);
      t.removeEventListener("scroll", onScroll);
      t.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [go, currentIndex, loop, n]);

  // Clic en una imagen a la derecha del centro (o en la central) avanza; a la izquierda, retrocede.
  function onSlideClick(e: React.MouseEvent<HTMLDivElement>, i: number) {
    if ((e.target as HTMLElement).closest("a")) return;
    const cur = currentIndex();
    go(i < cur ? cur - 1 : cur + 1);
  }

  if (n === 0) return null;

  return (
    <div
      ref={track}
      className="flex h-full items-center gap-1 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] md:items-stretch [&::-webkit-scrollbar]:hidden"
    >
      {list.map((work, i) => (
        <div
          key={`${work.slug}-${i}`}
          onClick={(e) => onSlideClick(e, i)}
          className="group relative aspect-[4/5] w-[86vw] shrink-0 cursor-pointer snap-center md:h-full md:w-auto"
        >
          <Media
            src={work.cover!}
            alt={work.title}
            fit={work.coverFit === "contain" ? "contain" : "cover"}
            eager={loop ? i >= n && i < n + 3 : i < 3}
            className={work.coverFit === "contain" ? "!object-center" : ""}
          />
          <Link
            href={`/work/${work.slug}`}
            className="absolute bottom-0 left-0 bg-paper px-2 py-1 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100"
          >
            <span className="uppercase">{work.title}</span>
            {work.category && <span className="text-ink-soft"> — {work.category}</span>}
          </Link>
        </div>
      ))}
    </div>
  );
}
