import { describe, it, expect } from "vitest";

import {
  cacheReducer,
  initialState,
} from "../features/cache-simulator/cacheReducer";

describe("LRU Cache Simulator", () => {
  it("stores a cache entry", () => {
    const state = cacheReducer(initialState, {
      type: "SET",
      key: "A",
      value: "1",
    });

    expect(state.entries).toEqual([
      { key: "A", value: "1" },
    ]);
  });

  it("records a cache hit", () => {
    const state = cacheReducer(initialState, {
      type: "SET",
      key: "A",
      value: "1",
    });

    const result = cacheReducer(state, {
      type: "GET",
      key: "A",
    });

    expect(result.hits).toBe(1);
  });

  it("records a cache miss", () => {
    const result = cacheReducer(initialState, {
      type: "GET",
      key: "missing",
    });

    expect(result.misses).toBe(1);
  });

  it("evicts the least recently used entry", () => {
    let state = initialState;

    for (const key of ["A", "B", "C"]) {
      state = cacheReducer(state, {
        type: "SET",
        key,
        value: key,
      });
    }

    state = cacheReducer(state, {
      type: "GET",
      key: "A",
    });

    state = cacheReducer(state, {
      type: "SET",
      key: "D",
      value: "D",
    });

    expect(
      state.entries.map((entry) => entry.key)
    ).toEqual(["C", "A", "D"]);

    expect(state.evictions).toBe(1);
  });

  it("deletes an existing entry", () => {
    let state = cacheReducer(initialState, {
      type: "SET",
      key: "A",
      value: "1",
    });

    state = cacheReducer(state, {
      type: "DELETE",
      key: "A",
    });

    expect(state.entries).toHaveLength(0);
  });

  it("updates an existing key without eviction", () => {
    let state = cacheReducer(initialState, {
      type: "SET",
      key: "A",
      value: "1",
    });

    state = cacheReducer(state, {
      type: "SET",
      key: "A",
      value: "2",
    });

    expect(state.entries).toEqual([
      { key: "A", value: "2" },
    ]);

    expect(state.evictions).toBe(0);
  });

  it("resets the cache", () => {
    const state = cacheReducer(initialState, {
      type: "SET",
      key: "A",
      value: "1",
    });

    expect(
      cacheReducer(state, { type: "RESET" })
    ).toEqual(initialState);
  });
});