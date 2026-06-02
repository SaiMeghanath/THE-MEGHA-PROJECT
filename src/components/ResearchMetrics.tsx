"use client";

import metricsData from "../data/metrics.json";

interface MetricCard {
  label: string;
  value: string;
  status: string;
}

const data = metricsData as MetricCard[];

export default function ResearchMetrics() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {data.map((item, i) => (
          <div
            key={i}
            className="p-5 bg-card border border-text/5 rounded-md flex flex-col justify-between items-start glass-card select-none min-h-[140px]"
          >
            <div className="w-full flex justify-between items-center border-b border-text/5 pb-2 mb-3">
              <span className="font-mono text-[9px] tracking-wider uppercase text-muted">
                {item.label}
              </span>
              <span className="font-mono text-[8px] bg-accent-dim/10 text-accent/80 px-2 py-0.5 rounded border border-accent/5">
                {item.status}
              </span>
            </div>
            
            <div className="font-serif italic text-base md:text-lg text-text/95 leading-snug font-light mt-auto">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
