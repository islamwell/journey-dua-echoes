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

const isLovableSandbox =
  process.env["LOVABLE_SANDBOX"] === "1" || Boolean(process.env["DEV_SERVER__PROJECT_PATH"]);
const clientOutDir = isLovableSandbox ? "dist/client" : ".output/public";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: {
    cloudflare: {
      wrangler: {
        name: "journey-dua-echoes",
        workers_dev: true,
        routes: [{ pattern: "dua.nurulquran.com", custom_domain: true }],
      },
    } as { nodeCompat?: boolean; deployConfig?: boolean },
  },
  vite: {
    plugins: [
      VitePWA({
        strategies: "generateSW",
        registerType: "autoUpdate",
        injectRegister: null, // src/lib/register-sw.ts is the only registrar
        devOptions: { enabled: false },
        filename: "sw.js",
        outDir: clientOutDir,
        manifest: false, // public/manifest.webmanifest
        workbox: {
          globDirectory: clientOutDir,
          globPatterns: ["**/*.{js,css,woff2,svg,png,webp,webmanifest}"],
          // The Urdu Nastaleeq font is about 5.5 MB and must be available offline.
          maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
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
                cacheName: "safar-pages",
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
