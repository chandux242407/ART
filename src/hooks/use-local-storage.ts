import { useEffect, useState } from "react";

/**
 * useState persisted to localStorage. Hydrates after mount so SSR markup
 * always matches the server-rendered default (no hydration mismatch).
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) {
        setValue(JSON.parse(stored) as T);
      }
    } catch {
      // Corrupted or unavailable storage — keep the default value.
    }
    setHydrated(true);
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable — state still works for the session.
    }
  }, [key, value, hydrated]);

  return [value, setValue] as const;
}
