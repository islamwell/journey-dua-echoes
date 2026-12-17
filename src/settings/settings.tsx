import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

import { SettingsContext } from "./context";

export { useSettings } from "./context";
export { SETTINGS_BOOT_SCRIPT } from "./boot";

import {
  DEFAULTS,
  STORAGE_KEY,
  changeLanguage,
  deviceDefaults,
  parseSettings,
  type Settings,
} from "./core";

const BAR_COLOR = {
  light: "#f7f4ec",
  dark: "#12262a",
  nature: "#4a5568",
  palm: "#0b2430",
} as const;

function applyToDocument(s: Settings) {
  const d = document.documentElement;
  d.classList.toggle("dark", s.theme === "dark");
  d.dataset["view"] = s.view;
  d.dataset["arabicFont"] = s.arabicFont;
  d.dataset["ui"] = s.uiLang;
  d.lang = s.uiLang;
  d.style.setProperty("--arabic-scale", String(s.arabicScale));
  d.style.setProperty("--translation-scale", String(s.translationScale));
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute(
      "content",
      s.view === "nature"
        ? BAR_COLOR.nature
        : s.view === "palm"
          ? BAR_COLOR.palm
          : BAR_COLOR[s.theme],
    );
}

function readSaved(): Settings {
  // First visit: follow the phone's light/dark setting (or the choice made before settings existed).
  const systemTheme = document.documentElement.classList.contains("dark") ? "dark" : "light";
  const fallback: Settings = { ...deviceDefaults(navigator.languages), theme: systemTheme };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return parseSettings(raw ? JSON.parse(raw) : null, fallback);
  } catch {
    return fallback;
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSettings(readSaved());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    applyToDocument(settings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Private mode: choices just last for this visit.
    }
  }, [ready, settings]);

  const update = useCallback(
    (patch: Partial<Settings>) =>
      setSettings((s) =>
        parseSettings({ ...s, ...patch, ...(patch.uiLang ? changeLanguage(patch.uiLang) : {}) }, s),
      ),
    [],
  );
  const reset = useCallback(
    () => setSettings((s) => ({ ...deviceDefaults(navigator.languages), theme: s.theme })),
    [],
  );

  const value = useMemo(
    () => ({ settings, ready, update, reset }),
    [settings, ready, update, reset],
  );
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
