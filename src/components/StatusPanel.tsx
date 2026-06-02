"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import statusData from "../data/status.json";

export default function StatusPanel() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Reveal panel after a short delay on mount
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 15 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[100] bg-[#0C0C10]/95 backdrop-blur-md border-t border-white/[0.04] py-2.5 px-6 md:px-14 flex items-center justify-start gap-5 select-none shadow-[0_-4px_24px_rgba(0,0,0,0.5)] overflow-hidden"
        >
          {/* Live Indicator Chip */}
          <div className="flex items-center gap-2 shrink-0 font-mono text-[9px] tracking-[0.2em] uppercase font-bold text-[#7C8BFF]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7C8BFF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#7C8BFF]"></span>
            </span>
            <span>LIVE NOW</span>
            <span className="text-white/10 font-light ml-1">|</span>
          </div>

          {/* Horizontally Scrolling Chip Bar */}
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap w-full py-0.5 text-[9px] font-mono tracking-wide">
            
            {/* Reading Chip */}
            <div className="flex items-center gap-1.5 bg-white/[0.02] border border-white/[0.03] px-2.5 py-1 rounded-[4px] hover:border-[#7C8BFF]/25 hover:bg-white/[0.04] transition-all duration-300">
              <span className="text-white/40 font-light">Reading:</span>
              <span className="text-white/85 italic font-serif text-[10px]">{statusData.currentlyReading}</span>
            </div>

            {/* Researching Chip */}
            <div className="flex items-center gap-1.5 bg-white/[0.02] border border-white/[0.03] px-2.5 py-1 rounded-[4px] hover:border-[#7C8BFF]/25 hover:bg-white/[0.04] transition-all duration-300">
              <span className="text-white/40 font-light">Researching:</span>
              <span className="text-white/90 font-medium">{statusData.currentlyResearching}</span>
            </div>

            {/* Playing Chip */}
            <div className="flex items-center gap-1.5 bg-white/[0.02] border border-white/[0.03] px-2.5 py-1 rounded-[4px] hover:border-[#7C8BFF]/25 hover:bg-white/[0.04] transition-all duration-300">
              <span className="text-white/40 font-light">Playing:</span>
              <span className="text-white/85">{statusData.currentlyPlaying}</span>
            </div>

            {/* Goal Chip */}
            <div className="flex items-center gap-1.5 bg-white/[0.02] border border-white/[0.03] px-2.5 py-1 rounded-[4px] hover:border-[#7C8BFF]/25 hover:bg-white/[0.04] transition-all duration-300">
              <span className="text-white/40 font-light">Goal:</span>
              <span className="text-white/85">{statusData.currentGoal}</span>
            </div>

            {/* Long-Term Chip */}
            <div className="flex items-center gap-1.5 bg-[#7C8BFF]/5 border border-[#7C8BFF]/10 px-2.5 py-1 rounded-[4px] hover:border-[#7C8BFF]/30 hover:bg-[#7C8BFF]/10 transition-all duration-300">
              <span className="text-[#7C8BFF]/80">Long-Term:</span>
              <span className="text-[#7C8BFF] italic font-serif text-[10px] font-medium">{statusData.longTermGoal}</span>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
