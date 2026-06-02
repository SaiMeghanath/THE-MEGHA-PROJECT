"use client";

import { motion } from "framer-motion";
import { EyeOff } from "lucide-react";

interface PoetModeProps {
  active: boolean;
  onClose: () => void;
}

export default function PoetMode({ active, onClose }: PoetModeProps) {
  if (!active) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
      className="fixed inset-0 bg-[#020203] z-[105] flex flex-col justify-start items-center overflow-y-auto no-scrollbar py-20 px-6 md:px-14 select-none"
    >
      <div className="w-full max-w-3xl flex flex-col gap-12 text-left relative">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-white/5 pb-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[9px] tracking-wider uppercase text-white/50">Secret Annex</span>
            <h2 className="font-serif italic text-2xl text-white font-light">The Poet</h2>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-2 font-mono text-[10px] tracking-wider uppercase border border-white/10 px-3 py-1.5 rounded bg-white/5 text-white/80 hover:text-white hover:border-white/30 transition-all hover-trigger"
          >
            <EyeOff size={12} /> Exit Silence
          </button>
        </div>

        {/* Introduction */}
        <p className="font-serif italic text-white/70 text-base md:text-lg leading-relaxed max-w-xl">
          &ldquo;Writing is where I notice what language actually is. It is rhythm before syntax. It is intention before token. The machine models probability; the poet models silence.&rdquo;
        </p>

        {/* Poems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-4">
          
          {/* Column 1: Telugu Verse */}
          <div className="flex flex-col gap-6">
            <div className="font-mono text-[9px] tracking-wider uppercase text-white/40 border-b border-white/5 pb-2">
              Telugu / Romanized Tenglish
            </div>
            
            <div className="font-serif text-white/90 leading-loose flex flex-col gap-5">
              <div>
                <h4 className="text-white font-medium text-sm font-sans mb-3">పదం బరువు (The Weight of a Word)</h4>
                <p className="italic text-base whitespace-pre-line text-white/85">
                  పదం బరువు ఎంత?
                  అమ్మ మౌనంలో దాగి ఉన్న అర్థం
                  ఏ నిఘంటువులోనూ దొరకదు.
                  ఏ మోడల్ సమీకరణమూ దాన్ని
                  లెక్కించలేదు.
                </p>
              </div>

              <div className="border-t border-white/5 pt-5">
                <h4 className="text-white/60 text-xs font-mono tracking-wide mb-2 uppercase">Phonetic Register (Tenglish)</h4>
                <p className="text-sm italic text-white/60 whitespace-pre-line leading-relaxed">
                  Padam baruvu entha?
                  Amma maunamlo dagi unna artham
                  Ye nighantuvulonu dorakadu.
                  Ye model sameekaranamu danni
                  Lekkinchaledu.
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: English Verse */}
          <div className="flex flex-col gap-6">
            <div className="font-mono text-[9px] tracking-wider uppercase text-white/40 border-b border-white/5 pb-2">
              English Translations & Reflections
            </div>
            
            <div className="font-serif text-white/90 leading-loose flex flex-col gap-5">
              <div>
                <h4 className="text-white font-medium text-sm font-sans mb-3">The Mother's Particular Silence</h4>
                <p className="italic text-base whitespace-pre-line text-white/85">
                  The model does not know what it speaks.
                  I want to be the one who teaches it
                  what a word weighs when it is in Telugu —
                  when it carries a mother's particular silence.
                  
                  Before the prompt, there was dust.
                  Before the vector, there was prayer.
                  We ask the engine to compute the stars
                  forgetting the sky was written first.
                </p>
                <span className="block mt-4 font-mono text-[8px] uppercase tracking-wider text-white/40">
                  — personal journal, March 2026
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer reflective comment */}
        <div className="border-t border-white/5 pt-8 mt-6 text-center">
          <p className="font-mono text-[9px] tracking-widest text-white/35 uppercase">
            Curated privately. Built with intent.
          </p>
        </div>

      </div>
    </motion.div>
  );
}
