# NurulQuran Dua: Umrah section, icon-only section buttons, WhatsApp sharing, tighter Arabic

## What you will get

### 1. Smaller section buttons, icons only

- The wide Travel / Morning / Evening pills at the top of Read and Listen become small round icon buttons, with no text, freeing space for the dua.
- Each section has its own icon, its own colour gradient and its own gentle motion:
  - Travel: a plane that glides (sky blue to teal)
  - Morning: a rising sun with slowly turning rays (amber to rose)
  - Evening: a moon with twinkling stars (indigo to violet)
  - Umrah: the Kaaba with a soft circling ring, like tawaf (emerald to gold)
- The selected one is larger and glows; the others stay soft. The motion stops on phones set to reduce motion.
- The section name is still read out by screen readers, and the name of the selected section appears as a small label beside the buttons, so it is always clear where you are.
- Works in Normal, Nature and Palm Tree views and in English, French and Urdu.

### 2. New Umrah section

A fourth section, in the order of the rites, with Arabic, English, French and Urdu, the source of each, and a recitation:

1. Talbiyah (Labbayk Allahumma labbayk) – Bukhari, Muslim
2. At the Black Stone, starting each round: "Allahu Akbar" – Bukhari
3. Between the Yemeni Corner and the Black Stone: "Rabbana atina fid-dunya hasanah…" (Quran 2:201) – Abu Dawud
4. At Maqam Ibrahim after Tawaf: "Wattakhidhu min maqami Ibrahima musalla" (Quran 2:125) – Muslim
5. Approaching Safa: "Innas-Safa wal-Marwata min sha'a'irillah" (Quran 2:158), then "I begin with what Allah began with" – Muslim
6. On Safa and on Marwah: "Allahu Akbar" three times, then "La ilaha illallahu wahdahu la sharika lah…", said three times with personal dua in between – Muslim

About Tawaf: the Prophet ﷺ did not teach a fixed dua for each round. The only authentic wordings are numbers 2 and 3 above, so the section shows those and a short note that during the rest of Tawaf you may make any dua or remembrance. I will not add the popular "dua for round 1, round 2…" lists, because they have no authentic source.

Next, Previous, "Play all" and continuous play stay inside Umrah, as with the other sections.

### 3. Share on WhatsApp

- A WhatsApp button on every dua in Read, and a small one on each row in Listen.
- It opens WhatsApp with a ready message: the dua's title, the Arabic, the translations you currently have switched on, the source, and a link to the app. You choose who to send it to.
- Sharing sends text only, not the recording.
- Without a connection the message is prepared but WhatsApp itself needs internet to send it.

### 4. Tighter Arabic

- The line spacing of the Arabic dua text is reduced by 37% (from 2.05 to 1.29 line height), and the gap between separate lines of a dua is reduced by the same amount.
- I will check every dua at the smallest and largest text sizes. If the vowel marks of one line touch the letters of the next anywhere, I will tell you and show the closest spacing that stays readable rather than leave marks overlapping.
- Urdu and other translations keep their current spacing.

### 5. All audio offline

- The six new Umrah recitations are saved on the phone together with the existing 42, so all 48 play with no connection after one visit online.
- I will repeat the full offline test on the finished app: connection off, then play, seek and continuous play in every section, and confirm every recitation file is served from the phone.
- Offline only works in the published app, so it needs publishing again afterwards. If audio failed offline for you on your phone, tell me which dua and whether the app was freshly published, and I will look at that case specifically.

## Build order

1. Umrah content and recitations, added to the data lists and tests.
2. Icon-only section buttons with the four animated icons.
3. Arabic spacing change and overlap check.
4. WhatsApp share button and message.
5. Offline test of all 48 recitations in a production copy, then tests and a full look through all views and languages.

## Technical details

- `Category` gains `"umrah"`; `CATEGORIES` becomes travel, morning, evening, umrah; new `UMRAH` list in `src/data/duas.ts`, entries in `src/data/library.ts`; labels in `src/i18n/strings.ts`.
- Texts and audio: OpenDua (Hisn al-Muslim, CC BY 4.0, Muhammad Jumah) recordings OD-233 (Talbiyah), OD-235 (Yemeni Corner), OD-236-1/2/3 (Safa and Marwah). The Black Stone takbir has no OpenDua recording, so it is cut from the same reciter's "Allahu Akbar" in OD-236. Quran 2:125 and 2:158 use Alafasy from everyayah.com, as the first travel dua does. All processed like the existing files (silence trim, −16 LUFS, mono) into `public/audio/<key>.mp3`. French and Urdu translations are written by me and need review.
- `AUDIO_URLS` already drives offline saving in `src/lib/register-sw.ts`, so new files are picked up automatically; the test for unique audio per dua is extended to Umrah.
- `CategoryTabs.tsx`: 44 px round buttons (touch target kept), `aria-label` and `aria-pressed`, per-section gradient tokens in `src/styles.css` with Nature/Palm overrides, new keyframes (glide, spin-slow, twinkle, orbit) inside the existing reduced-motion block. The Kaaba icon is a small custom SVG, since the icon set has none.
- `text-arabic` line height 2.05 → 1.29 (×0.63) in `src/styles.css`; paragraph gap in `DuaSlide.tsx` scaled the same.
- Share: pure `shareText(dua, visibleLangs)` in `src/lib/share.ts` with a unit test; opens `https://wa.me/?text=…` in a new tab. The link uses the published app address and `?dua=<id>`.
- Checks: unit tests, Playwright at phone size in all three views and three languages, production build with the offline run used before.

## Not included

- Sharing the audio file itself.
- Hajj-only duas (Arafah, Muzdalifah, Jamarat); they can be added as a section later.
- Reminders or notifications.
