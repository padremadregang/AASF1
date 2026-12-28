import type { MediaItem } from "@/lib/types";

// Lo que se muestra en miniatura (portada, grilla, galería).
export function thumbOf(item: MediaItem): string {
  return typeof item === "string" ? item : item.image;
}

// Lo que se abre en grande: el post/video enlazado o, si no hay, el archivo.
export function linkOf(item: MediaItem): string | undefined {
  return typeof item === "string" ? undefined : item.link;
}

export function isVideoFile(src: string) {
  return /\.(mp4|webm|mov)$/i.test(src);
}
