import type { ReactNode } from "react";

import { CATEGORIES, type Category } from "@/data/duas";
import { useStrings } from "@/i18n/strings";
import { cn } from "@/lib/utils";

const svg = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "size-5 shrink-0",
} as const;

/** One small moving picture per section. Motion stops when the phone asks for less. */
const ICONS: Record<Category, ReactNode> = {
  // A plane that glides.
  travel: (
    <svg {...svg} className="animate-glide size-5 shrink-0">
      <path
        fill="currentColor"
        stroke="none"
        d="M21.4 2.6a1.9 1.9 0 0 0-2.7 0l-3.9 3.9-9.6-2.4a.8.8 0 0 0-.8.2l-1 1a.8.8 0 0 0 .2 1.3l7.5 3.6-3.6 3.6-2.6-.5a.8.8 0 0 0-.7.2l-.6.6a.8.8 0 0 0 .2 1.3l3.2 1.6 1.6 3.2a.8.8 0 0 0 1.3.2l.6-.6a.8.8 0 0 0 .2-.7l-.5-2.6 3.6-3.6 3.6 7.5a.8.8 0 0 0 1.3.2l1-1a.8.8 0 0 0 .2-.8l-2.4-9.6 3.9-3.9a1.9 1.9 0 0 0 0-2.7Z"
      />
    </svg>
  ),
  // A sun whose rays turn slowly.
  morning: (
    <svg {...svg}>
      <circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
      <g className="animate-turn">
        <path d="M12 2.2v2.6M12 19.2v2.6M2.2 12h2.6M19.2 12h2.6M5.1 5.1l1.8 1.8M17.1 17.1l1.8 1.8M5.1 18.9l1.8-1.8M17.1 6.9l1.8-1.8" />
      </g>
    </svg>
  ),
  // A crescent with two stars that twinkle in turn.
  evening: (
    <svg {...svg}>
      <path
        fill="currentColor"
        stroke="none"
        d="M13.2 3.2a8.8 8.8 0 1 0 7.6 12.9A7.4 7.4 0 0 1 13.2 3.2Z"
      />
      <path
        className="animate-twinkle"
        fill="currentColor"
        stroke="none"
        d="m18 3 .8 1.9 1.9.8-1.9.8L18 8.4l-.8-1.9-1.9-.8 1.9-.8Z"
      />
      <circle
        className="animate-twinkle"
        style={{ animationDelay: "1.2s" }}
        cx="14.6"
        cy="10.6"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  ),
  // The Ka'bah with a ring circling it, as in Tawaf.
  umrah: (
    <svg {...svg}>
      <circle
        className="animate-turn"
        cx="12"
        cy="12"
        r="10.2"
        strokeWidth="1.5"
        strokeDasharray="2.2 4.2"
      />
      <rect x="7.2" y="7.4" width="9.6" height="9.6" rx="1.2" fill="currentColor" stroke="none" />
      <path d="M7.2 10.6h9.6" stroke="var(--cat-b)" strokeWidth="1.6" strokeLinecap="butt" />
    </svg>
  ),
};

/** Travel, Morning, Evening, Umrah: the same switch on Read and Listen, selected label beside its icon. */
export function CategoryTabs({
  value,
  onChange,
}: {
  value: Category;
  onChange: (category: Category) => void;
}) {
  const { t, dir } = useStrings();
  return (
    <div dir={dir} className="flex min-w-0 shrink items-center justify-center">
      <div
        role="group"
        aria-label={t.sections}
        className="flex items-center justify-center gap-0.5 sm:gap-1"
      >
        {CATEGORIES.map((category) => {
          const active = category === value;
          return (
            <button
              key={category}
              type="button"
              data-cat={category}
              aria-label={t.category[category]}
              aria-pressed={active}
              title={t.category[category]}
              onClick={() => onChange(category)}
              className="press grid min-h-10 min-w-9 shrink-0 place-items-center rounded-full"
            >
              <span
                className={cn(
                  "cat-chip flex h-8.5 min-w-8.5 items-center justify-center rounded-full [text-shadow:none] nature:backdrop-blur-sm palm:backdrop-blur-sm sm:h-9 sm:min-w-9",
                  active && "cat-chip-on gap-1.5 px-2.5 sm:gap-2 sm:px-3",
                )}
              >
                {ICONS[category]}
                <span
                  aria-hidden
                  className={cn(
                    "grid transition-[grid-template-columns,opacity] duration-300 motion-reduce:transition-none",
                    active ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0",
                  )}
                >
                  <span className="overflow-hidden">
                    <span
                      data-testid={active ? "section-name" : undefined}
                      className="block whitespace-nowrap text-xs font-semibold sm:text-sm ur:font-urdu ur:text-base ur:leading-loose"
                    >
                      {t.category[category]}
                    </span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
