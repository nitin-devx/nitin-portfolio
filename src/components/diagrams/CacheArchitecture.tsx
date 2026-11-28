"use client";

import { useState } from "react";
import { ArrowRight, ArrowDown, ArrowLeft } from "lucide-react";

type Trace = "hit" | "miss" | "flush";

interface NodeProps {
  title: string;
  description: string;
  highlighted?: boolean;
}

function ArchitectureNode({
  title,
  description,
  highlighted = false,
}: NodeProps) {
  return (
    <div
      className={`flex min-h-16 flex-col items-center justify-center border px-2 py-3 text-center transition-colors ${
        highlighted
          ? "border-accent bg-accent/15"
          : "border-white/25 bg-white/5"
      }`}
    >
      <span className="text-xs font-medium">
        {title}
      </span>

      <span className="mt-1 text-[10px] text-white/65">
        {description}
      </span>
    </div>
  );
}

const traces = {
  hit: {
    label: "Cache Hit",
    message:
      "Key found. Return cached value and record a hit.",
    active: ["client", "api", "cache", "metrics"],
  },
  miss: {
    label: "Cache Miss",
    message:
      "Key not found. Return a miss and record the event.",
    active: ["client", "api", "cache", "metrics"],
  },
  flush: {
    label: "Flush Metrics",
    message:
      "Persist recorded metrics to PostgreSQL.",
    active: ["metrics", "database"],
  },
};

export default function CacheArchitecture() {
  const [trace, setTrace] = useState<Trace>("hit");

  const current = traces[trace];

  return (
    <div
      className="my-6 border border-white/20 bg-[#202e27] p-3 sm:p-5"
      style={{
        backgroundImage:
          "radial-gradient(#ffffff15 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
    >
      <div className="mb-6 flex flex-wrap justify-between gap-2 font-mono text-[10px] text-accent">
        <span>FIG. 01 — REQUEST PATH</span>
        <span>INTERACTIVE DEMO</span>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1 sm:gap-2">

        <ArchitectureNode
          title="Client"
          description="GET /cache"
          highlighted={current.active.includes("client")}
        />

        <ArrowRight size={14} />

        <ArchitectureNode
          title="API Service"
          description="Auth + Namespace"
          highlighted={current.active.includes("api")}
        />

        <ArrowRight size={14} />

        <ArchitectureNode
          title="Cache Store"
          description="Memory / Eviction"
          highlighted={current.active.includes("cache")}
        />

        <div className="col-start-5 flex h-8 justify-center">
          <ArrowDown size={14} />
        </div>

        <div className="col-start-3">
          <ArchitectureNode
            title="PostgreSQL"
            description="Metrics history"
            highlighted={current.active.includes("database")}
          />
        </div>

        <ArrowLeft size={14} />

        <ArchitectureNode
          title="Metrics"
          description="Hit / Miss events"
          highlighted={current.active.includes("metrics")}
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/20 pt-4">
        {(Object.keys(traces) as Trace[]).map((item) => (
          <button
            key={item}
            aria-pressed={trace === item}
            onClick={() => setTrace(item)}
            className={`border px-3 py-2 font-mono text-[11px] transition-colors ${
              trace === item
                ? "border-accent bg-accent text-primary"
                : "border-white/25 hover:bg-white/10"
            }`}
          >
            {traces[item].label}
          </button>
        ))}
      </div>

      <p
        aria-live="polite"
        className="mt-4 font-mono text-[11px] leading-relaxed text-accent"
      >
        → {current.message}
      </p>
    </div>
  );
}