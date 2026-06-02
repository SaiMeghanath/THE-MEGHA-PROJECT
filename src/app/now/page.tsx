import Link from "next/link";
import { ArrowLeft, BookOpen, GraduationCap, Compass, HelpCircle } from "lucide-react";
import nowData from "../../data/now.json";

export const metadata = {
  title: "THE MEGHA PROJECT — Currently (Now)",
  description: "Derek Sivers' inspired monthly now check-in showing Megha's active focus, learning curves, and active research challenges.",
};

export default function NowPage() {
  return (
    <main className="w-full min-h-screen bg-bg text-text py-16 px-6 md:px-14 flex justify-center items-start select-none">
      <div className="w-full max-w-2xl flex flex-col gap-12 text-left relative z-10">
        
        {/* Navigation back */}
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted hover:text-accent transition-colors self-start hover-trigger"
        >
          <ArrowLeft size={12} /> Back to Identity OS
        </Link>

        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-text/5 pb-6">
          <span className="font-mono text-[9px] tracking-wider uppercase text-accent font-semibold">
            Status Record
          </span>
          <h1 className="font-serif italic text-3xl md:text-4xl text-text font-light">
            Currently (Now)
          </h1>
          <p className="font-mono text-[9px] text-muted tracking-wide mt-1">
            Inspired by Derek Sivers &nbsp;·&nbsp; Last Updated: {nowData.lastUpdated}
          </p>
        </div>

        {/* Introductory Quote */}
        <p className="font-serif italic text-text/80 text-lg leading-relaxed bg-surface/40 border-l border-accent/20 p-4 rounded-r">
          &ldquo;{nowData.focus}&rdquo;
        </p>

        {/* Focus Blocks */}
        <div className="flex flex-col gap-8">
          
          <div>
            <h4 className="font-mono text-[9px] tracking-wider uppercase text-accent mb-2.5 flex items-center gap-1.5">
              <Compass size={11} className="text-accent/60" /> Active Research Focus
            </h4>
            <ul className="flex flex-col gap-2 font-sans text-xs md:text-sm text-muted leading-relaxed list-none pl-1">
              {nowData.research.map((item, idx) => (
                <li key={idx} className="border-l border-text/10 pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[9px] tracking-wider uppercase text-accent mb-2.5 flex items-center gap-1.5">
              <BookOpen size={11} className="text-accent/60" /> Current Reading
            </h4>
            <ul className="flex flex-col gap-2 font-sans text-xs md:text-sm text-muted leading-relaxed list-none pl-1">
              {nowData.reading.map((item, idx) => (
                <li key={idx} className="border-l border-text/10 pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[9px] tracking-wider uppercase text-accent mb-2.5 flex items-center gap-1.5">
              <GraduationCap size={11} className="text-accent/60" /> Actively Learning
            </h4>
            <ul className="flex flex-col gap-2 font-sans text-xs md:text-sm text-muted leading-relaxed list-none pl-1">
              {nowData.learning.map((item, idx) => (
                <li key={idx} className="border-l border-text/10 pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[9px] tracking-wider uppercase text-accent mb-2.5 flex items-center gap-1.5">
              <HelpCircle size={11} className="text-accent/60" /> Active Challenges
            </h4>
            <ul className="flex flex-col gap-2 font-sans text-xs md:text-sm text-muted leading-relaxed list-none pl-1">
              {nowData.challenges.map((item, idx) => (
                <li key={idx} className="border-l border-text/10 pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* footer comment */}
        <div className="border-t border-text/5 pt-6 text-center">
          <p className="font-mono text-[9px] tracking-widest text-muted/50 uppercase">
            Updated monthly to capture evolving priorities.
          </p>
        </div>

      </div>
    </main>
  );
}
