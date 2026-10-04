import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import AdminNav from "@/components/admin/AdminNav";
import WorksList from "@/components/admin/WorksList";

export const dynamic = "force-dynamic";

export default async function AdminWorksPage() {
  await requireAdmin();
  const works = await prisma.work.findMany({ orderBy: { order: "asc" } });

  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-black uppercase">Trabajos</h1>
            <p className="label mt-1 text-ink-soft">Arrastrá ⠿ para cambiar el orden en la home</p>
          </div>
          <Link
            href="/admin/works/new"
            className="label rounded-full bg-ink px-5 py-3 text-paper hover:opacity-90"
          >
            + Nuevo trabajo
          </Link>
        </div>
        <WorksList works={works} />
      </main>
    </>
  );
}
