"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, BookOpen, User, HelpCircle, Layers, Mail } from "lucide-react";
import Link from "next/link";

// Custom Sub-Components
import LoadingScreen from "../components/LoadingScreen";
import Navbar from "../components/Navbar";
import StatusPanel from "../components/StatusPanel";
import NeuralConstellation from "../components/NeuralConstellation";
import ResearchMetrics from "../components/ResearchMetrics";
import Publications from "../components/Publications";
import Library from "../components/Library";
import PoetMode from "../components/PoetMode";
import RoadToPhD from "../components/RoadToPhD";
import KnowledgeGraph from "../components/KnowledgeGraph";
import NotesFromJourney from "../components/NotesFromJourney";
import LetUsBuild from "../components/LetUsBuild";

// Static content database loads
import profileData from "../data/profile.json";
import researchData from "../data/research.json";
import projectsData from "../data/projects.json";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [poetModeActive, setPoetModeActive] = useState(false);

  return (
    <>
      {/* 1. Introductory Boot Sequence */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {!loading && (
        <div className="relative min-h-screen bg-bg text-text selection:bg-accent-dim selection:text-accent select-none transition-colors duration-500">
          
          {/* Global overlays & navs */}
          <Navbar poetModeActive={poetModeActive} setPoetModeActive={setPoetModeActive} />
          <StatusPanel />

          {/* Poet Mode Overwrite Overlay */}
          <AnimatePresence>
            {poetModeActive && (
              <PoetMode active={poetModeActive} onClose={() => setPoetModeActive(false)} />
            )}
          </AnimatePresence>

          {/* Master Narrative (Standard Chapters) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="w-full relative"
          >
            
            {/* ════════════════ CHAPTER 0: HERO & CONSTELLATION ════════════════ */}
            <section className="relative min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-32 md:py-40 overflow-hidden">
              <NeuralConstellation />
              
              <div className="w-full max-w-5xl relative z-10 flex flex-col gap-8 select-none mt-16 md:mt-0">
                <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-accent font-semibold flex items-center gap-2">
                  LANGUAGE • AI • UNDERSTANDING
                </span>
                
                <h1 className="font-serif italic text-7xl md:text-[10rem] tracking-[0.06em] leading-none text-text font-light select-text my-4">
                  MEGHA
                </h1>

                {/* Personal Mission Statement (V3 Update 03) */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.6 }}
                  className="max-w-3xl mb-4 border-l-2 border-accent/25 pl-6"
                >
                  <p className="font-serif italic text-2xl md:text-4xl text-accent/90 font-light leading-snug">
                    &ldquo;Teaching machines to understand the languages that raised me.&rdquo;
                  </p>
                </motion.div>
                
                <h2 className="font-sans text-base md:text-lg text-muted font-light leading-relaxed max-w-xl">
                  Aladurthi Sai Meghanath &nbsp;·&nbsp; MCA AI Research Student &nbsp;·&nbsp; Tirupati, AP
                </h2>

                <div className="flex flex-wrap gap-4 mt-6">
                  <a
                    href="#ch1"
                    className="py-3 px-6 bg-accent text-bg hover:bg-transparent hover:text-accent border border-accent rounded font-mono text-[10px] uppercase font-semibold tracking-widest transition-all duration-300 hover-trigger"
                  >
                    Explore Journey
                  </a>
                  <a
                    href="#ch4"
                    className="py-3 px-6 border border-text/10 bg-surface/40 hover:border-accent/40 rounded font-mono text-[10px] uppercase tracking-widest transition-all duration-300 hover-trigger"
                  >
                    View Research
                  </a>
                  <Link
                    href="/now"
                    className="py-3 px-6 border border-text/10 bg-accent-dim/20 hover:bg-accent-dim/40 rounded font-mono text-[10px] uppercase tracking-widest transition-all duration-300 hover-trigger text-accent font-semibold"
                  >
                    View /Now Page
                  </Link>
                </div>
              </div>
            </section>

            {/* ════════════════ CHAPTER 1: ORIGINS ════════════════ */}
            <section id="ch1" className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-20 bg-surface/10 border-t border-text/5 relative select-none">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-accent uppercase font-bold">
                  Chapter 01 &nbsp;·&nbsp; Origins
                </div>
                <div className="w-full h-px bg-gradient-to-r from-text/10 to-transparent mb-4" />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  
                  <div className="md:col-span-5 flex flex-col gap-5">
                    <h3 className="font-serif italic text-3xl md:text-5xl text-text font-light leading-tight">
                      A childhood built at the boundaries of <span className="text-accent">languages.</span>
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-muted leading-relaxed mt-2 select-text">
                      Growing up in Tirupati, language was never something I had to study to understand; it was just the air I breathed. Telugu and Kannada switched places constantly at home, while the streets outside were always alive with the cadence of Sanskrit prayers echoing from the hills and a dozen different regional tongues from travelers passing through. Living at the boundaries of these spoken worlds taught me that communication is rarely just about words—it is about the unspoken warmth, the local rhythm, and the heavy cultural weight carried inside every sentence.
                    </p>
                    <p className="font-sans text-xs md:text-sm text-muted leading-relaxed select-text">
                      It was during my BCA studies in Artificial Intelligence and Data Science under Sri Venkateswara University that my curiosity turned into a research question. I realized very quickly that the algorithms we build to process human language are still overwhelmingly English-centric, often flattening the rich code-switched pragmatics of how multilingual communities actually communicate. This realization led me to my current work at Amrita, where I focus on multilingual NLP, explainable AI, and model evaluation—not to chase benchmark scores, but to help machines better understand the linguistic realities of the societies they serve.
                    </p>
                  </div>

                  <div className="md:col-span-3 flex flex-col items-center gap-3">
                    <div className="relative w-full max-w-[320px] aspect-square rounded-[6px] border border-text/5 overflow-hidden glass-card group">
                      <img
                        src="/megha_portrait.png"
                        alt="Aladurthi Sai Meghanath"
                        className="w-full h-full object-cover filter grayscale contrast-[1.1] brightness-[0.9] transition-all duration-700 group-hover:grayscale-[0.35] group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>

                  <div className="md:col-span-4 p-6 bg-card border border-text/5 rounded-md glass-card flex flex-col gap-4">
                    <div className="font-mono text-[8px] uppercase tracking-widest text-accent font-bold">Academic & Research Milestones</div>
                    <div className="flex flex-col gap-3 font-mono text-[10px] text-muted">
                      <div className="flex flex-col border-b border-text/5 pb-2">
                        <span className="font-semibold text-text">Tirupati</span>
                        <span className="text-[9px] text-muted mt-0.5">Telugu & Kannada at Home</span>
                      </div>
                      <div className="flex flex-col border-b border-text/5 pb-2">
                        <span className="font-semibold text-text">Sri Venkateswara University</span>
                        <span className="text-[9px] text-muted mt-0.5">BCA in AI & Data Science (2024)</span>
                      </div>
                      <div className="flex flex-col border-b border-text/5 pb-2">
                        <span className="font-semibold text-text">Google Cloud Launchpad</span>
                        <span className="text-[9px] text-muted mt-0.5">Generative AI Leader Track (2026)</span>
                      </div>
                      <div className="flex flex-col border-b border-text/5 pb-2">
                        <span className="font-semibold text-text">Amrita Vishwa Vidyapeetham</span>
                        <span className="text-[9px] text-muted mt-0.5">MCA in Artificial Intelligence</span>
                      </div>
                      <div className="flex flex-col border-b border-text/5 pb-2">
                        <span className="font-semibold text-text">Tokyo (Long-Term Goal)</span>
                        <span className="text-[9px] text-muted mt-0.5">MEXT Scholarship & PhD Research</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* ════════════════ CHAPTER 2: WHY AI ════════════════ */}
            <section id="ch2" className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-20 bg-surface/30 border-t border-text/5 relative select-none">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-accent uppercase font-bold">
                  Chapter 02 &nbsp;·&nbsp; Why AI
                </div>
                <div className="w-full h-px bg-gradient-to-r from-text/10 to-transparent mb-4" />

                <div className="flex flex-col gap-5 max-w-3xl mb-8">
                  <blockquote className="font-serif italic text-xl md:text-3xl text-text font-light leading-relaxed border-l-2 border-accent/40 pl-6">
                    &ldquo;I didn't want to just apply AI. I wanted to build it—to make it <span className="text-accent border-b border-accent/25 pb-1">understand me</span>, not the other way around.&rdquo;
                  </blockquote>
                  <p className="font-sans text-xs md:text-sm text-muted leading-relaxed mt-3">
                    Most NLP benchmarks chasing leaderboards evaluate pure English syntax. They stumble on low-resource Dravidian registers and conversational mixed-mode dialects (like Tenglish or Hinglish).
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                  <div className="p-5 bg-card border border-text/5 rounded-md glass-card">
                    <h4 className="font-mono text-[9px] tracking-wider uppercase text-accent mb-2">Multilingual NLP</h4>
                    <p className="font-sans text-xs text-muted leading-relaxed">
                      Characterizing low-resource Dravidian syntax metrics and conversational code-switching.
                    </p>
                  </div>
                  <div className="p-5 bg-card border border-text/5 rounded-md glass-card">
                    <h4 className="font-mono text-[9px] tracking-wider uppercase text-accent mb-2">Explainable AI</h4>
                    <p className="font-sans text-xs text-muted leading-relaxed">
                      Developing locally interpretable explanations (e.g. SHAP, LIME vectors) for local operators.
                    </p>
                  </div>
                  <div className="p-5 bg-card border border-text/5 rounded-md glass-card">
                    <h4 className="font-mono text-[9px] tracking-wider uppercase text-accent mb-2">Foundation Models</h4>
                    <p className="font-sans text-xs text-muted leading-relaxed">
                      Auditing alignment behaviors, conversational sycophancies, and systemic biases.
                    </p>
                  </div>
                  <div className="p-5 bg-card border border-text/5 rounded-md glass-card">
                    <h4 className="font-mono text-[9px] tracking-wider uppercase text-accent mb-2">Computational Humanities</h4>
                    <p className="font-sans text-xs text-muted leading-relaxed">
                      Probing narrative structural paradigms of oral histories in autoregressive representation spaces.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ════════════════ CHAPTER 3: EXPERIMENTS ════════════════ */}
            <section id="ch3" className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-20 bg-surface/10 border-t border-text/5 relative select-none">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-accent uppercase font-bold">
                  Chapter 03 &nbsp;·&nbsp; Selected Experiments
                </div>
                <div className="w-full h-px bg-gradient-to-r from-text/10 to-transparent mb-4" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                  {projectsData.map((project) => (
                    <div
                      key={project.id}
                      className="p-6 bg-card border border-text/5 rounded-md glass-card flex flex-col justify-between select-none"
                    >
                      <div>
                        <div className="flex justify-between items-center border-b border-text/5 pb-2 mb-4">
                          <span className="font-mono text-[9px] tracking-wider text-accent font-semibold">{project.id}</span>
                          <div className="flex gap-2">
                            {project.tech.slice(0, 3).map((t, idx) => (
                              <span key={idx} className="font-mono text-[8px] bg-surface px-2 py-0.5 rounded text-muted">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        <h4 className="font-serif italic text-lg text-text font-normal mb-3 leading-tight">{project.title}</h4>
                        <div className="flex flex-col gap-2.5">
                          <div>
                            <span className="font-mono text-[8px] uppercase tracking-wider text-muted">Problem</span>
                            <p className="font-sans text-xs text-muted/90 leading-relaxed mt-0.5">{project.problem}</p>
                          </div>
                          <div>
                            <span className="font-mono text-[8px] uppercase tracking-wider text-muted">Approach</span>
                            <p className="font-sans text-xs text-muted/90 leading-relaxed mt-0.5">{project.approach}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4 border-t border-text/5 pt-4 mt-6">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[9px] text-accent hover:underline hover-trigger"
                          >
                            GitHub Repo &rarr;
                          </a>
                        )}
                        {project.demo && (
                          project.demo.startsWith("http") ? (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[9px] text-accent hover:underline hover-trigger"
                            >
                              Live Demo &rarr;
                            </a>
                          ) : (
                            <span className="font-mono text-[9px] text-muted/65 italic">
                              {project.demo}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ════════════════ CHAPTER 4: RESEARCH DASHBOARD ════════════════ */}
            <section id="ch4" className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-20 bg-surface/30 border-t border-text/5 relative select-none">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-accent uppercase font-bold">
                  Chapter 04 &nbsp;·&nbsp; Research Dashboard
                </div>
                <div className="w-full h-px bg-gradient-to-r from-text/10 to-transparent mb-4" />

                {/* Research Metrics Dashboard (V2 Update 01) */}
                <div className="flex flex-col gap-2 border-b border-text/5 pb-4 mb-4">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-accent font-semibold">Current Activity</span>
                  <h3 className="font-serif italic text-2xl text-text font-light">Current Research Activity</h3>
                </div>
                <ResearchMetrics />

                {/* Publications Framework (V2 Update 02) */}
                <div className="flex flex-col gap-2 border-b border-text/5 pb-4 mt-12 mb-4">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-accent font-semibold">Research Ledger</span>
                  <h3 className="font-serif italic text-2xl text-text font-light">Research Lifecycle System</h3>
                </div>
                <Publications />
              </div>
            </section>

            {/* ════════════════ CHAPTER 5: THE LIBRARY ════════════════ */}
            <section id="ch5" className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-20 bg-surface/10 border-t border-text/5 relative select-none">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-accent uppercase font-bold">
                  Chapter 05 &nbsp;·&nbsp; The Library
                </div>
                <div className="w-full h-px bg-gradient-to-r from-text/10 to-transparent mb-4" />

                {/* Library Core Pillar Header Expansion (V6 Cleanup) */}
                <div className="flex flex-col gap-4 max-w-3xl mb-6">
                  <h3 className="font-serif italic text-3xl md:text-5xl text-text font-light leading-tight">
                    The books that <span className="text-accent">built the mind</span> before the machine.
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-muted leading-relaxed mt-2 select-text">
                    Before I ever wrote a line of Python to train a transformer, I spent my quiet hours reading. To me, a library isn't a collection of books; it is an active dialogue with minds that came before us. If we want to build machine intelligence that understands language, we have to understand what language does to a human being first. 
                  </p>
                  <p className="font-sans text-xs md:text-sm text-muted leading-relaxed select-text">
                    My bookshelf in Tirupati is small but deliberate. It is where I go when neural networks seem too mechanical, and where I find the inspiration to study the nuances of Telugu rhythm, self-referential systems, or the depth of human morality. Every book here has directly shaped how I approach AI research—reminding me that behind every vector or model weight, there is a human story trying to be told.
                  </p>
                </div>

                <Library />
              </div>
            </section>

            {/* ════════════════ CHAPTER 7: ROAD TO PHD ════════════════ */}
            <section id="ch7" className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-20 bg-surface/30 border-t border-text/5 relative select-none">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-accent uppercase font-bold">
                  Chapter 06 &nbsp;·&nbsp; Road to PhD
                </div>
                <div className="w-full h-px bg-gradient-to-r from-text/10 to-transparent mb-4" />

                <RoadToPhD />
              </div>
            </section>

            {/* ════════════════ CHAPTER 8: KNOWLEDGE GRAPH ════════════════ */}
            <section id="ch8" className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-20 bg-surface/10 border-t border-text/5 relative select-none">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-accent uppercase font-bold">
                  Chapter 07 &nbsp;·&nbsp; Personal Knowledge Graph
                </div>
                <div className="w-full h-px bg-gradient-to-r from-text/10 to-transparent mb-4" />

                <KnowledgeGraph />
              </div>
            </section>

            {/* ════════════════ CHAPTER 8: FIELD NOTES ════════════════ */}
            <section id="ch9" className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-20 bg-surface/30 border-t border-text/5 relative select-none">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-accent uppercase font-bold">
                  Chapter 08 &nbsp;·&nbsp; Field Notes
                </div>
                <div className="w-full h-px bg-gradient-to-r from-text/10 to-transparent mb-4" />

                <div className="flex flex-col gap-2 border-b border-text/5 pb-4 mb-4">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-accent font-semibold">Reflective Notebook</span>
                  <h3 className="font-serif italic text-2xl text-text font-light">Field Notes</h3>
                </div>

                <NotesFromJourney />
              </div>
            </section>

            {/* ════════════════ CHAPTER 10: CONTACT OS ════════════════ */}
            <section id="ch10" className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-14 py-20 bg-surface/10 border-t border-text/5 relative select-none">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-accent uppercase font-bold">
                  Chapter 09 &nbsp;·&nbsp; Let's Build Something Rare
                </div>
                <div className="w-full h-px bg-gradient-to-r from-text/10 to-transparent mb-4" />

                <LetUsBuild />
              </div>
            </section>

            {/* FOOTER */}
            <footer className="w-full pt-8 pb-20 px-6 md:px-14 bg-surface border-t border-text/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center select-none relative z-10">
              <p className="font-mono text-[10px] text-muted tracking-wider leading-relaxed select-text">
                © 2026 Aladurthi Sai Meghanath &nbsp;·&nbsp; Tirupati &rarr; Hyderabad &rarr; Tokyo
              </p>
              <div className="flex items-center gap-3 select-none">
                <div className="w-6 h-6 rounded-full overflow-hidden border border-text/10 filter grayscale brightness-90 contrast-[1.1]">
                  <img
                    src="/megha_portrait.png"
                    alt="Signature Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-serif italic text-sm text-accent tracking-wide font-light">
                  The Megha Project.
                </span>
              </div>
            </footer>

          </motion.div>
        </div>
      )}
    </>
  );
}
