import { AUDIO_URLS } from "@/data/duas";

const SW_URL = "/sw.js";
export const AUDIO_CACHE = "safar-audio";
/** Fired on window whenever another recitation has been saved. */
export const OFFLINE_EVENT = "offline-progress";
const PAGES = ["/", "/listen"];

/** Offline support only runs on the published app, never in previews or dev. */
function isRefusedContext(): boolean {
  if (!import.meta.env.PROD) return true;
  try {
    if (window.self !== window.top) return true;
  } catch {
    return true;
  }
  if (new URLSearchParams(window.location.search).get("sw") === "off") return true;

  const host = window.location.hostname.toLowerCase();
  const label = host.split(".")[0] ?? "";
  const lovableHost = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"].some((d) =>
    host.endsWith(d),
  );
  if (lovableHost && /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(label)) return true;
  if (lovableHost && /^project--.+-dev$/.test(label)) return true;
  if (host === "lovableproject.com" || host.endsWith(".lovableproject.com")) return true;
  if (host === "lovableproject-dev.com" || host.endsWith(".lovableproject-dev.com")) return true;
  if (host === "beta.lovable.dev" || host.endsWith(".beta.lovable.dev")) return true;
  return false;
}

async function unregisterAppWorkers() {
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(
    registrations
      .filter((r) => {
        const url = r.active?.scriptURL ?? r.waiting?.scriptURL ?? r.installing?.scriptURL ?? "";
        return url.endsWith(SW_URL);
      })
      .map((r) => r.unregister()),
  );
}

/** Fetches fresh copies of the screens, so an update never leaves an old page saved. */
async function refreshPages(cacheName: string, urls: readonly string[]) {
  const cache = await caches.open(cacheName);
  await Promise.allSettled(
    urls.map(async (url) => {
      const response = await fetch(url, { cache: "no-store", credentials: "same-origin" });
      if (response.status === 200) await cache.put(url, response);
    }),
  );
}

/** Saves every recitation that is not on the device yet, a few at a time. */
async function saveRecitations() {
  const cache = await caches.open(AUDIO_CACHE);
  const queue = [...AUDIO_URLS];
  const worker = async () => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      try {
        if (await cache.match(url, { ignoreSearch: true })) continue;
        const response = await fetch(url);
        // Only a complete file is kept; a partial one could not be played offline.
        if (response.status === 200) {
          await cache.put(url, response);
          window.dispatchEvent(new Event(OFFLINE_EVENT));
        }
      } catch {
        // Lost the connection: the rest is picked up next time the app is online.
      }
    }
  };
  await Promise.all([worker(), worker(), worker()]);
}

let saving = false;
async function saveEverything(scope: string) {
  if (saving || !navigator.onLine) return;
  saving = true;
  try {
    await refreshPages(`workbox-runtime-${scope}`, [
      ...new Set([window.location.pathname, ...PAGES]),
    ]);
    await saveRecitations();
  } finally {
    saving = false;
    window.dispatchEvent(new Event(OFFLINE_EVENT));
  }
}

export async function registerOfflineSupport() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    if (isRefusedContext()) {
      await unregisterAppWorkers();
      return;
    }
    const registration = await navigator.serviceWorker.register(SW_URL, { scope: "/" });
    await navigator.serviceWorker.ready;
    // Ask the phone not to clear the saved duas when it runs low on space.
    void navigator.storage?.persist?.().catch(() => false);
    // Save every screen and every recitation so the whole app opens without a connection.
    window.addEventListener("online", () => void saveEverything(registration.scope));
    await saveEverything(registration.scope);
  } catch {
    // Offline support is best-effort; the app still works online.
  }
}
