import { createFileRoute } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useAudioPlayer } from "@/audio/player";
import { DuaSlide } from "@/components/DuaSlide";
import { CategoryTabs } from "@/components/CategoryTabs";
import { DUAS, duasIn, getDua, type Category } from "@/data/duas";
import { useReadingActivity } from "@/hooks/use-reading-activity";
import { useStrings } from "@/i18n/strings";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { dua?: string } => {
    const dua = search["dua"];
    return typeof dua === "string" && DUAS.some((d) => d.id === dua) ? { dua } : {};
  },
  head: () => ({
    meta: [
      { title: "NurulQuran Dua — Travel, morning and evening duas" },
      {
        name: "description",
        content:
          "Read the duas for travelling and the morning and evening remembrances in clear Arabic with English, French and Urdu, and listen to each one. Works offline.",
      },
      { property: "og:title", content: "NurulQuran Dua — Travel, morning and evening duas" },
      {
        property: "og:description",
        content:
          "Duas for the journey and for every morning and evening, in Arabic with English, French and Urdu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReadPage,
});

const arrow =
  "press grid size-12 place-items-center rounded-full border border-border bg-card text-primary shadow-soft disabled:opacity-35 disabled:shadow-none nature:backdrop-blur-sm palm:backdrop-blur-sm short:size-10";

function ReadPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { current } = useAudioPlayer();

  // Open on the dua in the link, otherwise on whatever the player has loaded.
  const activeId = search.dua ?? current.id;
  const category = getDua(activeId).category;

  const openSection = (next: Category) => {
    const first = duasIn(next)[0];
    if (!first || next === category) return;
    void navigate({ to: ".", search: { dua: first.id }, replace: true, resetScroll: false });
  };

  return (
    <div className="flex h-full flex-col">
      <CategoryTabs value={category} onChange={openSection} />
      <Carousel key={category} category={category} startId={activeId} requestedId={search.dua} />
    </div>
  );
}

/** One section's duas, swiped side to side. Remounted when the section changes. */
function Carousel({
  category,
  startId,
  requestedId,
}: {
  category: Category;
  startId: string;
  requestedId?: string | undefined;
}) {
  const navigate = Route.useNavigate();
  const { select, current } = useAudioPlayer();
  const { t } = useStrings();
  const list = duasIn(category);

  useReadingActivity();
  const [startIndex] = useState(() =>
    Math.max(
      0,
      list.findIndex((d) => d.id === startId),
    ),
  );
  const [index, setIndex] = useState(startIndex);
  const [viewportRef, embla] = useEmblaCarousel({ startIndex, duration: 22 });

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => {
      const i = embla.selectedScrollSnap();
      const dua = list[i];
      if (!dua) return;
      setIndex(i);
      select(dua.id);
      void navigate({ to: ".", search: { dua: dua.id }, replace: true, resetScroll: false });
    };
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, list, navigate, select]);

  // The dua in the link wins on arrival, when nothing is playing.
  useEffect(() => {
    const dua = list[startIndex];
    if (dua) select(dua.id);
  }, [list, select, startIndex]);

  // When the URL changes to another dua in the same section (e.g. Back/Forward), sync the slide.
  useEffect(() => {
    if (!embla || !requestedId) return;
    const i = list.findIndex((d) => d.id === requestedId);
    if (i >= 0 && i !== embla.selectedScrollSnap()) {
      setIndex(i);
      select(requestedId);
      embla.scrollTo(i);
    }
  }, [embla, list, requestedId, select]);

  // When the player moves to another dua of this section (next/previous, lock screen), follow it.
  const lastPlayerId = useRef(current.id);
  useEffect(() => {
    if (lastPlayerId.current === current.id) return;
    lastPlayerId.current = current.id;
    const i = list.findIndex((d) => d.id === current.id);
    if (i >= 0) embla?.scrollTo(i);
  }, [current.id, embla, list]);

  return (
    <div dir="ltr" className="flex min-h-0 flex-1 flex-col">
      <div ref={viewportRef} className="min-h-0 flex-1 overflow-hidden">
        <div className="flex h-full touch-pan-y">
          {list.map((dua, i) => (
            <DuaSlide
              key={dua.id}
              dua={dua}
              number={i + 1}
              total={list.length}
              active={i === index}
            />
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-5 px-5 py-2 short:py-1">
        <button
          type="button"
          aria-label={t.prevOnScreen}
          disabled={index === 0}
          onClick={() => embla?.scrollPrev()}
          className={arrow}
        >
          <ChevronLeft className="size-5" />
        </button>
        <div
          aria-hidden
          className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-border nature:bg-foreground/30 palm:bg-foreground/30"
        >
          <span
            className="bg-gradient-progress block h-full rounded-full transition-[width] duration-500 ease-out"
            style={{ width: `${((index + 1) / list.length) * 100}%` }}
          />
        </div>
        <button
          type="button"
          aria-label={t.nextOnScreen}
          disabled={index === list.length - 1}
          onClick={() => embla?.scrollNext()}
          className={arrow}
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
