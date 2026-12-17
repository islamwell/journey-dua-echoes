# NurulQuran Dua: Palm Tree view and streak backgrounds

## What you will get

### 1. A third view called Palm Tree

Settings will offer **Normal**, **Nature**, and **Palm Tree**. The existing Normal and Nature views stay available, and all reading, listening, translation, text-size, and continuous-play controls work the same in Palm Tree.

The first Palm Tree background will be an original painted moonlit oasis inspired by your reference: tall palm silhouettes, a deep blue night sky, a soft moon glow, still water, and warm sand highlights.

```text
+--------------------------------+
|  moon, stars and palm fronds   |
|  NurulQuran Dua         Settings |
|         Travel / Morning       |
|                                |
|    cream Arabic on clear sky   |
|      selected translations     |
|       glowing play button      |
|                                |
|  palms, oasis and reflections  |
|  translucent player and tabs   |
+--------------------------------+
```

- Cream Arabic and translations sit over a quiet area of the scene, with a soft dark scrim whenever needed for readability.
- The player, tabs, section controls, and settings use translucent midnight-teal surfaces with moon-silver and warm-amber accents.
- Gentle motion includes a breathing moon glow, lightly moving mist, and a slow crossfade when the daily background changes. Reduced-motion devices get a still scene.
- Palm Tree is a complete theme over the existing screens, not a separate copy of the app.

### 2. A mixed collection of seven backgrounds

The collection combines original painted scenes and realistic landscape photography, all centered on palms, oases, desert nights, and peaceful dawn light.

- **Available immediately:** the painted moonlit oasis inspired by your attachment.
- **Six more to unlock:** a mixture of additional paintings and real photographs from Unsplash or a comparable free-license source.
- Every image is checked for a useful portrait composition, clear space for reading, and good contrast in both short and tall phone screens.
- Photographs are downloaded and shipped inside the app, never loaded from a photo website at runtime. Photographer/source credits appear with the collection.

### 3. A fresh background every day

Palm Tree chooses one unlocked background per local calendar day and keeps it for that whole day. On the next day, it rotates to the next unlocked scene.

A newly unlocked background appears immediately as the reward for that day, then joins the regular daily rotation. Locked backgrounds never appear until unlocked, and changing the view away from Palm Tree does not lose progress.

Settings gains a **Palm Tree backgrounds** area with:

- The current day streak and the next unlock target.
- Small previews of the whole collection, with locked scenes dimmed and labelled.
- A clear indication of which scene is showing today.

### 4. Unlocking through days in a row

A day counts when either of these happens:

- A dua remains open and visible for at least **10 seconds**; or
- Its recitation plays for at least **10 seconds**.

Only the first qualifying activity on a local calendar day counts, so repeated reading or listening that day cannot increase the streak more than once.

- First active day: streak starts at **1**.
- Active on the following day: streak increases by **1**.
- A missed day: the current streak restarts at **1** on the next active day.
- **Unlocked backgrounds are never taken away** when a streak breaks.
- New scenes unlock at **2, 3, 5, 7, 14, and 30 consecutive days**.
- An unlock gets a short, calm celebration and the new background; there are no reminders or notifications.

Progress is private and stored only on this device. It works without an account or internet connection; clearing the app's stored data also clears the streak and unlock history.

## Build order

1. Add the Palm Tree setting, translated labels, colour tokens, and background-selection rules while preserving existing saved settings.
2. Create and select the seven scenes, compress the full images and thumbnails, and add photography credits.
3. Build the Palm Tree scene layer and apply its styling to Read, Listen, the player, tabs, and settings.
4. Add the daily activity and streak rules, connect them to reading and audio playback, and persist progress on the device.
5. Add daily rotation, permanent unlocks, the background collection in Settings, and the unlock celebration.
6. Include every full scene and thumbnail in offline saving, then test the complete flow with the network unavailable.
7. Check both existing views for regressions and verify Arabic, Urdu, French, text sizing, continuous play, reduced motion, and small screens.

## Technical details

- Extend `ViewMode` with `"palm"`; existing `parseSettings` values remain valid and unknown values still fall back safely. The pre-paint settings script applies `data-view="palm"` and the selected scene identifier to avoid flashing the wrong theme.
- Keep Palm Tree as token overrides and variant classes on shared components. Add a scene component for the daily image, scrims, and lightweight decorative animation; `AppShell` chooses it only for Palm Tree.
- Add a small pure progress module with functions for qualifying activity, calendar-day comparison, streak advancement, unlock thresholds, and deterministic daily rotation. Persist dated activity, current/longest streak, unlocked scene IDs, and the last rotation choice locally.
- Reading activity uses visibility-aware dwell time so a hidden tab does not count. Listening activity uses actual playing time, not paused time or a running timer. Continuous playback still contributes only once per day.
- Store scenes as same-origin compressed WebP files with small WebP thumbnails, fixed dimensions, explicit focal positioning, and lazy-loaded thumbnails. Include the files in the service-worker precache so even locked scenes are ready when an unlock happens offline. Target roughly 2 MB or less for the added collection.
- Add unit tests for first activity, same-day repeats, consecutive days, missed days, every unlock threshold, retention after a broken streak, daily rotation, corrupted saved progress, and Palm Tree settings parsing.
- Verify in the running app that a simulated active day unlocks the right scene, the scene survives reload, the following day rotates correctly, and all scenes still appear with networking switched off.

## Not included

- Accounts, cloud streak syncing, competitive leaderboards, reminders, or notifications.
- Manual selection of locked backgrounds or any way to bypass the daily streak rules.
