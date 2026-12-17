import { useEffect } from "react";

import { ACTIVITY_SECONDS } from "@/palm/core";
import { usePalmActions } from "@/palm/progress";

/** Counts ten visible seconds on Read; background tabs and hidden windows do not qualify. */
export function useReadingActivity() {
  const { noteActivity, ready } = usePalmActions();

  useEffect(() => {
    if (!ready) return;
    let elapsed = 0;
    let previous = performance.now();
    const tick = () => {
      const now = performance.now();
      if (document.visibilityState === "visible") elapsed += (now - previous) / 1000;
      previous = now;
      if (elapsed >= ACTIVITY_SECONDS) {
        window.clearInterval(timer);
        noteActivity();
      }
    };
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [noteActivity, ready]);
}
