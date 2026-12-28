// Un trabajo tal como está en content/works.json.
export type Work = {
  slug: string;
  title: string;
  category?: string;
  year?: string;
  client?: string;
  description?: string;
  // Imagen de /public (p. ej. "/images/works/duo/01.jpg") o link de Instagram/YouTube/Vimeo.
  cover?: string;
  images?: string[];
  // Video que se muestra junto al texto (YouTube, Vimeo o Instagram).
  video?: string;
};

export type WorkCard = Pick<Work, "slug" | "title" | "category" | "year" | "cover">;
