import { MAZHAB_BOOKS_FULL_DATA } from '../data/fiqahMazhabData';
import { MUSTALAH_SPECIMENS, MUSTALAH_TERMS_CATALOG } from '../data/hadithGradingRefData';
import { KITAB_DATA } from '../data/kitabData';
import { SURAH_LIST } from '../data/quranData';
import type { Hadith, Kitab } from '../types/hadith';
import { normalizeArabicText } from './arabic';
import {
  MODULE_LABELS,
  type ModuleId as CrossModuleId,
} from './crossModuleTranslationSync';
import {
  fetchMasterManifest,
  listOfflineModulePackMetas,
  type MasterModuleManifest,
} from './hadithDb';
import { loadReactiveStore } from './reactiveCrossLinkEngine';
import { fetchShardedBookJsonWithStats } from './shardedJsonLoader';
import { getTranslationQueueSnapshot, isPlaceholderOrEmptyMalay } from './translationQueueEngine';

export const VECTOR_DIM = 192;
const CONCEPT_DIMS = 64;
const HASH_DIMS = VECTOR_DIM - CONCEPT_DIMS; // 128

const VECTOR_DB_NAME = 'tauthadis_vector_index_db';
const VECTOR_DB_VERSION = 1;
const STORE_CHUNKS = 'chunks';
const STORE_BOOK_META = 'book_meta';

const CORE_IDB_NAME = 'kitab17_offline_db';
const CORE_STORE_HADITHS = 'hadiths';
const CORE_STORE_PACKS = 'module_json_packs';
const SIRAH_IDB_NAME = 'kitab18_sirah_offline_db';
const SIRAH_STORE_NAME = 'sirah_entries';
const RIJAL_AUDIT_IDB_NAME = 'kitab18_rijal_audit_db';

// Had ketat memori & hasil carian untuk pelayar telefon pintar
const MAX_RETURN_RESULTS = 15;
const MAX_CANDIDATE_BUFFER = 24;
const MAX_PACK_RECORDS_PER_BOOK = 1800;
const MAX_IDB_HADITHS_INSPECT = 6000;
const MAX_IDB_CHUNKS_INSPECT = 5000;
const TIME_SLICE_MS = 10;

export interface OfflineIndexedChunk {
  id: string;
  moduleId: string;
  moduleLabel: string;
  bookId: string;
  bookName: string;
  refLabel: string;
  title: string;
  malayText: string;
  arabicText: string;
  grade: string;
  sourceTag: string;
  normLatin: string;
  normArab: string;
  vec: number[];
}

export interface HybridSearchParams {
  queryVector: number[];
  coreTokens: string[];
  coreStems: string[];
  expandedTerms: string[];
  arabicTerms: string[];
  targetModules: string[];
  targetBookHints: string[];
  wantsWeakOrMauduInfo: boolean;
  surahNumberHint?: number | null;
  limit?: number;
  relaxedSemanticFallback?: boolean;
}

export interface HybridSearchHit {
  chunk: OfflineIndexedChunk;
  hybridScore: number;
  lexicalScore: number;
  semanticScore: number;
}

export interface StreamingOfflineQueryParams extends HybridSearchParams {
  queryNorm: string;
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
  maxResults?: number;
}

// 64 kluster konsep semantik ilmu Islam & bahasa harian
const SEMANTIC_CONCEPT_CLUSTERS: string[][] = [
  ['solat', 'sembahyang', 'sholat', 'shalat', 'fardu', 'subuh', 'zohor', 'asar', 'maghrib', 'isyak', 'rakaat', 'صلاة'],
  ['takbir', 'fatihah', 'rukuk', 'iktidal', 'sujud', 'tahiyat', 'tasyahud', 'qunut', 'tamakninah', 'iftitah', 'salam'],
  ['jemaah', 'berjemaah', 'imam', 'makmum', 'muafiq', 'masbuk', 'saf', 'jumaat', 'khutbah', 'جماعة'],
  ['jamak', 'qasar', 'musafir', 'perjalanan', 'taqdim', 'takhir', 'marhalah', 'rukhsah', 'سفر', 'جمع', 'قصر'],
  ['wuduk', 'wudhu', 'wudlu', 'membasuh', 'muka', 'siku', 'kepala', 'kaki', 'batal', 'وضوء'],
  ['tayamum', 'tayammum', 'debu', 'tanah', 'suci', 'sapu', 'تيمم'],
  ['mandi', 'wajib', 'janabah', 'junub', 'haid', 'nifas', 'wiladah', 'mani', 'hadas', 'غسل', 'حيض'],
  ['air', 'mutlak', 'mustamal', 'mutanajis', 'musyammas', 'kolah', 'qullatain', 'bersuci', 'taharah', 'ماء', 'طهارة'],
  ['najis', 'mughallazah', 'mukhaffafah', 'mutawassitah', 'sertu', 'anjing', 'babi', 'darah', 'kencing', 'istinjak', 'نجاسة'],
  ['puasa', 'saum', 'siyam', 'ramadan', 'ramadhan', 'sahur', 'berbuka', 'tarawih', 'qada', 'fidyah', 'lailatul', 'صوم', 'صيام'],
  ['zakat', 'fitrah', 'nisab', 'haul', 'asnaf', 'emas', 'perak', 'harta', 'زكاة'],
  ['sedekah', 'infaq', 'wakaf', 'derma', 'bantu', 'miskin', 'fakir', 'anak yatim', 'صدقة', 'انفاق'],
  ['haji', 'umrah', 'tawaf', 'sai', 'ihram', 'wukuf', 'arafah', 'korban', 'qurban', 'kaabah', 'mekah', 'حج', 'عمرة'],
  ['niat', 'ikhlas', 'nawaitu', 'tujuan', 'hati', 'amalan', 'riya', 'sumah', 'نية', 'اخلاص'],
  ['tauhid', 'akidah', 'aqidah', 'iman', 'rukun iman', 'allah', 'rububiyyah', 'uluhiyyah', 'asma', 'sifat', 'توحيد', 'ايمان'],
  ['syirik', 'kufur', 'kafir', 'munafik', 'murtad', 'khurafat', 'tangkal', 'sihir', 'syaitan', 'iblis', 'شرك', 'كفر'],
  ['takdir', 'qada', 'qadar', 'tawakal', 'tawakkal', 'usaha', 'ikhtiar', 'redha', 'reda', 'قدر', 'توكل'],
  ['quran', 'alquran', 'ayat', 'surah', 'tilawah', 'tadabbur', 'tajwid', 'qiraat', 'mushaf', 'hafaz', 'قران'],
  ['tafsir', 'takwil', 'mufassir', 'makna ayat', 'asbab', 'nuzul', 'sebab turun', 'nasikh', 'mansukh', 'تفسير'],
  ['hadis', 'hadith', 'sunnah', 'riwayat', 'sabda', 'matan', 'حديث', 'سنة'],
  ['sanad', 'isnad', 'perawi', 'rijal', 'tabaqah', 'thiqah', 'dabit', 'adil', 'سند', 'رجال', 'راوي'],
  ['sahih', 'hasan', 'maqbul', 'mutawatir', 'ahad', 'muttafaqun', 'bukhari', 'muslim', 'صحيح', 'حسن'],
  ['daif', 'dhaif', 'lemah', 'mursal', 'munqati', 'mudallas', 'syaz', 'illah', 'ضعيف'],
  ['maudu', 'maudhu', 'palsu', 'munkar', 'dusta', 'reka', 'fadail', 'fadhail', 'موضوع'],
  ['sirah', 'nabi', 'rasulullah', 'muhammad', 'kelahiran', 'wahyu', 'israk', 'mikraj', 'سيرة'],
  ['hijrah', 'madinah', 'ansar', 'muhajirin', 'badar', 'uhud', 'khandaq', 'fathu', 'hudaibiyah', 'tabuk', 'هجرة'],
  ['sahabat', 'abu bakar', 'umar', 'uthman', 'ali', 'aisyah', 'abu hurairah', 'ibnu abbas', 'anas', 'صحابة'],
  ['akhlak', 'adab', 'jujur', 'amanah', 'malu', 'tawaduk', 'rendah diri', 'ikhlas', 'mulia', 'اخلاق'],
  ['ghibah', 'umpat', 'fitnah', 'dengki', 'hasad', 'sombong', 'riak', 'takabbur', 'marah', 'dusta', 'bohong'],
  ['ibu', 'bapa', 'ayah', 'emak', 'ibubapa', 'derhaka', 'anak', 'keluarga', 'silaturahim', 'jiran'],
  ['nikah', 'kahwin', 'perkahwinan', 'suami', 'isteri', 'nafkah', 'mahar', 'talak', 'cerai', 'iddah', 'نكاح', 'طلاق'],
  ['zikir', 'wirid', 'doa', 'tasbih', 'tahmid', 'takbir', 'tahlil', 'istighfar', 'selawat', 'ذكر', 'دعاء'],
  ['sabar', 'tenang', 'sedih', 'risau', 'gelisah', 'duka', 'ujian', 'musibah', 'dugaan', 'kecewa', 'صبر'],
  ['ilmu', 'ulama', 'belajar', 'menuntut', 'guru', 'kitab', 'ajar', 'bodoh', 'jahil', 'علم', 'علماء'],
  ['mazhab', 'syafii', 'hanafi', 'maliki', 'hanbali', 'zahiri', 'zaidiyyah', 'khilaf', 'ijmak', 'qiyas', 'fatwa', 'مذهب', 'فقه'],
  ['jual', 'beli', 'muamalat', 'riba', 'hutang', 'pinjam', 'gadai', 'sewa', 'upah', 'halal', 'haram', 'rezeki', 'ربا', 'بيع'],
  ['makan', 'minum', 'bangkai', 'arak', 'khamar', 'sembelih', 'halal', 'syubhah', 'طعام'],
  ['jenazah', 'kematian', 'mati', 'kafan', 'solat jenazah', 'kubur', 'talkin', 'tahlil', 'arwah', 'takziah', 'جنازة', 'قبر'],
  ['syurga', 'neraka', 'kiamat', 'hisab', 'mahsyar', 'dajjal', 'akhirat', 'pahala', 'dosa', 'taubat', 'جنة', 'نار', 'توبة'],
  ['bidah', 'bidaah', 'hasanah', 'dolalah', 'sesat', 'khurafat', 'inovasi', 'بدعة'],
  ['aurat', 'pakaian', 'hijab', 'tudung', 'lelaki', 'perempuan', 'wanita', 'ikhtilat'],
  ['pemimpin', 'khalifah', 'negara', 'adil', 'zalim', 'hukum', 'hudud', 'qisas', 'saksi'],
  ['sujud sahwi', 'sujud sajadah', 'sujud syukur', 'lupa', 'ragu', 'syak', 'waswas'],
  ['masjid', 'surau', 'azan', 'iqamah', 'kiblat', 'saf', 'tahiyyatul masjid', 'مسجد'],
  ['tahajjud', 'witir', 'dhuha', 'rawatib', 'sunat', 'qiamullail', 'malam'],
  ['syafaat', 'kausar', 'telaga', 'nabi', 'malaikat', 'jibril', 'kitab', 'rasul', 'شفاعة'],
  ['sakit', 'ubat', 'ruqyah', 'sihat', 'sembuh', 'doa sakit', 'ziarah'],
  ['haiwan', 'binatang', 'ihsan', 'belas kasihan', 'bunuh', 'zalim'],
  ['masa', 'waktu', 'umur', 'sia', 'lalai', 'awal waktu'],
  ['aman', 'damai', 'jihad', 'perang', 'perjanjian', 'perdamaian', 'جهاد'],
  ['syukur', 'nikmat', 'kufur nikmat', 'alhamdulillah', 'شكر'],
  ['kasih', 'sayang', 'cinta', 'rahmat', 'ukhuwah', 'persaudaraan', 'رحمة'],
  ['nahu', 'sorof', 'jurumiyah', 'arab', 'bahasa', 'isim', 'fiil', 'huruf'],
  ['al-fatihah', 'alfatihah', 'kursi', 'ayatul kursi', 'yasin', 'kahfi', 'ikhlas', 'mulk', 'waqiah'],
  ['azab', 'kubur', 'fitnah kubur', 'mungkar', 'nakir', 'barzakh'],
  ['rezeki', 'berkat', 'barakah', 'kaya', 'miskin', 'qanaah', 'zuhud'],
  ['amanah', 'khianat', 'rasuah', 'curi', 'rompak', 'hak'],
  ['istighfar', 'taubat', 'ampun', 'maghfirah', 'dosa besar', 'syirik'],
  ['berkat', 'salam', 'assalamualaikum', 'hormat', 'tetamu'],
  ['niat baik', 'amal soleh', 'kebajikan', 'kebaikan', 'pahala'],
  ['tanda kiamat', 'mahdi', 'isa', 'yakjuj', 'makjuj', 'matahari barat'],
  ['tafsir ibnu kathir', 'jalalayn', 'tabari', 'al-azhar', 'hamka', 'munir', 'zuhayli'],
  ['umm', 'al-umm', 'muwatta', 'mughni', 'majmu', 'riyadhus', 'bulughul', 'arbain'],
  ['raheeq', 'makhtum', 'ibn hisham', 'ibn ishaq', 'tabaqat', 'bidayah', 'zadul maad'],
];

const CONCEPT_LOOKUP = new Map<string, number[]>();
for (let cIdx = 0; cIdx < SEMANTIC_CONCEPT_CLUSTERS.length && cIdx < CONCEPT_DIMS; cIdx++) {
  for (const term of SEMANTIC_CONCEPT_CLUSTERS[cIdx]) {
    const clean = term.toLowerCase().trim();
    const list = CONCEPT_LOOKUP.get(clean) ?? [];
    list.push(cIdx);
    CONCEPT_LOOKUP.set(clean, list);
  }
}

export function normalizePlainLatin(input: string): string {
  return String(input || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, '')
    .replace(/[’'`"“”‘]/g, '')
    .replace(/[^a-z0-9\u0600-\u06ff\s-]/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stemMalayWord(word: string): string {
  let w = word.toLowerCase().trim();
  if (w.length <= 4) return w;

  if (w.endsWith('nya') && w.length > 5) w = w.slice(0, -3);
  else if (w.endsWith('kan') && w.length > 5) w = w.slice(0, -3);
  else if (w.endsWith('an') && w.length > 5) w = w.slice(0, -2);
  else if (w.endsWith('i') && w.length > 5 && !/[aiueo]i$/.test(w)) w = w.slice(0, -1);

  const prefixes = ['meng', 'meny', 'mem', 'men', 'peng', 'peny', 'pem', 'pen', 'ber', 'ter', 'per', 'di', 'ke', 'se'];
  for (const p of prefixes) {
    if (w.startsWith(p) && w.length - p.length >= 3) {
      w = w.slice(p.length);
      break;
    }
  }
  return w;
}

function fnv1aHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function computeSemanticVector(text: string): number[] {
  const vec = new Float32Array(VECTOR_DIM);
  const norm = normalizePlainLatin(text);
  if (!norm) return new Array<number>(VECTOR_DIM).fill(0);

  const tokens = norm.split(' ').filter((t) => t.length >= 2);
  const limitedTokens = tokens.slice(0, 80);

  for (const tok of limitedTokens) {
    const stem = stemMalayWord(tok);

    const directConcepts = CONCEPT_LOOKUP.get(tok);
    if (directConcepts) {
      for (const dim of directConcepts) vec[dim] += 2.2;
    }
    if (stem !== tok) {
      const stemConcepts = CONCEPT_LOOKUP.get(stem);
      if (stemConcepts) {
        for (const dim of stemConcepts) vec[dim] += 1.8;
      }
    }

    const hTok = fnv1aHash(tok);
    const dimTok = CONCEPT_DIMS + (hTok % HASH_DIMS);
    const signTok = (hTok & 1) === 0 ? 1 : -1;
    vec[dimTok] += signTok * 1.6;

    if (stem.length >= 3 && stem !== tok) {
      const hStem = fnv1aHash(`s:${stem}`);
      const dimStem = CONCEPT_DIMS + (hStem % HASH_DIMS);
      const signStem = (hStem & 1) === 0 ? 1 : -1;
      vec[dimStem] += signStem * 1.4;
    }

    if (tok.length >= 4 && !/[\u0600-\u06ff]/.test(tok)) {
      const padded = `_${tok}_`;
      const maxGrams = Math.min(padded.length - 3, 8);
      for (let i = 0; i <= maxGrams; i++) {
        const g3 = padded.slice(i, i + 3);
        const hg = fnv1aHash(g3);
        const dimG = CONCEPT_DIMS + (hg % HASH_DIMS);
        const signG = (hg & 1) === 0 ? 1 : -1;
        vec[dimG] += signG * 0.45;
      }
    }
  }

  const arNorm = normalizeArabicText(text);
  if (arNorm) {
    const arTokens = arNorm.split(' ').filter((t) => t.length >= 2).slice(0, 40);
    for (const art of arTokens) {
      const concepts = CONCEPT_LOOKUP.get(art);
      if (concepts) {
        for (const dim of concepts) vec[dim] += 2.0;
      }
      const ha = fnv1aHash(`ar:${art}`);
      const dimA = CONCEPT_DIMS + (ha % HASH_DIMS);
      const signA = (ha & 1) === 0 ? 1 : -1;
      vec[dimA] += signA * 1.3;
    }
  }

  let normSq = 0;
  for (let i = 0; i < VECTOR_DIM; i++) {
    normSq += vec[i] * vec[i];
  }
  if (normSq <= 0) return new Array<number>(VECTOR_DIM).fill(0);
  const invNorm = 1 / Math.sqrt(normSq);

  const quantized = new Array<number>(VECTOR_DIM);
  for (let i = 0; i < VECTOR_DIM; i++) {
    quantized[i] = Math.max(-127, Math.min(127, Math.round(vec[i] * invNorm * 127)));
  }
  return quantized;
}

export function cosineSimilarityInt8(a: number[], b: number[]): number {
  if (!a || !b || a.length !== b.length) return 0;
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    const va = a[i];
    const vb = b[i];
    dot += va * vb;
    na += va * va;
    nb += vb * vb;
  }
  if (na === 0 || nb === 0) return 0;
  return dot / Math.sqrt(na * nb);
}

export function levenshteinDist(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 2) return 3;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j += 1) prev[j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
  }
  return prev[b.length];
}

function yieldToMain(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined') {
      window.setTimeout(resolve, 0);
    } else {
      resolve();
    }
  });
}

// ============================================================================
// PENGURUSAN MEMORI RINGAN (TIADA TIMBUNAN GLOBAL JSON DI DALAM RAM)
// ============================================================================

let cachedManifestPromise: Promise<MasterModuleManifest | null> | null = null;
const transientSmallAssetCache = new Map<string, OfflineIndexedChunk[]>();
const MAX_TRANSIENT_ASSET_BOOKS = 2;

export function releaseOfflineSearchTransientMemory(): void {
  transientSmallAssetCache.clear();
}

export function invalidateVectorPackMeta(_bookId?: string): void {
  transientSmallAssetCache.clear();
  cachedManifestPromise = null;
}

/**
 * Sengaja tidak memuatkan korpus JSON semasa halaman dibuka supaya RAM telefon pintar kekal rendah.
 * Semua kueri dilaksanakan secara lazy loading melalui IndexedDB cursor apabila carian dibuat.
 */
export function warmOfflineVectorIndex(_options?: {
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
}): void {
  // No-op: elak OOM / tab crash semasa halaman mula dibuka pada pelayar mudah alih
}

export async function hydrateVectorIndexFromDb(): Promise<void> {
  // No-op: tidak memuatkan seluruh IndexedDB ke dalam memori global
}

export async function ingestAllOfflineSources(_options?: {
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
}): Promise<OfflineIndexedChunk[]> {
  return [];
}

export async function ensureTargetedLocalBooksIngested(_params: {
  queryNorm: string;
  targetModules: string[];
  targetBookHints: string[];
  maxFetchCount?: number;
}): Promise<number> {
  return 0;
}

export function searchHybridVectorChunks(_params: HybridSearchParams): HybridSearchHit[] {
  return [];
}

export function getVectorIndexStats(): { totalChunks: number; totalBooksIndexed: number } {
  return { totalChunks: 0, totalBooksIndexed: 0 };
}

// ============================================================================
// PENILAI RINGAN & PENIMBAL TOP-K TERHAD (MAX 15 HASIL TERATAS)
// ============================================================================

interface LightweightCandidate {
  id: string;
  moduleId: string;
  moduleLabel: string;
  bookId: string;
  bookName: string;
  refLabel: string;
  title: string;
  malayText: string;
  arabicText: string;
  grade: string;
  sourceTag: string;
  vec?: number[];
}

interface TopKCollector {
  hits: HybridSearchHit[];
  seenIds: Set<string>;
  seenSigs: Set<string>;
  minScore: number;
  maxSize: number;
}

function createTopKCollector(maxSize: number): TopKCollector {
  return {
    hits: [],
    seenIds: new Set<string>(),
    seenSigs: new Set<string>(),
    minScore: 14,
    maxSize: Math.min(MAX_CANDIDATE_BUFFER, Math.max(10, maxSize)),
  };
}

function clearTopKCollector(collector: TopKCollector): void {
  collector.hits.length = 0;
  collector.seenIds.clear();
  collector.seenSigs.clear();
}

function scoreAndCollectCandidate(
  cand: LightweightCandidate,
  params: HybridSearchParams,
  coreSet: Set<string>,
  surahNameNorm: string,
  collector: TopKCollector
): boolean {
  if (!cand.id || collector.seenIds.has(cand.id)) return false;

  const cleanMalay = String(cand.malayText || '').replace(/\s+/g, ' ').trim().slice(0, 520);
  const cleanArab = String(cand.arabicText || '').replace(/\s+/g, ' ').trim().slice(0, 320);
  const cleanTitle = String(cand.title || '').replace(/\s+/g, ' ').trim().slice(0, 160);
  if (!cleanMalay && !cleanArab && !cleanTitle) return false;

  const normTitle = normalizePlainLatin(cleanTitle);
  const normLat = normalizePlainLatin(`${cand.bookName} ${cand.refLabel} ${cleanTitle} ${cleanMalay}`);
  const normArab = params.arabicTerms.length > 0 && cleanArab ? normalizeArabicText(`${cleanTitle} ${cleanArab}`) : '';

  // 1. Prapemadanan pantas leksikal + stem + sinonim + toleransi typo ringan
  let lexical = 0;
  let coreHitCount = 0;
  let docWords: string[] | null = null;

  for (let t = 0; t < params.coreTokens.length; t++) {
    const tok = params.coreTokens[t];
    const stem = params.coreStems[t] || tok;

    if (normTitle.includes(tok)) {
      lexical += 16;
      coreHitCount += 1;
    } else if (normLat.includes(tok)) {
      lexical += 10;
      coreHitCount += 1;
    } else if (stem.length >= 4 && normLat.includes(stem)) {
      lexical += 7.5;
      coreHitCount += 0.85;
    } else if (tok.length >= 5) {
      if (!docWords) {
        docWords = normLat.split(' ').slice(0, 80);
      }
      const near = docWords.some(
        (w) => w.length >= 4 && Math.abs(w.length - tok.length) <= 1 && levenshteinDist(tok, w) <= 1
      );
      if (near) {
        lexical += 6;
        coreHitCount += 0.75;
      }
    }
  }

  for (let s = 0; s < params.expandedTerms.length; s++) {
    const syn = params.expandedTerms[s];
    if (coreSet.has(syn)) continue;
    if (normTitle.includes(syn)) {
      lexical += 7;
      coreHitCount += 0.5;
    } else if (normLat.includes(syn)) {
      lexical += 4;
      coreHitCount += 0.35;
    }
  }

  if (params.arabicTerms.length > 0 && normArab) {
    for (let a = 0; a < params.arabicTerms.length; a++) {
      if (normArab.includes(params.arabicTerms[a])) {
        lexical += 12;
        coreHitCount += 0.9;
      }
    }
  }

  // Penapis awal pantas: elak kiraan vektor 192-dim jika langsung tiada padanan leksikal/konsep
  if (coreHitCount < 0.35 && !params.relaxedSemanticFallback) {
    return false;
  }

  let cosSim = 0;
  let semantic = 0;
  let hasConceptOverlap = false;

  if (cand.vec && cand.vec.length === VECTOR_DIM) {
    cosSim = cosineSimilarityInt8(params.queryVector, cand.vec);
    semantic = Math.max(0, cosSim) * 34;
    for (let d = 0; d < CONCEPT_DIMS; d++) {
      if (params.queryVector[d] > 0 && cand.vec[d] > 0) {
        hasConceptOverlap = true;
        break;
      }
    }
  } else if (coreHitCount >= 0.35 || params.relaxedSemanticFallback) {
    const tmpVec = computeSemanticVector(`${cleanTitle} ${cleanMalay.slice(0, 260)}`);
    cosSim = cosineSimilarityInt8(params.queryVector, tmpVec);
    semantic = Math.max(0, cosSim) * 30;
    for (let d = 0; d < CONCEPT_DIMS; d++) {
      if (params.queryVector[d] > 0 && tmpVec[d] > 0) {
        hasConceptOverlap = true;
        break;
      }
    }
  }

  if (!params.relaxedSemanticFallback) {
    if (coreHitCount < 0.7 && !(hasConceptOverlap && cosSim >= 0.46)) return false;
  } else {
    if (coreHitCount < 0.4 && !(hasConceptOverlap && cosSim >= 0.48)) return false;
  }

  let authorityBoost = 0;
  if (params.targetModules.includes(cand.moduleId)) {
    authorityBoost += 6;
  }

  if (params.targetBookHints.length > 0) {
    const bookNorm = normalizePlainLatin(`${cand.bookId} ${cand.bookName}`);
    for (const hint of params.targetBookHints) {
      if (bookNorm.includes(hint)) {
        authorityBoost += 14;
      }
    }
  }

  if (surahNameNorm && (normLat.includes(surahNameNorm) || cand.id.includes(`surah:${params.surahNumberHint}`))) {
    authorityBoost += 12;
  }

  if (cleanMalay.length >= 40) authorityBoost += 6;
  else if (cleanMalay.length === 0) authorityBoost -= 8;

  const gradeLower = (cand.grade || '').toLowerCase();
  const isDaifBook =
    cand.moduleId === 'hadis-daif' ||
    gradeLower.includes('maudu') ||
    gradeLower.includes('palsu') ||
    gradeLower.includes('daif');

  if (!params.wantsWeakOrMauduInfo) {
    if (gradeLower.includes('sahih')) authorityBoost += 6;
    else if (gradeLower.includes('hasan') || gradeLower.includes('maqbul')) authorityBoost += 4;
    else if (gradeLower.includes('maudu') || gradeLower.includes('palsu')) authorityBoost -= 14;
    else if (isDaifBook) authorityBoost -= 10;
  } else if (isDaifBook) {
    authorityBoost += 9;
  }

  if (cand.moduleId === 'fardu-ain' || cand.bookId === 'kaifiat-solat-6-mazhab') {
    authorityBoost += 5;
  }

  const hybridScore = lexical + semantic + authorityBoost;
  if (hybridScore < collector.minScore) return false;

  const sig = normLat.slice(0, 80);
  if (sig && collector.seenSigs.has(sig)) return false;

  collector.seenIds.add(cand.id);
  if (sig) collector.seenSigs.add(sig);

  // Simpan objek output ringan sahaja (tiada vektor berat disimpan dalam hasil akhir UI)
  const lightweightChunk: OfflineIndexedChunk = {
    id: cand.id,
    moduleId: cand.moduleId,
    moduleLabel: cand.moduleLabel,
    bookId: cand.bookId,
    bookName: cand.bookName,
    refLabel: cand.refLabel,
    title: cleanTitle,
    malayText: cleanMalay,
    arabicText: cleanArab,
    grade: cand.grade || '',
    sourceTag: cand.sourceTag,
    normLatin: '',
    normArab: '',
    vec: [],
  };

  collector.hits.push({
    chunk: lightweightChunk,
    hybridScore,
    lexicalScore: lexical,
    semanticScore: cosSim,
  });

  if (collector.hits.length > collector.maxSize) {
    collector.hits.sort((a, b) => b.hybridScore - a.hybridScore);
    collector.hits.length = collector.maxSize;
    collector.minScore = Math.max(14, collector.hits[collector.hits.length - 1].hybridScore);
  }

  return true;
}

// ============================================================================
// PENGEKSTRAKAN BERPERINGKAT DARI PAYLOAD SATU BUKU (STREAMING, TIADA SIMPAN GLOBAL)
// ============================================================================

export function extractChunksFromBookPayload(params: {
  bookId: string;
  moduleId: string;
  bookName: string;
  payload: unknown;
  sourceTag: string;
}): OfflineIndexedChunk[] {
  const { bookId, moduleId, bookName, payload, sourceTag } = params;
  if (!payload || typeof payload !== 'object') return [];
  const moduleLabel =
    MODULE_LABELS[moduleId as CrossModuleId] ||
    (moduleId === 'fardu-ain' ? 'Fardu Ain & Mazhab' : 'Kitab Turath');
  const out: OfflineIndexedChunk[] = [];

  const pushCand = (c: LightweightCandidate) => {
    if (out.length >= 150) return;
    const malayTrim = String(c.malayText || '').replace(/\s+/g, ' ').trim().slice(0, 520);
    const arabTrim = String(c.arabicText || '').replace(/\s+/g, ' ').trim().slice(0, 320);
    const titleTrim = String(c.title || '').replace(/\s+/g, ' ').trim().slice(0, 160);
    if (!malayTrim && !arabTrim) return;
    out.push({
      id: c.id,
      moduleId: c.moduleId,
      moduleLabel: c.moduleLabel,
      bookId: c.bookId,
      bookName: c.bookName,
      refLabel: c.refLabel,
      title: titleTrim,
      malayText: malayTrim,
      arabicText: arabTrim,
      grade: c.grade,
      sourceTag: c.sourceTag,
      normLatin: normalizePlainLatin(`${bookName} ${c.refLabel} ${titleTrim} ${malayTrim}`),
      normArab: normalizeArabicText(`${titleTrim} ${arabTrim}`),
      vec: [],
    });
  };

  visitBookPayloadSync(bookId, moduleId, moduleLabel, bookName, payload, sourceTag, 150, pushCand);
  return out;
}

function visitBookPayloadSync(
  bookId: string,
  moduleId: string,
  moduleLabel: string,
  bookName: string,
  payload: unknown,
  sourceTag: string,
  maxItems: number,
  onCandidate: (cand: LightweightCandidate) => void
): void {
  if (!payload || typeof payload !== 'object') return;
  let emitted = 0;

  if (Array.isArray(payload)) {
    for (let i = 0; i < payload.length && emitted < maxItems; i++) {
      const row = payload[i] as Record<string, unknown>;
      if (!row || typeof row !== 'object') continue;
      const ms = String(
        row.terjemahan ||
          row.terjemahanMelayu ||
          row.terjemahan_melayu ||
          row.malayTranslation ||
          row.jawapan_tersusun ||
          row.teks_melayu ||
          row.syarah ||
          ''
      ).trim();
      const ar = String(row.matanArab || row.teks_arab || row.arabicText || row.arabic || '').trim();
      if (!ms && !ar) continue;
      emitted += 1;
      onCandidate({
        id: `${moduleId}:${bookId}:arr:${i + 1}`,
        moduleId,
        moduleLabel,
        bookId,
        bookName,
        refLabel: `No. ${String(row.noHadith || row.noAsal || row.n || i + 1)}`,
        title: String(row.bab || row.tajuk || row.soalan || bookName),
        malayText: ms,
        arabicText: ar,
        grade: String(row.status || row.grade || ''),
        sourceTag,
      });
    }
    return;
  }

  const obj = payload as Record<string, unknown>;

  if (Array.isArray(obj.senarai_soal_jawab)) {
    const items = obj.senarai_soal_jawab as Array<Record<string, unknown>>;
    for (let i = 0; i < items.length && emitted < maxItems; i++) {
      const it = items[i];
      if (!it || typeof it !== 'object') continue;
      const q = String(it.soalan || '').trim();
      const a = String(it.jawapan_tersusun || '').trim();
      if (!q && !a) continue;
      emitted += 1;
      onCandidate({
        id: `fardu-ain:${bookId}:${String(it.id || i + 1)}`,
        moduleId: 'fardu-ain',
        moduleLabel: 'Fardu Ain & Perbandingan Mazhab',
        bookId,
        bookName,
        refLabel: `Topik #${String(it.id || i + 1)}`,
        title: q || bookName,
        malayText: a,
        arabicText: '',
        grade: 'Sahih / Muktabar',
        sourceTag,
      });
    }
  }

  if (Array.isArray(obj.hadiths)) {
    const arr = obj.hadiths as Array<Record<string, unknown>>;
    for (let i = 0; i < arr.length && emitted < maxItems; i++) {
      const h = arr[i];
      if (!h || typeof h !== 'object') continue;
      const ms = String(h.terjemahan || h.terjemahanMelayu || h.terjemahan_melayu || h.faedah || '').trim();
      const ar = String(h.matanArab || h.arabic || '').trim();
      if ((!ms || isPlaceholderOrEmptyMalay(ms)) && !ar) continue;
      emitted += 1;
      const no = String(h.noHadith ?? h.noAsal ?? h.n ?? i + 1).trim();
      onCandidate({
        id: `${moduleId}:${bookId}:h:${String(h.id || no || i)}`,
        moduleId,
        moduleLabel,
        bookId,
        bookName,
        refLabel: `No. ${no}`,
        title: String(h.bab || h.tajukSub || bookName),
        malayText: ms && !isPlaceholderOrEmptyMalay(ms) ? ms : '',
        arabicText: ar,
        grade: String(h.status || h.grade || ''),
        sourceTag,
      });
    }
  }

  if (Array.isArray(obj.entries)) {
    const arr = obj.entries as Array<Record<string, unknown>>;
    for (let i = 0; i < arr.length && emitted < maxItems; i++) {
      const e = arr[i];
      if (!e || typeof e !== 'object') continue;
      const ms = String(
        e.terjemahanMelayu ||
          e.malayTranslation ||
          e.terjemahan_melayu ||
          e.terjemahan ||
          e.ringkasan_atau_teks ||
          ''
      ).trim();
      const ar = String(e.matanArab || e.arabicText || e.teks_arab || e.matan_riwayat || '').trim();
      if (!ms && !ar) continue;
      emitted += 1;
      const no = String(e.noAsal || e.n || i + 1).trim();
      onCandidate({
        id: `${moduleId}:${bookId}:e:${String(e.id || e.n || i + 1)}`,
        moduleId,
        moduleLabel,
        bookId,
        bookName,
        refLabel: no,
        title: String(e.chapterTitleMs || e.tajuk_melayu || e.tajuk_peristiwa || e.bab || bookName),
        malayText: ms,
        arabicText: ar,
        grade: String(e.grade || ''),
        sourceTag,
      });
    }
  }

  if (obj.terjemahan_by_page && typeof obj.terjemahan_by_page === 'object' && !Array.isArray(obj.terjemahan_by_page)) {
    const terjByPage = obj.terjemahan_by_page as Record<string, unknown>;
    const tajukMsByPage =
      obj.tajuk_melayu_by_page && typeof obj.tajuk_melayu_by_page === 'object'
        ? (obj.tajuk_melayu_by_page as Record<string, unknown>)
        : null;
    for (const [pageKey, rawVal] of Object.entries(terjByPage)) {
      if (emitted >= maxItems) break;
      const ms = typeof rawVal === 'string' ? rawVal.trim() : '';
      if (!ms || ms.length < 20 || isPlaceholderOrEmptyMalay(ms)) continue;
      emitted += 1;
      onCandidate({
        id: `${moduleId}:${bookId}:tbp:${pageKey}`,
        moduleId,
        moduleLabel,
        bookId,
        bookName,
        refLabel: `Hlm. ${pageKey}`,
        title: String(tajukMsByPage?.[pageKey] || bookName),
        malayText: ms,
        arabicText: '',
        grade: '',
        sourceTag,
      });
    }
  }

  if (Array.isArray(obj.halaman)) {
    const halamanArr = obj.halaman as Array<Record<string, unknown>>;
    for (let i = 0; i < halamanArr.length && emitted < maxItems; i++) {
      const h = halamanArr[i];
      if (!h || typeof h !== 'object') continue;
      const ms = String(h.terjemahan_melayu || h.terjemahanMelayu || h.terjemahan || '').trim();
      const ar = String(h.teks_arab || h.matanArab || '').trim();
      if (!ms && !ar) continue;
      emitted += 1;
      const jilid = Number(h.jilid) || 1;
      const msPage = Number(h.muka_surat) || i + 1;
      onCandidate({
        id: `${moduleId}:${bookId}:p:${String(Number(h.turath_page) || i + 1)}`,
        moduleId,
        moduleLabel,
        bookId,
        bookName,
        refLabel: `Jil.${jilid} Hlm.${msPage}`,
        title: String(h.tajuk_melayu || h.tajuk || bookName),
        malayText: ms,
        arabicText: ar,
        grade: '',
        sourceTag,
      });
    }
  }
}

async function scanBookPayloadStreamingAsync(
  bookId: string,
  moduleId: string,
  moduleLabel: string,
  bookName: string,
  payload: unknown,
  sourceTag: string,
  params: HybridSearchParams,
  coreSet: Set<string>,
  surahNameNorm: string,
  collector: TopKCollector
): Promise<void> {
  if (!payload || typeof payload !== 'object') return;
  const obj = payload as Record<string, unknown>;
  let sliceStart = performance.now();
  let inspected = 0;

  const maybeYield = async () => {
    inspected += 1;
    if (inspected % 120 === 0 && performance.now() - sliceStart >= TIME_SLICE_MS) {
      await yieldToMain();
      sliceStart = performance.now();
    }
  };

  if (Array.isArray(obj.senarai_soal_jawab)) {
    const items = obj.senarai_soal_jawab as Array<Record<string, unknown>>;
    for (let i = 0; i < items.length && inspected < MAX_PACK_RECORDS_PER_BOOK; i++) {
      await maybeYield();
      const it = items[i];
      if (!it || typeof it !== 'object') continue;
      const q = String(it.soalan || '').trim();
      const a = String(it.jawapan_tersusun || '').trim();
      if (!q && !a) continue;
      scoreAndCollectCandidate(
        {
          id: `fardu-ain:${bookId}:${String(it.id || i + 1)}`,
          moduleId: 'fardu-ain',
          moduleLabel: 'Fardu Ain & Perbandingan Mazhab',
          bookId,
          bookName,
          refLabel: `Topik #${String(it.id || i + 1)}`,
          title: q || bookName,
          malayText: a,
          arabicText: '',
          grade: 'Sahih / Muktabar',
          sourceTag,
        },
        params,
        coreSet,
        surahNameNorm,
        collector
      );
    }
  }

  if (Array.isArray(obj.hadiths)) {
    const arr = obj.hadiths as Array<Record<string, unknown>>;
    for (let i = 0; i < arr.length && inspected < MAX_PACK_RECORDS_PER_BOOK; i++) {
      await maybeYield();
      const h = arr[i];
      if (!h || typeof h !== 'object') continue;
      const ms = String(h.terjemahan || h.terjemahanMelayu || h.terjemahan_melayu || h.faedah || '').trim();
      const ar = String(h.matanArab || h.arabic || '').trim();
      if ((!ms || isPlaceholderOrEmptyMalay(ms)) && !ar) continue;
      const no = String(h.noHadith ?? h.noAsal ?? h.n ?? i + 1).trim();
      scoreAndCollectCandidate(
        {
          id: `${moduleId}:${bookId}:h:${String(h.id || no || i)}`,
          moduleId,
          moduleLabel,
          bookId,
          bookName,
          refLabel: `No. ${no}`,
          title: String(h.bab || h.tajukSub || bookName),
          malayText: ms && !isPlaceholderOrEmptyMalay(ms) ? ms : '',
          arabicText: ar,
          grade: String(h.status || h.grade || ''),
          sourceTag,
        },
        params,
        coreSet,
        surahNameNorm,
        collector
      );
    }
  }

  if (Array.isArray(obj.entries)) {
    const arr = obj.entries as Array<Record<string, unknown>>;
    for (let i = 0; i < arr.length && inspected < MAX_PACK_RECORDS_PER_BOOK; i++) {
      await maybeYield();
      const e = arr[i];
      if (!e || typeof e !== 'object') continue;
      const ms = String(
        e.terjemahanMelayu ||
          e.malayTranslation ||
          e.terjemahan_melayu ||
          e.terjemahan ||
          e.ringkasan_atau_teks ||
          ''
      ).trim();
      const ar = String(e.matanArab || e.arabicText || e.teks_arab || e.matan_riwayat || '').trim();
      if (!ms && !ar) continue;
      const no = String(e.noAsal || e.n || i + 1).trim();
      scoreAndCollectCandidate(
        {
          id: `${moduleId}:${bookId}:e:${String(e.id || e.n || i + 1)}`,
          moduleId,
          moduleLabel,
          bookId,
          bookName,
          refLabel: no,
          title: String(e.chapterTitleMs || e.tajuk_melayu || e.tajuk_peristiwa || e.bab || bookName),
          malayText: ms,
          arabicText: ar,
          grade: String(e.grade || ''),
          sourceTag,
        },
        params,
        coreSet,
        surahNameNorm,
        collector
      );
    }
  }

  if (obj.terjemahan_by_page && typeof obj.terjemahan_by_page === 'object' && !Array.isArray(obj.terjemahan_by_page)) {
    const entries = Object.entries(obj.terjemahan_by_page as Record<string, unknown>);
    const tajukMsByPage =
      obj.tajuk_melayu_by_page && typeof obj.tajuk_melayu_by_page === 'object'
        ? (obj.tajuk_melayu_by_page as Record<string, unknown>)
        : null;
    for (let i = 0; i < entries.length && inspected < MAX_PACK_RECORDS_PER_BOOK; i++) {
      await maybeYield();
      const [pageKey, rawVal] = entries[i];
      const ms = typeof rawVal === 'string' ? rawVal.trim() : '';
      if (!ms || ms.length < 20 || isPlaceholderOrEmptyMalay(ms)) continue;
      scoreAndCollectCandidate(
        {
          id: `${moduleId}:${bookId}:tbp:${pageKey}`,
          moduleId,
          moduleLabel,
          bookId,
          bookName,
          refLabel: `Hlm. ${pageKey}`,
          title: String(tajukMsByPage?.[pageKey] || bookName),
          malayText: ms,
          arabicText: '',
          grade: '',
          sourceTag,
        },
        params,
        coreSet,
        surahNameNorm,
        collector
      );
    }
  }

  if (Array.isArray(obj.halaman)) {
    const halamanArr = obj.halaman as Array<Record<string, unknown>>;
    for (let i = 0; i < halamanArr.length && inspected < MAX_PACK_RECORDS_PER_BOOK; i++) {
      await maybeYield();
      const h = halamanArr[i];
      if (!h || typeof h !== 'object') continue;
      const ms = String(h.terjemahan_melayu || h.terjemahanMelayu || h.terjemahan || '').trim();
      const ar = String(h.teks_arab || h.matanArab || '').trim();
      if (!ms && !ar) continue;
      const jilid = Number(h.jilid) || 1;
      const msPage = Number(h.muka_surat) || i + 1;
      scoreAndCollectCandidate(
        {
          id: `${moduleId}:${bookId}:p:${String(Number(h.turath_page) || i + 1)}`,
          moduleId,
          moduleLabel,
          bookId,
          bookName,
          refLabel: `Jil.${jilid} Hlm.${msPage}`,
          title: String(h.tajuk_melayu || h.tajuk || bookName),
          malayText: ms,
          arabicText: ar,
          grade: '',
          sourceTag,
        },
        params,
        coreSet,
        surahNameNorm,
        collector
      );
    }
  }
}

// ============================================================================
// HELPER CURSOR INDEXEDDB SECARA STREAMING (TIDAK MENGGUNAKAN getAll())
// ============================================================================

async function iterateIdbStoreCursor<T>(
  dbName: string,
  storeName: string,
  maxRows: number,
  onRow: (row: T) => boolean | void,
  options?: { indexName?: string; range?: IDBKeyRange }
): Promise<number> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return 0;
  return new Promise<number>((resolve) => {
    let settled = false;
    let count = 0;
    let dbRef: IDBDatabase | null = null;
    const finish = () => {
      if (settled) return;
      settled = true;
      try {
        dbRef?.close();
      } catch {
        // ignore
      }
      resolve(count);
    };
    const timeoutId = window.setTimeout(finish, 3000);
    try {
      const openReq = window.indexedDB.open(dbName);
      openReq.onerror = () => {
        window.clearTimeout(timeoutId);
        finish();
      };
      openReq.onsuccess = () => {
        dbRef = openReq.result;
        if (!dbRef.objectStoreNames.contains(storeName)) {
          window.clearTimeout(timeoutId);
          finish();
          return;
        }
        try {
          const tx = dbRef.transaction(storeName, 'readonly');
          const store = tx.objectStore(storeName);
          const source =
            options?.indexName && store.indexNames.contains(options.indexName)
              ? store.index(options.indexName)
              : store;
          const cursorReq = source.openCursor(options?.range);
          cursorReq.onsuccess = () => {
            const cursor = cursorReq.result;
            if (!cursor || count >= maxRows) {
              window.clearTimeout(timeoutId);
              finish();
              return;
            }
            count += 1;
            try {
              const shouldStop = onRow(cursor.value as T);
              if (shouldStop === true) {
                window.clearTimeout(timeoutId);
                finish();
                return;
              }
            } catch {
              // Abaikan rekod rosak individu
            }
            cursor.continue();
          };
          cursorReq.onerror = () => {
            window.clearTimeout(timeoutId);
            finish();
          };
          tx.onabort = () => {
            window.clearTimeout(timeoutId);
            finish();
          };
        } catch {
          window.clearTimeout(timeoutId);
          finish();
        }
      };
    } catch {
      window.clearTimeout(timeoutId);
      finish();
    }
  });
}

async function listIdbStoreKeys(dbName: string, storeName: string): Promise<string[]> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return [];
  return new Promise<string[]>((resolve) => {
    let settled = false;
    let dbRef: IDBDatabase | null = null;
    const keys: string[] = [];
    const finish = () => {
      if (settled) return;
      settled = true;
      try {
        dbRef?.close();
      } catch {
        // ignore
      }
      resolve(keys);
    };
    const timer = window.setTimeout(finish, 1800);
    try {
      const openReq = window.indexedDB.open(dbName);
      openReq.onerror = () => {
        window.clearTimeout(timer);
        finish();
      };
      openReq.onsuccess = () => {
        dbRef = openReq.result;
        if (!dbRef.objectStoreNames.contains(storeName)) {
          window.clearTimeout(timer);
          finish();
          return;
        }
        try {
          const tx = dbRef.transaction(storeName, 'readonly');
          const req = tx.objectStore(storeName).openKeyCursor();
          req.onsuccess = () => {
            const cursor = req.result;
            if (!cursor) {
              window.clearTimeout(timer);
              finish();
              return;
            }
            const k = String(cursor.primaryKey ?? '');
            if (k && !k.startsWith('__')) keys.push(k);
            cursor.continue();
          };
          req.onerror = () => {
            window.clearTimeout(timer);
            finish();
          };
        } catch {
          window.clearTimeout(timer);
          finish();
        }
      };
    } catch {
      window.clearTimeout(timer);
      finish();
    }
  });
}

async function getSingleIdbRowByKey<T>(
  dbName: string,
  storeName: string,
  key: string
): Promise<T | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return null;
  return new Promise<T | null>((resolve) => {
    let settled = false;
    let dbRef: IDBDatabase | null = null;
    const finish = (val: T | null) => {
      if (settled) return;
      settled = true;
      try {
        dbRef?.close();
      } catch {
        // ignore
      }
      resolve(val);
    };
    const timer = window.setTimeout(() => finish(null), 2000);
    try {
      const openReq = window.indexedDB.open(dbName);
      openReq.onerror = () => {
        window.clearTimeout(timer);
        finish(null);
      };
      openReq.onsuccess = () => {
        dbRef = openReq.result;
        if (!dbRef.objectStoreNames.contains(storeName)) {
          window.clearTimeout(timer);
          finish(null);
          return;
        }
        try {
          const tx = dbRef.transaction(storeName, 'readonly');
          const req = tx.objectStore(storeName).get(key);
          req.onsuccess = () => {
            window.clearTimeout(timer);
            finish((req.result as T | undefined) ?? null);
          };
          req.onerror = () => {
            window.clearTimeout(timer);
            finish(null);
          };
        } catch {
          window.clearTimeout(timer);
          finish(null);
        }
      };
    } catch {
      window.clearTimeout(timer);
      finish(null);
    }
  });
}

const MODULE_TRANSLATION_DB_NAMES: Record<string, string> = {
  kitab: 'kitab_hadis_mustakim_cache_db',
  quran: 'quran_mustakim_cache_db',
  tafsir: 'tafsir_mustakim_cache_db',
  asbab: 'asbab_mustakim_cache_db',
  tauhid: 'tauhid_mustakim_cache_db',
  mazhab: 'mazhab_mustakim_cache_db',
  darjat: 'darjat_mustakim_cache_db',
  'hadis-daif': 'hadis_daif_mustakim_cache_db',
  perawi: 'rijal_mustakim_cache_db',
  sirah: 'sirah_mustakim_cache_db',
};

const COMPACT_CURATED_JSON_ASSETS = [
  {
    url: '/data/modul_pemantapan_fardu_ain_yadim_v053_qa.json',
    bookId: 'yadim-fardu-ain-v053',
    bookName: 'Modul Pemantapan Fardu Ain & Perbandingan Mazhab (YADIM)',
    moduleId: 'fardu-ain',
    moduleLabel: 'Fardu Ain & Perbandingan Mazhab',
  },
  {
    url: '/assets/aistudio/kaifiat_solat_6_mazhab_ee0cbd2b.json',
    bookId: 'kaifiat-solat-6-mazhab',
    bookName: 'Perbandingan Kaifiat Taharah, Wuduk & Solat 6 Mazhab',
    moduleId: 'mazhab',
    moduleLabel: 'Fiqah Mazhab',
  },
  {
    url: '/assets/aistudio/bidaah_hasanah_cc697447.json',
    bookId: 'bidaah-hasanah',
    bookName: 'Panduan Bidaah Hasanah & Saringan Sandaran Amalan',
    moduleId: 'hadis-daif',
    moduleLabel: 'Saringan Amalan & Darjat',
  },
  {
    url: '/assets/aistudio/buat_baik_27beb37b.json',
    bookId: 'buat-baik-fadail',
    bookName: 'Saringan Fadail Amal, Wirid & Kelebihan Surah',
    moduleId: 'hadis-daif',
    moduleLabel: 'Fadail Amal & Saringan Darjat',
  },
  {
    url: '/assets/aistudio/himpunan_nota_islam_9fac245b.json',
    bookId: 'himpunan-nota-islam',
    bookName: 'Himpunan Nota Islam (Tanda Kiamat, Tajwid & Biodata Nabi SAW)',
    moduleId: 'sirah',
    moduleLabel: 'Nota Islam & Sirah',
  },
  {
    url: '/assets/aistudio/terjemah_kitab_jurumiyah_2425a880.json',
    bookId: 'kitab-jurumiyah',
    bookName: 'Terjemahan Matan Al-Ajurrumiyyah (Ilmu Nahu Bahasa Arab)',
    moduleId: 'tauhid',
    moduleLabel: 'Ilmu Alat & Nahu Arab',
  },
];

function extractNestedCuratedToCollector(
  bookId: string,
  bookName: string,
  moduleId: string,
  moduleLabel: string,
  obj: unknown,
  params: HybridSearchParams,
  coreSet: Set<string>,
  surahNameNorm: string,
  collector: TopKCollector
): void {
  if (!obj || typeof obj !== 'object') return;
  let counter = 0;
  const walk = (node: unknown, pathParts: string[]) => {
    if (counter >= 220 || !node) return;
    if (Array.isArray(node)) {
      const stringItems = node.filter((x): x is string => typeof x === 'string' && x.trim().length > 5);
      if (stringItems.length > 0 && stringItems.length === node.length) {
        counter += 1;
        const title = pathParts.slice(-2).join(' · ').replace(/_/g, ' ');
        scoreAndCollectCandidate(
          {
            id: `aistudio:${bookId}:${counter}`,
            moduleId,
            moduleLabel,
            bookId,
            bookName,
            refLabel: title || `Seksyen ${counter}`,
            title: title || bookName,
            malayText: stringItems.join(' · '),
            arabicText: '',
            grade: '',
            sourceTag: 'JSON Tempatan Kurasi',
          },
          params,
          coreSet,
          surahNameNorm,
          collector
        );
        return;
      }
      for (let i = 0; i < node.length && counter < 220; i++) {
        const el = node[i];
        if (el && typeof el === 'object') {
          const rec = el as Record<string, unknown>;
          const directText = String(
            rec.huraian || rec.terjemahan || rec.amalan || rec.perkara || rec.dalil || rec.nota || rec.ringkasan || ''
          ).trim();
          const directAr = String(rec.teks_arab || rec.arab || rec.lafaz_arab || '').trim();
          if (directText || directAr) {
            counter += 1;
            const label = String(rec.tajuk || rec.nama || rec.bab || pathParts[pathParts.length - 1] || `Item ${i + 1}`).replace(/_/g, ' ');
            const allStrings = Object.entries(rec)
              .filter(([k, v]) => typeof v === 'string' && v.trim() && !['teks_arab', 'arab', 'lafaz_arab'].includes(k))
              .map(([, v]) => String(v).trim());
            scoreAndCollectCandidate(
              {
                id: `aistudio:${bookId}:${counter}`,
                moduleId,
                moduleLabel,
                bookId,
                bookName,
                refLabel: label,
                title: label,
                malayText: allStrings.join(' · '),
                arabicText: directAr,
                grade: String(rec.status || rec.darjat || ''),
                sourceTag: 'JSON Tempatan Kurasi',
              },
              params,
              coreSet,
              surahNameNorm,
              collector
            );
          } else {
            walk(el, [...pathParts, String(i + 1)]);
          }
        }
      }
      return;
    }

    if (typeof node === 'object') {
      const entries = Object.entries(node as Record<string, unknown>);
      const hasLeafStrings = entries.some(([, v]) => typeof v === 'string' && v.trim().length > 15);
      const hasSubObjects = entries.some(([, v]) => v && typeof v === 'object');
      if (hasLeafStrings && !hasSubObjects && entries.length <= 12) {
        counter += 1;
        const textParts: string[] = [];
        let arPart = '';
        for (const [k, v] of entries) {
          if (typeof v !== 'string' || !v.trim()) continue;
          if (/arab/i.test(k)) arPart = `${arPart} ${v.trim()}`.trim();
          else textParts.push(`${k.replace(/_/g, ' ')}: ${v.trim()}`);
        }
        const title = pathParts.slice(-2).join(' · ').replace(/_/g, ' ');
        scoreAndCollectCandidate(
          {
            id: `aistudio:${bookId}:${counter}`,
            moduleId,
            moduleLabel,
            bookId,
            bookName,
            refLabel: title || `Nota ${counter}`,
            title: title || bookName,
            malayText: textParts.join(' | '),
            arabicText: arPart,
            grade: '',
            sourceTag: 'JSON Tempatan Kurasi',
          },
          params,
          coreSet,
          surahNameNorm,
          collector
        );
        return;
      }
      for (const [k, v] of entries) {
        if (k === 'tauthadisai_master_architecture' || k === 'metadata') continue;
        walk(v, [...pathParts, k]);
      }
    }
  };
  walk(obj, []);
}

async function getMasterManifestCached(): Promise<MasterModuleManifest | null> {
  if (!cachedManifestPromise) {
    cachedManifestPromise = fetchMasterManifest().catch(() => null);
  }
  return cachedManifestPromise;
}

// ============================================================================
// ENJIN KUERI STREAMING INDEXEDDB (LAZY LOADING, CURSOR, ASYNC CHUNKING, MAX 15)
// ============================================================================

export async function queryOfflineIndexedDBStreamingAsync(
  params: StreamingOfflineQueryParams
): Promise<HybridSearchHit[]> {
  const maxResults = Math.min(MAX_RETURN_RESULTS, Math.max(1, params.maxResults ?? 10));
  const collector = createTopKCollector(maxResults + 4);
  const coreSet = new Set(params.coreTokens);
  const surahMeta = params.surahNumberHint
    ? SURAH_LIST.find((s) => s.number === params.surahNumberHint)
    : undefined;
  const surahNameNorm = surahMeta ? normalizePlainLatin(surahMeta.nameMelayu) : '';
  const kitabNameById = new Map<string, string>(KITAB_DATA.map((k) => [k.id, k.nama]));

  const hasStrongEnoughHits = () =>
    collector.hits.length >= maxResults &&
    collector.hits.reduce((cnt, h) => cnt + (h.hybridScore >= 28 ? 1 : 0), 0) >= Math.min(6, maxResults);

  try {
    // 1. Imbas sumber teras ringan dalam memori secara berperingkat (Mazhab -> Al-Quran -> Hadis -> Mustalah)
    let sliceStart = performance.now();
    let step = 0;

    // 1a. Fiqah Mazhab terbina (ringan & pantas)
    for (const book of MAZHAB_BOOKS_FULL_DATA) {
      for (const ch of book.senaraiBab) {
        step += 1;
        if (step % 80 === 0 && performance.now() - sliceStart >= TIME_SLICE_MS) {
          await yieldToMain();
          sliceStart = performance.now();
        }
        scoreAndCollectCandidate(
          {
            id: `mazhab:${book.id}:bab:${ch.noBab}`,
            moduleId: 'mazhab',
            moduleLabel: `Fiqah (${book.mazhabNama})`,
            bookId: book.id,
            bookName: `${book.judulRingkas || book.judul} (${book.mazhabNama})`,
            refLabel: `Bab ${ch.noBab}`,
            title: ch.tajukBab,
            malayText: [ch.terjemahanMatan, ch.huraianFiqh, ch.kaedahUsulAtauHukum].filter(Boolean).join(' — '),
            arabicText: ch.matanArab,
            grade: ch.darjatHadis || '',
            sourceTag: 'Korpus Fiqah Mazhab',
          },
          params,
          coreSet,
          surahNameNorm,
          collector
        );
      }
    }

    await yieldToMain();

    // 1b. Metadata Al-Quran 114 Surah
    for (const s of SURAH_LIST) {
      scoreAndCollectCandidate(
        {
          id: `quran:surah:${s.number}`,
          moduleId: 'quran',
          moduleLabel: 'Al-Quran',
          bookId: 'mushaf-uthmani-30-juzuk',
          bookName: `Surah ${s.nameMelayu} (${s.nameArab})`,
          refLabel: `Surah ${s.number} (${s.ayahCount} Ayat)`,
          title: `Surah ${s.nameMelayu} — ${s.meaningMelayu}`,
          malayText: `Surah ${s.nameMelayu} ("${s.meaningMelayu}") ialah surah ke-${s.number} dalam Al-Quran, diturunkan di ${s.revelationType === 'Makkiyyah' ? 'Makkah (Makkiyyah)' : 'Madinah (Madaniyyah)'} dengan ${s.ayahCount} ayat (Juzuk ${s.juzukStart}–${s.juzukEnd}).`,
          arabicText: s.nameArab,
          grade: 'Sahih',
          sourceTag: 'Mushaf Al-Quran',
        },
        params,
        coreSet,
        surahNameNorm,
        collector
      );
    }

    // 1c. Hadis dalam memori semasa (hadkan supaya pantas)
    if (Array.isArray(params.hadithList) && params.hadithList.length > 0) {
      sliceStart = performance.now();
      const capMem = Math.min(params.hadithList.length, 3000);
      for (let i = 0; i < capMem; i++) {
        if (i > 0 && i % 150 === 0 && performance.now() - sliceStart >= TIME_SLICE_MS) {
          await yieldToMain();
          sliceStart = performance.now();
        }
        const h = params.hadithList[i];
        if (!h || !h.id) continue;
        const kitabName = params.kitabMap?.[h.kitabId]?.nama || kitabNameById.get(h.kitabId) || h.kitabId;
        scoreAndCollectCandidate(
          {
            id: `kitab:${h.kitabId}:h:${h.id}`,
            moduleId: 'kitab',
            moduleLabel: 'Kitab Hadis',
            bookId: h.kitabId,
            bookName: kitabName,
            refLabel: `No. ${h.noHadith}`,
            title: h.bab || `Hadis #${h.noHadith}`,
            malayText: [h.terjemahan, h.faedah].filter(Boolean).join(' — '),
            arabicText: h.matanArab,
            grade: h.status,
            sourceTag: 'Kitab Hadis',
          },
          params,
          coreSet,
          surahNameNorm,
          collector
        );
      }
    }

    // 1d. Spesimen Mustalah, Istilah Darjat & Override Terjemahan Mustakim
    for (const spec of MUSTALAH_SPECIMENS) {
      scoreAndCollectCandidate(
        {
          id: `darjat:spec:${spec.id}`,
          moduleId: 'hadis-daif',
          moduleLabel: 'Saringan Mustalah & Darjat',
          bookId: 'mustalah-specimens',
          bookName: spec.sumberKitabMustalah,
          refLabel: spec.gradeKey,
          title: `Status ${spec.gradeKey}: ${spec.sebabPenilaian}`,
          malayText: `${spec.terjemahan} — ${spec.sebabPenilaian} (${spec.panduanAmalan})`,
          arabicText: spec.lafazArab,
          grade: spec.gradeKey,
          sourceTag: 'Spesimen Mustalah',
        },
        params,
        coreSet,
        surahNameNorm,
        collector
      );
    }

    for (const term of MUSTALAH_TERMS_CATALOG) {
      scoreAndCollectCandidate(
        {
          id: `darjat:term:${term.key}`,
          moduleId: 'darjat',
          moduleLabel: 'Ilmu Mustalah Hadis',
          bookId: 'mustalah-terms',
          bookName: 'Kamus Istilah Ilmu Hadis & Darjat',
          refLabel: term.kategoriLabel || term.kategori,
          title: `${term.fullName || term.label} (${term.namaArab})`,
          malayText: `${term.huraianHadis} — Hukum/Istidlal: ${term.hukumIstidlal}`,
          arabicText: term.namaArab,
          grade: term.acceptanceGroup,
          sourceTag: 'Istilah Mustalah',
        },
        params,
        coreSet,
        surahNameNorm,
        collector
      );
    }

    try {
      const queueSnap = getTranslationQueueSnapshot();
      for (const ov of Object.values(queueSnap.overridesById)) {
        if (!ov || !ov.terjemahan) continue;
        const modId = ov.moduleId || 'kitab';
        scoreAndCollectCandidate(
          {
            id: `override:${modId}:${ov.hadithId}`,
            moduleId: modId,
            moduleLabel: ov.moduleLabel || MODULE_LABELS[modId] || 'Terjemahan Mustakim',
            bookId: ov.kitabId,
            bookName: kitabNameById.get(ov.kitabId) || ov.kitabId,
            refLabel: `No. ${ov.noHadith}`,
            title: ov.babMelayu || ov.bab || ov.kitabId,
            malayText: [ov.terjemahan, ov.syarahTerjemahan, ov.faedah].filter(Boolean).join(' — '),
            arabicText: ov.matanArab || '',
            grade: '',
            sourceTag: `Terjemahan ${ov.method}`,
          },
          params,
          coreSet,
          surahNameNorm,
          collector
        );
      }
      const reactive = loadReactiveStore();
      for (const [key, syarah] of Object.entries(reactive.syarahByTargetKey)) {
        if (!syarah?.syarahMelayu) continue;
        scoreAndCollectCandidate(
          {
            id: `reactive:${key}`,
            moduleId: 'kitab',
            moduleLabel: 'Syarah Reaktif',
            bookId: syarah.kitabRefs?.[0] || 'syarah-reaktif',
            bookName: 'Syarah & Nota Silang Pengguna',
            refLabel: key,
            title: key,
            malayText: syarah.syarahMelayu,
            arabicText: syarah.syarahArab || '',
            grade: '',
            sourceTag: 'Syarah Tempatan',
          },
          params,
          coreSet,
          surahNameNorm,
          collector
        );
      }
    } catch {
      // Abaikan ralat bacaan override/reaktif
    }

    await yieldToMain();

    // 2. Kueri terus IndexedDB `kitab17_offline_db -> hadiths` menggunakan CURSOR (tanpa getAll!)
    if (!hasStrongEnoughHits()) {
      await iterateIdbStoreCursor<Hadith>(
        CORE_IDB_NAME,
        CORE_STORE_HADITHS,
        MAX_IDB_HADITHS_INSPECT,
        (h) => {
          if (!h || !h.id || h.kitabId === 'al-manar-al-munif-ibn-qayyim') return false;
          const kName = params.kitabMap?.[h.kitabId]?.nama || kitabNameById.get(h.kitabId) || h.kitabId;
          scoreAndCollectCandidate(
            {
              id: `kitab:${h.kitabId}:h:${h.id}`,
              moduleId: 'kitab',
              moduleLabel: 'Kitab Hadis',
              bookId: h.kitabId,
              bookName: kName,
              refLabel: `No. ${h.noHadith}`,
              title: h.bab || `Hadis #${h.noHadith}`,
              malayText: [h.terjemahan, h.faedah].filter(Boolean).join(' — '),
              arabicText: h.matanArab || '',
              grade: h.status || '',
              sourceTag: 'IndexedDB Kitab Hadis',
            },
            params,
            coreSet,
            surahNameNorm,
            collector
          );
          return hasStrongEnoughHits();
        }
      );
      await yieldToMain();
    }

    // 3. Kueri terus IndexedDB `kitab17_offline_db -> module_json_packs` SATU KITAB DEMI SATU (key cursor -> .get(key))
    if (!hasStrongEnoughHits()) {
      const packMetas = await listOfflineModulePackMetas().catch(() => []);
      const packKeys =
        packMetas.length > 0
          ? packMetas
              .map((m) => {
                let score = 0;
                if (params.targetModules.includes(m.moduleId)) score += 30;
                if (m.moduleId === 'mazhab') score += 20;
                if (m.moduleId === 'quran') score += 15;
                if (m.moduleId === 'kitab') score += 10;
                const normTitle = normalizePlainLatin(`${m.bookId} ${m.kitabName}`);
                for (const hint of params.targetBookHints) {
                  if (normTitle.includes(hint)) score += 80;
                }
                if (m.byteSize <= 3_000_000) score += 8;
                return { key: m.bookId, score };
              })
              .sort((a, b) => b.score - a.score)
              .slice(0, 6)
              .map((x) => x.key)
          : (await listIdbStoreKeys(CORE_IDB_NAME, CORE_STORE_PACKS)).slice(0, 6);

      for (const packKey of packKeys) {
        if (hasStrongEnoughHits()) break;
        const pack = await getSingleIdbRowByKey<{
          bookId?: string;
          moduleId?: string;
          kitabName?: string;
          payload?: unknown;
        }>(CORE_IDB_NAME, CORE_STORE_PACKS, packKey);
        if (!pack || !pack.payload) continue;
        const modId = pack.moduleId || 'kitab';
        const modLabel = MODULE_LABELS[modId as CrossModuleId] || modId;
        await scanBookPayloadStreamingAsync(
          pack.bookId || packKey,
          modId,
          modLabel,
          pack.kitabName || packKey,
          pack.payload,
          `IndexedDB (${modLabel})`,
          params,
          coreSet,
          surahNameNorm,
          collector
        );
        // Lepaskan rujukan objek pek sejurus selesai diimbas supaya GC bebas RAM
        pack.payload = undefined;
        await yieldToMain();
      }
    }

    // 4. Kueri cursor IndexedDB Sirah, Terjemahan Mustakim mengikut modul sasaran & Vector DB sedia ada
    if (!hasStrongEnoughHits() && (params.targetModules.includes('sirah') || collector.hits.length < 4)) {
      await iterateIdbStoreCursor<Record<string, unknown>>(
        SIRAH_IDB_NAME,
        SIRAH_STORE_NAME,
        1500,
        (s) => {
          if (!s || !s.id) return false;
          scoreAndCollectCandidate(
            {
              id: `sirah:${String(s.bookId || 'sirah')}:${String(s.id)}`,
              moduleId: 'sirah',
              moduleLabel: 'Sirah Nabawiyyah',
              bookId: String(s.bookId || 'sirah'),
              bookName: String(s.kitab_sirah || 'Sirah Nabawiyyah'),
              refLabel: String(s.jilid_dan_muka_surat || s.tahun_hijrah_atau_fasa || s.id),
              title: String(s.tajuk_peristiwa || 'Peristiwa Sirah'),
              malayText: [s.ringkasan_atau_teks, s.syarah_dan_rujukan_melayu]
                .filter((x) => typeof x === 'string' && x.trim())
                .join(' — '),
              arabicText: String(s.matan_riwayat || ''),
              grade: '',
              sourceTag: 'IndexedDB Sirah',
            },
            params,
            coreSet,
            surahNameNorm,
            collector
          );
          return hasStrongEnoughHits();
        }
      );
      await yieldToMain();
    }

    if (!hasStrongEnoughHits()) {
      const targetModDbs = Array.from(
        new Set(params.targetModules.map((m) => MODULE_TRANSLATION_DB_NAMES[m]).filter(Boolean))
      ).slice(0, 3);
      for (const dbName of targetModDbs) {
        if (hasStrongEnoughHits()) break;
        await iterateIdbStoreCursor<Record<string, unknown>>(
          dbName,
          'translations',
          1200,
          (rec) => {
            const bm = String(rec?.terjemahan_melayu || '').trim();
            if (!bm) return false;
            const modId = String(rec.moduleId || 'kitab');
            scoreAndCollectCandidate(
              {
                id: `mustakim:${modId}:${String(rec.cacheKey || rec.bookId || Math.random())}`,
                moduleId: modId,
                moduleLabel: MODULE_LABELS[modId as CrossModuleId] || 'Terjemahan Mustakim',
                bookId: String(rec.bookId || 'kitab'),
                bookName: String(rec.bookId || 'Kitab Turath'),
                refLabel: `Jil.${String(rec.jilid || 1)} Hlm.${String(rec.muka_surat || 1)}`,
                title: String(rec.tajuk_melayu || rec.tajuk_arab || rec.bookId || 'Terjemahan'),
                malayText: [bm, rec.nota_kaki_melayu].filter(Boolean).join(' — '),
                arabicText: String(rec.tajuk_arab || ''),
                grade: '',
                sourceTag: 'Cache Terjemahan IndexedDB',
              },
              params,
              coreSet,
              surahNameNorm,
              collector
            );
            return hasStrongEnoughHits();
          }
        );
        await yieldToMain();
      }
    }

    if (!hasStrongEnoughHits() && params.targetModules.includes('perawi')) {
      await iterateIdbStoreCursor<Record<string, unknown>>(
        RIJAL_AUDIT_IDB_NAME,
        'rijal_profiles',
        1200,
        (r) => {
          const nama = String(r?.nama || '').trim();
          if (!nama) return false;
          scoreAndCollectCandidate(
            {
              id: `rijal:audit:${String(r.id || nama)}`,
              moduleId: 'perawi',
              moduleLabel: 'Perawi / Rijal',
              bookId: 'rijal-audit',
              bookName: 'Direktori Perawi & Rijal Al-Hadith',
              refLabel: String(r.tabaqah || r.kategori || 'Perawi'),
              title: nama,
              malayText: [r.biografiRingkas, r.pandanganUlama, r.jarhWaTadil]
                .filter((x) => typeof x === 'string' && x.trim())
                .join(' — '),
              arabicText: String(r.namaArab || ''),
              grade: '',
              sourceTag: 'IndexedDB Rijal',
            },
            params,
            coreSet,
            surahNameNorm,
            collector
          );
          return hasStrongEnoughHits();
        }
      );
      await yieldToMain();
    }

    // 5. Jika IndexedDB sedia ada menyimpan vektor chunks daripada sesi terdahulu, baca via CURSOR (bukan getAll!)
    if (!hasStrongEnoughHits()) {
      await iterateIdbStoreCursor<OfflineIndexedChunk>(
        VECTOR_DB_NAME,
        STORE_CHUNKS,
        MAX_IDB_CHUNKS_INSPECT,
        (chunk) => {
          if (!chunk || !chunk.id) return false;
          scoreAndCollectCandidate(
            {
              id: chunk.id,
              moduleId: chunk.moduleId,
              moduleLabel: chunk.moduleLabel,
              bookId: chunk.bookId,
              bookName: chunk.bookName,
              refLabel: chunk.refLabel,
              title: chunk.title,
              malayText: chunk.malayText,
              arabicText: chunk.arabicText,
              grade: chunk.grade,
              sourceTag: chunk.sourceTag,
              vec: chunk.vec,
            },
            params,
            coreSet,
            surahNameNorm,
            collector
          );
          return hasStrongEnoughHits();
        }
      );
      await yieldToMain();
    }

    // 6. Lazy fallback: Muat 1-2 fail JSON kurasi kecil (YADIM / Kaifiat 6 Mazhab) jika hasil masih kurang
    if (collector.hits.length < 4 && typeof window !== 'undefined') {
      const targetAssets = COMPACT_CURATED_JSON_ASSETS.filter(
        (a) =>
          params.targetModules.includes(a.moduleId) ||
          a.moduleId === 'fardu-ain' ||
          a.moduleId === 'mazhab'
      ).slice(0, 2);

      for (const spec of targetAssets) {
        if (hasStrongEnoughHits()) break;
        try {
          const cachedSmall = transientSmallAssetCache.get(spec.bookId);
          if (cachedSmall) {
            for (const c of cachedSmall) {
              scoreAndCollectCandidate(c, params, coreSet, surahNameNorm, collector);
            }
          } else {
            const res = await fetch(spec.url);
            if (!res.ok) continue;
            const json = await res.json();
            if (spec.bookId === 'yadim-fardu-ain-v053') {
              await scanBookPayloadStreamingAsync(
                spec.bookId,
                spec.moduleId,
                spec.moduleLabel,
                spec.bookName,
                json,
                'JSON Tempatan (Fardu Ain)',
                params,
                coreSet,
                surahNameNorm,
                collector
              );
            } else {
              extractNestedCuratedToCollector(
                spec.bookId,
                spec.bookName,
                spec.moduleId,
                spec.moduleLabel,
                json,
                params,
                coreSet,
                surahNameNorm,
                collector
              );
            }
            if (transientSmallAssetCache.size >= MAX_TRANSIENT_ASSET_BOOKS) {
              const firstKey = transientSmallAssetCache.keys().next().value;
              if (firstKey) transientSmallAssetCache.delete(firstKey);
            }
          }
        } catch {
          // Offline / fail tiada — teruskan dengan selamat
        }
        await yieldToMain();
      }
    }

    // 7. Lazy fallback terakhir: muat maksimum 2 kitab kecil (< 2.5MB) daripada manifest jika masih < 3 hasil
    if (collector.hits.length < 3) {
      const manifest = await getMasterManifestCached();
      if (manifest && Array.isArray(manifest.modules)) {
        const bookCandidates: Array<{
          bookId: string;
          moduleId: string;
          fileName: string;
          title: string;
          priority: number;
        }> = [];
        for (const mod of manifest.modules) {
          for (const b of mod.books) {
            if (!b.exists || b.isRedirect || b.byteSize > 2_500_000) continue;
            let priority = 0;
            const tNorm = normalizePlainLatin(`${b.title} ${b.bookId} ${b.author}`);
            for (const hint of params.targetBookHints) {
              if (tNorm.includes(hint) || b.bookId.includes(hint)) priority += 100;
            }
            if (params.targetModules.includes(mod.moduleId)) priority += 30;
            if ((b.translatedCount ?? 0) > 0) priority += 15;
            if (priority > 0) {
              bookCandidates.push({
                bookId: b.bookId,
                moduleId: mod.moduleId,
                fileName: b.fileName,
                title: b.title,
                priority,
              });
            }
          }
        }
        bookCandidates.sort((a, b) => b.priority - a.priority);
        for (const item of bookCandidates.slice(0, 2)) {
          if (hasStrongEnoughHits()) break;
          try {
            const url = item.fileName.startsWith('/') ? item.fileName : `/${item.fileName}`;
            const { data } = await fetchShardedBookJsonWithStats<unknown>(url, {
              skipRemoteTurathHydrate: true,
            });
            const modLabel = MODULE_LABELS[item.moduleId as CrossModuleId] || item.moduleId;
            await scanBookPayloadStreamingAsync(
              item.bookId,
              item.moduleId,
              modLabel,
              item.title,
              data,
              `Kitab Tempatan (${modLabel})`,
              params,
              coreSet,
              surahNameNorm,
              collector
            );
          } catch {
            // Abaikan ralat rangkaian / offline
          }
          await yieldToMain();
        }
      }
    }

    collector.hits.sort((a, b) => b.hybridScore - a.hybridScore);
    const finalResults = collector.hits.slice(0, maxResults).map((h) => ({ ...h }));
    return finalResults;
  } catch {
    return [];
  } finally {
    // Pembersihan memori dan pembolehubah sementara selepas carian selesai
    clearTopKCollector(collector);
    coreSet.clear();
    kitabNameById.clear();
    releaseOfflineSearchTransientMemory();
  }
}
