// Carga trabajos de ejemplo tomados del CV/Portfolio #AS2026.
// Uso: npm run db:seed            (solo si no hay trabajos)
//      npm run db:seed -- --force (borra los trabajos y vuelve a cargar)
import "dotenv/config";
import { randomUUID } from "node:crypto";
import { readdirSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

const url = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
const db = new Database(url.replace(/^file:/, ""));
const force = process.argv.includes("--force");

const works = [
  {
    // Todo embebido desde Instagram: portada y galería son links a posts.
    slug: "cardio",
    title: "CARDIO",
    category: "Clubbing / Dance Culture",
    description: "Creación, diseño gráfico, ilustración, comisariado y producción.",
    cover: "https://www.instagram.com/p/C6JD2NKoP2Q/",
    links: [
      "https://www.instagram.com/p/DD0JCwKRTqb/",
      "https://www.instagram.com/p/DDp_SYYR8XB/",
      "https://www.instagram.com/p/DDcOpVgxALE/",
      "https://www.instagram.com/p/DCZwWmDudR2/",
      "https://www.instagram.com/p/DB9yLPDK4iK/",
      "https://www.instagram.com/p/C6gDXePKPnm/",
    ],
  },
  {
    slug: "parets-forum",
    title: "Parets Forum",
    category: "Gestión cultural · Festival",
    year: "2020 — Present",
    client: "Parets",
    cover: "05.jpg",
    videoUrl: "https://www.instagram.com/p/CTm9mS1jdxn/",
    description:
      "Parets es una plataforma creativa y de gestión cultural que desarrolla contenido artístico multidisciplinar, festivales e intervenciones en el espacio público y privado. Parets Forum aglutina arte, fotografía, moda, música, danza y nuevas tecnologías a través de exposiciones, charlas, performances y una feria de producto, con marcas privadas y entidades públicas. Colaboraciones con Felipe Pantone, Amore, Ausias Pérez, Nuria Mora, Ralphie Choo, Boldtron y muchos más; proyectos como Art a La Marina, Al Port y la campaña Puma x FPstudio.",
  },
  {
    slug: "trimarchi",
    title: "TRImarchi by Domestika",
    category: "Producción general · Comisariado",
    year: "2023",
    client: "Domestika",
    cover: "01.jpg",
    description:
      "Producción, creatividad y comisariado artístico de TRImarchi by Domestika, el “Encuentro” de Diseño considerado el más grande del mundo por su convocatoria. Más de 20 años en Mar del Plata reuniendo a más de 9.000 personas entre conferencias, shows y fiestas audiovisuales. Su primera edición internacional fue en 2023 en el Círculo de Bellas Artes de Madrid, donde realicé la producción general.",
  },
  {
    slug: "0800-don-rouch",
    title: "0800 Don Rouch",
    category: "Dirección creativa · Comunicación",
    year: "2023",
    client: "0800 Don Rouch",
    cover: "02.jpg",
    videoUrl: "https://www.instagram.com/p/CtKOXYEq6_M/",
    description:
      "Dirección creativa y comunicación. En seis meses la cuenta sumó 13k seguidores, las views se duplicaron —algunas superando el medio millón— y las ventas online crecieron gracias a las pautas y colaboraciones desarrolladas.",
  },
  {
    slug: "trinidad",
    title: "Trinidad",
    category: "Dirección creativa · Branding · Producto",
    year: "2020 — 2022",
    client: "Trinidad Rugs",
    cover: "01.jpg",
    description:
      "Ediciones limitadas de alfombras artesanales diseñadas por artistas contemporáneos, con tratamiento de obra de arte: firmadas y certificadas. La marca fue destacada en HYPEBEAST y HYPEART. Dirección creativa, branding, website, desarrollo de producto y comisariado artístico.",
  },
  {
    slug: "apparelsy",
    title: "Apparelsy",
    category: "Dirección creativa · Producto",
    year: "2020 — 2022",
    client: "Apparelsy",
    cover: "04.jpg",
    description:
      "Marca de streetwear con drops de ediciones limitadas en colaboración con artistas como Okuda, Demsky, Nano4814 o Nuria Mora. Dirección creativa, desarrollo de producto, branding y comisariado artístico. También diseñé el UX/UI de la app de la marca, seleccionada por la aceleradora Lanzadera.",
  },
  {
    slug: "viela-digital-movistar",
    title: "Viela Digital × Movistar+",
    category: "Dirección creativa · Branded content",
    year: "2016 — 2020",
    client: "Movistar+",
    cover: "01.jpg",
    videoUrl: "https://vimeo.com/vieladigital",
    description:
      "Director creativo en Viela Digital para el Branded Content de Movistar+: piezas de Canal #0 con Broncano, Buenafuente, Michael Robinson y Raquel Sánchez Silva, entre otros. Formatos, guiones, arte y entrevistas en rodaje, promos, bumpers y cortinillas de M+. Misma dinámica para KPMG, Wayra, MSI o la FAD, además de la imagen corporativa de Viela y de los filmmakers 11:11.",
  },
  {
    slug: "v1s1on",
    title: "V1S1ON",
    category: "Formato original · Audiovisual",
    year: "2019",
    client: "Viela × 11:11",
    cover: "01.jpg",
    videoUrl: "https://vimeo.com/v1s1on",
    description:
      "Proyecto propio de Viela y 11:11: una serie de perfiles de un minuto protagonizados por profesionales de distintos rubros que cuentan su visión sobre su trabajo.",
  },
  {
    slug: "under-transmedia",
    title: "Under Transmedia",
    category: "Dirección artística · Rebranding",
    year: "2013 — 2016",
    client: "Underground Producciones",
    cover: "02.jpg",
    description:
      "Dirección artística en Underground Producciones: formatos de nuevos negocios y transmedia, rebranding corporativo y creación de la marca Under Transmedia. Imagen y arte de series multipremiadas como Historia de un Clan, El Marginal, Viudas e hijos del Rock & Roll y Educando a Nina.",
  },
  {
    slug: "duo",
    title: "DUO",
    category: "Idea original · Comisariado · Producción",
    year: "2015",
    client: "Gobierno de la Ciudad de Buenos Aires",
    cover: "01.jpg",
    description:
      "Idea original, comisariado y producción del Proyecto DUO: 12 artistas intervinieron 6 medianeras de gran escala en Buenos Aires —Felipe Pantone vs Paul Loubet, Martín Ron vs Nase, Grolou vs Dame, entre otros— en una obra colaborativa pionera con gran repercusión mediática.",
  },
  {
    slug: "colorba",
    title: "ColorBA",
    category: "Arte urbano · Gestión cultural",
    year: "2016",
    client: "Gobierno de la Ciudad de Buenos Aires",
    cover: "02.jpg",
    description:
      "A raíz del éxito de DUO nació COLOR BA, la marca del Gobierno de la Ciudad de Buenos Aires para los proyectos de arte urbano en el espacio público, con el objetivo de transformar un barrio entero: La Boca. Tras varias ediciones, el barrio es conocido hoy como el Distrito de las Artes.",
  },
  {
    slug: "collage",
    title: "Collage",
    category: "Creatividad · Dirección de arte",
    year: "2010 — 2013",
    client: "Collage",
    cover: "02.jpg",
    description:
      "Creatividad y dirección de arte para Facebook, Samsung, Citibank, Lacoste, IRSA, Directv, Adidas, Nike, Motorola, Quilmes y Nokia, entre otros. Rebranding de la agencia, murales artísticos y comerciales, workshops y eventos de marca.",
  },
  {
    slug: "di-paola-latina",
    title: "di Paola Latina",
    category: "Creatividad · Promo y BTL",
    year: "2006 — 2010",
    client: "di Paola Latina",
    cover: "01.jpg",
    description:
      "Creatividad y dirección de arte en promociones y BTL para cuentas como La Nación, El Tiempo, Coca-Cola y Snickers.",
  },
  {
    slug: "inicios",
    title: "Inicios",
    category: "Diseño editorial · Ilustración",
    year: "2003 — 2006",
    client: "eBiz Guides",
    cover: "01.jpg",
    description:
      "Maquetación y diseño de las guías de negocio y turismo eBiz Guides, en paralelo a colaboraciones freelance con marcas de ropa y skate como diseñador e ilustrador.",
  },
];

const { count } = db.prepare("SELECT COUNT(*) AS count FROM Work").get();
if (count > 0 && !force) {
  console.log(`Ya hay ${count} trabajos: no se carga nada (usá --force para reemplazarlos).`);
  process.exit(0);
}

const now = Date.now();
const insertWork = db.prepare(`
  INSERT INTO Work (id, title, slug, category, year, client, description, coverImage, videoUrl, "order", published, createdAt, updatedAt)
  VALUES (@id, @title, @slug, @category, @year, @client, @description, @coverImage, @videoUrl, @order, 1, @now, @now)
`);
const insertImage = db.prepare(
  `INSERT INTO WorkImage (id, url, "order", workId) VALUES (?, ?, ?, ?)`
);

db.transaction(() => {
  db.prepare("DELETE FROM WorkImage").run();
  db.prepare("DELETE FROM Work").run();

  works.forEach((work, order) => {
    const id = randomUUID();
    const base = `/images/works/${work.slug}`;
    insertWork.run({
      id,
      title: work.title,
      slug: work.slug,
      category: work.category,
      year: work.year ?? null,
      client: work.client ?? null,
      description: work.description,
      coverImage: work.cover.startsWith("http") ? work.cover : `${base}/${work.cover}`,
      videoUrl: work.videoUrl ?? null,
      order,
      now,
    });

    if (work.links) {
      work.links.forEach((link, i) => insertImage.run(randomUUID(), link, i, id));
      return;
    }

    const files = readdirSync(path.join("public", "images", "works", work.slug))
      .filter((f) => f !== work.cover && /\.(jpe?g|png|webp)$/i.test(f))
      .sort();
    files.forEach((file, i) => insertImage.run(randomUUID(), `${base}/${file}`, i, id));
  });
})();

console.log(`Cargados ${works.length} trabajos de ejemplo.`);
