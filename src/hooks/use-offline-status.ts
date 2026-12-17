import { useEffect, useState } from "react";

import { AUDIO_URLS } from "@/data/duas";
import { AUDIO_CACHE, OFFLINE_EVENT } from "@/lib/register-sw";

export interface OfflineStatus {
  saved: number;
  total: number;
}

/** How many recitations are saved on this device; null where offline saving is not running. */
export function useOfflineStatus(): OfflineStatus | null {
  const [status, setStatus] = useState<OfflineStatus | null>(null);

  useEffect(() => {
    if (!("caches" in window)) return;
    let alive = true;
    const count = async () => {
      try {
        if (!(await caches.has(AUDIO_CACHE))) return;
        const keys = await (await caches.open(AUDIO_CACHE)).keys();
        const saved = new Set(keys.map((request) => new URL(request.url).pathname));
        if (alive) {
          setStatus({
            saved: AUDIO_URLS.filter((url) => saved.has(url)).length,
            total: AUDIO_URLS.length,
          });
        }
      } catch {
        // Storage is unavailable (private mode); say nothing rather than guess.
      }
    };
    void count();
    window.addEventListener(OFFLINE_EVENT, count);
    return () => {
      alive = false;
      window.removeEventListener(OFFLINE_EVENT, count);
    };
  }, []);

  return status;
}
