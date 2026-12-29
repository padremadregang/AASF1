# AASF1 — Portfolio de Andrés Sbrancia

Sitio estático hecho con **Next.js 16**, publicado en **Netlify**.

## Secciones

- **Home** (`/`): logo, descripción breve y una tira horizontal de portadas
  a pantalla completa (rueda del ratón, clic, flechas o deslizando). Las portadas
  se ven mejor en vertical 4:5, idealmente de 1600 × 2000 px.
- **Work** (`/work`): grilla con todos los trabajos. Cada uno tiene su página
  en `/work/<slug>`: ficha, texto, video e imágenes numeradas que se abren en grande.
- **About** (`/about`): bio, experiencia, disciplinas y clientes.

## Dónde se edita cada cosa

- **Trabajos:** `content/works.json`. Se muestran en el orden del archivo.
- **Descripción, bio, email e Instagram:** `src/lib/site.ts`.
- **Experiencia, disciplinas y clientes:** `src/lib/data.ts`.
- **Imágenes:** `public/images/works/<slug>/`.

### Agregar un trabajo

1. Subí las imágenes a `public/images/works/<slug>/` (en GitHub: *Add file → Upload files*).
2. Agregá un bloque en `content/works.json`:

```json
{
  "slug": "mi-trabajo",
  "title": "Mi trabajo",
  "category": "Dirección creativa",
  "year": "2025",
  "description": "Texto del trabajo.",
  "cover": "/images/works/mi-trabajo/01.jpg",
  "images": ["/images/works/mi-trabajo/02.jpg", "https://www.instagram.com/p/XXXXXXXX/"],
  "video": "https://www.youtube.com/watch?v=XXXXXXXX"
}
```

- `cover` e `images` aceptan imágenes del repo o links de Instagram, YouTube o Vimeo.
  Los posts de Instagram se recortan para que sólo se vea la imagen; al abrirlos
  se ve el post completo.
- Sólo `slug` y `title` son obligatorios.

Al guardar el cambio en GitHub, Netlify vuelve a publicar el sitio solo.

## Trabajar en local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera el sitio estático en out/
```

## Netlify

La configuración está en `netlify.toml`: comando `npm run build` y carpeta `out`.
