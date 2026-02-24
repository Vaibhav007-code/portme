import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[#040404]/85 backdrop-blur-2xl border-b border-white/[0.06]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="container-pad mx-auto flex items-center justify-between max-w-7xl">
          {/* Logo */}
          <a href="#" className="group flex items-center gap-3 flex-shrink-0">
            <div className="relative">
              <div className="w-9 h-9 bg-primary text-[#040404] font-black text-base flex items-center justify-center font-display transition-all duration-300 group-hover:scale-110">
                V
              </div>
              <div className="absolute -inset-1 border border-primary/30 scale-0 group-hover:scale-110 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-white font-mono-custom">
                Vaibhav
              </span>
              <span className="text-[9px] font-medium text-primary/60 tracking-[0.2em] font-mono-custom">
                Pathak.dev
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/50 hover:text-primary transition-colors duration-300 hover-underline"
              >
                {link.name}
              </a>
            ))}

            <a
              href="mailto:pathakvaibhav755@gmail.com"
              className="ml-4 flex items-center gap-2 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] border border-primary/40 text-primary hover:bg-primary hover:text-[#040404] transition-all duration-300"
            >
              <div className="pulse-dot" />
              Hire Me
            </a>
          </div>

          {/* Mobile Burger */}
          <button
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 group"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <span className="block w-6 h-[1.5px] bg-white transition-all duration-300 group-hover:bg-primary" />
            <span className="block w-4 h-[1.5px] bg-primary transition-all duration-300 group-hover:w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[200] flex flex-col bg-[#040404]"
          >
            {/* Bg decoration */}
            <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />
            <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-primary/3 blur-[100px] rounded-full pointer-events-none" />

            {/* Header */}
            <div className="relative z-10 container-pad py-5 flex items-center justify-between border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="pulse-dot" />
                <span className="font-mono-custom text-[9px] uppercase tracking-[0.4em] text-primary/60">
                  Navigation
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-primary/40 hover:text-primary transition-all duration-300"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            {/* Links */}
            <div className="relative z-10 flex flex-col justify-center flex-1 container-pad gap-2">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center gap-6 py-4 border-b border-white/[0.04] hover:border-primary/20 transition-all duration-300"
                >
                  <span className="font-mono-custom text-[10px] text-primary/30 group-hover:text-primary transition-colors">
                    0{idx + 1}
                  </span>
                  <span className="text-4xl font-display font-bold uppercase tracking-tight text-white group-hover:text-primary transition-colors duration-300">
                    {link.name}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="relative z-10 container-pad pb-8 pt-4 border-t border-white/[0.06]"
            >
              <a
                href="mailto:pathakvaibhav755@gmail.com"
                className="font-mono-custom text-[11px] text-white/40 hover:text-primary transition-colors"
              >
                pathakvaibhav755@gmail.com
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
