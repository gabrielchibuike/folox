import { useState, useRef } from "react";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TiltContainerProps {
  children: React.ReactNode;
}

const TiltContainer = ({ children }: TiltContainerProps) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Smooth tilt calculated from center offset
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(${isHovered ? 1.02 : 1}, ${isHovered ? 1.02 : 1}, 1)`,
        transition: isHovered ? "transform 0.05s linear" : "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)",
        transformStyle: "preserve-3d",
      }}
      className="relative group select-none cursor-pointer"
    >
      {children}
    </div>
  );
};

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Mail, href: "mailto:gabrielnwagu2002@gmail.com", label: "Email" },
  ];

  return (
    <div
      className="relative min-h-screen flex items-center pt-24 px-6 sm:px-12 lg:px-20 overflow-hidden"
      id="home"
    >
      {/* Premium Technical Grid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_80%,transparent_100%)]" />
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-[#905df8]/8 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
        <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-[#281644]/20 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center py-12">
        {/* Left Column: Text & Content */}
        <div className="lg:col-span-7 space-y-8 text-left">
          {/* Index & Section Label */}
          <div className="flex items-center gap-3 select-none">
            <span className="font-mono text-xs text-[#905df8] tracking-widest">01 // INTRODUCTION</span>
            <div className="h-[1px] w-12 bg-[#905df8]/30" />
          </div>

          {/* Main Hero Header */}
          <div className="space-y-3">
            <h1 className="text-5xl sm:text-7xl font-extrabold uppercase tracking-tight text-white leading-[0.9]">
              Gabriel <br />
              <span className="bg-gradient-to-r from-[#905df8] via-[#a882fa] to-white bg-clip-text text-transparent">
                Nwagu
              </span>
            </h1>
            <p className="text-lg sm:text-2xl font-medium tracking-wide text-slate-200">
              Full-Stack Web & Mobile Architect
            </p>
          </div>

          {/* Subtext description */}
          <p className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
            Crafting robust, high-performance digital systems with modern technologies.
            Specialized in React, Node.js, and scalable cloud architectures with a commitment
            to clean code and strict technical precision.
          </p>

          {/* Call to Actions & Social Links */}
          <div className="flex flex-wrap items-center gap-6 pt-4">
            <Button
              className="px-6 py-6 bg-transparent hover:bg-[#905df8]/10 text-white border border-white/10 hover:border-[#905df8] transition-all duration-300 font-mono text-xs tracking-wider uppercase rounded-none flex items-center gap-2 group"
            >
              Download Resume
              <Download className="w-4 h-4 text-[#905df8] group-hover:translate-y-0.5 transition-transform" />
            </Button>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white border border-white/5 hover:border-[#905df8]/50 bg-white/[0.01] hover:bg-[#905df8]/5 transition-all duration-300 group"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Premium Photo Container with 3D Tilt */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <TiltContainer>
            {/* Photo Wrap */}
            <div className="relative border border-white/10 p-3 bg-white/[0.01] backdrop-blur-sm transition-colors duration-500 hover:border-[#905df8]/40">
              <div className="relative w-[300px] h-[380px] sm:w-[360px] sm:h-[460px] lg:w-[400px] lg:h-[500px] bg-slate-900/60 overflow-hidden">
                <img
                  src="/Group 1.png"
                  alt="Gabriel Nwagu"
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out transform group-hover:scale-105"
                />

                {/* Tech overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0715] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
                <div className="absolute inset-0 border border-white/5 pointer-events-none" />

                {/* Visual scanline details */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-[#905df8]/20 group-hover:animate-ping" />
              </div>
            </div>
          </TiltContainer>
        </div>
      </div>
    </div>
  );
};

export default Hero;
