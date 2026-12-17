export type Lang = "en" | "fr" | "ur" | "no";

export type TranslationLang = Lang | "no";

export type Localized = Record<Exclude<Lang, "no">, string>;

/** The sections of the app. */
export type Category = "travel" | "morning" | "evening" | "umrah";

/** The text of one dua, wherever it is shown. */
export interface DuaContent {
  /** Short name. */
  title: Localized;
  /** When to say it, one short line. Left out, the section's own line is used. */
  occasion?: Localized;
  /** Arabic text, one entry per display line. */
  arabic: readonly string[];
  translations: Localized;
  /** Citation shown under the Arabic. */
  source: Localized;
  /** How many times it is said, when more than once. */
  times?: number;
}

export interface Dua extends Omit<DuaContent, "translations"> {
  translations: Record<TranslationLang, string>;
  /** URL-safe, unique. */
  id: string;
  category: Category;
  occasion: Localized;
  audio: {
    /** Same-origin path so it can be saved for offline use. */
    src: string;
    /** Who recites it, shown on the lock screen. */
    reciter: string;
  };
}
