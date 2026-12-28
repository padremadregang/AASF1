import Header from "@/components/site/Header";
import HomeTriptych from "@/components/site/HomeTriptych";
import { getWorkCards } from "@/lib/works";

export default function Home() {
  const works = getWorkCards();

  return (
    <>
      <Header />
      <main>
        <HomeTriptych works={works} />
      </main>
    </>
  );
}
