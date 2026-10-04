# AASF1 — Portfolio de Andrés Sbrancia

Sitio en **Next.js 16** con un panel de administración (`/admin`) para subir y
ordenar trabajos. Los datos se guardan en **SQLite** con **Prisma 7**.

## Secciones

Home: intro, hero, servicios, bio, trayectoria, trabajos, clientes y contacto.
Cada trabajo tiene su página en `/trabajo/<slug>` con portada, galería, texto y
link a video.

Los textos fijos (servicios, trayectoria y clientes) están en `src/lib/data.ts`.
La bio y el contacto están en `src/components/Bio.tsx` y `src/components/Contact.tsx`.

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
