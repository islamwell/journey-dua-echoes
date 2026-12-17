import { Image as ImageIcon, TreePalm } from "lucide-react";

import { useStrings } from "@/i18n/strings";
import { cn } from "@/lib/utils";
import { nextUnlock } from "@/palm/core";
import { usePalmProgress } from "@/palm/progress";
import { PALM_SCENES } from "@/palm/scenes";
import { useSettings } from "@/settings/settings";

/** Streak summary, daily choice and the seven-scene collection inside Settings. */
export function PalmCollection() {
  const { progress, selectScene } = usePalmProgress();
  const { settings, update } = useSettings();
  const { t, lang } = useStrings();
  const next = nextUnlock(progress);

  return (
    <div data-testid="palm-collection">
      <div className="flex items-center gap-3 rounded-2xl bg-gradient-sand p-3">
        <span className="bg-gradient-primary grid size-11 shrink-0 place-items-center rounded-full text-primary-foreground shadow-soft">
          <TreePalm className="size-5" />
        </span>
        <div className="min-w-0">
          <p
            data-testid="streak"
            className="font-semibold text-foreground ur:font-urdu ur:text-lg ur:leading-loose"
          >
            {t.dayStreak(progress.streak)}
          </p>
          <p className="text-xs text-muted-foreground ur:font-urdu ur:text-sm ur:leading-loose">
            {next ? t.nextBackground(next.unlockAt) : t.allBackgrounds}
          </p>
        </div>
      </div>

      <ul className="mt-4 grid grid-cols-3 gap-x-2 gap-y-4">
        {PALM_SCENES.map((scene) => {
          const today = progress.currentScene === scene.id;
          return (
            <li key={scene.id} data-scene={scene.id} data-unlocked="true" className="min-w-0">
              <button
                type="button"
                aria-pressed={today}
                onClick={() => {
                  selectScene(scene.id);
                  if (settings.view !== "palm") update({ view: "palm" });
                }}
                className="press block w-full text-start"
              >
                <div
                  className={cn(
                    "relative aspect-[9/16] overflow-hidden rounded-xl border bg-muted shadow-soft",
                    today ? "border-primary ring-2 ring-primary/45" : "border-border",
                  )}
                >
                  <img
                    src={scene.thumb}
                    alt={scene.name[lang]}
                    width={240}
                    height={426}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  {today && (
                    <span className="bg-gradient-primary absolute inset-x-1 bottom-1 rounded-full px-1 py-0.5 text-center text-[10px] font-semibold text-primary-foreground ur:font-urdu ur:text-xs">
                      {t.today}
                    </span>
                  )}
                </div>
                <p
                  lang={lang}
                  className="mt-1.5 truncate text-center text-[11px] font-medium text-foreground ur:font-urdu ur:text-sm ur:leading-loose"
                >
                  {scene.name[lang]}
                </p>
                <p className="flex items-center justify-center gap-1 text-center text-[9px] text-muted-foreground ur:font-urdu ur:text-[11px]">
                  <ImageIcon className="size-2.5 shrink-0" />
                  {scene.kind === "painting" ? t.painting : t.photo}
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 space-y-1 border-t border-border pt-3 text-[10px] leading-relaxed text-muted-foreground">
        {PALM_SCENES.filter((scene) => scene.credit).map((scene) => (
          <p key={scene.id} dir="ltr" className="font-sans">
            {scene.name.en}:{" "}
            <a
              href={scene.credit?.url}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              {scene.credit?.name}
            </a>
            {" / Pexels"}
          </p>
        ))}
      </div>
    </div>
  );
}
