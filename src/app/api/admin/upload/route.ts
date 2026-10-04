import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import { deleteUpload, saveUpload } from "@/lib/uploads";

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  const workId = form.get("workId");
  const kind = form.get("kind");

  if (!(file instanceof File) || typeof workId !== "string") {
    return NextResponse.json({ error: "Faltan datos" }, { status: 400 });
  }

  const work = await prisma.work.findUnique({ where: { id: workId } });
  if (!work) return NextResponse.json({ error: "Trabajo no encontrado" }, { status: 404 });

  let url: string;
  try {
    url = await saveUpload(file, workId);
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
