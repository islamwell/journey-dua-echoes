import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { FIRST_DUA_ID, duasIn, getDua, sectionOf, type Category, type Dua } from "@/data/duas";
import { afterDuaEnds } from "@/settings/core";
import { ACTIVITY_SECONDS } from "@/palm/core";
import { usePalmActions } from "@/palm/progress";
import { useSettings } from "@/settings/settings";

export const SPEEDS = [1, 0.75, 1.5] as const;

export function nextPlaybackSpeed(speed: number): number {
  return SPEEDS[(SPEEDS.indexOf(speed as (typeof SPEEDS)[number]) + 1) % SPEEDS.length] ?? 1;
}

export function arabicOpening(lines: readonly string[]): string {
  return lines.join(" ").trim().split(/\s+/).slice(0, 4).join(" ");
}

interface AudioPlayer {
  current: Dua;
  isPlaying: boolean;
  isLoading: boolean;
  hasError: boolean;
  repeat: boolean;
  speed: number;
  /** True while a dua that ends will be followed by the next one. */
  continuous: boolean;
  play: (id?: string) => void;
  /** Plays a section from its first dua to its last; the current section when none is given. */
  playAll: (category?: Category) => void;
  pause: () => void;
  toggle: (id?: string) => void;
  /** Show this dua in the player without starting it; ignored while something plays. */
  select: (id: string) => void;
  seek: (seconds: number) => void;
  next: () => void;
  prev: () => void;
  toggleRepeat: () => void;
  cycleSpeed: () => void;
}

interface AudioTime {
  time: number;
  duration: number;
}

const AudioPlayerContext = createContext<AudioPlayer | null>(null);
const AudioTimeContext = createContext<AudioTime | null>(null);

export function useAudioPlayer(): AudioPlayer {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) throw new Error("useAudioPlayer must be used inside AudioPlayerProvider");
  return ctx;
}

export function useAudioTime(): AudioTime {
  const ctx = useContext(AudioTimeContext);
  if (!ctx) throw new Error("useAudioTime must be used inside AudioPlayerProvider");
  return ctx;
}

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentId, setCurrentId] = useState(FIRST_DUA_ID);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [repeat, setRepeat] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  // "Play all" runs through the list even when continuous play is switched off.
  const [playingAll, setContinuous] = useState(false);
  const { settings } = useSettings();
  const { noteActivity } = usePalmActions();
  const continuous = settings.continuous || playingAll;
  const uiLang = settings.uiLang;

  // Event handlers and lock-screen controls read the latest values from here.
  const live = useRef({ currentId, repeat, continuous, speed });
  live.current = { currentId, repeat, continuous, speed };

  const load = useCallback((id: string) => {
    const audio = audioRef.current;
    if (!audio) return;
    const dua = getDua(id);
    audio.src = dua.audio.src;
    audio.playbackRate = live.current.speed;
    live.current.currentId = dua.id;
    setCurrentId(dua.id);
    setTime(0);
    setDuration(0);
    setHasError(false);
  }, []);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setHasError(false);
    audio.playbackRate = live.current.speed;
    audio.play().catch((err: unknown) => {
      // A newer play/pause superseded this one; not a failure.
      if (err instanceof DOMException && err.name === "AbortError") return;
      setIsPlaying(false);
      setIsLoading(false);
      setHasError(true);
    });
  }, []);

  const play = useCallback(
    (id?: string) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (id && id !== live.current.currentId) load(id);
      else if (audio.error) load(live.current.currentId);
      setContinuous(false);
      start();
    },
    [load, start],
  );

  const playAll = useCallback(
    (category?: Category) => {
      const first = duasIn(category ?? getDua(live.current.currentId).category)[0];
      if (!first) return;
      load(first.id);
      setContinuous(true);
      start();
    },
    [load, start],
  );

  const pause = useCallback(() => audioRef.current?.pause(), []);

  const toggle = useCallback(
    (id?: string) => {
      const audio = audioRef.current;
      if (!audio) return;
      const sameTrack = !id || id === live.current.currentId;
      if (sameTrack && !audio.paused) audio.pause();
      else play(id);
    },
    [play],
  );

  const select = useCallback(
    (id: string) => {
      const audio = audioRef.current;
      if (!audio || !audio.paused || id === live.current.currentId) return;
      load(id);
    },
    [load],
  );

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    audio.currentTime = Math.max(0, Math.min(seconds, audio.duration || seconds));
    setTime(audio.currentTime);
  }, []);

  const step = useCallback(
    (delta: 1 | -1) => {
      const audio = audioRef.current;
      if (!audio) return;
      // Like a music app: "previous" restarts the dua unless it has only just begun.
      if (delta === -1 && audio.currentTime > 3) {
        seek(0);
        return;
      }
      const { list, index } = sectionOf(live.current.currentId);
      const target = list[index + delta];
      if (!target) return;
      const wasPlaying = !audio.paused;
      load(target.id);
      if (wasPlaying) start();
    },
    [load, seek, start],
  );
  const next = useCallback(() => step(1), [step]);
  const prev = useCallback(() => step(-1), [step]);

  const toggleRepeat = useCallback(() => setRepeat((r) => !r), []);
  const cycleSpeed = useCallback(() => {
    setSpeed((s) => {
      const nextSpeed = nextPlaybackSpeed(s);
      if (audioRef.current) audioRef.current.playbackRate = nextSpeed;
      return nextSpeed;
    });
  }, []);

  // Wire the audio element once.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.getAttribute("src")) audio.src = getDua(live.current.currentId).audio.src;

    const onDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onWaiting = () => setIsLoading(true);
    const onReady = () => setIsLoading(false);
    const onTime = () => setTime(audio.currentTime);
    const onError = () => {
      setIsPlaying(false);
      setIsLoading(false);
      setHasError(true);
    };
    const onEnded = () => {
      const { repeat: again, continuous: all, currentId: id } = live.current;
      // Continuous play runs to the end of the section the dua is in, not into the next one.
      const { list, index } = sectionOf(id);
      const outcome = afterDuaEnds({ repeat: again, continuous: all, index, count: list.length });
      if (outcome.type === "repeat") {
        audio.currentTime = 0;
        start();
        return;
      }
      const following = outcome.type === "advance" ? list[outcome.index] : undefined;
      if (following) {
        load(following.id);
        start();
        return;
      }
      setContinuous(false);
      audio.currentTime = 0;
      setTime(0);
    };

    audio.addEventListener("loadedmetadata", onDuration);
    audio.addEventListener("durationchange", onDuration);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("loadstart", onWaiting);
    audio.addEventListener("canplay", onReady);
    audio.addEventListener("playing", onReady);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("seeked", onTime);
    audio.addEventListener("error", onError);
    audio.addEventListener("ended", onEnded);
    if (audio.readyState >= 1) onDuration();
    return () => {
      audio.removeEventListener("loadedmetadata", onDuration);
      audio.removeEventListener("durationchange", onDuration);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("loadstart", onWaiting);
      audio.removeEventListener("canplay", onReady);
      audio.removeEventListener("playing", onReady);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("seeked", onTime);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("ended", onEnded);
    };
  }, [load, start]);

  // Smooth progress between the browser's coarse timeupdate events, throttled to ~12 Hz.
  useEffect(() => {
    if (!isPlaying) return;
    let frame = 0;
    let lastTick = 0;
    let lastTime = -1;
    const tick = (now: number) => {
      if (now - lastTick >= 80) {
        lastTick = now;
        const currentTime = audioRef.current?.currentTime;
        if (currentTime !== undefined && currentTime !== lastTime) {
          lastTime = currentTime;
          setTime(currentTime);
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying]);

  // Ten seconds of actual playback counts as listening, including with the screen locked.
  useEffect(() => {
    if (!isPlaying) return;
    const audio = audioRef.current;
    if (!audio) return;
    let elapsed = 0;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      if (!audio.paused && audio.readyState >= 3) elapsed += (now - previous) / 1000;
      previous = now;
      if (elapsed >= ACTIVITY_SECONDS) {
        window.clearInterval(timer);
        noteActivity();
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [isPlaying, noteActivity]);

  // Lock screen / headphones / car controls.
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    const set = (action: MediaSessionAction, handler: MediaSessionActionHandler | null) => {
      try {
        ms.setActionHandler(action, handler);
      } catch {
        // This browser doesn't offer that control.
      }
    };
    set("play", () => start());
    set("pause", () => audioRef.current?.pause());
    set("previoustrack", () => step(-1));
    set("nexttrack", () => step(1));
    set("seekto", (d) => {
      if (typeof d.seekTime === "number") seek(d.seekTime);
    });
    set("seekbackward", (d) => seek((audioRef.current?.currentTime ?? 0) - (d.seekOffset ?? 5)));
    set("seekforward", (d) => seek((audioRef.current?.currentTime ?? 0) + (d.seekOffset ?? 5)));
    return () => {
      for (const a of [
        "play",
        "pause",
        "previoustrack",
        "nexttrack",
        "seekto",
        "seekbackward",
        "seekforward",
      ] as const)
        set(a, null);
    };
  }, [seek, start, step]);

  const current = getDua(currentId);

  useEffect(() => {
    if (!("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: current.title[uiLang === "no" ? "en" : uiLang],
      artist: current.audio.reciter,
      album: "NurulQuran Dua",
      artwork: [
        { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    });
  }, [current, uiLang]);

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";
  }, [isPlaying]);

  const wholeSecond = Math.floor(time);
  useEffect(() => {
    if (!("mediaSession" in navigator) || !navigator.mediaSession.setPositionState) return;
    const audio = audioRef.current;
    if (!audio || !duration) return;
    try {
      navigator.mediaSession.setPositionState({
        duration,
        playbackRate: audio.playbackRate,
        position: Math.min(audio.currentTime, duration),
      });
    } catch {
      // Position is a nicety; ignore browsers that reject it.
    }
  }, [duration, wholeSecond, speed]);

  const value = useMemo<AudioPlayer>(
    () => ({
      current,
      isPlaying,
      isLoading: isLoading && isPlaying,
      hasError,
      repeat,
      speed,
      continuous,
      play,
      playAll,
      pause,
      toggle,
      select,
      seek,
      next,
      prev,
      toggleRepeat,
      cycleSpeed,
    }),
    [
      current,
      isPlaying,
      isLoading,
      hasError,
      repeat,
      speed,
      continuous,
      play,
      playAll,
      pause,
      toggle,
      select,
      seek,
      next,
      prev,
      toggleRepeat,
      cycleSpeed,
    ],
  );

  const timeValue = useMemo<AudioTime>(() => ({ time, duration }), [time, duration]);

  return (
    <AudioPlayerContext.Provider value={value}>
      <AudioTimeContext.Provider value={timeValue}>
        {children}
        <audio ref={audioRef} preload="metadata" className="hidden" />
      </AudioTimeContext.Provider>
    </AudioPlayerContext.Provider>
  );
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
