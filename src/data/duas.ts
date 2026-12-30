/**
 * The duas the app shows, section by section.
 *
 * To add a dua:
 *   1. Add its text to LIBRARY in src/data/library.ts under a new key
 *      (Arabic split into lines, English, French and Urdu, a source).
 *   2. Drop its recitation at public/audio/<key>.mp3: Mishary Rashid Alafasy
 *      for Quranic duas, Hamad Al-Durayhim's Hisn al-Muslim recitation from
 *      hisnmuslim.com for the others (reciterFor below picks the label).
 *   3. Put the key in the section list below (TRAVEL, MORNING, EVENING or UMRAH) where it belongs.
 * Read, Listen, the player and offline saving all read these lists.
 *
 * Rules: no transliteration anywhere; Arabic is rendered in PDMS Saleem QuranFont,
 * Urdu in Jameel Noori Nastaleeq, never the other way round.
 */
import { LIBRARY } from "./library";
import { NORWEGIAN } from "./norwegian";
import type { Category, Dua, Localized } from "./types";

export type { Category, Dua, DuaContent, Lang, TranslationLang, Localized } from "./types";

const ALAFASY = "Mishary Rashid Alafasy";
/** OpenDua recordings are CC BY 4.0: this credit must stay visible in the app. */
const JUMAH = "Muhammad Jumah for OpenDua";
/** Hisn al-Muslim recitations from hisnmuslim.com. */
const DURAYHIM = "Hamad Al-Durayhim";

const audio = (id: string, reciter: string): Dua["audio"] => ({
  src: `/audio/${id}.mp3`,
  reciter,
});

/** Files built from Alafasy's Quran recitation, verse by verse. */
const ALAFASY_TRACKS: ReadonlySet<string> = new Set([
  "boarding",
  "maqam-ibrahim",
  "throne-verse",
  "three-surahs",
  "yemeni-corner",
]);

/** OpenDua tracks kept only where no text-matching recording exists elsewhere. */
const OPENDUA_TRACKS: ReadonlySet<string> = new Set([
  "setting-out",
  "returning",
  "evening-kingdom",
  "evening-by-you",
  "evening-witness",
  "evening-gratitude",
  "evening-good-of-the-day",
  "evening-way-of-islam",
  "approaching-safa",
  "on-safa-marwah",
]);

function reciterFor(id: string): string {
  if (ALAFASY_TRACKS.has(id)) return ALAFASY;
  if (OPENDUA_TRACKS.has(id)) return JUMAH;
  return DURAYHIM;
}

const SETTING_OUT_AR = [
  "اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَىٰ، وَمِنَ الْعَمَلِ مَا تَرْضَىٰ،",
  "اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ،",
  "اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ،",
  "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ",
] as const;

const SAHIH_MUSLIM: Localized = { en: "Sahih Muslim", fr: "Sahih Muslim", ur: "صحیح مسلم" };

const SETTING_OUT: Localized = {
  en: "O Allah, we ask You on this journey of ours for righteousness and piety, and for deeds that please You. O Allah, make this journey easy for us and shorten its distance for us. O Allah, You are the Companion on the journey and the Guardian of the family. O Allah, I seek refuge in You from the hardship of travel, from a distressing sight, and from an ill return in wealth and family.",
  fr: "Ô Allah, nous Te demandons dans ce voyage la bonté et la piété, ainsi que les œuvres que Tu agrées. Ô Allah, facilite-nous ce voyage et abrège-nous sa distance. Ô Allah, Tu es le Compagnon dans le voyage et le Protecteur de la famille. Ô Allah, je cherche refuge auprès de Toi contre les fatigues du voyage, contre toute vision affligeante et contre un mauvais retour dans les biens et la famille.",
  ur: "اے اللہ! ہم اپنے اس سفر میں تجھ سے نیکی اور تقویٰ کا سوال کرتے ہیں، اور ایسے عمل کا جس سے تو راضی ہو۔ اے اللہ! ہمارے اس سفر کو ہم پر آسان فرما دے اور اس کی دوری کو ہمارے لیے لپیٹ دے۔ اے اللہ! تو ہی سفر میں ساتھی ہے اور گھر والوں میں نگہبان ہے۔ اے اللہ! میں سفر کی مشقت سے، غمگین کر دینے والے منظر سے، اور مال اور اہل و عیال میں بری واپسی سے تیری پناہ مانگتا ہوں۔",
};

/** The first four duas of the app, with their own recitation cuts. */
const ORIGINALS: readonly (Omit<Dua, "translations"> & { translations: Localized })[] = [
  {
    id: "boarding",
    category: "travel",
    title: { en: "Boarding", fr: "En montant", ur: "سواری کی دعا" },
    occasion: {
      en: "When you settle into your seat or mount your ride",
      fr: "Une fois installé à sa place ou sur sa monture",
      ur: "جب سواری پر بیٹھ جائیں",
    },
    arabic: ["سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ", "وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ"],
    translations: {
      en: "Glory be to Him who has placed this at our service, for we could never have mastered it ourselves. And surely to our Lord we shall return.",
      fr: "Gloire à Celui qui a mis ceci à notre service, alors que nous n'étions pas capables de le dominer. Et c'est vers notre Seigneur que nous retournerons.",
      ur: "پاک ہے وہ ذات جس نے اسے ہمارے بس میں کر دیا، حالانکہ ہم اسے قابو میں لانے والے نہ تھے، اور بے شک ہم اپنے رب ہی کی طرف لوٹنے والے ہیں۔",
    },
    source: {
      en: "Quran 43:13–14 · Sahih Muslim",
      fr: "Coran 43:13–14 · Sahih Muslim",
      ur: "قرآن ۴۳:۱۳–۱۴ · صحیح مسلم",
    },
    audio: audio("boarding", reciterFor("boarding")),
  },
  {
    id: "setting-out",
    category: "travel",
    title: { en: "Setting out", fr: "Au départ", ur: "سفر کی دعا" },
    occasion: {
      en: "As the journey begins",
      fr: "Au début du voyage",
      ur: "جب سفر شروع ہو",
    },
    arabic: SETTING_OUT_AR,
    translations: SETTING_OUT,
    source: SAHIH_MUSLIM,
    audio: audio("setting-out", reciterFor("setting-out")),
  },
  {
    id: "returning",
    category: "travel",
    title: { en: "Returning home", fr: "Au retour", ur: "سفر سے واپسی کی دعا" },
    occasion: {
      en: "On the way back",
      fr: "Sur le chemin du retour",
      ur: "جب سفر سے واپس لوٹیں",
    },
    arabic: [
      ...SETTING_OUT_AR.slice(0, -1),
      `${SETTING_OUT_AR[SETTING_OUT_AR.length - 1]}،`,
      "آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ",
    ],
    translations: {
      en: `${SETTING_OUT.en} We return, repenting, worshipping, and praising our Lord.`,
      fr: `${SETTING_OUT.fr} Nous revenons, repentants, adorateurs, louant notre Seigneur.`,
      ur: `${SETTING_OUT.ur} ہم لوٹنے والے ہیں، توبہ کرنے والے ہیں، عبادت کرنے والے ہیں، اور اپنے رب ہی کی حمد کرنے والے ہیں۔`,
    },
    source: SAHIH_MUSLIM,
    audio: audio("returning", reciterFor("returning")),
  },
  {
    id: "farewell",
    category: "travel",
    title: { en: "Farewell", fr: "Adieu au voyageur", ur: "رخصت کرنے کی دعا" },
    occasion: {
      en: "Said to someone who is leaving",
      fr: "À dire à celui qui part",
      ur: "جب کسی کو سفر پر رخصت کریں",
    },
    arabic: ["أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ"],
    translations: {
      en: "I entrust to Allah your religion, your trust, and the final outcome of your deeds.",
      fr: "Je confie à Allah ta religion, ce dont tu as la charge et l'issue de tes œuvres.",
      ur: "میں تیرے دین، تیری امانت اور تیرے اعمال کے خاتمے کو اللہ کے سپرد کرتا ہوں۔",
    },
    source: {
      en: "Abu Dawud & Tirmidhi (hasan)",
      fr: "Abou Dawoud et Tirmidhi (hassan)",
      ur: "ابو داؤد و ترمذی (حسن)",
    },
    audio: audio("farewell", reciterFor("farewell")),
  },
];

const SECTION_OCCASION: Record<Category, Localized> = {
  travel: { en: "On a journey", fr: "En voyage", ur: "سفر میں" },
  morning: { en: "Morning remembrance", fr: "Rappel du matin", ur: "صبح کا ذکر" },
  evening: { en: "Evening remembrance", fr: "Rappel du soir", ur: "شام کا ذکر" },
  umrah: { en: "During Umrah", fr: "Pendant la Omra", ur: "عمرہ کے دوران" },
};

function norwegian(key: string): string {
  const text = NORWEGIAN[key];
  if (!text) throw new Error(`Missing Norwegian translation: ${key}`);
  return text;
}

function original(id: string): Dua {
  const dua = ORIGINALS.find((d) => d.id === id);
  if (!dua) throw new Error(`Unknown dua "${id}"`);
  return { ...dua, translations: { ...dua.translations, no: norwegian(id) } };
}

/** A dua from the library, placed in a section. One text can sit in several sections. */
function fromLibrary(key: string, category: Category): Dua {
  const content = LIBRARY[key];
  if (!content) throw new Error(`"${key}" is not in src/data/library.ts`);
  const own = category === "travel" || key.startsWith(`${category}-`);
  return {
    ...content,
    translations: { ...content.translations, no: norwegian(key) },
    id: own ? key : `${category}-${key}`,
    category,
    occasion: content.occasion ?? SECTION_OCCASION[category],
    audio: audio(key, reciterFor(key)),
  };
}

const travel = (key: string) => fromLibrary(key, "travel");

const TRAVEL: readonly Dua[] = [
  travel("leaving-home"),
  travel("leaving-home-refuge"),
  original("boarding"),
  travel("boarding-full"),
  original("setting-out"),
  travel("travelling-glorification"),
  travel("at-dawn"),
  travel("stopping"),
  travel("entering-town"),
  travel("entering-market"),
  travel("mount-stumble"),
  original("returning"),
  travel("homeward-heights"),
  original("farewell"),
  travel("farewell-provision"),
  travel("travellers-farewell"),
];

const MORNING: readonly Dua[] = [
  "throne-verse",
  "three-surahs",
  "morning-kingdom",
  "morning-by-you",
  "best-forgiveness",
  "morning-witness",
  "morning-gratitude",
  "health",
  "allah-suffices",
  "pardon-and-protection",
  "evil-of-the-self",
  "nothing-harms",
  "pleased-with-allah",
  "ever-living",
  "morning-good-of-the-day",
  "morning-way-of-islam",
  "glory-and-praise",
  "none-but-allah",
  "glory-beyond-count",
  "beneficial-knowledge",
  "seeking-forgiveness",
  "perfect-words",
  "blessings-on-the-prophet",
].map((key) => fromLibrary(key, "morning"));

const EVENING: readonly Dua[] = [
  "throne-verse",
  "three-surahs",
  "evening-kingdom",
  "evening-by-you",
  "best-forgiveness",
  "evening-witness",
  "evening-gratitude",
  "health",
  "allah-suffices",
  "pardon-and-protection",
  "evil-of-the-self",
  "nothing-harms",
  "pleased-with-allah",
  "ever-living",
  "evening-good-of-the-day",
  "evening-way-of-islam",
  "glory-and-praise",
  "none-but-allah",
  "seeking-forgiveness",
  "perfect-words",
  "blessings-on-the-prophet",
].map((key) => fromLibrary(key, "evening"));

/** In the order of the rites. Tawaf has no fixed dua for each round: only these wordings are authentic. */
const UMRAH: readonly Dua[] = [
  fromLibrary("talbiyah", "umrah"),
  fromLibrary("black-stone", "umrah"),
  fromLibrary("yemeni-corner", "umrah"),
  fromLibrary("maqam-ibrahim", "umrah"),
  fromLibrary("approaching-safa", "umrah"),
  fromLibrary("on-safa-marwah", "umrah"),
];

export const CATEGORIES: readonly Category[] = ["travel", "morning", "evening", "umrah"];

const SECTIONS: Record<Category, readonly Dua[]> = {
  travel: TRAVEL,
  morning: MORNING,
  evening: EVENING,
  umrah: UMRAH,
};

export const DUAS: readonly Dua[] = CATEGORIES.flatMap((c) => SECTIONS[c]);

export const FIRST_DUA_ID = "leaving-home";

export function duasIn(category: Category): readonly Dua[] {
  return SECTIONS[category];
}

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && CATEGORIES.includes(value as Category);
}

export function getDua(id: string | undefined): Dua {
  const dua = DUAS.find((d) => d.id === id) ?? DUAS[0];
  if (!dua) throw new Error("No duas configured");
  return dua;
}

/** The section a dua belongs to and its place in it. Next, previous and continuous play stay inside it. */
export function sectionOf(id: string | undefined): { list: readonly Dua[]; index: number } {
  const dua = getDua(id);
  const list = duasIn(dua.category);
  return { list, index: Math.max(0, list.indexOf(dua)) };
}

/** Every recitation file once; some duas share one. */
export const AUDIO_URLS: readonly string[] = [...new Set(DUAS.map((d) => d.audio.src))];
