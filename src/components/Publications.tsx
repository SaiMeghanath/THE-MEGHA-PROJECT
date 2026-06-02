"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, GitBranch as Github, Database, ChevronDown, ChevronUp, Cpu, Activity, Inbox, Award } from "lucide-react";
import rawPublicationsData from "../data/publications.json";

interface Publication {
  id: string;
  title: string;
  type: string;
  status: string;
  stage?: string;
  venue: string;
  authors: string;
  abstract: string;
  github?: string | null;
  dataset?: string | null;
}

const publicationsData = rawPublicationsData as Publication[];

export default function Publications() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const getLifecycleBadge = (status: string) => {
    const s = status.toLowerCase();
    if (s.includes("active") || s.includes("progress")) {
      return {
        color: "bg-accent/10 border-accent/20 text-accent",
        icon: <Activity size={10} />,
      };
    } else if (s.includes("manuscript") || s.includes("preparation") || s.includes("draft")) {
      return {
        color: "bg-text/5 border-text/10 text-muted",
        icon: <FileText size={10} />,
      };
    } else if (s.includes("submitted") || s.includes("review")) {
      return {
        color: "bg-amber-500/5 border-amber-500/10 text-amber-400",
        icon: <Inbox size={10} />,
      };
    } else if (s.includes("accepted") || s.includes("published")) {
      return {
        color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
        icon: <Award size={10} />,
      };
    }
    return {
      color: "bg-text/5 border-text/10 text-muted",
      icon: <Cpu size={10} />,
    };
  };

  return (
    <div className="flex flex-col gap-5 w-full mt-6">
      {publicationsData.map((pub) => {
        const isExpanded = expandedId === pub.id;
        const badge = getLifecycleBadge(pub.status);

        return (
          <div
            key={pub.id}
            className="p-5 md:p-6 bg-card border border-text/5 rounded-md glass-card flex flex-col justify-between transition-colors select-none"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[9px] tracking-wider uppercase bg-surface border border-text/5 px-2 py-0.5 rounded text-muted">
                  {pub.type}
                </span>
                <span className={`font-mono text-[9px] tracking-wider uppercase border px-2 py-0.5 rounded flex items-center gap-1.5 ${badge.color}`}>
                  {badge.icon} {pub.status}
                </span>
                {pub.stage && (
                  <span className="font-mono text-[9px] tracking-wider uppercase bg-accent-dim/10 text-accent/80 px-2 py-0.5 rounded border border-accent/5">
                    Stage: {pub.stage}
                  </span>
                )}
              </div>
              <span className="font-mono text-xs text-accent/60">Target: {pub.venue}</span>
            </div>

            <h3 className="font-serif italic text-lg md:text-xl text-text font-light mb-2 leading-tight">
              {pub.title}
            </h3>

            <p className="font-sans text-xs text-muted font-medium mb-3">
              Researchers: {pub.authors}
            </p>

            <button
              onClick={() => toggleExpand(pub.id)}
              className="flex items-center gap-1.5 font-mono text-[10px] text-accent/80 hover:text-accent hover-trigger mt-1 mb-3 self-start transition-colors"
            >
              {isExpanded ? (
                <>
                  Hide Description <ChevronUp size={12} />
                </>
              ) : (
                <>
                  View Description <ChevronDown size={12} />
                </>
              )}
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden mb-4"
                >
                  <p className="font-sans text-xs md:text-sm text-muted leading-relaxed bg-surface/50 border-l border-accent/25 p-4 rounded-r-md">
                    {pub.abstract}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap gap-4 border-t border-text/5 pt-4 mt-2">
              {pub.github && (
                <a
                  href={pub.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[10px] text-muted hover:text-text hover-trigger transition-colors"
                >
                  <Github size={12} /> Code Workspace
                </a>
              )}
              {pub.dataset && (
                <a
                  href={pub.dataset}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[10px] text-muted hover:text-text hover-trigger transition-colors"
                >
                  <Database size={12} /> Local Dataset
                </a>
              )}
              {!pub.github && !pub.dataset && (
                <span className="font-mono text-[9px] text-muted/50 italic">
                  {pub.status === "FUTURE RESEARCH DIRECTION"
                    ? "Conceptual framework stage. Collaborators and advisors welcome."
                    : "Data repository will be released during preprint staging."}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
