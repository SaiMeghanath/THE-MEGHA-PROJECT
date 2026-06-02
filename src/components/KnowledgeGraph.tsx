"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ArrowRight, Heart } from "lucide-react";
import graphNodesData from "../data/knowledge-graph.json";

interface GraphNode {
  id: string;
  label: string;
  category: string;
  details: {
    heading: string;
    type: string;
    timeline: {
      label: string;
      text: string;
    }[];
    current: string;
  };
}

// Typed cast
const graphNodes = graphNodesData as GraphNode[];

// Custom dual-column layout coordinate mapping
const getNodeCoords = (id: string) => {
  const leftX = 90;
  const rightX = 390;
  
  switch (id) {
    case "center":
      return { x: 240, y: 290 };
      
    // Left Column (Computational Humanities, Poetry, Literature, Research, AI)
    case "ch":
      return { x: leftX, y: 140 };
    case "poetry":
      return { x: leftX, y: 210 };
    case "lit":
      return { x: leftX, y: 370 };
    case "research":
      return { x: leftX, y: 440 };
    case "ai":
      return { x: leftX, y: 510 };
      
    // Right Column (Cloud, Deep Learning, Multilingual AI, NLP, Explainable AI)
    case "cloud":
      return { x: rightX, y: 140 };
    case "dl":
      return { x: rightX, y: 210 };
    case "multilingual-ai":
      return { x: rightX, y: 370 };
    case "nlp":
      return { x: rightX, y: 440 };
    case "xai":
      return { x: rightX, y: 510 };
      
    default:
      return { x: 240, y: 290 };
  }
};

export default function KnowledgeGraph() {
  const [activeId, setActiveId] = useState<string>("center");
  const activeNode = graphNodes.find((n) => n.id === activeId) || graphNodes[0];

  const svgWidth = 480;
  const svgHeight = 560;

  // Render nodes with coordinates
  const renderedNodes = graphNodes.map((node) => {
    const coords = getNodeCoords(node.id);
    return { ...node, ...coords };
  });

  const centerNode = renderedNodes.find((n) => n.id === "center")!;

  return (
    <div className="w-full mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 select-none">
      
      {/* Node Graph Visualization (Left Column) */}
      <div className="lg:col-span-7 flex justify-center items-center bg-surface/30 border border-text/5 rounded-md p-4 glass-card overflow-hidden min-h-[580px] relative">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full max-w-[480px] h-auto overflow-visible relative z-10"
        >
          {/* Graph Heading Title (Intellectual Map Identity) */}
          <text
            x={svgWidth / 2}
            y={48}
            textAnchor="middle"
            fill="#EAEAEA"
            className="font-mono text-[10px] md:text-[11px] tracking-[0.25em] font-semibold uppercase opacity-95 select-none"
          >
            ALADURTHI SAI MEGHANATH
          </text>
          <text
            x={svgWidth / 2}
            y={66}
            textAnchor="middle"
            fill="#9A9AA4"
            className="font-mono text-[8px] tracking-[0.15em] font-light uppercase opacity-70 select-none"
          >
            (Research Interest Map)
          </text>
          
          {/* Symmetrical divider line */}
          <line
            x1="40"
            y1="95"
            x2="440"
            y2="95"
            stroke="rgba(234, 234, 234, 0.06)"
            strokeWidth="0.5"
          />
 
          {/* Core connection lines */}
          {renderedNodes.map((node) => {
            if (node.id === "center") return null;
            
            const isActiveLink = activeId === node.id || activeId === "center";
            
            return (
              <line
                key={`line-${node.id}`}
                x1={centerNode.x}
                y1={centerNode.y}
                x2={node.x}
                y2={node.y}
                stroke={isActiveLink ? "#7C8BFF" : "rgba(234, 234, 234, 0.06)"}
                strokeWidth={isActiveLink ? 1 : 0.5}
                className="transition-all duration-500"
              />
            );
          })}
 
          {/* Node SVG circles & text */}
          {renderedNodes.map((node) => {
            const isCenter = node.category === "center";
            const isActive = node.id === activeId;
            const isCrossover = node.category === "crossover";
 
            return (
              <g
                key={`node-${node.id}`}
                onClick={() => setActiveId(node.id)}
                className="cursor-none hover-trigger group"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isCenter ? 12 : isActive ? 8 : 5}
                  fill={
                    isCenter
                      ? "#7C8BFF"
                      : isActive
                      ? "#7C8BFF"
                      : isCrossover
                      ? "rgba(154, 154, 164, 0.3)"
                      : "rgba(234, 234, 234, 0.15)"
                  }
                  stroke={isActive ? "rgba(124,139,255,0.4)" : "transparent"}
                  strokeWidth={isActive ? 6 : 0}
                  className="transition-all duration-300"
                />
                
                {/* Symmetrical Left/Right Aligned Labels */}
                {!isCenter && (
                  <text
                    x={node.x < 240 ? node.x - 14 : node.x + 14}
                    y={node.y + 3}
                    textAnchor={node.x < 240 ? "end" : "start"}
                    fill={isActive ? "#7C8BFF" : "#9A9AA4"}
                    className="font-mono text-[8px] md:text-[9px] tracking-wider transition-colors duration-300 font-light select-none"
                  >
                    {node.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="absolute bottom-4 left-4 font-mono text-[8px] text-muted/65 uppercase tracking-widest">
          Click nodes to examine linkages
        </div>
      </div>

      {/* Node Links Inspector (Right Column) */}
      <div className="lg:col-span-5 flex flex-col justify-between p-6 bg-card border border-text/5 rounded-md glass-card min-h-[580px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col gap-5"
          >
            <div>
              <span className="font-mono text-[9px] tracking-wider uppercase text-accent font-semibold">
                {activeNode.details.type}
              </span>
              <h3 className="font-serif italic text-2xl text-text font-normal leading-tight mt-1 mb-2">
                {activeNode.details.heading}
              </h3>
            </div>

            <div className="flex flex-col gap-4 border-t border-text/5 pt-4">
              {activeNode.details.timeline.map((item, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <div className="font-mono text-[8px] tracking-widest uppercase text-muted mb-0.5 flex items-center gap-1.5 font-semibold">
                    <Calendar size={11} className="text-accent" /> {item.label}
                  </div>
                  <p className="font-sans text-xs text-text/90 leading-relaxed font-light pl-4 border-l border-accent/20 ml-[5px]">
                    {item.text}
                  </p>
                </div>
              ))}

              <div className="flex flex-col gap-1">
                <div className="font-mono text-[8px] tracking-widest uppercase text-muted mb-0.5 flex items-center gap-1.5 font-semibold">
                  <ArrowRight size={11} className="text-accent" /> Current
                </div>
                <p className="font-sans text-xs text-text/90 leading-relaxed font-light pl-4 border-l border-accent/20 ml-[5px]">
                  {activeNode.details.current}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="border-t border-text/5 pt-4 mt-6 flex items-center gap-2 font-mono text-[9px] text-muted">
          <Heart size={10} className="text-accent/60" /> Living intellectual history & research log.
        </div>
      </div>
      
    </div>
  );
}
