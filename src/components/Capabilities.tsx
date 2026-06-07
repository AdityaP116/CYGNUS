"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CAPABILITIES_DATA, Capability } from "@/data/capabilities";
import { Cpu, Eye, HardDrive, Sparkles, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// Returns corresponding icon based on capability title
function getCapabilityIcon(title: string, color: string) {
  const iconClasses = cn(
    "h-6 w-6 transition-all duration-300 group-hover:scale-110",
    color === "primary" ? "text-primary" : "text-secondary"
  );
  switch (title) {
    case "Neural Processing":
      return <Cpu className={iconClasses} />;
    case "Computer Vision":
      return <Eye className={iconClasses} />;
    case "Memory Expansion":
      return <HardDrive className={iconClasses} />;
    case "Predictive Intelligence":
      return <Sparkles className={iconClasses} />;
    default:
      return <Cpu className={iconClasses} />;
  }
}

// Reusable interactive 3D Tilt Card
function CapabilityCard({ card }: { card: Capability }) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Setup motion values for mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Map mouse position to rotation coordinates
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 140,
    damping: 18,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 140,
    damping: 18,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Relative offset range: [-0.5, 0.5]
    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;

    mouseX.set(relativeX);
    mouseY.set(relativeY);

    // Set CSS properties for the spotlight reflection glow
    cardRef.current.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      // Simulate click or trigger interaction
      const event = new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        view: window,
      });
      cardRef.current?.dispatchEvent(event);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`System capability: ${card.title}. Status: ${card.status}. Metric: ${card.metric} ${card.metricLabel}`}
      style={{
        rotateX: tiltX,
        rotateY: tiltY,
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl glassmorphism p-6 transition-all duration-300 cursor-pointer select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:border-primary/40",
        card.color === "primary" ? "hover:border-primary/20" : "hover:border-secondary/20"
      )}
    >
      {/* Radial Hover Spotlight Overlay */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at var(--spotlight-x, 0px) var(--spotlight-y, 0px), rgba(${
            card.color === "primary" ? "0, 229, 255" : "138, 43, 226"
          }, 0.08), transparent 80%)`,
        }}
      />

      <div style={{ transform: "translateZ(30px)" }}>
        {/* Header container */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 border border-white/5 bg-white/[0.02] rounded-lg group-hover:border-white/10 transition-colors">
              {getCapabilityIcon(card.title, card.color)}
            </div>
            <h3 className="font-orbitron text-sm font-semibold tracking-wider text-white">
              {card.title}
            </h3>
          </div>
          <span className="font-mono text-[9px] tracking-widest text-white/30 border border-white/5 px-2 py-0.5 rounded-full">
            {card.status}
          </span>
        </div>

        {/* Description - Increased contrast for WCAG AA compliance (text-white/50 to text-white/70) */}
        <p className="font-inter text-xs leading-relaxed text-white/70 mb-8 max-w-sm">
          {card.description}
        </p>

        {/* Feature Spec Bullets */}
        <div className="flex flex-col gap-2 mb-8">
          {card.features.map((feat, idx) => (
            <div key={idx} className="flex items-center gap-2 font-mono text-[10px] text-white/40">
              <span className={cn("h-1 w-1 rounded-full", card.color === "primary" ? "bg-primary" : "bg-secondary")} />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Metrics */}
      <div
        style={{ transform: "translateZ(10px)" }}
        className="mt-auto pt-4 border-t border-white/5 flex items-end justify-between font-mono"
      >
        <div>
          <span className="block text-[8px] tracking-widest text-white/30 mb-0.5">
            {card.metricLabel}
          </span>
          <span className={cn(
            "text-base font-extrabold tracking-wider",
            card.color === "primary" ? "text-primary glow-primary" : "text-secondary glow-secondary"
          )}>
            {card.metric}
          </span>
        </div>
        <AlertCircle className="h-3.5 w-3.5 text-white/20 group-hover:text-white/40 transition-colors" />
      </div>
    </motion.div>
  );
}

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative w-full py-24 px-6 md:px-12 lg:px-20 bg-[#050505] overflow-hidden"
    >
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[500px] w-[500px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Section Title */}
        <div className="mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-secondary mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            <span>SYSTEM OVERVIEW // CAPABILITY MATRIX</span>
          </div>
          <h2 className="font-orbitron text-3xl font-extrabold tracking-wider text-white sm:text-4xl">
            CYBERNETIC ABILITIES
          </h2>
          <p className="mt-4 max-w-xl font-inter text-sm tracking-wide text-white/60 leading-relaxed">
            Expand the parameters of computation. Our procedural optimization layers restructure biological information, enabling enhanced interface execution.
          </p>
        </div>

        {/* Capability Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES_DATA.map((cap) => (
            <CapabilityCard key={cap.id} card={cap} />
          ))}
        </div>
      </div>
    </section>
  );
}
