/*
 * React state that is kept in the browser's storage. The first render always
 * uses the start value, so the page matches the HTML written at build time;
 * the stored value follows right after.
 */
import { useCallback, useEffect, useRef, useState } from "react";

export function readStored(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function writeStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* A full or blocked store only means the value lasts for this page. */
  }
}

export function useStored(key, start, check = (value) => value) {
  const [value, setValue] = useState(start);
  const rules = useRef(check);

  useEffect(() => {
    const stored = rules.current(readStored(key));
    if (stored !== null && stored !== undefined) setValue(stored);
  }, [key]);

  const set = useCallback(
    (next) =>
      setValue((old) => {
        const result = typeof next === "function" ? next(old) : next;
        writeStored(key, result);
        return result;
      }),
    [key],
  );
  return [value, set];
}
