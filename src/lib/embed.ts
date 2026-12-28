// Convierte un link de YouTube, Vimeo o Instagram en una URL para <iframe>.
// Devuelve null si el link no se puede embeber (se muestra como enlace).
export type Embed = { src: string; aspect: string };

export function toEmbed(url: string): Embed | null {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\./, "");

  if (host === "youtu.be") {
    const id = u.pathname.slice(1);
    return id ? { src: `https://www.youtube-nocookie.com/embed/${id}`, aspect: "aspect-video" } : null;
  }
  if (host.endsWith("youtube.com")) {
    const id = u.searchParams.get("v") ?? u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1];
    const vertical = u.pathname.startsWith("/shorts/");
    return id
      ? { src: `https://www.youtube-nocookie.com/embed/${id}`, aspect: vertical ? "aspect-[9/16]" : "aspect-video" }
      : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = u.pathname.match(/(\d{6,})/)?.[1];
    return id ? { src: `https://player.vimeo.com/video/${id}?dnt=1`, aspect: "aspect-video" } : null;
  }
  if (host === "instagram.com") {
    const m = u.pathname.match(/^\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/);
    return m ? { src: `https://www.instagram.com/${m[1]}/${m[2]}/embed/`, aspect: "aspect-[4/5]" } : null;
  }
  return null;
}

// ¿Es un link externo (post o video) en lugar de una imagen subida?
export function isExternal(url: string) {
  return /^https?:\/\//.test(url);
}

// Deja el link limpio y estable: sin ?hl=es, &img_index=1, etc.
export function normalizeLink(url: string): string | null {
  let u: URL;
  try {
    u = new URL(url.trim());
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\./, "");
  if (host === "instagram.com") {
    const m = u.pathname.match(/^\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/);
    return m ? `https://www.instagram.com/${m[1]}/${m[2]}/` : null;
  }
  return toEmbed(u.toString()) ? u.toString() : null;
}
