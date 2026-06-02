"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sprout, RefreshCw, Layers } from "lucide-react";
import gardenData from "../data/garden.json";

export default function DigitalGarden() {
  const [activeGardenId, setActiveGardenId] = useState<string | null>(null);

  const getMaturityIcon = (maturity: string) => {
    switch (maturity.toLowerCase()) {
      case "evergreen":
        return <span className="text-emerald-400 font-semibold tracking-wider font-mono">🌳 Evergreen</span>;
      case "bud":
        return <span className="text-accent font-medium tracking-wider font-mono">🌿 Bud</span>;
      default:
        return <span className="text-amber-400/80 tracking-wider font-mono">🌱 Seed</span>;
    }
  };

  return (
    <div className="w-full mt-6 select-none flex flex-col gap-6">
      
      <p className="font-sans text-xs md:text-sm text-muted leading-relaxed max-w-xl">
        This is my Digital Garden—a living, public archive of evolving thoughts, hypotheses, and core contradictions. Unlike polished publications, these notes grow, version by version.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {gardenData.map((thought) => {
          const isInspected = activeGardenId === thought.id;

          return (
            <div
              key={thought.id}
              className="p-5 md:p-6 bg-card border border-text/5 rounded-md glass-card flex flex-col justify-between transition-all select-none min-h-[220px]"
            >
              <div>
                <div className="flex justify-between items-center gap-3 border-b border-text/5 pb-2.5 mb-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-wider uppercase text-muted">
                    <Sprout size={10} className="text-accent/60" /> {thought.category}
                  </div>
                  <div className="text-[9px] uppercase font-mono">
                    {getMaturityIcon(thought.maturity)}
                  </div>
                </div>

                <h3 className="font-serif italic text-lg md:text-xl text-text font-normal mb-2 leading-tight">
                  {thought.title}
                </h3>

                <p className="font-sans text-xs md:text-sm text-muted/90 leading-relaxed mb-4">
                  {thought.content}
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-3.5 border-t border-text/5 mt-auto">
                <div className="flex justify-between items-center text-[8px] font-mono text-muted/65 uppercase tracking-widest">
                  <span>Last updated: {thought.updated}</span>
                  <button
                    onClick={() => setActiveGardenId(isInspected ? null : thought.id)}
                    className="flex items-center gap-1 text-accent hover:text-accent/80 hover-trigger transition-colors font-semibold"
                  >
                    <Layers size={10} /> {isInspected ? "Hide Versions" : "View Versions"}
                  </button>
                </div>

                <AnimatePresence>
                  {isInspected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden bg-surface/50 border border-text/5 p-3 rounded-md mt-1"
                    >
                      <div className="font-mono text-[8px] uppercase tracking-wider text-accent mb-2 flex items-center gap-1">
                        <RefreshCw size={8} className="animate-spin" /> Version History
                      </div>
                      <ul className="flex flex-col gap-2 font-mono text-[9px] text-muted list-none">
                        {thought.versions.map((ver, idx) => (
                          <li key={idx} className="border-l border-text/10 pl-2 leading-relaxed">
                            {ver}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
      
    </div>
  );
}
