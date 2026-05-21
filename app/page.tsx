import Image from "next/image";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Articles } from "@/components/sections/Articles";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
     <main className="mx-auto max-w-5xl px-6 pt-24">
      <Hero />
      <About />
      <TechStack /> 
      <Experience /> 
      <Projects />
      <Articles />
      <Contact />
    </main>
    );
}
