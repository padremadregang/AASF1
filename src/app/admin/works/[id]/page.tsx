import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import AdminNav from "@/components/admin/AdminNav";
import WorkEditor from "@/components/admin/WorkEditor";

export const dynamic = "force-dynamic";

export default async function EditWorkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const work = await prisma.work.findUnique({
    where: { id },
    include: { images: { orderBy: { order: "asc" } } },
  });
  if (!work) notFound();

  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="font-display mb-8 text-3xl font-black uppercase">{work.title}</h1>
        <WorkEditor work={work} />
      </main>
    </>
  );
}
