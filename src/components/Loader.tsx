"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

const CYBER_LOGS = [
  "INITIALIZING CYGNUS PROTOCOL...",
  "ESTABLISHING SECURE QUANTUM LINK...",
  "ACTIVATING NEURAL MAPPING MATRIX...",
  "SPAWNING PROCEDURAL WEBGL CANVAS...",
  "CALIBRATING SYNAPTIC FLOW RATES...",
  "SYSTEM STABLE. REDIRECTING PORTAL...",
];

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  // Derive logIndex directly from progress to prevent cascading renders
  const segment = 100 / CYBER_LOGS.length;
  const logIndex = Math.min(
    Math.floor(progress / segment),
    CYBER_LOGS.length - 1
  );

  useEffect(() => {
    // Animate progress percentage
    const duration = 2000; // 2 seconds total loading
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setIsDone(true);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isDone) {
      // Small delay for dramatic reveal effect
      const timeout = setTimeout(() => {
        onComplete();
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [isDone, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          id="cygnus-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-100vh",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] p-6 text-white"
        >
          {/* Cyber grid pattern */}
          <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

          {/* Glowing central core visual */}
          <div className="relative mb-12 flex h-32 w-32 items-center justify-center">
            {/* Spinning cybernetic rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="absolute h-full w-full rounded-full border-2 border-dashed border-primary/40"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
              className="absolute h-4/5 w-4/5 rounded-full border border-dashed border-secondary/40"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-secondary glow-primary"
            />
          </div>

          <div className="w-full max-w-md">
            {/* Logo heading */}
            <h1 className="mb-2 text-center font-orbitron text-3xl font-extrabold tracking-[0.3em] text-gradient">
              CYGNUS
            </h1>
            <p className="mb-8 text-center text-xs tracking-widest text-white/50">
              SYSTEM INTIALIZATION PROTOCOL
            </p>

            {/* Simulated Cyber Log Display */}
            <div className="mb-4 h-12 overflow-hidden border border-white/5 bg-white/[0.01] px-4 py-2 font-mono text-[10px] tracking-wider text-primary/80">
              <AnimatePresence mode="wait">
                <motion.div
                  key={logIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-secondary">&gt;</span>
                  {CYBER_LOGS[logIndex]}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Cyberpunk Progress Bar */}
            <div className="relative h-2 w-full overflow-hidden border border-white/10 bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>

            {/* Info display under progress bar */}
            <div className="mt-2 flex justify-between font-mono text-xs tracking-widest text-white/40">
              <span>INITIALIZING MODULES</span>
              <span className="font-semibold text-primary">{Math.round(progress)}%</span>
            </div>
          </div>

          {/* Technical sub-details decoration */}
          <div className="absolute bottom-6 left-6 font-mono text-[9px] text-white/20">
            LOC_ADR: 0x9F88A22
            <br />
            CORE_TEMP: 32.8°C
          </div>
          <div className="absolute bottom-6 right-6 font-mono text-[9px] text-white/20 text-right">
            FRAMEWORK: NEXT_15
            <br />
            RENDERER: THREE_JS
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
