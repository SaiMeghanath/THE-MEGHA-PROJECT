"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, GraduationCap, Mic, Code2, Users, Send, GitBranch as Github, Globe as Linkedin, Terminal } from "lucide-react";
import profileData from "../data/profile.json";

interface Category {
  id: string;
  label: string;
  icon: React.ReactNode;
  subject: string;
  guidelines: string;
  expectedInput: string;
}

const categories: Category[] = [
  {
    id: "research",
    label: "Research Collaboration",
    icon: <Compass size={14} />,
    subject: "NLP Research Collaboration Discussion",
    guidelines: "Open to collaborative papers and projects in multilingual NLP, conversational alignments, and cognitive evaluation frameworks. Perfect for South Asian language technology focus points.",
    expectedInput: "Describe your research focus, target conference tracks, and dataset concepts."
  },
  {
    id: "internship",
    label: "Internship Opportunity",
    icon: <GraduationCap size={14} />,
    subject: "Research/AI Engineering Internship Proposal",
    guidelines: "Seeking structured internships starting late 2026 within teams working directly on explainability, fine-tuning structures, or core multilingual engineering.",
    expectedInput: "Describe the team goals, GPU compute availability, and internship timelines."
  },
  {
    id: "speaking",
    label: "Speaking Opportunity",
    icon: <Mic size={14} />,
    subject: "Speaking Invitation: AI & NLP Discussions",
    guidelines: "Happy to participate in student seminars, computational humanities workshops, or podcast panels focused on low-resource linguistic representation.",
    expectedInput: "Detail the event structure, target audience, and proposed presentation dates."
  },
  {
    id: "oss",
    label: "Open Source Collaboration",
    icon: <Code2 size={14} />,
    subject: "Open Source Research Project Collaboration",
    guidelines: "Let's build public-facing datasets or benchmarking suites. Happy to audit code repositories or develop custom Gradio evaluate spaces.",
    expectedInput: "Link to your GitHub repository and outline the core features needed."
  },
  {
    id: "academic",
    label: "Academic Discussion",
    icon: <Users size={14} />,
    subject: "Academic PhD Discussion - Multilingual NLP",
    guidelines: "Open to discussions with prospective advisors, labs, and fellow scholars regarding MEXT scholarship preparations and explainability research targets.",
    expectedInput: "Describe your lab goals, target research papers, or scholarship guidelines."
  }
];

export default function LetUsBuild() {
  const [activeCatId, setActiveCatId] = useState<string>("research");

  const activeCat = categories.find((c) => c.id === activeCatId) || categories[0];

  const triggerEmail = () => {
    const email = profileData.socials.email;
    const subject = encodeURIComponent(activeCat.subject);
    const body = encodeURIComponent(`Hello Megha,\n\n[Describe your details here]\n\nRegards`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="w-full mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 select-none">
      
      {/* Category Grid (Left Column) */}
      <div className="lg:col-span-6 flex flex-col gap-3">
        <div className="flex flex-col gap-1 border-b border-text/5 pb-3 mb-1">
          <span className="font-mono text-[9px] tracking-wider uppercase text-accent font-semibold">Select Route</span>
          <h3 className="font-serif italic text-lg text-text/80 font-light">Purpose of Exchange</h3>
        </div>

        {categories.map((cat) => {
          const isActive = cat.id === activeCatId;
          
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCatId(cat.id)}
              className={`flex items-center justify-between p-4 rounded-md border text-left transition-all duration-300 hover-trigger ${
                isActive
                  ? "bg-accent-dim border-accent/40 text-accent font-medium shadow-[0_2px_10px_rgba(124,139,255,0.06)]"
                  : "bg-surface/50 border-text/5 text-muted hover:border-accent/25 hover:text-text"
              }`}
            >
              <span className="flex items-center gap-3 font-sans text-xs md:text-sm">
                <span className={isActive ? "text-accent" : "text-muted"}>{cat.icon}</span>
                {cat.label}
              </span>
              <span className="font-mono text-[8px] uppercase tracking-wider opacity-60">
                {isActive ? "Selected" : "Examine"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Guidelines Panel (Right Column) */}
      <div className="lg:col-span-6 flex flex-col justify-between p-6 bg-card border border-text/5 rounded-md glass-card min-h-[320px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCatId}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col gap-5"
          >
            <div>
              <span className="font-mono text-[8px] bg-accent-dim text-accent border border-accent/20 px-2 py-0.5 rounded font-semibold tracking-wider uppercase">
                Interaction Pathway
              </span>
              <h3 className="font-serif italic text-xl text-text font-normal leading-tight mt-3.5 mb-2">
                {activeCat.label}
              </h3>
              <p className="font-sans text-xs md:text-sm text-muted leading-relaxed">
                {activeCat.guidelines}
              </p>
            </div>

            <div className="bg-surface/50 border border-text/5 p-4 rounded-md mt-1">
              <div className="font-mono text-[8px] uppercase tracking-wider text-muted mb-2">Suggested discussion points</div>
              <p className="font-sans text-xs italic text-text/80 leading-relaxed font-light">
                &ldquo;{activeCat.expectedInput}&rdquo;
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-col gap-4 mt-6">
          <button
            onClick={triggerEmail}
            className="w-full flex items-center justify-center gap-2 py-3 bg-accent text-bg hover:bg-transparent hover:text-accent border border-accent rounded font-mono text-xs uppercase font-semibold tracking-widest transition-all duration-300 hover-trigger"
          >
            <Send size={12} /> Say Hello &rarr;
          </button>

          {/* Social profiles sub-links (V4 Update) */}
          <div className="flex justify-center items-center gap-6 border-t border-text/5 pt-4 font-mono text-[9px] text-muted">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-text transition-colors hover-trigger"
            >
              <Github size={11} /> GitHub
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-text transition-colors hover-trigger"
            >
              <Linkedin size={11} /> LinkedIn
            </a>
            <a
              href={profileData.socials.googleDev}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-text transition-colors hover-trigger"
            >
              <Terminal size={11} /> Google Developer
            </a>
          </div>
        </div>
      </div>
      
    </div>
  );
}
