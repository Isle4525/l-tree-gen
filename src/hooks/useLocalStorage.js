import { useState, useEffect } from 'react';

function matchesType(value, initialValue) {
  if (initialValue === null) return value === null || (typeof value === 'object' && value !== null);
  if (Array.isArray(initialValue)) return Array.isArray(value) && value.every((item) => typeof item === typeof initialValue[0]);
  if (typeof initialValue === 'object') {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }
  return typeof value === typeof initialValue;
}

export function useLocalStorage(key, initialValue){
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return initialValue;
      const parsed = JSON.parse(raw);
      return matchesType(parsed, initialValue) ? parsed : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try { window.localStorage.setItem(key, JSON.stringify(storedValue)); } catch { /* storage may be unavailable */ }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
