"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import Terminal from "./Terminal";
import { Cpu, Zap, Database, Percent } from "lucide-react";
import { cn } from "@/lib/utils";

// Dynamically import ThreeJS Canvas dependencies with SSR disabled
const CanvasContainer = dynamic(() => import("@/scenes/CanvasContainer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-primary/30 animate-pulse">
      [ SYNCING_CORE_LIGHT_MATRIX... ]
    </div>
  ),
});

const AICoreScene = dynamic(() => import("@/scenes/AICoreScene"), {
  ssr: false,
});

export default function AICore() {
  const [evolved, setEvolved] = useState(false);
  const [showFlash, setShowFlash] = useState(false);

  const handleEvolve = () => {
    setEvolved(true);
    setShowFlash(true);
    setTimeout(() => {
      setShowFlash(false);
    }, 1500);
  };

  // Stats values shifting dynamically when evolved
  const stats = [
    {
      title: "NEURAL CONNECTIONS",
      value: evolved ? "126.8B ACTIVE" : "8.4B ACTIVE",
      icon: <Cpu className="h-4 w-4 text-primary" />,
      tag: evolved ? "+1410%" : "STABLE",
      color: "primary" as const,
    },
    {
      title: "LATENCY EASE",
      value: evolved ? "0.02 MS" : "1.20 MS",
      icon: <Zap className="h-4 w-4 text-secondary" />,
      tag: evolved ? "QUANTUM" : "STABLE",
      color: "secondary" as const,
    },
    {
      title: "CORE CAPACITY",
      value: evolved ? "894.5 EB" : "14.2 PB",
      icon: <Database className="h-4 w-4 text-primary" />,
      tag: evolved ? "SYNAPTIC" : "LOCAL",
      color: "primary" as const,
    },
    {
      title: "DECISION ACCURACY",
      value: evolved ? "99.9999%" : "99.9872%",
      icon: <Percent className="h-4 w-4 text-secondary" />,
      tag: evolved ? "OPTIMAL" : "CALIBRATING",
      color: "secondary" as const,
    },
  ];

  return (
    <section
      id="aicore"
      className="relative w-full py-24 px-6 md:px-12 lg:px-20 bg-[#050505] overflow-hidden"
    >
      {/* Dynamic flash glow covering the background when evolution starts */}
      <AnimatePresence>
        {showFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 z-0 bg-primary pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Title */}
        <div className="mb-16 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-primary mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span>QUANTUM AI SYSTEM CORE // MODULE-09</span>
          </div>
          <h2 className="font-orbitron text-3xl font-extrabold tracking-wider text-white sm:text-4xl">
            SYNAPSE INTEGRATOR
          </h2>
          <p className="mt-4 max-w-xl font-inter text-sm tracking-wide text-white/40 leading-relaxed mx-auto lg:mx-0">
            Control algorithmic calibrations in real-time. Use the terminal console below to run diagnostic parameters and evolve synaptic ratios.
          </p>
        </div>

        {/* Column layout */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: 3D Core Viewport */}
          <div className="relative flex h-[320px] w-full items-center justify-center lg:col-span-5 lg:h-[450px]">
            {/* Pulsing ring visual */}
            <div className={cn(
              "absolute rounded-full border border-white/5 bg-gradient-to-tr transition-all duration-1000 blur-[60px] pointer-events-none",
              evolved
                ? "h-[280px] w-[280px] from-secondary/15 to-primary/15 scale-110"
                : "h-[220px] w-[220px] from-primary/5 to-secondary/5"
            )} />

            <CanvasContainer className="h-full w-full select-none pointer-events-none md:pointer-events-auto" cameraPosition={[0, 0, 5]}>
              <AICoreScene />
            </CanvasContainer>

            {/* Diagnostics details overlay */}
            <div className="absolute top-2 left-2 border border-white/5 bg-white/[0.01] px-3 py-1 font-mono text-[9px] text-white/30 tracking-widest">
              FREQ: {evolved ? "14.8 PHz" : "2.4 GHz"}
            </div>
            <div className="absolute bottom-2 right-2 border border-white/5 bg-white/[0.01] px-3 py-1 font-mono text-[9px] text-white/30 tracking-widest">
              THERMAL: {evolved ? "8.2°C" : "31.4°C"}
            </div>
          </div>

          {/* Right Column: Dashboard and Terminal */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Stats Dashboard Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col justify-between p-5 rounded-xl glassmorphism border border-white/5 transition-all duration-300 hover:border-white/10"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg border border-white/5 bg-white/[0.01]">
                        {stat.icon}
                      </div>
                      <span className="font-orbitron text-[9px] tracking-wider font-semibold text-white/50">
                        {stat.title}
                      </span>
                    </div>
                    <span className={cn(
                      "font-mono text-[8px] tracking-widest px-2 py-0.5 rounded-full border",
                      stat.color === "primary"
                        ? "border-primary/20 bg-primary/5 text-primary"
                        : "border-secondary/20 bg-secondary/5 text-secondary"
                    )}>
                      {stat.tag}
                    </span>
                  </div>

                  <span className={cn(
                    "font-mono text-lg font-bold tracking-wider",
                    stat.color === "primary" ? "text-primary text-gradient" : "text-secondary text-gradient"
                  )}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Hacker Terminal CLI */}
            <Terminal onEvolve={handleEvolve} />
          </div>
        </div>
      </div>
    </section>
  );
}
