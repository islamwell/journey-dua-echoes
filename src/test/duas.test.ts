import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { AUDIO_URLS, CATEGORIES, DUAS, duasIn, sectionOf } from "@/data/duas";
import { LIBRARY } from "@/data/library";
import { afterDuaEnds } from "@/settings/core";

const LATIN = /[A-Za-z]/;

describe("dua content", () => {
  it("has unique ids", () => {
    expect(new Set(DUAS.map((d) => d.id)).size).toBe(DUAS.length);
  });

  it("never romanises Arabic or Urdu", () => {
    for (const dua of DUAS) {
      expect(dua.arabic.join(" ")).not.toMatch(LATIN);
      expect(dua.translations.ur).not.toMatch(LATIN);
      expect(dua.title.ur).not.toMatch(LATIN);
    }
  });

  it("gives every dua English, French and Urdu translations and a source", () => {
    for (const dua of DUAS) {
      expect(dua.translations.en.length).toBeGreaterThan(10);
      expect(dua.translations.fr.length).toBeGreaterThan(10);
      expect(dua.translations.ur.length).toBeGreaterThan(10);
      expect(dua.source.en.length).toBeGreaterThan(3);
      expect(dua.source.ur).not.toMatch(LATIN);
      expect(dua.occasion.ur).not.toMatch(LATIN);
    }
  });

  it("ships a recitation file for every dua", () => {
    for (const dua of DUAS) {
      expect(existsSync(path.join(process.cwd(), "public", dua.audio.src))).toBe(true);
    }
  });

  it("cites the boarding dua as Quran 43:13–14", () => {
    expect(DUAS.find((d) => d.id === "boarding")?.source.en).toContain("Quran 43:13–14");
  });

  it("makes the return dua the setting-out dua plus the closing line", () => {
    const out = DUAS.find((d) => d.id === "setting-out");
    const back = DUAS.find((d) => d.id === "returning");
    expect(back?.arabic.at(-1)).toBe("آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ");
    expect(back?.arabic.length).toBe((out?.arabic.length ?? 0) + 1);
  });

  it("has travel, morning, evening and umrah duas", () => {
    expect(CATEGORIES).toEqual(["travel", "morning", "evening", "umrah"]);
    expect(duasIn("umrah").length).toBe(6);
    expect(duasIn("travel").length).toBeGreaterThan(4);
    expect(duasIn("morning").length).toBeGreaterThan(10);
    expect(duasIn("evening").length).toBeGreaterThan(10);
    for (const c of CATEGORIES) for (const d of duasIn(c)) expect(d.category).toBe(c);
  });

  it("uses the morning wording in the morning and the evening wording in the evening", () => {
    expect(duasIn("morning").some((d) => d.id.startsWith("evening-"))).toBe(false);
    expect(duasIn("evening").some((d) => d.id.startsWith("morning-"))).toBe(false);
    expect(duasIn("morning").find((d) => d.id === "morning-kingdom")?.arabic[0]).toMatch(/^أَصْبَحْنَا/);
    expect(duasIn("evening").find((d) => d.id === "evening-kingdom")?.arabic[0]).toMatch(/^أَمْسَيْنَا/);
  });

  it("covers Tawaf and Safa and Marwah in the Umrah section, in the order of the rites", () => {
    const ids = duasIn("umrah").map((d) => d.id);
    expect(ids).toEqual([
      "umrah-talbiyah",
      "umrah-black-stone",
      "umrah-yemeni-corner",
      "umrah-maqam-ibrahim",
      "umrah-approaching-safa",
      "umrah-on-safa-marwah",
    ]);
    expect(duasIn("umrah").find((d) => d.id === "umrah-on-safa-marwah")?.times).toBe(3);
  });

  it("keeps continuous play inside Umrah", () => {
    const last = duasIn("umrah").at(-1);
    const { list, index } = sectionOf(last?.id);
    expect(list).toBe(duasIn("umrah"));
    expect(afterDuaEnds({ repeat: false, continuous: true, index, count: list.length })).toEqual({
      type: "stop",
    });
  });

  it("shows every dua in the library somewhere", () => {
    const used = new Set(DUAS.map((d) => d.audio.src));
    for (const key of Object.keys(LIBRARY)) expect(used.has(`/audio/${key}.mp3`)).toBe(true);
  });

  it("saves each recitation file once for offline use", () => {
    expect(new Set(AUDIO_URLS).size).toBe(AUDIO_URLS.length);
    for (const dua of DUAS) expect(AUDIO_URLS).toContain(dua.audio.src);
  });

  it("stops continuous play at the end of a section instead of running into the next", () => {
    const lastTravel = duasIn("travel").at(-1);
    const { list, index } = sectionOf(lastTravel?.id);
    expect(afterDuaEnds({ repeat: false, continuous: true, index, count: list.length })).toEqual({
      type: "stop",
    });
    const firstMorning = sectionOf(duasIn("morning")[0]?.id);
    expect(firstMorning.index).toBe(0);
    expect(
      afterDuaEnds({ repeat: false, continuous: true, index: 0, count: firstMorning.list.length }),
    ).toEqual({ type: "advance", index: 1 });
  });

  it("keeps canonical Arabic diacritic ordering and complete vocalization", () => {
    for (const dua of DUAS) {
      const text = dua.arabic.join(" ");
      expect(text).not.toMatch(/[\u064B-\u0650\u0670]\u0651/);
      expect(text).not.toMatch(/\u0627[\u064B-\u0652\u0670]/);
      expect(text).not.toMatch(/[\u064B-\u0650\u0652]{2,}/);
      expect(text).not.toMatch(/بسم الله|صلى الله/);
    }
  });
});
