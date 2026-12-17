import type { Localized } from "@/data/duas";

export type PalmSceneId =
  | "moonlit-oasis"
  | "desert-palms"
  | "starlit-palms"
  | "dawn-oasis"
  | "oman-oasis"
  | "moonlit-garden"
  | "cloudy-oasis";

export interface PalmScene {
  id: PalmSceneId;
  name: Localized;
  src: string;
  thumb: string;
  unlockAt: number;
  kind: "painting" | "photo";
  credit?: { name: string; url: string };
}

/** Unlock order is also the daily rotation order. */
export const PALM_SCENES: readonly PalmScene[] = [
  {
    id: "moonlit-oasis",
    name: { en: "Moonlit oasis", fr: "Oasis au clair de lune", ur: "چاندنی واحہ" },
    src: "/scenes/palm/moonlit-oasis.webp",
    thumb: "/scenes/palm/moonlit-oasis-thumb.webp",
    unlockAt: 1,
    kind: "painting",
  },
  {
    id: "desert-palms",
    name: { en: "Desert palms", fr: "Palmiers du désert", ur: "صحرائی کھجوریں" },
    src: "/scenes/palm/desert-palms.webp",
    thumb: "/scenes/palm/desert-palms-thumb.webp",
    unlockAt: 1,
    kind: "photo",
    credit: {
      name: "Fiki Agung",
      url: "https://www.pexels.com/photo/landscape-of-a-desert-with-palm-trees-5418094/",
    },
  },
  {
    id: "starlit-palms",
    name: { en: "Palms under stars", fr: "Palmiers sous les étoiles", ur: "ستاروں تلے کھجوریں" },
    src: "/scenes/palm/starlit-palms.webp",
    thumb: "/scenes/palm/starlit-palms-thumb.webp",
    unlockAt: 1,
    kind: "painting",
  },
  {
    id: "dawn-oasis",
    name: { en: "Dawn by the water", fr: "L’aube sur l’eau", ur: "آب کنارے طلوعِ صبح" },
    src: "/scenes/palm/dawn-oasis.webp",
    thumb: "/scenes/palm/dawn-oasis-thumb.webp",
    unlockAt: 1,
    kind: "painting",
  },
  {
    id: "oman-oasis",
    name: { en: "Oman oasis", fr: "Oasis d’Oman", ur: "عمان کا واحہ" },
    src: "/scenes/palm/oman-oasis.webp",
    thumb: "/scenes/palm/oman-oasis-thumb.webp",
    unlockAt: 1,
    kind: "photo",
    credit: {
      name: "GirlvsGlobe86",
      url: "https://www.pexels.com/photo/scenic-oasis-with-palm-trees-in-oman-35581418/",
    },
  },
  {
    id: "moonlit-garden",
    name: { en: "Moonlit garden", fr: "Jardin au clair de lune", ur: "چاندنی باغ" },
    src: "/scenes/palm/moonlit-garden.webp",
    thumb: "/scenes/palm/moonlit-garden-thumb.webp",
    unlockAt: 1,
    kind: "painting",
  },
  {
    id: "cloudy-oasis",
    name: { en: "Cloudy oasis", fr: "Oasis nuageuse", ur: "ابر آلود واحہ" },
    src: "/scenes/palm/cloudy-oasis.webp",
    thumb: "/scenes/palm/cloudy-oasis-thumb.webp",
    unlockAt: 1,
    kind: "photo",
    credit: {
      name: "Maciej Sypien",
      url: "https://www.pexels.com/photo/oasis-on-desert-19796308/",
    },
  },
];

export const STARTER_SCENE: PalmSceneId = "moonlit-oasis";

export function getPalmScene(id: PalmSceneId): PalmScene {
  return PALM_SCENES.find((scene) => scene.id === id) ?? PALM_SCENES[0]!;
}

export function isPalmSceneId(value: unknown): value is PalmSceneId {
  return typeof value === "string" && PALM_SCENES.some((scene) => scene.id === value);
}
