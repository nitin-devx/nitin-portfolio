export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  sections: {
    heading: string;
    content: string;
  }[];
};

export const articles: Article[] = [
  {
    slug: "understanding-lru-cache",
    title: "Understanding LRU Cache Eviction",
    description:
      "How cache eviction works and why access ordering matters.",
    category: "Distributed Systems",
    sections: [
      {
        heading: "The problem",
        content:
          "Caches have limited memory. When the available capacity is exhausted, the cache needs a strategy to decide which entry should be removed.",
      },
      {
        heading: "Least Recently Used",
        content:
          "LRU removes the entry that has gone the longest without being accessed. Whenever an existing key is retrieved, it becomes the most recently used entry.",
      },
      {
        heading: "Implementation",
        content:
          "An efficient LRU cache can be implemented using a hash map for constant-time lookup and a doubly linked list for maintaining access order.",
      },
      {
        heading: "Testing eviction",
        content:
          "Testing should verify that accessing an existing entry updates its position, inserting beyond capacity removes the correct entry, and updating an existing key does not cause unnecessary eviction.",
      },
    ],
  },
  {
    slug: "understanding-bounded-concurrency",
    title: "Understanding Bounded Concurrency in Node.js",
    description:
      "How controlled concurrent execution improves performance without overwhelming system resources.",
    category: "Backend Engineering",
    sections: [
      {
        heading: "The problem",
        content:
          "When processing large pull requests in ReviewForge, multiple code chunks need to be reviewed using an external AI API. Sequential processing increases review latency, while unbounded concurrency can overwhelm the API and trigger rate limits.",
      },
      {
        heading: "Bounded Concurrency",
        content:
          "Bounded concurrency limits the number of asynchronous operations running at any given time. A fixed number of workers process pending tasks, picking up the next available task whenever an existing task completes.",
      },
      {
        heading: "Implementation",
        content:
          "ReviewForge uses a bounded worker pool to process code chunks concurrently while maintaining a configurable concurrency limit. This approach balances processing speed, resource utilization, and external API constraints.",
      },
      {
        heading: "Performance and Testing",
        content:
          "Testing should verify that active tasks never exceed the concurrency limit, all chunks are processed, and results are collected correctly. In controlled benchmarks, ReviewForge reduced median review latency by 40% using bounded concurrency.",
      },
    ],
  },
];