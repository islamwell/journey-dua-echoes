import { describe, expect, it } from "vitest";

import {
  daysBetween,
  freshProgress,
  localDay,
  nextUnlock,
  parseProgress,
  recordActivity,
  rotateForDay,
} from "@/palm/core";
import type { PalmSceneId } from "@/palm/scenes";

const day = (n: number) => `2026-01-${String(n).padStart(2, "0")}`;

describe("daily reading and listening streak", () => {
  it("starts at one on the first active day", () => {
    const result = recordActivity(freshProgress(), day(1));
    expect(result.progress.streak).toBe(1);
    expect(result.progress.lastActiveDay).toBe(day(1));
    expect(result.progress.unlocked).toEqual(["moonlit-oasis"]);
    expect(nextUnlock(result.progress)?.unlockAt).toBe(2);
  });

  it("counts only once on the same local day", () => {
    const first = recordActivity(freshProgress(), day(1)).progress;
    const second = recordActivity(first, day(1));
    expect(second.progress.streak).toBe(1);
    expect(second.progress).toBe(first);
  });

  it("increments on the following day and unlocks the first reward", () => {
    const first = recordActivity(freshProgress(), day(1)).progress;
    const second = recordActivity(first, day(2));
    expect(second.progress.streak).toBe(2);
    expect(second.progress.currentScene).toBe("desert-palms");
    expect(second.newlyUnlocked.map((scene) => scene.id)).toEqual(["desert-palms"]);
  });

  it("restarts after a missed day but keeps backgrounds already unlocked", () => {
    const first = recordActivity(freshProgress(), day(1)).progress;
    const second = recordActivity(first, day(2)).progress;
    const afterGap = recordActivity(second, day(5));
    expect(afterGap.progress.streak).toBe(1);
    expect(afterGap.progress.unlocked).toContain("desert-palms");
    expect(afterGap.progress.longestStreak).toBe(2);
  });

  it("unlocks exactly the six rewards at 2, 3, 5, 7, 14 and 30 days", () => {
    const expected = new Map<number, PalmSceneId>([
      [2, "desert-palms"],
      [3, "starlit-palms"],
      [5, "dawn-oasis"],
      [7, "oman-oasis"],
      [14, "moonlit-garden"],
      [30, "cloudy-oasis"],
    ]);
    let progress = freshProgress();
    for (let n = 1; n <= 30; n += 1) {
      const result = recordActivity(progress, day(n));
      progress = result.progress;
      const wanted = expected.get(n);
      if (wanted) {
        expect(result.newlyUnlocked.map((scene) => scene.id)).toEqual([wanted]);
        expect(progress.currentScene).toBe(wanted);
      } else {
        expect(result.newlyUnlocked).toEqual([]);
      }
    }
    expect(progress.streak).toBe(30);
    expect(progress.unlocked).toHaveLength(7);
    expect(nextUnlock(progress)).toBeNull();
  });
});

describe("daily background rotation", () => {
  it("keeps one scene all day, then moves to the next unlocked scene", () => {
    const progress = {
      ...freshProgress(),
      unlocked: ["moonlit-oasis", "desert-palms", "starlit-palms"] as PalmSceneId[],
      rotationDay: day(1),
    };
    const next = rotateForDay(progress, day(2));
    expect(next.currentScene).toBe("desert-palms");
    expect(rotateForDay(next, day(2))).toBe(next);
    expect(rotateForDay(next, day(3)).currentScene).toBe("starlit-palms");
  });

  it("uses local calendar days and ignores daylight-saving hour differences", () => {
    expect(localDay(new Date(2026, 0, 2, 23, 59))).toBe(day(2));
    expect(daysBetween("2026-03-09", "2026-03-08")).toBe(1);
  });
});

describe("saved Palm Tree progress", () => {
  it("repairs broken values without removing a valid unlocked scene", () => {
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
    expect(parsed.unlocked).toEqual(["moonlit-oasis", "desert-palms"]);
    expect(parsed.currentScene).toBe("desert-palms");
  });
});
