import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import { deleteUpload } from "@/lib/uploads";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;
  const image = await prisma.workImage.findUnique({ where: { id } });
  if (!image) return NextResponse.json({ error: "No encontrada" }, { status: 404 });

  await deleteUpload(image.url);
  await prisma.workImage.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
