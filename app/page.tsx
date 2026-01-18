import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Services from "@/components/sections/Services";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import OldPortfolios from "@/components/sections/OldPortfolios";

export default function Home() {
  return (
    <main>
      <Hero />
      <Achievements />
      <About />
      <Process />
      <Skills />
      <Projects />
      <Testimonials />
      <Services />
      <Experience />
      <FAQ />
      <OldPortfolios />
      <Contact />
    </main>
  );
}
