import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ListMusic, Pause, Play } from "lucide-react";
import type { CSSProperties } from "react";

import { useAudioPlayer } from "@/audio/player";
import { WhatsAppShare } from "@/components/WhatsAppShare";
import { DUAS, duasIn, isCategory, type Category } from "@/data/duas";
import { useOfflineStatus } from "@/hooks/use-offline-status";
import { useStrings } from "@/i18n/strings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/listen")({
  validateSearch: (search: Record<string, unknown>): { cat?: Category } => {
    const cat = search["cat"];
    return isCategory(cat) ? { cat } : {};
  },
  head: () => ({
    meta: [
      { title: "Listen — NurulQuran Dua" },
      {
        name: "description",
        content:
          "Listen to the travel, morning, evening and Umrah duas one by one or all in a row, with lock-screen controls and offline playback.",
      },
      { property: "og:title", content: "Listen — NurulQuran Dua" },
      {
        property: "og:description",
        content: "Recitations of the duas for travel and for every morning and evening.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ListenPage,
});

const RECITERS = [...new Set(DUAS.map((d) => d.audio.reciter))];

function ListenPage() {
  const player = useAudioPlayer();
  const { t, lang } = useStrings();
  const search = Route.useSearch();
  const offline = useOfflineStatus();
  const category = search.cat ?? player.current.category;
  const list = duasIn(category);
  const files = new Set(list.map((d) => d.audio.src)).size;

  return (
    <div className="scroll-calm text-scene h-full pb-8">
      <div className="px-5 pt-2">
        <div className="animate-rise grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground ur:font-urdu ur:text-3xl ur:leading-[2] ur:tracking-normal">
              {t.listen}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground ur:font-urdu ur:text-base ur:leading-loose">
              {t.recitations(files)}
              {offline && (
                <span data-testid="offline-status">
                  {" · "}
                  {offline.saved >= offline.total
                    ? t.offlineReady
                    : t.offlineSaving(offline.saved, offline.total)}
                </span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => player.playAll(category)}
            className="press bg-gradient-primary inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold text-primary-foreground shadow-soft [text-shadow:none] ur:font-urdu ur:text-base nature:shadow-glow palm:shadow-glow"
          >
            <ListMusic className="size-4" />
            {t.playAll}
          </button>
        </div>

        <ul key={category} className="mt-6 space-y-3 nature:space-y-4">
          {list.map((dua, i) => {
            const isCurrent = player.current.id === dua.id;
            const playing = isCurrent && player.isPlaying;
            const flip = i % 2 === 1;
            return (
              <li
                key={dua.id}
                style={{ "--i": i + 1 } as CSSProperties}
                className={cn(
                  "animate-rise grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border bg-card p-3 transition-[border-color,box-shadow,scale] duration-300",
                  isCurrent ? "border-primary/50 shadow-soft" : "border-border",
                  // Nature view: each dua sits on a leaf, alternating sides along the path.
                  "nature:leaf nature:w-[94%] nature:border-0 nature:px-6 nature:py-4 nature:text-leaf-foreground nature:[text-shadow:none]",
                  "palm:bg-scrim palm:backdrop-blur-md",
                  flip && "nature:leaf-flip nature:ms-auto",
                  isCurrent && "nature:scale-[1.03] nature:shadow-glow palm:shadow-glow",
                )}
              >
                <button
                  type="button"
                  onClick={() => player.toggle(dua.id)}
                  aria-label={playing ? t.pauseDua(dua.title[lang]) : t.playDua(dua.title[lang])}
                  className={cn(
                    "press grid size-14 shrink-0 place-items-center rounded-full nature:size-12",
                    isCurrent
                      ? "bg-gradient-primary text-primary-foreground"
                      : "bg-accent text-primary nature:bg-leaf-foreground/20 nature:text-leaf-foreground palm:bg-foreground/12 palm:text-foreground",
                    playing && "animate-halo",
                  )}
                >
                  {playing ? (
                    <Pause key="pause" className="animate-pop size-5 fill-current" />
                  ) : (
                    <Play key="play" className="animate-pop size-5 translate-x-0.5 fill-current" />
                  )}
                </button>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p
                      lang={lang}
                      className="line-clamp-2 min-w-0 leading-snug font-semibold text-foreground ur:font-urdu ur:text-lg ur:leading-loose nature:text-leaf-foreground"
                    >
                      {dua.title[lang]}
                    </p>
                    {playing && (
                      <span aria-hidden className="flex h-3.5 shrink-0 items-end gap-0.5">
                        {[0, 1, 2].map((bar) => (
                          <span
                            key={bar}
                            className="animate-eq h-full w-0.5 rounded-full bg-primary"
                            style={{ animationDelay: `${bar * 0.18}s` }}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                  {lang !== "ur" && (
                    <p
                      lang="ur"
                      dir="rtl"
                      className="font-urdu truncate text-left text-base leading-loose text-primary nature:text-leaf-foreground/85"
                    >
                      {dua.title.ur}
                    </p>
                  )}
                  <p
                    lang={lang}
                    className="truncate text-xs text-muted-foreground ur:font-urdu ur:text-sm ur:leading-loose nature:text-leaf-foreground/75"
                  >
                    {dua.source[lang]}
                  </p>
                </div>

                <div className="flex shrink-0 items-center">
                  <WhatsAppShare
                    dua={dua}
                    variant="quiet"
                    className="nature:text-leaf-foreground"
                  />
                  <Link
                    to="/"
                    search={{ dua: dua.id }}
                    aria-label={t.readDua(dua.title[lang])}
                    className="press grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent nature:text-leaf-foreground/85"
                  >
                    <BookOpen className="size-5" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground ur:font-urdu ur:text-sm ur:leading-loose">
          {t.recitationBy("")}
          <span dir="ltr" className="font-sans text-xs">
            {RECITERS.join(t.and)}
          </span>
        </p>
        <p className="mt-2 text-center text-xs leading-relaxed text-muted-foreground ur:font-urdu ur:text-sm ur:leading-loose">
          {t.recitationsFrom}{" "}
          <span dir="ltr" className="font-sans text-xs">
            <a
              href="https://quran.com/en/reciters/7"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              Mishary Rashid Alafasy
            </a>
            {" · "}
            <a
              href="https://hisnmuslim.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              Hamad Al-Durayhim — hisnmuslim.com
            </a>
            {" · "}
            <a
              href="https://opendua.org"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              Muhammad Jumah for OpenDua, CC BY 4.0
            </a>
          </span>
        </p>
        <p className="mt-2 text-center text-xs leading-relaxed text-muted-foreground ur:font-urdu ur:text-sm ur:leading-loose">
          {t.textsFrom}{" "}
          <span dir="ltr" className="font-sans text-xs">
            <a
              href="https://opendua.org"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              OpenDua
            </a>
            {" · "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              CC BY 4.0
            </a>
          </span>
        </p>
      </div>
    </div>
  );
}
