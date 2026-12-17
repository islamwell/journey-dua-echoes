import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import {
  changeLanguage,
  translationChoice,
  DEFAULTS,
  deviceDefaults,
  parseSettings,
  STORAGE_KEY,
} from "@/settings/core";
import { SettingsProvider, useSettings } from "@/settings/settings";
import { SETTINGS_BOOT_SCRIPT } from "@/settings/boot";

afterEach(() => {
  cleanup();
  localStorage.clear();
});
it.each(["en", "fr", "ur", "no"] as const)(
  "selecting %s shows just its matching translation",
  (lang) => {
    expect(changeLanguage(lang)).toEqual({ uiLang: lang, translations: [lang] });
  },
);
it("hides translation and restores only the selected language", () => {
  expect(translationChoice("no", false)).toEqual([]);
  expect(translationChoice("no", true)).toEqual(["no"]);
});
it("defaults to Tree but keeps a saved Light or Dark view", () => {
  expect(DEFAULTS.view).toBe("palm");
  expect(deviceDefaults(["nb-NO"])).toMatchObject({
    view: "palm",
    uiLang: "no",
    translations: ["no"],
  });
  expect(parseSettings({ view: "normal", theme: "dark" })).toMatchObject({
    view: "normal",
    theme: "dark",
  });
});
it("converts old multiple translations to one matching the selected language", () => {
  expect(parseSettings({ uiLang: "fr", translations: ["en", "ur"] }).translations).toEqual(["fr"]);
});
it("keeps the pre-paint Tree default and Norwegian language in sync", () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ uiLang: "no" }));
  window.eval(SETTINGS_BOOT_SCRIPT);
  expect(document.documentElement.dataset["view"]).toBe("palm");
  expect(document.documentElement.lang).toBe("no");
});
function Consumer() {
  const { settings, update } = useSettings();
  return (
    <>
      <button onClick={() => update({ uiLang: "no" })}>Norsk</button>
      <output>{JSON.stringify(settings)}</output>
    </>
  );
}
it("updates the provider and saved translation together even when previously hidden", () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...DEFAULTS, translations: [] }));
  render(
    <SettingsProvider>
      <Consumer />
    </SettingsProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Norsk" }));
  expect(JSON.parse(screen.getByRole("status").textContent ?? "{}")).toMatchObject({
    uiLang: "no",
    translations: ["no"],
  });
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}")).toMatchObject({
    uiLang: "no",
    translations: ["no"],
  });
});
