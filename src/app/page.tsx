import { prisma } from "@/lib/prisma";
import { services } from "@/lib/data";
import IntroLoader from "@/components/IntroLoader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import KineticStrip from "@/components/KineticStrip";
import Bio from "@/components/Bio";
import Timeline from "@/components/Timeline";
import WorkGrid from "@/components/WorkGrid";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Los trabajos se administran desde /admin: la home no puede quedar
// estática o los cambios no se reflejarían sin un rebuild.
export const dynamic = "force-dynamic";

export default async function Home() {
  const works = await prisma.work.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <IntroLoader items={works.map((w) => w.title)} />
      <Nav />
      <main>
        <Hero />
        <KineticStrip items={services} />
        <Bio />
        <Timeline />
        <WorkGrid works={works} />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
