import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DuaSlide } from "@/components/DuaSlide";
import { getDua } from "@/data/duas";
import { SettingsProvider } from "@/settings/settings";
import { DEFAULTS, STORAGE_KEY } from "@/settings/core";

const toggleMock = vi.fn();

vi.mock("@/audio/player", () => ({
  useAudioPlayer: () => ({ isPlaying: false, current: getDua("leaving-home"), toggle: toggleMock }),
}));
afterEach(() => {
  cleanup();
  localStorage.clear();
  toggleMock.mockReset();
});

it("closing a translation hides it on every dua and saves the choice", () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ ...DEFAULTS, uiLang: "no", translations: ["no"] }),
  );
  render(
    <SettingsProvider>
      <DuaSlide dua={getDua("leaving-home")} number={1} total={2} active />
      <DuaSlide dua={getDua("boarding")} number={2} total={2} active={false} />
    </SettingsProvider>,
  );
  fireEvent.click(
    within(screen.getByRole("article", { name: "Leaving home" })).getByRole("button", {
      name: "Lukk Norsk-oversettelsen",
    }),
  );
  expect(screen.queryAllByTestId("translation-no")).toHaveLength(0);
  expect(screen.queryAllByTestId("translation-en")).toHaveLength(0);
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}").translations).toEqual([]);
});

it("allows closing the last translation for Arabic-only reading", () => {
  render(
    <SettingsProvider>
      <DuaSlide dua={getDua("leaving-home")} number={1} total={1} active />
    </SettingsProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Close English translation" }));
  expect(screen.queryByTestId("translation-en")).not.toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}").translations).toEqual([]);
});

it("plays the dua when tapping the Arabic text", () => {
  render(
    <SettingsProvider>
      <DuaSlide dua={getDua("leaving-home")} number={1} total={1} active />
    </SettingsProvider>,
  );
  fireEvent.click(screen.getByTestId("arabic-dua-button"));
  expect(toggleMock).toHaveBeenCalledWith("leaving-home");
});
