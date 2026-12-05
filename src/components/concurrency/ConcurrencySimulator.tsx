"use client";

import { useEffect, useMemo, useState } from "react";
import { createSchedule } from "./schedule";

const jobs = [3.2, 1.8, 4.1, 2.5, 1.3, 3.6, 2.2, 2.9].map(
  (duration, index) => ({
    id: index + 1,
    duration,
  })
);

export default function ConcurrencySimulator() {
  const [limit, setLimit] = useState(2);
  const [count, setCount] = useState(8);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(2);

  const schedule = useMemo(
    () => createSchedule(jobs.slice(0, count), limit),
    [count, limit]
  );

  const total = Math.max(0, ...schedule.map((job) => job.end));

  const sequential = schedule.reduce(
    (sum, job) => sum + job.duration,
    0
  );

  const elapsed = Math.min(time, total);

  const waiting = schedule.filter(
    (job) => job.start > elapsed
  );

  const running = schedule.filter(
    (job) => job.start <= elapsed && job.end > elapsed
  );

  const completed = schedule.filter(
    (job) => job.end <= elapsed
  );

  const workerCount = Math.min(count, limit);
  const finished = elapsed >= total;

  useEffect(() => {
    if (!playing || finished) return;

    const timer = window.setInterval(() => {
      setTime((previous) =>
        Math.min(total, previous + 0.1 * speed)
      );
    }, 100);

    return () => window.clearInterval(timer);
  }, [playing, finished, total, speed]);

  function reset() {
    setPlaying(false);
    setTime(0);
  }

  return (
    <section
      id="concurrency-simulator"
      className="space-y-8 border border-border bg-background p-5 md:p-8"
    >
      {/* Header */}
      <header>
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          INTERACTIVE LAB / REVIEWFORGE
        </p>

        <h2 className="mt-3 font-serif text-3xl md:text-4xl">
          Bounded Concurrency
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Explore how asynchronous workers process a shared queue
          while maintaining a fixed concurrency limit.
        </p>
      </header>

      {/* Controls */}
      <div className="grid gap-6 border-t border-border pt-6 md:grid-cols-3">
        <label className="text-sm text-muted">
          Workers: {limit}

          <input
            type="range"
            min={1}
            max={8}
            value={limit}
            className="mt-3 block w-full accent-primary"
            onChange={(event) => {
              reset();
              setLimit(Number(event.target.value));
            }}
          />
        </label>

        <label className="text-sm text-muted">
          Chunks: {count}

          <input
            type="range"
            min={2}
            max={8}
            value={count}
            className="mt-3 block w-full accent-primary"
            onChange={(event) => {
              reset();
              setCount(Number(event.target.value));
            }}
          />
        </label>

        <label className="text-sm text-muted">
          Playback speed

          <select
            value={speed}
            className="mt-3 block w-full border border-border bg-background p-2"
            onChange={(event) =>
              setSpeed(Number(event.target.value))
            }
          >
            <option value={1}>1×</option>
            <option value={2}>2×</option>
            <option value={4}>4×</option>
          </select>
        </label>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="bg-primary px-5 py-3 text-sm text-background transition-opacity hover:opacity-80"
          onClick={() => {
            if (finished) {
              setTime(0);
              setPlaying(true);
            } else {
              setPlaying(!playing);
            }
          }}
        >
          {finished
            ? "Replay"
            : playing
            ? "Pause"
            : elapsed > 0
            ? "Resume"
            : "Run simulation"}
        </button>

        <button
          type="button"
          disabled={finished}
          className="border border-border px-5 py-3 text-sm transition-colors hover:bg-primary/5 disabled:opacity-50"
          onClick={() => {
            setPlaying(false);

            setTime((previous) =>
              Math.min(total, previous + 0.5)
            );
          }}
        >
          Step +0.5s
        </button>

        <button
          type="button"
          onClick={reset}
          className="border border-border px-5 py-3 text-sm transition-colors hover:bg-primary/5"
        >
          Reset
        </button>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Elapsed time", elapsed.toFixed(1) + "s"],
          ["Worker limit", String(workerCount)],
          ["Completed", `${completed.length}/${count}`],
          [
            "Simulated speedup",
            (sequential / total).toFixed(2) + "×",
          ],
        ].map(([label, value]) => (
          <div
            key={label}
            className="border border-border bg-primary/5 p-4"
          >
            <p className="font-mono text-xs text-muted">
              {label}
            </p>

            <p className="mt-3 font-serif text-3xl tabular-nums">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Worker Pool */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Pending Queue */}
        <div className="min-h-40 border border-border p-4">
          <h3 className="font-mono text-xs uppercase text-muted">
            Pending Queue / {waiting.length}
          </h3>

          <div className="mt-5 flex flex-wrap gap-2">
            {waiting.map((job) => (
              <span
                key={job.id}
                className="border border-border px-3 py-2 text-xs"
              >
                Chunk {job.id}
              </span>
            ))}

            {!waiting.length && (
              <p className="text-sm text-muted">
                Queue empty
              </p>
            )}
          </div>
        </div>

        {/* Active Workers */}
        <div className="border border-primary/40 p-4">
          <h3 className="font-mono text-xs uppercase">
            Active Workers / {running.length}/{workerCount}
          </h3>

          <div className="mt-5 space-y-3">
            {Array.from(
              { length: workerCount },
              (_, index) => {
                const job = running.find(
                  (item) => item.worker === index + 1
                );

                return (
                  <div
                    key={index}
                    className="border border-border bg-primary/5 p-3"
                  >
                    <div className="flex justify-between text-xs">
                      <span>Worker {index + 1}</span>

                      <span className="text-muted">
                        {job ? `Chunk ${job.id}` : "Idle"}
                      </span>
                    </div>

                    <div className="mt-3 h-1.5 bg-primary/10">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{
                          width: job
                            ? `${
                                ((elapsed - job.start) /
                                  job.duration) *
                                100
                              }%`
                            : "0%",
                        }}
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* Completed Chunks */}
        <div className="min-h-40 border border-border p-4">
          <h3 className="font-mono text-xs uppercase text-muted">
            Completed / {completed.length}
          </h3>

          <div className="mt-5 flex flex-wrap gap-2">
            {completed.map((job) => (
              <span
                key={job.id}
                className="border border-border bg-primary/10 px-3 py-2 text-xs"
              >
                Chunk {job.id} ✓
              </span>
            ))}

            {!completed.length && (
              <p className="text-sm text-muted">
                No completed chunks yet.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Execution Timeline */}
      <div className="space-y-4 border-t border-border pt-6">
        <div>
          <h3 className="font-serif text-2xl">
            Execution Timeline
          </h3>

          <p className="mt-2 text-xs text-muted">
            Visual representation of task allocation across workers.
          </p>
        </div>

        {Array.from(
          { length: workerCount },
          (_, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <span className="w-16 shrink-0 font-mono text-xs text-muted">
                W{index + 1}
              </span>

              <div className="relative h-9 min-w-0 flex-1 overflow-hidden border border-border bg-primary/5">
                {schedule
                  .filter(
                    (job) => job.worker === index + 1
                  )
                  .map((job) => (
                    <div
                      key={job.id}
                      title={`Chunk ${job.id} — ${job.duration}s`}
                      className={`absolute top-1 flex h-7 items-center justify-center overflow-hidden text-xs font-medium ${
                        job.end <= elapsed
                          ? "bg-primary/25 text-primary"
                          : job.start <= elapsed
                          ? "bg-primary text-background"
                          : "bg-primary/10 text-muted"
                      }`}
                      style={{
                        left: `${(job.start / total) * 100}%`,
                        width: `${(job.duration / total) * 100}%`,
                      }}
                    >
                      {job.id}
                      {job.end <= elapsed ? " ✓" : ""}
                    </div>
                  ))}

                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-px bg-primary"
                  style={{
                    left: `${(elapsed / total) * 100}%`,
                  }}
                />
              </div>
            </div>
          )
        )}

        <div className="flex justify-between font-mono text-xs text-muted">
          <span>0s</span>
          <span>{total.toFixed(1)}s</span>
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-muted">
          <span>□ Pending</span>
          <span>■ Running</span>
          <span>✓ Completed</span>
        </div>
      </div>

      {/* Simulation Summary */}
      <div className="border-t border-border pt-5">
        <p className="text-sm leading-7 text-muted">
          Sequential execution:{" "}
          <strong>{sequential.toFixed(1)}s</strong>
          {" · "}
          Concurrent execution:{" "}
          <strong>{total.toFixed(1)}s</strong>
        </p>

        <p
          role="status"
          className="mt-2 font-mono text-xs text-muted"
        >
          {finished
            ? "SIMULATION COMPLETED"
            : "SIMULATED WORKLOAD / NO EXTERNAL API CALLS"}
        </p>
      </div>
    </section>
  );
}