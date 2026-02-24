import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react";

const ROLES = ["Full Stack Developer", "Creative Engineer", "System Architect", "Problem Solver"];

const Hero = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Typewriter effect
  useEffect(() => {
    const current = ROLES[roleIdx];
    const speed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, displayText.length + 1));
        if (displayText.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(current.slice(0, displayText.length - 1));
        if (displayText.length - 1 === 0) {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIdx]);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-scale").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-[#040404] bg-dot-grid"
    >
      {/* Ambient glow blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/3 blur-[120px] rounded-full pointer-events-none" />

      {/* Gradient overlay bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#040404] to-transparent pointer-events-none" />

      {/* === CONTENT === */}
      <div className="relative z-10 container-pad mx-auto max-w-7xl w-full pt-28 pb-12 md:py-0">

        {/* Status badge - mobile & desktop */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex items-center gap-3 mb-8 md:mb-12"
        >
          <div className="pulse-dot" />
          <span className="font-mono-custom text-[10px] uppercase tracking-[0.4em] text-primary/70">
            Open to Opportunities
          </span>
        </motion.div>

        {/* Main heading */}
        <div className="overflow-hidden mb-4 md:mb-6">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-hero font-display uppercase font-bold leading-[0.85] tracking-[-0.04em]">
              <span className="block text-white">Vaibhav</span>
            </h1>
          </motion.div>
        </div>

        <div className="overflow-hidden mb-8 md:mb-10">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-hero font-display uppercase font-bold leading-[0.85] tracking-[-0.04em]">
              <span className="block text-outline">Pathak</span>
            </h1>
          </motion.div>
        </div>

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex items-center gap-3 mb-10 md:mb-16"
        >
          <div className="accent-line w-8 flex-shrink-0" />
          <div className="font-mono-custom text-sm md:text-base text-primary font-medium min-h-[1.4em]">
            {displayText}
            <span className="inline-block w-[2px] h-[1em] bg-primary ml-0.5 animate-pulse align-middle" />
          </div>
        </motion.div>

        {/* Split layout - description + CTA */}
        <div className="flex flex-col md:flex-row md:items-end gap-8 md:gap-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="text-sm md:text-base text-white/40 leading-relaxed max-w-sm md:max-w-xs font-light"
          >
            Bridging <span className="text-white/70">high-performance engineering</span> with{" "}
            <span className="text-white/70">cinematic design systems</span>. Built for the next web.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group flex items-center gap-3 px-6 py-3.5 bg-primary text-[#040404] font-bold text-[11px] uppercase tracking-[0.3em] hover:bg-white transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              View Work
              <ArrowDown size={14} className="group-hover:rotate-[-45deg] transition-transform duration-300" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-3 px-6 py-3.5 border border-white/10 text-white/60 font-bold text-[11px] uppercase tracking-[0.3em] hover:border-primary/40 hover:text-primary transition-all duration-300"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>

        {/* Social links - shown at bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex items-center gap-6 mt-12 md:mt-16 pt-8 md:pt-10 border-t border-white/[0.06]"
        >
          <span className="font-mono-custom text-[9px] uppercase tracking-[0.4em] text-white/20 mr-2 hidden sm:block">
            Follow
          </span>
          {[
            { icon: Github, href: "https://github.com/Vaibhav007-code", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/vaibhav-pathak-8b8991214/", label: "LinkedIn" },
            { icon: Twitter, href: "https://x.com/007Vaibhav_", label: "Twitter" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 flex items-center justify-center border border-white/8 text-white/30 hover:text-primary hover:border-primary/40 transition-all duration-300"
            >
              <Icon size={15} />
            </a>
          ))}

          {/* Stats - desktop only */}
          <div className="hidden md:flex items-center gap-10 ml-auto">
            {[
              { num: "3+", label: "Years Coding" },
              { num: "10+", label: "Projects Shipped" },
              { num: "5+", label: "Tech Stacks" },
            ].map(({ num, label }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <span className="stat-number text-2xl text-white">{num}</span>
                <span className="font-mono-custom text-[9px] uppercase tracking-widest text-white/30">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator - only desktop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2"
      >
        <span className="font-mono-custom text-[8px] uppercase tracking-[0.6em] text-white/20 rotate-90 translate-y-4">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-primary/40" />
      </motion.div>

      {/* Index number - desktop */}
      <div className="absolute top-1/2 -translate-y-1/2 right-6 hidden lg:flex flex-col items-center gap-1">
        <span className="font-mono-custom text-[8px] uppercase tracking-[0.5em] text-white/10 rotate-90">
          01 / 05
        </span>
      </div>
    </section>
  );
};

export default Hero;
