"use client";

import { ReactNode, Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";

interface CanvasContainerProps {
  children: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
}

export default function CanvasContainer({
  children,
  className,
  cameraPosition = [0, 0, 6],
}: CanvasContainerProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className={className}>
      <Suspense fallback={
        <div className="flex h-full w-full items-center justify-center font-mono text-xs text-primary/50">
          SYS: SYNAPSE_LOAD...
        </div>
      }>
        <Canvas
          camera={{ position: cameraPosition, fov: 45 }}
          gl={{ 
            antialias: true, 
            alpha: true,
            powerPreference: "high-performance",
            failIfMajorPerformanceCaveat: true
          }}
          style={{ touchAction: "pan-y" }}
          dpr={isMobile ? 1 : [1, 2]} // Lower pixel ratio on mobile to boost FPS
        >
          {children}
        </Canvas>
      </Suspense>
    </div>
  );
}

