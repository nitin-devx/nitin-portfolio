import type {
  CacheState,
  CacheAction,
} from "./types";

export const initialState: CacheState = {
  entries: [],
  capacity: 3,
  hits: 0,
  misses: 0,
  evictions: 0,
  logs: [],
};

export function cacheReducer(
  state: CacheState,
  action: CacheAction
): CacheState {
  switch (action.type) {
    case "SET": {
      const entries = state.entries.filter(
        (entry) => entry.key !== action.key
      );

      entries.push({
        key: action.key,
        value: action.value,
      });

      let evictions = state.evictions;
      let message = `SET ${action.key} = ${action.value}`;

      if (entries.length > state.capacity) {
        const evicted = entries.shift();

        evictions++;

        message += ` | EVICTED ${evicted?.key}`;
      }

      return {
        ...state,
        entries,
        evictions,
        logs: [message, ...state.logs].slice(0, 10),
      };
    }

    case "GET": {
      const entry = state.entries.find(
        (item) => item.key === action.key
      );

      if (!entry) {
        return {
          ...state,
          misses: state.misses + 1,
          logs: [
            `GET ${action.key} → MISS`,
            ...state.logs,
          ].slice(0, 10),
        };
      }

      const entries = state.entries.filter(
        (item) => item.key !== action.key
      );

      entries.push(entry);

      return {
        ...state,
        entries,
        hits: state.hits + 1,
        logs: [
          `GET ${action.key} → HIT (${entry.value})`,
          ...state.logs,
        ].slice(0, 10),
      };
    }

    case "DELETE": {
      const exists = state.entries.some(
        (entry) => entry.key === action.key
      );

      return {
        ...state,
        entries: state.entries.filter(
          (entry) => entry.key !== action.key
        ),
        logs: [
          exists
            ? `DELETE ${action.key} → SUCCESS`
            : `DELETE ${action.key} → NOT FOUND`,
          ...state.logs,
        ].slice(0, 10),
      };
    }

    case "RESET":
      return {
        ...initialState,
        capacity: state.capacity,
      };

    default:
      return state;
  }
}