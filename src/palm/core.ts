import {
  PALM_SCENES,
  STARTER_SCENE,
  isPalmSceneId,
  type PalmScene,
  type PalmSceneId,
} from "./scenes";

export const PALM_STORAGE_KEY = "nurulquran-palm-progress";
export const ACTIVITY_SECONDS = 10;

export interface PalmProgress {
  lastActiveDay: string | null;
  streak: number;
  longestStreak: number;
  unlocked: PalmSceneId[];
  rotationDay: string | null;
  currentScene: PalmSceneId;
}

export function freshProgress(): PalmProgress {
  return {
    lastActiveDay: null,
    streak: 0,
    longestStreak: 0,
    unlocked: PALM_SCENES.map((scene) => scene.id),
    rotationDay: null,
    currentScene: STARTER_SCENE,
  };
}

/** A local calendar day, not UTC: a streak follows the phone's midnight. */
export function localDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function isDay(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function dayNumber(day: string): number {
  return Date.parse(`${day}T00:00:00.000Z`) / 86_400_000;
}

/** Positive when later is after earlier; UTC stamps avoid daylight-saving errors. */
export function daysBetween(later: string, earlier: string): number {
  return dayNumber(later) - dayNumber(earlier);
}

function safeInteger(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, Math.min(9999, Math.floor(value)))
    : 0;
}

/** Repairs partial or damaged local data without ever removing a valid unlock. */
export function parseProgress(raw: unknown): PalmProgress {
  if (typeof raw !== "object" || raw === null) return freshProgress();
  const value = raw as Record<string, unknown>;
  const streak = safeInteger(value["streak"]);
  const savedUnlocks = Array.isArray(value["unlocked"]) ? value["unlocked"] : [];
  const unlocked = PALM_SCENES.filter(
    (scene) => scene.unlockAt === 1 || scene.unlockAt <= streak || savedUnlocks.includes(scene.id),
  ).map((scene) => scene.id);
  const savedScene = value["currentScene"];
  const currentScene =
    isPalmSceneId(savedScene) && unlocked.includes(savedScene) ? savedScene : STARTER_SCENE;
  const lastActiveDay = isDay(value["lastActiveDay"]) ? value["lastActiveDay"] : null;
  const rotationDay = isDay(value["rotationDay"]) ? value["rotationDay"] : null;
  return {
    lastActiveDay,
    streak: lastActiveDay ? streak : 0,
    longestStreak: Math.max(streak, safeInteger(value["longestStreak"])),
    unlocked,
    rotationDay,
    currentScene,
  };
}

/** Advances to the next unlocked scene once per day; a new unlock may override it today. */
export function rotateForDay(progress: PalmProgress, day: string): PalmProgress {
  if (progress.rotationDay === day && progress.unlocked.includes(progress.currentScene)) {
    return progress;
  }
  const available = PALM_SCENES.filter((scene) => progress.unlocked.includes(scene.id));
  const current = available.findIndex((scene) => scene.id === progress.currentScene);
  const next = available[(current + 1) % available.length] ?? available[0];
  return {
    ...progress,
    rotationDay: day,
    currentScene: next?.id ?? STARTER_SCENE,
  };
}

export interface ActivityResult {
  progress: PalmProgress;
  newlyUnlocked: PalmScene[];
}

/** Counts at most one active day, resets after a gap, and keeps every earlier unlock. */
export function recordActivity(progress: PalmProgress, day: string): ActivityResult {
  const rotated = rotateForDay(progress, day);
  if (rotated.lastActiveDay === day) return { progress: rotated, newlyUnlocked: [] };

  const consecutive =
    rotated.lastActiveDay !== null && daysBetween(day, rotated.lastActiveDay) === 1;
  const streak = consecutive ? rotated.streak + 1 : 1;
  const unlocked = PALM_SCENES.filter(
    (scene) => scene.unlockAt <= streak || rotated.unlocked.includes(scene.id),
  ).map((scene) => scene.id);
  const newlyUnlocked = PALM_SCENES.filter(
    (scene) => unlocked.includes(scene.id) && !rotated.unlocked.includes(scene.id),
  );
  const reward = newlyUnlocked[newlyUnlocked.length - 1];

  return {
    progress: {
      ...rotated,
      lastActiveDay: day,
      streak,
      longestStreak: Math.max(rotated.longestStreak, streak),
      unlocked,
      currentScene: reward?.id ?? rotated.currentScene,
      rotationDay: day,
    },
    newlyUnlocked,
  };
}

export function nextUnlock(progress: PalmProgress): PalmScene | null {
  return PALM_SCENES.find((scene) => !progress.unlocked.includes(scene.id)) ?? null;
}
