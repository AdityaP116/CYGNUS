"use client";

import { useEffect, useState } from "react";
import { Terminal, Shield, Network } from "lucide-react";

export default function Footer() {
  const [latency, setLatency] = useState(12);
  const [time, setTime] = useState("");

  useEffect(() => {
    // Simulate minor latency shifts
    const interval = setInterval(() => {
      setLatency((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const next = prev + delta;
        return Math.max(5, Math.min(30, next));
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Cyber timezone format
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toISOString().replace("T", " ").substring(0, 19) + " UTC"
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="relative z-10 w-full border-t border-white/5 bg-[#050505]/80 backdrop-blur-md px-6 py-8 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logo and core info */}
          <div className="flex flex-col gap-3">
            <h2 className="font-orbitron text-lg font-bold tracking-[0.2em] text-gradient">
              CYGNUS
            </h2>
            <p className="max-w-xs text-xs tracking-wider text-white/40 leading-relaxed font-mono">
              Empowering human capability through advanced digital interfaces and custom neural architectures.
            </p>
          </div>

          {/* Quick status diagnostics */}
          <div className="flex flex-col gap-3 justify-center">
            <div className="grid grid-cols-2 gap-y-2 font-mono text-[10px] tracking-widest text-white/50">
              <div className="flex items-center gap-1.5">
                <Shield className="h-3 w-3 text-primary" />
                <span>STATUS:</span>
              </div>
              <span className="font-bold text-primary glow-primary">ONLINE</span>

              <div className="flex items-center gap-1.5">
                <Network className="h-3 w-3 text-secondary" />
                <span>LATENCY:</span>
              </div>
              <span>{latency} MS</span>

              <div className="flex items-center gap-1.5">
                <Terminal className="h-3 w-3 text-white/30" />
                <span>PROTOCOL:</span>
              </div>
              <span>v9.1.5-BETA</span>
            </div>
          </div>

          {/* Time & Copyright */}
          <div className="flex flex-col items-start md:items-end justify-between gap-4 font-mono">
            <div className="text-[10px] tracking-widest text-white/30">
              SYS_TIME: <span className="text-white/60">{time}</span>
            </div>
            <div className="text-[9px] tracking-wider text-white/20">
              © {new Date().getFullYear()} CYGNUS INC. OPERATIONAL PROTOCOL SECURED.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
