"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".about-anim",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, { scope: container });

  return (
    <section ref={container} id="about" className="min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 bg-gray-50 dark:bg-gray-900 text-foreground overflow-hidden">
      <h2 className="about-anim text-3xl sm:text-5xl font-bold mb-8 opacity-0">About Us</h2>
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center">
          <p className="about-anim text-base sm:text-lg mb-4 opacity-0">
            We are a team of dedicated professionals committed to delivering high-quality solutions.
          </p>
          <p className="about-anim text-base sm:text-lg opacity-0">
            Our mission is to create impactful and innovative products that solve real-world problems.
          </p>
        </div>
        <div className="about-anim bg-gray-200 dark:bg-gray-800 h-64 rounded-lg flex items-center justify-center opacity-0">
          <span className="text-gray-500 dark:text-gray-400">Placeholder Image</span>
        </div>
      </div>
    </section>
  );
}
