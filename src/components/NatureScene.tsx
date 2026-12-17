/** The painted dusk backdrop for Nature view, with slow clouds and a breathing sun. */
export function NatureScene() {
  return (
    <div
      aria-hidden
      style={{ contain: "strict" }}
      className="pointer-events-none absolute inset-0 transform-gpu overflow-hidden bg-background"
    >
      {/* Sized like the painting (9:16) and centred, so the sun glow stays on the sun at any screen shape. */}
      <div className="absolute top-1/2 left-1/2 aspect-[9/16] w-[max(100%,calc(100dvh*9/16))] -translate-x-1/2 -translate-y-1/2">
        <img
          src="/scenes/dunes.webp"
          alt=""
          width={1008}
          height={1792}
          fetchPriority="high"
          className="size-full object-cover"
        />
        <div
          className="animate-breathe will-change-transform absolute top-[56%] left-1/2 size-[70%] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, oklch(0.9 0.14 85 / 55%), oklch(0.82 0.15 65 / 22%) 45%, transparent 72%)",
          }}
        />
      </div>

      <div
        className="animate-drift will-change-transform absolute top-[9%] -left-[10%] h-16 w-[70%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--foreground) 14%, transparent), transparent 72%)",
        }}
      />
      <div
        className="animate-drift will-change-transform absolute top-[24%] left-[35%] h-12 w-[60%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--foreground) 14%, transparent), transparent 72%)",
          animationDuration: "95s",
          animationDirection: "alternate-reverse",
        }}
      />

      {/* Darken the top a little so cream text always reads on the sky. */}
      <div className="absolute inset-x-0 top-0 h-2/3 bg-linear-to-b from-background/55 via-background/20 to-transparent" />
    </div>
  );
}
