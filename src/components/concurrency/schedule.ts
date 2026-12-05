export type Job = { id: number; duration: number };
export type ScheduledJob = Job & { worker: number; start: number; end: number };

// Deterministic, educational model of workers claiming the next queued job.
// Durations are synthetic; this is not a Gemini benchmark.
export function createSchedule(jobs: readonly Job[], concurrency: number): ScheduledJob[] {
  if (!Number.isInteger(concurrency) || concurrency < 1) {
    throw new Error("Concurrency must be a positive integer");
  }
  if (jobs.some(job => !Number.isFinite(job.duration) || job.duration <= 0)) {
    throw new Error("Durations must be positive");
  }
  const available = Array.from({ length: Math.min(concurrency, jobs.length) }, () => 0);
  return jobs.map(job => {
    let worker = 0;
    for (let i = 1; i < available.length; i++) {
      if (available[i] < available[worker]) worker = i;
    }
    const start = available[worker];
    const end = start + job.duration;
    available[worker] = end;
    return { ...job, worker: worker + 1, start, end };
  });
}
