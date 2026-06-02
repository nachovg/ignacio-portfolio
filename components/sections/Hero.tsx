"use client"

import { useEffect, useState, useRef } from "react";
import TypingRole from "../ui/TypingRole";
import Image  from "next/image";

export function Hero() {
    const [scrollY, setScrollY] = useState(0);
    const heroRef = useRef<HTMLElement | null>(null);
    const [typingKey, setTypingKey] = useState(0);

    useEffect(() => {
      const handleScroll = () => {
        setScrollY(window.scrollY);
      };

      handleScroll();
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!heroRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTypingKey((prev) => prev + 1);
        }
      },
      {
        threshold: 1,
      }
    );

    observer.observe(heroRef.current);

    return () => observer.disconnect();
  }, []);



  const moveY = Math.min(scrollY * 0.25, 120);
  const opacity = Math.max(1 - scrollY / 400, 0);

  return (
   <section className="px-6 pt-32 pb-24" id="home" ref={heroRef}>

  <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
    <div  style={{
          transform: `translateY(-${moveY}px)`,
          opacity,
        }}
        className="transition-transform">

     <TypingRole key={typingKey}/>

      <h1 className="text-5xl font-bold tracking-tight text-slate-900 md:text-7xl">
        Ignacio Villalobos
      </h1>

      <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
        Senior Frontend Engineer with full-stack experience, building fast and reliable web and mobile experiences.
      </p>

      <p className="mt-4 text-base text-slate-600">
        Focused on React, React Native, TypeScript, and clean frontend architecture.
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="#projects"
          className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-600 hover:text-emerald-600"
        >
          Contact Me
        </a>
      </div>
    </div>

      <div className="flex justify-center md:justify-end">
        <div className="h-100 w-70 overflow-hidden bg-white">
          <Image
            style={{
            transform: `translateY(-${moveY}px)`,
            opacity,
          }}
            src="/profile_pic.png"
            alt="Portfolio visual"
            className="bg-slate-50 h-full transition-transform"
            width={280}
            height={400}
            priority
          />
        </div>
    </div>
  </div>
</section>
  );
}