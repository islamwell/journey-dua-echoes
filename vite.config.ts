// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

import cloudyOasis from "./src/assets/palm/cloudy-oasis.webp.asset.json";
import cloudyOasisThumb from "./src/assets/palm/cloudy-oasis-thumb.webp.asset.json";
import desertPalms from "./src/assets/palm/desert-palms.webp.asset.json";
import desertPalmsThumb from "./src/assets/palm/desert-palms-thumb.webp.asset.json";
import omanOasis from "./src/assets/palm/oman-oasis.webp.asset.json";
import omanOasisThumb from "./src/assets/palm/oman-oasis-thumb.webp.asset.json";

// Stable asset URLs are precached too, so photo unlocks work with no connection.
const PALM_PHOTO_ASSETS = [
  cloudyOasis,
  cloudyOasisThumb,
  desertPalms,
  desertPalmsThumb,
  omanOasis,
  omanOasisThumb,
];

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      VitePWA({
        strategies: "generateSW",
        registerType: "autoUpdate",
        injectRegister: null, // src/lib/register-sw.ts is the only registrar
        devOptions: { enabled: false },
        filename: "sw.js",
        outDir: "dist/client",
        manifest: false, // public/manifest.webmanifest
        workbox: {
          globDirectory: "dist/client",
          globPatterns: ["**/*.{js,css,woff2,svg,png,webp,webmanifest}"],
          // The Urdu Nastaleeq font is about 5.5 MB and must be available offline.
          maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
          additionalManifestEntries: PALM_PHOTO_ASSETS.map((asset) => ({
            url: asset.url,
            revision: asset.asset_id,
          })),
          navigateFallback: null,
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          runtimeCaching: [
            {
              urlPattern: ({ request, url }) =>
                request.mode === "navigate" && !url.pathname.startsWith("/~oauth"),
              handler: "NetworkFirst",
              options: {
                networkTimeoutSeconds: 4,
                matchOptions: { ignoreSearch: true, ignoreVary: true },
              },
            },
            {
              // Recitations: saved in full, then served in pieces so seeking works offline.
              urlPattern: ({ url }) => url.pathname.startsWith("/audio/"),
              handler: "CacheFirst",
              options: {
                cacheName: "safar-audio",
                rangeRequests: true,
                cacheableResponse: { statuses: [200] },
                matchOptions: { ignoreSearch: true, ignoreVary: true },
              },
            },
          ],
        },
      }),
    ],
  },
});
