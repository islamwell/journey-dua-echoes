import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { BookOpen, Headphones } from "lucide-react";
import { useState, type ReactNode } from "react";

import { useAudioPlayer } from "@/audio/player";
import { CategoryTabs } from "@/components/CategoryTabs";
import { NatureScene } from "@/components/NatureScene";
import { PalmReward } from "@/components/PalmReward";
import { PalmScene } from "@/components/PalmScene";
import { PlayerBar } from "@/components/PlayerBar";
import { SettingsSheet } from "@/components/SettingsSheet";
import { DUAS, duasIn, getDua, isCategory, type Category } from "@/data/duas";
import { useStrings } from "@/i18n/strings";
import { usePalmActions } from "@/palm/progress";
import { useSettings } from "@/settings/settings";

const tabClass =
  "press relative z-10 flex min-h-14 flex-1 flex-col items-center justify-center gap-1 short:min-h-11 short:flex-row short:gap-2 text-xs font-medium text-muted-foreground data-[status=active]:text-primary ur:font-urdu ur:text-sm ur:leading-normal";

export function AppShell({ children }: { children: ReactNode }) {
  const { settings, ready: settingsReady } = useSettings();
  const { ready: palmReady } = usePalmActions();
  const { t, dir } = useStrings();
  const [playerMinimized, setPlayerMinimized] = useState(false);
  const navigate = useNavigate();
  const { current } = useAudioPlayer();
  const { pathname, search } = useRouterState({
    select: (s) => ({
      pathname: s.location.pathname,
      search: s.location.search as Record<string, unknown>,
    }),
  });
  const onListen = pathname.startsWith("/listen");
  const catParam = search["cat"];
  const duaParam = search["dua"];
  const activeCategory: Category = onListen
    ? isCategory(catParam)
      ? catParam
      : current.category
    : getDua(
        typeof duaParam === "string" && DUAS.some((d) => d.id === duaParam) ? duaParam : current.id,
      ).category;

  const handleCategoryChange = (next: Category) => {
    if (next === activeCategory) return;
    if (onListen) {
      void navigate({ to: "/listen", search: { cat: next }, replace: true });
      return;
    }
    const first = duasIn(next)[0];
    if (first)
      void navigate({ to: "/", search: { dua: first.id }, replace: true, resetScroll: false });
  };

  return (
    <div
      dir={dir}
      className="relative mx-auto flex h-dvh w-full max-w-xl flex-col overflow-hidden bg-background"
    >
      <div aria-hidden className="bg-wash pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-lattice pointer-events-none absolute inset-0" />
      {settings.view === "nature" && <NatureScene />}
      {settings.view === "palm" && settingsReady && palmReady && <PalmScene />}
      <PalmReward />

      <header className="pt-safe relative z-10 shrink-0">
        <div className="flex h-14 items-center justify-between gap-1.5 px-3 short:h-12">
          <img
            src="/icons/nq-logo.png"
            alt="NurulQuran"
            className="h-8 w-auto shrink-0 rounded-md object-contain short:h-7"
          />
          <CategoryTabs value={activeCategory} onChange={handleCategoryChange} />
          <SettingsSheet />
        </div>
      </header>

      <main className="relative z-10 min-h-0 flex-1">{children}</main>

      <div
        data-player-minimized={playerMinimized}
        className="pb-safe relative z-10 shrink-0 border-t border-border bg-surface backdrop-blur-xl nature:rounded-t-3xl palm:rounded-t-3xl"
      >
        <PlayerBar minimized={playerMinimized} onMinimizedChange={setPlayerMinimized} />
        {!playerMinimized && (
          <nav aria-label="Main" className="relative flex border-t border-border/60">
            <span
              aria-hidden
              className="absolute top-0 h-0.5 w-1/2 px-10 transition-[inset-inline-start] duration-300 ease-out"
              style={{ insetInlineStart: onListen ? "50%" : "0%" }}
            >
              <span className="bg-gradient-progress shadow-glow block h-full rounded-full" />
            </span>
            <Link to="/" activeOptions={{ exact: true, includeSearch: false }} className={tabClass}>
              <BookOpen className="size-5" />
              {t.read}
            </Link>
            <Link to="/listen" className={tabClass}>
              <Headphones className="size-5" />
              {t.listen}
            </Link>
          </nav>
        )}
      </div>
    </div>
  );
}
