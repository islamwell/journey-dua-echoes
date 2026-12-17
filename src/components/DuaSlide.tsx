import { Pause, Play, X } from "lucide-react";
import type { CSSProperties } from "react";

import { useAudioPlayer } from "@/audio/player";
import { WhatsAppShare } from "@/components/WhatsAppShare";
import type { Dua, TranslationLang } from "@/data/duas";
import { LANG_NAMES, useStrings } from "@/i18n/strings";
import { cn } from "@/lib/utils";
import { visibleTranslations } from "@/settings/core";
import { useSettings } from "@/settings/settings";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

function Translation({
  lang,
  text,
  order,
}: {
  lang: TranslationLang;
  text: string;
  order: number;
}) {
  const urdu = lang === "ur";
  const { settings, update } = useSettings();
  const { t } = useStrings();
  return (
    <section
      lang={lang}
      dir={urdu ? "rtl" : "ltr"}
      data-testid={`translation-${lang}`}
      style={step(order)}
      className="rise rounded-2xl border border-border bg-card/70 p-5 nature:border-transparent nature:bg-scrim nature:backdrop-blur-sm palm:bg-scrim palm:backdrop-blur-md"
    >
      <div className="flex justify-end">
        <button
          type="button"
          aria-label={t.closeTranslation(LANG_NAMES[lang])}
          onClick={() => update({ translations: settings.translations.filter((l) => l !== lang) })}
          className="press group grid size-11 place-items-center rounded-full text-primary transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X className="animate-pop size-4 transition-transform duration-300 motion-safe:group-hover:rotate-90 motion-safe:group-active:scale-75" />
        </button>
      </div>
      <p className={cn("text-foreground", urdu ? "text-urdu mt-1" : "text-translation mt-2")}>
        {text}
      </p>
    </section>
  );
}

export function DuaSlide({
  dua,
  number,
  total,
  active,
}: {
  dua: Dua;
  number: number;
  total: number;
  active: boolean;
}) {
  const player = useAudioPlayer();
  const { settings } = useSettings();
  const { t, lang, dir } = useStrings();
  const playingThis = player.isPlaying && player.current.id === dua.id;
  const shown = visibleTranslations(settings);
  const showUrduTitle = lang !== "ur" && shown.includes("ur");

  return (
    <article
      aria-label={dua.title[lang]}
      dir={dir}
      data-active={active}
      className="scroll-calm text-scene h-full min-w-0 shrink-0 grow-0 basis-full px-5 pt-2 pb-10"
    >
      <header className="rise text-center" style={step(0)}>
        <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase short:hidden ur:font-urdu ur:text-lg ur:leading-loose ur:tracking-normal">
          {t.duaOf(number, total)}
        </p>
        <h1
          lang={lang}
          className="mt-2 text-2xl font-semibold tracking-tight text-foreground short:mt-0 short:text-xl ur:font-urdu ur:text-3xl ur:leading-[2] ur:tracking-normal short:ur:text-2xl"
        >
          {dua.title[lang]}
        </h1>
        {showUrduTitle && (
          <p lang="ur" className="font-urdu mt-1 text-lg leading-loose text-primary">
            {dua.title.ur}
          </p>
        )}
        <p
          lang={lang}
          className="mt-1 text-sm text-muted-foreground ur:font-urdu ur:text-base ur:leading-loose"
        >
          {dua.occasion[lang]}
        </p>
      </header>

      <div
        style={step(1)}
        className="rise mt-6 short:mt-3 rounded-3xl border border-border bg-card px-5 py-7 shadow-soft nature:mt-3 nature:border-transparent nature:bg-transparent nature:px-0 nature:py-3 nature:shadow-none palm:mt-3 palm:border-transparent palm:bg-transparent palm:px-0 palm:py-3 palm:shadow-none"
      >
        <button
          type="button"
          lang="ar"
          data-testid="arabic-dua-button"
          aria-label={playingThis ? t.pauseDua(dua.title[lang]) : t.playDua(dua.title[lang])}
          onClick={() => player.toggle(dua.id)}
          className="text-arabic block w-full cursor-pointer rounded-2xl text-foreground transition-opacity active:opacity-75 focus-visible:outline-2 focus-visible:outline-ring"
        >
          {dua.arabic.map((line, i) => (
            <span key={`${i}-${line}`} className="block">
              {line}
            </span>
          ))}
        </button>
        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span
              lang={lang}
              className="bg-gradient-sand rounded-full px-3 py-1 text-center text-xs font-medium text-sand-foreground [text-shadow:none] ur:font-urdu ur:text-sm ur:leading-loose"
            >
              {dua.source[lang]}
            </span>
            {dua.times !== undefined && dua.times > 1 && (
              <span
                data-testid="times"
                className="rounded-full border border-primary/40 px-3 py-1 text-xs font-semibold text-primary ur:font-urdu ur:text-sm ur:leading-loose"
              >
                {t.times(dua.times)}
              </span>
            )}
          </div>
          <div dir="ltr" className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => player.toggle(dua.id)}
              aria-label={playingThis ? t.pause : t.listen}
              className={cn(
                "press bg-gradient-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-primary-foreground shadow-soft [text-shadow:none] ur:font-urdu ur:text-base",
                "nature:shadow-glow nature:size-16 nature:px-0 palm:shadow-glow palm:size-16 palm:px-0",
                playingThis && "animate-halo",
              )}
            >
              {playingThis ? (
                <Pause
                  key="pause"
                  className="animate-pop size-4 fill-current nature:size-6 palm:size-6"
                />
              ) : (
                <Play
                  key="play"
                  className="animate-pop size-4 fill-current nature:size-6 palm:size-6 nature:translate-x-0.5 palm:translate-x-0.5"
                />
              )}
              <span className="nature:sr-only palm:sr-only">
                {playingThis ? t.pause : t.listen}
              </span>
            </button>
            <WhatsAppShare dua={dua} />
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {shown.map((l, i) => (
          <Translation key={l} lang={l} text={dua.translations[l]} order={i + 2} />
        ))}
      </div>
    </article>
  );
}
