import { useRef, useEffect, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";

const projectData = [
  {
    id: "01",
    title: "Project CRAP",
    category: "Academic / EdTech",
    description:
      "A comprehensive academic resource platform designed for students, featuring structured content, real-time collaboration, and a clean interface for sharing notes and resources.",
    tech: ["Node.js", "SQLite", "React"],
    link: "https://crap-for-you.onrender.com",
    color: "#3b82f6",
    featured: true,
  },
  {
    id: "02",
    title: "Dabria",
    category: "Digital Product",
    description:
      "A personal digital journal with audio recording capabilities, rich text support, and an immersive dark-mode interface built for reflection and creativity.",
    tech: ["React", "Express", "SQLite"],
    link: "https://journal-dabria.vercel.app",
    color: "#8b5cf6",
    featured: false,
  },
  {
    id: "03",
    title: "CodeFuse",
    category: "Developer Tool",
    description:
      "An AI-powered developer tool that helps engineers write, understand, and refactor code using natural language. Integrated with Supabase for persistent sessions.",
    tech: ["Next.js", "OpenAI", "Supabase"],
    link: "https://codefuse-nine.vercel.app/",
    color: "#10b981",
    featured: false,
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.06 }
    );
    sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-scale").forEach((el) =>
      observer.observe(el)
    );
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative section-pad bg-[#060606] border-t border-white/[0.04] overflow-hidden"
    >
      {/* Ambient */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-primary/3 blur-[130px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl container-pad">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-12 md:mb-20 reveal">
          <div className="accent-line w-10 flex-shrink-0" />
          <span className="font-mono-custom text-[10px] uppercase tracking-[0.5em] text-primary/60">
            04 — Projects
          </span>
        </div>

        {/* Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <h2 className="text-display font-display uppercase font-bold leading-none reveal">
            <span className="block text-white">Selected</span>
            <span className="block text-outline">Work</span>
          </h2>
          <a
            href="https://github.com/Vaibhav007-code"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal flex items-center gap-2 text-white/30 hover:text-primary text-[11px] font-mono-custom uppercase tracking-[0.3em] transition-colors self-start md:self-end"
            style={{ transitionDelay: "100ms" }}
          >
            <Github size={14} />
            View All on GitHub
          </a>
        </div>

        {/* === MOBILE: Card stack === */}
        <div className="md:hidden flex flex-col gap-5">
          {projectData.map((project, idx) => (
            <div
              key={project.id}
              className="reveal group glass border border-white/[0.06] overflow-hidden w-full min-w-0"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Card top bar */}
              <div
                className="h-1 w-full transition-all duration-500"
                style={{ background: `linear-gradient(to right, ${project.color}, transparent)` }}
              />

              <div className="p-6 flex flex-col gap-5">
                {/* Header */}
                <div className="flex items-start justify-between gap-3 min-w-0">
                  <div className="flex flex-col gap-1 min-w-0 flex-1">
                    <span className="font-mono-custom text-[9px] uppercase tracking-[0.4em] text-primary/50 truncate">
                      {project.id} — {project.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl uppercase font-bold text-white leading-tight break-words">
                      {project.title}
                    </h3>
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 w-10 h-10 border border-white/10 flex items-center justify-center text-white/40 hover:bg-primary hover:border-primary hover:text-[#040404] transition-all duration-300"
                  >
                    <ArrowUpRight size={16} />
                  </a>
                </div>

                {/* Description */}
                <p className="text-[13px] text-white/35 leading-relaxed">{project.description}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* === DESKTOP: Kinetic list === */}
        <div className="hidden md:flex flex-col">
          {projectData.map((project, idx) => (
            <div
              key={project.id}
              className="reveal group relative border-b border-white/[0.05] py-10 xl:py-14 overflow-hidden cursor-default transition-all duration-500"
              style={{ transitionDelay: `${idx * 80}ms` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Hover background slide */}
              <div
                className="absolute inset-0 bg-white/[0.015] transition-all duration-500 origin-left"
                style={{ transform: hoveredId === project.id ? "scaleX(1)" : "scaleX(0)" }}
              />

              {/* Color accent bar on left */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-500"
                style={{
                  background: project.color,
                  opacity: hoveredId === project.id ? 1 : 0.15,
                }}
              />

              <div className="relative z-10 flex items-center gap-8 xl:gap-16 pl-6 xl:pl-10">
                {/* Number */}
                <span
                  className="font-mono-custom text-4xl xl:text-5xl font-bold transition-colors duration-500 flex-shrink-0"
                  style={{ color: hoveredId === project.id ? project.color : "rgba(255,255,255,0.08)" }}
                >
                  {project.id}
                </span>

                {/* Info */}
                <div className="flex-1 flex flex-col gap-2 min-w-0">
                  <span className="font-mono-custom text-[10px] uppercase tracking-[0.4em] text-white/25 group-hover:text-primary/50 transition-colors">
                    {project.category}
                  </span>
                  <h3
                    className="font-display text-4xl xl:text-6xl uppercase font-bold text-white leading-none tracking-tight group-hover:translate-x-2 transition-transform duration-500 truncate"
                  >
                    {project.title}
                  </h3>

                  {/* Description appears on hover */}
                  <p
                    className="text-sm text-white/30 leading-relaxed max-w-lg transition-all duration-500 overflow-hidden"
                    style={{
                      maxHeight: hoveredId === project.id ? "80px" : "0px",
                      opacity: hoveredId === project.id ? 1 : 0,
                      marginTop: hoveredId === project.id ? "8px" : "0px",
                    }}
                  >
                    {project.description}
                  </p>
                </div>

                {/* Tech + Link */}
                <div className="flex-shrink-0 flex flex-col items-end gap-6">
                  <div className="flex flex-wrap gap-2 justify-end">
                    {project.tech.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <a
                      href="https://github.com/Vaibhav007-code"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/20 hover:text-white/60 transition-colors"
                    >
                      <Github size={20} strokeWidth={1.5} />
                    </a>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 xl:w-16 xl:h-16 border border-white/10 flex items-center justify-center text-white/40 hover:bg-primary hover:border-primary hover:text-[#040404] transition-all duration-300 group/btn"
                    >
                      <ArrowUpRight size={22} className="group-hover/btn:rotate-12 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
