import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Headphones } from "lucide-react";
import { useState, type ReactNode } from "react";

import { NatureScene } from "@/components/NatureScene";
import { PalmReward } from "@/components/PalmReward";
import { PalmScene } from "@/components/PalmScene";
import { PlayerBar } from "@/components/PlayerBar";
import { SettingsSheet } from "@/components/SettingsSheet";
import { useStrings } from "@/i18n/strings";
import { cn } from "@/lib/utils";
import { usePalmActions } from "@/palm/progress";
import { useSettings } from "@/settings/settings";

const tabClass =
  "press relative z-10 flex min-h-14 flex-1 flex-col items-center justify-center gap-1 short:min-h-11 short:flex-row short:gap-2 text-xs font-medium text-muted-foreground data-[status=active]:text-primary ur:font-urdu ur:text-sm ur:leading-normal";

export function AppShell({ children }: { children: ReactNode }) {
  const { settings, ready: settingsReady } = useSettings();
  const { ready: palmReady } = usePalmActions();
  const { t, dir } = useStrings();
  const [playerMinimized, setPlayerMinimized] = useState(false);
  const onListen = useRouterState({ select: (s) => s.location.pathname.startsWith("/listen") });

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
        <div className="flex h-14 items-center justify-between px-5 short:h-12">
          <div className="flex items-baseline gap-3">
            <span className="text-scene text-lg font-semibold tracking-tight text-primary nature:text-foreground">
              NurulQuran Dua
            </span>
            <span lang="ur" className="font-urdu text-base leading-none text-muted-foreground">
              نور القرآن دعا
            </span>
          </div>
          <SettingsSheet />
        </div>
      </header>

      <main className="relative z-10 min-h-0 flex-1">{children}</main>

      <div
        data-player-minimized={playerMinimized}
        className="relative z-10 shrink-0 border-t border-border bg-surface backdrop-blur-xl nature:rounded-t-3xl palm:rounded-t-3xl"
      >
        <PlayerBar minimized={playerMinimized} onMinimizedChange={setPlayerMinimized} />
        <nav aria-label="Main" className="relative flex border-t border-border/60">
          <span
            aria-hidden
            className="absolute top-0 h-0.5 w-1/2 px-10 transition-[inset-inline-start] duration-300 ease-out"
            style={{ insetInlineStart: onListen ? "50%" : "0%" }}
          >
            <span className="bg-gradient-progress shadow-glow block h-full rounded-full" />
          </span>
          <Link
            to="/"
            activeOptions={{ exact: true, includeSearch: false }}
            className={cn(tabClass, playerMinimized && "min-h-9 flex-row gap-1.5 short:min-h-9")}
          >
            <BookOpen className={playerMinimized ? "size-4" : "size-5"} />
            {t.read}
          </Link>
          <Link
            to="/listen"
            className={cn(tabClass, playerMinimized && "min-h-9 flex-row gap-1.5 short:min-h-9")}
          >
            <Headphones className={playerMinimized ? "size-4" : "size-5"} />
            {t.listen}
          </Link>
        </nav>
        <footer className="pb-safe px-4 pb-1 text-center text-[10px] leading-tight text-muted-foreground/70">
          v1.0.5 (updated 2026-12-17 21:44)
        </footer>
      </div>
    </div>
  );
}
