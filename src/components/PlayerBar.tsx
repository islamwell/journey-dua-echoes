import { Loader2, Pause, Play, Repeat1, SkipBack, SkipForward } from "lucide-react";

import { arabicOpening, formatTime, useAudioPlayer, useAudioTime } from "@/audio/player";
import { Slider } from "@/components/ui/slider";
import { sectionOf } from "@/data/duas";
import { useStrings } from "@/i18n/strings";
import { cn } from "@/lib/utils";

const smallButton =
  "press grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent disabled:opacity-35";

export function PlayerBar() {
  const p = useAudioPlayer();
  const { time, duration } = useAudioTime();
  const { t, lang } = useStrings();
  const { list, index } = sectionOf(p.current.id);
  const max = duration || 1;

  return (
    <section aria-label={t.player} className="px-4 pt-3 pb-2 short:pt-2 short:pb-1">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
        <div className="min-w-0">
          <p
            key={p.current.id}
            lang={lang}
            className="animate-rise truncate text-sm font-semibold text-foreground ur:font-urdu ur:text-base ur:leading-loose"
            data-testid="player-title"
          >
            {p.current.title[lang]}
          </p>
          <p className="truncate text-xs text-muted-foreground ur:font-urdu ur:text-sm ur:leading-loose">
            {p.hasError ? (
              t.playError
            ) : (
              <span
                lang="ar"
                dir="rtl"
                data-testid="player-opening"
                className="font-arabic text-lg leading-normal"
              >
                {arabicOpening(p.current.arabic)}
              </span>
            )}
          </p>
        </div>
        <p dir="ltr" className="shrink-0 text-xs tabular-nums text-muted-foreground">
          <span data-testid="player-time">{formatTime(time)}</span> / {formatTime(duration)}
        </p>
      </div>

      {/* Playback controls keep one direction in every language, like a music player. */}
      <div dir="ltr">
        <Slider
          aria-label={t.position}
          dir="ltr"
          className="mt-3 h-5 short:mt-1"
          min={0}
          max={max}
          step={0.1}
          value={[Math.min(time, max)]}
          onValueChange={(v) => p.seek(v[0] ?? 0)}
          disabled={!duration}
        />

        <div className="mt-1 flex items-center justify-between">
          <button
            type="button"
            onClick={p.toggleRepeat}
            aria-label={t.repeat}
            aria-pressed={p.repeat}
            className={cn(smallButton, p.repeat && "animate-pop bg-accent text-primary")}
          >
            <Repeat1 className="size-5" />
          </button>

          <div className="flex items-center gap-3">
            <button type="button" onClick={p.prev} aria-label={t.prevDua} className={smallButton}>
              <SkipBack className="size-5 fill-current" />
            </button>
            <button
              type="button"
              onClick={() => p.toggle()}
              aria-label={p.isPlaying ? t.pause : t.play}
              className={cn(
                "press bg-gradient-primary grid size-14 place-items-center rounded-full text-primary-foreground shadow-soft short:size-11",
                p.isPlaying && "animate-halo",
              )}
            >
              {p.isLoading ? (
                <Loader2 className="size-6 animate-spin" />
              ) : p.isPlaying ? (
                <Pause key="pause" className="animate-pop size-6 fill-current" />
              ) : (
                <Play key="play" className="animate-pop size-6 translate-x-0.5 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={p.next}
              aria-label={t.nextDua}
              disabled={index >= list.length - 1}
              className={smallButton}
            >
              <SkipForward className="size-5 fill-current" />
            </button>
          </div>

          <button
            type="button"
            onClick={p.cycleSpeed}
            aria-label={t.speed(p.speed)}
            className={cn(
              smallButton,
              "text-xs font-semibold tabular-nums",
              p.speed !== 1 && "animate-pop bg-accent text-primary",
            )}
          >
            {p.speed}×
          </button>
        </div>
      </div>
    </section>
  );
}
