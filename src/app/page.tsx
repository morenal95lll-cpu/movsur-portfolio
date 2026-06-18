import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Approach } from "@/components/Approach";
import { Projects } from "@/components/Projects";
import { Contacts } from "@/components/Contacts";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full h-full flex flex-col relative">
      <Hero />
      <About />
      <Approach />
      <Projects />
      <Contacts />
      <Footer />
    </main>
  );
}
