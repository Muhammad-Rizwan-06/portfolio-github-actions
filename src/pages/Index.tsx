import { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import { scrollToId } from "@/lib/scroll";

interface IndexProps {
  section?: string;
}

const Index = ({ section }: IndexProps) => {
  useEffect(() => {
    if (!section) return;
    // Wait a frame so sections have mounted before scrolling.
    const t = setTimeout(() => scrollToId(section), 100);
    return () => clearTimeout(t);
  }, [section]);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
};

export default Index;
