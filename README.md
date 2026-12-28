# AASF1 — Portfolio de Andrés Sbrancia

Sitio en **Next.js 16** con un panel de administración (`/admin`) para subir y
ordenar trabajos. Los datos se guardan en **SQLite** con **Prisma 7**.

## Secciones

- **Home** (`/`): logo, descripción breve y tres trabajos que van rotando.
- **Work** (`/work`): grilla de todos los trabajos publicados.
  Cada uno tiene su página en `/work/<slug>`: ficha, texto, video embebido
  (YouTube, Vimeo o Instagram) e imágenes numeradas que se abren en grande.
- **About** (`/about`): bio, experiencia, disciplinas y clientes.

Los textos fijos (descripción, bio, email, Instagram) están en `src/lib/site.ts`;
experiencia, disciplinas y clientes en `src/lib/data.ts`.

### Posts de Instagram y videos como imágenes

En el panel, tanto la portada como la galería aceptan, además de archivos, un
link de Instagram (post, reel), YouTube o Vimeo. Se muestran embebidos: en la
home, la grilla y las miniaturas el post de Instagram se recorta para que sólo
se vea la imagen; al abrirlo se ve el post completo (con carrusel).

## Puesta en marcha

```bash
npm install
cp .env.example .env        # y editá la contraseña y la clave secreta
npm run db:deploy           # crea la base de datos (prisma/dev.db)
npm run db:seed             # opcional: carga los 13 trabajos de ejemplo
npm run dev                 # http://localhost:3000
```

## Panel de administración

Entrá a `/admin` con la contraseña de `ADMIN_PASSWORD`. Desde ahí podés:

- crear trabajos (se crean como borrador),
- subir portada y galería (arrastrá para reordenar las imágenes),
- agregar link de video, publicar / despublicar y borrar,
- cambiar el orden de los trabajos en la home arrastrándolos.

Las imágenes subidas se guardan en `storage/uploads` (no se suben a git).

## Trabajos de ejemplo

`npm run db:seed` carga los proyectos del CV/Portfolio #AS2026 (Parets Forum,
TRImarchi, 0800 Don Rouch, Trinidad, Apparelsy, Viela × Movistar+, V1S1ON,
Under Transmedia, DUO, ColorBA, Collage, di Paola e Inicios) con imágenes
sacadas del PDF (`public/images/works`). Se pueden editar o borrar desde el
panel. `npm run db:seed -- --force` borra todos los trabajos y los vuelve a cargar.

## Publicación

El sitio guarda la base de datos y las imágenes en el disco del servidor, así
que necesita un hosting con disco persistente (por ejemplo Railway, Render o un
VPS). En Vercel habría que cambiar SQLite por Postgres y las imágenes por un
almacenamiento externo.

## Publicar online (Railway)

El sitio guarda la base de datos y las fotos subidas en disco, así que necesita
un servidor con disco permanente. En Railway:

1. **New Project → Deploy from GitHub repo** y elegí `AASF1`.
   En *Settings → Source* elegí la rama que querés publicar.
2. En el servicio: **clic derecho → Attach volume**, con *mount path* `/data`.
3. En **Variables** agregá:
   - `DATABASE_URL` = `file:/data/prod.db`
   - `UPLOADS_DIR` = `/data/uploads`
   - `ADMIN_PASSWORD` = tu contraseña para `/admin`
   - `ADMIN_SECRET` = un texto largo y aleatorio
4. **Settings → Networking → Generate Domain** para tener la dirección pública
   (después se puede conectar un dominio propio).

Al arrancar (`npm run start:prod`, ver `railway.json`) se aplican las
migraciones y, si la base está vacía, se cargan los trabajos de ejemplo.
