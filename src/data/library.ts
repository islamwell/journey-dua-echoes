/**
 * Duas from Hisn al-Muslim, with the Arabic and English wording adapted from OpenDua
 * (https://opendua.org, CC BY 4.0). French and Urdu were written for this app.
 * Each entry's recitation is public/audio/<key>.mp3: Mishary Rashid Alafasy for the
 * Quranic duas, Hamad Al-Durayhim for the other Hisn al-Muslim duas (hisnmuslim.com),
 * and Muhammad Jumah for OpenDua tracks kept where no other recording exists
 * (src/data/duas.ts names the reciter of every file). src/data/duas.ts decides which
 * section each dua appears in and in what order.
 */
import type { DuaContent } from "./types";

export const LIBRARY: Record<string, DuaContent> = {
  "leaving-home": {
    title: { en: "Leaving home", fr: "En sortant de chez soi", ur: "گھر سے نکلنے کی دعا" },
    occasion: {
      en: "As you step out of the door",
      fr: "En franchissant la porte",
      ur: "جب گھر سے نکلیں",
    },
    arabic: ["بِسْمِ الِلَّهِ، تَوَكَّلْتُ عَلَى الِلَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِالِلَّهِ"],
    translations: {
      en: "In the name of Allah, I place my trust in Allah, and there is no might nor power except with Allah.",
      fr: "Au nom d'Allah, je place ma confiance en Allah, et il n'y a de force ni de puissance que par Allah.",
      ur: "اللہ کے نام کے ساتھ، میں نے اللہ پر بھروسا کیا، اور اللہ کی مدد کے بغیر نہ کسی میں برائی سے بچنے کی طاقت ہے نہ نیکی کرنے کی قوت۔",
    },
    source: { en: "Abu Dawud · Tirmidhi", fr: "Abou Dawoud · Tirmidhi", ur: "ابو داؤد · ترمذی" },
  },
  "leaving-home-refuge": {
    title: {
      en: "Protection on leaving home",
      fr: "Protection en sortant",
      ur: "گھر سے نکلتے وقت پناہ کی دعا",
    },
    occasion: {
      en: "Also said when leaving the house",
      fr: "À dire aussi en sortant de chez soi",
      ur: "گھر سے نکلتے وقت یہ بھی پڑھیں",
    },
    arabic: [
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ، أَوْ أُضَلَّ، أَوْ أَزِلَّ، أَوْ أُزَلَّ، أَوْ أَظْلِمَ، أَوْ أُظْلَمَ، أَوْ أَجْهَلَ، أَوْ يُجْهَلَ عَلَيَّ",
    ],
    translations: {
      en: "O Allah, I take refuge with You lest I should stray or be led astray, or slip or be tripped, or oppress or be oppressed, or behave foolishly or be treated foolishly.",
      fr: "Ô Allah, je cherche refuge auprès de Toi contre le fait de m'égarer ou d'être égaré, de trébucher ou qu'on me fasse trébucher, d'être injuste ou de subir l'injustice, d'agir avec ignorance ou qu'on agisse ainsi envers moi.",
      ur: "اے اللہ! میں تیری پناہ مانگتا ہوں اس سے کہ میں گمراہ ہو جاؤں یا گمراہ کر دیا جاؤں، پھسل جاؤں یا پھسلا دیا جاؤں، ظلم کروں یا مجھ پر ظلم کیا جائے، جہالت کروں یا میرے ساتھ جہالت برتی جائے۔",
    },
    source: {
      en: "Abu Dawud · Tirmidhi · an-Nasa'i · Ibn Majah",
      fr: "Abou Dawoud · Tirmidhi · an-Nasa'i · Ibn Majah",
      ur: "ابو داؤد · ترمذی · نسائی · ابن ماجہ",
    },
  },
  "boarding-full": {
    title: {
      en: "Boarding: the full dua",
      fr: "En montant : la doua complète",
      ur: "سواری کی مکمل دعا",
    },
    occasion: {
      en: "When you mount or take your seat",
      fr: "En montant ou en s'installant",
      ur: "جب سواری پر سوار ہوں",
    },
    arabic: [
      "بِسْمِ الِلَّهِ، وَالْحَمْدُ لِلَّهِ",
      "﴿سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ﴾",
      "الْحَمْدُ لِلَّهِ، الْحَمْدُ لِلَّهِ، الْحَمْدُ لِلَّهِ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَكَ اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي؛ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    ],
    translations: {
      en: "In the name of Allah, and all praise is for Allah. Glory be to Him who has placed this at our service, for we could never have mastered it ourselves, and surely to our Lord we shall return. All praise is for Allah, all praise is for Allah, all praise is for Allah. Allah is the Greatest, Allah is the Greatest, Allah is the Greatest. Glory be to You, O Allah. I have wronged my soul, so forgive me, for none forgives sins except You.",
      fr: "Au nom d'Allah, et louange à Allah. Gloire à Celui qui a mis ceci à notre service, alors que nous n'étions pas capables de le dominer, et c'est vers notre Seigneur que nous retournerons. Louange à Allah, louange à Allah, louange à Allah. Allah est le Plus Grand, Allah est le Plus Grand, Allah est le Plus Grand. Gloire à Toi, ô Allah ! Je me suis fait du tort à moi-même, pardonne-moi donc, car nul autre que Toi ne pardonne les péchés.",
      ur: "اللہ کے نام کے ساتھ، اور سب تعریف اللہ کے لیے ہے۔ پاک ہے وہ ذات جس نے اسے ہمارے بس میں کر دیا، حالانکہ ہم اسے قابو میں لانے والے نہ تھے، اور بے شک ہم اپنے رب ہی کی طرف لوٹنے والے ہیں۔ سب تعریف اللہ کے لیے ہے، سب تعریف اللہ کے لیے ہے، سب تعریف اللہ کے لیے ہے۔ اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے۔ اے اللہ! تو پاک ہے، بے شک میں نے اپنی جان پر ظلم کیا، پس مجھے بخش دے، کیونکہ تیرے سوا کوئی گناہوں کو نہیں بخشتا۔",
    },
    source: { en: "Abu Dawud · Tirmidhi", fr: "Abou Dawoud · Tirmidhi", ur: "ابو داؤد · ترمذی" },
  },
  "at-dawn": {
    title: {
      en: "At dawn on a journey",
      fr: "À l'aube en voyage",
      ur: "سفر میں سحر کے وقت کی دعا",
    },
    occasion: {
      en: "At the end of the night while travelling",
      fr: "À la fin de la nuit, en voyage",
      ur: "سفر میں جب سحر کا وقت ہو",
    },
    arabic: [
      "سَمَّعَ سَامِعٌ بِحَمْدِ الِلَّهِ، وَحُسْنِ بَلَائِهِ عَلَيْنَا، رَبَّنَا صَاحِبْنَا، وَأَفْضِلْ عَلَيْنَا، عَائِذًا بِالِلَّهِ مِنَ النَّارِ",
    ],
    translations: {
      en: "Let whoever hears bear witness to our praise of Allah and His goodness towards us. Our Lord, be our companion and show us Your favour. I seek refuge in Allah from the Fire.",
      fr: "Que celui qui entend témoigne de notre louange à Allah et de Ses bienfaits envers nous. Notre Seigneur, accompagne-nous et accorde-nous Ta faveur. Je cherche refuge auprès d'Allah contre le Feu.",
      ur: "سننے والے نے اللہ کی حمد اور ہم پر اس کے اچھے انعام کو سن لیا۔ اے ہمارے رب! ہمارا ساتھی بن جا اور ہم پر فضل فرما۔ میں آگ سے اللہ کی پناہ مانگتا ہوں۔",
    },
    source: { en: "Sahih Muslim", fr: "Sahih Muslim", ur: "صحیح مسلم" },
  },
  stopping: {
    title: { en: "Stopping on the way", fr: "Lors d'une halte", ur: "پڑاؤ کی دعا" },
    occasion: {
      en: "When you stop to rest somewhere",
      fr: "En s'arrêtant quelque part pour se reposer",
      ur: "جب سفر میں کسی جگہ ٹھہریں",
    },
    arabic: ["أَعُوذُ بِكَلِمَاتِ الِلَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ"],
    translations: {
      en: "I take refuge in Allah's perfect words from the evil that He has created.",
      fr: "Je cherche refuge dans les paroles parfaites d'Allah contre le mal de ce qu'Il a créé.",
      ur: "میں اللہ کے کامل کلمات کی پناہ میں آتا ہوں اس کی مخلوق کے شر سے۔",
    },
    source: { en: "Sahih Muslim", fr: "Sahih Muslim", ur: "صحیح مسلم" },
  },
  "entering-town": {
    title: {
      en: "Entering a town",
      fr: "En entrant dans une ville",
      ur: "بستی میں داخل ہونے کی دعا",
    },
    occasion: {
      en: "When the town you are heading for comes into view",
      fr: "Quand la ville apparaît au loin",
      ur: "جب کوئی بستی یا شہر نظر آئے",
    },
    arabic: [
      "اللَّهُمَّ رَبَّ السَّمَوَاتِ السَّبْعِ وَمَا أَظْلَلْنَ، وَرَبَّ الْأَرَضِينَ السَّبْعِ وَمَا أَقْلَلْنَ، وَرَبَّ الشَّيَاطِينِ وَمَا أَضْلَلْنَ، وَرَبَّ الرِّيَاحِ وَمَا ذَرَيْنَ، أَسْأَلُكَ خَيْرَ هَذِهِ الْقَرْيَةِ، وَخَيْرَ أَهْلِهَا، وَخَيْرَ مَا فِيهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا، وَشَرِّ أَهْلِهَا، وَشَرِّ مَا فِيهَا",
    ],
    translations: {
      en: "O Allah, Lord of the seven heavens and all they cover, Lord of the seven earths and all they carry, Lord of the devils and all they mislead, Lord of the winds and all they scatter, I ask You for the good of this town, the good of its people and the good of all that is in it, and I seek refuge in You from its evil, the evil of its people and the evil of all that is in it.",
      fr: "Ô Allah, Seigneur des sept cieux et de ce qu'ils couvrent, Seigneur des sept terres et de ce qu'elles portent, Seigneur des démons et de ceux qu'ils égarent, Seigneur des vents et de ce qu'ils dispersent, je Te demande le bien de cette cité, le bien de ses habitants et le bien de ce qu'elle contient, et je cherche refuge auprès de Toi contre son mal, le mal de ses habitants et le mal de ce qu'elle contient.",
      ur: "اے اللہ! ساتوں آسمانوں کے رب اور ان سب چیزوں کے جن پر وہ سایہ کیے ہوئے ہیں، ساتوں زمینوں کے رب اور ان سب چیزوں کے جنہیں وہ اٹھائے ہوئے ہیں، شیطانوں کے رب اور ان سب کے جنہیں انہوں نے گمراہ کیا، ہواؤں کے رب اور ان سب چیزوں کے جنہیں وہ اڑاتی ہیں! میں تجھ سے اس بستی کی بھلائی، اس کے رہنے والوں کی بھلائی اور جو کچھ اس میں ہے اس کی بھلائی مانگتا ہوں، اور اس کے شر سے، اس کے رہنے والوں کے شر سے اور جو کچھ اس میں ہے اس کے شر سے تیری پناہ مانگتا ہوں۔",
    },
    source: { en: "al-Hakim · an-Nasa'i", fr: "al-Hakim · an-Nasa'i", ur: "مستدرک حاکم · نسائی" },
  },
  "homeward-heights": {
    title: { en: "On the way home", fr: "Sur la route du retour", ur: "واپسی کے سفر کا ذکر" },
    occasion: {
      en: "On every rise, after magnifying Allah three times",
      fr: "Sur chaque hauteur, après avoir proclamé trois fois la grandeur d'Allah",
      ur: "ہر بلندی پر تین بار تکبیر کہنے کے بعد",
    },
    arabic: [
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ، صَدَقَ اللَّهُ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ",
    ],
    translations: {
      en: "None has the right to be worshipped except Allah, alone, without partner. To Him belong all sovereignty and praise, and He has power over all things. We return, repenting, worshipping, and praising our Lord. Allah fulfilled His promise, aided His servant, and alone defeated the allied forces.",
      fr: "Nul ne mérite d'être adoré sauf Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose. Nous revenons, repentants, adorateurs, louant notre Seigneur. Allah a tenu Sa promesse, secouru Son serviteur et vaincu à Lui seul les coalisés.",
      ur: "اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کے لیے سب تعریف ہے، اور وہ ہر چیز پر قادر ہے۔ ہم لوٹنے والے ہیں، توبہ کرنے والے ہیں، عبادت کرنے والے ہیں، اور اپنے رب ہی کی حمد کرنے والے ہیں۔ اللہ نے اپنا وعدہ سچا کر دکھایا، اپنے بندے کی مدد کی، اور اکیلے ہی تمام لشکروں کو شکست دی۔",
    },
    source: {
      en: "Sahih al-Bukhari · Sahih Muslim",
      fr: "Sahih al-Boukhari · Sahih Muslim",
      ur: "صحیح بخاری · صحیح مسلم",
    },
  },
  "farewell-provision": {
    title: {
      en: "Farewell: a parting prayer",
      fr: "Adieu : une invocation",
      ur: "مسافر کے لیے دعا",
    },
    occasion: {
      en: "Also said to someone who is leaving",
      fr: "À dire aussi à celui qui part",
      ur: "رخصت کرتے وقت یہ بھی کہیں",
    },
    arabic: ["زَوَّدَكَ اللَّهُ التَّقْوَى، وَغَفَرَ ذَنْبَكَ، وَيَسَّرَ لَكَ الْخَيْرَ حَيْثُ مَا كُنْتَ"],
    translations: {
      en: "May Allah give you piety as your provision, forgive your sin, and make good easy for you wherever you are.",
      fr: "Qu'Allah te donne la piété pour provision, qu'Il pardonne ton péché et qu'Il te facilite le bien où que tu sois.",
      ur: "اللہ تجھے تقویٰ کا توشہ عطا فرمائے، تیرے گناہ بخش دے، اور تو جہاں کہیں بھی ہو تیرے لیے بھلائی آسان کر دے۔",
    },
    source: { en: "Tirmidhi", fr: "Tirmidhi", ur: "ترمذی" },
  },
  "travellers-farewell": {
    title: { en: "The traveller's goodbye", fr: "L'adieu du voyageur", ur: "مسافر کی طرف سے دعا" },
    occasion: {
      en: "Said by the traveller to those staying behind",
      fr: "Dit par le voyageur à ceux qui restent",
      ur: "جب مسافر گھر والوں سے رخصت ہو",
    },
    arabic: ["أَسْتَوْدِعُكُمُ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ"],
    translations: {
      en: "I entrust you to Allah, whose trusts are never lost.",
      fr: "Je vous confie à Allah, Celui dont les dépôts ne se perdent jamais.",
      ur: "میں تمہیں اللہ کے سپرد کرتا ہوں، جس کے سپرد کی ہوئی چیزیں ضائع نہیں ہوتیں۔",
    },
    source: { en: "Ahmad · Ibn Majah", fr: "Ahmad · Ibn Majah", ur: "مسند احمد · ابن ماجہ" },
  },
  "entering-market": {
    title: { en: "Entering the market", fr: "En entrant au marché", ur: "بازار میں داخل ہونے کی دعا" },
    occasion: {
      en: "When you walk into a market or bazaar",
      fr: "En entrant dans un marché ou un souk",
      ur: "جب بازار میں داخل ہوں",
    },
    arabic: [
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ،",
      "يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    ],
    translations: {
      en: "None has the right to be worshipped except Allah, alone, without partner. To Him belong all sovereignty and praise. He gives life and causes death, and He is living and does not die. In His hand is all good, and He has power over all things.",
      fr: "Nul ne mérite d'être adoré sauf Allah, Seul, sans associé. À Lui la royauté, à Lui la louange. Il donne la vie et donne la mort, et Il vit et ne meurt pas. Dans Sa main est tout bien, et Il est capable de toute chose.",
      ur: "اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کے لیے سب تعریف ہے۔ وہی زندگی دیتا اور موت دیتا ہے، اور وہ زندہ ہے، کبھی نہیں مرے گا۔ ہر بھلائی اس کے ہاتھ میں ہے، اور وہ ہر چیز پر قادر ہے۔",
    },
    source: { en: "Hisn al-Muslim", fr: "Hisn al-Muslim", ur: "حصن المسلم" },
  },
  "mount-stumble": {
    title: { en: "When the ride stumbles", fr: "Quand la monture trébuche", ur: "سواری ٹھوکر کھا جائے" },
    occasion: {
      en: "When your vehicle jolts or stumbles",
      fr: "Quand le véhicule cahote ou trébuche",
      ur: "جب سواری ٹھوکر کھا جائے",
    },
    arabic: ["بِسْمِ الِلَّهِ"],
    translations: {
      en: "In the name of Allah.",
      fr: "Au nom d'Allah.",
      ur: "اللہ کے نام کے ساتھ۔",
    },
    source: { en: "Hisn al-Muslim", fr: "Hisn al-Muslim", ur: "حصن المسلم" },
  },
  "travelling-glorification": {
    title: { en: "On climbs and descents", fr: "Montées et descentes", ur: "چڑھائی اور اترائی کا ذکر" },
    occasion: {
      en: "Going up a rise, magnify Allah; coming down, glorify Him",
      fr: "En montant, proclame la grandeur d'Allah ; en descendant, glorifie-Le",
      ur: "اوپر چڑھتے وقت اللہ اکبر کہیں، نیچے اترتے وقت سبحان اللہ کہیں",
    },
    arabic: ["اللَّهُ أَكْبَرُ", "سُبْحَانَ الِلَّهِ"],
    translations: {
      en: "Going up we say: Allah is the Greatest. Coming down we say: Glory be to Allah.",
      fr: "En montant nous disons : Allah est le Plus Grand. En descendant nous disons : Gloire à Allah.",
      ur: "اوپر چڑھتے وقت کہتے ہیں: اللہ سب سے بڑا ہے۔ نیچے اترتے وقت کہتے ہیں: اللہ پاک ہے۔",
    },
    source: { en: "Sahih Muslim", fr: "Sahih Muslim", ur: "صحیح مسلم" },
  },
  "throne-verse": {
    title: { en: "The Throne Verse", fr: "Le verset du Trône", ur: "آیت الکرسی" },
    arabic: [
      "أَعُوذُ بِالِلَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
      "﴿اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَّهُ مَا فِي السَّمَوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَوَاتِ وَالْأَرْضَ وَلَا يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾",
    ],
    translations: {
      en: "I seek refuge in Allah from Satan, the rejected. Allah, there is no deity except Him, the Ever-Living, the Sustainer of all. Neither drowsiness nor sleep overtakes Him. Everything in the heavens and on the earth belongs to Him. Who can intercede with Him except by His permission? He knows what lies before people and what lies beyond them, while they grasp nothing of His knowledge except what He wills. His Throne extends over the heavens and the earth, and preserving them does not tire Him. He is the Most High, the Magnificent.",
      fr: "Je cherche refuge auprès d'Allah contre Satan le maudit. Allah ! Nulle divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui appartient tout ce qui est dans les cieux et sur la terre. Qui peut intercéder auprès de Lui sans Sa permission ? Il connaît leur passé et leur futur, et de Sa science ils n'embrassent que ce qu'Il veut. Son Trône déborde les cieux et la terre, dont la garde ne Lui coûte aucune peine. Et Il est le Très Haut, le Très Grand.",
      ur: "میں شیطان مردود سے اللہ کی پناہ مانگتا ہوں۔ اللہ، اس کے سوا کوئی معبود نہیں، وہ ہمیشہ زندہ رہنے والا، سب کو قائم رکھنے والا ہے۔ اسے نہ اونگھ آتی ہے نہ نیند۔ جو کچھ آسمانوں میں ہے اور جو کچھ زمین میں ہے سب اسی کا ہے۔ کون ہے جو اس کی اجازت کے بغیر اس کے حضور سفارش کر سکے؟ وہ جانتا ہے جو کچھ لوگوں کے سامنے ہے اور جو کچھ ان کے پیچھے ہے، اور وہ اس کے علم میں سے کسی چیز کا احاطہ نہیں کر سکتے مگر جتنا وہ چاہے۔ اس کی کرسی آسمانوں اور زمین پر چھائی ہوئی ہے، اور ان دونوں کی حفاظت اسے تھکاتی نہیں، اور وہی بلند مرتبہ، عظمت والا ہے۔",
    },
    source: {
      en: "Quran 2:255 · al-Hakim",
      fr: "Coran 2:255 · al-Hakim",
      ur: "قرآن ۲:۲۵۵ · مستدرک حاکم",
    },
  },
  "three-surahs": {
    title: {
      en: "The three protecting surahs",
      fr: "Les trois sourates protectrices",
      ur: "تین قل",
    },
    arabic: [
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      "﴿قُلْ هُوَ اللَّهُ أَحَدٌ",
      "اللَّهُ الصَّمَدُ",
      "لَمْ يَلِدْ وَلَمْ يُولَدْ",
      "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾",
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      "﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
      "مِن شَرِّ مَا خَلَقَ",
      "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
      "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
      "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾",
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      "﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
      "مَلِكِ النَّاسِ",
      "إِلَهِ النَّاسِ",
      "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
      "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
      "مِنَ الْجِنَّةِ وَ النَّاسِ﴾",
    ],
    translations: {
      en: "In the name of Allah, the Most Compassionate, the Most Merciful. Say: He is Allah, the One. Allah, the One on whom all depend. He neither begets nor was born. Nothing is comparable to Him. In the name of Allah, the Most Compassionate, the Most Merciful. Say: I seek refuge in the Lord of daybreak, from the evil of what He created, from the evil of darkness when it settles, from the evil of those who blow upon knots, and from the evil of an envier when he envies. In the name of Allah, the Most Compassionate, the Most Merciful. Say: I seek refuge in the Lord of humankind, the King of humankind, the God of humankind, from the evil of the retreating whisperer, who whispers into people's hearts, whether from the jinn or humankind.",
      fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux. Dis : Il est Allah, Unique. Allah, le Seul à être imploré. Il n'a jamais engendré et n'a pas été engendré. Et nul n'est égal à Lui. Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux. Dis : Je cherche protection auprès du Seigneur de l'aube naissante, contre le mal de ce qu'Il a créé, contre le mal de l'obscurité quand elle s'étend, contre le mal de celles qui soufflent sur les nœuds, et contre le mal de l'envieux quand il envie. Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux. Dis : Je cherche protection auprès du Seigneur des hommes, le Souverain des hommes, le Dieu des hommes, contre le mal du mauvais conseiller furtif, qui souffle le mal dans les poitrines des hommes, qu'il soit des djinns ou des hommes.",
      ur: "اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے۔ کہہ دیجیے: وہ اللہ ایک ہے۔ اللہ بے نیاز ہے۔ نہ اس کی کوئی اولاد ہے اور نہ وہ کسی کی اولاد ہے۔ اور کوئی اس کا ہمسر نہیں۔ اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے۔ کہہ دیجیے: میں صبح کے رب کی پناہ مانگتا ہوں، ہر اس چیز کے شر سے جو اس نے پیدا کی، اور اندھیری رات کے شر سے جب وہ چھا جائے، اور گرہوں میں پھونکنے والیوں کے شر سے، اور حسد کرنے والے کے شر سے جب وہ حسد کرے۔ اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے۔ کہہ دیجیے: میں لوگوں کے رب کی پناہ مانگتا ہوں، لوگوں کے بادشاہ کی، لوگوں کے معبود کی، وسوسہ ڈال کر پیچھے ہٹ جانے والے کے شر سے، جو لوگوں کے سینوں میں وسوسے ڈالتا ہے، خواہ وہ جنوں میں سے ہو یا انسانوں میں سے۔",
    },
    source: {
      en: "Quran 112–114 · Abu Dawud · Tirmidhi",
      fr: "Coran 112–114 · Abou Dawoud · Tirmidhi",
      ur: "قرآن ۱۱۲–۱۱۴ · ابو داؤد · ترمذی",
    },
    times: 3,
  },
  "morning-kingdom": {
    title: { en: "The morning has come", fr: "Nous voici au matin", ur: "صبح کی دعا" },
    arabic: [
      "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ،",
      "رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ،",
      "رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ،",
      "رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    ],
    translations: {
      en: "We have entered the morning, and all sovereignty belongs to Allah. All praise is for Allah. None has the right to be worshipped except Allah alone, without partner. To Him belong all sovereignty and praise, and He has power over all things. My Lord, I ask You for the good of this day and what follows it. I seek refuge in You from the evil of this day and what follows it. My Lord, I seek refuge in You from laziness and the evils of old age. My Lord, I seek refuge in You from punishment in the Fire and punishment in the grave.",
      fr: "Nous voici au matin, et la royauté appartient à Allah. Louange à Allah. Nul ne mérite d'être adoré sauf Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose. Seigneur, je Te demande le bien de ce jour et le bien de ce qui le suit, et je cherche refuge auprès de Toi contre le mal de ce jour et le mal de ce qui le suit. Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse. Seigneur, je cherche refuge auprès de Toi contre un châtiment dans le Feu et un châtiment dans la tombe.",
      ur: "ہم نے صبح کی اور اللہ کی ساری بادشاہی نے صبح کی، اور سب تعریف اللہ کے لیے ہے۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کے لیے سب تعریف ہے، اور وہ ہر چیز پر قادر ہے۔ اے میرے رب! میں تجھ سے اس دن کی بھلائی اور اس کے بعد کی بھلائی مانگتا ہوں، اور اس دن کے شر اور اس کے بعد کے شر سے تیری پناہ مانگتا ہوں۔ اے میرے رب! میں سستی اور بڑھاپے کی برائی سے تیری پناہ مانگتا ہوں۔ اے میرے رب! میں آگ کے عذاب اور قبر کے عذاب سے تیری پناہ مانگتا ہوں۔",
    },
    source: { en: "Sahih Muslim", fr: "Sahih Muslim", ur: "صحیح مسلم" },
  },
  "evening-kingdom": {
    title: { en: "The evening has come", fr: "Nous voici au soir", ur: "شام کی دعا" },
    arabic: [
      "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ،",
      "رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا،",
      "رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ،",
      "رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    ],
    translations: {
      en: "We have entered the evening, and all sovereignty belongs to Allah. All praise is for Allah. None has the right to be worshipped except Allah alone, without partner. To Him belong all sovereignty and praise, and He has power over all things. My Lord, I ask You for the good of this night and what follows it. I seek refuge in You from the evil of this night and what follows it. My Lord, I seek refuge in You from laziness and the evils of old age. My Lord, I seek refuge in You from punishment in the Fire and punishment in the grave.",
      fr: "Nous voici au soir, et la royauté appartient à Allah. Louange à Allah. Nul ne mérite d'être adoré sauf Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose. Seigneur, je Te demande le bien de cette nuit et le bien de ce qui la suit, et je cherche refuge auprès de Toi contre le mal de cette nuit et le mal de ce qui la suit. Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse. Seigneur, je cherche refuge auprès de Toi contre un châtiment dans le Feu et un châtiment dans la tombe.",
      ur: "ہم نے شام کی اور اللہ کی ساری بادشاہی نے شام کی، اور سب تعریف اللہ کے لیے ہے۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کے لیے سب تعریف ہے، اور وہ ہر چیز پر قادر ہے۔ اے میرے رب! میں تجھ سے اس رات کی بھلائی اور اس کے بعد کی بھلائی مانگتا ہوں، اور اس رات کے شر اور اس کے بعد کے شر سے تیری پناہ مانگتا ہوں۔ اے میرے رب! میں سستی اور بڑھاپے کی برائی سے تیری پناہ مانگتا ہوں۔ اے میرے رب! میں آگ کے عذاب اور قبر کے عذاب سے تیری پناہ مانگتا ہوں۔",
    },
    source: { en: "Sahih Muslim", fr: "Sahih Muslim", ur: "صحیح مسلم" },
  },
  "morning-by-you": {
    title: {
      en: "By You we enter the morning",
      fr: "Par Toi nous atteignons le matin",
      ur: "تیری ہی مدد سے صبح",
    },
    arabic: ["اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ"],
    translations: {
      en: "O Allah, by You we enter the morning, and by You we enter the evening. By You we live and by You we die, and to You is the resurrection.",
      fr: "Ô Allah, c'est par Toi que nous atteignons le matin et par Toi que nous atteignons le soir, par Toi que nous vivons et par Toi que nous mourons, et c'est vers Toi que sera la résurrection.",
      ur: "اے اللہ! تیری ہی مدد سے ہم نے صبح کی اور تیری ہی مدد سے ہم نے شام کی، تیرے ہی نام پر ہم جیتے ہیں اور تیرے ہی نام پر ہم مرتے ہیں، اور تیری ہی طرف اٹھ کر جانا ہے۔",
    },
    source: { en: "Tirmidhi", fr: "Tirmidhi", ur: "ترمذی" },
  },
  "evening-by-you": {
    title: {
      en: "By You we enter the evening",
      fr: "Par Toi nous atteignons le soir",
      ur: "تیری ہی مدد سے شام",
    },
    arabic: ["اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ"],
    translations: {
      en: "O Allah, by You we enter the evening, and by You we enter the morning. By You we live and by You we die, and to You is our return.",
      fr: "Ô Allah, c'est par Toi que nous atteignons le soir et par Toi que nous atteignons le matin, par Toi que nous vivons et par Toi que nous mourons, et c'est vers Toi que sera le retour.",
      ur: "اے اللہ! تیری ہی مدد سے ہم نے شام کی اور تیری ہی مدد سے ہم نے صبح کی، تیرے ہی نام پر ہم جیتے ہیں اور تیرے ہی نام پر ہم مرتے ہیں، اور تیری ہی طرف لوٹ کر جانا ہے۔",
    },
    source: { en: "Tirmidhi", fr: "Tirmidhi", ur: "ترمذی" },
  },
  "best-forgiveness": {
    title: {
      en: "The best plea for forgiveness",
      fr: "La meilleure demande de pardon",
      ur: "سید الاستغفار",
    },
    arabic: [
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    ],
    translations: {
      en: "O Allah, You are my Lord; none has the right to be worshipped except You. You created me and I am Your servant, and I keep to Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins except You.",
      fr: "Ô Allah, Tu es mon Seigneur, nul ne mérite d'être adoré sauf Toi. Tu m'as créé et je suis Ton serviteur, et je reste fidèle à Ton pacte et à Ta promesse autant que je le peux. Je cherche refuge auprès de Toi contre le mal que j'ai commis. Je reconnais Ton bienfait envers moi et je reconnais mon péché. Pardonne-moi donc, car nul autre que Toi ne pardonne les péchés.",
      ur: "اے اللہ! تو ہی میرا رب ہے، تیرے سوا کوئی معبود نہیں۔ تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور میں اپنی طاقت کے مطابق تیرے عہد اور وعدے پر قائم ہوں۔ میں اپنے کیے کے شر سے تیری پناہ مانگتا ہوں۔ میں اپنے اوپر تیری نعمت کا اقرار کرتا ہوں اور اپنے گناہ کا اعتراف کرتا ہوں، پس مجھے بخش دے، کیونکہ تیرے سوا کوئی گناہوں کو نہیں بخشتا۔",
    },
    source: { en: "Sahih al-Bukhari", fr: "Sahih al-Boukhari", ur: "صحیح بخاری" },
  },
  "morning-witness": {
    title: { en: "Bearing witness", fr: "Le témoignage", ur: "گواہی کی دعا" },
    arabic: [
      "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتِكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
    ],
    translations: {
      en: "O Allah, I have entered the morning, and I call You, the bearers of Your Throne, Your angels, and all Your creation to witness that You are Allah. None has the right to be worshipped except You alone, without partner, and Muhammad is Your servant and messenger.",
      fr: "Ô Allah, en ce matin je Te prends à témoin, ainsi que les porteurs de Ton Trône, Tes anges et toute Ta création, que Tu es Allah, que nul ne mérite d'être adoré sauf Toi, Seul, sans associé, et que Muhammad est Ton serviteur et Ton messager.",
      ur: "اے اللہ! میں نے صبح کی، میں تجھے گواہ بناتا ہوں، اور تیرے عرش کے اٹھانے والوں، تیرے فرشتوں اور تیری تمام مخلوق کو گواہ بناتا ہوں کہ تو ہی اللہ ہے، تیرے سوا کوئی معبود نہیں، تو اکیلا ہے، تیرا کوئی شریک نہیں، اور محمد صلی اللہ علیہ وسلم تیرے بندے اور تیرے رسول ہیں۔",
    },
    source: { en: "Abu Dawud", fr: "Abou Dawoud", ur: "ابو داؤد" },
    times: 4,
  },
  "evening-witness": {
    title: { en: "Bearing witness", fr: "Le témoignage", ur: "گواہی کی دعا" },
    arabic: [
      "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتِكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
    ],
    translations: {
      en: "O Allah, I have entered the evening, and I call You, the bearers of Your Throne, Your angels, and all Your creation to witness that You are Allah. None has the right to be worshipped except You alone, without partner, and Muhammad is Your servant and messenger.",
      fr: "Ô Allah, en ce soir je Te prends à témoin, ainsi que les porteurs de Ton Trône, Tes anges et toute Ta création, que Tu es Allah, que nul ne mérite d'être adoré sauf Toi, Seul, sans associé, et que Muhammad est Ton serviteur et Ton messager.",
      ur: "اے اللہ! میں نے شام کی، میں تجھے گواہ بناتا ہوں، اور تیرے عرش کے اٹھانے والوں، تیرے فرشتوں اور تیری تمام مخلوق کو گواہ بناتا ہوں کہ تو ہی اللہ ہے، تیرے سوا کوئی معبود نہیں، تو اکیلا ہے، تیرا کوئی شریک نہیں، اور محمد صلی اللہ علیہ وسلم تیرے بندے اور تیرے رسول ہیں۔",
    },
    source: { en: "Abu Dawud", fr: "Abou Dawoud", ur: "ابو داؤد" },
    times: 4,
  },
  "morning-gratitude": {
    title: {
      en: "Thanks for every blessing",
      fr: "Gratitude pour chaque bienfait",
      ur: "شکر کی دعا",
    },
    arabic: ["اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ"],
    translations: {
      en: "O Allah, whatever blessing has come to me or to any of Your creation this morning is from You alone, without partner. To You belongs all praise, and to You belongs all thanks.",
      fr: "Ô Allah, tout bienfait qui m'est parvenu ce matin, à moi ou à l'une de Tes créatures, vient de Toi Seul, sans associé. À Toi la louange et à Toi la gratitude.",
      ur: "اے اللہ! اس صبح جو بھی نعمت مجھے یا تیری مخلوق میں سے کسی کو ملی ہے وہ صرف تیری ہی طرف سے ہے، تو اکیلا ہے، تیرا کوئی شریک نہیں۔ پس تیرے ہی لیے سب تعریف ہے اور تیرا ہی شکر ہے۔",
    },
    source: { en: "Abu Dawud", fr: "Abou Dawoud", ur: "ابو داؤد" },
  },
  "evening-gratitude": {
    title: {
      en: "Thanks for every blessing",
      fr: "Gratitude pour chaque bienfait",
      ur: "شکر کی دعا",
    },
    arabic: ["اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ"],
    translations: {
      en: "O Allah, whatever blessing has come to me or to any of Your creation this evening is from You alone, without partner. To You belongs all praise, and to You belongs all thanks.",
      fr: "Ô Allah, tout bienfait qui m'est parvenu ce soir, à moi ou à l'une de Tes créatures, vient de Toi Seul, sans associé. À Toi la louange et à Toi la gratitude.",
      ur: "اے اللہ! اس شام جو بھی نعمت مجھے یا تیری مخلوق میں سے کسی کو ملی ہے وہ صرف تیری ہی طرف سے ہے، تو اکیلا ہے، تیرا کوئی شریک نہیں۔ پس تیرے ہی لیے سب تعریف ہے اور تیرا ہی شکر ہے۔",
    },
    source: { en: "Abu Dawud", fr: "Abou Dawoud", ur: "ابو داؤد" },
  },
  health: {
    title: {
      en: "Health of body, hearing and sight",
      fr: "La santé du corps, de l'ouïe et de la vue",
      ur: "بدن کی عافیت کی دعا",
    },
    arabic: [
      "اللَّهُمَّ عَافِنِي فِي بَدَنِي،",
      "اللَّهُمَّ عَافِنِي فِي سَمْعِي،",
      "اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ",
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ",
    ],
    translations: {
      en: "O Allah, grant my body health, O Allah, grant my hearing health, O Allah, grant my sight health. None has the right to be worshipped except You. O Allah, I take refuge with You from disbelief and poverty, and I take refuge with You from the punishment of the grave. None has the right to be worshipped except You.",
      fr: "Ô Allah, accorde la santé à mon corps. Ô Allah, accorde la santé à mon ouïe. Ô Allah, accorde la santé à ma vue. Nul ne mérite d'être adoré sauf Toi. Ô Allah, je cherche refuge auprès de Toi contre la mécréance et la pauvreté, et je cherche refuge auprès de Toi contre le châtiment de la tombe. Nul ne mérite d'être adoré sauf Toi.",
      ur: "اے اللہ! میرے بدن میں عافیت دے۔ اے اللہ! میری سماعت میں عافیت دے۔ اے اللہ! میری بصارت میں عافیت دے۔ تیرے سوا کوئی معبود نہیں۔ اے اللہ! میں کفر اور فقر سے تیری پناہ مانگتا ہوں، اور قبر کے عذاب سے تیری پناہ مانگتا ہوں۔ تیرے سوا کوئی معبود نہیں۔",
    },
    source: { en: "Abu Dawud · Ahmad", fr: "Abou Dawoud · Ahmad", ur: "ابو داؤد · مسند احمد" },
    times: 3,
  },
  "allah-suffices": {
    title: { en: "Allah is enough for me", fr: "Allah me suffit", ur: "اللہ مجھے کافی ہے" },
    arabic: ["حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ"],
    translations: {
      en: "Allah is enough for me. None has the right to be worshipped except Him. In Him I place my trust, and He is the Lord of the mighty Throne.",
      fr: "Allah me suffit. Nul ne mérite d'être adoré sauf Lui. C'est en Lui que je place ma confiance, et Il est le Seigneur du Trône immense.",
      ur: "مجھے اللہ ہی کافی ہے، اس کے سوا کوئی معبود نہیں، اسی پر میں نے بھروسا کیا، اور وہی عرشِ عظیم کا رب ہے۔",
    },
    source: {
      en: "Quran 9:129 · Abu Dawud",
      fr: "Coran 9:129 · Abou Dawoud",
      ur: "قرآن ۹:۱۲۹ · ابو داؤد",
    },
    times: 7,
  },
  "pardon-and-protection": {
    title: {
      en: "Pardon and protection",
      fr: "Le pardon et la protection",
      ur: "عفو و عافیت کی دعا",
    },
    arabic: [
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ،",
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ: فِي دِينِي وَدُنْيَايَ وَأَهْلِي، وَمَالِي،",
      "اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي،",
      "اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",
    ],
    translations: {
      en: "O Allah, I ask You for pardon and well-being in this life and the next. O Allah, I ask You for pardon and well-being in my religion, my worldly affairs, my family and my wealth. O Allah, cover my faults and calm my fears. O Allah, guard me from in front and from behind, on my right and on my left, and from above, and I seek refuge in Your greatness from being struck down from beneath.",
      fr: "Ô Allah, je Te demande le pardon et le salut dans ce monde et dans l'au-delà. Ô Allah, je Te demande le pardon et le salut dans ma religion, ma vie d'ici-bas, ma famille et mes biens. Ô Allah, couvre mes défauts et apaise mes craintes. Ô Allah, protège-moi par-devant et par-derrière, à ma droite et à ma gauche, et au-dessus de moi, et je cherche refuge dans Ta grandeur contre le fait d'être englouti par-dessous.",
      ur: "اے اللہ! میں تجھ سے دنیا اور آخرت میں معافی اور عافیت مانگتا ہوں۔ اے اللہ! میں تجھ سے اپنے دین، اپنی دنیا، اپنے اہل و عیال اور اپنے مال میں معافی اور عافیت مانگتا ہوں۔ اے اللہ! میرے عیبوں پر پردہ ڈال دے اور میری گھبراہٹوں کو امن سے بدل دے۔ اے اللہ! میری حفاظت فرما میرے آگے سے، میرے پیچھے سے، میرے دائیں سے، میرے بائیں سے اور میرے اوپر سے، اور میں تیری عظمت کی پناہ مانگتا ہوں اس سے کہ نیچے سے اچانک ہلاک کر دیا جاؤں۔",
    },
    source: {
      en: "Abu Dawud · Ibn Majah",
      fr: "Abou Dawoud · Ibn Majah",
      ur: "ابو داؤد · ابن ماجہ",
    },
  },
  "evil-of-the-self": {
    title: {
      en: "Refuge from the evil of the self",
      fr: "Refuge contre le mal de l'âme",
      ur: "نفس کے شر سے پناہ",
    },
    arabic: [
      "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشَرَكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
    ],
    translations: {
      en: "O Allah, Knower of the unseen and the seen, Creator of the heavens and the earth, Lord and Sovereign of all things, I bear witness that none has the right to be worshipped except You. I seek refuge in You from the evil of my soul, from the evil of Satan and his call to associate partners with You, and from bringing harm upon myself or upon another Muslim.",
      fr: "Ô Allah, Connaisseur de l'invisible et du visible, Créateur des cieux et de la terre, Seigneur et Souverain de toute chose, j'atteste que nul ne mérite d'être adoré sauf Toi. Je cherche refuge auprès de Toi contre le mal de mon âme, contre le mal de Satan et son appel à T'associer autrui, et contre le fait de me faire du tort à moi-même ou d'en causer à un autre musulman.",
      ur: "اے اللہ! غیب اور حاضر کے جاننے والے، آسمانوں اور زمین کے پیدا کرنے والے، ہر چیز کے رب اور مالک! میں گواہی دیتا ہوں کہ تیرے سوا کوئی معبود نہیں۔ میں اپنے نفس کے شر سے، اور شیطان کے شر اور اس کے شرک سے تیری پناہ مانگتا ہوں، اور اس سے کہ میں اپنی جان پر کوئی برائی کروں یا اسے کسی مسلمان تک پہنچاؤں۔",
    },
    source: { en: "Tirmidhi · Abu Dawud", fr: "Tirmidhi · Abou Dawoud", ur: "ترمذی · ابو داؤد" },
  },
  "nothing-harms": {
    title: {
      en: "In the name of Allah, nothing harms",
      fr: "Au nom d'Allah, rien ne nuit",
      ur: "ہر نقصان سے حفاظت کی دعا",
    },
    arabic: ["بِسْمِ الِلَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ"],
    translations: {
      en: "In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing.",
      fr: "Au nom d'Allah, avec le nom de qui rien ne peut nuire, ni sur terre ni dans le ciel, et Il est l'Audient, l'Omniscient.",
      ur: "اللہ کے نام کے ساتھ، جس کے نام کے ہوتے ہوئے زمین اور آسمان میں کوئی چیز نقصان نہیں پہنچا سکتی، اور وہ خوب سننے والا، خوب جاننے والا ہے۔",
    },
    source: { en: "Abu Dawud · Tirmidhi", fr: "Abou Dawoud · Tirmidhi", ur: "ابو داؤد · ترمذی" },
    times: 3,
  },
  "pleased-with-allah": {
    title: {
      en: "Pleased with Allah as Lord",
      fr: "Satisfait d'Allah comme Seigneur",
      ur: "اللہ کے رب ہونے پر رضا",
    },
    arabic: ["رَضِيتُ بِالِلَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا"],
    translations: {
      en: "I am pleased with Allah as Lord, with Islam as religion, and with Muhammad as Prophet.",
      fr: "Je suis satisfait d'Allah comme Seigneur, de l'islam comme religion et de Muhammad, que la paix et les bénédictions d'Allah soient sur lui, comme Prophète.",
      ur: "میں اللہ کے رب ہونے پر، اسلام کے دین ہونے پر، اور محمد صلی اللہ علیہ وسلم کے نبی ہونے پر راضی ہوں۔",
    },
    source: {
      en: "Ahmad · Abu Dawud · Tirmidhi",
      fr: "Ahmad · Abou Dawoud · Tirmidhi",
      ur: "مسند احمد · ابو داؤد · ترمذی",
    },
    times: 3,
  },
  "ever-living": {
    title: {
      en: "O Ever-Living, set my affairs right",
      fr: "Ô Vivant, réforme toutes mes affaires",
      ur: "یا حی یا قیوم",
    },
    arabic: ["يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِيَ كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ"],
    translations: {
      en: "O Ever-Living, O Sustainer of all, by Your mercy I seek help. Set right all my affairs and do not leave me to myself, even for the blink of an eye.",
      fr: "Ô Vivant, ô Toi qui subsistes par Toi-même, c'est par Ta miséricorde que j'implore secours. Réforme pour moi toutes mes affaires et ne me laisse pas à moi-même, ne serait-ce que le temps d'un clin d'œil.",
      ur: "اے ہمیشہ زندہ رہنے والے، اے سب کو قائم رکھنے والے! میں تیری رحمت کے وسیلے سے فریاد کرتا ہوں، میرے سارے کام درست فرما دے اور مجھے پلک جھپکنے کے برابر بھی میرے نفس کے حوالے نہ کر۔",
    },
    source: { en: "al-Hakim", fr: "al-Hakim", ur: "مستدرک حاکم" },
  },
  "morning-good-of-the-day": {
    title: { en: "The good of this day", fr: "Le bien de ce jour", ur: "آج کے دن کی بھلائی" },
    arabic: [
      "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ،",
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ، وَنَصْرَهُ، وَنُورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ",
    ],
    translations: {
      en: "We have entered the morning, and all sovereignty belongs to Allah, Lord of the worlds. O Allah, I ask You for the good of this day: its success, victory, light, blessing, and guidance. I seek refuge in You from the evil within it and the evil that follows it.",
      fr: "Nous voici au matin, et la royauté appartient à Allah, Seigneur des mondes. Ô Allah, je Te demande le bien de ce jour : sa réussite, son secours, sa lumière, sa bénédiction et sa guidée, et je cherche refuge auprès de Toi contre le mal qu'il contient et le mal de ce qui le suit.",
      ur: "ہم نے صبح کی اور اللہ رب العالمین کی ساری بادشاہی نے صبح کی۔ اے اللہ! میں تجھ سے اس دن کی بھلائی مانگتا ہوں: اس کی فتح، اس کی نصرت، اس کا نور، اس کی برکت اور اس کی ہدایت، اور جو کچھ اس میں ہے اس کے شر سے اور جو اس کے بعد ہے اس کے شر سے تیری پناہ مانگتا ہوں۔",
    },
    source: { en: "Abu Dawud", fr: "Abou Dawoud", ur: "ابو داؤد" },
  },
  "evening-good-of-the-day": {
    title: { en: "The good of this night", fr: "Le bien de cette nuit", ur: "آج کی رات کی بھلائی" },
    arabic: [
      "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ،",
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ: فَتْحَهَا، وَنَصْرَهَا، وَنُورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا",
    ],
    translations: {
      en: "We have entered the evening, and all sovereignty belongs to Allah, Lord of the worlds. O Allah, I ask You for the good of this night: its success, victory, light, blessing, and guidance. I seek refuge in You from the evil within it and the evil that follows it.",
      fr: "Nous voici au soir, et la royauté appartient à Allah, Seigneur des mondes. Ô Allah, je Te demande le bien de cette nuit : sa réussite, son secours, sa lumière, sa bénédiction et sa guidée, et je cherche refuge auprès de Toi contre le mal qu'elle contient et le mal de ce qui la suit.",
      ur: "ہم نے شام کی اور اللہ رب العالمین کی ساری بادشاہی نے شام کی۔ اے اللہ! میں تجھ سے اس رات کی بھلائی مانگتا ہوں: اس کی فتح، اس کی نصرت، اس کا نور، اس کی برکت اور اس کی ہدایت، اور جو کچھ اس میں ہے اس کے شر سے اور جو اس کے بعد ہے اس کے شر سے تیری پناہ مانگتا ہوں۔",
    },
    source: { en: "Abu Dawud", fr: "Abou Dawoud", ur: "ابو داؤد" },
  },
  "morning-way-of-islam": {
    title: { en: "Upon the way of Islam", fr: "Sur la voie de l'islam", ur: "فطرتِ اسلام پر" },
    arabic: [
      "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    ],
    translations: {
      en: "We have entered the morning upon the natural way of Islam, the declaration of sincere faith, the religion of our Prophet Muhammad (may Allah's peace and blessings be upon him), and the faith of our forefather Ibrahim, who was upright, a Muslim, and not among those who associate partners with Allah.",
      fr: "Nous voici au matin sur la nature originelle de l'islam, sur la parole de la sincérité, sur la religion de notre Prophète Muhammad, que la paix et les bénédictions d'Allah soient sur lui, et sur la voie de notre père Ibrahim, qui était pur monothéiste, soumis à Allah, et n'était pas du nombre des associateurs.",
      ur: "ہم نے فطرتِ اسلام پر، کلمۂ اخلاص پر، اپنے نبی محمد صلی اللہ علیہ وسلم کے دین پر، اور اپنے باپ ابراہیم علیہ السلام کی ملت پر صبح کی، جو یکسو مسلمان تھے اور مشرکوں میں سے نہ تھے۔",
    },
    source: { en: "Ahmad", fr: "Ahmad", ur: "مسند احمد" },
  },
  "evening-way-of-islam": {
    title: { en: "Upon the way of Islam", fr: "Sur la voie de l'islam", ur: "فطرتِ اسلام پر" },
    arabic: [
      "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    ],
    translations: {
      en: "We have entered the evening upon the natural way of Islam, the declaration of sincere faith, the religion of our Prophet Muhammad (may Allah's peace and blessings be upon him), and the faith of our forefather Ibrahim, who was upright, a Muslim, and not among those who associate partners with Allah.",
      fr: "Nous voici au soir sur la nature originelle de l'islam, sur la parole de la sincérité, sur la religion de notre Prophète Muhammad, que la paix et les bénédictions d'Allah soient sur lui, et sur la voie de notre père Ibrahim, qui était pur monothéiste, soumis à Allah, et n'était pas du nombre des associateurs.",
      ur: "ہم نے فطرتِ اسلام پر، کلمۂ اخلاص پر، اپنے نبی محمد صلی اللہ علیہ وسلم کے دین پر، اور اپنے باپ ابراہیم علیہ السلام کی ملت پر شام کی، جو یکسو مسلمان تھے اور مشرکوں میں سے نہ تھے۔",
    },
    source: { en: "Ahmad", fr: "Ahmad", ur: "مسند احمد" },
  },
  "glory-and-praise": {
    title: { en: "Glory and praise", fr: "Gloire et louange", ur: "تسبیح و تحمید" },
    arabic: ["سُبْحَانَ الِلَّهِ وَبِحَمْدِهِ"],
    translations: {
      en: "Glory be to Allah, and praise be to Him.",
      fr: "Gloire et louange à Allah.",
      ur: "اللہ پاک ہے اور اسی کی تعریف ہے۔",
    },
    source: { en: "Sahih Muslim", fr: "Sahih Muslim", ur: "صحیح مسلم" },
    times: 100,
  },
  "none-but-allah": {
    title: { en: "None but Allah, alone", fr: "Nul autre qu'Allah, Seul", ur: "کلمۂ توحید" },
    arabic: ["لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"],
    translations: {
      en: "None has the right to be worshipped except Allah, alone, without partner. To Him belong all sovereignty and praise, and He has power over all things.",
      fr: "Nul ne mérite d'être adoré sauf Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose.",
      ur: "اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کے لیے سب تعریف ہے، اور وہ ہر چیز پر قادر ہے۔",
    },
    source: {
      en: "Abu Dawud · Ibn Majah · Ahmad",
      fr: "Abou Dawoud · Ibn Majah · Ahmad",
      ur: "ابو داؤد · ابن ماجہ · مسند احمد",
    },
    times: 10,
  },
  "glory-beyond-count": {
    title: {
      en: "Glory beyond count",
      fr: "Gloire sans mesure",
      ur: "مخلوق کی تعداد کے برابر تسبیح",
    },
    arabic: ["سُبْحَانَ الِلَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ"],
    translations: {
      en: "Glory be to Allah, and praise be to Him, as many times as the number of His creation, as much as pleases Him, as heavy as His Throne, and as much as the ink of His words.",
      fr: "Gloire et louange à Allah, autant que le nombre de Ses créatures, autant qu'il Lui plaît, autant que le poids de Son Trône et autant que l'encre de Ses paroles.",
      ur: "اللہ پاک ہے اور اسی کی تعریف ہے: اس کی مخلوق کی تعداد کے برابر، اس کی اپنی رضا کے برابر، اس کے عرش کے وزن کے برابر، اور اس کے کلمات کی سیاہی کے برابر۔",
    },
    source: { en: "Sahih Muslim", fr: "Sahih Muslim", ur: "صحیح مسلم" },
    times: 3,
  },
  "beneficial-knowledge": {
    title: { en: "Beneficial knowledge", fr: "Une science utile", ur: "نفع بخش علم کی دعا" },
    occasion: {
      en: "After the dawn prayer",
      fr: "Après la prière de l'aube",
      ur: "نمازِ فجر کے بعد",
    },
    arabic: ["اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا"],
    translations: {
      en: "O Allah, I ask You for knowledge that benefits, provision that is good, and deeds that are accepted.",
      fr: "Ô Allah, je Te demande une science utile, une subsistance bonne et pure, et des œuvres agréées.",
      ur: "اے اللہ! میں تجھ سے نفع دینے والا علم، پاکیزہ رزق اور قبول ہونے والا عمل مانگتا ہوں۔",
    },
    source: { en: "Ibn Majah", fr: "Ibn Majah", ur: "ابن ماجہ" },
  },
  "seeking-forgiveness": {
    title: { en: "Seeking forgiveness", fr: "La demande de pardon", ur: "استغفار" },
    arabic: ["أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ"],
    translations: {
      en: "I seek Allah's forgiveness and I turn to Him in repentance.",
      fr: "Je demande pardon à Allah et je me repens à Lui.",
      ur: "میں اللہ سے بخشش مانگتا ہوں اور اسی کی طرف توبہ کرتا ہوں۔",
    },
    source: {
      en: "Sahih al-Bukhari · Sahih Muslim",
      fr: "Sahih al-Boukhari · Sahih Muslim",
      ur: "صحیح بخاری · صحیح مسلم",
    },
    times: 100,
  },
  "perfect-words": {
    title: {
      en: "Refuge in Allah's perfect words",
      fr: "Refuge dans les paroles parfaites d'Allah",
      ur: "اللہ کے کامل کلمات کی پناہ",
    },
    arabic: ["أَعُوذُ بِكَلِمَاتِ الِلَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ"],
    translations: {
      en: "I take refuge in Allah's perfect words from the evil He has created.",
      fr: "Je cherche refuge dans les paroles parfaites d'Allah contre le mal de ce qu'Il a créé.",
      ur: "میں اللہ کے کامل کلمات کی پناہ میں آتا ہوں اس کی مخلوق کے شر سے۔",
    },
    source: { en: "Ahmad · Tirmidhi", fr: "Ahmad · Tirmidhi", ur: "مسند احمد · ترمذی" },
    times: 3,
  },
  "blessings-on-the-prophet": {
    title: { en: "Blessings on the Prophet", fr: "Prière sur le Prophète", ur: "درود شریف" },
    arabic: ["اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ"],
    translations: {
      en: "O Allah, send Your blessings and peace upon our Prophet Muhammad.",
      fr: "Ô Allah, accorde Tes éloges et Ta paix à notre Prophète Muhammad.",
      ur: "اے اللہ! ہمارے نبی محمد پر درود اور سلام نازل فرما۔",
    },
    source: { en: "at-Tabarani", fr: "at-Tabarani", ur: "طبرانی" },
    times: 10,
  },
  talbiyah: {
    title: { en: "Talbiyah", fr: "La Talbiya", ur: "تلبیہ" },
    occasion: {
      en: "From entering ihram until you begin Tawaf",
      fr: "De l'entrée en ihram jusqu'au début du Tawaf",
      ur: "احرام باندھنے سے طواف شروع کرنے تک",
    },
    arabic: ["لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ،", "إِنَّ الْحَمْدَ، وَالنِّعْمَةَ، لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ"],
    translations: {
      en: "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Truly all praise, grace and sovereignty belong to You. You have no partner.",
      fr: "Me voici, ô Allah, me voici. Me voici, Tu n'as aucun associé, me voici. Certes la louange, le bienfait et la royauté T'appartiennent. Tu n'as aucun associé.",
      ur: "میں حاضر ہوں، اے اللہ! میں حاضر ہوں۔ میں حاضر ہوں، تیرا کوئی شریک نہیں، میں حاضر ہوں۔ بے شک سب تعریف اور نعمت تیری ہی ہے اور بادشاہی بھی، تیرا کوئی شریک نہیں۔",
    },
    source: { en: "Bukhari · Muslim", fr: "Boukhari · Muslim", ur: "بخاری · مسلم" },
  },
  "black-stone": {
    title: { en: "At the Black Stone", fr: "À la Pierre noire", ur: "حجرِ اسود پر تکبیر" },
    occasion: {
      en: "Tawaf: each time you reach the Black Stone",
      fr: "Tawaf : chaque fois que l'on arrive à la Pierre noire",
      ur: "طواف: ہر بار جب حجرِ اسود کے سامنے آئیں",
    },
    arabic: ["اللَّهُ أَكْبَرُ"],
    translations: {
      en: "Allah is the Greatest.",
      fr: "Allah est le Plus Grand.",
      ur: "اللہ سب سے بڑا ہے۔",
    },
    source: { en: "Sahih al-Bukhari", fr: "Sahih al-Boukhari", ur: "صحیح بخاری" },
  },
  "yemeni-corner": {
    title: {
      en: "Between the Yemeni Corner and the Black Stone",
      fr: "Entre le coin yéménite et la Pierre noire",
      ur: "رکنِ یمانی اور حجرِ اسود کے درمیان",
    },
    occasion: {
      en: "Tawaf: on this stretch of every round. Elsewhere in Tawaf, make any dua you wish",
      fr: "Tawaf : sur ce tronçon à chaque tour. Ailleurs, invoquez librement",
      ur: "طواف: ہر چکر میں اس حصے پر۔ باقی طواف میں جو دعا چاہیں مانگیں",
    },
    arabic: ["﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾"],
    translations: {
      en: "Our Lord, give us what is good in this world and what is good in the Hereafter, and protect us from the punishment of the Fire.",
      fr: "Notre Seigneur, accorde-nous le bien ici-bas et le bien dans l'au-delà, et préserve-nous du châtiment du Feu.",
      ur: "اے ہمارے رب! ہمیں دنیا میں بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما، اور ہمیں آگ کے عذاب سے بچا۔",
    },
    source: {
      en: "Quran 2:201 · Abu Dawud",
      fr: "Coran 2:201 · Abou Dawoud",
      ur: "قرآن ۲:۲۰۱ · ابو داؤد",
    },
  },
  "maqam-ibrahim": {
    title: { en: "At Maqam Ibrahim", fr: "Au Maqam Ibrahim", ur: "مقامِ ابراہیم پر" },
    occasion: {
      en: "After Tawaf, on the way to pray two rak'ahs behind it",
      fr: "Après le Tawaf, en allant prier deux rak'at derrière lui",
      ur: "طواف کے بعد، اس کے پیچھے دو رکعت پڑھنے جاتے ہوئے",
    },
    arabic: ["﴿وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى﴾"],
    translations: {
      en: "And take the Station of Ibrahim as a place of prayer.",
      fr: "Et prenez la Station d'Ibrahim comme lieu de prière.",
      ur: "اور مقامِ ابراہیم کو نماز کی جگہ بنا لو۔",
    },
    source: {
      en: "Quran 2:125 · Sahih Muslim",
      fr: "Coran 2:125 · Sahih Muslim",
      ur: "قرآن ۲:۱۲۵ · صحیح مسلم",
    },
  },
  "approaching-safa": {
    title: { en: "Approaching Safa", fr: "En approchant de Safa", ur: "صفا کے قریب پہنچ کر" },
    occasion: {
      en: "Sa'i: once, as you come near Safa to begin",
      fr: "Sa'i : une seule fois, en approchant de Safa pour commencer",
      ur: "سعی: ایک بار، جب شروع کرنے کے لیے صفا کے قریب آئیں",
    },
    arabic: ["﴿إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ﴾", "أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ"],
    translations: {
      en: "Indeed, Safa and Marwah are among the symbols of Allah. I begin with what Allah began with.",
      fr: "Certes, Safa et Marwa font partie des rites sacrés d'Allah. Je commence par ce par quoi Allah a commencé.",
      ur: "بے شک صفا اور مروہ اللہ کی نشانیوں میں سے ہیں۔ میں اسی سے شروع کرتا ہوں جس سے اللہ نے شروع کیا۔",
    },
    source: {
      en: "Quran 2:158 · Sahih Muslim",
      fr: "Coran 2:158 · Sahih Muslim",
      ur: "قرآن ۲:۱۵۸ · صحیح مسلم",
    },
  },
  "on-safa-marwah": {
    title: { en: "On Safa and Marwah", fr: "Sur Safa et Marwa", ur: "صفا اور مروہ پر" },
    occasion: {
      en: "Sa'i: facing the Ka'bah on each hill, with your own dua in between",
      fr: "Sa'i : face à la Ka'ba sur chaque colline, avec vos propres invocations entre les répétitions",
      ur: "سعی: ہر پہاڑی پر قبلہ رخ ہو کر، درمیان میں اپنی دعا مانگیں",
    },
    arabic: [
      "لَا إِلَهَ إِلَّا اللَّهُ، اللَّهُ أَكْبَرُ",
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ،",
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ",
    ],
    translations: {
      en: "There is no god worthy of worship except Allah. Allah is the Greatest. There is no god worthy of worship except Allah alone, without partner. To Him belongs all dominion and to Him belongs all praise, and He has power over all things. There is no god worthy of worship except Allah alone. He fulfilled His promise, supported His servant, and defeated the allied forces alone.",
      fr: "Il n'y a de divinité digne d'adoration qu'Allah. Allah est le Plus Grand. Il n'y a de divinité digne d'adoration qu'Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose. Il n'y a de divinité digne d'adoration qu'Allah, Seul. Il a tenu Sa promesse, secouru Son serviteur et vaincu Seul les coalisés.",
      ur: "اللہ کے سوا کوئی معبود نہیں، اللہ سب سے بڑا ہے۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں۔ اسی کی بادشاہی ہے اور اسی کے لیے سب تعریف ہے، اور وہ ہر چیز پر قادر ہے۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے۔ اس نے اپنا وعدہ پورا کیا، اپنے بندے کی مدد فرمائی، اور اکیلے ہی تمام لشکروں کو شکست دی۔",
    },
    source: { en: "Sahih Muslim", fr: "Sahih Muslim", ur: "صحیح مسلم" },
    times: 3,
  },
};
