export interface CacheEntry {
  key: string;
  value: string;
}

export interface CacheState {
  entries: CacheEntry[];
  capacity: number;
  hits: number;
  misses: number;
  evictions: number;
  logs: string[];
}

export type CacheAction =
  | { type: "SET"; key: string; value: string }
  | { type: "GET"; key: string }
  | { type: "DELETE"; key: string }
  | { type: "RESET" };