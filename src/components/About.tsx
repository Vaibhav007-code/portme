import { useRef, useEffect } from "react";
import { Code2, Palette, Zap, Shield } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Architecture",
    desc: "Building systems that scale. Every line intentional, every structure engineered for longevity.",
  },
  {
    icon: Palette,
    title: "Aesthetics",
    desc: "Crafting interfaces that captivate. Design is not decoration — it's the product.",
  },
  {
    icon: Zap,
    title: "Performance",
    desc: "Speed is a feature. Optimizing for the critical path, every render carefully considered.",
  },
  {
    icon: Shield,
    title: "Precision",
    desc: "Zero tolerance for technical debt. Clean, maintainable, well-documented code always.",
  },
];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "10+", label: "Projects Shipped" },
  { value: "5+", label: "Tech Stacks" },
  { value: "∞", label: "Coffee Consumed" },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-scale").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative section-pad bg-[#060606] border-t border-white/[0.04] overflow-hidden"
    >
      {/* Ambient */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl container-pad">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-12 md:mb-20 reveal">
          <div className="accent-line w-10 flex-shrink-0" />
          <span className="font-mono-custom text-[10px] uppercase tracking-[0.5em] text-primary/60">
            02 — About
          </span>
        </div>

        {/* Main Layout: 2-col on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

          {/* Left — Headline + Bio */}
          <div className="flex flex-col gap-8">
            <h2 className="text-display font-display uppercase font-bold leading-none reveal">
              <span className="block text-white">Building</span>
              <span className="block text-outline">Tomorrow's</span>
              <span className="block text-primary">Web.</span>
            </h2>

            <div className="flex flex-col gap-5 reveal" style={{ transitionDelay: "100ms" }}>
              <p className="text-white/50 leading-relaxed text-sm md:text-[15px]">
                I'm a <span className="text-white">Full Stack Developer</span> from India, passionate about building digital systems that combine robust engineering with refined visual experiences.
              </p>
              <p className="text-white/40 leading-relaxed text-sm md:text-[15px]">
                Currently diving deep into distributed systems, AI-powered tooling, and the intersection of code and design. I believe great software should be both technically sound and aesthetically beautiful.
              </p>

              <div className="flex flex-wrap gap-2 mt-2">
                {["Based in India", "IST (UTC+5:30)", "Available for freelance"].map((item) => (
                  <span key={item} className="tag-primary">{item}</span>
                ))}
              </div>
            </div>

            {/* Stats row - mobile friendly */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mt-4 reveal" style={{ transitionDelay: "180ms" }}>
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-1 p-4 glass border border-white/[0.04]">
                  <span className="stat-number text-3xl md:text-4xl text-primary">{value}</span>
                  <span className="font-mono-custom text-[9px] uppercase tracking-widest text-white/30">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Pillars grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
            {pillars.map(({ icon: Icon, title, desc }, idx) => (
              <div
                key={title}
                className="reveal glass-hover p-6 md:p-7 flex flex-col gap-5 group"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 border border-white/8 flex items-center justify-center text-white/40 group-hover:border-primary/40 group-hover:text-primary transition-all duration-300">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <span className="font-mono-custom text-[9px] text-white/10 group-hover:text-primary/30 transition-colors">
                    0{idx + 1}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-base uppercase font-bold tracking-wide text-white group-hover:text-primary transition-colors duration-300">
                    {title}
                  </h3>
                  <p className="text-[13px] text-white/35 leading-relaxed font-light">{desc}</p>
                </div>
                <div className="h-[1px] w-0 group-hover:w-full bg-primary/40 transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
