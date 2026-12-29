import Header from "@/components/site/Header";
import HomeCarousel from "@/components/site/HomeCarousel";
import { getWorkCards } from "@/lib/works";

export default function Home() {
  const works = getWorkCards();

  return (
    <div className="flex h-svh flex-col overflow-hidden">
      <Header />
      <main className="min-h-0 flex-1 pt-6 md:pt-8">
        <HomeCarousel works={works} />
      </main>
    </div>
  );
}
