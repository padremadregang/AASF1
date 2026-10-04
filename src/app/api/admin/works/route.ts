import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import { slugify } from "@/lib/slugify";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const works = await prisma.work.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(works);
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await req.json();
  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title) {
    return NextResponse.json({ error: "El título es obligatorio" }, { status: 400 });
  }

  const base = slugify(title) || "trabajo";
  let slug = base;
  let n = 1;
  while (await prisma.work.findUnique({ where: { slug } })) {
    n += 1;
    slug = `${base}-${n}`;
  }

  // Los trabajos nuevos van al principio de la lista.
  const first = await prisma.work.findFirst({ orderBy: { order: "asc" } });
  const order = first ? first.order - 1 : 0;

  const work = await prisma.work.create({
    data: {
      title,
      slug,
      order,
      category: body.category || null,
      year: body.year || null,
      client: body.client || null,
      published: false,
    },
  });

  return NextResponse.json(work, { status: 201 });
}
