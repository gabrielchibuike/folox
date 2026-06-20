import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { num: "01", name: "Home", href: "#home" },
    { num: "02", name: "About", href: "#about" },
    { num: "03", name: "Skills", href: "#skills" },
    { num: "04", name: "Projects", href: "#projects" },
    { num: "05", name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Check if scrolled past threshold
      setIsScrolled(window.scrollY > 20);

      // Determine active section
      const sections = navItems.map((item) => item.href.substring(1));
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust offset to trigger section activations cleanly
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run once initially
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.substring(1));
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isOpen
          ? "bg-[#0f0715] border-b border-white/5 py-4"
          : isScrolled
          ? "bg-[#0f0715]/95 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent border-b border-transparent py-6"
      }`}
    >
      {/* Scroll Progress Indicator */}
      <div
        className="absolute bottom-0 left-0 h-[1.5px] bg-[#905df8] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo / Brand */}
          <div 
            onClick={() => scrollToSection("#home")}
            className="text-lg font-bold tracking-[0.25em] text-white cursor-pointer select-none group"
          >
            GABRIEL
            <span className="inline-block w-1.5 h-1.5 ml-1.5 bg-[#905df8] rounded-full group-hover:scale-125 transition-transform duration-300"></span>
          </div>

          {/* Desktop Navigation */}
          <div className="flex items-center gap-8 max-lg:hidden">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="relative py-1 text-[11px] font-mono uppercase tracking-[0.18em] transition-colors duration-300 flex items-center gap-1.5 group"
              >
                <span className="text-[#905df8]/50 group-hover:text-[#905df8] transition-colors duration-300">
                  {item.num}
                </span>
                <span
                  className={`${
                    activeSection === item.href.substring(1)
                      ? "text-white"
                      : "text-slate-400 group-hover:text-white"
                  }`}
                >
                  {item.name}
                </span>
                <span
                  className={`absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-[#905df8] to-purple-400 transition-all duration-300 ${
                    activeSection === item.href.substring(1) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Mobile Navigation Button */}
          <button
            className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors duration-200 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#0f0715] transition-all duration-500 lg:hidden ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col justify-center h-full max-w-7xl mx-auto px-8 pt-24 pb-12 space-y-8">
          {navItems.map((item, index) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              style={{ transitionDelay: `${index * 50}ms` }}
              className={`flex items-baseline gap-4 text-left py-2 border-b border-white/5 group transition-all duration-300 ${
                isOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
              }`}
            >
              <span className="font-mono text-xs text-[#905df8]">
                {item.num}
              </span>
              <span
                className={`text-2xl font-bold uppercase tracking-[0.1em] transition-colors duration-300 ${
                  activeSection === item.href.substring(1)
                    ? "text-[#905df8]"
                    : "text-slate-300 group-hover:text-white"
                }`}
              >
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
