import Hero from "@/components/Hero";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Projects from "@/components/Projects";
import Contacts from "@/components/Contacts";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col font-sans">
      <Hero />
      <About />
      <Approach />
      <Projects />
      <Contacts />
    </main>
  );
}
