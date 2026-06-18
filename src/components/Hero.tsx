"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".hero-anim",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "power3.out" }
    );
  }, { scope: container });

  return (
    <section ref={container} id="hero" className="min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 bg-background text-foreground">
      <h1 className="hero-anim text-4xl sm:text-6xl font-bold mb-4 opacity-0">Hero Section</h1>
      <p className="hero-anim text-lg sm:text-xl text-center max-w-2xl opacity-0">
        This is the hero section of the website. It introduces the main concept and grabs the user&apos;s attention.
      </p>
    </section>
  );
}
