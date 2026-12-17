import { createContext, useContext } from "react";
import type { Settings } from "./core";

interface SettingsContextValue {
  settings: Settings;
  /** False until the saved settings have been read in the browser. */
  ready: boolean;
  update: (patch: Partial<Settings>) => void;
  reset: () => void;
}

export const SettingsContext = createContext<SettingsContextValue | null>(null);

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}

