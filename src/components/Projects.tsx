"use client";

import Image from "next/image";

export function Projects() {
  const displayProjects = [
    {
      _id: "1",
      title: "Project Alpha",
      description: "A premium digital experience.",
      category: "Web Development",
      coverImageUrl: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2194&auto=format&fit=crop",
    },
    {
      _id: "2",
      title: "Project Beta",
      description: "Cinematic brand identity.",
      category: "Branding",
      coverImageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    }
  ];

  return (
    <section id="projects" className="py-32 md:py-48 bg-black-100 text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-gold text-sm tracking-widest uppercase mb-16 md:mb-24">
          04 — Проекты
        </h2>

        <div className="mb-24">
          <h3 className="text-4xl md:text-6xl font-light uppercase tracking-wide leading-tight max-w-3xl">
            ИССЛЕДУЮ.<br />
            СОЗДАЮ.<br />
            ВОПЛОЩАЮ.
          </h3>
        </div>

        <div className="flex flex-col space-y-16 md:space-y-32">
          {displayProjects.map((project, idx) => (
            <div
              key={project._id}
              className="group relative flex flex-col md:flex-row gap-8 md:gap-16 items-center"
            >
              {/* Image / Video Wrapper */}
              <div className="w-full md:w-2/3 relative aspect-video overflow-hidden bg-black-300">
                <div className="absolute inset-0 z-10 bg-black-100/20 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />
                {project.coverImageUrl ? (
                  <Image
                    src={project.coverImageUrl}
                    alt={project.title}
                    fill
                    className="object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/20">
                    No Media
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div className="w-full md:w-1/3 flex flex-col space-y-6">
                <div className="text-gold font-mono text-sm">
                  0{idx + 1} / {project.category}
                </div>
                <h4 className="text-2xl md:text-3xl font-light uppercase tracking-wide">
                  {project.title}
                </h4>
                <p className="text-white/50 font-light leading-relaxed">
                  {project.description}
                </p>
                <a
                  href="#"
                  className="inline-block mt-4 text-sm tracking-widest uppercase text-white hover:text-gold transition-colors duration-300 border-b border-white/20 hover:border-gold pb-1 w-fit"
                >
                  Смотреть проект
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
