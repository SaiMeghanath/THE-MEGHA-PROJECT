"use client";

import { Book } from "lucide-react";
import logData from "../data/log.json";

export default function ResearchLog() {
  return (
    <div className="w-full mt-6 select-none">
      
      {/* Notebook margin columns */}
      <div className="flex flex-col gap-6 w-full">
        {logData.map((entry, idx) => (
          <div
            key={idx}
            className="p-5 md:p-6 bg-card border border-text/5 rounded-md glass-card flex flex-col md:flex-row gap-6 items-start relative overflow-hidden"
          >
            {/* Margins */}
            <div className="md:w-32 flex-shrink-0 font-mono text-[9px] tracking-wider uppercase text-accent font-semibold flex items-center gap-1.5">
              <Book size={10} className="text-accent/60" /> {entry.date}
            </div>

            <div className="flex-1 flex flex-col gap-2">
              <h4 className="font-serif italic text-base md:text-lg text-text/90 font-medium">
                {entry.activity}
              </h4>
              <p className="font-mono text-xs text-muted leading-relaxed whitespace-pre-line bg-surface/50 border border-text/5 p-4 rounded-md">
                {entry.observation}
              </p>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
