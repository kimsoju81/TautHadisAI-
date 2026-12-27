import type { Hadith, HadithStatus, Kitab, StructuredModuleHadith } from '../types/hadith';
import type { MustalahReferenceBook } from './hadithGradingRefData';
import { buildStructuredMustalahChapterHadith } from './moduleHadithEnricher';
import { getOfflineModulePack, saveOfflineModulePack } from '../utils/hadithDb';

export interface DaifBookHadithEntry {
  n: number;
  noAsal: string;
  bab: string;
  matanArab: string;
  hukumArab: string;
  takhrijArab: string;
  terjemahanMelayu?: string;
  grade: HadithStatus;
  secondaryGrades?: HadithStatus[];
  vol?: string;
  shamelaPage?: number;
}

export interface DaifBookCorpusPayload {
  bookId: string;
  title: string;
  titleArab: string;
  author: string;
  shamelaId: number;
  shamelaUrl: string;
  alMaktabaUrl: string;
  islamwebUrl: string;
  totalCount: number;
  hadiths: DaifBookHadithEntry[];
}

export interface DaifBookCatalogMeta {
  bookId: string;
  jsonPath: string;
  totalCount: number;
  targetLabel: string;
  shamelaId: number;
  shamelaUrl: string;
  alMaktabaUrl: string;
  islamwebUrl: string;
  malayPdfNote: string;
}

export const DAIF_MAUDU_CORPUS_META: Record<string, DaifBookCatalogMeta> = {
  'al-mauduat-ibn-al-jawzi': {
    bookId: 'al-mauduat-ibn-al-jawzi',
    jsonPath: '/data/daif/al-mauduat-ibn-al-jawzi.json',
    totalCount: 1850,
    targetLabel: '1,850 Hadis Penuh',
    shamelaId: 882,
    shamelaUrl: 'https://shamela.ws/book/882',
    alMaktabaUrl: 'https://al-maktaba.org/book/882',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    malayPdfNote: 'Rujukan BM: Terjemahan pilihan hadis palsu masyhur (AnyFlip / Scribd / Arkib PDF Jawi-BM) & teks asal Arab Maktabah Shamela.',
  },
  'al-laali-al-masnuah-al-suyuti': {
    bookId: 'al-laali-al-masnuah-al-suyuti',
    jsonPath: '/data/daif/al-laali-al-masnuah-al-suyuti.json',
    totalCount: 1850,
    targetLabel: '1,850 Hadis Penuh',
    shamelaId: 6062,
    shamelaUrl: 'https://shamela.ws/book/6062',
    alMaktabaUrl: 'https://al-maktaba.org/book/6062',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    malayPdfNote: 'Rujukan BM: Semakan Al-Suyuti (Al-La’ali’ + Al-Zayl/Al-Ziyadat) dengan teks asal Arab Shamela & padanan terjemahan BM terpilih.',
  },
  'al-manar-al-munif-ibn-qayyim': {
    bookId: 'al-manar-al-munif-ibn-qayyim',
    jsonPath: '/data/daif/al-manar-al-munif-ibn-qayyim.json',
    totalCount: 350,
    targetLabel: '350 Hadis Penuh (50 Fasal)',
    shamelaId: 8566,
    shamelaUrl: 'https://shamela.ws/book/8566',
    alMaktabaUrl: 'https://al-maktaba.org/book/8566',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    malayPdfNote:
      'Rujukan BM: 50 Fasal kaedah Naqd al-Matn & saringan sahih-da’if-maudu’ Imam Ibn Qayyim (Tahqiq Syeikh Abd al-Fattah Abu Ghuddah, Shamela #8566) berserta teks asal Arab.',
  },
  'silsilah-al-daifah-al-albani': {
    bookId: 'silsilah-al-daifah-al-albani',
    jsonPath: '/data/daif/silsilah-al-daifah-al-albani.json',
    totalCount: 7057,
    targetLabel: '7,057 Hadis Penuh (14 Jilid)',
    shamelaId: 12762,
    shamelaUrl: 'https://shamela.ws/book/12762',
    alMaktabaUrl: 'https://al-maktaba.org/book/12762',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    malayPdfNote: 'Rujukan BM: Silsilah Hadis Da’if & Maudu’ (14 Jilid, 7,000+ riwayat asal Shamela #12762) berserta terjemahan BM bagi riwayat masyhur.',
  },
  'al-fawaid-al-majmuah-al-syawkani': {
    bookId: 'al-fawaid-al-majmuah-al-syawkani',
    jsonPath: '/data/daif/al-fawaid-al-majmuah-al-syawkani.json',
    totalCount: 1414,
    targetLabel: '1,414 Hadis Penuh',
    shamelaId: 2671,
    shamelaUrl: 'https://shamela.ws/book/2671',
    alMaktabaUrl: 'https://al-maktaba.org/book/2671',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    malayPdfNote: 'Rujukan BM: Himpunan bab fikah Imam al-Syawkani (Tahqiq Al-Mu’allimi, Shamela #2671) dengan teks asal Arab & rujukan BM.',
  },
};

export const TOTAL_DAIF_MAUDU_CORPUS_COUNT = Object.values(DAIF_MAUDU_CORPUS_META).reduce(
  (sum, item) => sum + item.totalCount,
  0
);

const corpusCache = new Map<string, DaifBookCorpusPayload>();
const inflightRequests = new Map<string, Promise<DaifBookCorpusPayload>>();

export function getCachedDaifBookCorpus(bookId: string): DaifBookCorpusPayload | undefined {
  return corpusCache.get(bookId);
}

export function primeDaifBookCorpusCache(bookId: string, payload: DaifBookCorpusPayload): void {
  corpusCache.set(bookId, payload);
}

const DAIF_CORPUS_BUNDLE_VERSION = 3;

export async function loadDaifBookCorpus(bookId: string): Promise<DaifBookCorpusPayload> {
  const cached = corpusCache.get(bookId);
  if (cached) return cached;

  const pending = inflightRequests.get(bookId);
  if (pending) return pending;

  const meta = DAIF_MAUDU_CORPUS_META[bookId];
  if (!meta) {
    throw new Error(`Korpus kitab '${bookId}' tidak dijumpai.`);
  }

  const req = (async () => {
    // 1. Semak IndexedDB luar talian terlebih dahulu (offline-first)
    const cachedPack = await getOfflineModulePack<DaifBookCorpusPayload & { _bundleVersion?: number }>(bookId);
    if (
      cachedPack?.moduleId === 'hadis-daif' &&
      cachedPack?.payload &&
      Array.isArray(cachedPack.payload.hadiths) &&
      (cachedPack.payload._bundleVersion ?? 0) >= DAIF_CORPUS_BUNDLE_VERSION
    ) {
      corpusCache.set(bookId, cachedPack.payload);
      inflightRequests.delete(bookId);
      return cachedPack.payload;
    }

    // 2. Muat turun daripada fail JSON /data/daif/*.json & simpan automatik ke IndexedDB
    const res = await fetch(meta.jsonPath);
    if (!res.ok) {
      throw new Error(`Gagal memuatkan korpus ${bookId} (HTTP ${res.status}).`);
    }
    const rawText = await res.text();
    const data = JSON.parse(rawText) as DaifBookCorpusPayload & { _bundleVersion?: number };
    data._bundleVersion = DAIF_CORPUS_BUNDLE_VERSION;
    corpusCache.set(bookId, data);
    void saveOfflineModulePack({
      bookId,
      moduleId: 'hadis-daif',
      fileName: meta.jsonPath.replace(/^\//, ''),
      kitabName: data.title || bookId,
      recordCount: Array.isArray(data.hadiths) ? data.hadiths.length : meta.totalCount,
      byteSize: new Blob([rawText]).size,
      cachedAt: new Date().toISOString(),
      payload: data,
    });
    inflightRequests.delete(bookId);
    return data;
  })().catch((err) => {
    inflightRequests.delete(bookId);
    throw err;
  });

  inflightRequests.set(bookId, req);
  return req;
}

/**
 * Strip Arabic diacritics & unify alef/ya/ta marbutah for fast Arabic search
 */
export function normalizeArabicSearch(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase();
}

/**
 * Convert a single authentic Da'if/Maudu' corpus entry into a full StructuredModuleHadith
 * (with 33-grade badge, sanadTokens, matanTokens, matanSuperiority, afdaliyyah, and 8 cross-refs).
 */
export function buildStructuredDaifEntryHadith(
  book: MustalahReferenceBook,
  entry: DaifBookHadithEntry,
  narratorIds: string[],
  hadithList: Hadith[],
  kitabMap: Record<string, Kitab>
): StructuredModuleHadith {
  const syntheticChapter = {
    noBab: entry.n,
    tajukBab: `Hadis #${entry.noAsal} — ${entry.bab}`,
    tajukArab: entry.bab,
    petikanArab: entry.matanArab,
    terjemahanPetikan:
      entry.terjemahanMelayu ??
      `[Teks Arab Asal Shamela] ${entry.hukumArab} — ${entry.matanArab.slice(0, 140)}`,
    huraianBab: entry.takhrijArab,
    kaedahPenilaian: `Hukum Pengarang (${book.judulRingkas}): ${entry.hukumArab}. Darjat Mustalah: ${entry.grade}.`,
    contohDarjatAtauHukum: `${entry.grade} · ${entry.hukumArab}`,
  };

  const built = buildStructuredMustalahChapterHadith(
    book,
    syntheticChapter,
    narratorIds,
    hadithList,
    kitabMap
  );

  return {
    ...built,
    id: `${book.id}-h-${entry.n}`,
    hadithNo: `#${entry.noAsal}`,
    grade: entry.grade,
    secondaryGrades:
      entry.secondaryGrades && entry.secondaryGrades.length > 0
        ? entry.secondaryGrades
        : built.secondaryGrades,
  };
}
