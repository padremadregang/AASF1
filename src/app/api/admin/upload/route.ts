import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import { deleteUpload, saveUpload } from "@/lib/uploads";
import { normalizeLink } from "@/lib/embed";

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  const link = form.get("link");
  const workId = form.get("workId");
  const kind = form.get("kind");

  // En lugar de un archivo se puede mandar un link (post de Instagram, YouTube, Vimeo).
  if (!(file instanceof File) && typeof link !== "string") {
    return NextResponse.json({ error: "Faltan datos" }, { status: 400 });
  }
  if (typeof workId !== "string") {
    return NextResponse.json({ error: "Faltan datos" }, { status: 400 });
  }

  const work = await prisma.work.findUnique({ where: { id: workId } });
  if (!work) return NextResponse.json({ error: "Trabajo no encontrado" }, { status: 404 });

  let url: string;
  try {
    if (file instanceof File) {
      url = await saveUpload(file, workId);
    } else {
      const clean = normalizeLink(String(link));
      if (!clean) throw new Error("El link no es de Instagram, YouTube o Vimeo");
      url = clean;
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "No se pudo subir la imagen";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (kind === "cover") {
    if (work.coverImage) await deleteUpload(work.coverImage);
    await prisma.work.update({ where: { id: workId }, data: { coverImage: url } });
    return NextResponse.json({ url });
  }

  const last = await prisma.workImage.findFirst({
    where: { workId },
    orderBy: { order: "desc" },
  });
  const image = await prisma.workImage.create({
    data: { url, workId, order: last ? last.order + 1 : 0 },
  });

  return NextResponse.json({ url, image });
}
