import { MotionConfig } from "motion/react";
import { About } from "./About";
import { Academy } from "./Academy";
import { Certifications } from "./Certifications";
import { Contact } from "./Contact";
import { Cursor } from "./Cursor";
import { Education } from "./Education";
import { Experience } from "./Experience";
import { Expertise } from "./Expertise";
import { Hero } from "./Hero";
import { Labs } from "./Labs";
import { LogoMark } from "./LogoMark";
import { Methodology } from "./Methodology";
import { Navbar } from "./Navbar";
import { Projects } from "./Projects";
import { Publication } from "./Publication";

export function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Entrance curtain, lifted by CSS alone */}
      <div
        aria-hidden="true"
        className="intro-curtain pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-primary text-primary-foreground"
      >
        <LogoMark className="h-14" />
      </div>

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-background"
      >
        Skip to content
      </a>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Methodology />
        <Projects />
        <Labs />
        <Experience />
        <Education />
        <Publication />
        <Academy />
        <Certifications />
      </main>
      <Contact />
      <Cursor />
    </MotionConfig>
  );
}
