// Una imagen del trabajo:
// - "/images/works/x/01.jpg" (o .mp4): archivo del repo.
// - "https://www.instagram.com/p/…/": post embebido (miniatura recortada).
// - { "image": "/images/works/x/01.jpg", "link": "https://www.instagram.com/p/…/" }:
//   la miniatura es el archivo y, al abrirla, se ve el post de Instagram completo.
//   Con "fit": "contain" la imagen se ve entera (sin recortar), p. ej. flyers cuadrados.
export type MediaItem = string | { image: string; link?: string; fit?: "cover" | "contain" };

// Un trabajo tal como está en content/works.json.
export type Work = {
  slug: string;
  title: string;
  category?: string;
  year?: string;
  client?: string;
  description?: string;
  // Imagen de /public (p. ej. "/images/works/duo/01.jpg") o link de Instagram/YouTube/Vimeo.
  cover?: MediaItem;
  images?: MediaItem[];
  // Video que se muestra junto al texto (YouTube, Vimeo o Instagram).
  video?: string;
};

export type WorkCard = Pick<Work, "slug" | "title" | "category" | "year"> & {
  cover?: string;
  coverFit?: "cover" | "contain";
};
