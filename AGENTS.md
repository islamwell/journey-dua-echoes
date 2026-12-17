<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules

- Dua text lives in `src/data/library.ts` (the first four in `src/data/duas.ts`); `duas.ts` lists which duas each section (travel, morning, evening, umrah) shows and in what order. Screens, player and offline saving read those lists; Norwegian meanings live in `src/data/norwegian.ts`, keyed by recitation file, and are joined when section entries are created. Adding a dua requires its library text, Norwegian meaning, section key and `public/audio/<key>.mp3`. Why: more duas will be added.
- Next, previous and continuous play stay inside the current dua's section (`sectionOf`). Why: one section must not run into the next.
- Arabic uses `--font-arabic` (PDMS Saleem QuranFont), Urdu uses `--font-urdu` (Jameel Noori Nastaleeq), both self-hosted in `public/fonts`; never swap them. Why: strict script pairing.
- Offline support is `vite-plugin-pwa` (generateSW) registered only by `src/lib/register-sw.ts`, which refuses previews and dev. Why: service workers break Lovable previews.
- User choices (translations shown, app language, text sizes, continuous play, view, light/dark) live in `src/settings/` (pure rules in `core.ts`, tested) and are applied to `<html>` as `data-view`, `data-ui`, `.dark` and CSS variables; the boot script in `boot.ts` mirrors that before paint. Why: no flash, one source of truth.
- Nature and Palm Tree are themes: token overrides under `:root[data-view="nature"]` / `:root[data-view="palm"]` plus `nature:` / `palm:` variants on shared components, never separate screens. Urdu app labels use `ur:`. Why: every screen works in all views and languages.
- Palm Tree scenes, daily rotation and streak rules live in `src/palm/` (pure rules in `core.ts`, tested); Read and the audio player report qualifying activity through `noteActivity`. Why: offline rewards need one consistent rule set.
- App labels live in `src/i18n/strings.ts`; dua text stays in `src/data/`. Why: adding a dua must not touch UI strings.

- Settings context and its consumer hook live in `src/settings/context.ts`, separate from the provider and pre-paint script. Why: live updates must not recreate the context used by mounted consumers.
- Always push verified changes to both GitHub (`git push`) and Cloudflare (`npm run build && npx nitro deploy --prebuilt`). Why: keep the repository and live Cloudflare Workers deployment in sync.
