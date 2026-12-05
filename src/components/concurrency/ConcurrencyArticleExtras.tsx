import Link from "next/link";

const github =
  "https://github.com/nitin-devx/ReviewForge/blob/main/";

const snippet = `const results = new Array(chunks.length);
let nextIndex = 0;

async function worker() {
  while (nextIndex < chunks.length) {
    const index = nextIndex++;

    try {
      const findings = await reviewChunk(
        geminiClient,
        chunks[index].filename,
        chunks[index].formattedDiff
      );

      results[index] = {
        findings,
        error: false
      };
    } catch (error) {
      results[index] = {
        findings: [],
        error: true
      };
    }
  }
}

const workers = Array.from(
  { length: workerCount },
  () => worker()
);

await Promise.all(workers);`;

const metrics = [
  {
    label: "Median Pipeline Latency",
    sequential: 12.28,
    concurrent: 7.37,
  },
  {
    label: "Mean Pipeline Latency",
    sequential: 12.67,
    concurrent: 10.95,
  },
  {
    label: "Median AI Latency",
    sequential: 9.51,
    concurrent: 5.24,
  },
  {
    label: "Mean AI Latency",
    sequential: 9.99,
    concurrent: 8.54,
  },
];

const runs = [
  { run: 1, sequential: 15.21, concurrent: 10.65 },
  { run: 2, sequential: 13.3, concurrent: 2.98, partial: true },
  { run: 3, sequential: 9.35, concurrent: 7.37 },
  { run: 4, sequential: 7.26, concurrent: 6.1 },
  { run: 5, sequential: 18.85, concurrent: 27.66 },
];

const tradeoffs = [
  {
    title: "Sequential execution",
    content:
      "Only one chunk is processed at a time, which limits throughput while waiting for external API responses. However, sequential execution is useful when strict request throttling is required.",
  },
  {
    title: "Unbounded concurrency",
    content:
      "Starting every chunk simultaneously using Promise.all can create too many in-flight requests. A fixed worker pool limits resource usage while improving throughput.",
  },
  {
    title: "Concurrency vs. rate limiting",
    content:
      "Limiting concurrent tasks does not automatically enforce requests-per-minute quotas. ReviewForge switches to sequential processing when request throttling is enabled.",
  },
  {
    title: "Failure isolation",
    content:
      "Failed chunks are recorded individually instead of terminating the entire review. Results are stored by input index to preserve ordering.",
  },
  {
    title: "Complexity and scalability",
    content:
      "Scheduling n chunks requires O(n) total queue claims and O(n) result storage. The number of active workers is bounded by O(min(c, n)), where c is the configured concurrency.",
  },
];

function CodeBlock({ code }: { code: string }) {
  const keywords =
    /^(const|let|async|function|while|try|catch|await|new|false|true|return)$/;

  return (
    <div className="overflow-hidden border border-border">
      <div className="flex justify-between border-b border-border bg-primary/5 px-4 py-3 font-mono text-xs text-muted">
        <span>reviewer.js</span>
        <span>JavaScript</span>
      </div>

      <pre className="overflow-x-auto bg-background p-5 text-sm leading-7">
        <code className="font-mono">
          {code
            .split(
              /(\b(?:const|let|async|function|while|try|catch|await|new|false|true|return|Promise|Array)\b)/g
            )
            .map((part, index) => (
              <span
                key={index}
                className={
                  keywords.test(part)
                    ? "font-semibold text-primary"
                    : /^(Promise|Array)$/.test(part)
                    ? "italic text-muted"
                    : ""
                }
              >
                {part}
              </span>
            ))}
        </code>
      </pre>
    </div>
  );
}

export default function ConcurrencyArticleExtras() {
  return (
    <div className="space-y-14">
      {/* Architecture */}
      <section className="space-y-5">
        <p className="font-mono text-xs uppercase text-muted">
          01 / SYSTEM ARCHITECTURE
        </p>

        <h2 className="font-serif text-3xl md:text-4xl">
          Architecture
        </h2>

        <p className="leading-8 text-muted">
          ReviewForge transforms pull request changes into
          reviewable code chunks and distributes them across
          a bounded pool of asynchronous workers.
        </p>

        <div className="space-y-3 border border-border bg-background p-6 text-center">
          {[
            "Pull Request / GitHub API",
            "Unified Diff Parser",
            "Token-Aware Chunking",
            "Pending Chunk Queue",
          ].map((label) => (
            <div key={label}>
              <div className="mx-auto max-w-sm border border-border bg-primary/5 p-3 text-sm">
                {label}
              </div>

              <div
                className="mt-3 text-muted"
                aria-hidden="true"
              >
                ↓
              </div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3 sm:mx-auto sm:max-w-sm">
            {[1, 2].map((worker) => (
              <div
                key={worker}
                className="border border-primary/40 bg-primary/5 p-4"
              >
                <p className="font-mono text-xs">
                  WORKER {worker}
                </p>

                <p className="mt-2 text-sm text-muted">
                  Gemini API
                </p>
              </div>
            ))}
          </div>

          <p className="text-muted" aria-hidden="true">
            ↓
          </p>

          <div className="mx-auto max-w-sm border border-border bg-primary/5 p-3 text-sm">
            Ordered Results / Aggregation
          </div>

          <p className="text-muted" aria-hidden="true">
            ↓
          </p>

          <div className="mx-auto max-w-sm bg-primary p-3 text-sm text-background">
            Grouped GitHub Review
          </div>

          <p className="pt-3 font-mono text-xs text-muted">
            FIG 01 — REVIEWFORGE CONCURRENT REVIEW PIPELINE
          </p>
        </div>

        <p className="text-sm leading-7 text-muted">
          The default configuration uses two logical asynchronous
          workers. These workers overlap network I/O rather than
          creating separate operating-system threads.
        </p>
      </section>

      {/* Source Code */}
      <section className="space-y-5">
        <p className="font-mono text-xs uppercase text-muted">
          02 / IMPLEMENTATION
        </p>

        <h2 className="font-serif text-3xl md:text-4xl">
          Inside the Worker Pool
        </h2>

        <p className="leading-8 text-muted">
          Each worker retrieves the next available chunk from a
          shared index. While one worker waits for an API response,
          other workers can continue processing their assigned
          tasks.
        </p>

        <CodeBlock code={snippet} />

        <p className="text-sm leading-7 text-muted">
          This is a simplified version of the actual implementation,
          which also includes configuration validation, execution
          timing, failed-chunk reporting and throttling.
        </p>

        <a
          href={`${github}src/ai/reviewer.js`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border-b border-primary pb-1 text-sm"
        >
          View source code on GitHub ↗
        </a>
      </section>

      {/* Benchmark Results */}
      <section className="space-y-6">
        <p className="font-mono text-xs uppercase text-muted">
          03 / PERFORMANCE BENCHMARKS
        </p>

        <h2 className="font-serif text-3xl md:text-4xl">
          Measuring the Improvement
        </h2>

        <p className="leading-8 text-muted">
          The sequential and bounded-concurrency implementations
          were compared using the same pull request workload across
          five attempts per configuration.
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["39.97%", "Median latency reduction"],
            ["1.67×", "Median pipeline speedup"],
            ["100%", "Concurrent chunk success"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border border-border bg-primary/5 p-5"
            >
              <p className="font-serif text-4xl">
                {value}
              </p>

              <p className="mt-3 font-mono text-xs text-muted">
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Performance Graph */}
        <div className="space-y-6 border border-border p-5 md:p-6">
          <div>
            <h3 className="font-serif text-2xl">
              Latency Comparison
            </h3>

            <p className="mt-2 text-xs text-muted">
              Execution time in seconds. Lower is better.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 font-mono text-xs">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 bg-primary/30" />
              Sequential
            </span>

            <span className="flex items-center gap-2">
              <span className="h-3 w-3 bg-primary" />
              Concurrent
            </span>
          </div>

          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-2">
              <p className="text-sm">
                {metric.label}
              </p>

              <div className="flex items-center gap-3">
                <div className="h-4 flex-1 bg-primary/5">
                  <div
                    className="h-full bg-primary/30"
                    style={{
                      width: `${
                        (metric.sequential / 15) * 100
                      }%`,
                    }}
                  />
                </div>

                <span className="w-14 text-right font-mono text-xs">
                  {metric.sequential.toFixed(2)}s
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-4 flex-1 bg-primary/5">
                  <div
                    className="h-full bg-primary"
                    style={{
                      width: `${
                        (metric.concurrent / 15) * 100
                      }%`,
                    }}
                  />
                </div>

                <span className="w-14 text-right font-mono text-xs">
                  {metric.concurrent.toFixed(2)}s
                </span>
              </div>
            </div>
          ))}

          <div className="flex justify-between border-t border-border pt-3 font-mono text-xs text-muted">
            <span>0s</span>
            <span>5s</span>
            <span>10s</span>
            <span>15s</span>
          </div>
        </div>

        {/* Raw Benchmark Results */}
        <div className="overflow-x-auto border border-border p-5">
          <h3 className="mb-5 font-serif text-2xl">
            Raw Benchmark Results
          </h3>

          <table className="w-full min-w-[320px] text-left text-sm">
            <thead>
              <tr className="border-b border-border font-mono text-xs text-muted">
                <th className="pb-3">Run</th>
                <th className="pb-3">Sequential</th>
                <th className="pb-3">Concurrent</th>
              </tr>
            </thead>

            <tbody>
              {runs.map((run) => (
                <tr
                  key={run.run}
                  className="border-b border-border"
                >
                  <td className="py-4">
                    {String(run.run).padStart(2, "0")}
                  </td>

                  <td className="py-4">
                    {run.sequential.toFixed(2)}s

                    {run.partial && (
                      <span className="ml-2 text-xs text-muted">
                        Partial
                      </span>
                    )}
                  </td>

                  <td className="py-4">
                    {run.concurrent.toFixed(2)}s
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-4 text-xs leading-6 text-muted">
            The partial sequential attempt is excluded from latency
            aggregates but included in reliability measurements.
            Concurrent run 5 was slower than its sequential
            counterpart.
          </p>
        </div>

        <p className="text-sm leading-7 text-muted">
          Benchmark environment: GitHub Actions, Node.js 24,
          87 changed lines, two files, two chunks, and five attempts
          per configuration. Results are workload-specific and
          affected by external API response times.
        </p>

        <a
          href={`${github}BENCHMARKS.md`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border-b border-primary pb-1 text-sm"
        >
          Explore complete benchmark report ↗
        </a>
      </section>

      {/* Trade-offs */}
      <section className="space-y-5">
        <p className="font-mono text-xs uppercase text-muted">
          04 / ENGINEERING DECISIONS
        </p>

        <h2 className="font-serif text-3xl md:text-4xl">
          Trade-offs & Limitations
        </h2>

        <div className="divide-y divide-border border-y border-border">
          {tradeoffs.map((item, index) => (
            <div
              key={item.title}
              className="flex gap-5 py-6"
            >
              <span className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="font-serif text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {item.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="border-t border-border pt-8">
        <p className="font-mono text-xs uppercase text-muted">
          05 / INTERACTIVE EXPERIMENT
        </p>

        <h2 className="mt-4 font-serif text-3xl md:text-4xl">
          Explore Concurrency Yourself.
        </h2>

        <p className="mt-4 max-w-xl leading-7 text-muted">
          Experiment with different worker counts, observe task
          scheduling, and compare simulated sequential and concurrent
          execution in the Engineering Lab.
        </p>

        <Link
          href="/lab#concurrency-simulator"
          className="mt-6 inline-flex bg-primary px-5 py-3 text-sm text-background"
        >
          Try the interactive simulator →
        </Link>
      </section>
    </div>
  );
}