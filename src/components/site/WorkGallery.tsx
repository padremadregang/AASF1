"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useState } from "react";
import Media from "@/components/site/Media";
import { isExternal } from "@/lib/embed";
import { fitOf, isVideoFile, linkOf, thumbOf } from "@/lib/media";
import type { MediaItem } from "@/lib/types";

// Miniaturas numeradas; al hacer clic la imagen se abre grande sobre la página.
// Flechas del teclado / clic en los laterales para pasar, Esc para cerrar.
export default function WorkGallery({ images, title }: { images: MediaItem[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (open === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  if (images.length === 0) return null;

  return (
    <>
      <ol className="grid grid-cols-3 gap-x-gutter gap-y-8">
        {images.map((item, i) => (
          <li key={thumbOf(item) + i}>
            <button
              onClick={() => setOpen(i)}
              className="group block w-full text-left"
              aria-label={`Open image ${i + 1} of ${images.length}`}
            >
              <div className={`relative aspect-[4/5] overflow-hidden ${fitOf(item) === "contain" ? "" : "bg-paper-dim"}`}>
                <Media
                  src={thumbOf(item)}
                  fit={fitOf(item)}
                  alt=""
                  imgClassName="transition duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <span className="mt-1 block tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            </button>
          </li>
        ))}
      </ol>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="animate-fade-in fixed inset-0 z-50 bg-paper/95 [animation-duration:0.4s]"
        >
          <Viewer item={images[open]} alt={`${title} — ${open + 1}`} />
          <button onClick={() => step(-1)} aria-label="Previous" className="absolute inset-y-0 left-0 w-1/3 cursor-w-resize" />
          <button onClick={() => step(1)} aria-label="Next" className="absolute inset-y-0 right-0 w-1/3 cursor-e-resize" />
          <div className="absolute inset-x-0 bottom-0 flex justify-between px-gutter pb-gutter">
            <span className="tabular-nums">
              {String(open + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button onClick={close} className="link">
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// Lo que se ve en grande: post de Instagram / video embebido, video propio o imagen.
function Viewer({ item, alt }: { item: MediaItem; alt: string }) {
  const big = linkOf(item) ?? thumbOf(item);

  if (isExternal(big)) {
    return (
      <div
        key={big}
        className="animate-fade-in absolute inset-x-0 top-gutter bottom-14 z-10 m-auto w-[min(540px,calc(100vw-2rem))] [animation-duration:0.5s]"
      >
        <Media src={big} alt={alt} mode="full" className="h-full w-full border-0 bg-paper" />
      </div>
    );
  }

  if (isVideoFile(big)) {
    return (
      <div key={big} className="animate-fade-in absolute inset-0 z-10 m-auto flex h-[88svh] w-[calc(100vw-2rem)] items-center justify-center [animation-duration:0.5s] md:w-[70vw]">
        <Media src={big} alt={alt} mode="full" className="max-h-full max-w-full" />
      </div>
    );
  }

  return (
    <img
      key={big}
      src={big}
      alt={alt}
      className="animate-fade-in absolute inset-0 m-auto max-h-[88svh] max-w-[calc(100vw-2rem)] object-contain [animation-duration:0.5s] md:max-w-[70vw]"
    />
  );
}
