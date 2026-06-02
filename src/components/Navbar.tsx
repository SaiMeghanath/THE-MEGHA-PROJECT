"use client";

import { useEffect, useState } from "react";
import { Moon, EyeOff } from "lucide-react";
import Link from "next/link";

interface NavbarProps {
  poetModeActive: boolean;
  setPoetModeActive: (active: boolean) => void;
}

export default function Navbar({ poetModeActive, setPoetModeActive }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[110] flex justify-between items-center px-6 md:px-14 py-4 md:py-5 transition-all duration-300 ${
        scrolled
          ? "bg-bg/85 backdrop-blur-md border-b border-text/5 py-3 md:py-3.5"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <Link href="/" className="font-mono text-xs md:text-sm tracking-[0.2em] text-accent uppercase font-medium hover-trigger transition-opacity hover:opacity-85">
        {poetModeActive ? "THE MEGHA PROJECT / THE POET" : "THE MEGHA PROJECT"}
      </Link>

      <div className="flex items-center gap-6 md:gap-10">
        {!poetModeActive && (
          <ul className="hidden md:flex gap-8 list-none font-mono text-[10px] tracking-widest uppercase text-muted">
            <li>
              <a href="#ch1" className="hover-trigger hover:text-text transition-colors">Origins</a>
            </li>
            <li>
              <a href="#ch2" className="hover-trigger hover:text-text transition-colors">Why AI</a>
            </li>
            <li>
              <a href="#ch3" className="hover-trigger hover:text-text transition-colors">Experiments</a>
            </li>
            <li>
              <a href="#ch4" className="hover-trigger hover:text-text transition-colors">Research</a>
            </li>
            <li>
              <a href="#ch5" className="hover-trigger hover:text-text transition-colors">Library</a>
            </li>
            <li>
              <a href="#ch7" className="hover-trigger hover:text-text transition-colors">Road to PhD</a>
            </li>
            <li>
              <a href="#ch8" className="hover-trigger hover:text-text transition-colors">Graph</a>
            </li>
          </ul>
        )}

        <button
          onClick={() => setPoetModeActive(!poetModeActive)}
          className="flex items-center justify-center p-2 rounded-full border border-text/10 bg-surface/50 hover:bg-surface hover:border-accent/40 text-text/80 hover:text-accent transition-all duration-300 hover-trigger"
          aria-label="Toggle Poet Mode"
          title={poetModeActive ? "Return to Identity OS" : "Access Selected Poems"}
        >
          {poetModeActive ? (
            <EyeOff size={16} className="text-accent animate-pulse" />
          ) : (
            <Moon size={16} className="hover:rotate-12 transition-transform duration-300" />
          )}
        </button>
      </div>
    </nav>
  );
}
