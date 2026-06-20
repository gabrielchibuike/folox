import { useState } from "react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      id: 1,
      title: "Delight Collection",
      category: "Web Engineering",
      role: "Full-Stack Developer",
      // impact: "End-to-end storefront // Dynamic cart persistence",
      description:
        "A full-stack headless commerce application featuring dynamic shopping flows, state persistence, and responsive UI schemas.",
      longDescription:
        "Built with a modern stack, this full-stack storefront utilizes a React-based frontend decoupled from a REST API backend. It features dynamic cart state synchronization, search indexes, filtering matrices, and a custom checkout flow optimized for high-performance conversions.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Vercel"],
      github: "https://github.com/gabrielchibuike/Store-frontend",
      live: "https://store-frontend-sage-xi.vercel.app/",
      visualType: "delight",
    },
    {
      id: 2,
      title: "Lex Legal Law Group",
      category: "Web Design",
      role: "Frontend UX Engineer",
      // impact: "Editorial grid layouts // Smooth micro-interactions",
      description:
        "A premium, responsive corporate portal design with micro-interactions, editorial grid layouts, and smooth animations.",
      longDescription:
        "A custom bespoke web design built to represent high-end legal advisory groups. Features detailed practice areas, modern grid typography, responsive breakpoints, and custom CSS layouts optimized for professional visual storytelling.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
      github: "https://github.com/gabrielchibuike/LexLegal-Law-Group",
      live: "https://lex-legal-law-group.vercel.app/",
      visualType: "lex",
    },
    {
      id: 3,
      title: "nlogs",
      category: "Web Development",
      role: "Frontend Developer",
      description:
        "A full-stack headless commerce application featuring dynamic shopping flows, state persistence, and responsive UI schemas.",
      longDescription:
        "Built with a modern stack, this full-stack storefront utilizes a React-based frontend decoupled from a REST API backend. It features dynamic cart state synchronization, search indexes, filtering matrices, and a custom checkout flow optimized for high-performance conversions.",
      technologies: ["React", "Node.js", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
      github: "https://github.com/gabrielchibuike/Logs_marketplace",
      live: "https://nlogs.store",
      visualType: "nlogs",
    },
  ];

  const categories = ["All", "Web Engineering", "Web Design"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  // Ensure activeProject doesn't overflow if category changes
  const currentProjectIdx = activeProject >= filteredProjects.length ? 0 : activeProject;
  const currentProject = filteredProjects[currentProjectIdx];

  // Helper to render styled CSS mockup windows based on project type
  const projectImages: Record<string, string> = {
    delight: "/Screenshot From 2026-06-06 21-38-28.png",
    lex: "/Screenshot From 2026-06-06 21-32-45.png",
    nlogs: "/logo.jpeg",
  };

  const renderVisualMockup = (type: string) => {
    const imageSrc = projectImages[type];
    if (!imageSrc) return null;

    return (
      <div className="w-full h-full bg-[#0a060f] border border-white/5 flex flex-col overflow-hidden select-none">
        {/* Browser Chrome Bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/[0.02] shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
          </div>
          <div className="flex-1 mx-4">
            <div className="bg-white/[0.04] border border-white/5 rounded-sm px-3 py-1 font-mono text-[9px] text-slate-500 truncate">
              {type === "delight"
                ? "store-frontend-sage-xi.vercel.app"
                : "lex-legal-law-group.vercel.app"}
            </div>
          </div>
        </div>

        {/* Screenshot Image */}
        <div className="flex-1 overflow-hidden">
          <img
            src={imageSrc}
            alt={type === "delight" ? "Delight Collection" : "Lex Legal Law Group"}
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-8 mb-16 select-none">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#905df8] tracking-widest">04 // SELECTED WORKS</span>
          <div className="h-[1px] w-12 bg-[#905df8]/30" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-2 md:mt-0">
          Projects
        </h2>
      </div>

      {/* Category Filters */}
      <div className="flex justify-start border-b border-white/5 mb-12 select-none overflow-x-auto scrollbar-none">
        <div className="flex gap-8 pb-px">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setActiveProject(0);
              }}
              className="relative pb-4 text-[11px] font-mono uppercase tracking-[0.2em] transition-all duration-300 whitespace-nowrap group"
            >
              <span
                className={`${activeCategory === category
                  ? "text-[#905df8]"
                  : "text-slate-500 group-hover:text-slate-300"
                  }`}
              >
                {category}
              </span>
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#905df8] transition-all duration-300 ${activeCategory === category ? "w-full" : "w-0 group-hover:w-full"
                  }`}
              />
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <>
          {/* Active Featured Case Study Details */}
          <div className="mb-20 border border-white/5 bg-white/[0.005]">
            <div className="grid lg:grid-cols-12 gap-0">
              {/* Left Column: Technical Mockup Window */}
              <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-white/5 aspect-[4/3] sm:aspect-video lg:aspect-auto flex items-center justify-center p-6 bg-black/40">
                <div className="w-full h-full">
                  {renderVisualMockup(currentProject.visualType)}
                </div>
              </div>

              {/* Right Column: Case Study Data */}
              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 font-mono text-[10px] text-[#905df8] uppercase tracking-wider">
                    <span>{currentProject.category}</span>
                    <span>/</span>
                    <span className="text-slate-500">{currentProject.role}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                    {currentProject.title}
                  </h3>
                </div>

                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {currentProject.longDescription}
                </p>

                {/* Technical Impact Metric */}
                {/* <div className="border border-white/5 p-4 bg-white/[0.01]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 block mb-1">
                    ENGINEERING_IMPACT
                  </span>
                  <p className="text-sm font-mono text-white tracking-wide">
                    {currentProject.impact}
                  </p>
                </div> */}

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {currentProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 border border-white/10 font-mono text-[10px] uppercase text-slate-300 tracking-wider bg-white/[0.01]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <a
                    href={currentProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 bg-[#905df8] hover:bg-[#a882fa] text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2 select-none"
                  >
                    Live Demo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={currentProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 border border-white/10 hover:border-[#905df8] hover:text-white text-slate-300 font-mono text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2 select-none"
                  >
                    <Github className="w-4 h-4" />
                    Source
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Grid Selection Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => setActiveProject(index)}
                className={`text-left p-8 border hover:border-[#905df8]/50 transition-all duration-500 cursor-pointer flex flex-col justify-between group relative overflow-hidden ${activeProject === index
                  ? "border-[#905df8] bg-[#905df8]/5"
                  : "border-white/5 bg-white/[0.005]"
                  }`}
              >
                {/* Visual active tab dot */}
                {activeProject === index && (
                  <span className="absolute top-4 right-4 w-1.5 h-1.5 bg-[#905df8] rounded-full" />
                )}

                <div className="space-y-6">
                  {/* Card Header */}
                  <div className="flex justify-between items-baseline select-none">
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                      // 0{project.id}
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#905df8]">
                      {project.category}
                    </span>
                  </div>

                  {/* Card Title & Desc */}
                  <div className="space-y-3">
                    <h4 className="text-lg font-bold uppercase tracking-wide text-white group-hover:text-[#905df8] transition-colors duration-300">
                      {project.title}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Card footer: Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-6 border-t border-white/5 mt-6">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 border border-white/5 text-slate-500 font-mono text-[9px] uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-0.5 text-slate-600 font-mono text-[9px]">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="border border-white/5 p-16 text-center select-none font-mono text-sm text-slate-500">
          No projects found in this registry.
        </div>
      )}
    </div>
  );
};

export default Projects;
