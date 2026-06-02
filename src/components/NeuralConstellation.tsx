"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  radius: number;
}

const keywords = [
  "Explainable AI", "Telugu NLP", "Computational Humanities", "Sycophancy",
  "Dostoevsky", "LIME / SHAP", "MEXT Scholar", "Pragmatics",
  "Dravidian", "Foundations", "Amrita", "Tirupati"
];

export default function NeuralConstellation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Initialize nodes
    const nodes: Node[] = [];
    const nodeCount = Math.min(18, Math.floor((width * height) / 45000)); // Sparsely distributed

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25, // Extremely slow drift
        vy: (Math.random() - 0.5) * 0.25,
        label: keywords[i % keywords.length],
        radius: Math.random() * 2 + 1,
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Render links
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];

        // Slowly update positions
        n1.x += n1.vx;
        n1.y += n1.vy;

        // Bounce off bounds
        if (n1.x < 0 || n1.x > width) n1.vx *= -1;
        if (n1.y < 0 || n1.y > height) n1.vy *= -1;

        // Draw connections between nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          const maxDist = 200;

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.08; // Very subtle low-opacity connections
            ctx.strokeStyle = `rgba(124, 139, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }

        // Draw connections to mouse
        const mouseDist = Math.hypot(n1.x - mouseX, n1.y - mouseY);
        const maxMouseDist = 180;
        let isCloseToMouse = false;

        if (mouseDist < maxMouseDist) {
          isCloseToMouse = true;
          const alpha = (1 - mouseDist / maxMouseDist) * 0.2;
          ctx.strokeStyle = `rgba(124, 139, 255, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.stroke();
        }

        // Draw node
        ctx.fillStyle = isCloseToMouse ? "rgba(124, 139, 255, 0.7)" : "rgba(234, 234, 234, 0.15)";
        ctx.beginPath();
        ctx.arc(n1.x, n1.y, n1.radius + (isCloseToMouse ? 1 : 0), 0, Math.PI * 2);
        ctx.fill();

        // Render node label when mouse is near
        if (isCloseToMouse) {
          ctx.font = "normal 300 9px monospace";
          ctx.fillStyle = `rgba(154, 154, 164, ${1 - mouseDist / maxMouseDist})`;
          ctx.fillText(n1.label, n1.x + 8, n1.y + 3);
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-[1]"
    />
  );
}
