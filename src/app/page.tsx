import Header from "@/components/site/Header";
import HomeTriptych from "@/components/site/HomeTriptych";
import { getPublishedWorks } from "@/lib/works";

// Los trabajos se administran desde /admin: la home se genera en cada visita.
export const dynamic = "force-dynamic";

export default async function Home() {
  const works = await getPublishedWorks();

  return (
    <>
      <Header />
      <main>
        <HomeTriptych works={works} />
      </main>
    </>
  );
}
