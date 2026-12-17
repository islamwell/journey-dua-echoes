import type { Lang, TranslationLang } from "@/data/duas";

export type ViewMode = "normal" | "nature" | "palm";
export type Theme = "light" | "dark";
export type ArabicFont = "indopak" | "uthmani";

export interface Settings {
  /** Translations shown under the Arabic, matching the selected language, or hidden. */
  translations: TranslationLang[];
  /** Language of the app's own labels. */
  uiLang: Lang;
  arabicFont: ArabicFont;
  arabicScale: number;
  translationScale: number;
  /** When a dua ends, carry on to the next one. */
  continuous: boolean;
  view: ViewMode;
  theme: Theme;
}

export const LANGS: readonly Lang[] = ["en", "fr", "ur", "no"];
export const TRANSLATION_LANGS: readonly TranslationLang[] = ["en", "fr", "ur", "no"];
export const SCALE_MIN = 0.8;
export const SCALE_MAX = 1.6;
export const SCALE_STEP = 0.05;
export const STORAGE_KEY = "safar-settings";

export const DEFAULTS: Settings = {
  translations: ["en"],
  uiLang: "en",
  arabicFont: "indopak",
  arabicScale: 1,
  translationScale: 1,
  continuous: true,
  view: "palm",
  theme: "light",
};

const isLang = (v: unknown): v is Lang => typeof v === "string" && LANGS.includes(v as Lang);

export function clampScale(v: unknown, fallback = 1): number {
  if (typeof v !== "number" || !Number.isFinite(v)) return fallback;
  return Math.round(Math.min(SCALE_MAX, Math.max(SCALE_MIN, v)) * 100) / 100;
}

/** Turns whatever was saved into valid settings; unknown or broken values fall back. */
export function parseSettings(raw: unknown, fallback: Settings = DEFAULTS): Settings {
  if (typeof raw !== "object" || raw === null) return { ...fallback };
  const r = raw as Record<string, unknown>;
  const translations = r["translations"];
  const view = r["view"];
  const theme = r["theme"];
  const continuous = r["continuous"];
  const uiLang = r["uiLang"];
  const arabicFont = r["arabicFont"];
  return {
    translations: (
      Array.isArray(translations)
        ? translations.some((l) => TRANSLATION_LANGS.includes(l as TranslationLang))
        : fallback.translations.length > 0
    )
      ? [isLang(uiLang) ? uiLang : fallback.uiLang]
      : [],
    uiLang: isLang(uiLang) ? uiLang : fallback.uiLang,
    arabicFont:
      arabicFont === "uthmani" || arabicFont === "indopak" ? arabicFont : fallback.arabicFont,
    arabicScale: clampScale(r["arabicScale"], fallback.arabicScale),
    translationScale: clampScale(r["translationScale"], fallback.translationScale),
    continuous: typeof continuous === "boolean" ? continuous : fallback.continuous,
    view: view === "nature" || view === "palm" || view === "normal" ? view : fallback.view,
    theme: theme === "dark" || theme === "light" ? theme : fallback.theme,
  };
}

/** Translations to render, always in the same order, hidden ones left out. */
export function visibleTranslations(settings: Pick<Settings, "translations">): TranslationLang[] {
  return TRANSLATION_LANGS.filter((l) => settings.translations.includes(l));
}

export type AfterEnd = { type: "repeat" } | { type: "advance"; index: number } | { type: "stop" };

/** What the player does when a dua finishes. Repeat wins over continuous play. */
export function afterDuaEnds(o: {
  repeat: boolean;
  continuous: boolean;
  index: number;
  count: number;
}): AfterEnd {
  if (o.repeat) return { type: "repeat" };
  if (o.continuous && o.index + 1 < o.count) return { type: "advance", index: o.index + 1 };
  return { type: "stop" };
}

/** First-visit translation follows the preferred device language; Norwegian variants use Bokmål. */
export function deviceTranslation(languages: readonly string[]): TranslationLang {
  for (const locale of languages) {
    const code = locale.toLowerCase().split(/[-_]/)[0];
    if (code === "no" || code === "nb" || code === "nn") return "no";
    if (code === "en" || code === "fr" || code === "ur") return code;
  }
  return "en";
}

export function deviceDefaults(languages: readonly string[]): Settings {
  const lang = deviceTranslation(languages);
  return { ...DEFAULTS, translations: [lang], uiLang: lang };
}

/** Selecting a language also shows its matching translation. */
export function changeLanguage(uiLang: Lang): Pick<Settings, "uiLang" | "translations"> {
  return { uiLang, translations: [uiLang] };
}

/** The translation switch always restores only the selected language. */
export function translationChoice(uiLang: Lang, on: boolean): TranslationLang[] {
  return on ? [uiLang] : [];
}
