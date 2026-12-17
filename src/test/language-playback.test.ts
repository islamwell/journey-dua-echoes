import { describe, expect, it } from "vitest";
import { arabicOpening, nextPlaybackSpeed } from "@/audio/player";
import { DUAS } from "@/data/duas";
import {
  deviceDefaults,
  deviceTranslation,
  parseSettings,
  visibleTranslations,
} from "@/settings/core";
import { shareText } from "@/lib/share";

describe("first-visit translation", () => {
  it.each(["no-NO", "nb-NO", "nn-NO"])("uses Bokmål for %s", (locale) => {
    expect(deviceDefaults([locale]).translations).toEqual(["no"]);
  });
  it.each([
    ["en-GB", "en"],
    ["fr-CA", "fr"],
    ["ur-PK", "ur"],
  ])("uses only the device language %s", (locale, expected) => {
    expect(deviceDefaults([locale]).translations).toEqual([expected]);
  });
  it("falls back to English when none of the device languages is supported", () => {
    expect(deviceTranslation(["de-DE", "ar-SA"])).toBe("en");
  });
  it("uses the first supported language in device preferences", () => {
    expect(deviceTranslation(["de-DE", "fr-FR", "en-US"])).toBe("fr");
  });
  it("preserves hidden translations and uses the matching saved language", () => {
    expect(
      parseSettings({ translations: ["en", "ur"] }, deviceDefaults(["nb-NO"])).translations,
    ).toEqual(["no"]);
    expect(parseSettings({ translations: [] }, deviceDefaults(["nb-NO"])).translations).toEqual([]);
  });
  it("keeps Norwegian selectable and in the sharing message", () => {
    expect(visibleTranslations(parseSettings({ uiLang: "no", translations: ["no"] }))).toEqual([
      "no",
    ]);
    const dua = DUAS[0];
    if (!dua) throw new Error("Missing dua");
    expect(shareText(dua, { lang: "en", translations: ["no"] })).toContain(dua.translations.no);
    expect(shareText(dua, { lang: "en", translations: ["no"] })).not.toContain(dua.translations.en);
  });
});

describe("playback presentation", () => {
  it("includes 1.5× and cycles back to normal speed", () => {
    expect(nextPlaybackSpeed(1)).toBe(0.75);
    expect(nextPlaybackSpeed(0.75)).toBe(1.5);
    expect(nextPlaybackSpeed(1.5)).toBe(1);
  });
  it("shows four Arabic words across line breaks, or the full shorter dua", () => {
    expect(arabicOpening(["بِسْمِ اللَّهِ", "تَوَكَّلْتُ عَلَى اللَّهِ"])).toBe("بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى");
    expect(arabicOpening(["اللَّهُ أَكْبَرُ"])).toBe("اللَّهُ أَكْبَرُ");
  });
  it("has Norwegian text for every dua in all four sections", () => {
    for (const dua of DUAS) {
      expect(dua.translations.no.length).toBeGreaterThan(10);
      expect(dua.translations.no).not.toBe(dua.translations.en);
    }
  });
});
