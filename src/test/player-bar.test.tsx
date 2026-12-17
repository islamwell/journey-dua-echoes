import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { PlayerBar } from "@/components/PlayerBar";
import { getDua } from "@/data/duas";
import { STRINGS } from "@/i18n/strings";
import { LANGS } from "@/settings/core";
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

const toggleMock = vi.fn();

vi.mock("@/audio/player", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/audio/player")>();
  return {
    ...actual,
    useAudioPlayer: () => ({
      current: getDua("leaving-home"),
      isPlaying: false,
      isLoading: false,
      hasError: false,
      repeat: false,
      speed: 1,
      continuous: true,
      play: vi.fn(),
      playAll: vi.fn(),
      pause: vi.fn(),
      toggle: toggleMock,
      select: vi.fn(),
      seek: vi.fn(),
      next: vi.fn(),
      prev: vi.fn(),
      toggleRepeat: vi.fn(),
      cycleSpeed: vi.fn(),
    }),
    useAudioTime: () => ({ time: 12, duration: 45 }),
  };
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  toggleMock.mockReset();
});

describe("PlayerBar", () => {
  it("renders expanded by default and toggles between minimized and expanded states", () => {
    render(
      <SettingsProvider>
        <PlayerBar />
      </SettingsProvider>,
    );

    const section = screen.getByRole("region", { name: "Audio player" });
    expect(section).toHaveAttribute("data-minimized", "false");

    const minimizeButton = screen.getByRole("button", { name: "Minimize audio player" });
    expect(minimizeButton).toHaveAttribute("aria-expanded", "true");
    expect(minimizeButton).not.toHaveClass("press");

    const heading = screen.getByTestId("player-heading");
    const title = screen.getByTestId("player-title");
    const opening = screen.getByTestId("player-opening");
    expect(heading).toHaveClass("flex");
    expect(heading).toContainElement(title);
    expect(heading).toContainElement(opening);
    expect(screen.getByTestId("player-time")).toHaveTextContent("0:12");
    expect(screen.getByRole("slider", { name: "Position" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Repeat this dua" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous dua" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next dua" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Playback speed 1×" })).toBeInTheDocument();

    // Minimize the player
    fireEvent.click(minimizeButton);

    const minimizedSection = screen.getByRole("region", { name: "Audio player" });
    expect(minimizedSection).toHaveAttribute("data-minimized", "true");

    expect(screen.queryByRole("slider", { name: "Position" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Repeat this dua" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Previous dua" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Next dua" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Playback speed 1×" })).not.toBeInTheDocument();
    expect(screen.queryByTestId("player-opening")).not.toBeInTheDocument();

    expect(screen.getByTestId("player-title")).toBeInTheDocument();
    expect(screen.getByTestId("player-time")).toHaveTextContent("0:12");

    const playButton = screen.getByRole("button", { name: "Play" });
    fireEvent.click(playButton);
    expect(toggleMock).toHaveBeenCalledTimes(1);

    const expandButton = screen.getByRole("button", { name: "Expand audio player" });
    expect(expandButton).toHaveAttribute("aria-expanded", "false");
    expect(expandButton).not.toHaveClass("press");

    // Expand back to full player
    fireEvent.click(expandButton);

    expect(screen.getByRole("region", { name: "Audio player" })).toHaveAttribute(
      "data-minimized",
      "false",
    );
    expect(screen.getByRole("slider", { name: "Position" })).toBeInTheDocument();
    expect(screen.getByTestId("player-opening")).toBeInTheDocument();
  });

  it("supports controlled minimized state via props", () => {
    const onMinimizedChange = vi.fn();
    const { rerender } = render(
      <SettingsProvider>
        <PlayerBar minimized={false} onMinimizedChange={onMinimizedChange} />
      </SettingsProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Minimize audio player" }));
    expect(onMinimizedChange).toHaveBeenCalledWith(true);

    rerender(
      <SettingsProvider>
        <PlayerBar minimized={true} onMinimizedChange={onMinimizedChange} />
      </SettingsProvider>,
    );

    expect(screen.getByRole("region", { name: "Audio player" })).toHaveAttribute(
      "data-minimized",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Expand audio player" }));
    expect(onMinimizedChange).toHaveBeenCalledWith(false);
  });

  it("defines minimizePlayer and expandPlayer strings for all languages", () => {
    for (const lang of LANGS) {
      expect(STRINGS[lang].minimizePlayer.trim().length).toBeGreaterThan(0);
      expect(STRINGS[lang].expandPlayer.trim().length).toBeGreaterThan(0);
    }
  });
});
