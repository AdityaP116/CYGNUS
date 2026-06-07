"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { Menu, X, Cpu } from "lucide-react";

const NAV_LINKS = [
  { name: "SYSTEM", href: "#system" },
  { name: "CAPABILITIES", href: "#capabilities" },
  { name: "AI CORE", href: "#aicore" },
  { name: "TIMELINE", href: "#timeline" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target as HTMLElement);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
      // update URL hash
      window.history.pushState(null, "", href);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-4 py-4 md:px-8">
      {/* Floating glass wrapper */}
      <div className="mx-auto max-w-7xl glassmorphism rounded-full px-6 py-3 transition-all duration-300 hover:border-primary/20 hover:shadow-[0_0_20px_rgba(0,229,255,0.05)]">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => scrollToSection(e, "#system")}
            aria-label="CYGNUS system platform home"
            className="flex items-center gap-2 font-orbitron text-xl font-bold tracking-[0.2em] text-white hover:opacity-95 transition-opacity"
          >
            <Cpu className="h-5 w-5 text-primary animate-pulse" />
            <span className="text-gradient">CYGNUS</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="relative font-orbitron text-xs tracking-[0.15em] text-white/70 transition-colors hover:text-primary hover:glow-primary"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Connect CTA Button */}
          <div className="hidden items-center md:flex">
            <button
              onClick={(e) => scrollToSection(e, "#aicore")}
              aria-label="Connect neural interface link"
              className="relative overflow-hidden px-5 py-2 font-orbitron text-[10px] font-bold tracking-[0.2em] text-[#050505] bg-primary clip-cyber-sm hover:bg-white transition-colors duration-300 hover:shadow-[0_0_15px_#00E5FF] cursor-pointer"
            >
              CONNECT NEURAL LINK
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle mobile menu"
            className="flex items-center justify-center text-white/80 hover:text-primary md:hidden cursor-pointer"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-20 left-4 right-4 z-30 glassmorphism rounded-2xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-5 text-center">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="font-orbitron text-sm tracking-[0.2em] text-white/80 hover:text-primary py-2"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-white/10 my-2" />
              <button
                onClick={(e) => scrollToSection(e, "#aicore")}
                className="w-full py-3 font-orbitron text-xs font-bold tracking-[0.25em] text-[#050505] bg-primary rounded-lg hover:bg-white transition-colors cursor-pointer"
              >
                CONNECT LINK
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

