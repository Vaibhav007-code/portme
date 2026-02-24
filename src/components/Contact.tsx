import { useRef, useEffect } from "react";
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    handle: "@Vaibhav007-code",
    href: "https://github.com/Vaibhav007-code",
    icon: Github,
    desc: "Code repositories",
  },
  {
    name: "LinkedIn",
    handle: "vaibhav-pathak",
    href: "https://www.linkedin.com/in/vaibhav-pathak-8b8991214/",
    icon: Linkedin,
    desc: "Professional network",
  },
  {
    name: "Twitter",
    handle: "@007Vaibhav_",
    href: "https://x.com/007Vaibhav_",
    icon: Twitter,
    desc: "Thoughts & updates",
  },
];

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      id="contact"
      ref={sectionRef}
      className="relative section-pad bg-[#040404] border-t border-white/[0.04] overflow-hidden"
    >
      {/* Ambient blobs */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-primary/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-primary/3 blur-[100px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl container-pad">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-12 md:mb-20 reveal">
          <div className="accent-line w-10 flex-shrink-0" />
          <span className="font-mono-custom text-[10px] uppercase tracking-[0.5em] text-primary/60">
            05 — Contact
          </span>
        </div>

        {/* Large CTA headline */}
        <div className="mb-12 md:mb-20">
          <h2 className="text-display font-display uppercase font-bold leading-none reveal">
            <span className="block text-white">Let's Build</span>
            <span className="block text-outline">Something</span>
            <span className="block text-primary">Together.</span>
          </h2>
        </div>

        {/* Description */}
        <p className="text-white/35 text-sm md:text-base leading-relaxed max-w-md mb-10 md:mb-16 reveal" style={{ transitionDelay: "100ms" }}>
          Whether you have a project idea, a job opportunity, or just want to collaborate —
          I'd love to hear from you. My inbox is always open.
        </p>

        {/* Email CTA */}
        <div className="reveal mb-14 md:mb-20" style={{ transitionDelay: "150ms" }}>
          <span className="font-mono-custom text-[9px] uppercase tracking-[0.5em] text-white/20 block mb-4">
            Direct Line
          </span>
          <a
            href="mailto:pathakvaibhav755@gmail.com"
            className="group flex items-start md:items-center gap-4 flex-col sm:flex-row"
          >
            <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#040404] transition-all duration-400 flex-shrink-0">
              <Mail size={20} />
            </div>
            <span className="font-display font-bold text-xl sm:text-3xl md:text-4xl xl:text-5xl text-white group-hover:text-primary transition-colors duration-400 tracking-tight uppercase break-all sm:break-normal leading-tight">
              pathakvaibhav755@gmail.com
            </span>
            <ArrowUpRight
              size={28}
              className="text-primary/30 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 flex-shrink-0 hidden md:block"
            />
          </a>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-gradient-to-r from-primary/20 via-white/5 to-transparent mb-12 md:mb-16 reveal" style={{ transitionDelay: "200ms" }} />

        {/* Social links grid */}
        <div className="flex flex-col gap-6">
          <span className="font-mono-custom text-[9px] uppercase tracking-[0.5em] text-white/20 reveal" style={{ transitionDelay: "220ms" }}>
            Social Channels
          </span>

          {/* Mobile: vertical list / Desktop: horizontal row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
            {socialLinks.map(({ name, handle, href, icon: Icon, desc }, idx) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal group glass-hover border border-white/[0.06] p-5 md:p-6 flex items-center gap-4 md:flex-col md:items-start"
                style={{ transitionDelay: `${240 + idx * 60}ms` }}
              >
                <div className="w-10 h-10 border border-white/8 flex items-center justify-center text-white/30 group-hover:border-primary/40 group-hover:text-primary transition-all duration-300 flex-shrink-0">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <div className="flex flex-col gap-0.5 flex-1 md:flex-none">
                  <span className="font-mono-custom text-[9px] uppercase tracking-widest text-white/20">
                    {desc}
                  </span>
                  <span className="font-display font-bold text-sm uppercase text-white group-hover:text-primary transition-colors duration-300">
                    {name}
                  </span>
                  <span className="font-mono-custom text-[10px] text-white/30 group-hover:text-primary/60 transition-colors hidden md:block">
                    {handle}
                  </span>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-white/15 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ml-auto md:ml-0 md:mt-auto flex-shrink-0"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Location info */}
        <div className="mt-14 md:mt-20 flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-10 border-t border-white/[0.04] reveal" style={{ transitionDelay: "360ms" }}>
          <div className="flex items-center gap-3">
            <div className="pulse-dot" />
            <span className="font-mono-custom text-[10px] uppercase tracking-[0.4em] text-white/20">
              India · IST (UTC+5:30) · Open to Remote
            </span>
          </div>
          <span className="font-mono-custom text-[9px] uppercase tracking-widest text-white/10">
            © 2026 Vaibhav Pathak
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
