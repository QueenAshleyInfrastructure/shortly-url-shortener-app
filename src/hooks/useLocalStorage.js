import { useState, useEffect, useCallback } from 'react';

/**
 * Persist state in localStorage. Used for shortened links list.
 * @param {string} key
 * @param {unknown} initialValue
 * @returns {[unknown, (value: unknown | ((prev: unknown) => unknown)) => void]}
 */
export function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value) => {
      setStored((prev) => {
        const next = typeof value === 'function' ? value(prev) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [key]
  );

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === key && e.newValue != null) {
        try {
          setStored(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key]);

  return [stored, setValue];
}
