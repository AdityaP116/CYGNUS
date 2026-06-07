"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon } from "lucide-react";

interface TerminalProps {
  onEvolve?: () => void;
}

interface HistoryLine {
  type: "input" | "system" | "error" | "success";
  text: string;
}

const INTRO_LINES: HistoryLine[] = [
  { type: "system", text: "CYGNUS SYSTEMS [Version 9.1.5-BETA]" },
  { type: "system", text: "(c) CYGNUS Inc. operational network secured." },
  { type: "system", text: "Ready. Type 'help' for command directories." },
];

export default function Terminal({ onEvolve }: TerminalProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryLine[]>(INTRO_LINES);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom when history changes
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const handleContainerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Forward keypresses to input if container is focused
    if (document.activeElement !== inputRef.current && e.key !== "Tab") {
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      // Basic sanitization of HTML tag brackets to prevent raw render issues
      const sanitized = input.replace(/[<>]/g, "").trim();
      const command = sanitized.toLowerCase();
      if (!command) return;

      const newHistory = [...history, { type: "input" as const, text: `$ ${sanitized}` }];
      setInput("");

      setTimeout(() => {
        resolveCommand(command, newHistory);
      }, 100);
    }
  };

  const resolveCommand = (command: string, currentHistory: HistoryLine[]) => {
    switch (command) {
      case "help":
        setHistory([
          ...currentHistory,
          { type: "system", text: "AVAILABLE DIRECTORIES:" },
          { type: "system", text: "  help   - Displays schematics and commands." },
          { type: "system", text: "  status - Fetches system diagnostic diagnostics." },
          { type: "system", text: "  about  - Dumps project description profile." },
          { type: "system", text: "  evolve - Triggers synaptic mutation sequence." },
        ]);
        break;
      case "status":
        setHistory([
          ...currentHistory,
          { type: "system", text: "SYS_CORE DIAGNOSTICS:" },
          { type: "success", text: "  - MATRIX CORE: OPTIMAL" },
          { type: "success", text: "  - NEURAL BRIDGES: STABLE // LOAD 14.8%" },
          { type: "success", text: "  - TEMPERATURE: 31.4°C" },
          { type: "success", text: "  - PORTAL GATEWAYS: SECURED" },
        ]);
        break;
      case "about":
        setHistory([
          ...currentHistory,
          {
            type: "system",
            text: "CYGNUS: A futuristic competition-grade cognitive interface designed to harmonize human creativity with quantum mechanical computation matrices.",
          },
        ]);
        break;
      case "evolve":
        setHistory([
          ...currentHistory,
          { type: "error", text: "WARNING: EVOLUTION SEQUENCE INITIATED." },
          { type: "system", text: "Re-tuning synaptic weight allocations..." },
          { type: "system", text: "Opening virtual feedback loops..." },
          { type: "success", text: "MUTATION STABLE. NEW COGNITIVE CONSTANTS SET." },
        ]);
        if (onEvolve) onEvolve();
        break;
      default:
        setHistory([
          ...currentHistory,
          { type: "error", text: `Command not found: '${command}'. Type 'help' for directory.` },
        ]);
    }
  };

  return (
    <div
      onClick={handleTerminalClick}
      onKeyDown={handleContainerKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Interactive System Terminal Console"
      className="flex flex-col h-[280px] w-full rounded-xl border border-white/5 bg-black/40 backdrop-blur-md p-4 font-mono text-xs text-white/80 cursor-text select-none overflow-hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/30"
    >
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
        <div className="flex items-center gap-2 text-white/50 text-[10px] tracking-wider">
          <TerminalIcon className="h-3.5 w-3.5 text-primary" />
          <span>CYGNUS_SHELL_v1.0.8</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500/30" />
          <span className="h-2 w-2 rounded-full bg-yellow-500/30" />
          <span className="h-2 w-2 rounded-full bg-green-500/30" />
        </div>
      </div>

      {/* History scroll output with aria-live updates */}
      <div 
        aria-live="polite" 
        aria-atomic="false"
        className="flex-grow overflow-y-auto space-y-2 pr-1 custom-scrollbar"
      >
        {history.map((line, idx) => (
          <div
            key={idx}
            className={
              line.type === "input"
                ? "text-white/90 font-bold"
                : line.type === "error"
                ? "text-red-400 font-semibold"
                : line.type === "success"
                ? "text-primary font-medium"
                : "text-white/45"
            }
          >
            {line.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Prompt input field */}
      <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/5 font-bold">
        <span className="text-secondary select-none">$</span>
        <div className="relative flex-grow flex items-center">
          {/* Robust custom text cursor placement using natural HTML layout */}
          <div className="pointer-events-none absolute left-0 top-0 flex items-center text-white/95 select-none whitespace-pre">
            <span>{input}</span>
            <span className="bg-primary w-1.5 h-3.5 animate-blink ml-[1px]" />
          </div>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent outline-none border-none text-transparent caret-transparent select-text relative z-10"
            aria-label="Terminal command input prompt"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />
        </div>
      </div>
    </div>
  );
}
