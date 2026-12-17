"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_THEME, THEME_OPTIONS, type ThemeId } from "@/lib/themes";

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (next: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
});

const STORAGE_KEY = "mentorix-theme-id";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(DEFAULT_THEME);

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-theme") as ThemeId | null;
    if (attr && THEME_OPTIONS.some((opt) => opt.id === attr)) {
      setThemeState(attr);
      return;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (saved && THEME_OPTIONS.some((opt) => opt.id === saved)) {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
        return;
      }
    } catch {
      // ignore storage failures
    }
    document.documentElement.setAttribute("data-theme", DEFAULT_THEME);
  }, []);

  const setTheme = (next: ThemeId) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage failures
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useMentorixTheme() {
  return useContext(ThemeContext);
}
