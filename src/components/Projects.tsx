"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { urlForImage } from "@/sanity/lib/image";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

type ProjectData = {
  _id: string;
  title: string;
  description: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: any;
  videoUrl?: string;
};

export default function Projects({ projects = [] }: { projects?: ProjectData[] }) {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".projects-title",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".project-card",
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, { scope: container });

  return (
    <section ref={container} id="projects" className="min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 bg-gray-50 dark:bg-gray-900 text-foreground overflow-hidden">
      <h2 className="projects-title text-3xl sm:text-5xl font-bold mb-12 text-center opacity-0">Selected Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full">
        {projects.length > 0 ? (
          projects.map((project) => (
            <div key={project._id} className="project-card flex flex-col group cursor-pointer opacity-0">
              <div className="relative bg-gray-300 dark:bg-gray-800 h-64 rounded-t-xl flex items-center justify-center overflow-hidden">
                {project.videoUrl ? (
                  <video
                    src={project.videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : project.image ? (
                  <Image
                    src={urlForImage(project.image)?.url() || ''}
                    alt={project.image.alt || project.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <span className="text-gray-500 dark:text-gray-400">No Image</span>
                )}
              </div>
              <div className="p-6 bg-white dark:bg-black border border-t-0 border-gray-200 dark:border-gray-800 rounded-b-xl flex-grow">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{project.description}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">
            No projects found. Add some in Sanity Studio!
          </div>
        )}
      </div>
    </section>
  );
}
