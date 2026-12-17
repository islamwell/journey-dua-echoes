import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

import { SettingsSheet } from "@/components/SettingsSheet";
import { PalmProgressProvider } from "@/palm/progress";
import { SettingsProvider } from "@/settings/settings";

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  delete document.documentElement.dataset["arabicFont"];
});

function renderSettings() {
  render(
    <SettingsProvider>
      <PalmProgressProvider>
        <SettingsSheet />
      </PalmProgressProvider>
    </SettingsProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Settings" }));
}

describe("SettingsSheet", () => {
  it("orders font, sizes, and continuous play above View, and hides Tree backgrounds unless Tree is selected", () => {
    renderSettings();

    const fontHeading = screen.getByRole("heading", { name: "Arabic font" });
    const arabicSizeHeading = screen.getByRole("heading", { name: "Arabic text size" });
    const translationSizeHeading = screen.getByRole("heading", { name: "Translation text size" });
    const continuousHeading = screen.getByRole("heading", { name: "Continuous play" });
    const viewHeading = screen.getByRole("heading", { name: "View" });

    expect(
      fontHeading.compareDocumentPosition(viewHeading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      arabicSizeHeading.compareDocumentPosition(viewHeading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      translationSizeHeading.compareDocumentPosition(viewHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      continuousHeading.compareDocumentPosition(viewHeading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    // Default view is "palm" (Tree), so Tree backgrounds is visible
    expect(screen.getByRole("heading", { name: "Tree backgrounds" })).toBeInTheDocument();

    // Switching to Light, Dark, or Nature hides Tree backgrounds
    fireEvent.click(screen.getByRole("radio", { name: "Light" }));
    expect(screen.queryByRole("heading", { name: "Tree backgrounds" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: "Nature" }));
    expect(screen.queryByRole("heading", { name: "Tree backgrounds" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: "Tree" }));
    expect(screen.getByRole("heading", { name: "Tree backgrounds" })).toBeInTheDocument();
  });

  it("switches Arabic font to Uthmani and exposes PWA Install app button", () => {
    renderSettings();

    expect(document.documentElement.dataset["arabicFont"]).toBe("indopak");
    fireEvent.click(screen.getByRole("radio", { name: "Uthmani (King Fahd)" }));
    expect(document.documentElement.dataset["arabicFont"]).toBe("uthmani");

    const header = screen.getByTestId("settings-header");
    const title = screen.getByRole("heading", { name: "Settings" });
    const installButton = screen.getByRole("button", { name: "Install app" });

    expect(header).toHaveClass("flex");
    expect(header).toContainElement(title);
    expect(header).toContainElement(installButton);
    expect(installButton).toHaveClass("bg-gradient-install");
    expect(installButton).not.toHaveClass("w-full");
    expect(screen.queryByRole("heading", { name: "Install app" })).not.toBeInTheDocument();
  });
});
