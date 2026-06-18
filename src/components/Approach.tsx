"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Approach() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".approach-title",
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
      ".approach-card",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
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
    <section ref={container} id="approach" className="min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 bg-background text-foreground overflow-hidden">
      <h2 className="approach-title text-3xl sm:text-5xl font-bold mb-12 text-center opacity-0">Our Approach</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="approach-card flex flex-col items-center text-center p-6 border border-gray-200 dark:border-gray-800 rounded-xl opacity-0">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-300">1</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Discovery</h3>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            We start by understanding your goals, audience, and challenges to form a solid foundation.
          </p>
        </div>
        <div className="approach-card flex flex-col items-center text-center p-6 border border-gray-200 dark:border-gray-800 rounded-xl opacity-0">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-300">2</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Design</h3>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            We create intuitive and visually appealing designs that align with your brand identity.
          </p>
        </div>
        <div className="approach-card flex flex-col items-center text-center p-6 border border-gray-200 dark:border-gray-800 rounded-xl opacity-0">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-300">3</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Development</h3>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            We build robust, scalable, and high-performance solutions using modern technologies.
          </p>
        </div>
      </div>
    </section>
  );
}
