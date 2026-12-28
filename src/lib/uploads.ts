import { randomBytes } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

// Las imágenes subidas desde /admin se guardan fuera de /public: Next solo
// sirve los archivos de /public que existían al hacer el build, así que las
// servimos con la ruta /uploads/[...path].
// En producción se apunta UPLOADS_DIR a un disco permanente (p. ej. /data/uploads).
export const UPLOADS_DIR = path.resolve(process.env.UPLOADS_DIR ?? path.join(process.cwd(), "storage", "uploads"));
export const UPLOADS_URL = "/uploads";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB

export function extensionFor(mime: string): string | null {
  return ALLOWED_TYPES[mime] ?? null;
}

export async function saveUpload(file: File, workId: string): Promise<string> {
  const ext = extensionFor(file.type);
  if (!ext) throw new Error("Formato de imagen no soportado");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("La imagen supera los 20 MB");

  const safeWorkId = workId.replace(/[^a-zA-Z0-9_-]/g, "");
  const name = `${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
  const dir = path.join(UPLOADS_DIR, "works", safeWorkId);

  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));

  return `${UPLOADS_URL}/works/${safeWorkId}/${name}`;
}

// Solo borra archivos subidos por el admin; las imágenes de ejemplo
// (/images/...) son parte del repo y no se tocan.
export async function deleteUpload(url: string) {
  if (!url.startsWith(`${UPLOADS_URL}/`)) return;
  const filePath = path.join(UPLOADS_DIR, url.slice(UPLOADS_URL.length + 1));
  if (!filePath.startsWith(UPLOADS_DIR + path.sep)) return;
  try {
    await unlink(filePath);
  } catch {
    // ya no existe: nada que hacer
  }
}
