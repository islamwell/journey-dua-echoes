import type { Dua, Lang, TranslationLang } from "@/data/types";

/** Where shared links point when the app is opened somewhere that is not the public site. */
export const APP_URL = "https://journey-dua-echoes.lovable.app";

/**
 * The message sent when a dua is shared: title, Arabic, the translations the reader
 * has switched on, the source and a link back to this dua. Text only, no transliteration.
 */
export function shareText(
  dua: Dua,
  options: { lang: Lang; translations: readonly TranslationLang[]; appUrl?: string },
): string {
  const link = `${(options.appUrl ?? APP_URL).replace(/\/$/, "")}/?dua=${encodeURIComponent(dua.id)}`;
  return [
    `*${dua.title[options.lang === "no" ? "en" : options.lang]}*`,
    dua.arabic.join("\n"),
    ...options.translations.map((l) => dua.translations[l]),
    `— ${dua.source[options.lang === "no" ? "en" : options.lang]}`,
    `NurulQuran Dua: ${link}`,
  ].join("\n\n");
}

export function whatsappUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/** The public address to link to: this site, unless it is a preview or a local copy. */
export function publicOrigin(location: { origin: string; hostname: string }): string {
  const { hostname } = location;
  const local = hostname === "localhost" || hostname === "127.0.0.1";
  const preview = hostname.includes("preview") || hostname.endsWith("lovableproject.com");
  return local || preview ? APP_URL : location.origin;
}
