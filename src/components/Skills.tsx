import { useState } from "react";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const skillCategories = {
    frontend: {
      title: "Frontend Architecture",
      skills: [
        { name: "React", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Next.js", level: 88 },
        { name: "Tailwind CSS", level: 92 },
        { name: "JavaScript (ES6+)", level: 90 },
        { name: "SCSS / CSS Modules", level: 85 },
      ],
    },
    backend: {
      title: "Backend Engineering",
      skills: [
        { name: "Node.js (Nest / Express)", level: 92 },
        { name: "TypeScript Node", level: 88 },
        { name: "PostgreSQL / MySQL", level: 85 },
        { name: "MongoDB", level: 82 },
        { name: "Redis Caching", level: 68 },
        { name: "Go (Golang)", level: 50 },
      ],
    },
    tools: {
      title: "DevOps & Infrastructure",
      skills: [
        { name: "Amazon Web Services (AWS)", level: 88 },
        { name: "Docker Containerization", level: 85 },
        { name: "Git / GitHub Actions", level: 95 },
        { name: "Vercel / Netlify CI/CD", level: 90 },
        { name: "RESTful APIs / GraphQL", level: 92 },
        { name: "System Design / Architecture", level: 85 },
      ],
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-8 mb-16 select-none">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#905df8] tracking-widest">03 // CORE CAPABILITIES</span>
          <div className="h-[1px] w-12 bg-[#905df8]/30" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-2 md:mt-0">
          Skills
        </h2>
      </div>

      {/* Category Selector Tabs */}
      <div className="flex justify-start border-b border-white/5 mb-12 select-none overflow-x-auto scrollbar-none">
        <div className="flex gap-8 pb-px">
          {Object.entries(skillCategories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className="relative pb-4 text-[11px] font-mono uppercase tracking-[0.2em] transition-all duration-300 whitespace-nowrap group"
            >
              <span
                className={`${
                  activeCategory === key
                    ? "text-[#905df8]"
                    : "text-slate-500 group-hover:text-slate-300"
                }`}
              >
                {category.title}
              </span>
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#905df8] transition-all duration-300 ${
                  activeCategory === key ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Skills Matrix Grid */}
      <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
        {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill) => (
          <div key={skill.name} className="space-y-3 group">
            {/* Label & Value */}
            <div className="flex justify-between items-baseline">
              <span className="text-sm font-semibold tracking-wide text-white uppercase group-hover:text-[#905df8] transition-colors duration-300">
                {skill.name}
              </span>
              <span className="font-mono text-[10px] text-slate-500 group-hover:text-white transition-colors duration-300">
                {skill.level}%
              </span>
            </div>

            {/* Custom Monochromatic Track */}
            <div className="h-[2px] bg-[#281644]/50 w-full relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-[#905df8] transition-all duration-1000 ease-out"
                style={{ width: `${skill.level}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Structured Info Footer Block */}
      <div className="mt-20 border border-white/5 bg-white/[0.01] p-8 sm:p-10 relative overflow-hidden">
        {/* Decorative corner lines */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/10" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/10" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/10" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/10" />

        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500 uppercase tracking-widest">
            <span>// FUTURE SCOPE</span>
          </div>
          <h3 className="text-lg font-bold text-white uppercase tracking-wider">
            Continuous Learning & Adaptability
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Technology evolves rapidly, and I believe in continuous learning.
            I'm currently exploring Web3 development, advanced AI model integration, and 
            cloud architecture performance engineering to remain at the leading edge of modern 
            systems engineering.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills;
