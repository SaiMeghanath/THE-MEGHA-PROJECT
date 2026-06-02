"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import timelineData from "../data/timeline.json";

export default function RoadToPhD() {
  
  const renderTimelineMarker = (state: string) => {
    switch (state.toLowerCase()) {
      case "completed":
        return (
          <div className="absolute -left-[35px] md:-left-[43px] top-1 w-4 h-4 rounded-full border border-text/10 bg-surface flex items-center justify-center font-mono text-[9px] text-muted font-bold select-none">
            ✓
          </div>
        );
      case "active":
        return (
          <div className="absolute -left-[34px] md:-left-[42px] top-1.5 w-3.5 h-3.5 rounded-full border border-accent bg-bg flex items-center justify-center select-none shadow-[0_0_6px_rgba(124,139,255,0.4)]">
            <span className="relative flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          </div>
        );
      default: // Planned
        return (
          <div className="absolute -left-[34px] md:-left-[42px] top-1.5 w-3.5 h-3.5 rounded-full border border-accent/40 bg-bg flex items-center justify-center font-mono text-[10px] text-accent/60 select-none">
            ◎
          </div>
        );
    }
  };

  return (
    <div className="w-full mt-6 select-none">
      
      {/* Interactive Timeline layout */}
      <div className="relative border-l border-text/10 pl-8 md:pl-10 ml-2.5 flex flex-col gap-10">
        
        {timelineData.map((item, i) => {
          const isActive = item.state === "active";
          const isPlanned = item.state === "planned";
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative group flex flex-col gap-1.5"
            >
              
              {/* State Timeline Marker (V3 Update 06) */}
              {renderTimelineMarker(item.state)}

              <span className={`font-mono text-[9px] tracking-wider uppercase font-semibold ${
                isActive ? "text-accent" : isPlanned ? "text-accent/60" : "text-muted"
              }`}>
                {item.years} &nbsp;·&nbsp; {item.state} stage
              </span>
              
              <h3 className="font-serif italic text-lg text-text/95 font-light leading-tight">
                {item.title}
              </h3>
              
              <h4 className="font-sans text-xs text-muted font-medium">
                {item.subtitle}
              </h4>
              
              <p className="font-sans text-xs md:text-sm text-muted/80 leading-relaxed max-w-2xl mt-0.5">
                {item.description}
              </p>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[9px] text-accent hover:underline hover-trigger mt-1 self-start transition-all"
                >
                  <ExternalLink size={10} /> {item.linkText || "View Developer Credentials"}
                </a>
              )}
            </motion.div>
          );
        })}
        
      </div>
      
    </div>
  );
}
