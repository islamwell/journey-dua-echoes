import { Sparkles, X } from "lucide-react";
import { useEffect } from "react";

import { useStrings } from "@/i18n/strings";
import { usePalmReward } from "@/palm/progress";
import { getPalmScene } from "@/palm/scenes";

/** A calm, dismissible reward shown once when a new scene is earned. */
export function PalmReward() {
  const { reward, dismissReward } = usePalmReward();
  const { t, lang, dir } = useStrings();

  useEffect(() => {
    if (!reward) return;
    const timer = window.setTimeout(dismissReward, 8000);
    return () => window.clearTimeout(timer);
  }, [dismissReward, reward]);

  if (!reward) return null;
  const scene = getPalmScene(reward);

  return (
    <div
      role="status"
      dir={dir}
      className="animate-reward absolute inset-x-4 top-16 z-50 mx-auto flex max-w-sm items-center gap-3 rounded-2xl border border-border bg-popover/95 p-3 text-popover-foreground shadow-glow backdrop-blur-xl"
    >
      <img
        src={scene.thumb}
        alt=""
        width={240}
        height={426}
        className="h-16 w-11 shrink-0 rounded-lg object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-primary uppercase ur:font-urdu ur:text-sm ur:tracking-normal">
          <Sparkles className="size-3.5" />
          {t.backgroundUnlocked}
        </p>
        <p
          lang={lang}
          className="mt-1 truncate font-semibold ur:font-urdu ur:text-lg ur:leading-loose"
        >
          {scene.name[lang]}
        </p>
      </div>
      <button
        type="button"
        onClick={dismissReward}
        aria-label={t.close}
        className="press grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
