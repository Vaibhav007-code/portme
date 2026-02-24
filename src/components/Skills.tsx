import { useRef, useEffect, useState } from "react";
import { Cpu, Layout, Database, Layers, Terminal } from "lucide-react";

const skillCategories = [
  {
    id: "01",
    title: "Languages",
    icon: Terminal,
    color: "from-blue-500/10 to-transparent",
    items: [
      { name: "C++", level: 88 },
      { name: "Python", level: 82 },
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "Java", level: 72 },
    ],
  },
  {
    id: "02",
    title: "Frameworks",
    icon: Layout,
    color: "from-violet-500/10 to-transparent",
    items: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "Node.js", level: 88 },
      { name: "Express", level: 84 },
      { name: "Tailwind", level: 90 },
    ],
  },
  {
    id: "03",
    title: "Databases",
    icon: Database,
    color: "from-emerald-500/10 to-transparent",
    items: [
      { name: "PostgreSQL", level: 78 },
      { name: "MongoDB", level: 82 },
      { name: "Redis", level: 70 },
      { name: "SQLite", level: 80 },
      { name: "Prisma", level: 75 },
    ],
  },
  {
    id: "04",
    title: "DevOps & Tools",
    icon: Layers,
    color: "from-orange-500/10 to-transparent",
    items: [
      { name: "Docker", level: 70 },
      { name: "AWS", level: 65 },
      { name: "Git / GitHub", level: 92 },
      { name: "Vercel", level: 88 },
      { name: "Linux", level: 75 },
    ],
  },
];

const SkillBar = ({ name, level, visible }: { name: string; level: number; visible: boolean }) => (
  <div className="flex flex-col gap-1.5">
    <div className="flex items-center justify-between">
      <span className="font-mono-custom text-[11px] text-white/50 uppercase tracking-wide">{name}</span>
      <span className="font-mono-custom text-[10px] text-primary/60">{level}%</span>
    </div>
    <div className="h-[2px] bg-white/[0.06] overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-primary to-primary/40 transition-all duration-1000 ease-out"
        style={{ width: visible ? `${level}%` : "0%", transitionDelay: "300ms" }}
      />
    </div>
  </div>
);

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [cardVisible, setCardVisible] = useState<boolean[]>(new Array(skillCategories.length).fill(false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-scale").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Trigger skill bar animation when card becomes visible
  useEffect(() => {
    const timer = setTimeout(() => {
      setCardVisible((prev) => {
        const copy = [...prev];
        copy[activeTab] = true;
        return copy;
      });
    }, 200);
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative section-pad bg-[#040404] border-t border-white/[0.04] overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl container-pad">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-12 md:mb-20 reveal">
          <div className="accent-line w-10 flex-shrink-0" />
          <span className="font-mono-custom text-[10px] uppercase tracking-[0.5em] text-primary/60">
            03 — Skills
          </span>
        </div>

        {/* Headline + subtitle row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <h2 className="text-display font-display uppercase font-bold leading-none reveal">
            <span className="block text-white">Technical</span>
            <span className="block text-outline">Arsenal</span>
          </h2>
          <p className="text-white/30 text-sm max-w-xs reveal md:text-right" style={{ transitionDelay: "100ms" }}>
            Technologies I've mastered through real-world projects &amp; continuous learning.
          </p>
        </div>

        {/* === MOBILE: Tab-based layout === */}
        <div className="md:hidden flex flex-col gap-6 reveal" style={{ transitionDelay: "100ms" }}>
          {/* Tab buttons */}
          <div className="grid grid-cols-4 gap-1 p-1 glass border border-white/[0.06]">
            {skillCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(idx)}
                  className={`flex flex-col items-center gap-1.5 py-3 px-2 transition-all duration-300 ${
                    activeTab === idx
                      ? "bg-primary text-[#040404]"
                      : "text-white/30 hover:text-white/60"
                  }`}
                >
                  <Icon size={16} strokeWidth={1.5} />
                  <span className="font-mono-custom text-[8px] uppercase tracking-wider leading-none hidden xs:block">
                    {cat.title.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active tab content */}
          <div className="glass border border-white/[0.06] p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-lg uppercase font-bold text-white">
                {skillCategories[activeTab].title}
              </h3>
              <span className="font-mono-custom text-[10px] text-primary/40">
                {skillCategories[activeTab].id}
              </span>
            </div>
            {skillCategories[activeTab].items.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                visible={cardVisible[activeTab]}
              />
            ))}
          </div>
        </div>

        {/* === DESKTOP: 4-column grid === */}
        <div className="hidden md:grid grid-cols-4 gap-px bg-white/[0.04] border border-white/[0.06]">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="group reveal bg-[#040404] hover:bg-[#060606] transition-all duration-500 p-8 xl:p-10 flex flex-col gap-8 cursor-default relative overflow-hidden"
                style={{ transitionDelay: `${idx * 60}ms` }}
                onMouseEnter={() => {
                  setCardVisible((prev) => {
                    const copy = [...prev];
                    copy[idx] = true;
                    return copy;
                  });
                }}
              >
                {/* Bg gradient accent */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}
                />

                {/* Header */}
                <div className="relative flex items-start justify-between">
                  <div className="w-11 h-11 border border-white/8 flex items-center justify-center text-white/30 group-hover:border-primary/40 group-hover:text-primary transition-all duration-300">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <span className="font-mono-custom text-3xl font-bold text-white/[0.04] group-hover:text-white/8 transition-colors">
                    {cat.id}
                  </span>
                </div>

                {/* Title */}
                <div className="relative">
                  <h3 className="font-display text-xl uppercase font-bold text-white group-hover:text-primary transition-colors duration-300 mb-6">
                    {cat.title}
                  </h3>

                  {/* Skill bars */}
                  <div className="flex flex-col gap-4">
                    {cat.items.map((skill) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        visible={cardVisible[idx]}
                      />
                    ))}
                  </div>
                </div>

                {/* Bottom accent */}
                <div className="relative h-[1px] w-0 group-hover:w-full bg-primary/50 transition-all duration-700 mt-auto" />
              </div>
            );
          })}
        </div>

        {/* Ticker / Marquee of all skills */}
        <div className="mt-12 md:mt-16 overflow-hidden border-t border-white/[0.04] pt-8 reveal" style={{ transitionDelay: "200ms" }}>
          <div className="ticker-wrap">
            <div className="ticker-track select-none">
              {[...skillCategories.flatMap((c) => c.items.map((i) => i.name)), ...skillCategories.flatMap((c) => c.items.map((i) => i.name))].map(
                (name, idx) => (
                  <span
                    key={idx}
                    className="inline-block mx-6 font-mono-custom text-[10px] uppercase tracking-[0.3em] text-white/15"
                  >
                    {name} <span className="text-primary/30">·</span>
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
