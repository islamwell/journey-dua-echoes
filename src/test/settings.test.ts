import { describe, expect, it } from "vitest";

import { STRINGS } from "@/i18n/strings";
import { DEFAULTS, afterDuaEnds, parseSettings, visibleTranslations } from "@/settings/core";

describe("translations shown", () => {
  it("leaves out the translations that are switched off", () => {
    expect(visibleTranslations({ translations: ["ur", "en"] })).toEqual(["en", "ur"]);
  });

  it("allows Arabic only", () => {
    expect(visibleTranslations({ translations: [] })).toEqual([]);
  });
});

describe("when a dua ends", () => {
  it("moves to the next dua with continuous play on", () => {
    expect(afterDuaEnds({ repeat: false, continuous: true, index: 0, count: 4 })).toEqual({
      type: "advance",
      index: 1,
    });
  });

  it("stops after the last dua", () => {
    expect(afterDuaEnds({ repeat: false, continuous: true, index: 3, count: 4 })).toEqual({
      type: "stop",
    });
  });

  it("stops at the end with continuous play off", () => {
    expect(afterDuaEnds({ repeat: false, continuous: false, index: 0, count: 4 })).toEqual({
      type: "stop",
    });
  });

  it("repeats the same dua when repeat is on, even with continuous play", () => {
    expect(afterDuaEnds({ repeat: true, continuous: true, index: 0, count: 4 })).toEqual({
      type: "repeat",
    });
  });
});

describe("saved settings", () => {
  it("falls back to defaults for missing or broken values", () => {
    expect(parseSettings(null)).toEqual(DEFAULTS);
    expect(parseSettings({ view: "space", arabicScale: 99, uiLang: "de" })).toMatchObject({
      view: "palm",
      arabicScale: 1.6,
      uiLang: "en",
    });
  });

  it("keeps valid choices", () => {
    expect(
      parseSettings({ view: "nature", translations: ["fr"], continuous: false, uiLang: "ur" }),
    ).toMatchObject({ view: "nature", translations: ["ur"], continuous: false, uiLang: "ur" });
  });

  it("keeps Palm Tree without changing other saved choices", () => {
    expect(parseSettings({ view: "palm", translations: ["en", "ur"] })).toMatchObject({
      view: "palm",
      translations: ["en"],
    });
  });

  it("defaults arabicFont to indopak and accepts uthmani", () => {
    expect(DEFAULTS.arabicFont).toBe("indopak");
    expect(parseSettings({ arabicFont: "uthmani" }).arabicFont).toBe("uthmani");
    expect(parseSettings({ arabicFont: "invalid" }).arabicFont).toBe("indopak");
  });
});

describe("Urdu app labels", () => {
  it("are never romanised", () => {
    const { ur } = STRINGS;
    const samples = [
      ur.read,
      ur.listen,
      ur.settings,
      ur.playAll,
      ur.continuous,
      ur.arabicFont,
      ur.fontIndopak,
      ur.fontUthmani,
      ur.installApp,
      ur.appInstalled,
      ur.reset,
      ur.duaOf(1, 4),
    ];
    for (const s of samples) expect(s).not.toMatch(/[A-Za-z]/);
  });
});
