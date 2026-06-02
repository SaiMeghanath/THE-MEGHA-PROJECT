"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import notesData from "../data/notes.json";

interface Note {
  category: string;
  title: string;
  date: string;
  text: string;
}

const notes = notesData as Note[];

export default function NotesFromJourney() {
  return (
    <div className="w-full mt-6 select-none">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {notes.map((note, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-5 md:p-6 bg-card border border-text/5 rounded-md glass-card flex flex-col justify-between select-none min-h-[220px]"
          >
            <div>
              <div className="flex justify-between items-center gap-3 border-b border-text/5 pb-2.5 mb-4">
                <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-wider uppercase text-accent font-semibold">
                  <BookOpen size={10} className="text-accent/60" /> {note.category}
                </span>
                <span className="font-mono text-[8px] text-muted tracking-widest uppercase">
                  {note.date}
                </span>
              </div>

              <h4 className="font-serif italic text-lg text-text font-normal mb-3 leading-tight">
                {note.title}
              </h4>

              <p className="font-sans text-xs md:text-sm text-muted/90 leading-relaxed font-light select-text">
                {note.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
