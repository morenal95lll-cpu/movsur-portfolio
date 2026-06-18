"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { id: "01", label: "ГЛАВНАЯ", href: "#hero" },
  { id: "02", label: "ОБО МНЕ", href: "#about" },
  { id: "03", label: "ПОДХОД", href: "#approach" },
  { id: "04", label: "ПРОЕКТЫ", href: "#projects" },
  { id: "05", label: "КОНТАКТЫ", href: "#contacts" },
];

export function Hero() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-black-100"
    >
      {/* Background/Video Avatar Placeholder */}
      <div className="absolute inset-0 z-0 flex justify-center items-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={() => setIsVideoLoaded(true)}
          className={`w-full h-full object-contain max-h-[80vh] md:max-h-screen transition-opacity duration-1000 ease-in-out ${
            isVideoLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/media/hero-avatar.mp4" type="video/mp4" />
        </video>
        {/* Vignette Overlay for dark cinematic feel */}
        <div className="absolute inset-0 bg-black-100/30 md:bg-black-100/10 mix-blend-multiply pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row justify-between w-full h-full mt-24 md:mt-0">
        {/* Left Side: Title & Subtitle */}
        <div className="flex flex-col justify-center mt-8 md:mt-0 max-w-sm">
          <h1 className="text-xl md:text-2xl font-light tracking-widest text-gold mb-6 uppercase">
            MOVSUR
          </h1>
          <p className="text-3xl md:text-5xl font-light leading-tight uppercase tracking-wide">
            СОЗДАЮ ТО,<br />
            ЧЕГО ВЧЕРА<br />
            ЕЩЕ НЕ СУЩЕСТВОВАЛО
          </p>
        </div>

        {/* Right Side: Navigation */}
        <div className="flex flex-col justify-center mt-16 md:mt-0 md:items-end space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className="group flex items-center space-x-4 text-sm md:text-base text-white/50 hover:text-white transition-colors duration-500"
              >
                <span className="text-gold font-mono">{link.id}</span>
                <span className="tracking-widest uppercase">{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
