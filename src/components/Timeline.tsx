"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TIMELINE_DATA } from "@/data/timeline";
import { cn } from "@/lib/utils";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Standard GSAP Context context handles cleanups on unmount
    const ctx = gsap.context(() => {
      // 1. Animate the central connecting line height based on page scroll
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 40%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );

      // 2. Reveal each timeline card progressively as it scrolls into view
      itemsRef.current.forEach((item) => {
        if (!item) return;

        // Select children elements to animate
        const card = item.querySelector(".timeline-card");
        const dot = item.querySelector(".timeline-dot");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 75%",
            end: "top 45%",
            scrub: 0.5,
          },
        });

        if (card) {
          tl.fromTo(
            card,
            { opacity: 0.1, y: 30, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, ease: "power2.out" }
          );
        }

        if (dot) {
          tl.fromTo(
            dot,
            { scale: 0.7, backgroundColor: "rgba(255, 255, 255, 0.1)", borderColor: "rgba(255,255,255,0.1)" },
            {
              scale: 1.2,
              backgroundColor: "#00E5FF",
              borderColor: "rgba(0, 229, 255, 0.4)",
              duration: 0.3,
            },
            "<" // start simultaneously
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="relative w-full py-24 px-6 md:px-12 lg:px-20 bg-[#050505] overflow-hidden"
    >
      {/* Background glowing effects */}
      <div className="absolute top-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 -z-10 h-96 w-96 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Title */}
        <div className="mb-20 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-primary mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
            <span>EVOLUTIONARY MILESTONES // PROGRESS DATA</span>
          </div>
          <h2 className="font-orbitron text-3xl font-extrabold tracking-wider text-white sm:text-4xl">
            COGNITIVE TIMELINE
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-inter text-sm tracking-wide text-white/60 leading-relaxed">
            From organic neuro-matrices to universal super-intelligence nodes. Track the protocol path of machine-human integration.
          </p>
        </div>

        {/* Timeline body structure */}
        <div className="relative mx-auto mt-12 max-w-4xl">
          {/* Vertical Conduit Central Line */}
          <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-white/5 md:left-1/2 md:-translate-x-1/2">
            <div
              ref={lineRef}
              className="h-full w-full bg-gradient-to-b from-primary to-secondary scale-y-0"
            />
          </div>

          {/* Timeline Items Grid */}
          <div className="flex flex-col gap-16 md:gap-24">
            {TIMELINE_DATA.map((stage, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={stage.id}
                  ref={(el) => {
                    itemsRef.current[idx] = el;
                  }}
                  className={cn(
                    "relative flex flex-col md:flex-row items-start md:items-center w-full",
                    isEven ? "md:justify-start" : "md:justify-end"
                  )}
                >
                  {/* Glowing central junction dot */}
                  <div className="absolute left-4 md:left-1/2 top-4 md:top-auto md:-translate-x-1/2 z-20 flex h-4 w-4 items-center justify-center rounded-full border border-white/20 bg-[#050505] transition-all duration-300">
                    <div className="timeline-dot h-2 w-2 rounded-full bg-white/20" />
                  </div>

                  {/* Card wrapper */}
                  <div
                    className={cn(
                      "w-full pl-12 md:pl-0 md:w-[45%]",
                      isEven ? "md:text-right md:pr-8" : "md:text-left md:pl-8"
                    )}
                  >
                    <div className="timeline-card p-6 rounded-2xl glassmorphism border border-white/5 hover:border-white/10 transition-colors duration-300">
                      {/* Phase & Status */}
                      <div className={cn(
                        "flex items-center gap-3 mb-3 font-mono text-[9px] tracking-widest",
                        isEven ? "md:justify-end" : "md:justify-start"
                      )}>
                        <span className={cn(
                          stage.status === "COMPLETED"
                            ? "text-primary/70"
                            : stage.status === "ACTIVE"
                            ? "text-secondary/70 animate-pulse"
                            : "text-white/30"
                        )}>
                          {stage.phase}
                        </span>
                        <span className="text-white/20">|</span>
                        <span className={cn(
                          "px-2 py-0.5 rounded-full border",
                          stage.status === "COMPLETED"
                            ? "border-primary/20 bg-primary/5 text-primary"
                            : stage.status === "ACTIVE"
                            ? "border-secondary/20 bg-secondary/5 text-secondary"
                            : "border-white/5 bg-white/5 text-white/30"
                        )}>
                          {stage.status}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-orbitron text-base font-extrabold tracking-wider text-white mb-3">
                        {stage.title}
                      </h3>

                      {/* Description */}
                      <p className={cn(
                        "font-inter text-xs leading-relaxed text-white/70 mb-4",
                        isEven ? "md:ml-auto" : ""
                      )}>
                        {stage.description}
                      </p>

                      {/* Spec codes list */}
                      <div className={cn(
                        "flex flex-wrap gap-2 pt-3 border-t border-white/5",
                        isEven ? "md:justify-end" : "md:justify-start"
                      )}>
                        {stage.metrics.map((metric, mIdx) => (
                          <span
                            key={mIdx}
                            className="font-mono text-[8px] tracking-widest bg-white/[0.02] border border-white/5 text-white/40 px-2 py-0.5 rounded"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
