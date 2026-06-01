import { useState, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch { return initial; }
  });

  const set = useCallback((v: T | ((prev: T) => T)) => {
    setValue(prev => {
      const next = v instanceof Function ? v(prev) : v;
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  }, [key]);

  return [value, set] as const;
}

export function useRecent() {
  const [recent, setRecent] = useLocalStorage<string[]>('vibecoding-recent', []);
  const addRecent = useCallback((id: string) => {
    setRecent(prev => [id, ...prev.filter(r => r !== id)].slice(0, 10));
  }, [setRecent]);
  return { recent, addRecent };
}

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>('vibecoding-favorites', []);
  const toggleFavorite = useCallback((id: string) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  }, [setFavorites]);
  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);
  return { favorites, toggleFavorite, isFavorite };
}
