"use client";

import { useReducer, useState } from "react";
import { cacheReducer, initialState } from "./cacheReducer";
import { RotateCcw } from "lucide-react";

export default function CacheSimulator() {
  const [state, dispatch] = useReducer(
    cacheReducer,
    initialState
  );

  const [key, setKey] = useState("");
  const [value, setValue] = useState("");

  const requests = state.hits + state.misses;

  const hitRate =
    requests === 0
      ? 0
      : ((state.hits / requests) * 100).toFixed(1);

  const metrics = [
    { label: "Hits", value: state.hits },
    { label: "Misses", value: state.misses },
    { label: "Evictions", value: state.evictions },
    { label: "Hit Rate", value: `${hitRate}%` },
  ];

  const buttonStyle =
    "border border-white/25 px-4 py-2 font-mono text-xs hover:bg-white/10 disabled:opacity-40";

  return (
    <div className="bg-primary p-5 text-background md:p-8">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-accent">
            EXPERIMENT 01 / LRU CACHE
          </p>

          <h2 className="mt-3 font-serif text-4xl">
            Cache Playground
          </h2>

          <p className="mt-2 text-sm text-background/70">
            Browser-based simulation · Capacity: 3 entries
          </p>
        </div>

        <button
          onClick={() => dispatch({ type: "RESET" })}
          className="flex items-center gap-2 font-mono text-xs text-accent"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="border border-white/20 p-4"
          >
            <p className="font-mono text-xs text-background/70">
              {metric.label}
            </p>

            <p className="mt-2 font-mono text-3xl text-accent">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <label className="font-mono text-xs">
          KEY

          <input
            value={key}
            maxLength={24}
            onChange={(e) => setKey(e.target.value)}
            placeholder="user:1"
            className="mt-2 w-full border border-white/25 bg-white/5 p-3 text-sm outline-none"
          />
        </label>

        <label className="font-mono text-xs">
          VALUE

          <input
            value={value}
            maxLength={48}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Nitin"
            className="mt-2 w-full border border-white/25 bg-white/5 p-3 text-sm outline-none"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          disabled={!key.trim() || !value.trim()}
          onClick={() =>
            dispatch({
              type: "SET",
              key: key.trim(),
              value: value.trim(),
            })
          }
          className="bg-accent px-4 py-2 font-mono text-xs text-primary disabled:opacity-40"
        >
          SET
        </button>

        <button
          disabled={!key.trim()}
          onClick={() =>
            dispatch({
              type: "GET",
              key: key.trim(),
            })
          }
          className={buttonStyle}
        >
          GET
        </button>

        <button
          disabled={!key.trim()}
          onClick={() =>
            dispatch({
              type: "DELETE",
              key: key.trim(),
            })
          }
          className={buttonStyle}
        >
          DELETE
        </button>
      </div>

      <div className="mt-8 border-t border-white/20 pt-6">
        <div className="flex justify-between gap-2 font-mono text-[11px] text-background/70">
          <span>LEAST RECENTLY USED</span>
          <span>MOST RECENTLY USED</span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {Array.from(
            { length: state.capacity },
            (_, index) => {
              const entry = state.entries[index];

              return (
                <div
                  key={index}
                  className={`min-h-24 border p-4 ${
                    entry
                      ? "border-accent/60 bg-accent/10"
                      : "border-dashed border-white/25"
                  }`}
                >
                  <p className="font-mono text-xs text-background/60">
                    SLOT {index + 1}
                  </p>

                  <p className="mt-2 break-all font-mono text-sm text-accent">
                    {entry?.key ?? "EMPTY"}
                  </p>

                  <p className="mt-1 break-all text-sm">
                    {entry?.value ?? "—"}
                  </p>
                </div>
              );
            }
          )}
        </div>
      </div>

      <div className="mt-8 border border-white/20 bg-[#202e27] p-4">
        <h3 className="font-mono text-xs text-accent">
          OPERATION LOG
        </h3>

        <div
          className="mt-4 space-y-2 break-all font-mono text-xs"
          aria-live="polite"
        >
          {state.logs.length === 0 ? (
            <p className="text-background/60">
              Waiting for cache operations...
            </p>
          ) : (
            state.logs.map((log, index) => (
              <p key={index}>$ {log}</p>
            ))
          )}
        </div>
      </div>

    </div>
  );
}