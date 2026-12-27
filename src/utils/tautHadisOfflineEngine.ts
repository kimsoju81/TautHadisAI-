import { SURAH_LIST } from '../data/quranData';
import type { Hadith, Kitab } from '../types/hadith';
import { normalizeArabicText } from './arabic';
import {
  computeSemanticVector,
  levenshteinDist,
  normalizePlainLatin,
  queryOfflineIndexedDBStreamingAsync,
  releaseOfflineSearchTransientMemory,
  stemMalayWord,
  type HybridSearchHit,
} from './tautHadisVectorIndex';

export interface OfflineRecordMatch {
  id: string;
  book_name?: string;
  book?: string;
  title?: string;
  text?: string;
  content?: string;
  arabic?: string;
  source?: string;
  moduleLabel?: string;
  grade?: string;
  refLabel?: string;
  score: number;
}

export interface SearchIndexedDBOptions {
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
  maxResults?: number;
}

export const REGRESSION_15_QUESTIONS: string[] = [
  'Apakah hukum niat dalam setiap amalan berdasarkan hadis sahih?',
  'Bagaimanakah pembahagian air mutlak dan ukuran dua kolah dalam bersuci?',
  'Apakah rukun wuduk dan perkara yang membatalkan wuduk?',
  'Terangkan syarat sah tayamum dan perbezaan antara mazhab.',
  'Apakah syarat solat jamak dan qasar bagi musafir?',
  'Bagaimanakah cara menyucikan najis mughallazah, mukhaffafah, dan mutawassitah?',
  'Apakah perbezaan makmum muafiq dan makmum masbuk dalam solat berjemaah?',
  'Terangkan peristiwa Israk dan Mikraj secara ringkas.',
  'Apakah perbezaan hadis sahih, hasan, dan daif?',
  'Bolehkah beramal dengan hadis daif dalam fadhail amal?',
  'Apakah rukun Islam dan rukun Iman yang wajib diketahui?',
  'Apakah hikmah dan adab menuntut ilmu dalam Islam?',
  'Bagaimanakah tatacara pengurusan jenazah yang asas?',
  'Apakah maksud istinjak dan syarat menggunakan batu?',
  'Apakah wirid dan doa ringkas selepas solat fardu?',
];

// ============================================================================
// 1. QUERY PRE-PROCESSING: SLANG NORMALIZER, TYPO TOLERANCE & SYNONYMS
// ============================================================================

const MULTIWORD_SLANG_MAP: Array<[RegExp, string]> = [
  [/\bmcm\s+mana\b/gi, 'bagaimana'],
  [/\bmcm\s+mne\b/gi, 'bagaimana'],
  [/\bmacam\s+mana\b/gi, 'bagaimana'],
  [/\bx\s+faham\b/gi, 'tidak faham'],
  [/\btak\s+faham\b/gi, 'tidak faham'],
  [/\bpaham\s+x\b/gi, 'faham tidak'],
  [/\bkat\s+mne\b/gi, 'di mana'],
  [/\bkat\s+mana\b/gi, 'di mana'],
  [/\bambil\s+air\s+sembahyang\b/gi, 'wuduk'],
  [/\bair\s+sembahyang\b/gi, 'wuduk'],
  [/\bsembahyang\s+jemaah\b/gi, 'solat berjemaah'],
  [/\bsembahyang\s+jumaat\b/gi, 'solat jumaat'],
  [/\bdua\s+kulah\b/gi, 'dua kolah'],
  [/\bmandi\s+junub\b/gi, 'mandi wajib janabah'],
  [/\bhadits\b/gi, 'hadis'],
  [/\bhadith\b/gi, 'hadis'],
  [/\bibnu\s+kasir\b/gi, 'ibn kathir'],
  [/\bibnu\s+kathir\b/gi, 'ibn kathir'],
  [/\bjalalain\b/gi, 'jalalayn'],
  [/\bbidaah\b/gi, 'bidah'],
  [/\bbidah\b/gi, 'bidah'],
];

const SINGLE_SLANG_AND_TYPO_MAP: Record<string, string> = {
  hkm: 'hukum',
  hkum: 'hukum',
  jmh: 'jumaat',
  jmaat: 'jumaat',
  sohih: 'sahih',
  shahih: 'sahih',
  shohih: 'sahih',
  sahh: 'sahih',
  dhoif: 'daif',
  dhaif: 'daif',
  doif: 'daif',
  maudhu: 'maudu',
  maudho: 'maudu',
  mauduat: 'maudu',
  bkn: 'bukan',
  takde: 'tiada',
  xde: 'tiada',
  camne: 'bagaimana',
  cmne: 'bagaimana',
  cmna: 'bagaimana',
  cemana: 'bagaimana',
  sbb: 'sebab',
  ape: 'apa',
  apkh: 'apakah',
  sembahyang: 'solat',
  sholat: 'solat',
  shalat: 'solat',
  solatt: 'solat',
  puase: 'puasa',
  posa: 'puasa',
  saum: 'puasa',
  siyam: 'puasa',
  duit: 'wang',
  nape: 'kenapa',
  knp: 'kenapa',
  mne: 'mana',
  brp: 'berapa',
  dgn: 'dengan',
  utk: 'untuk',
  kpd: 'kepada',
  yg: 'yang',
  dlm: 'dalam',
  slps: 'selepas',
  sblm: 'sebelum',
  wudu: 'wuduk',
  wudhu: 'wuduk',
  wudlu: 'wuduk',
  udhu: 'wuduk',
  tayammum: 'tayamum',
  tayamun: 'tayamum',
  qosor: 'qasar',
  qashar: 'qasar',
  jama: 'jamak',
  isra: 'israk',
  miraj: 'mikraj',
  syafie: 'syafii',
  syafei: 'syafii',
  hambali: 'hanbali',
  alquran: 'quran',
  ibadah: 'ibadat',
  akidah: 'aqidah',
  fadhail: 'fadail',
  fadilat: 'kelebihan',
  fadhilat: 'kelebihan',
  mughalazah: 'mughallazah',
  mugholazoh: 'mughallazah',
  mukhafafah: 'mukhaffafah',
  mutawasitah: 'mutawassitah',
  istinja: 'istinjak',
  tawakkal: 'tawakal',
  syukran: 'terima kasih',
  asslm: 'assalamualaikum',
  slm: 'salam',
};

// Domain lexicon for Levenshtein typo correction (for misspelled words not in exact map)
const ISLAMIC_MALAY_LEXICON: string[] = [
  'solat', 'sembahyang', 'wuduk', 'tayamum', 'mandi', 'janabah', 'junub', 'hadis', 'sahih',
  'hasan', 'daif', 'maudu', 'mutawatir', 'ahad', 'sunnah', 'syariat', 'hukum', 'wajib',
  'sunat', 'haram', 'makruh', 'harus', 'batal', 'syarat', 'rukun', 'niat', 'ikhlas',
  'musafir', 'jamak', 'qasar', 'taqdim', 'takhir', 'jemaah', 'berjemaah', 'muafiq',
  'masbuk', 'imam', 'makmum', 'fatihah', 'rukuk', 'iktidal', 'sujud', 'tahiyat', 'qunut',
  'tamakninah', 'takbir', 'tahajjud', 'tarawih', 'dhuha', 'witir', 'rawatib', 'jumaat',
  'khutbah', 'azan', 'iqamah', 'kiblat', 'masjid', 'najis', 'mughallazah', 'mukhaffafah',
  'mutawassitah', 'sertu', 'istinjak', 'mutlak', 'mustamal', 'qullatain', 'kolah', 'puasa',
  'ramadan', 'sahur', 'berbuka', 'fidyah', 'zakat', 'fitrah', 'nisab', 'asnaf', 'sedekah',
  'infaq', 'wakaf', 'haji', 'umrah', 'tawaf', 'ihram', 'arafah', 'korban', 'tauhid',
  'aqidah', 'iman', 'syirik', 'kufur', 'munafik', 'takdir', 'tawakal', 'taubat', 'istighfar',
  'zikir', 'wirid', 'tasbih', 'tahmid', 'tahlil', 'selawat', 'doa', 'quran', 'tafsir',
  'surah', 'ayat', 'asbab', 'nuzul', 'sirah', 'hijrah', 'israk', 'mikraj', 'badar',
  'uhud', 'khandaq', 'madinah', 'mekah', 'rasulullah', 'sahabat', 'jenazah', 'kafan',
  'kubur', 'talkin', 'nikah', 'kahwin', 'talak', 'nafkah', 'mahar', 'iddah', 'akhlak',
  'ghibah', 'fitnah', 'hasad', 'sabar', 'syukur', 'amanah', 'riba', 'muamalat', 'hutang',
  'halal', 'syubhah', 'mazhab', 'syafii', 'hanafi', 'maliki', 'hanbali', 'zaidiyyah',
  'bukhari', 'muslim', 'tirmidzi', 'nasai', 'ahmad', 'malik', 'arbain', 'nawawi',
  'adab', 'mufrad', 'shamail', 'kathir', 'jalalayn', 'raheeq', 'wasitiyyah', 'jurumiyah',
  'rijal', 'perawi', 'sanad', 'isnad', 'thiqah', 'dabit', 'mustalah', 'takhrij', 'bidah',
  'khilaf', 'ijmak', 'qiyas', 'aurat', 'hijab', 'ilmu', 'ulama', 'kiamat', 'dajjal',
  'syurga', 'neraka', 'syafaat', 'barzakh', 'silaturahim', 'ibubapa', 'derhaka', 'qanaah',
];

const LEXICON_SET = new Set(ISLAMIC_MALAY_LEXICON);

const MULTILINGUAL_SYNONYM_GROUPS: string[][] = [
  ['solat', 'sembahyang', 'sholat', 'shalat', 'fardu', 'صلاة', 'الصلاة'],
  ['wuduk', 'wudhu', 'wudlu', 'bersuci', 'taharah', 'وضوء', 'الوضوء'],
  ['niat', 'nawaitu', 'ikhlas', 'tujuan', 'amal', 'نية', 'النية'],
  ['najis', 'kotoran', 'mughallazah', 'mukhaffafah', 'mutawassitah', 'sertu', 'anjing', 'نجاسة'],
  ['air', 'dua kolah', 'kolah', 'qullatain', 'mutlak', 'mustamal', 'ماء', 'قلتين'],
  ['tayamum', 'tayammum', 'debu', 'tanah suci', 'تيمم'],
  ['jamak', 'qasar', 'musafir', 'perjalanan', 'taqdim', 'takhir', 'جمع', 'قصر', 'سفر'],
  ['puasa', 'ramadan', 'ramadhan', 'saum', 'siyam', 'sahur', 'berbuka', 'صوم', 'صيام', 'رمضان'],
  ['zakat', 'fitrah', 'nisab', 'haul', 'asnaf', 'sedekah', 'infaq', 'زكاة', 'صدقة'],
  ['hadis', 'hadith', 'hadits', 'riwayat', 'sunnah', 'matan', 'حديث', 'سنة'],
  ['sahih', 'shahih', 'muttafaqun', 'maqbul', 'صحيح'],
  ['daif', 'dhaif', 'lemah', 'maudu', 'palsu', 'munkar', 'ضعيف', 'موضوع'],
  ['israk', 'isra', 'mikraj', 'miraj', 'buraq', 'langit', 'إسراء', 'معراج'],
  ['jenazah', 'kafan', 'talkin', 'tahlil', 'kubur', 'mati', 'جنازة'],
  ['muafiq', 'masbuk', 'imam', 'makmum', 'berjemaah', 'jemaah', 'جماعة'],
  ['zikir', 'wirid', 'doa', 'tasbih', 'istighfar', 'selawat', 'tahlil', 'ذكر', 'دعاء'],
  ['ilmu', 'ulama', 'kitab', 'belajar', 'menuntut', 'guru', 'علم'],
  ['iman', 'tauhid', 'akidah', 'aqidah', 'allah', 'rukun iman', 'إيمان', 'توحيد'],
  ['tafsir', 'quran', 'alquran', 'surah', 'ayat', 'tadabbur', 'تفسير', 'قرآن'],
  ['sirah', 'sejarah', 'nabi', 'rasulullah', 'hijrah', 'badar', 'uhud', 'سيرة'],
  ['sanad', 'perawi', 'rijal', 'isnad', 'thiqah', 'tabaqah', 'سند', 'رجال'],
  ['mazhab', 'syafii', 'hanafi', 'maliki', 'hanbali', 'khilaf', 'qaul', 'مذهب', 'فقه'],
  ['nikah', 'kahwin', 'suami', 'isteri', 'nafkah', 'talak', 'cerai', 'نكاح', 'طلاق'],
  ['bidah', 'bidaah', 'hasanah', 'dolalah', 'inovasi', 'بدعة'],
  ['riba', 'jual beli', 'muamalat', 'hutang', 'halal', 'haram', 'rezeki', 'ربا'],
  ['ibu', 'bapa', 'ayah', 'emak', 'derhaka', 'berbakti', 'birrul walidain', 'والدين'],
  ['istinjak', 'batu', 'kencing', 'tandas', 'qada hajat', 'استنجاء'],
  ['sabar', 'sedih', 'risau', 'tenang', 'ujian', 'musibah', 'tawakal', 'صبر', 'توكل'],
];

const STOPWORDS = new Set([
  'apa', 'apakah', 'bagaimana', 'bagaimanakah', 'siapa', 'siapakah', 'bila', 'bilakah',
  'kenapa', 'mengapa', 'dimana', 'mana', 'di', 'ke', 'dari', 'daripada', 'dan', 'atau',
  'yang', 'untuk', 'dengan', 'dalam', 'pada', 'itu', 'ini', 'adalah', 'ialah', 'tentang',
  'mengenai', 'secara', 'boleh', 'bolehkah', 'terangkan', 'jelaskan', 'nyatakan',
  'ceritakan', 'huraikan', 'ringkas', 'sila', 'tolong', 'saya', 'aku', 'kita', 'anda',
  'awak', 'kamu', 'dia', 'ia', 'tersebut', 'bagi', 'sebagai', 'oleh', 'akan', 'sudah',
  'telah', 'belum', 'tidak', 'bukan', 'tiada', 'ada', 'lagi', 'pula', 'juga', 'kalau',
  'jika', 'bila', 'macam', 'seperti', 'kah', 'lah', 'pun', 'ya', 'mohon', 'minta', 'tanya',
  'soalan', 'jawapan', 'berdasarkan', 'menurut', 'dalam', 'mod', 'offline', 'online',
]);

function normalizeAndCorrectQueryText(rawQuery: string): {
  cleanedText: string;
  corrections: Array<{ from: string; to: string }>;
} {
  let working = String(rawQuery || '').trim();
  for (const [pattern, replacement] of MULTIWORD_SLANG_MAP) {
    working = working.replace(pattern, replacement);
  }

  const norm = normalizePlainLatin(working);
  if (!norm) return { cleanedText: '', corrections: [] };

  const tokens = norm.split(' ');
  const corrections: Array<{ from: string; to: string }> = [];
  const correctedTokens: string[] = [];

  for (const tok of tokens) {
    if (!tok) continue;
    const slangFix = SINGLE_SLANG_AND_TYPO_MAP[tok];
    if (slangFix) {
      if (slangFix !== tok) corrections.push({ from: tok, to: slangFix });
      for (const part of slangFix.split(' ')) {
        correctedTokens.push(part);
      }
      continue;
    }

    // Check Levenshtein against domain lexicon if token >= 5 chars and not already known
    if (tok.length >= 5 && !LEXICON_SET.has(tok) && !STOPWORDS.has(tok) && !/^\d+$/.test(tok)) {
      let bestMatch = '';
      let bestDist = 99;
      const maxAllowed = tok.length >= 8 ? 2 : 1;
      for (const lex of ISLAMIC_MALAY_LEXICON) {
        if (Math.abs(lex.length - tok.length) > maxAllowed) continue;
        const d = levenshteinDist(tok, lex);
        if (d <= maxAllowed && d < bestDist) {
          bestDist = d;
          bestMatch = lex;
          if (d === 1) break;
        }
      }
      if (bestMatch) {
        corrections.push({ from: tok, to: bestMatch });
        correctedTokens.push(bestMatch);
        continue;
      }
    }

    correctedTokens.push(tok);
  }

  return {
    cleanedText: correctedTokens.join(' ').trim(),
    corrections,
  };
}

// ============================================================================
// 2. CONTEXTUAL FOLLOW-UP EXPANDER, INTENT & ENTITY EXTRACTOR
// ============================================================================

type QueryIntent =
  | 'tanya_perbandingan_mazhab'
  | 'tanya_status_hadis'
  | 'tanya_fadail_amal'
  | 'tanya_hukum'
  | 'tanya_cara_kaifiat'
  | 'tanya_tafsir_quran'
  | 'tanya_perawi'
  | 'tanya_kisah_sejarah'
  | 'tanya_dalil'
  | 'tanya_kuantiti'
  | 'rujukan_umum';

type DetectedEmotion =
  | 'sedih_kecewa'
  | 'takut_risau'
  | 'marah'
  | 'keliru'
  | 'niat_amal_baik'
  | null;

interface AnalyzedQuery {
  rawQuery: string;
  effectiveQuery: string;
  normalizedQuery: string;
  corrections: Array<{ from: string; to: string }>;
  usedHistoryContext: boolean;
  intent: QueryIntent;
  intentLabel: string;
  emotion: DetectedEmotion;
  coreTokens: string[];
  coreStems: string[];
  expandedTerms: string[];
  arabicTerms: string[];
  targetModules: string[];
  targetBookHints: string[];
  surahNumberHint: number | null;
  wantsWeakOrMauduInfo: boolean;
  queryVector: number[];
}

const BOOK_HINT_PATTERNS: Array<{ pattern: RegExp; hint: string; moduleId?: string }> = [
  { pattern: /\bbukhari\b/i, hint: 'bukhari', moduleId: 'kitab' },
  { pattern: /\bmuslim\b/i, hint: 'muslim', moduleId: 'kitab' },
  { pattern: /\btirmidzi|tirmizi\b/i, hint: 'tirmidzi', moduleId: 'kitab' },
  { pattern: /\babu daud|abi dawud|abu dawud\b/i, hint: 'abu-daud', moduleId: 'kitab' },
  { pattern: /\bnasai\b/i, hint: 'nasai', moduleId: 'kitab' },
  { pattern: /\bibnu majah|ibn majah\b/i, hint: 'ibnu-majah', moduleId: 'kitab' },
  { pattern: /\bmusnad ahmad|imam ahmad\b/i, hint: 'ahmad', moduleId: 'kitab' },
  { pattern: /\bmuwatta|imam malik\b/i, hint: 'malik', moduleId: 'kitab' },
  { pattern: /\barbain|40 hadis|hadis 40\b/i, hint: 'arbain', moduleId: 'kitab' },
  { pattern: /\badab mufrad|adab al-mufrad\b/i, hint: 'adab-mufrad', moduleId: 'kitab' },
  { pattern: /\bshamail|syamail\b/i, hint: 'shamail', moduleId: 'kitab' },
  { pattern: /\briyadus|riyadhus|salihin\b/i, hint: 'riyadh', moduleId: 'kitab' },
  { pattern: /\bibn kathir|ibnu kathir\b/i, hint: 'ibn-kathir', moduleId: 'tafsir' },
  { pattern: /\bjalalayn|jalalain\b/i, hint: 'jalalayn', moduleId: 'tafsir' },
  { pattern: /\bal-azhar|hamka\b/i, hint: 'al-azhar', moduleId: 'tafsir' },
  { pattern: /\btabari\b/i, hint: 'tabari', moduleId: 'tafsir' },
  { pattern: /\bal-umm\b/i, hint: 'al-umm', moduleId: 'mazhab' },
  { pattern: /\braheeq|makhtum\b/i, hint: 'raheeq', moduleId: 'sirah' },
  { pattern: /\bibn hisham|ibnu hisyam\b/i, hint: 'ibn-hisham', moduleId: 'sirah' },
  { pattern: /\bwasitiyyah\b/i, hint: 'wasitiyyah', moduleId: 'tauhid' },
  { pattern: /\bwahidi\b/i, hint: 'wahidi', moduleId: 'asbab' },
  { pattern: /\bsuyuti\b/i, hint: 'suyuti', moduleId: 'asbab' },
  { pattern: /\bsilsilah.*daifah\b/i, hint: 'silsilah-al-daifah', moduleId: 'hadis-daif' },
  { pattern: /\bmauduat|ibn al-jawzi|ibnu jauzi\b/i, hint: 'mauduat', moduleId: 'hadis-daif' },
  { pattern: /\bjurumiyah|ajurrumiyyah|nahu\b/i, hint: 'jurumiyah', moduleId: 'tauhid' },
];

function detectEmotion(normText: string): DetectedEmotion {
  if (/\b(sedih|putus asa|kecewa|menangis|hancur|penat|duka|susah hati|tertekan)\b/i.test(normText)) {
    return 'sedih_kecewa';
  }
  if (/\b(takut|risau|gelisah|cemas|waswas|was was|bimbang)\b/i.test(normText)) {
    return 'takut_risau';
  }
  if (/\b(marah|bengang|geram|benci|panas baran)\b/i.test(normText)) {
    return 'marah';
  }
  if (/\b(pening|tidak faham|keliru|susah faham|confuse|blur)\b/i.test(normText)) {
    return 'keliru';
  }
  if (/\b(nak buat amal|nak amalkan|galakan|fadilat|amalan baik|ingin beramal)\b/i.test(normText)) {
    return 'niat_amal_baik';
  }
  return null;
}

function analyzeQuery(
  rawQuery: string,
  history?: Array<{ role: 'user' | 'assistant'; content: string }>
): AnalyzedQuery {
  const { cleanedText, corrections } = normalizeAndCorrectQueryText(rawQuery);
  const rawTokens = cleanedText
    .split(' ')
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  // Contextual Follow-Up Expander (merge prior turn topic if current query is follow-up or very brief)
  let effectiveQuery = cleanedText || rawQuery.trim();
  let usedHistoryContext = false;
  const isFollowUp =
    rawTokens.length <= 2 ||
    /\b(lagi|sambung|contoh|dalilnya|maksudnya|statusnya|macam mana|bagaimana pula|mazhab lain|ringkaskan|tersebut|nombor berapa|hadis lain|kenapa pula|dia|ia)\b/i.test(
      cleanedText
    );

  if (isFollowUp && Array.isArray(history) && history.length > 0) {
    const prevUsers = history.filter((m) => m.role === 'user' && m.content.trim().length > 4);
    const lastUser = prevUsers[prevUsers.length - 1];
    if (lastUser) {
      const prevNorm = normalizeAndCorrectQueryText(lastUser.content).cleanedText;
      if (prevNorm && prevNorm !== cleanedText) {
        effectiveQuery = `${prevNorm} ${effectiveQuery}`;
        usedHistoryContext = true;
      }
    }
  }

  const normalizedQuery = normalizePlainLatin(effectiveQuery);
  const coreTokens = Array.from(
    new Set(
      normalizedQuery
        .split(' ')
        .filter((t) => t.length >= 2 && !STOPWORDS.has(t))
    )
  );
  const coreStems = coreTokens.map((t) => stemMalayWord(t));

  // Multilingual Synonym Generator
  const synonymSet = new Set<string>(coreTokens);
  for (const token of coreTokens) {
    for (const group of MULTILINGUAL_SYNONYM_GROUPS) {
      const groupNorms = group.map((g) => normalizePlainLatin(g)).filter(Boolean);
      const hit = groupNorms.some(
        (ng) => ng === token || (token.length >= 4 && ng.includes(token)) || (token.length >= 5 && levenshteinDist(token, ng) <= 1)
      );
      if (hit) {
        for (const ng of groupNorms) {
          synonymSet.add(ng);
        }
        // Also retain original Arabic script terms from the group
        for (const orig of group) {
          if (/[\u0600-\u06ff]/.test(orig)) {
            synonymSet.add(normalizeArabicText(orig));
          }
        }
      }
    }
  }

  // Arabic script terms from query + synonym set
  const arabicTermsSet = new Set<string>();
  const rawAr = normalizeArabicText(rawQuery);
  if (rawAr) {
    for (const art of rawAr.split(' ')) {
      if (art.length >= 2) arabicTermsSet.add(art);
    }
  }
  for (const syn of synonymSet) {
    if (/[\u0600-\u06ff]/.test(syn) && syn.length >= 2) {
      arabicTermsSet.add(syn);
    }
  }

  // Intent & Entity Extraction
  const targetModules = new Set<string>();
  const targetBookHints = new Set<string>();

  for (const rule of BOOK_HINT_PATTERNS) {
    if (rule.pattern.test(effectiveQuery)) {
      targetBookHints.add(rule.hint);
      if (rule.moduleId) targetModules.add(rule.moduleId);
    }
  }

  let surahNumberHint: number | null = null;
  const surahNumMatch = effectiveQuery.match(/\bsurah\s*(?:ke\s*-?\s*)?(\d{1,3})\b/i);
  if (surahNumMatch) {
    const n = Number(surahNumMatch[1]);
    if (n >= 1 && n <= 114) {
      surahNumberHint = n;
      targetModules.add('quran');
      targetModules.add('tafsir');
    }
  } else {
    for (const s of SURAH_LIST) {
      const sNorm = normalizePlainLatin(s.nameMelayu);
      const sBare = sNorm.replace(/^al\s+|^an\s+|^ar\s+|^as\s+|^at\s+|^az\s+/, '').trim();
      if (
        (sNorm.length >= 4 && normalizedQuery.includes(sNorm)) ||
        (sBare.length >= 4 && new RegExp(`\\b${sBare}\\b`, 'i').test(normalizedQuery))
      ) {
        surahNumberHint = s.number;
        targetModules.add('quran');
        targetModules.add('tafsir');
        targetModules.add('asbab');
        break;
      }
    }
  }

  const wantsWeakOrMauduInfo =
    /\b(daif|dhaif|lemah|maudu|maudhu|palsu|munkar|bidaah|bidah)\b/i.test(
      normalizedQuery
    );

  let intent: QueryIntent = 'rujukan_umum';
  let intentLabel = 'Rujukan Bersepadu Kitab';

  const isExplicitGradingQuery =
    /\b(darjat|status hadis|hadis ini|mutawatir|mursal|sanad|maudu|palsu|sahih ke|daif ke|perbezaan hadis|beza hadis)\b/i.test(
      normalizedQuery
    ) || (/\b(daif|dhaif)\b/i.test(normalizedQuery) && !/\b(fadail|amal)\b/i.test(normalizedQuery));

  if (/\b(mazhab|syafii|hanafi|maliki|hanbali|zaidiyyah|sufi|perbandingan|khilaf|berbeza)\b/i.test(normalizedQuery)) {
    intent = 'tanya_perbandingan_mazhab';
    intentLabel = 'Perbandingan Fiqah Mazhab';
    targetModules.add('mazhab');
    targetModules.add('fardu-ain');
  } else if (isExplicitGradingQuery) {
    intent = 'tanya_status_hadis';
    intentLabel = 'Semakan Darjat & Status Hadis';
    targetModules.add('darjat');
    targetModules.add('hadis-daif');
    targetModules.add('kitab');
  } else if (/\b(fadail|kelebihan|pahala|wirid|bidaah|bidah|amal baik)\b/i.test(normalizedQuery)) {
    intent = 'tanya_fadail_amal';
    intentLabel = 'Fadail Amal & Saringan Dalil';
    targetModules.add('hadis-daif');
    targetModules.add('kitab');
    targetModules.add('fardu-ain');
  } else if (/\b(tafsir|surah|ayat|asbab|nuzul|sebab turun|quran|mushaf)\b/i.test(normalizedQuery)) {
    intent = 'tanya_tafsir_quran';
    intentLabel = 'Al-Quran, Tafsir & Asbabun Nuzul';
    targetModules.add('quran');
    targetModules.add('tafsir');
    targetModules.add('asbab');
  } else if (/\b(perawi|rijal|tabaqah|thiqah|dabit|jarh|tadil|biografi perawi)\b/i.test(normalizedQuery)) {
    intent = 'tanya_perawi';
    intentLabel = 'Biografi Perawi & Ilmu Rijal';
    targetModules.add('perawi');
  } else if (/\b(sirah|sejarah|peristiwa|israk|mikraj|hijrah|badar|uhud|khandaq|kelahiran|rasulullah|nabi|sahabat)\b/i.test(normalizedQuery)) {
    intent = 'tanya_kisah_sejarah';
    intentLabel = 'Sirah Nabawiyyah & Sejarah Islam';
    targetModules.add('sirah');
    targetModules.add('kitab');
  } else if (/\b(cara|rukun|tatacara|langkah|kaifiat|syarat sah|membatalkan|bacaan|doa|zikir|solat|wuduk|tayamum|mandi|istinjak|jenazah)\b/i.test(normalizedQuery)) {
    intent = 'tanya_cara_kaifiat';
    intentLabel = 'Panduan Amali & Kaifiat Ibadah';
    targetModules.add('fardu-ain');
    targetModules.add('mazhab');
    targetModules.add('kitab');
  } else if (/\b(hukum|halal|haram|wajib|sunat|makruh|harus|sah|batal|dosa)\b/i.test(normalizedQuery)) {
    intent = 'tanya_hukum';
    intentLabel = 'Penjelasan Hukum & Syarat';
    targetModules.add('fardu-ain');
    targetModules.add('mazhab');
    targetModules.add('kitab');
  } else if (/\b(dalil|rujukan|hadis|riwayat|kitab mana)\b/i.test(normalizedQuery)) {
    intent = 'tanya_dalil';
    intentLabel = 'Semakan Dalil & Petikan Kitab';
    targetModules.add('kitab');
    targetModules.add('tafsir');
  } else if (/\b(berapa|jumlah|kadar|ukuran|nisab|bilangan)\b/i.test(normalizedQuery)) {
    intent = 'tanya_kuantiti';
    intentLabel = 'Kadar, Ukuran & Bilangan Syarak';
    targetModules.add('fardu-ain');
    targetModules.add('mazhab');
    targetModules.add('kitab');
  }

  // Domain boost based on tauhid keywords
  if (/\b(tauhid|aqidah|akidah|iman|syirik|kufur|munafik|kiamat|dajjal|takdir|tawakal|nahu|jurumiyah)\b/i.test(normalizedQuery)) {
    targetModules.add('tauhid');
    targetModules.add('fardu-ain');
  }

  // Default fallback modules if query was broad
  if (targetModules.size === 0) {
    targetModules.add('kitab');
    targetModules.add('fardu-ain');
    targetModules.add('tafsir');
    targetModules.add('mazhab');
  }

  const expandedLatinTerms = Array.from(synonymSet).filter((s) => !/[\u0600-\u06ff]/.test(s));
  const vectorFormulaText = [
    cleanedText,
    ...expandedLatinTerms.slice(0, 12),
    ...Array.from(arabicTermsSet).slice(0, 6),
  ]
    .filter(Boolean)
    .join(' ');

  return {
    rawQuery,
    effectiveQuery,
    normalizedQuery,
    corrections,
    usedHistoryContext,
    intent,
    intentLabel,
    emotion: detectEmotion(normalizePlainLatin(rawQuery)),
    coreTokens,
    coreStems,
    expandedTerms: expandedLatinTerms,
    arabicTerms: Array.from(arabicTermsSet),
    targetModules: Array.from(targetModules),
    targetBookHints: Array.from(targetBookHints),
    surahNumberHint,
    wantsWeakOrMauduInfo,
    queryVector: computeSemanticVector(vectorFormulaText),
  };
}

// ============================================================================
// 3. HYBRID RETRIEVAL + SEQUENTIAL FALLBACK ACROSS ALL MODULES & KITAB
// ============================================================================

function trimLightText(input: string | undefined, maxLen: number): string {
  const s = String(input || '').replace(/\s+/g, ' ').trim();
  if (s.length <= maxLen) return s;
  return `${s.slice(0, maxLen - 3).trim()}...`;
}

function hitToOfflineRecordMatch(hit: HybridSearchHit): OfflineRecordMatch {
  const { chunk, hybridScore } = hit;
  const lightMalay = trimLightText(chunk.malayText, 480);
  const lightArabic = trimLightText(chunk.arabicText, 280);
  return {
    id: chunk.id,
    book_name: `${chunk.bookName}${chunk.refLabel ? ` (${chunk.refLabel})` : ''}`,
    book: chunk.bookName,
    title: trimLightText(chunk.title, 160),
    text: lightMalay || lightArabic,
    content: lightMalay,
    arabic: lightArabic,
    source: chunk.sourceTag,
    moduleLabel: chunk.moduleLabel,
    grade: chunk.grade,
    refLabel: chunk.refLabel,
    score: Math.round(hybridScore * 10) / 10,
  };
}

function selectDiversifiedTopHits(
  hits: HybridSearchHit[],
  maxResults: number,
  allowSingleBookFocus: boolean
): HybridSearchHit[] {
  const seenText = new Set<string>();
  const bookCounts = new Map<string, number>();
  const picked: HybridSearchHit[] = [];

  for (const h of hits) {
    const sig = normalizePlainLatin(
      (h.chunk.malayText || h.chunk.arabicText || h.chunk.title).slice(0, 90)
    );
    if (!sig || seenText.has(sig)) continue;

    const currentBookCount = bookCounts.get(h.chunk.bookId) || 0;
    const capPerBook = allowSingleBookFocus ? 3 : 2;
    if (currentBookCount >= capPerBook && picked.length < maxResults) {
      // Allow overflow later only if not enough diverse hits
      continue;
    }

    seenText.add(sig);
    bookCounts.set(h.chunk.bookId, currentBookCount + 1);
    picked.push(h);
    if (picked.length >= maxResults) break;
  }

  // Second pass if strict per-book cap left fewer than maxResults
  if (picked.length < maxResults) {
    for (const h of hits) {
      if (picked.includes(h)) continue;
      const sig = normalizePlainLatin(
        (h.chunk.malayText || h.chunk.arabicText || h.chunk.title).slice(0, 90)
      );
      if (!sig || seenText.has(sig)) continue;
      seenText.add(sig);
      picked.push(h);
      if (picked.length >= maxResults) break;
    }
  }

  return picked;
}

export async function cariRekodTempatanIndexedDB(
  soalan: string,
  options: SearchIndexedDBOptions = {}
): Promise<OfflineRecordMatch[]> {
  const maxResults = Math.min(15, Math.max(1, options.maxResults ?? 10));
  let hits: HybridSearchHit[] = [];
  let diversified: HybridSearchHit[] = [];

  try {
    const analyzed = analyzeQuery(soalan, options.history);
    if (analyzed.coreTokens.length === 0 && analyzed.arabicTerms.length === 0) {
      return [];
    }

    // Kueri terus (cursor/index lookup) daripada IndexedDB secara lazy & non-blocking
    hits = await queryOfflineIndexedDBStreamingAsync({
      queryNorm: analyzed.normalizedQuery,
      queryVector: analyzed.queryVector,
      coreTokens: analyzed.coreTokens,
      coreStems: analyzed.coreStems,
      expandedTerms: analyzed.expandedTerms,
      arabicTerms: analyzed.arabicTerms,
      targetModules: analyzed.targetModules,
      targetBookHints: analyzed.targetBookHints,
      wantsWeakOrMauduInfo: analyzed.wantsWeakOrMauduInfo,
      surahNumberHint: analyzed.surahNumberHint,
      hadithList: options.hadithList,
      kitabMap: options.kitabMap,
      limit: maxResults,
      maxResults,
      relaxedSemanticFallback: false,
    });

    // Fallback semantik ringan jika hasil awal < 2 (susunan keutamaan: Mazhab -> Quran -> Hadis -> lain-lain)
    if (hits.length < 2) {
      const broadenedModules = Array.from(
        new Set([
          ...analyzed.targetModules,
          'mazhab',
          'quran',
          'kitab',
          'fardu-ain',
          'tafsir',
          'sirah',
          'asbab',
          'tauhid',
          'darjat',
          'hadis-daif',
        ])
      );
      hits = await queryOfflineIndexedDBStreamingAsync({
        queryNorm: analyzed.normalizedQuery,
        queryVector: analyzed.queryVector,
        coreTokens: analyzed.coreTokens,
        coreStems: analyzed.coreStems,
        expandedTerms: analyzed.expandedTerms,
        arabicTerms: analyzed.arabicTerms,
        targetModules: broadenedModules,
        targetBookHints: analyzed.targetBookHints,
        wantsWeakOrMauduInfo: analyzed.wantsWeakOrMauduInfo,
        surahNumberHint: analyzed.surahNumberHint,
        hadithList: options.hadithList,
        kitabMap: options.kitabMap,
        limit: maxResults,
        maxResults,
        relaxedSemanticFallback: true,
      });
    }

    diversified = selectDiversifiedTopHits(
      hits,
      maxResults,
      analyzed.targetBookHints.length > 0
    );
    return diversified.slice(0, maxResults).map(hitToOfflineRecordMatch);
  } catch {
    return [];
  } finally {
    // Kosongkan rujukan array sementara & cache ringkas selepas carian selesai
    hits.length = 0;
    diversified.length = 0;
    releaseOfflineSearchTransientMemory();
  }
}

// ============================================================================
// 4. PRE-RETRIEVAL VALIDATION, EMPATHY, PROACTIVE & SOURCE SYNTHESIZER
// ============================================================================

function buildPreRetrievalDailyOrEmpathyReply(soalan: string): string | null {
  const norm = normalizePlainLatin(soalan);
  if (!norm) {
    return [
      '**[Mod Offline]**',
      'Sila taip soalan anda berkaitan hadis, ibadah, fiqah mazhab, tafsir Al-Quran, tauhid, sirah, atau darjat hadis untuk carian pantas daripada JSON IndexedDB.',
      '* **Contoh soalan:** *"Syarat solat jamak dan qasar"* atau *"Hadis niat dalam Sahih Bukhari"*.',
      '* **Cadangan:** Gunakan butang **"Cari Semua"** untuk meneroka kesemua 115 kitab mengikut modul dan darjat hadis.',
    ].join('\n\n');
  }

  if (/^(assalamualaikum|assalamu alaikum|salam|hai|hello|hi|apa khabar|selamat pagi|selamat petang|selamat malam)\b/i.test(norm)) {
    return [
      '**[Mod Offline]**',
      'Waalaikumussalam warahmatullahi wabarakatuh. **Taut Hadis Offline** sedia menjawab secara ringkas dan tersusun berdasarkan pangkalan data JSON IndexedDB tempatan.',
      '* **Topik pantas:** Kaifiat wuduk & solat, perbandingan mazhab, tafsir surah, sirah Nabi SAW, atau semakan darjat hadis.',
      '* **Cadangan:** Untuk imbasan penuh semua 115 kitab, anda juga boleh menggunakan butang **"Cari Semua"**.',
    ].join('\n\n');
  }

  if (/^(terima kasih|tq|thanks|syukran|jazakallah|jazakallahu|alhamdulillah terima kasih)\b/i.test(norm)) {
    return [
      '**[Mod Offline]**',
      'Sama-sama, alhamdulillah. Semoga ringkasan daripada kitab dan terjemahan ini bermanfaat dalam beramal. Sila ajukan soalan seterusnya bila-bila masa.',
      '* **Cadangan:** Gunakan butang **"Cari Semua"** jika ingin meneliti teks penuh merentasi semua 115 kitab.',
    ].join('\n\n');
  }

  if (/^(siapa anda|siapakah anda|anda siapa|apa itu tauthadisai|boleh buat apa)\b/i.test(norm)) {
    return [
      '**[Mod Offline]**',
      'Saya ialah **Taut Hadis Offline** yang membuat carian semantik, toleransi ejaan, dan sintesis terus daripada simpanan JSON IndexedDB merangkumi kitab hadis, Al-Quran, tafsir, fiqah mazhab, tauhid, sirah, dan perawi tanpa internet.',
      '* **Cadangan:** Untuk carian meluas mengikut modul dan penapis kitab, sila gunakan butang **"Cari Semua"**.',
    ].join('\n\n');
  }

  return null;
}

function buildEmpatheticLead(emotion: DetectedEmotion): string {
  switch (emotion) {
    case 'sedih_kecewa':
      return 'Saya turut bersimpati atas ujian yang anda lalui. Tenangkan hati dan ingatlah bahawa setiap kesabaran dan doa di sisi Allah SWT tidak pernah sia-sia.';
    case 'takut_risau':
      return 'Usah terlalu risau atau terbeban dengan rasa gelisah; Islam menganjurkan ketenangan melalui zikir, doa, dan panduan syarak yang jelas dan memudahkan.';
    case 'marah':
      return 'Tarik nafas sejenak dan kekalkan ketenangan; mengawal kemarahan dengan ilmu dan hikmah ialah tanda kekuatan jiwa seorang mukmin.';
    case 'keliru':
      return 'Tidak mengapa jika topik ini terasa mengelirukan pada mulanya. Mari kita susun intipatinya secara ringkas dan teratur supaya mudah difahami.';
    case 'niat_amal_baik':
      return 'Niat anda untuk memperbanyakkan amal kebaikan sangat terpuji. Berikut panduan nas dan saringan sandarannya daripada simpanan kitab tempatan.';
    default:
      return '';
  }
}

function extractRelevantExcerpt(
  rawText: string,
  analyzed: AnalyzedQuery,
  maxChars = 240
): string {
  const cleaned = String(rawText || '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  if (cleaned.length <= maxChars) return cleaned;

  const sentences = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12);

  if (sentences.length <= 1) {
    const cut = cleaned.slice(0, maxChars - 3);
    const lastSpace = cut.lastIndexOf(' ');
    return `${(lastSpace > 90 ? cut.slice(0, lastSpace) : cut).trim()}...`;
  }

  const scored = sentences.map((sent, idx) => {
    const sn = normalizePlainLatin(sent);
    let score = idx === 0 ? 1.5 : 0; // slight preference for opening summary sentence
    for (let i = 0; i < analyzed.coreTokens.length; i++) {
      const tok = analyzed.coreTokens[i];
      const stem = analyzed.coreStems[i] || tok;
      if (sn.includes(tok)) score += 6;
      else if (stem.length >= 4 && sn.includes(stem)) score += 4;
    }
    for (const syn of analyzed.expandedTerms) {
      if (sn.includes(syn)) score += 2;
    }
    return { sent, idx, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const topPicked = scored.slice(0, 2).sort((a, b) => a.idx - b.idx);
  const joined = topPicked.map((p) => p.sent).join(' ');
  if (joined.length <= maxChars) return joined;

  const first = topPicked[0].sent;
  if (first.length <= maxChars) return first;
  const cut = first.slice(0, maxChars - 3);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}...`;
}

function formatGradeTag(grade?: string): string {
  const g = String(grade || '').trim();
  if (!g) return '';
  const low = g.toLowerCase();
  if (low.includes('sahih')) return 'Sahih';
  if (low.includes('hasan')) return 'Hasan';
  if (low.includes('maudu') || low.includes('palsu')) return 'Maudu\' (Palsu)';
  if (low.includes('daif')) return 'Daif';
  if (low.includes('maqbul')) return 'Maqbul';
  return g;
}

function buildDeepReasoningSynthesis(
  analyzed: AnalyzedQuery,
  topRecords: OfflineRecordMatch[]
): string {
  if (topRecords.length < 2) return '';
  const distinctModules = Array.from(
    new Set(topRecords.map((r) => r.moduleLabel || r.source).filter(Boolean))
  );
  const distinctBooks = Array.from(
    new Set(topRecords.map((r) => r.book || r.book_name).filter(Boolean))
  );
  const sahihCount = topRecords.filter((r) => {
    const g = (r.grade || '').toLowerCase();
    return g.includes('sahih') || g.includes('hasan');
  }).length;

  const parts: string[] = [];
  if (distinctModules.length >= 2) {
    parts.push(
      `Disokong merentasi ${distinctModules.length} modul (${distinctModules.slice(0, 3).join(', ')})`
    );
  } else if (distinctBooks.length >= 2) {
    parts.push(`Dirujuk daripada ${distinctBooks.length} kitab berasingan dalam JSON IndexedDB`);
  }
  if (sahihCount > 0) {
    parts.push(`${sahihCount} rekod bertaraf Sahih/Hasan`);
  }
  if (analyzed.usedHistoryContext) {
    parts.push('konteks soalan susulan disambung daripada perbualan sebelum ini');
  }
  if (parts.length === 0) return '';
  return `* **Rumusan Semakan Silang:** ${parts.join(' · ')}.`;
}

function buildProactiveFollowUp(analyzed: AnalyzedQuery, topRecords: OfflineRecordMatch[]): string {
  const firstBook = topRecords[0]?.book || topRecords[0]?.book_name || 'kitab berkaitan';
  let followUp = '';
  switch (analyzed.intent) {
    case 'tanya_perbandingan_mazhab':
      followUp = 'Nyatakan jika anda mahu menumpukan kaifiat khusus Mazhab Syafi\'i, Hanafi, Maliki, atau Hanbali sahaja.';
      break;
    case 'tanya_cara_kaifiat':
      followUp = 'Anda boleh bertanya tentang syarat sah, perkara membatalkan, atau perbezaan mazhab bagi ibadah ini.';
      break;
    case 'tanya_status_hadis':
    case 'tanya_fadail_amal':
      followUp = 'Ingin saya carikan riwayat alternatif bertaraf Sahih/Hasan dalam topik yang sama?';
      break;
    case 'tanya_tafsir_quran':
      followUp = `Anda boleh bertanya tentang Asbabun Nuzul atau hadis sokongan yang berkaitan dengan ${firstBook}.`;
      break;
    case 'tanya_kisah_sejarah':
      followUp = 'Ingin menyemak ibrah atau peristiwa sebelum dan selepasnya dalam kitab sirah?';
      break;
    default:
      followUp = 'Nyatakan jika anda ingin melihat perbandingan mazhab, dalil tambahan, atau ringkasan langkah amalan.';
      break;
  }

  return [
    `* **Cadangan Susulan:** ${followUp}`,
    '* **Cadangan Carian Penuh:** Untuk imbasan menyeluruh merentasi semua 115 kitab serta penapisan modul dan darjat hadis, sila gunakan butang **"Cari Semua"**.',
  ].join('\n');
}

function suggestAlternativeKeywords(analyzed: AnalyzedQuery): string[] {
  const defaults = ['niat', 'wuduk', 'solat jamak qasar', 'puasa', 'sirah israk mikraj', 'hadis sahih'];
  const hints: string[] = [];

  for (const syn of analyzed.expandedTerms) {
    if (!/[\u0600-\u06ff]/.test(syn) && syn.length >= 3 && !analyzed.coreTokens.includes(syn)) {
      hints.push(syn);
      if (hints.length >= 3) break;
    }
  }
  for (const d of defaults) {
    if (hints.length >= 4) break;
    if (!hints.includes(d)) hints.push(d);
  }
  return hints;
}

function escapeTableCell(text: string): string {
  return text.replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
}

export async function jawabLuarTalian(
  soalan: string,
  cariRekodIndexedDB?: (q: string) => Promise<OfflineRecordMatch[]>,
  options?: SearchIndexedDBOptions
): Promise<string> {
  try {
    // 1. Pre-Retrieval Validation & Daily Chat
    const dailyReply = buildPreRetrievalDailyOrEmpathyReply(soalan);
    if (dailyReply) return dailyReply;

    // 2. Query Analysis (Typo Tolerance, Contextual Follow-Up, Synonyms, Intent & Entity)
    const analyzed = analyzeQuery(soalan, options?.history);
    const empathyText = buildEmpatheticLead(analyzed.emotion);

    // 3. Retrieval (via provided callback or streaming IndexedDB cursor search)
    let rekod: OfflineRecordMatch[] = [];
    try {
      rekod =
        typeof cariRekodIndexedDB === 'function'
          ? await cariRekodIndexedDB(soalan)
          : await cariRekodTempatanIndexedDB(soalan, options);
    } catch {
      rekod = [];
    }

    // 4. Sequential Fallback Step 3: Strict Zero-Hallucination Empty State
    if (!rekod || rekod.length === 0) {
      const altKeywords = suggestAlternativeKeywords(analyzed)
        .map((k) => `"${k}"`)
        .join(', ');
      const lines = [
        '**[Mod Offline]**',
        empathyText,
        `Tiada padanan tepat ditemui dalam simpanan JSON IndexedDB bagi *"${soalan.trim()}"*.`,
        `* **Kata kunci alternatif:** Cuba istilah ringkas seperti ${altKeywords}.`,
        '* **Cadangan:** Sambungkan internet untuk semakan automatik terus di **turath.io**, atau gunakan butang **"Cari Semua"** untuk menapis seluruh 115 kitab mengikut modul dan darjat hadis.',
      ].filter(Boolean);
      return lines.join('\n\n');
    }

    // 5. Local RAG Source Synthesizer (Select top 2 to 5 complementary records)
    const topRecords = rekod.slice(0, Math.min(5, rekod.length));
    const needsTurathNote = topRecords.length < 2;
    const leadRecord = topRecords[0];
    const leadExcerpt = extractRelevantExcerpt(
      leadRecord.text || leadRecord.content || leadRecord.arabic || '',
      analyzed,
      210
    );
    const leadSource = leadRecord.book_name || leadRecord.book || leadRecord.title || 'Rujukan Kitab';

    const hasWeakOrFabricated = topRecords.some((r) => {
      const g = (r.grade || '').toLowerCase();
      return g.includes('daif') || g.includes('maudu') || g.includes('palsu') || g.includes('munkar');
    });

    const typoNote =
      analyzed.corrections.length > 0
        ? `*Nota semakan ejaan: "${analyzed.corrections[0].from}" difahami sebagai "${analyzed.corrections[0].to}".*`
        : '';

    // Use a compact Markdown comparison table when comparing mazhab or synthesizing 3+ distinct kitab
    const uniqueBooks = new Set(topRecords.map((r) => r.book || r.book_name || r.id));
    const useComparisonTable =
      topRecords.length >= 3 &&
      uniqueBooks.size >= 3 &&
      (analyzed.intent === 'tanya_perbandingan_mazhab' ||
        analyzed.intent === 'tanya_hukum' ||
        analyzed.intent === 'tanya_status_hadis');

    const blocks: string[] = ['**[Mod Offline]**'];
    if (empathyText) blocks.push(empathyText);
    if (typoNote) blocks.push(typoNote);

    blocks.push(
      `**Poin Utama (${analyzed.intentLabel}):** ${leadExcerpt || leadRecord.title || 'Sila rujuk ringkasan kitab di bawah.'} *(Sumber: ${leadSource})*`
    );

    if (useComparisonTable) {
      const tableLines = [
        '| Kitab & Rujukan | Modul / Darjat | Poin Ringkas (BM) |',
        '| --- | --- | --- |',
        ...topRecords.map((item, idx) => {
          const refTitle = escapeTableCell(item.book_name || item.book || item.title || `Rekod #${idx + 1}`);
          const modOrGrade = escapeTableCell(
            [item.moduleLabel || item.source || 'Kitab', formatGradeTag(item.grade)].filter(Boolean).join(' · ')
          );
          const excerpt = escapeTableCell(
            extractRelevantExcerpt(item.text || item.content || item.arabic || '', analyzed, 185)
          );
          return `| ${refTitle} | ${modOrGrade} | ${excerpt} |`;
        }),
      ];
      blocks.push(tableLines.join('\n'));
    } else {
      const bulletLines = topRecords.map((item, idx) => {
        const refTitle = item.book_name || item.book || item.title || `Rekod #${idx + 1}`;
        const gradeTag = formatGradeTag(item.grade);
        const badge = gradeTag ? ` [${gradeTag}]` : '';
        const subTitle =
          item.title && !refTitle.toLowerCase().includes(item.title.toLowerCase().slice(0, 18))
            ? ` — *${item.title.slice(0, 80)}*`
            : '';
        const excerpt = extractRelevantExcerpt(
          item.text || item.content || item.arabic || '',
          analyzed,
          230
        );
        return `* **${refTitle}${badge}**${subTitle}: ${excerpt}`;
      });
      blocks.push(bulletLines.join('\n'));
    }

    const synthesisLine = buildDeepReasoningSynthesis(analyzed, topRecords);
    if (synthesisLine) {
      blocks.push(synthesisLine);
    }

    if (hasWeakOrFabricated) {
      blocks.push(
        '* **Peringatan Darjat Hadis:** Sebahagian rekod di atas bertaraf **Daif / Maudu\'**. Riwayat palsu tidak boleh disandarkan kepada Nabi SAW, manakala riwayat daif ringan hanya dibincangkan secara terhad untuk fadail amal tanpa menetapkan hukum wajib atau haram.'
      );
    }

    if (needsTurathNote) {
      blocks.push(
        '* **Nota Semakan Tambahan:** Padanan dalam fail JSON/IndexedDB tempatan kurang daripada dua. Sambungkan internet untuk semakan automatik terus di **turath.io**.'
      );
    }

    blocks.push(buildProactiveFollowUp(analyzed, topRecords));

    return blocks.join('\n\n');
  } catch {
    return [
      '**[Mod Offline]**',
      'Maaf, carian pangkalan data tempatan (JSON IndexedDB) terganggu buat sementara waktu pada peranti ini.',
      '* **Cadangan:** Cuba masukkan kata kunci yang lebih ringkas (2–4 perkataan) atau gunakan butang **"Cari Semua"** untuk meneroka kitab secara langsung.',
    ].join('\n\n');
  } finally {
    releaseOfflineSearchTransientMemory();
  }
}
