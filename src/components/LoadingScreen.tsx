"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const words = [
  "Language...",
  "Meaning...",
  "Understanding...",
  "Intelligence...",
  "MEGHA"
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (index >= words.length) {
      setFinished(true);
      const timer = setTimeout(onComplete, 600); // Smooth callback trigger after fadeout
      return () => clearTimeout(timer);
    }

    // First 4 words hold for 1100ms (visible for 800ms + 300ms transition), final word MEGHA holds for 1500ms
    const duration = index === words.length - 1 ? 1500 : 1100;
    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, duration);

    return () => clearTimeout(timer);
  }, [index, onComplete]);

  return (
    <AnimatePresence>
      {!finished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 bg-bg z-[9999] flex justify-center items-center select-none"
        >
          <div className="h-24 flex items-center justify-center relative w-full max-w-lg">
            <AnimatePresence>
              {index < words.length && (
                <motion.span
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.95 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="font-serif italic text-3xl md:text-5xl font-light tracking-wide text-text absolute text-center"
                >
                  {words[index]}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
