import Hero from "@/components/Hero";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Projects from "@/components/Projects";
import Contacts from "@/components/Contacts";
import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";

export const revalidate = 60; // Revalidate every minute

export default async function Home() {
  const projectsQuery = groq`*[_type == "project"] | order(_createdAt desc) {
    _id,
    title,
    description,
    image,
    "videoUrl": video.asset->url
  }`;

  let projects = [];
  try {
    projects = await client.fetch(projectsQuery);
  } catch (error) {
    console.error("Failed to fetch projects from Sanity:", error);
  }

  return (
    <main className="flex min-h-screen flex-col font-sans">
      <Hero />
      <About />
      <Approach />
      <Projects projects={projects} />
      <Contacts />
    </main>
  );
}
