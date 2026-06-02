"use client";

import { useEffect, useState, useRef } from "react";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Disable custom cursor on mobile / touch devices
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    setEnabled(true);

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let isHovering = false;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const updatePosition = () => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        
        // Easing interpolation for the ring lag
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      requestAnimationFrame(updatePosition);
    };

    // Hover detection for interactive items
    const onMouseEnter = () => {
      isHovering = true;
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.width = "20px";
        cursorRef.current.style.height = "20px";
        cursorRef.current.style.backgroundColor = "rgba(124, 139, 255, 0.2)";
        ringRef.current.style.width = "48px";
        ringRef.current.style.height = "48px";
        ringRef.current.style.borderColor = "rgba(124, 139, 255, 0.8)";
      }
    };

    const onMouseLeave = () => {
      isHovering = false;
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.width = "6px";
        cursorRef.current.style.height = "6px";
        cursorRef.current.style.backgroundColor = "#7C8BFF";
        ringRef.current.style.width = "28px";
        ringRef.current.style.height = "28px";
        ringRef.current.style.borderColor = "rgba(124, 139, 255, 0.3)";
      }
    };

    const setupListeners = () => {
      document.querySelectorAll("a, button, [role='button'], .hover-trigger").forEach((el) => {
        el.addEventListener("mouseenter", onMouseEnter);
        el.addEventListener("mouseleave", onMouseLeave);
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    const animFrame = requestAnimationFrame(updatePosition);
    
    // Setup listeners on load and dynamic updates
    setupListeners();
    const observer = new MutationObserver(setupListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animFrame);
      observer.disconnect();
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-[width,height,background-color] duration-200 ease-out"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-7 h-7 border border-accent/30 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color] duration-300 ease-out"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
