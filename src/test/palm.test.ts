import { describe, expect, it } from "vitest";

import {
  daysBetween,
  freshProgress,
  localDay,
  nextUnlock,
  parseProgress,
  recordActivity,
  rotateForDay,
  type PalmProgress,
} from "@/palm/core";
import { PALM_SCENES, type PalmSceneId } from "@/palm/scenes";

const day = (n: number) => `2026-01-${String(n).padStart(2, "0")}`;

describe("daily reading and listening streak", () => {
  it("starts at one on the first active day with all backgrounds unlocked", () => {
    const result = recordActivity(freshProgress(), day(1));
    expect(result.progress.streak).toBe(1);
    expect(result.progress.lastActiveDay).toBe(day(1));
    expect(result.progress.unlocked).toEqual(PALM_SCENES.map((scene) => scene.id));
    expect(nextUnlock(result.progress)).toBeNull();
    expect(result.newlyUnlocked).toEqual([]);
  });

  it("counts only once on the same local day", () => {
    const first = recordActivity(freshProgress(), day(1)).progress;
    const second = recordActivity(first, day(1));
    expect(second.progress.streak).toBe(1);
    expect(second.progress).toBe(first);
  });

  it("increments on the following day", () => {
    const first = recordActivity(freshProgress(), day(1)).progress;
    const second = recordActivity(first, day(2));
    expect(second.progress.streak).toBe(2);
    expect(second.progress.longestStreak).toBe(2);
  });

  it("restarts after a missed day but keeps longestStreak and all backgrounds unlocked", () => {
    const first = recordActivity(freshProgress(), day(1)).progress;
    const second = recordActivity(first, day(2)).progress;
    const afterGap = recordActivity(second, day(5));
    expect(afterGap.progress.streak).toBe(1);
    expect(afterGap.progress.unlocked).toEqual(PALM_SCENES.map((scene) => scene.id));
    expect(afterGap.progress.longestStreak).toBe(2);
  });
});

describe("daily background rotation", () => {
  it("keeps one scene all day, then rotates across all unlocked scenes", () => {
    let progress: PalmProgress = { ...freshProgress(), rotationDay: day(1) };
    for (let i = 1; i < PALM_SCENES.length; i += 1) {
      progress = rotateForDay(progress, day(i + 1));
      expect(progress.currentScene).toBe(PALM_SCENES[i]?.id);
      expect(rotateForDay(progress, day(i + 1))).toBe(progress);
    }
    const wrapped = rotateForDay(progress, day(PALM_SCENES.length + 1));
    expect(wrapped.currentScene).toBe(PALM_SCENES[0]?.id);
  });

  it("uses local calendar days and ignores daylight-saving hour differences", () => {
    expect(localDay(new Date(2026, 0, 2, 23, 59))).toBe(day(2));
    expect(daysBetween("2026-03-09", "2026-03-08")).toBe(1);
  });
});

describe("saved Palm Tree progress", () => {
  it("repairs broken values and keeps all scenes unlocked", () => {
    const parsed = parseProgress({
      streak: -4,
      longestStreak: "many",
      lastActiveDay: "yesterday",
      rotationDay: "2026-99-99",
      unlocked: ["desert-palms", "unknown"],
      currentScene: "desert-palms",
    });
    expect(parsed.streak).toBe(0);
    expect(parsed.lastActiveDay).toBeNull();
    expect(parsed.rotationDay).toBeNull();
    expect(parsed.unlocked).toEqual(PALM_SCENES.map((scene) => scene.id));
    expect(parsed.currentScene).toBe("desert-palms");
  });
});
