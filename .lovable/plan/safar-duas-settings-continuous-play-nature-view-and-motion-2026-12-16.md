# Safar Duas: settings, continuous play, Nature view and motion

## What you will get

### 1. Settings button

A gear button in the top bar opens a settings sheet that slides up from the bottom. Every choice is remembered on the device and works offline.

- **Translations shown**: switch English, French and Urdu on or off independently (any combination, including Arabic only).
- **App language**: English, French or Urdu for the app's own labels (tabs, buttons, headings, settings). Urdu labels use Jameel Noori Nastaleeq and read right to left. No transliteration anywhere.
- **Arabic text size**: slider with a live preview line of Arabic.
- **Translation text size**: slider with a live preview line.
- **Continuous play**: on/off switch (see 2).
- **View**: Normal or Nature (see 3). Light/dark stays available in Normal view and moves into this sheet next to the view choice.
- **Reset to defaults** link at the bottom.

### 2. Continuous play to the next dua

- When the switch is on, a dua that finishes moves straight on to the next one, and the Read screen slides to follow it. It stops after the last dua.
- When off, each dua stops at its end, as it does now.
- "Repeat this dua" still wins: if repeat is on, the same dua loops.
- "Play all" on the Listen screen keeps working and simply starts from the first dua with continuous play in effect for that run.
- The lock-screen next/previous controls keep working the same way.

### 3. Nature view (inspired by your picture)

A second look you can switch to at any time; the current look stays as "Normal".

```text
+-----------------------------+
|  dusk sky, soft clouds      |
|  Safar Duas          (gear) |
|        Dua 1 of 4           |
|   large cream Arabic text   |
|   directly on the sky       |
|   translations below        |
|          ( > ) glowing      |
|   ~~ sun on the horizon ~~  |
|  dunes, winding path,       |
|  leaf-shaped dua chips      |
|  player + leaf-style tabs   |
+-----------------------------+
```

- Full-screen painted scene: blue-grey dusk sky fading to warm amber, a low sun, layered sand dunes with a winding path and green sprigs in the corners.
- Arabic and translations sit directly on the sky in warm cream, without cards, as in your picture.
- A round glowing amber play button, like a small sun.
- The Listen list becomes leaf-shaped chips, one per dua, sitting along the path.
- The player and bottom tabs become a soft translucent dusk panel with amber highlights.
- Text stays readable: a gentle darkening behind long translations so nothing is lost against the dunes.

### 4. Colour, gradients and micro-animations (both views)

- Normal view gets richer: teal-to-sand gradients on the main buttons, source chip and progress bar, a soft gradient wash behind the pattern, and warmer card shadows.
- Motion, all short and gentle:
  - Dua content fades and rises in when you change dua; translations follow one after another.
  - Play button pulses softly while playing; press feedback on every button.
  - Progress bar glows as it fills; the active tab gets a sliding highlight.
  - Settings sheet slides up; switches and sliders animate.
  - Nature view: slow drifting clouds, a breathing sun glow and lightly swaying sprigs.
- Anyone whose phone is set to "reduce motion" gets the same screens without the movement.

## Build order

1. Settings storage and the settings sheet (translations, app language, text sizes, continuous play, view, light/dark, reset).
2. Apply settings to the Read and Listen screens and the player.
3. Continuous play behaviour.
4. Gradients and animations in Normal view.
5. Nature view: create the scene artwork, then the Nature styling for Read, Listen, player and tabs.
6. Check on a phone-sized screen in both views, light and dark, all three app languages, smallest and largest text sizes, and audio moving from dua to dua.

## Technical details

- New `src/settings/` module: a typed settings object (`translations: Lang[]`, `uiLang`, `arabicScale`, `translationScale`, `continuous`, `view: "normal" | "nature"`, `theme`) in a React context, saved to `localStorage`, read after hydration to avoid mismatches. The existing pre-paint boot script is extended to set `data-view` and `.dark` on `<html>` so there is no flash. `use-theme.ts` folds into this.
- Text sizes are CSS variables (`--arabic-scale`, `--translation-scale`) multiplied into the existing `text-arabic` / translation utilities, so no per-component sizing.
- UI strings move to `src/i18n/strings.ts` keyed by `Lang`; `<html lang dir>` follows the app language. Dua content stays in `src/data/duas.ts` unchanged (adding a dua remains one entry plus one audio file); the `occasion` line becomes a `Localized` field so it follows the app language.
- Player: the existing `continuous` flag is driven by the setting instead of only by "Play all"; `onEnded` advances when it is on. The Read carousel already follows the player's current dua.
- Nature view is a theme, not a second set of screens: `[data-view="nature"]` overrides the colour tokens in `src/styles.css` (cream text, amber primary, translucent surfaces) plus a few variant classes on cards, chips and tabs. Components stay shared.
- Scene artwork: one generated portrait illustration (no text, no UI in it), stored as a compressed same-origin file under `public/` so it is saved for offline use by the existing offline setup; clouds, sun glow and sprigs are separate lightweight layers animated with CSS transforms only.
- Animations are CSS keyframes/transitions as `@utility` classes, wrapped in `prefers-reduced-motion`. No new animation library.
- Tests: add small tests for the settings rules (hidden translations are not rendered; continuous play advances and stops at the last dua; repeat takes priority).
- Fonts and script pairing are untouched: Arabic stays PDMS Saleem QuranFont, Urdu stays Jameel Noori Nastaleeq.

## Optional ideas (not included unless you want them)

- A third "Night" nature scene for dark hours.
- Leaf chips on the Read screen as quick jumps between duas.
