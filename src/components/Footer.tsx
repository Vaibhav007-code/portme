const Footer = () => {
  const year = new Date().getFullYear();

  const sections = [
    {
      label: "Navigate",
      links: [
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
      ],
    },
    {
      label: "Social",
      links: [
        { name: "GitHub", href: "https://github.com/Vaibhav007-code" },
        { name: "LinkedIn", href: "https://www.linkedin.com/in/vaibhav-pathak-8b8991214/" },
        { name: "Twitter", href: "https://x.com/007Vaibhav_" },
      ],
    },
  ];

  return (
    <footer className="relative bg-[#020202] border-t border-white/[0.05] overflow-hidden">
      {/* Bg text watermark */}
      <div className="absolute bottom-0 right-0 font-display text-[18vw] font-bold uppercase text-white/[0.018] pointer-events-none select-none leading-none">
        VP
      </div>

      <div className="mx-auto max-w-7xl container-pad py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mb-14 md:mb-20">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <a href="#" className="flex items-center gap-3 self-start group">
              <div className="w-10 h-10 bg-primary text-[#040404] font-black text-lg flex items-center justify-center font-display group-hover:scale-105 transition-transform">
                V
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-mono-custom text-[11px] uppercase tracking-[0.3em] text-white">Vaibhav Pathak</span>
                <span className="font-mono-custom text-[9px] text-primary/50 tracking-[0.2em]">Full Stack Developer</span>
              </div>
            </a>
            <p className="text-white/25 text-[13px] leading-relaxed max-w-[260px]">
              Engineering robust systems with cinematic precision. Always building.
            </p>
            <div className="flex items-center gap-2">
              <div className="pulse-dot" />
              <span className="font-mono-custom text-[9px] uppercase tracking-[0.3em] text-white/20">Available for work</span>
            </div>
          </div>

          {/* Nav sections */}
          {sections.map(({ label, links }) => (
            <div key={label} className="flex flex-col gap-5">
              <span className="font-mono-custom text-[9px] uppercase tracking-[0.5em] text-white/20">{label}</span>
              <div className="flex flex-col gap-3">
                {links.map(({ name, href }) => (
                  <a
                    key={name}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="font-mono-custom text-[12px] text-white/35 hover:text-primary transition-colors duration-300 hover-underline self-start uppercase tracking-wider"
                  >
                    {name}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-white/[0.04]">
          <span className="font-mono-custom text-[9px] uppercase tracking-[0.4em] text-white/15">
            © {year} Vaibhav Pathak · All rights reserved
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-mono-custom text-[9px] uppercase tracking-[0.4em] text-white/20 hover:text-primary transition-colors duration-300 self-start sm:self-auto"
          >
            ↑ Back to top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
