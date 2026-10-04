import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import AdminNav from "@/components/admin/AdminNav";
import NewWorkForm from "@/components/admin/NewWorkForm";

export default async function NewWorkPage() {
  await requireAdmin();

  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-2xl space-y-8 px-6 py-12">
        <Link href="/admin/works" className="label text-ink-soft hover:text-ink">
          ← Todos los trabajos
        </Link>
        <h1 className="font-display text-3xl font-black uppercase">Nuevo trabajo</h1>
        <NewWorkForm />
      </main>
    </>
  );
}
