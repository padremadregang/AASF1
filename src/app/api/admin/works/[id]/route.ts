import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import { deleteUpload } from "@/lib/uploads";
import { slugify } from "@/lib/slugify";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;
  const work = await prisma.work.findUnique({
    where: { id },
    include: { images: { orderBy: { order: "asc" } } },
  });

  if (!work) return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  return NextResponse.json(work);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();

  const data: Record<string, unknown> = {};
  for (const key of ["title", "category", "year", "client", "description", "coverImage", "videoUrl", "published"] as const) {
    if (key in body) data[key] = body[key];
  }

  if (typeof body.title === "string" && body.title.trim()) {
    const existing = await prisma.work.findUnique({ where: { id } });
    if (existing && existing.title !== body.title) {
      const base = slugify(body.title) || "trabajo";
      let slug = base;
      let n = 1;
      while (await prisma.work.findFirst({ where: { slug, NOT: { id } } })) {
        n += 1;
        slug = `${base}-${n}`;
      }
      data.slug = slug;
    }
  }

  const work = await prisma.work.update({ where: { id }, data });
  return NextResponse.json(work);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;
  const work = await prisma.work.findUnique({
    where: { id },
    include: { images: true },
  });

  if (!work) return NextResponse.json({ error: "No encontrado" }, { status: 404 });

  if (work.coverImage) await deleteUpload(work.coverImage);
  for (const img of work.images) await deleteUpload(img.url);

  await prisma.work.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
