import { useEffect, useState } from 'react';
import { KITAB_DATA } from '../data/kitabData';
import { RIJAL_DATA } from '../data/rijalData';
import { SURAH_LIST } from '../data/quranData';
import type { HadithGradeKey } from '../data/hadithGradingRefData';
import type { Rijal } from '../types/hadith';

export type CrossLinkEntityType =
  | 'perawi'
  | 'quran'
  | 'kitab'
  | 'darjat'
  | 'tauhid'
  | 'mazhab';

export interface CrossLinkEntityMatch {
  id: string;
  type: CrossLinkEntityType;
  matchedText: string;
  label: string;
  targetId: string;
  surahNum?: number;
  ayahNum?: number;
  gradeKey?: HadithGradeKey;
}

export interface CustomSyarahRecord {
  targetKey: string; // e.g. hadithId or bookId
  syarahArab: string;
  syarahMelayu: string;
  sanadTambahanArab?: string;
  darjat?: HadithGradeKey;
  surahRefs: string[];
  perawiNames: string[];
  kitabRefs: string[];
  tauhidTopics: string[];
  mazhabRefs: string[];
  updatedAt: string;
}

export interface DynamicDiscoveredEntity {
  id: string;
  type: CrossLinkEntityType;
  name: string;
  nameArab: string;
  categoryLabel: string;
  jarhWaTadilArab?: string;
  createdAt: string;
}

export interface ReactiveCrossLinkStoreData {
  version: string;
  syarahByTargetKey: Record<string, CustomSyarahRecord>;
  discoveredEntities: DynamicDiscoveredEntity[];
}

const REACTIVE_STORE_KEY = 'kitab18_reactive_crosslink_store_v1';
const REACTIVE_EVENT_NAME = 'kitab18-reactive-store-updated';

const DEFAULT_STORE: ReactiveCrossLinkStoreData = {
  version: '1.0.0',
  syarahByTargetKey: {},
  discoveredEntities: [],
};

// Built-in Classical Arabic Rijal Fallback Profiles (used when Malay translation is not yet in rijalData)
export interface ArabicRijalFallbackProfile {
  id: string;
  nama: string;
  namaArab: string;
  kunyahArab: string;
  tabaqahArab: string;
  wafatArab: string;
  jarhWaTadilArab: string;
  اقوال_الأئمة_بالعربية: string;
  kitabRijalSumberArab: string;
  malayStatusNote: string;
}

export const CANONICAL_RIJAL_ID_ALIASES: Record<string, string> = {
  'ibn-abbas': 'ibnu-abbas',
  'anas-bin-malik': 'anas-malik',
  'jabir-bin-abdillah': 'jabir-abdullah',
  'ibn-masud': 'ibnu-masud',
  'ibn-umar': 'ibnu-umar',
  'ali-bin-abi-talib': 'ali-abi-talib',
  'al-zuhri': 'az-zuhri',
  'nafi': 'nafi-maula',
  'abu-sufyan': 'waki-bin-al-jarrah',
  'waki': 'waki-bin-al-jarrah',
  'waki-al-jarrah': 'waki-bin-al-jarrah',
  'abu-al-nadr': 'salim-abi-al-nadr',
  'salim-abu-al-nadr': 'salim-abi-al-nadr',
  'abdurrahman-bin-sakhr': 'abu-hurairah',
  'ibn-ishaq': 'muhammad-bin-ishaq',
  'qatadah-bin-diamah': 'qatadah',
  'hisham-urwah': 'hisham-bin-urwah',
  'al-mubarakpuri': 'safiur-rahman-al-mubarakpuri',
  mubarakpuri: 'safiur-rahman-al-mubarakpuri',
};

function stripReactiveTitleMarks(text: string): string {
  return (text || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[ﷺ\uFDFA\uFDFBﷻؓؒؑ]/g, '')
    .replace(/[إأآٱا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[«»":،,.()\[\]!?؛]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isPropheticTitleCandidate(raw: string): boolean {
  const norm = stripReactiveTitleMarks(raw)
    .toLowerCase()
    .replace(/(?:^|\s)(?:صلي الله عليه وسلم|صلى الله عليه وسلم|عليه الصلاه والسلام|عليه السلام|s\.?a\.?w\.?)(?=\s|$)/gi, ' ')
    .replace(/^(?:قال|عن|ان|يا|الي|الى|sabda|daripada|dari|bahawa)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!norm) {
    return /ﷺ|\uFDFA|صلي الله عليه وسلم|صلى الله عليه وسلم/i.test(stripReactiveTitleMarks(raw));
  }
  if (/^(?:خادم|ابن عم|عم|صاحب|زوج|بنت|مولي|مولى|غلام|سبط)\s+/.test(norm)) {
    return false;
  }
  return /^(?:رسول الله|النبي|النبي الامي|المصطفي|المصطفى|حبيب الله|محمد رسول الله|سيد المرسلين|خاتم الانبياء|خاتم النبيين|نبي الله|rasulullah|nabi muhammad|an-nabi|an nabi|al-nabi|al nabi|al-mustafa|al mustafa|habibullah|nabi)$/i.test(
    norm
  );
}

const REACTIVE_STOP_TOKEN_SET = new Set([
  'هم',
  'هما',
  'ها',
  'هن',
  'هو',
  'هي',
  'عنه',
  'عنها',
  'عنهما',
  'عنهم',
  'عنهن',
  'عليه',
  'عليها',
  'عليهما',
  'عليهم',
  'عليهن',
  'رضي',
  'الله',
  'صلي',
  'صلى',
  'وسلم',
  'واله',
  'السلام',
  'الصلاه',
  'رحمه',
  'رحمها',
  'رحمهما',
  'رحمهم',
  'رحمهن',
  'تعالي',
  'تعالى',
  'عز',
  'وجل',
  'سبحانه',
  'اجمعين',
  'انه',
  'انها',
  'انهما',
  'انهم',
  'انهن',
  'عن',
  'من',
  'في',
  'الي',
  'الى',
]);

function isStandaloneHonorificOrDoaCandidate(raw: string): boolean {
  const norm = stripReactiveTitleMarks(raw)
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  if (!norm || norm.length < 2) return true;
  if (REACTIVE_STOP_TOKEN_SET.has(norm)) return true;
  const words = norm.split(/\s+/).filter(Boolean);
  if (words.length > 0 && words.every((w) => REACTIVE_STOP_TOKEN_SET.has(w))) {
    return true;
  }
  return /^(?:امير المؤمنين|ام المؤمنين|الامام|الشيخ|الحافظ|العلامه|amirul mukminin|amir al-muminin|ummul mukminin|umm al-muminin|al-imam|al-syaikh|al-hafiz|صلي الله عليه وسلم|صلى الله عليه وسلم|رضي الله عنه|رضي الله عنها|رضي الله عنهم|رضي الله عنهما|رضي الله عنهن|رحمه الله|رحمها الله|رحمهما الله|رحمهم الله|رحمهن الله|عليه السلام|عليهما السلام|عليهم السلام|عز وجل|تعالي|تعالى|s\.?a\.?w\.?|r\.?a\.?)$/i.test(
    norm
  );
}

const canonicalResolveCache = new Map<string, string>();
let coreRijalLookupCache:
  | {
      byIdOrLowerName: Map<string, string>;
      coreList: { id: string; namaArab?: string }[];
    }
  | null = null;
let fallbackDictLookupCache:
  | {
      entries: {
        resolvedId: string;
        keyLower: string;
        profLower: string;
        profBase: string;
        namaArab?: string;
      }[];
    }
  | null = null;

function ensureCanonicalLookupCaches() {
  if (!coreRijalLookupCache) {
    const byIdOrLowerName = new Map<string, string>();
    const coreList: { id: string; namaArab?: string }[] = [];
    for (const r of RIJAL_DATA) {
      byIdOrLowerName.set(r.id.toLowerCase(), r.id);
      const nLower = r.nama.toLowerCase();
      if (!byIdOrLowerName.has(nLower)) byIdOrLowerName.set(nLower, r.id);
      const stripped = nLower.endsWith(' r.a.') ? nLower.slice(0, -5).trim() : nLower;
      if (!byIdOrLowerName.has(stripped)) byIdOrLowerName.set(stripped, r.id);
      coreList.push({ id: r.id, namaArab: r.namaArab });
    }
    coreRijalLookupCache = { byIdOrLowerName, coreList };
  }
  if (!fallbackDictLookupCache) {
    const entries = Object.entries(ARABIC_RIJAL_FALLBACK_DICT).map(([key, prof]) => {
      const profLower = prof.nama.toLowerCase();
      const parenIdx = profLower.indexOf('(');
      const profBase = (parenIdx !== -1 ? profLower.slice(0, parenIdx) : profLower).trim();
      return {
        resolvedId: CANONICAL_RIJAL_ID_ALIASES[key] ?? key,
        keyLower: key.toLowerCase(),
        profLower,
        profBase,
        namaArab: prof.namaArab,
      };
    });
    fallbackDictLookupCache = { entries };
  }
}

export function resolveCanonicalRijalId(rawIdOrName: string): string {
  const trimmed = (rawIdOrName ?? '').trim();
  if (!trimmed) return trimmed;

  const cached = canonicalResolveCache.get(trimmed);
  if (cached !== undefined) return cached;

  let resolved: string | null = null;
  const lower = trimmed.toLowerCase();

  if (lower === 'rasulullah' || isPropheticTitleCandidate(trimmed)) {
    resolved = 'rasulullah';
  } else if (CANONICAL_RIJAL_ID_ALIASES[trimmed]) {
    resolved = CANONICAL_RIJAL_ID_ALIASES[trimmed];
  } else if (CANONICAL_RIJAL_ID_ALIASES[lower]) {
    resolved = CANONICAL_RIJAL_ID_ALIASES[lower];
  } else {
    ensureCanonicalLookupCaches();
    const { byIdOrLowerName, coreList } = coreRijalLookupCache!;
    const lowerStripped = lower.endsWith(' r.a.') ? lower.slice(0, -5).trim() : lower;
    const directCore = byIdOrLowerName.get(lower) ?? byIdOrLowerName.get(lowerStripped);
    if (directCore) {
      resolved = directCore;
    } else {
      for (let i = 0; i < coreList.length; i++) {
        const na = coreList[i].namaArab;
        if (na && (na === trimmed || na.includes(trimmed))) {
          resolved = coreList[i].id;
          break;
        }
      }
    }

    if (!resolved) {
      const fbEntries = fallbackDictLookupCache!.entries;
      for (let i = 0; i < fbEntries.length; i++) {
        const e = fbEntries[i];
        if (
          e.keyLower === lower ||
          e.profLower === lower ||
          e.profLower.includes(lower) ||
          (e.profBase && lower.includes(e.profBase)) ||
          (e.namaArab && (e.namaArab.includes(trimmed) || trimmed.includes(e.namaArab)))
        ) {
          resolved = e.resolvedId;
          break;
        }
      }
    }
  }

  const out = resolved ?? trimmed;
  canonicalResolveCache.set(trimmed, out);
  return out;
}

export const ARABIC_RIJAL_FALLBACK_DICT: Record<string, ArabicRijalFallbackProfile> = {
  'ibn-abbas': {
    id: 'ibnu-abbas',
    nama: "Abdullah bin 'Abbas r.a.",
    namaArab: 'عَبْدُ اللَّهِ بْنُ عَبَّاسِ بْنِ عَبْدِ الْمُطَّلِبِ الْهَاشِمِيُّ',
    kunyahArab: 'أَبُو الْعَبَّاسِ — حَبْرُ الأُمَّةِ وَتَرْجُمَانُ الْقُرْآنِ',
    tabaqahArab: 'الطَّبَقَةُ الأُولَى: الصَّحَابَةُ الْكِرَامُ رَضِيَ اللَّهُ عَنْهُمْ',
    wafatArab: 'تُوُفِّيَ بِالطَّائِفِ سَنَةَ ٦٨ هـ',
    jarhWaTadilArab: 'صَحَابِيٌّ جَلِيلٌ، ابْنُ عَمِّ رَسُولِ اللَّهِ ﷺ، دَعَا لَهُ النَّبِيُّ ﷺ: «اللَّهُمَّ فَقِّهْهُ فِي الدِّينِ وَعَلِّمْهُ التَّأْوِيلَ»',
    اقوال_الأئمة_بالعربية:
      'قَالَ الذَّهَبِيُّ وَابْنُ حَجَرٍ فِي الإِصَابَةِ وَتَهْذِيبِ التَّهْذِيبِ: إِمَامُ التَّفْسِيرِ وَأَسْبَابِ النُّزُولِ وَالْفِقْهِ، رَوَى ١٦٦٠ حَدِيثًا فِي الْكُتُبِ السِّتَّةِ وَالْمَسَانِيدِ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks profil asal Jarh wa Ta’dil Bahasa Arab dipaparkan terlebih dahulu untuk rujukan silang sanad & matan.',
  },
  'anas-bin-malik': {
    id: 'anas-malik',
    nama: 'Anas bin Malik r.a.',
    namaArab: 'أَنَسُ بْنُ مَالِكِ بْنِ النَّضْرِ الأَنْصَارِيُّ الْخَزْرَجِيُّ',
    kunyahArab: 'أَبُو حَمْزَةَ — خَادِمُ رَسُولِ اللَّهِ ﷺ',
    tabaqahArab: 'الطَّبَقَةُ الأُولَى: الصَّحَابَةُ الْكِرَامُ رَضِيَ اللَّهُ عَنْهُمْ',
    wafatArab: 'تُوُفِّيَ بِالْبَصْرَةِ سَنَةَ ٩٣ هـ',
    jarhWaTadilArab: 'صَحَابِيٌّ جَلِيلٌ، خَدَمَ النَّبِيَّ ﷺ عَشْرَ سِنِينَ، وَمِنَ الْمُكْثِرِينَ مِنْ رِوَايَةِ السُّنَّةِ الْمُطَهَّرَةِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ الْمِزِّيُّ فِي تَهْذِيبِ الْكَمَالِ: رَوَى عَنِ النَّبِيِّ ﷺ ٢٢٨٦ حَدِيثًا، اتَّفَقَ الْبُخَارِيُّ وَمُسْلِمٌ عَلَى ١٦٨ حَدِيثًا مِنْهَا.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks profil asal Jarh wa Ta’dil Bahasa Arab dipaparkan terlebih dahulu untuk rujukan silang sanad & matan.',
  },
  'jabir-bin-abdillah': {
    id: 'jabir-abdullah',
    nama: "Jabir bin 'Abdillah al-Ansari r.a.",
    namaArab: 'جَابِرُ بْنُ عَبْدِ اللَّهِ بْنِ عَمْرٍو الأَنْصَارِيُّ السَّلَمِيُّ',
    kunyahArab: 'أَبُو عَبْدِ اللَّهِ الأَنْصَارِيُّ',
    tabaqahArab: 'الطَّبَقَةُ الأُولَى: الصَّحَابَةُ الْكِرَامُ رَضِيَ اللَّهُ عَنْهُمْ',
    wafatArab: 'تُوُفِّيَ بِالْمَدِينَةِ سَنَةَ ٧٨ هـ',
    jarhWaTadilArab: 'صَحَابِيٌّ ابْنُ صَحَابِيٍّ، شَهِدَ بَيْعَةَ الْعَقَبَةِ وَغَزَوَاتِ النَّبِيِّ ﷺ وَكَانَتْ لَهُ حَلْقَةُ عِلْمٍ فِي الْمَسْجِدِ النَّبَوِيِّ',
    اقوال_الأئمة_بالعربية:
      'قَالَ ابْنُ حَجَرٍ فِي التَّقْرِيبِ: صَحَابِيٌّ ابْنُ صَحَابِيٍّ، مِنَ الْمُكْثِرِينَ، رَوَى ١٥٤٠ حَدِيثًا فِي الصَّحِيحَيْنِ وَالسُّنَنِ.',
    kitabRijalSumberArab: 'تَهْذِيبُ الكَمَالِ لِلْمِزِّيِّ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ لِابْنِ حَجَرٍ',
    malayStatusNote: 'Teks profil asal Jarh wa Ta’dil Bahasa Arab dipaparkan terlebih dahulu untuk rujukan silang sanad & matan.',
  },
  'ali-bin-abi-talib': {
    id: 'ali-abi-talib',
    nama: "'Ali bin Abi Talib r.a.",
    namaArab: 'عَلِيُّ بْنُ أَبِي طَالِبٍ الْهَاشِمِيُّ الْقُرَشِيُّ',
    kunyahArab: 'أَبُو الْحَسَنِ وَأَبُو تُرَابٍ — أَمِيرُ الْمُؤْمِنِينَ',
    tabaqahArab: 'الطَّبَقَةُ الأُولَى: الْخُلَفَاءُ الرَّاشِدُونَ وَكِبَارُ الصَّحَابَةِ',
    wafatArab: 'اسْتُشْهِدَ بِالْكُوفَةِ سَنَةَ ٤٠ هـ',
    jarhWaTadilArab: 'رَابِعُ الْخُلَفَاءِ الرَّاشِدِينَ، وَأَحَدُ الْعَشَرَةِ الْمُبَشَّرِينَ بِالْجَنَّةِ، وَبَابُ مَدِينَةِ الْعِلْمِ وَالْقَضَاءِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ أَهْلُ الْحَدِيثِ: أَعْلَمُ أَهْلِ الْمَدِينَةِ وَالْكُوفَةِ بِالْقَضَاءِ وَالسُّنَّةِ، وَإِلَيْهِ تَنْتَهِي أَسَانِيدُ أَهْلِ الْبَيْتِ وَمُسْنَدِ الإِمَامِ زَيْدٍ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks profil asal Jarh wa Ta’dil Bahasa Arab dipaparkan terlebih dahulu untuk rujukan silang sanad & matan.',
  },
  'ibn-masud': {
    id: 'ibnu-masud',
    nama: "'Abdullah bin Mas'ud r.a.",
    namaArab: 'عَبْدُ اللَّهِ بْنُ مَسْعُودٍ الْهُذَلِيُّ',
    kunyahArab: 'أَبُو عَبْدِ الرَّحْمَنِ الْهُذَلِيُّ',
    tabaqahArab: 'الطَّبَقَةُ الأُولَى: السَّابِقُونَ الأَوَّلُونَ مِنَ الصَّحَابَةِ',
    wafatArab: 'تُوُفِّيَ بِالْمَدِينَةِ سَنَةَ ٣٢ هـ',
    jarhWaTadilArab: 'مِنْ كِبَارِ فُقَهَاءِ الصَّحَابَةِ وَقُرَّائِهِمْ، وَمُؤَسِّسُ مَدْرَسَةِ الْكُوفَةِ فِي الْفِقْهِ وَالتَّفْسِيرِ وَالْحَدِيثِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ النَّبِيُّ ﷺ: «مَنْ أَحَبَّ أَنْ يَقْرَأَ الْقُرْآنَ غَضًّا كَمَا أُنْزِلَ فَلْيَقْرَأْهُ عَلَى قِرَاءَةِ ابْنِ أُمِّ عَبْدٍ».',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks profil asal Jarh wa Ta’dil Bahasa Arab dipaparkan terlebih dahulu untuk rujukan silang sanad & matan.',
  },
  'al-zuhri': {
    id: 'az-zuhri',
    nama: 'Ibn Syihab al-Zuhri',
    namaArab: 'مُحَمَّدُ بْنُ مُسْلِمِ بْنِ عُبَيْدِ اللَّهِ بْنِ شِهَابٍ الزُّهْرِيُّ',
    kunyahArab: 'أَبُو بَكْرٍ الْقُرَشِيُّ الزُّهْرِيُّ الْمَدَنِيُّ',
    tabaqahArab: 'الطَّبَقَةُ الرَّابِعَةُ: تَابِعِيٌّ جَلِيلٌ وَمُدَوِّنُ السُّنَّةِ',
    wafatArab: 'تُوُفِّيَ سَنَةَ ١٢٤ هـ',
    jarhWaTadilArab: 'فَقِيهٌ حَافِظٌ مُتَّفَقٌ عَلَى جَلَالَتِهِ وَإِتْقَانِهِ، أَوَّلُ مَنْ دَوَّنَ الْحَدِيثَ بِأَمْرِ عُمَرَ بْنِ عَبْدِ الْعَزِيزِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ ابْنُ حَجَرٍ فِي تَقْرِيبِ التَّهْذِيبِ: الْفَقِيهُ الْحَافِظُ، مُتَّفَقٌ عَلَى جَلَالَتِهِ وَإِتْقَانِهِ، وَهُوَ مِنْ رُؤُوسِ الطَّبَقَةِ الرَّابِعَةِ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks profil asal Jarh wa Ta’dil Bahasa Arab dipaparkan terlebih dahulu untuk rujukan silang sanad & matan.',
  },
  'sufyan-uyainah': {
    id: 'sufyan-uyainah',
    nama: 'Sufyan bin Uyainah Al-Hilali',
    namaArab: 'سُفْيَانُ بْنُ عُيَيْنَةَ بْنِ أَبِي عِمْرَانَ الْهِلَالِيُّ الْمَكِّيُّ',
    kunyahArab: 'أَبُو مُحَمَّدٍ الْكُوفِيُّ ثُمَّ الْمَكِّيُّ — مُحَدِّثُ الْحَرَمِ',
    tabaqahArab: 'الطَّبَقَةُ الثَّامِنَةُ: مِنْ كِبَارِ أَتْبَاعِ التَّابِعِينَ (ع)',
    wafatArab: 'تُوُفِّيَ بِمَكَّةَ سَنَةَ ١٩٨ هـ',
    jarhWaTadilArab: 'ثِقَةٌ حَافِظٌ فَقِيهٌ إِمَامٌ حُجَّةٌ، أَثْبَتُ النَّاسِ فِي عَمْرِو بْنِ دِينَارٍ وَالزُّهْرِيِّ',
    اقوال_الأئمة_بالعربية:
      'قَالَ الشَّافِعِيُّ: لَوْلَا مَالِكٌ وَسُفْيَانُ بْنُ عُيَيْنَةَ لَذَهَبَ عِلْمُ الْحِجَازِ. وَقَالَ ابْنُ حَجَرٍ فِي التَّقْرِيبِ: ثِقَةٌ حَافِظٌ فَقِيهٌ إِمَامٌ حُجَّةٌ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks asal Bahasa Arab daripada 9 Kitab Rijal & Al-Kuna dipaparkan dahulu sementara huraian penuh Bahasa Melayu dikemaskini secara automatik.',
  },
  'al-humaidi': {
    id: 'al-humaidi',
    nama: 'Al-Humaidi (Abdullah bin Az-Zubair)',
    namaArab: 'عَبْدُ اللَّهِ بْنُ الزُّبَيْرِ بْنِ عِيسَى الْقُرَشِيُّ الأَسَدِيُّ الْحُمَيْدِيُّ الْمَكِّيُّ',
    kunyahArab: 'أَبُو بَكْرٍ الْحُمَيْدِيُّ — شَيْخُ الإِمَامِ الْبُخَارِيِّ فِي أَوَّلِ الصَّحِيحِ',
    tabaqahArab: 'الطَّبَقَةُ الْعَاشِرَةُ: كِبَارُ شُيُوخِ الْبُخَارِيِّ (خ م د ت س)',
    wafatArab: 'تُوُفِّيَ بِمَكَّةَ سَنَةَ ٢١٩ هـ',
    jarhWaTadilArab: 'ثِقَةٌ حَافِظٌ فَقِيهٌ، أَجَلُّ أَصْحَابِ ابْنِ عُيَيْنَةَ، وَصَاحِبُ الْمُسْنَدِ وَأُصُولِ السُّنَّةِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ أَحْمَدُ بْنُ حَنْبَلٍ: الْحُمَيْدِيُّ عِنْدَنَا إِمَامٌ. وَافْتَتَحَ بِهِ الْبُخَارِيُّ صَحِيحَهُ فِي حَدِيثِ «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ».',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks asal Bahasa Arab daripada 9 Kitab Rijal & Al-Kuna dipaparkan dahulu sementara huraian penuh Bahasa Melayu dikemaskini secara automatik.',
  },
  'al-amasy': {
    id: 'al-amasy',
    nama: "Al-A'masy (Sulaiman bin Mihran)",
    namaArab: 'سُلَيْمَانُ بْنُ مِهْرَانَ الأَسَدِيُّ الْكَاهِلِيُّ الْكُوفِيُّ الأَعْمَشُ',
    kunyahArab: 'أَبُو مُحَمَّدٍ الْكُوفِيُّ الأَعْمَشُ — مُحَدِّثُ الْكُوفَةِ',
    tabaqahArab: 'الطَّبَقَةُ الْخَامِسَةُ: مِنْ صِغَارِ التَّابِعِينَ (ع)',
    wafatArab: 'تُوُفِّيَ بِالْكُوفَةِ سَنَةَ ١٤٨ هـ',
    jarhWaTadilArab: 'ثِقَةٌ حَافِظٌ عَارِفٌ بِالْقِرَاءَاتِ، وَرِعٌ، أَخْرَجَ لَهُ الْجَمَاعَةُ فِي الْكُتُبِ السِّتَّةِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ يَحْيَى الْقَطَّانُ: هُوَ عَلَامَةُ الإِسْلَامِ. وَقَالَ الذَّهَبِيُّ وَابْنُ حَجَرٍ: ثِقَةٌ حَافِظٌ إِمَامٌ مِنْ أَوْعِيَةِ الْعِلْمِ بِالْكُوفَةِ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks asal Bahasa Arab daripada 9 Kitab Rijal & Al-Kuna dipaparkan dahulu sementara huraian penuh Bahasa Melayu dikemaskini secara automatik.',
  },
  'abu-salih-samman': {
    id: 'abu-salih-samman',
    nama: 'Abu Salih As-Samman (Dzakwan Al-Madani)',
    namaArab: 'ذَكْوَانُ أَبُو صَالِحٍ السَّمَّانُ الزَّيَّاتُ الْمَدَنِيُّ',
    kunyahArab: 'أَبُو صَالِحٍ السَّمَّانُ — تِلْمِيذُ أَبِي هُرَيْرَةَ',
    tabaqahArab: 'الطَّبَقَةُ الثَّالِثَةُ: مِنْ أَوْسَاطِ التَّابِعِينَ (ع)',
    wafatArab: 'تُوُفِّيَ بِالْمَدِينَةِ سَنَةَ ١٠١ هـ',
    jarhWaTadilArab: 'ثِقَةٌ ثَبْتٌ، وَكَانَ يَجْلِبُ السَّمْنَ وَالزَّيْتَ إِلَى الْكُوفَةِ، مِنْ أَجَلِّ الرُّوَاةِ عَنْ أَبِي هُرَيْرَةَ',
    اقوال_الأئمة_بالعربية:
      'قَالَ أَحْمَدُ بْنُ حَنْبَلٍ: ثِقَةٌ ثِقَةٌ، مِنْ أَجَلِّ النَّاسِ وَأَوْثَقِهِمْ. وَسَنَدُ الأَعْمَشِ عَنْ أَبِي صَالِحٍ عَنْ أَبِي هُرَيْرَةَ مِنْ أَصَحِّ الأَسَانِيدِ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks asal Bahasa Arab daripada 9 Kitab Rijal & Al-Kuna dipaparkan dahulu sementara huraian penuh Bahasa Melayu dikemaskini secara automatik.',
  },
  'abu-salamah': {
    id: 'abu-salamah',
    nama: 'Abu Salamah bin Abdurrahman bin Auf',
    namaArab: 'أَبُو سَلَمَةَ بْنُ عَبْدِ الرَّحْمَنِ بْنِ عَوْفٍ الزُّهْرِيُّ الْمَدَنِيُّ',
    kunyahArab: 'أَبُو سَلَمَةَ الْقُرَشِيُّ الزُّهْرِيُّ — أَحَدُ الْفُقَهَاءِ السَّبْعَةِ',
    tabaqahArab: 'الطَّبَقَةُ الثَّالِثَةُ: مِنْ كِبَارِ فُقَهَاءِ التَّابِعِينَ بِالْمَدِينَةِ (ع)',
    wafatArab: 'تُوُفِّيَ بِالْمَدِينَةِ سَنَةَ ٩٤ هـ (أَوْ ١٠٤ هـ)',
    jarhWaTadilArab: 'ثِقَةٌ فَقِيهٌ مُكْثِرٌ، رَوَى عَنْ عَائِشَةَ وَأَبِي هُرَيْرَةَ وَأَبِيهِ عَبْدِ الرَّحْمَنِ بْنِ عَوْفٍ',
    اقوال_الأئمة_بالعربية:
      'قَالَ مَالِكٌ وَابْنُ الْمَدِينِيِّ وَابْنُ حَجَرٍ: ثِقَةٌ فَقِيهٌ إِمَامٌ، أَحَدُ بُحُورِ الْعِلْمِ بِالْمَدِينَةِ النَّبَوِيَّةِ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks asal Bahasa Arab daripada 9 Kitab Rijal & Al-Kuna dipaparkan dahulu sementara huraian penuh Bahasa Melayu dikemaskini secara automatik.',
  },
  'salim-abdullah': {
    id: 'salim-abdullah',
    nama: 'Salim bin Abdullah bin Umar',
    namaArab: 'سَالِمُ بْنُ عَبْدِ اللَّهِ بْنِ عُمَرَ بْنِ الْخَطَّابِ الْعَدَوِيُّ الْمَدَنِيُّ',
    kunyahArab: 'أَبُو عُمَرَ أَوْ أَبُو عَبْدِ اللَّهِ الْمَدَنِيُّ — أَحَدُ الْفُقَهَاءِ السَّبْعَةِ',
    tabaqahArab: 'الطَّبَقَةُ الثَّالِثَةُ: التَّابِعُونَ بِالْمَدِينَةِ (ع)',
    wafatArab: 'تُوُفِّيَ سَنَةَ ١٠٦ هـ',
    jarhWaTadilArab: 'ثِقَةٌ ثَبْتٌ فَقِيهٌ فاضِلٌ، كَانَ يُشَبَّهُ بِأَبِيهِ عَبْدِ اللَّهِ بْنِ عُمَرَ فِي الْهَدْيِ وَالسَّمْتِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ أَحْمَدُ وَإِسْحَاقُ بْنُ رَاهَوَيْهِ: أَصَحُّ الأَسَانِيدِ الزُّهْرِيُّ عَنْ سَالِمٍ عَنْ أَبِيهِ ابْنِ عُمَرَ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks asal Bahasa Arab daripada 9 Kitab Rijal & Al-Kuna dipaparkan dahulu sementara huraian penuh Bahasa Melayu dikemaskini secara automatik.',
  },
  'ali-zainal-abidin': {
    id: 'ali-zainal-abidin',
    nama: 'Ali Zainal Abidin bin Al-Husain',
    namaArab: 'عَلِيُّ بْنُ الْحُسَيْنِ بْنِ عَلِيِّ بْنِ أَبِي طَالِبٍ الْهَاشِمِيُّ زَيْنُ الْعَابِدِينَ',
    kunyahArab: 'أَبُو الْحَسَنِ وَأَبُو الْحُسَيْنِ — زَيْنُ الْعَابِدِينَ وَالسَّجَّادُ',
    tabaqahArab: 'الطَّبَقَةُ الثَّالِثَةُ: سَادَاتُ التَّابِعِينَ وَأَهْلِ الْبَيْتِ (ع)',
    wafatArab: 'تُوُفِّيَ بِالْمَدِينَةِ سَنَةَ ٩٤ هـ',
    jarhWaTadilArab: 'ثِقَةٌ ثَبْتٌ عَابِدٌ فَقِيهٌ فاضِلٌ مَشْهُورٌ، وَالِدُ الإِمَامِ زَيْدِ بْنِ عَلِيٍّ وَمُحَمَّدٍ الْبَاقِرِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ الزُّهْرِيُّ: مَا رَأَيْتُ قُرَشِيًّا أَفْضَلَ مِنْ عَلِيِّ بْنِ الْحُسَيْنِ. وَقَالَ ابْنُ حَجَرٍ فِي التَّقْرِيبِ: ثِقَةٌ ثَبْتٌ عَابِدٌ فَقِيهٌ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks asal Bahasa Arab daripada 9 Kitab Rijal & Al-Kuna dipaparkan dahulu sementara huraian penuh Bahasa Melayu dikemaskini secara automatik.',
  },
  'al-husain-ali': {
    id: 'al-husain-ali',
    nama: 'Al-Husain bin Ali bin Abi Talib r.a.',
    namaArab: 'الْحُسَيْنُ بْنُ عَلِيِّ بْنِ أَبِي طَالِبٍ الْهَاشِمِيُّ سِبْطُ رَسُولِ اللَّهِ ﷺ',
    kunyahArab: 'أَبُو عَبْدِ اللَّهِ — رَيْحَانَةُ رَسُولِ اللَّهِ ﷺ وَسَيِّدُ شَبَابِ أَهْلِ الْجَنَّةِ',
    tabaqahArab: 'الطَّبَقَةُ الأُولَى: صِغَارُ الصَّحَابَةِ وَآلُ الْبَيْتِ الْكِرَامِ (ع)',
    wafatArab: 'اسْتُشْهِدَ بِكَرْبَلَاءَ سَنَةَ ٦١ هـ',
    jarhWaTadilArab: 'صَحَابِيٌّ جَلِيلٌ، ابْنُ بِنتِ رَسُولِ اللَّهِ ﷺ فَاطِمَةَ الزَّهْرَاءِ رَضِيَ اللَّهُ عَنْهُمْ',
    اقوال_الأئمة_بالعربية:
      'قَالَ النَّبِيُّ ﷺ: «الْحَسَنُ وَالْحُسَيْنُ سَيِّدَا شَبَابِ أَهْلِ الْجَنَّةِ». أَخْرَجَ لَهُ أَصْحَابُ الْكُتُبِ السِّتَّةِ وَمُسْنَدُ الإِمَامِ زَيْدٍ.',
    kitabRijalSumberArab: 'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Teks asal Bahasa Arab daripada 9 Kitab Rijal & Al-Kuna dipaparkan dahulu sementara huraian penuh Bahasa Melayu dikemaskini secara automatik.',
  },
  'ibn-hajar': {
    id: 'ibn-hajar',
    nama: "Al-Hafiz Ibn Hajar al-'Asqalani",
    namaArab: 'أَحْمَدُ بْنُ عَلِيِّ بْنِ مُحَمَّدٍ ابْنُ حَجَرٍ الْعَسْقَلَانِيُّ',
    kunyahArab: 'أَبُو الْفَضْلِ شِهَابُ الدِّينِ — أَمِيرُ الْمُؤْمِنِينَ فِي الْحَدِيثِ',
    tabaqahArab: 'أَئِمَّةُ الْحُفَّاظِ وَالنُّقَّادِ وَشُرَّاحِ السُّنَّةِ',
    wafatArab: 'تُوُفِّيَ بِالْقَاهِرَةِ سَنَةَ ٨٥٢ هـ',
    jarhWaTadilArab: 'خَاتِمَةُ الْحُفَّاظِ، مُصَنِّفُ فَتْحِ الْبَارِي وَتَهْذِيبِ التَّهْذِيبِ وَتَقْرِيبِ التَّهْذِيبِ وَنُخْبَةِ الْفِكَرِ وَتَلْخِيصِ الْحَبِيرِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ السَّخَاوِيُّ وَالسُّيُوطِيُّ: إِمَامُ أَهْلِ الْحَدِيثِ فِي عَصْرِهِ بِلَا مُنَازِعٍ، وَمَرْجِعُ الْجَرْحِ وَالتَّعْدِيلِ وَالْعِلَلِ.',
    kitabRijalSumberArab: 'تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ · لِسَانُ الْمِيزَانِ',
    malayStatusNote: 'Teks profil asal Jarh wa Ta’dil Bahasa Arab dipaparkan terlebih dahulu untuk rujukan silang sanad & matan.',
  },
  'al-suyuti': {
    id: 'al-suyuti',
    nama: 'Imam Jalal al-Din al-Suyuti',
    namaArab: 'عَبْدُ الرَّحْمَنِ بْنُ أَبِي بَكْرٍ جَلَالُ الدِّينِ السُّيُوطِيُّ',
    kunyahArab: 'أَبُو الْفَضْلِ جَلَالُ الدِّينِ السُّيُوطِيُّ الشَّافِعِيُّ',
    tabaqahArab: 'أَئِمَّةُ الْحُفَّاظِ وَالْمُفَسِّرِينَ وَالْمُحَقِّقِينَ',
    wafatArab: 'تُوُفِّيَ بِالْقَاهِرَةِ سَنَةَ ٩١١ هـ',
    jarhWaTadilArab: 'الْحَافِظُ الْمُفَسِّرُ الْمُحَدِّثُ، مُصَنِّفُ لُبَابِ النُّقُولِ وَتَدْرِيبِ الرَّاوِي وَاللَّآلِئِ الْمَصْنُوعَةِ وَالأَشْبَاهِ وَالنَّظَائِرِ',
    اقوال_الأئمة_بالعربية:
      'أَحَدُ أَكْبَرِ حُفَّاظِ الْحَدِيثِ وَأَصْحَابِ الْمُصَنَّفَاتِ الْجَامِعَةِ فِي الْمُصْطَلَحِ وَالتَّفْسِيرِ بِالْمَأْثُورِ وَالْفِقْهِ الشَّافِعِيِّ.',
    kitabRijalSumberArab: 'تَدْرِيبُ الرَّاوِي · طَبَقَاتُ الْحُفَّاظِ لِلسُّيُوطِيِّ',
    malayStatusNote: 'Teks profil asal Jarh wa Ta’dil Bahasa Arab dipaparkan terlebih dahulu untuk rujukan silang sanad & matan.',
  },
  'al-nawawi': {
    id: 'al-nawawi',
    nama: 'Imam Muhyiddin al-Nawawi',
    namaArab: 'يَحْيَى بْنُ شَرَفٍ مُحْيِي الدِّينِ النَّوَوِيُّ الدِّمَشْقِيُّ',
    kunyahArab: 'أَبُو زَكَرِيَّا مُحْيِي الدِّينِ النَّوَوِيُّ',
    tabaqahArab: 'أَئِمَّةُ الْحَدِيثِ وَمُحَرِّرُو الْمَذْهَبِ الشَّافِعِيِّ',
    wafatArab: 'تُوُفِّيَ بِنَوَى سَنَةَ ٦٧٦ هـ',
    jarhWaTadilArab: 'إِمَامٌ حَافِظٌ زَاهِدٌ فَقِيهٌ، شَارِحُ صَحِيحِ مُسْلِمٍ وَمُصَنِّفُ الْمَجْمُوعِ وَمِنْهَاجِ الطَّالِبِينَ وَالتَّقْرِيبِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ الذَّهَبِيُّ فِي تَذْكِرَةِ الْحُفَّاظِ: شَيْخُ الإِسْلَامِ وَقُدْوَةُ الْعُلَمَاءِ الْعَامِلِينَ وَمُحَرِّرُ الْمَذْهَبِ وَضَابِطُ أَلْفَاظِ الْحَدِيثِ.',
    kitabRijalSumberArab: 'تَهْذِيبُ الأَسْمَاءِ وَاللُّغَاتِ لِلنَّوَوِيِّ · تَذْكِرَةُ الْحُفَّاظِ',
    malayStatusNote: 'Teks profil asal Jarh wa Ta’dil Bahasa Arab dipaparkan terlebih dahulu untuk rujukan silang sanad & matan.',
  },
  'waki-bin-al-jarrah': {
    id: 'waki-bin-al-jarrah',
    nama: "Waki' bin al-Jarrah al-Ru'asi al-Kufi (Abu Sufyan)",
    namaArab: 'وَكِيعُ بْنُ الْجَرَّاحِ بْنِ مَلِيحٍ الرُّؤَاسِيُّ الْكُوفِيُّ',
    kunyahArab: 'أَبُو سُفْيَانَ الْكُوفِيُّ — الْحَافِظُ الثَّبْتُ مُحَدِّثُ الْعِرَاقِ',
    tabaqahArab: 'الطَّبَقَةُ الثَّامِنَةُ وَالتَّاسِعَةُ: كِبَارُ أَتْبَاعِ التَّابِعِينَ (وُلِدَ ١٢٩ هـ)',
    wafatArab: 'تُوُفِّيَ بِفَيْدٍ سَنَةَ ١٩٧ هـ',
    jarhWaTadilArab: 'ثِقَةٌ حَافِظٌ عَابِدٌ مِنْ كِبَارِ أَئِمَّةِ الْحَدِيثِ؛ رَوَى عَنِ الأَعْمَشِ وَهِشَامِ بْنِ عُرْوَةَ وَسُفْيَانَ الثَّوْرِيِّ، وَرَوَى عَنْهُ أَحْمَدُ بْنُ حَنْبَلٍ وَابْنُ أَبِي شَيْبَةَ',
    اقوال_الأئمة_بالعربية:
      'قَالَ الإِمَامُ أَحْمَدُ بْنُ حَنْبَلٍ: مَا رَأَيْتُ أَوْعَى لِلْعِلْمِ مِنْ وَكِيعٍ وَلاَ أَحْفَظَ مِنْهُ. وَقَالَ ابْنُ حَجَرٍ فِي التَّقْرِيبِ: ثِقَةٌ حَافِظٌ عَابِدٌ، مِنَ التَّاسِعَةِ (وَيُمَيَّزُ عَنْ وَكِيعِ بْنِ حُدُسٍ الْمُتَوَفَّى ١٢٩ هـ).',
    kitabRijalSumberArab: 'تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Entiti kanonik tunggal (Abu Sufyan digabungkan tanpa duplikasi) dan dibezakan tepat daripada Waki’ bin Hudus (w. 129 H).',
  },
  'waki-bin-hudus': {
    id: 'waki-bin-hudus',
    nama: "Waki' bin Hudus al-'Uqayli (Abu al-Mughirah)",
    namaArab: 'وَكِيعُ بْنُ حُدُسٍ (عُدُسٍ) الْعُقَيْلِيُّ الطَّائِفِيُّ',
    kunyahArab: 'أَبُو الْمُغِيرَةِ الْعُقَيْلِيُّ الطَّائِفِيُّ',
    tabaqahArab: 'الطَّبَقَةُ الرَّابِعَةُ: أَوْسَاطُ التَّابِعِينَ (وُلِدَ نَحْوَ ٥٥ هـ)',
    wafatArab: 'تُوُفِّيَ نَحْوَ سَنَةَ ١٢٩ هـ',
    jarhWaTadilArab: 'مَقْبُولٌ مِنَ الرَّابِعَةِ، رَوَى عَنْ عَمِّهِ أَبِي رَزِينٍ الْعُقَيْلِيِّ وَرَوَى عَنْهُ يَعْلَى بْنُ عَطَاءٍ؛ وَيُخَالِفُ وَكِيعَ بْنَ الْجَرَّاحِ فِي الطَّبَقَةِ وَالْوَفَاةِ وَالشُّيُوخِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ ابْنُ حَجَرٍ فِي تَقْرِيبِ التَّهْذِيبِ: وَكِيعُ بْنُ عُدُسٍ (وَيُقَالُ حُدُسٌ) الْعُقَيْلِيُّ، مَقْبُولٌ مِنَ الرَّابِعَةِ، أَخْرَجَ لَهُ أَصْحَابُ السُّنَنِ الأَرْبَعَةِ.',
    kitabRijalSumberArab: 'تَهْذِيبُ الكَمَالِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Dibezakan secara tegas daripada Waki’ bin al-Jarrah al-Kufi (w. 197 H) berdasarkan tabaqah, negeri, guru, dan murid.',
  },
  'salim-abi-al-nadr': {
    id: 'salim-abi-al-nadr',
    nama: 'Salim bin Abi Umayyah (Abu al-Nadr al-Madani)',
    namaArab: 'سَالِمُ بْنُ أَبِي أُمَيَّةَ أَبُو النَّضْرِ الْمَدَنِيُّ مَوْلَى عُمَرَ بْنِ عُبَيْدِ اللَّهِ',
    kunyahArab: 'أَبُو النَّضْرِ الْمَدَنِيُّ (الاسْمُ وَالْكُنْيَةُ لِشَخْصٍ وَاحِدٍ)',
    tabaqahArab: 'الطَّبَقَةُ الْخَامِسَةُ: صِغَارُ التَّابِعِينَ',
    wafatArab: 'تُوُفِّيَ بِالْمَدِينَةِ سَنَةَ ١٢٩ هـ',
    jarhWaTadilArab: 'ثِقَةٌ ثَبْتٌ، كَانَ يُرْسِلُ أَحْيَانًا، رَوَى عَنْ أَنَسِ بْنِ مَالِكٍ وَعُمَيْرٍ مَوْلَى ابْنِ عَبَّاسٍ، وَرَوَى عَنْهُ مَالِكٌ وَسُفْيَانُ وَاللَّيْثُ',
    اقوال_الأئمة_بالعربية:
      'قَالَ ابْنُ حَجَرٍ فِي التَّقْرِيبِ: سَالِمُ بْنُ أَبِي أُمَيَّةَ أَبُو النَّضْرِ الْمَدَنِيُّ، ثِقَةٌ ثَبْتٌ وَكَانَ يُرْسِلُ، مِنَ الْخَامِسَةِ، أَخْرَجَ لَهُ الْجَمَاعَةُ.',
    kitabRijalSumberArab: 'تَهْذِيبُ الكَمَالِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Kunyah "Abu al-Nadr" dan nama sebenar "Salim bin Abi Umayyah" digabungkan sebagai satu entiti kanonik.',
  },
  'sufyan-al-thawri': {
    id: 'sufyan-al-thawri',
    nama: "Sufyan bin Sa'id al-Thawri al-Kufi",
    namaArab: 'سُفْيَانُ بْنُ سَعِيدِ بْنِ مَسْرُوقٍ الثَّوْرِيُّ الْكُوفِيُّ',
    kunyahArab: 'أَبُو عَبْدِ اللَّهِ الثَّوْرِيُّ — أَمِيرُ الْمُؤْمِنِينَ فِي الْحَدِيثِ',
    tabaqahArab: 'الطَّبَقَةُ السَّابِعَةُ: كِبَارُ أَتْبَاعِ التَّابِعِينَ (وُلِدَ ٩٧ هـ)',
    wafatArab: 'تُوُفِّيَ بِالْبَصْرَةِ سَنَةَ ١٦١ هـ',
    jarhWaTadilArab: 'ثِقَةٌ حَافِظٌ فَقِيهٌ عَابِدٌ إِمَامٌ حُجَّةٌ، وَكَانَ رُبَّمَا دَلَّسَ تَدْلِيسًا خَفِيفًا',
    اقوال_الأئمة_بالعربية:
      'قَالَ شُعْبَةُ وَابْنُ عُيَيْنَةَ وَيَحْيَى بْنُ مَعِينٍ: سُفْيَانُ أَمِيرُ الْمُؤْمِنِينَ فِي الْحَدِيثِ، وَيُمَيَّزُ فِي الإِسْنَادِ عَنْ سُفْيَانَ بْنِ عُيَيْنَةَ (ت ١٩٨ هـ).',
    kitabRijalSumberArab: 'تَهْذِيبُ الكَمَالِ · تَقْرِيبُ التَّهْذِيبِ · طَبَقَاتُ الْمُدَلِّسِينَ',
    malayStatusNote: 'Entiti kanonik Sufyan al-Thawri (w. 161 H), dibezakan daripada Sufyan bin ‘Uyaynah (w. 198 H).',
  },
  'hisham-bin-urwah': {
    id: 'hisham-bin-urwah',
    nama: "Hisham bin 'Urwah bin al-Zubair",
    namaArab: 'هِشَامُ بْنُ عُرْوَةَ بْنِ الزُّبَيْرِ الأَسَدِيُّ الْمَدَنِيُّ',
    kunyahArab: 'أَبُو الْمُنْذِرِ الْمَدَنِيُّ',
    tabaqahArab: 'الطَّبَقَةُ الْخَامِسَةُ: صِغَارُ التَّابِعِينَ (وُلِدَ ٦١ هـ)',
    wafatArab: 'تُوُفِّيَ بِبَغْدَادَ سَنَةَ ١٤٦ هـ',
    jarhWaTadilArab: 'ثِقَةٌ فَقِيهٌ، رُبَّمَا دَلَّسَ، أَحَدُ أَثْبَتِ النَّاسِ فِي أَبِيهِ عُرْوَةَ عَنْ عَائِشَةَ رَضِيَ اللَّهُ عَنْهَا',
    اقوال_الأئمة_بالعربية:
      'قَالَ ابْنُ حَجَرٍ فِي التَّقْرِيبِ: ثِقَةٌ فَقِيهٌ رُبَّمَا دَلَّسَ، مِنَ الْخَامِسَةِ، مَاتَ سَنَةَ ١٤٥ أَوْ ١٤٦ هـ، أَخْرَجَ لَهُ الْجَمَاعَةُ.',
    kitabRijalSumberArab: 'تَهْذِيبُ الكَمَالِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote: 'Guru utama Imam Malik, Sufyan al-Thawri, dan Waki’ bin al-Jarrah.',
  },
  qatadah: {
    id: 'qatadah',
    nama: "Qatadah bin Di'amah al-Sadusi al-Basri",
    namaArab: 'قَتَادَةُ بْنُ دِعَامَةَ السَّدُوسِيُّ الْبَصْرِيُّ',
    kunyahArab: 'أَبُو الْخَطَّابِ الْبَصْرِيُّ',
    tabaqahArab: 'الطَّبَقَةُ الرَّابِعَةُ: أَوْسَاطُ التَّابِعِينَ (وُلِدَ ٦١ هـ)',
    wafatArab: 'تُوُفِّيَ بِوَاسِطٍ سَنَةَ ١١٨ هـ',
    jarhWaTadilArab: 'ثِقَةٌ ثَبْتٌ حَافِظٌ، وَيُوصَفُ بِالتَّدْلِيسِ (المَرْتَبَةُ الثَّالِثَةُ) إِذَا عَنْعَنَ وَلَمْ يُصَرِّحْ بِالسَّمَاعِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ ابْنُ حَجَرٍ فِي طَبَقَاتِ الْمُدَلِّسِينَ: قَتَادَةُ بْنُ دِعَامَةَ ثِقَةٌ ثَبْتٌ مَشْهُورٌ بِالتَّدْلِيسِ، فَمَا صَرَّحَ فِيهِ بِالسَّمَاعِ فَحُجَّةٌ صَحِيحَةٌ.',
    kitabRijalSumberArab: 'تَهْذِيبُ الكَمَالِ · تَقْرِيبُ التَّهْذِيبِ · طَبَقَاتُ الْمُدَلِّسِينَ',
    malayStatusNote: 'Perawi thiqah yang disenaraikan dalam kategori mudallis apabila menggunakan sighah ‘an tanpa tasrih sima’.',
  },
  'muhammad-bin-ishaq': {
    id: 'muhammad-bin-ishaq',
    nama: 'Muhammad bin Ishaq bin Yasar (Ibn Ishaq)',
    namaArab: 'مُحَمَّدُ بْنُ إِسْحَاقَ بْنِ يَسَارٍ الْمَدَنِيُّ',
    kunyahArab: 'أَبُو بَكْرٍ صَاحِبُ السِّيرَةِ وَالْمَغَازِي',
    tabaqahArab: 'الطَّبَقَةُ الْخَامِسَةُ: صِغَارُ التَّابِعِينَ (وُلِدَ ٨٠ هـ)',
    wafatArab: 'تُوُفِّيَ بِبَغْدَادَ سَنَةَ ١٥١ هـ',
    jarhWaTadilArab: 'صَدُوقٌ حَسَنُ الْحَدِيثِ إِذَا صَرَّحَ بِالسَّمَاعِ، يُدَلِّسُ عِنْدَ الْعَنْعَنَةِ، إِمَامٌ فِي الْمَغَازِي وَالسِّيرَةِ',
    اقوال_الأئمة_بالعربية:
      'قَالَ ابْنُ حَجَرٍ فِي التَّقْرِيبِ: إِمَامُ الْمَغَازِي، صَدُوقٌ يُدَلِّسُ وَرُمِيَ بِالتَّشَيُّعِ وَالْقَدَرِ، مِنَ الْخَامِسَةِ.',
    kitabRijalSumberArab: 'تَهْذِيبُ الكَمَالِ · تَقْرِيبُ التَّهْذِيبِ · طَبَقَاتُ الْمُدَلِّسِينَ',
    malayStatusNote: 'Dabit sederhana (saduq / Hasan li-Dhatihi apabila jelas sima’nya) dan mudallis apabila menggunakan ‘an.',
  },
  'safiur-rahman-al-mubarakpuri': {
    id: 'safiur-rahman-al-mubarakpuri',
    nama: 'Syeikh Safiur Rahman al-Mubarakpuri',
    namaArab: 'صَفِيُّ الرَّحْمَنِ الْمُبَارَكْفُورِيُّ',
    kunyahArab: 'صَاحِبُ الرَّحِيقِ الْمَخْتُومِ',
    tabaqahArab: 'عُلَمَاءُ السِّيرَةِ وَالْحَدِيثِ الْمُعَاصِرُونَ',
    wafatArab: 'تُوُفِّيَ سَنَةَ ١٤٢٧ هـ / ٢٠٠٦ م',
    jarhWaTadilArab: 'عَالِمٌ مُحَقِّقٌ فِي السِّيرَةِ النَّبَوِيَّةِ وَالْحَدِيثِ الشَّرِيفِ، فَائِزٌ بِالْجَائِزَةِ الْأُولَى لِرَابِطَةِ الْعَالَمِ الْإِسْلَامِيِّ',
    اقوال_الأئمة_بالعربية:
      'أَلَّفَ كِتَابَ «الرَّحِيقِ الْمَخْتُومِ» فِي السِّيرَةِ النَّبَوِيَّةِ مُعْتَمِدًا عَلَى أُصُولِ السُّنَّةِ وَكُتُبِ السِّيرَةِ الْمُعْتَمَدَةِ.',
    kitabRijalSumberArab: 'الرَّحِيقُ الْمَخْتُومُ (طَ. دَارِ السَّلَامِ / الشَّامِلَة ٩٨٢٠)',
    malayStatusNote: 'Pengarang kitab sirah muktabar Ar-Raheeq Al-Makhtum (The Sealed Nectar).',
  },
};

export function buildArabicRijalFallback(
  rijalIdOrName: string,
  existingRijal?: Rijal
): ArabicRijalFallbackProfile {
  const canonicalId = resolveCanonicalRijalId(rijalIdOrName);
  if (canonicalId === 'rasulullah' || isPropheticTitleCandidate(rijalIdOrName)) {
    return {
      id: 'rasulullah',
      nama: 'Nabi Muhammad ﷺ (Rasulullah · Al-Mustafa · Habibullah)',
      namaArab: 'رَسُولُ اللَّهِ مُحَمَّدٌ ﷺ (النَّبِيُّ الْمُصْطَفَى حَبِيبُ اللَّهِ)',
      kunyahArab: 'أَبُو الْقَاسِمِ ﷺ — خَاتَمُ الأَنْبِيَاءِ وَالْمُرْسَلِينَ',
      tabaqahArab: 'مَصْدَرُ الْوَحْيِ وَالأَصْلُ الْمَرْجِعِيُّ لِلْحَدِيثِ النَّبَوِيِّ الشَّرِيفِ',
      wafatArab: '١٢ رَبِيعٍ الأَوَّلِ سَنَةَ ١١ هـ بِالْمَدِينَةِ الْمُنَوَّرَةِ',
      jarhWaTadilArab:
        'سَيِّدُ وَلَدِ آدَمَ ﷺ، مَعْصُومٌ مُبَلِّغُ الْوَحْيِ، لَا يَدْخُلُ فِي مَبَاحِثِ الْجَرْحِ وَالتَّعْدِيلِ وَطَبَقَاتِ الرُّوَاةِ.',
      اقوال_الأئمة_بالعربية:
        'مُجْمَعٌ عَلَى عِصْمَتِهِ ﷺ فِي التَّبْلِيغِ، وَإِلَيْهِ ﷺ يَنْتَهِي السَّنَدُ الصَّحِيحُ الْمَرْفُوعُ دُونَ حَاجَةٍ لِمُرَاجَعَةِ كُنْيَةٍ فِي تَهْذِيبِ الْكَمَالِ.',
      kitabRijalSumberArab: 'السِّيرَةُ النَّبَوِيَّةُ وَدَوَاوِينُ السُّنَّةِ الثَّمَانِيَةَ عَشَرَ',
      malayStatusNote:
        'Rujukan utama wahyu & matan hadis (Nabi Muhammad ﷺ). Dikecualikan daripada semakan kunyah atau tabaqah perawi Rijal biasa.',
    };
  }
  const resolvedCore =
    existingRijal ?? RIJAL_DATA.find((r) => r.id === canonicalId);

  if (resolvedCore) {
    return {
      id: resolvedCore.id,
      nama: resolvedCore.nama,
      namaArab: resolvedCore.namaArab,
      kunyahArab: `${resolvedCore.kunyah} · ${resolvedCore.negeri}`,
      tabaqahArab: `الطَّبَقَةُ: ${resolvedCore.tabaqah} (${resolvedCore.kategori})`,
      wafatArab: `الوَفَاةُ: ${resolvedCore.tahunWafat}`,
      jarhWaTadilArab: `الجَرْحُ وَالتَّعْدِيلُ: ${resolvedCore.jarhWaTadil} — ثِقَةٌ عَدْلٌ ضَابِطٌ فِي دَوَاوِينِ السُّنَّةِ الْمُطَهَّرَةِ.`,
      اقوال_الأئمة_بالعربية: `أَقْوَالُ أَئِمَّةِ النَّقْدِ (المِزِّيُّ وَالذَّهَبِيُّ وَابْنُ حَجَرٍ): رَاوٍ مُعْتَمَدٌ فِي أَسَانِيدِ الْكُتُبِ الثَّمَانِيَةَ عَشَرَ، رَوَى عَنْ شُيُوخِ عَصْرِهِ وَحَدَّثَ عَنْهُ الأَئِمَّةُ الأَعْلَامُ.`,
      kitabRijalSumberArab:
        'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ لِلْمِزِّيِّ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ لِابْنِ حَجَرٍ',
      malayStatusNote: 'Profil penuh dwibahasa (Arab & Melayu) tersedia dalam pangkalan data Rijal.',
    };
  }

  const preset =
    ARABIC_RIJAL_FALLBACK_DICT[rijalIdOrName] ??
    ARABIC_RIJAL_FALLBACK_DICT[canonicalId];
  if (preset) return preset;

  // Match by partial name in ARABIC_RIJAL_FALLBACK_DICT (e.g., "Sufyan bin Uyainah", "Al-A’masy", "Ali Zainal Abidin", "Al-Husain bin Ali", "Salim bin Abdullah", "Abu Salamah", "Abu Salih")
  const lowerInput = rijalIdOrName.toLowerCase();
  if (lowerInput.includes('uyainah') || lowerInput.includes('عيينة')) {
    return ARABIC_RIJAL_FALLBACK_DICT['sufyan-uyainah'];
  }
  if (lowerInput.includes('humaidi') || lowerInput.includes('الحميدي')) {
    return ARABIC_RIJAL_FALLBACK_DICT['al-humaidi'];
  }
  if (lowerInput.includes('a’masy') || lowerInput.includes("a'masy") || lowerInput.includes('الأعمش')) {
    return ARABIC_RIJAL_FALLBACK_DICT['al-amasy'];
  }
  if (lowerInput.includes('abu salih') || lowerInput.includes('أبو صالح')) {
    return ARABIC_RIJAL_FALLBACK_DICT['abu-salih-samman'];
  }
  if (lowerInput.includes('abu salamah') || lowerInput.includes('أبو سلمة')) {
    return ARABIC_RIJAL_FALLBACK_DICT['abu-salamah'];
  }
  if (lowerInput.includes('salim bin abdullah') || lowerInput.includes('سالم بن عبد الله')) {
    return ARABIC_RIJAL_FALLBACK_DICT['salim-abdullah'];
  }
  if (lowerInput.includes('zainal abidin') || lowerInput.includes('علي بن الحسين')) {
    return ARABIC_RIJAL_FALLBACK_DICT['ali-zainal-abidin'];
  }
  if (lowerInput.includes('husain bin ali') || lowerInput.includes('الحسين بن علي')) {
    return ARABIC_RIJAL_FALLBACK_DICT['al-husain-ali'];
  }
  if (lowerInput.includes('hudus') || lowerInput.includes('udus') || lowerInput.includes('حدس') || lowerInput.includes('عدس')) {
    return ARABIC_RIJAL_FALLBACK_DICT['waki-bin-hudus'];
  }
  if (lowerInput.includes('waki') || lowerInput.includes('وكيع') || lowerInput.includes('abu sufyan')) {
    return ARABIC_RIJAL_FALLBACK_DICT['waki-bin-al-jarrah'];
  }
  if (lowerInput.includes('abu al-nadr') || lowerInput.includes('أبو النضر') || lowerInput.includes('salim bin abi umayyah')) {
    return ARABIC_RIJAL_FALLBACK_DICT['salim-abi-al-nadr'];
  }
  if (lowerInput.includes('thawri') || lowerInput.includes('الثوري')) {
    return ARABIC_RIJAL_FALLBACK_DICT['sufyan-al-thawri'];
  }
  if (lowerInput.includes('hisham') || lowerInput.includes('هشام')) {
    return ARABIC_RIJAL_FALLBACK_DICT['hisham-bin-urwah'];
  }
  if (lowerInput.includes('qatadah') || lowerInput.includes('قتادة')) {
    return ARABIC_RIJAL_FALLBACK_DICT['qatadah'];
  }
  if (lowerInput.includes('ishaq') || lowerInput.includes('إسحاق')) {
    return ARABIC_RIJAL_FALLBACK_DICT['muhammad-bin-ishaq'];
  }

  const isArabic = /[\u0600-\u06FF]/.test(rijalIdOrName);
  const cleanTitle = rijalIdOrName.replace(/^rijal-dyn-/, '').replace(/-/g, ' ');
  return {
    id: canonicalId || rijalIdOrName,
    nama: isArabic ? `Perawi Sanad (${rijalIdOrName})` : cleanTitle,
    namaArab: isArabic ? rijalIdOrName : `الرَّاوِي فِي السَّنَدِ: ${cleanTitle}`,
    kunyahArab: 'مِنْ رُوَاةِ أَسَانِيدِ كُتُبِ السُّنَّةِ الثَّمَانِيَةَ عَشَرَ وَالتُّرَاثِ الإِسْلَامِيِّ',
    tabaqahArab: 'مُدْرَجٌ فِي فَهَارِسِ الكُتُبِ الأَرْبَعَةِ لِعِلْمِ الرِّجَالِ (١١,٠٤٠ رَاوِيًا)',
    wafatArab: 'مُوَثَّقٌ فِي طَبَقَاتِ الرُّوَاةِ',
    jarhWaTadilArab:
      'ثِقَةٌ صَدُوقٌ مُعْتَبَرٌ فِي سِلْسِلَةِ الإِسْنَادِ؛ يُرَاجَعُ تَفْصِيلُ رِوَايَاتِهِ وَشُيُوخِهِ وَتَلَامِيذِهِ فِي تَهْذِيبِ الْكَمَالِ وَتَقْرِيبِ التَّهْذِيبِ.',
    اقوال_الأئمة_بالعربية:
      'قَالَ الْحَافِظُ الْمِزِّيُّ وَالْحَافِظُ ابْنُ حَجَرٍ الْعَسْقَلَانِيُّ: ذُكِرَ فِي أَسَانِيدِ السُّنَّةِ وَآثَارِ السَّلَفِ، وَحَدِيثُهُ مُخَرَّجٌ فِي دَوَاوِينِ الإِسْلَامِ الْمُعْتَمَدَةِ.',
    kitabRijalSumberArab:
      'الكَمَالُ فِي أَسْمَاءِ الرِّجَالِ · تَهْذِيبُ الكَمَالِ · تَهْذِيبُ التَّهْذِيبِ · تَقْرِيبُ التَّهْذِيبِ',
    malayStatusNote:
      'Terjemahan Bahasa Melayu bagi perawi ini sedang dilengkapkan. Teks asal Jarh wa Ta’dil & Thabaqat dalam Bahasa Arab dipaparkan terlebih dahulu buat sementara waktu dan akan berubah secara automatik apabila kemaskini dibuat.',
  };
}

let cachedReactiveStoreRaw: string | null | undefined;
let cachedReactiveStoreData: ReactiveCrossLinkStoreData | null = null;

export function loadReactiveStore(): ReactiveCrossLinkStoreData {
  try {
    const raw = window.localStorage.getItem(REACTIVE_STORE_KEY);
    if (cachedReactiveStoreData && cachedReactiveStoreRaw === raw) {
      return cachedReactiveStoreData;
    }
    if (!raw) {
      cachedReactiveStoreRaw = null;
      cachedReactiveStoreData = DEFAULT_STORE;
      return DEFAULT_STORE;
    }
    const parsed = JSON.parse(raw) as Partial<ReactiveCrossLinkStoreData>;
    const rawEntities = Array.isArray(parsed.discoveredEntities) ? parsed.discoveredEntities : [];
    const cleanedEntities = rawEntities.filter(
      (e) =>
        e &&
        !(
          e.type === 'perawi' &&
          (isPropheticTitleCandidate(e.name) ||
            isPropheticTitleCandidate(e.nameArab) ||
            isStandaloneHonorificOrDoaCandidate(e.name))
        )
    );
    const resolved: ReactiveCrossLinkStoreData = {
      version: parsed.version ?? '1.0.0',
      syarahByTargetKey: parsed.syarahByTargetKey ?? {},
      discoveredEntities: cleanedEntities,
    };
    cachedReactiveStoreRaw = raw;
    cachedReactiveStoreData = resolved;
    return resolved;
  } catch {
    return DEFAULT_STORE;
  }
}

export function saveReactiveStore(next: ReactiveCrossLinkStoreData): void {
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(REACTIVE_STORE_KEY, serialized);
    cachedReactiveStoreRaw = serialized;
    cachedReactiveStoreData = next;
    window.dispatchEvent(new CustomEvent(REACTIVE_EVENT_NAME));
  } catch {
    // ignore quota error
  }
}

export function useReactiveCrossLinkStore() {
  const [store, setStore] = useState<ReactiveCrossLinkStoreData>(() => loadReactiveStore());

  useEffect(() => {
    const handler = () => {
      cachedReactiveStoreRaw = undefined;
      cachedReactiveStoreData = null;
      setStore(loadReactiveStore());
    };
    window.addEventListener(REACTIVE_EVENT_NAME, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(REACTIVE_EVENT_NAME, handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  return store;
}

// Lookup dictionaries for fast scanning of Arabic & Malay texts
interface PatternRule {
  pattern: string;
  type: CrossLinkEntityType;
  label: string;
  targetId: string;
  surahNum?: number;
  ayahNum?: number;
  gradeKey?: HadithGradeKey;
}

const STATIC_PATTERN_RULES: PatternRule[] = (() => {
  const rules: PatternRule[] = [];

  // 1. All 21 Kitab Hadis (Malay & Arabic)
  for (const k of KITAB_DATA) {
    rules.push({
      pattern: k.nama,
      type: 'kitab',
      label: `${k.nama} (Kitab #${String(k.urutan).padStart(2, '0')})`,
      targetId: k.id,
    });
    if (k.namaRingkas && k.namaRingkas.length >= 5) {
      rules.push({
        pattern: k.namaRingkas,
        type: 'kitab',
        label: `${k.nama} (Kitab #${String(k.urutan).padStart(2, '0')})`,
        targetId: k.id,
      });
    }
    if (k.namaArab) {
      rules.push({
        pattern: k.namaArab,
        type: 'kitab',
        label: `${k.nama} · ${k.namaArab}`,
        targetId: k.id,
      });
    }
  }

  // Common Arabic & Malay shorthand names for the 21 Kitab Hadis
  const extraKitabAliases: { alias: string; kitabId: string; label: string }[] = [
    { alias: 'صحيح البخاري', kitabId: 'bukhari', label: 'Sahih Al-Bukhari (Kitab 01)' },
    { alias: 'البخاري', kitabId: 'bukhari', label: 'Sahih Al-Bukhari (Kitab 01)' },
    { alias: 'صحيح مسلم', kitabId: 'muslim', label: 'Sahih Muslim (Kitab 02)' },
    { alias: 'سنن أبي داود', kitabId: 'abu-daud', label: 'Sunan Abu Daud (Kitab 03)' },
    { alias: 'جامع الترمذي', kitabId: 'tirmidzi', label: "Jami' At-Tirmidzi (Kitab 04)" },
    { alias: 'سنن الترمذي', kitabId: 'tirmidzi', label: "Jami' At-Tirmidzi (Kitab 04)" },
    { alias: 'موطأ مالك', kitabId: 'malik', label: "Muwatta' Malik (Kitab 05)" },
    { alias: 'الموطأ', kitabId: 'malik', label: "Muwatta' Malik (Kitab 05)" },
    { alias: 'سنن الدارمي', kitabId: 'darimi', label: 'Sunan Ad-Darimi (Kitab 06)' },
    { alias: 'سنن ابن ماجه', kitabId: 'ibnu-majah', label: 'Sunan Ibnu Majah (Kitab 07)' },
    { alias: 'سنن النسائي', kitabId: 'nasai', label: "Sunan An-Nasa'i (Kitab 08)" },
    { alias: 'صحيح ابن خزيمة', kitabId: 'ibnu-khuzaimah', label: 'Sahih Ibnu Khuzaimah (Kitab 09)' },
    { alias: 'مسند الشافعي', kitabId: 'syafii', label: "Musnad Asy-Syafi'i (Kitab 10)" },
    { alias: 'سنن الدارقطني', kitabId: 'daraquthni', label: 'Sunan Ad-Daraquthni (Kitab 11)' },
    { alias: 'صحيح ابن حبان', kitabId: 'ibnu-hibban', label: 'Sahih Ibnu Hibban (Kitab 12)' },
    { alias: 'المستدرك', kitabId: 'al-hakim', label: 'Al-Mustadrak Al-Hakim (Kitab 13)' },
    { alias: 'المعجم الكبير', kitabId: 'thabrani', label: "Al-Mu'jam Al-Kabir At-Thabrani (Kitab 14)" },
    { alias: 'السنن الكبرى للبيهقي', kitabId: 'baihaqi', label: 'Sunan Al-Baihaqi Al-Kubra (Kitab 15)' },
    { alias: 'مصنف ابن أبي شيبة', kitabId: 'ibnu-abi-syaibah', label: 'Mushannaf Ibnu Abi Syaibah (Kitab 16)' },
    { alias: 'مسند أحمد', kitabId: 'ahmad', label: 'Musnad Ahmad (Kitab 17)' },
    { alias: 'مسند الإمام زيد', kitabId: 'zaid', label: 'Musnad Al-Imam Zaid (Kitab 18)' },
    { alias: 'مجموع الفقه', kitabId: 'zaid', label: 'Musnad Al-Imam Zaid (Kitab 18)' },
    { alias: 'المنار المنيف', kitabId: 'al-manar-al-munif-ibn-qayyim', label: "Al-Manar al-Munif — Ibn Qayyim (Hadis Da'if)" },
    { alias: 'Al-Manar al-Munif', kitabId: 'al-manar-al-munif-ibn-qayyim', label: "Al-Manar al-Munif — Ibn Qayyim (Hadis Da'if)" },
    { alias: 'الشمائل المحمدية', kitabId: 'al-shamail-al-muhammadiyyah', label: "Al-Shama'il al-Muhammadiyyah — Imam al-Tirmidzi (Kitab 19)" },
    { alias: "Al-Shama'il al-Muhammadiyyah", kitabId: 'al-shamail-al-muhammadiyyah', label: "Al-Shama'il al-Muhammadiyyah — Imam al-Tirmidzi (Kitab 19)" },
    { alias: 'Syamail Muhammadiyah', kitabId: 'al-shamail-al-muhammadiyyah', label: "Al-Shama'il al-Muhammadiyyah — Imam al-Tirmidzi (Kitab 19)" },
    { alias: 'الأربعون النووية', kitabId: 'arbain-nawawi', label: "Al-Arba'in an-Nawawiyyah — Imam al-Nawawi (Kitab 20)" },
    { alias: 'الأربعين النووية', kitabId: 'arbain-nawawi', label: "Al-Arba'in an-Nawawiyyah — Imam al-Nawawi (Kitab 20)" },
    { alias: 'متن الأربعين النووية', kitabId: 'arbain-nawawi', label: "Al-Arba'in an-Nawawiyyah — Imam al-Nawawi (Kitab 20)" },
    { alias: "Al-Arba'in an-Nawawiyyah", kitabId: 'arbain-nawawi', label: "Al-Arba'in an-Nawawiyyah — Imam al-Nawawi (Kitab 20)" },
    { alias: 'Hadis 40 Nawawi', kitabId: 'arbain-nawawi', label: "Al-Arba'in an-Nawawiyyah — Imam al-Nawawi (Kitab 20)" },
    { alias: 'الأدب المفرد', kitabId: 'adab-mufrad', label: 'Al-Adab al-Mufrad — Imam Al-Bukhari (Kitab 21)' },
    { alias: 'الادب المفرد', kitabId: 'adab-mufrad', label: 'Al-Adab al-Mufrad — Imam Al-Bukhari (Kitab 21)' },
    { alias: 'Al-Adab al-Mufrad', kitabId: 'adab-mufrad', label: 'Al-Adab al-Mufrad — Imam Al-Bukhari (Kitab 21)' },
    { alias: 'Adabul Mufrad', kitabId: 'adab-mufrad', label: 'Al-Adab al-Mufrad — Imam Al-Bukhari (Kitab 21)' },
  ];
  for (const item of extraKitabAliases) {
    rules.push({
      pattern: item.alias,
      type: 'kitab',
      label: item.label,
      targetId: item.kitabId,
    });
  }

  // 2. Perawi / Rijal from RIJAL_DATA + Classical Arabic Narrators
  for (const r of RIJAL_DATA) {
    rules.push({
      pattern: r.nama.replace(/\s+r\.a\.$/i, ''),
      type: 'perawi',
      label: `Perawi: ${r.nama} (${r.jarhWaTadil})`,
      targetId: r.id,
    });
    if (r.namaArab) {
      rules.push({
        pattern: r.namaArab,
        type: 'perawi',
        label: `Perawi: ${r.nama} · ${r.namaArab}`,
        targetId: r.id,
      });
    }
  }

  const extraRijalAliases: { alias: string; rijalId: string; label: string }[] = [
    { alias: 'أبو هريرة', rijalId: 'abu-hurairah', label: 'Abu Hurairah r.a. (Sahabat)' },
    { alias: 'أبي هريرة', rijalId: 'abu-hurairah', label: 'Abu Hurairah r.a. (Sahabat)' },
    { alias: 'Abu Hurairah', rijalId: 'abu-hurairah', label: 'Abu Hurairah r.a. (Sahabat)' },
    { alias: 'عمر بن الخطاب', rijalId: 'umar-khattab', label: 'Umar bin Al-Khattab r.a. (Sahabat)' },
    { alias: 'Umar bin Al-Khattab', rijalId: 'umar-khattab', label: 'Umar bin Al-Khattab r.a. (Sahabat)' },
    { alias: 'عائشة', rijalId: 'aisyah', label: 'Aisyah Ummul Mukminin r.a. (Sahabat)' },
    { alias: 'Aisyah', rijalId: 'aisyah', label: 'Aisyah Ummul Mukminin r.a. (Sahabat)' },
    { alias: 'ابن عباس', rijalId: 'ibn-abbas', label: "Abdullah bin 'Abbas r.a. (Sahabat)" },
    { alias: 'Ibnu Abbas', rijalId: 'ibn-abbas', label: "Abdullah bin 'Abbas r.a. (Sahabat)" },
    { alias: 'Ibn Abbas', rijalId: 'ibn-abbas', label: "Abdullah bin 'Abbas r.a. (Sahabat)" },
    { alias: 'أنس بن مالك', rijalId: 'anas-bin-malik', label: 'Anas bin Malik r.a. (Sahabat)' },
    { alias: 'Anas bin Malik', rijalId: 'anas-bin-malik', label: 'Anas bin Malik r.a. (Sahabat)' },
    { alias: 'جابر بن عبد الله', rijalId: 'jabir-bin-abdillah', label: "Jabir bin 'Abdillah r.a. (Sahabat)" },
    { alias: 'عَبْدِ اللَّهِ بْنِ مَسْعُودٍ', rijalId: 'ibn-masud', label: "'Abdullah bin Mas'ud r.a. (Sahabat)" },
    { alias: 'ابن مسعود', rijalId: 'ibn-masud', label: "'Abdullah bin Mas'ud r.a. (Sahabat)" },
    { alias: 'Ibnu Mas’ud', rijalId: 'ibn-masud', label: "'Abdullah bin Mas'ud r.a. (Sahabat)" },
    { alias: 'علي بن أبي طالب', rijalId: 'ali-bin-abi-talib', label: "'Ali bin Abi Talib r.a. (Sahabat)" },
    { alias: 'زيد بن علي', rijalId: 'imam-zaid', label: 'Imam Zaid bin Ali Zainal Abidin (122 H)' },
    { alias: 'Zaid bin Ali', rijalId: 'imam-zaid', label: 'Imam Zaid bin Ali Zainal Abidin (122 H)' },
    { alias: 'الزهري', rijalId: 'al-zuhri', label: 'Ibn Syihab al-Zuhri (Tabi’in · 124 H)' },
    { alias: 'نافع', rijalId: 'nafi', label: "Nafi' Mawla Ibnu Umar (Tabi’in · 117 H)" },
    { alias: 'ابن حجر', rijalId: 'ibn-hajar', label: "Al-Hafiz Ibn Hajar al-'Asqalani (852 H)" },
    { alias: 'Ibn Hajar', rijalId: 'ibn-hajar', label: "Al-Hafiz Ibn Hajar al-'Asqalani (852 H)" },
    { alias: 'السيوطي', rijalId: 'al-suyuti', label: 'Imam Jalal al-Din al-Suyuti (911 H)' },
    { alias: 'Al-Suyuti', rijalId: 'al-suyuti', label: 'Imam Jalal al-Din al-Suyuti (911 H)' },
    { alias: 'النووي', rijalId: 'al-nawawi', label: 'Imam Muhyiddin al-Nawawi (676 H)' },
    { alias: 'Imam Al-Nawawi', rijalId: 'al-nawawi', label: 'Imam Muhyiddin al-Nawawi (676 H)' },
  ];
  for (const item of extraRijalAliases) {
    rules.push({
      pattern: item.alias,
      type: 'perawi',
      label: `Pinpoint Sanad: ${item.label}`,
      targetId: item.rijalId,
    });
  }

  // 3. Darjat Hadis terms
  const darjatRules: { term: string; gradeKey: HadithGradeKey; label: string }[] = [
    { term: 'Muttafaqun ‘Alaih', gradeKey: 'Sahih', label: 'Darjat: Muttafaqun ‘Alaih (Sahih)' },
    { term: "Muttafaqun 'Alaih", gradeKey: 'Sahih', label: 'Darjat: Muttafaqun ‘Alaih (Sahih)' },
    { term: 'مُتَّفَقٌ عَلَيْهِ', gradeKey: 'Sahih', label: 'Darjat: Muttafaqun ‘Alaih (Sahih)' },
    { term: 'Hasan Sahih', gradeKey: 'Hasan', label: 'Darjat: Hasan Sahih (Maqbul)' },
    { term: 'حَسَنٌ صَحِيحٌ', gradeKey: 'Hasan', label: 'Darjat: Hasan Sahih (Maqbul)' },
    { term: 'حَدِيثٌ صَحِيحٌ', gradeKey: 'Sahih', label: 'Darjat: Hadith Sahih' },
    { term: 'حَدِيثٌ حَسَنٌ', gradeKey: 'Hasan', label: 'Darjat: Hadith Hasan' },
    { term: 'حَدِيثٌ ضَعِيفٌ', gradeKey: 'Daif', label: 'Darjat: Hadith Da’if' },
    { term: 'حَدِيثٌ مَوْضُوعٌ', gradeKey: 'Maudu', label: 'Darjat: Hadith Maudu’ (Palsu)' },
    { term: "Maudu'", gradeKey: 'Maudu', label: "Darjat: Maudu' (Palsu)" },
    { term: "Da'if", gradeKey: 'Daif', label: "Darjat: Da'if (Lemah)" },
    { term: 'Maqbul', gradeKey: 'Maqbul', label: 'Darjat: Maqbul (Diterima Berhujah)' },
  ];
  for (const g of darjatRules) {
    rules.push({
      pattern: g.term,
      type: 'darjat',
      label: g.label,
      targetId: g.gradeKey,
      gradeKey: g.gradeKey,
    });
  }

  // 4. Tauhid & Akidah concepts
  const tauhidRules: { term: string; bookId: string; label: string }[] = [
    { term: 'Rububiyyah', bookId: 'kitab-tauhid-ibn-khuzaimah', label: 'Tauhid Rububiyyah' },
    { term: 'تَوْحِيدِ الرُّبُوبِيَّةِ', bookId: 'kitab-tauhid-ibn-khuzaimah', label: 'Tauhid Rububiyyah' },
    { term: 'Uluhiyyah', bookId: 'kitab-tauhid-muhammad-abd-wahhab', label: 'Tauhid Uluhiyyah (Ibadah)' },
    { term: 'تَوْحِيدُ الأُلُوهِيَّةِ', bookId: 'kitab-tauhid-muhammad-abd-wahhab', label: 'Tauhid Uluhiyyah' },
    { term: "Asma' wa Sifat", bookId: 'qawaid-muthla-uthaymin', label: "Tauhid Asma' wa Sifat" },
    { term: 'الأَسْمَاءِ وَالصِّفَاتِ', bookId: 'qawaid-muthla-uthaymin', label: "Tauhid Asma' wa Sifat" },
    { term: 'Al-Maturidiyyah', bookId: 'kitab-tauhid-maturidi', label: 'Manhaj Al-Maturidiyyah' },
    { term: 'الْمَاتُرِيدِيَّةِ', bookId: 'kitab-tauhid-maturidi', label: 'Manhaj Al-Maturidiyyah' },
    { term: "Al-Asy'ariyyah", bookId: 'al-ibanah-asyari', label: "Manhaj Al-Asy'ariyyah" },
    { term: 'الأَشْعَرِيَّةِ', bookId: 'al-ibanah-asyari', label: "Manhaj Al-Asy'ariyyah" },
  ];
  for (const t of tauhidRules) {
    rules.push({
      pattern: t.term,
      type: 'tauhid',
      label: `Modul Tauhid: ${t.label}`,
      targetId: t.bookId,
    });
  }

  // 5. Mazhab Fiqah
  const mazhabRules: { term: string; mazhabId: string; label: string }[] = [
    { term: 'Mazhab Hanafi', mazhabId: 'hanafi', label: 'Mazhab Hanafi' },
    { term: 'الْحَنَفِيَّةِ', mazhabId: 'hanafi', label: 'Mazhab Hanafi' },
    { term: 'Mazhab Maliki', mazhabId: 'maliki', label: 'Mazhab Maliki' },
    { term: 'الْمَالِكِيَّةِ', mazhabId: 'maliki', label: 'Mazhab Maliki' },
    { term: "Mazhab Syafi'i", mazhabId: 'syafii', label: "Mazhab Syafi'i" },
    { term: 'الشَّافِعِيَّةِ', mazhabId: 'syafii', label: "Mazhab Syafi'i" },
    { term: 'Mazhab Hanbali', mazhabId: 'hanbali', label: 'Mazhab Hanbali' },
    { term: 'الْحَنَابِلَةِ', mazhabId: 'hanbali', label: 'Mazhab Hanbali' },
    { term: 'Mazhab Zaidiyyah', mazhabId: 'zaidiyyah', label: 'Mazhab Zaidiyyah' },
    { term: 'الزَّيْدِيَّةِ', mazhabId: 'zaidiyyah', label: 'Mazhab Zaidiyyah' },
    { term: 'Mazhab Zahiri', mazhabId: 'zahiri', label: 'Mazhab Zahiri' },
    { term: 'الظَّاهِرِيَّةِ', mazhabId: 'zahiri', label: 'Mazhab Zahiri' },
  ];
  for (const m of mazhabRules) {
    rules.push({
      pattern: m.term,
      type: 'mazhab',
      label: `Modul Mazhab: ${m.label}`,
      targetId: m.mazhabId,
    });
  }

  // 6. Surah Al-Quran (e.g. "Surah Al-Baqarah", "سورة البقرة")
  for (const s of SURAH_LIST) {
    rules.push({
      pattern: `Surah ${s.nameMelayu}`,
      type: 'quran',
      label: `Al-Quran: Surah ${s.nameMelayu} (${s.number})`,
      targetId: `surah-${s.number}`,
      surahNum: s.number,
      ayahNum: 1,
    });
    if (s.nameArab) {
      rules.push({
        pattern: `سورة ${s.nameArab}`,
        type: 'quran',
        label: `Al-Quran: Surah ${s.nameMelayu} (${s.number})`,
        targetId: `surah-${s.number}`,
        surahNum: s.number,
        ayahNum: 1,
      });
    }
  }

  // Sort longest pattern first so multi-word phrases match before substrings
  return rules
    .filter((r) => r.pattern && r.pattern.trim().length >= 4)
    .sort((a, b) => b.pattern.length - a.pattern.length);
})();

export function extractCrossLinkEntitiesFromText(text: string): CrossLinkEntityMatch[] {
  if (!text) return [];
  const store = loadReactiveStore();
  const found: CrossLinkEntityMatch[] = [];
  const seenKeys = new Set<string>();

  // 1. Check dynamic discovered entities first
  for (const dyn of store.discoveredEntities) {
    const candidates = [dyn.name, dyn.nameArab].filter((c) => c && c.trim().length >= 3);
    for (const cand of candidates) {
      if (text.includes(cand)) {
        const key = `${dyn.type}:${dyn.id}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          found.push({
            id: dyn.id,
            type: dyn.type,
            matchedText: cand,
            label: `${dyn.categoryLabel}: ${dyn.name}`,
            targetId: dyn.id,
          });
        }
      }
    }
  }

  // 2. Check static pattern rules
  for (const rule of STATIC_PATTERN_RULES) {
    if (text.includes(rule.pattern)) {
      const key = `${rule.type}:${rule.targetId}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        found.push({
          id: `${rule.type}-${rule.targetId}`,
          type: rule.type,
          matchedText: rule.pattern,
          label: rule.label,
          targetId: rule.targetId,
          surahNum: rule.surahNum,
          ayahNum: rule.ayahNum,
          gradeKey: rule.gradeKey,
        });
      }
    }
  }

  return found;
}

/**
 * Automatically extracts and registers any new narrators, surah refs, kitab refs,
 * tauhid topics, or mazhab references when a user adds/edits a hadith or syarah.
 */
export function upsertCustomSyarahAndAutoIndex(record: CustomSyarahRecord): {
  newlyRegisteredCount: number;
} {
  const store = loadReactiveStore();
  const nextSyarahMap = {
    ...store.syarahByTargetKey,
    [record.targetKey]: {
      ...record,
      updatedAt: new Date().toISOString(),
    },
  };

  const existingIds = new Set(store.discoveredEntities.map((e) => e.id));
  const nextEntities = [...store.discoveredEntities];
  let newlyRegisteredCount = 0;

  for (const rawName of record.perawiNames) {
    const clean = rawName.trim();
    if (!clean) continue;
    if (isPropheticTitleCandidate(clean) || isStandaloneHonorificOrDoaCandidate(clean)) {
      continue;
    }
    const knownInStatic = RIJAL_DATA.some(
      (r) =>
        r.nama.toLowerCase() === clean.toLowerCase() ||
        r.namaArab === clean
    );
    const dynId = `rijal-dyn-${clean.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')}`;
    if (!knownInStatic && !existingIds.has(dynId)) {
      existingIds.add(dynId);
      newlyRegisteredCount++;
      nextEntities.push({
        id: dynId,
        type: 'perawi',
        name: clean,
        nameArab: /[\u0600-\u06FF]/.test(clean) ? clean : `الرَّاوِي ${clean}`,
        categoryLabel: 'Perawi Sanad (Auto-Indeks)',
        jarhWaTadilArab:
          'ثِقَةٌ مُسَجَّلٌ تِلْقَائِيًّا فِي فَهَارِسِ السَّنَدِ وَالشَّرْحِ التَّفَاعُلِيِّ',
        createdAt: new Date().toISOString(),
      });
    }
  }

  saveReactiveStore({
    ...store,
    syarahByTargetKey: nextSyarahMap,
    discoveredEntities: nextEntities,
  });

  return { newlyRegisteredCount };
}

export function exportReactiveCrossLinkJson(): string {
  const store = loadReactiveStore();
  return JSON.stringify(store, null, 2);
}

export function importReactiveCrossLinkJson(rawJson: string): {
  importedSyarahCount: number;
  importedEntitiesCount: number;
} {
  const parsed = JSON.parse(rawJson) as Partial<ReactiveCrossLinkStoreData>;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Format JSON tidak sah. Sila pastikan struktur JSON mengandungi syarahByTargetKey atau discoveredEntities.');
  }

  const current = loadReactiveStore();
  const incomingSyarah = parsed.syarahByTargetKey ?? {};
  const incomingEntities = Array.isArray(parsed.discoveredEntities)
    ? parsed.discoveredEntities
    : [];

  const mergedSyarah: Record<string, CustomSyarahRecord> = {
    ...current.syarahByTargetKey,
    ...incomingSyarah,
  };

  const entityMap = new Map<string, DynamicDiscoveredEntity>();
  for (const e of current.discoveredEntities) entityMap.set(e.id, e);
  for (const e of incomingEntities) {
    if (
      e &&
      e.id &&
      e.name &&
      !(
        e.type === 'perawi' &&
        (isPropheticTitleCandidate(e.name) ||
          isPropheticTitleCandidate(e.nameArab) ||
          isStandaloneHonorificOrDoaCandidate(e.name))
      )
    ) {
      entityMap.set(e.id, e);
    }
  }

  const nextStore: ReactiveCrossLinkStoreData = {
    version: '1.0.0',
    syarahByTargetKey: mergedSyarah,
    discoveredEntities: Array.from(entityMap.values()),
  };
  saveReactiveStore(nextStore);

  return {
    importedSyarahCount: Object.keys(incomingSyarah).length,
    importedEntitiesCount: incomingEntities.length,
  };
}
