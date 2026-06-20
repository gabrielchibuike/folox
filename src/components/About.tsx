import { Code, Palette, Zap, Heart } from "lucide-react";

const About = () => {
  const highlights = [
    {
      index: "01",
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, highly scalable, and self-documenting solutions.",
    },
    {
      index: "02",
      icon: Palette,
      title: "Design Focus",
      description: "Creating beautiful, pixel-perfect, and user-centric digital products.",
    },
    {
      index: "03",
      icon: Zap,
      title: "Performance",
      description: "Optimizing for maximum loading speed, SEO, and runtime efficiency.",
    },
    {
      index: "04",
      icon: Heart,
      title: "Craftsmanship",
      description: "Bringing genuine care, human design, and refinement to every project.",
    },
  ];

  const stats = [
    { number: "10+", label: "Projects Completed" },
    { number: "05+", label: "Years Experience" },
    { number: "07+", label: "Happy Clients" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-8 mb-16 select-none">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#905df8] tracking-widest">02 // THE PROFILE</span>
          <div className="h-[1px] w-12 bg-[#905df8]/30" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-2 md:mt-0">
          About Me
        </h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Side: Journey text and technical metrics */}
        <div className="lg:col-span-6 space-y-10">
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide uppercase">
              Engineering with Intent
            </h3>
            <p className="text-slate-400 leading-relaxed">
              With over 5 years of experience in full-stack development,
              I've had the privilege of working with startups and
              established companies to bring innovative ideas to life. My
              journey began with a curiosity for how things work and evolved
              into a passion for creating digital solutions that make a
              difference.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I specialize in modern web technologies including React,
              Node.js, TypeScript, and cloud platforms. When I'm not coding,
              you'll find me exploring new technologies, contributing to
              open source projects, or mentoring aspiring developers.
            </p>
          </div>

          {/* Minimalist Stats Rows */}
          <div className="border-t border-white/5 divide-y divide-white/5">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-4 group hover:bg-white/[0.01] px-2 transition-all duration-300"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-slate-500 group-hover:text-slate-300 transition-colors">
                  {stat.label}
                </span>
                <span className="font-mono text-2xl font-bold text-[#905df8]">
                  {stat.number}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Core Highlight Cards Grid */}
        <div className="lg:col-span-6 grid sm:grid-cols-2 gap-px bg-white/5 border border-white/5">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-[#0f0715] p-8 space-y-6 hover:bg-[#905df8]/5 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Subtle hover line on card top */}
              <div className="absolute top-0 left-0 w-0 h-[1.5px] bg-[#905df8] group-hover:w-full transition-all duration-500" />

              <div className="flex justify-between items-start">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center bg-white/[0.02] text-[#905df8] group-hover:border-[#905df8]/50 group-hover:text-white transition-all duration-500">
                  <item.icon className="w-4 h-4" />
                </div>
                <span className="font-mono text-xs text-slate-600 group-hover:text-[#905df8] transition-colors">
                  //{item.index}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-lg font-bold text-white tracking-wide uppercase">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
