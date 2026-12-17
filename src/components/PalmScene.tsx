import { useEffect, useState } from "react";

import { usePalmProgress } from "@/palm/progress";
import { getPalmScene, type PalmScene as PalmSceneData } from "@/palm/scenes";

function SceneImage({ scene, current }: { scene: PalmSceneData; current: boolean }) {
  return (
    <img
      src={scene.src}
      alt=""
      width={1008}
      height={1792}
      fetchPriority={current ? "high" : "low"}
      className={current ? "animate-scene size-full object-cover" : "size-full object-cover"}
    />
  );
}

/** The daily Palm Tree landscape, with a quiet scrim and very slow atmospheric motion. */
export function PalmScene() {
  const { progress } = usePalmProgress();
  const selected = getPalmScene(progress.currentScene);
  const [shown, setShown] = useState(selected);
  const [previous, setPrevious] = useState<PalmSceneData | null>(null);

  useEffect(() => {
    if (shown.id === selected.id) return;
    setPrevious(shown);
    setShown(selected);
  }, [selected, shown]);

  return (
    <div
      aria-hidden
      data-testid="palm-scene"
      data-scene={shown.id}
      style={{ contain: "strict" }}
      className="pointer-events-none absolute inset-0 transform-gpu overflow-hidden bg-background"
    >
      {previous && previous.id !== shown.id && (
        <div className="absolute inset-0">
          <SceneImage scene={previous} current={false} />
        </div>
      )}
      <div key={shown.id} onAnimationEnd={() => setPrevious(null)} className="absolute inset-0">
        <SceneImage scene={shown} current />
      </div>

      {/* Keep text legible on bright photographs as well as the night paintings. */}
      <div className="absolute inset-0 bg-linear-to-b from-background/72 via-background/38 to-background/12" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-background/68 to-transparent" />
      {shown.kind === "painting" && shown.id !== "dawn-oasis" && (
        <div
          className="animate-breathe will-change-transform absolute top-[28%] left-1/2 size-[55%] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 16%, transparent), transparent 72%)",
          }}
        />
      )}
      <div
        className="animate-drift will-change-transform absolute bottom-[19%] -left-[15%] h-12 w-[80%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--foreground) 12%, transparent), transparent 72%)",
        }}
      />
    </div>
  );
}
