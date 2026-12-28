"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { isExternal, toEmbed } from "@/lib/embed";
import { isVideoFile } from "@/lib/media";

// Muestra una imagen subida o un post/video embebido (Instagram, YouTube, Vimeo).
//
// mode="cover": ocupa el recuadro como si fuera una foto. En los posts de
//   Instagram se recorta la cabecera y el pie del embed para que sólo se vea
//   la imagen, y no se puede interactuar (el clic va al enlace que lo envuelve).
// mode="full": el embed completo e interactivo (carrusel, play, etc.).

// Medidas del embed de Instagram a 400px de ancho: cabecera (usuario) sobre la
// imagen. Si Instagram cambia su diseño, este es el número a ajustar.
const IG_WIDTH = 400;
const IG_HEADER = 54;

export default function Media({
  src,
  alt,
  mode = "cover",
  className = "",
  imgClassName = "",
  eager = false,
  fit = "cover",
}: {
  src: string;
  alt: string;
  mode?: "cover" | "full";
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  fit?: "cover" | "contain";
}) {
  // "contain": la imagen entera, apoyada abajo del recuadro (alineada con el texto).
  const fitClass = fit === "contain" ? "object-contain object-bottom" : "object-cover";
  // Video propio: en miniatura se reproduce solo, sin sonido y en bucle.
  if (!isExternal(src) && isVideoFile(src)) {
    return mode === "full" ? (
      <video src={src} controls autoPlay playsInline className={className} />
    ) : (
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload={eager ? "auto" : "metadata"}
        className={`absolute inset-0 h-full w-full ${fitClass} ${imgClassName} ${className}`}
      />
    );
  }

  if (!isExternal(src)) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        className={`absolute inset-0 h-full w-full ${fitClass} ${imgClassName} ${className}`}
      />
    );
  }

  const embed = toEmbed(src);
  if (!embed) return null;

  if (mode === "full") {
    return (
      <iframe
        src={embed.src}
        title={alt}
        className={className}
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
        loading="lazy"
      />
    );
  }

  return src.includes("instagram.com") ? (
    <InstagramCover src={embed.src} alt={alt} className={className} />
  ) : (
    <iframe
      src={embed.src}
      title={alt}
      tabIndex={-1}
      loading="lazy"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

function InstagramCover({ src, alt, className }: { src: string; alt: string; className: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // El embed de Instagram no baja de ~326px de ancho: se dibuja a 400px y se
  // escala al tamaño del recuadro.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / IG_WIDTH));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} data-embed={src} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {scale > 0 && (
        <iframe
          src={src}
          title={alt}
          tabIndex={-1}
          aria-hidden="true"
          scrolling="no"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-700"
          style={{
            width: IG_WIDTH,
            height: IG_HEADER + IG_WIDTH * 2,
            transform: `scale(${scale}) translateY(-${IG_HEADER}px)`,
            opacity: loaded ? 1 : 0,
          }}
        />
      )}
    </div>
  );
}
