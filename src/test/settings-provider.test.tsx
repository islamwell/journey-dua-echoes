import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SettingsProvider, useSettings } from "@/settings/settings";
import { useSettings as useSharedSettings } from "@/settings/context";

function Consumer() {
  const settings = useSettings();
  const shared = useSharedSettings();
  return (
    <button onClick={() => settings.update({ uiLang: "fr" })}>{shared.settings.uiLang}</button>
  );
}

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it("shares settings between provider and both consumer imports", () => {
  render(
    <SettingsProvider>
      <Consumer />
    </SettingsProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "en" }));
  expect(screen.getByRole("button", { name: "fr" })).toBeInTheDocument();
});
