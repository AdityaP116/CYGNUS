"use client";

import { motion, type Variants } from "framer-motion";
import dynamic from "next/dynamic";
import { useLenis } from "lenis/react";
import { ArrowUpRight, Play } from "lucide-react";

// Dynamically import ThreeJS Canvas dependencies with SSR disabled
const CanvasContainer = dynamic(() => import("@/scenes/CanvasContainer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-primary/30 animate-pulse">
      [ INITIALIZING_WEBGL_SYNAPSE_SYSTEM... ]
    </div>
  ),
});

const CyborgHead = dynamic(() => import("@/scenes/CyborgHead"), {
  ssr: false,
});

export default function Hero() {
  const lenis = useLenis();

  // Animation configurations for the headline reveals
  const headlineWords = "THE NEXT STAGE OF HUMAN EVOLUTION".split(" ");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target as HTMLElement);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="system"
      className="relative flex min-h-screen w-full flex-col justify-center bg-[#050505] pt-20 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Background glowing decorations */}
      <div className="absolute top-1/4 -left-32 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 -z-10 h-96 w-96 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      {/* Grid container */}
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left column: Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 lg:col-span-7"
        >
          {/* Tagline label */}
          <motion.div
            variants={wordVariants}
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-primary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
            <span>OPERATIONAL CODE: CYGNUS-ALPHA</span>
          </motion.div>

          {/* Heading */}
          <h1 className="font-orbitron text-4xl font-extrabold tracking-wide text-white sm:text-5xl md:text-6xl leading-[1.1] select-none">
            {headlineWords.map((word, index) => (
              <span key={index} className="inline-block mr-3 overflow-hidden py-1">
                <motion.span
                  variants={wordVariants}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Subheading Description */}
          <motion.p
            variants={wordVariants}
            className="max-w-xl font-inter text-base tracking-wide text-white/50 leading-relaxed md:text-lg"
          >
            A cybernetic intelligence platform designed to merge human creativity with machine precision. Calibrate synaptic interfaces and control complex algorithmic states.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={wordVariants}
            className="flex flex-wrap gap-4 mt-4"
          >
            {/* Primary button: Enter System */}
            <button
              onClick={() => handleScroll("#aicore")}
              aria-label="Enter Cygnus AI system core section"
              className="group relative flex items-center gap-2 overflow-hidden bg-primary px-6 py-3 font-orbitron text-[11px] font-bold tracking-[0.2em] text-[#050505] clip-cyber hover:bg-white transition-colors duration-300 cursor-pointer"
            >
              <span>ENTER SYSTEM</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <div className="absolute inset-0 h-full w-full -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-shine" />
            </button>

            {/* Secondary button: Watch Protocol */}
            <button
              onClick={() => handleScroll("#timeline")}
              aria-label="Watch execution timeline protocol"
              className="group flex items-center gap-2 border border-white/10 bg-white/[0.02] backdrop-blur-md px-6 py-3 font-orbitron text-[11px] font-bold tracking-[0.2em] text-white/95 clip-cyber hover:border-secondary/50 hover:bg-white/[0.04] transition-colors duration-300 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-white/80 group-hover:fill-secondary text-transparent transition-all" />
              <span>WATCH PROTOCOL</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Right column: 3D Scene viewport wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="relative flex h-[350px] w-full items-center justify-center lg:col-span-5 lg:h-[500px]"
        >
          {/* Glowing ring shadow background */}
          <div className="absolute h-[250px] w-[250px] md:h-[350px] md:w-[350px] rounded-full border border-primary/5 bg-gradient-to-tr from-primary/5 to-secondary/5 blur-[50px] pointer-events-none" />

          {/* WebGL viewport Canvas */}
          <CanvasContainer className="h-full w-full select-none pointer-events-none md:pointer-events-auto">
            <CyborgHead />
          </CanvasContainer>

          {/* Technical labels in HUD format */}
          <div className="absolute top-2 right-2 border border-white/5 bg-white/[0.01] px-3 py-1.5 font-mono text-[9px] tracking-widest text-white/40">
            LOD: FULL // GPU_OK
          </div>
          <div className="absolute bottom-2 left-2 border border-white/5 bg-white/[0.01] px-3 py-1.5 font-mono text-[9px] tracking-widest text-white/40">
            SEC: CYBORG_HEAD_3D
          </div>
        </motion.div>
      </div>
    </section>
  );
}
