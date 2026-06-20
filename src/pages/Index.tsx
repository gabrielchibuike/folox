import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Navigation from "../components/Navigation";

const Index = () => {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0715] text-white overflow-x-hidden ">
      <Navigation />

      <section
        ref={(el) => (sectionsRef.current[0] = el)}
        id="home"
        className="min-h-screen relative "
      >
        <Hero />
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-[#905df8]" />
        </div>
      </section>

      <section
        ref={(el) => (sectionsRef.current[1] = el)}
        id="about"
        className="min-h-screen py-20 "
      >
        <About />
      </section>

      <section
        ref={(el) => (sectionsRef.current[2] = el)}
        id="skills"
        className="min-h-screen py-20"
      >
        <Skills />
      </section>

      <section
        ref={(el) => (sectionsRef.current[3] = el)}
        id="projects"
        className="min-h-screen py-20"
      >
        <Projects />
      </section>

      <section
        ref={(el) => (sectionsRef.current[4] = el)}
        id="contact"
        className="min-h-screen py-20"
      >
        <Contact />
      </section>
    </div>
  );
};

export default Index;
