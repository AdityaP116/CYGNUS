"use client";

import { useState, useEffect } from "react";
import { useLenis } from "lenis/react";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import AICore from "@/components/AICore";
import Timeline from "@/components/Timeline";
import { cn } from "@/lib/utils";

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const lenis = useLenis();

  // Control scrolling with Lenis during the preloading phase
  useEffect(() => {
    if (!lenis) return;
    if (loadingComplete) {
      lenis.start();
    } else {
      lenis.stop();
    }
  }, [lenis, loadingComplete]);

  return (
    <>
      {/* 1. Futuristic preloader */}
      <Loader onComplete={() => setLoadingComplete(true)} />

      {/* 2. Main Page Content (pre-rendered for SEO, visually unlocked after loader completes) */}
      <div
        className={cn(
          "w-full flex flex-col transition-all duration-1000 ease-out origin-top",
          loadingComplete 
            ? "opacity-100 pointer-events-auto" 
            : "opacity-0 pointer-events-none select-none h-screen overflow-hidden"
        )}
      >
        {/* Render sections immediately to allow full HTML indexing by search engines */}
        <Hero />
        <Capabilities />
        <AICore />
        <Timeline />
      </div>
    </>
  );
}

