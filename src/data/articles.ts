export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  sections: {
    heading: string;
    content: string;
  }[];
}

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
];