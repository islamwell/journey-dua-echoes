import { Check, Download, Leaf, Moon, Settings as SettingsIcon, Sun, TreePalm } from "lucide-react";
import { useState, type ReactNode } from "react";

import { PalmCollection } from "@/components/PalmCollection";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { usePwaInstall } from "@/hooks/use-pwa-install";
import { LANG_NAMES, useStrings } from "@/i18n/strings";
import { cn } from "@/lib/utils";
import {
  LANGS,
  translationChoice,
  SCALE_MAX,
  SCALE_MIN,
  SCALE_STEP,
  type ArabicFont,
} from "@/settings/core";
import { useSettings } from "@/settings/settings";

const label =
  "text-xs font-semibold tracking-[0.14em] text-primary uppercase ur:font-urdu ur:text-base ur:leading-loose ur:tracking-normal";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border py-4 first:border-t-0">
      <h3 className={label}>{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Segmented<T extends string>({
  value,
  options,
  onChange,
  name,
}: {
  value: T;
  options: readonly { value: T; label: string; icon?: ReactNode; script?: "urdu" | "latin" }[];
  onChange: (v: T) => void;
  name: string;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="flex gap-1 rounded-full bg-muted p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          onClick={() => onChange(o.value)}
          className={cn(
            "press flex min-h-11 flex-1 items-center justify-center gap-1 rounded-full px-2 text-sm font-medium text-muted-foreground ur:font-urdu ur:text-base",
            o.script === "urdu" && "font-urdu text-base",
            o.script === "latin" && "ur:font-sans ur:text-sm",
            o.value === value && "bg-gradient-primary text-primary-foreground shadow-soft",
          )}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function SettingsSheet() {
  const { settings, update, reset } = useSettings();
  const { t, dir } = useStrings();
  const { isInstalled, isIos, promptInstall } = usePwaInstall();
  const [showInstallHint, setShowInstallHint] = useState(false);

  const handleInstall = async () => {
    const result = await promptInstall();
    setShowInstallHint(result === "manual");
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={t.settings}
          className="press grid size-11 place-items-center rounded-full text-primary hover:bg-accent"
        >
          <SettingsIcon className="size-5 transition-transform duration-500 hover:rotate-90" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        closeLabel={t.close}
        dir={dir}
        className="scroll-calm mx-auto max-h-[88dvh] max-w-xl rounded-t-3xl border-border bg-popover px-5 pt-5 pb-8 text-popover-foreground"
      >
        <SheetTitle className="text-xl font-semibold ur:font-urdu ur:text-2xl ur:leading-loose">
          {t.settings}
        </SheetTitle>
        <SheetDescription className="sr-only">{t.settings}</SheetDescription>

        <div className="mt-2">
          <Section title={t.appLanguage}>
            <Segmented
              name={t.appLanguage}
              value={settings.uiLang}
              onChange={(uiLang) => update({ uiLang })}
              options={LANGS.map((l) => ({
                value: l,
                label: LANG_NAMES[l],
                script: l === "ur" ? ("urdu" as const) : ("latin" as const),
              }))}
            />
            <div className="mt-3 flex min-h-11 items-center justify-between gap-3">
              <label
                htmlFor="show-translation"
                className="text-sm font-medium ur:font-urdu ur:text-base"
              >
                {t.translationsShown}
              </label>
              <span dir="ltr" className="flex">
                <Switch
                  id="show-translation"
                  checked={settings.translations.length > 0}
                  onCheckedChange={(on) =>
                    update({ translations: translationChoice(settings.uiLang, on) })
                  }
                />
              </span>
            </div>
          </Section>

          <Section title={t.arabicFont}>
            <Segmented<ArabicFont>
              name={t.arabicFont}
              value={settings.arabicFont}
              onChange={(arabicFont) => update({ arabicFont })}
              options={[
                { value: "indopak", label: t.fontIndopak },
                { value: "uthmani", label: t.fontUthmani },
              ]}
            />
          </Section>

          <Section title={t.arabicSize}>
            <div dir="ltr" className="flex items-center gap-3">
              <span lang="ar" className="font-arabic text-lg text-muted-foreground">
                ع
              </span>
              <Slider
                aria-label={t.arabicSize}
                min={SCALE_MIN}
                max={SCALE_MAX}
                step={SCALE_STEP}
                value={[settings.arabicScale]}
                onValueChange={(v) => update({ arabicScale: v[0] ?? 1 })}
              />
              <span lang="ar" className="font-arabic text-3xl text-muted-foreground">
                ع
              </span>
            </div>
            <p
              lang="ar"
              className="text-arabic mt-2 overflow-hidden text-foreground"
              data-testid="arabic-preview"
            >
              اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا
            </p>
          </Section>

          <Section title={t.translationSize}>
            <div dir="ltr" className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">A</span>
              <Slider
                aria-label={t.translationSize}
                min={SCALE_MIN}
                max={SCALE_MAX}
                step={SCALE_STEP}
                value={[settings.translationScale]}
                onValueChange={(v) => update({ translationScale: v[0] ?? 1 })}
              />
              <span className="text-xl text-muted-foreground">A</span>
            </div>
            <p
              className={cn(
                "mt-3 text-foreground",
                settings.uiLang === "ur" ? "text-urdu" : "text-translation",
              )}
            >
              {t.translationSample}
            </p>
          </Section>

          <Section title={t.continuous}>
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="continuous"
                className="text-sm text-muted-foreground ur:font-urdu ur:text-base ur:leading-loose"
              >
                {t.continuousHint}
              </label>
              <span dir="ltr" className="flex">
                <Switch
                  id="continuous"
                  checked={settings.continuous}
                  onCheckedChange={(continuous) => update({ continuous })}
                />
              </span>
            </div>
          </Section>

          <Section title={t.view}>
            <Segmented
              name={t.view}
              value={settings.view === "normal" ? settings.theme : settings.view}
              onChange={(choice) =>
                choice === "light" || choice === "dark"
                  ? update({ view: "normal", theme: choice })
                  : update({ view: choice })
              }
              options={[
                { value: "light", label: t.light, icon: <Sun className="size-4 shrink-0" /> },
                { value: "dark", label: t.dark, icon: <Moon className="size-4 shrink-0" /> },
                { value: "nature", label: t.nature, icon: <Leaf className="size-4 shrink-0" /> },
                { value: "palm", label: t.palm, icon: <TreePalm className="size-4 shrink-0" /> },
              ]}
            />
          </Section>

          {settings.view === "palm" && (
            <Section title={t.palmBackgrounds}>
              <PalmCollection />
            </Section>
          )}

          <Section title={t.installApp}>
            {isInstalled ? (
              <div className="flex min-h-11 items-center gap-2 text-sm font-medium text-primary ur:font-urdu ur:text-base">
                <Check className="size-4 shrink-0" />
                <span>{t.appInstalled}</span>
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => void handleInstall()}
                  className="press bg-gradient-primary inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-primary-foreground shadow-soft ur:font-urdu ur:text-base"
                >
                  <Download className="size-4 shrink-0" />
                  <span>{t.installApp}</span>
                </button>
                {showInstallHint && (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground ur:font-urdu ur:text-sm ur:leading-loose">
                    {isIos ? t.installIosHint : t.installBrowserHint}
                  </p>
                )}
              </div>
            )}
          </Section>

          <div className="border-t border-border pt-4 text-center">
            <button
              type="button"
              onClick={reset}
              className="press min-h-11 rounded-full px-4 text-sm font-medium text-primary underline-offset-4 hover:underline ur:font-urdu ur:text-base"
            >
              {t.reset}
            </button>
            <footer
              dir="ltr"
              className="mt-3 text-center text-[11px] leading-tight text-muted-foreground/70"
            >
              v1.0.8 (updated 2026-12-17 23:51)
            </footer>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
