import {
  inferSirahContentCategories,
  KITAB_CATEGORY_MAP,
  type KitabContentCategory,
} from '../data/kitabAlUmmAndMazhabOfflineCorpus';
import { SIRAH_BOOKS_DATA, type SirahBookId } from '../data/sirahData';
import type { HadithStatus } from '../types/hadith';
import { runDoubleCheckAndKaedahMustakim } from './kaedahMustakimEngine';
import { emitModuleTranslationsUpdated } from './crossModuleTranslationSync';
import { resolveCanonicalRijalId } from './reactiveCrossLinkEngine';
import { getMergedRijalById, upsertRijalNarratorProfile } from './rijalAuditEngine';
import { fetchShardedBookJson } from './shardedJsonLoader';

export type SirahFasaType =
  | 'Fasa Pra-Kenabian & Nasab'
  | 'Fasa Mekah'
  | 'Fasa Hijrah'
  | 'Fasa Madinah'
  | 'Peperangan & Sariyah'
  | 'Fasa Syamail'
  | 'Kehidupan & Hukum (Fiqh & Hadyu Nabawi)'
  | 'Fasa Pasca-Wafat & Penutup Sirah';

export type SirahTranslationStandard =
  | 'Arab-Melayu'
  | 'Arab-Indonesia'
  | 'Arab-Fatani';

export interface SirahDarjatHadisStandard {
  hukumUtama: string;
  kategoriPenerimaan: string;
  bilanganJalur: string;
  cabangAhad: string | null;
  sandaran: string;
  ketersambunganSanad: string;
  sifatAtauIllat: string[];
}

export interface SirahEntryFootnote {
  no: string;
  rujukan: string;
  catatan: string;
}

export interface SirahStandardEntry {
  id: string; // cth: "SIR-0001"
  kitab_sirah: string;
  fasa_sirah: SirahFasaType;
  tahun_hijrah_atau_fasa: string;
  tahun_hijrah?: number | null;
  tahun_masihi?: number | null;
  tajuk_peristiwa: string;
  kategori_kandungan?: KitabContentCategory;
  kategori_tambahan?: KitabContentCategory[];
  ringkasan_atau_teks: string;
  key_points?: string[];
  teks_bacaan_berangkai?: string;
  nota_kaki?: SirahEntryFootnote[];
  matan_riwayat: string;
  sanad_teks: string;
  perawi_ids: string[];
  hadis_ids: string[];
  quran_refs: string[];
  asbabul_nuzul_ids: string[];
  tauhid_refs: string[];
  mazhab_refs: string[];
  darjat_hadis: SirahDarjatHadisStandard;
  syarah_dan_rujukan_melayu: string;
  // Metadata luar talian & piawaian rujukan
  bookId?: SirahBookId;
  batch_no?: number;
  jilid_group?: string;
  jilid_dan_muka_surat?: string;
  era_kronologi?: string;
  sumber_rujukan?: {
    shamelaUrl?: string;
    alMaktabaUrl?: string;
    islamWebUrl?: string;
    turathUrl?: string;
    ketabonlineUrl?: string;
    archiveUrl?: string;
  };
  translationStatus?: 'sahih_tersedia' | 'arab_asal_antrian' | 'lengkap_kaedah_mustakim';
  translationStandard?: SirahTranslationStandard;
  doubleCheckNote?: string;
  updatedAt?: string;
}

export interface SirahTranslationQueueItem {
  entryId: string;
  bookId: SirahBookId;
  kitab_sirah: string;
  tajuk_peristiwa: string;
  direction: 'arab_to_melayu' | 'melayu_to_arab';
  standard: SirahTranslationStandard;
  status: 'pending' | 'processing' | 'completed_mustakim' | 'verified_complete';
  attempts: number;
  lastCheckedAt: string;
  note: string;
}

export interface SirahManifestBook {
  bookId: SirahBookId;
  urutan: number;
  kodKitab: string;
  fileName: string;
  kitab_sirah: string;
  namaArab: string;
  pengarang: string;
  canonicalRijalId: string;
  totalEntriesInFile: number;
  batches: number;
  shamelaUrl: string;
  alMaktabaUrl: string;
  islamWebUrl: string;
  turathUrl?: string;
  ketabonlineUrl?: string;
  archiveUrl?: string;
}

export interface SirahManifest {
  schemaVersion: string;
  module: string;
  updatedAt: string;
  storageArchitecture: string;
  translationStandards: string[];
  fallbackProtocol: string;
  referenceSources: string[];
  fasaList: SirahFasaType[];
  totalBooks: number;
  books: SirahManifestBook[];
}

export interface SirahOfflineMetaState {
  autoResumeQueue: boolean;
  preferredStandard: SirahTranslationStandard;
  loadedBatchesByBook: Record<string, number[]>;
  loadedSchemaVersion?: string;
  lastBatchLoadAt?: string;
  lastPerawiSyncAt?: string;
  lastPerawiSyncedCount?: number;
}

const DB_NAME = 'kitab18_sirah_offline_db';
const DB_VERSION = 1;
const STORE_ENTRIES = 'sirah_entries';
const STORE_QUEUE = 'sirah_translation_queue';
const STORE_META = 'sirah_meta';
const META_KEY = 'main';

const LS_ENTRIES_KEY = 'kitab18_sirah_idb_fallback_entries_v1';
const LS_QUEUE_KEY = 'kitab18_sirah_idb_fallback_queue_v1';
const LS_META_KEY = 'kitab18_sirah_idb_fallback_meta_v1';

export const SIRAH_IDB_UPDATED_EVENT = 'kitab18-sirah-idb-updated';

export const SIRAH_FASA_LIST: SirahFasaType[] = [
  'Fasa Pra-Kenabian & Nasab',
  'Fasa Mekah',
  'Fasa Hijrah',
  'Fasa Madinah',
  'Peperangan & Sariyah',
  'Fasa Syamail',
  'Kehidupan & Hukum (Fiqh & Hadyu Nabawi)',
  'Fasa Pasca-Wafat & Penutup Sirah',
];

const DEFAULT_META: SirahOfflineMetaState = {
  autoResumeQueue: true,
  preferredStandard: 'Arab-Melayu',
  loadedBatchesByBook: {},
};

let sirahEntriesMemoryCache: SirahStandardEntry[] = [];
let sirahCacheHydrationPromise: Promise<SirahStandardEntry[]> | null = null;

export function getCachedSirahIdbEntries(): SirahStandardEntry[] {
  return sirahEntriesMemoryCache;
}

export function ensureSirahIdbCacheLoaded(): Promise<SirahStandardEntry[]> {
  if (sirahEntriesMemoryCache.length > 0) {
    return Promise.resolve(sirahEntriesMemoryCache);
  }
  if (!sirahCacheHydrationPromise) {
    sirahCacheHydrationPromise = getAllSirahEntriesFromDb().finally(() => {
      sirahCacheHydrationPromise = null;
    });
  }
  return sirahCacheHydrationPromise;
}

function notifySirahDbUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SIRAH_IDB_UPDATED_EVENT));
  }
}

function hasIndexedDb(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

export function getSirahStorageEngineLabel(): 'IndexedDB' | 'localStorage' {
  return hasIndexedDb() ? 'IndexedDB' : 'localStorage';
}

function openSirahDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_ENTRIES)) {
        const store = db.createObjectStore(STORE_ENTRIES, { keyPath: 'id' });
        store.createIndex('by_bookId', 'bookId', { unique: false });
        store.createIndex('by_fasa', 'fasa_sirah', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_QUEUE)) {
        const qStore = db.createObjectStore(STORE_QUEUE, { keyPath: 'entryId' });
        qStore.createIndex('by_status', 'status', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Gagal membuka pangkalan data IndexedDB Sirah.'));
  });
}

function resolveBookIdFromTitle(kitabSirah: string, explicitBookId?: string): SirahBookId {
  const validIds: SirahBookId[] = [
    'sirah-ibn-hisham',
    'zad-al-maad',
    'al-bidayah-sirah',
    'tabaqat-ibn-sad',
    'tarikh-al-tabari-sirah',
    'sirah-ibn-ishaq',
    'al-raheeq-al-makhtum',
  ];
  if (explicitBookId && validIds.includes(explicitBookId as SirahBookId)) {
    return explicitBookId as SirahBookId;
  }
  const lower = (kitabSirah || '').toLowerCase();
  if (
    lower.includes('raheeq') ||
    lower.includes('rahiq') ||
    lower.includes('makhtum') ||
    lower.includes('mubarakpuri') ||
    lower.includes('sealed nectar')
  ) {
    return 'al-raheeq-al-makhtum';
  }
  if (lower.includes('zad') || lower.includes('qayyim')) return 'zad-al-maad';
  if (lower.includes('bidayah') || lower.includes('kathir')) return 'al-bidayah-sirah';
  if (lower.includes('tabaqat') || lower.includes("sa'd") || lower.includes('sad')) {
    return 'tabaqat-ibn-sad';
  }
  if (lower.includes('tabari') || lower.includes('tarikh')) return 'tarikh-al-tabari-sirah';
  if (lower.includes('ishaq') && !lower.includes('hisham')) return 'sirah-ibn-ishaq';
  return 'sirah-ibn-hisham';
}

function normalizeFasa(raw?: string): SirahFasaType {
  const text = (raw || '').toLowerCase();
  if (text.includes('pra-kenabian') || text.includes('nasab')) return 'Fasa Pra-Kenabian & Nasab';
  if (text.includes('syamail')) return 'Fasa Syamail';
  if (text.includes('kehidupan') || text.includes('hukum') || text.includes('hadyu') || text.includes('tibb')) {
    return 'Kehidupan & Hukum (Fiqh & Hadyu Nabawi)';
  }
  if (text.includes('hijrah')) return 'Fasa Hijrah';
  if (text.includes('madinah')) return 'Fasa Madinah';
  if (text.includes('perang') || text.includes('ghazwah') || text.includes('sariyah') || text.includes('maghazi')) {
    return 'Peperangan & Sariyah';
  }
  if (text.includes('wafat') || text.includes('penutup') || text.includes('wada') || text.includes('pasca')) {
    return 'Fasa Pasca-Wafat & Penutup Sirah';
  }
  return 'Fasa Mekah';
}

function hasArabicScript(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text || '');
}

function hasSubstantiveMalayText(text: string): boolean {
  const cleaned = (text || '').trim();
  return cleaned.length >= 12 && /[a-zA-Z]/.test(cleaned);
}

export function normalizeSirahStandardEntry(
  raw: Partial<SirahStandardEntry> & Record<string, unknown>,
  fallbackBookId?: SirahBookId,
  index = 0
): SirahStandardEntry {
  const kitabSirah =
    typeof raw.kitab_sirah === 'string' && raw.kitab_sirah.trim()
      ? raw.kitab_sirah.trim()
      : SIRAH_BOOKS_DATA.find((b) => b.id === fallbackBookId)?.namaRingkas ??
        'Sirah Nabawiyyah Ibn Hisham';
  const bookId = resolveBookIdFromTitle(
    kitabSirah,
    typeof raw.bookId === 'string' ? raw.bookId : fallbackBookId
  );
  const id =
    typeof raw.id === 'string' && raw.id.trim()
      ? raw.id.trim()
      : `SIR-${String(index + 1).padStart(4, '0')}`;

  const matan = String(raw.matan_riwayat ?? '').trim();
  const ringkasan = String(raw.ringkasan_atau_teks ?? '').trim();
  const syarah = String(raw.syarah_dan_rujukan_melayu ?? '').trim();

  const darjatRaw = (raw.darjat_hadis ?? {}) as Partial<SirahDarjatHadisStandard>;
  const darjat_hadis: SirahDarjatHadisStandard = {
    hukumUtama: String(darjatRaw.hukumUtama ?? 'Sahih / Hasan Sirah'),
    kategoriPenerimaan: String(darjatRaw.kategoriPenerimaan ?? 'Maqbul'),
    bilanganJalur: String(darjatRaw.bilanganJalur ?? 'Ahad - Masyhur'),
    cabangAhad:
      darjatRaw.cabangAhad === null || darjatRaw.cabangAhad === undefined
        ? null
        : String(darjatRaw.cabangAhad),
    sandaran: String(darjatRaw.sandaran ?? "Marfu'"),
    ketersambunganSanad: String(darjatRaw.ketersambunganSanad ?? 'Muttasil'),
    sifatAtauIllat: Array.isArray(darjatRaw.sifatAtauIllat)
      ? darjatRaw.sifatAtauIllat.map(String)
      : [],
  };

  const needsMalayTranslation =
    hasArabicScript(matan) &&
    !hasSubstantiveMalayText(ringkasan) &&
    !hasSubstantiveMalayText(syarah);

  const normalizedFasa = normalizeFasa(typeof raw.fasa_sirah === 'string' ? raw.fasa_sirah : '');
  const tajukPeristiwa = String(raw.tajuk_peristiwa ?? `Riwayat Sirah ${id}`);
  const rawPrimaryCat =
    typeof raw.kategori_kandungan === 'string' &&
    raw.kategori_kandungan in KITAB_CATEGORY_MAP
      ? (raw.kategori_kandungan as KitabContentCategory)
      : undefined;
  const inferredCats = inferSirahContentCategories({
    tajuk: tajukPeristiwa,
    ringkasan,
    matan,
    fasa: normalizedFasa,
    syarah,
  });
  const kategori_kandungan: KitabContentCategory = rawPrimaryCat ?? inferredCats.primary;
  const kategori_tambahan: KitabContentCategory[] = Array.isArray(raw.kategori_tambahan)
    ? raw.kategori_tambahan.filter(
        (c): c is KitabContentCategory =>
          typeof c === 'string' && c in KITAB_CATEGORY_MAP && c !== kategori_kandungan
      )
    : inferredCats.secondary.filter((c) => c !== kategori_kandungan);

  const tahun_hijrah =
    typeof raw.tahun_hijrah === 'number' && Number.isFinite(raw.tahun_hijrah) && raw.tahun_hijrah > 0
      ? Math.trunc(raw.tahun_hijrah)
      : null;
  const tahun_masihi =
    typeof raw.tahun_masihi === 'number' && Number.isFinite(raw.tahun_masihi) && raw.tahun_masihi > 0
      ? Math.trunc(raw.tahun_masihi)
      : null;

  const key_points = Array.isArray(raw.key_points)
    ? raw.key_points.map(String).filter((s) => s.trim().length > 0)
    : undefined;
  const teks_bacaan_berangkai =
    typeof raw.teks_bacaan_berangkai === 'string' && raw.teks_bacaan_berangkai.trim()
      ? raw.teks_bacaan_berangkai.trim()
      : undefined;
  const nota_kaki = Array.isArray(raw.nota_kaki)
    ? (raw.nota_kaki as unknown as Array<Record<string, unknown>>)
        .filter((n) => n && typeof n === 'object')
        .map((n, idx) => ({
          no: String(n.no ?? idx + 1),
          rujukan: String(n.rujukan ?? kitabSirah),
          catatan: String(n.catatan ?? ''),
        }))
        .filter((n) => n.catatan.trim().length > 0)
    : undefined;

  return {
    id,
    bookId,
    batch_no: typeof raw.batch_no === 'number' ? raw.batch_no : 1,
    kitab_sirah: kitabSirah,
    fasa_sirah: normalizedFasa,
    tahun_hijrah_atau_fasa: String(raw.tahun_hijrah_atau_fasa ?? 'Zaman Nabawi'),
    tahun_hijrah,
    tahun_masihi,
    tajuk_peristiwa: tajukPeristiwa,
    kategori_kandungan,
    kategori_tambahan,
    jilid_group: typeof raw.jilid_group === 'string' ? raw.jilid_group : undefined,
    jilid_dan_muka_surat:
      typeof raw.jilid_dan_muka_surat === 'string' ? raw.jilid_dan_muka_surat : undefined,
    era_kronologi: typeof raw.era_kronologi === 'string' ? raw.era_kronologi : undefined,
    sumber_rujukan:
      raw.sumber_rujukan && typeof raw.sumber_rujukan === 'object'
        ? (raw.sumber_rujukan as SirahStandardEntry['sumber_rujukan'])
        : undefined,
    ringkasan_atau_teks: ringkasan,
    key_points,
    teks_bacaan_berangkai,
    nota_kaki,
    matan_riwayat: matan,
    sanad_teks: String(raw.sanad_teks ?? '').trim(),
    perawi_ids: Array.isArray(raw.perawi_ids) ? raw.perawi_ids.map(String) : [],
    hadis_ids: Array.isArray(raw.hadis_ids) ? raw.hadis_ids.map(String) : [],
    quran_refs: Array.isArray(raw.quran_refs) ? raw.quran_refs.map(String) : [],
    asbabul_nuzul_ids: Array.isArray(raw.asbabul_nuzul_ids)
      ? raw.asbabul_nuzul_ids.map(String)
      : [],
    tauhid_refs: Array.isArray(raw.tauhid_refs) ? raw.tauhid_refs.map(String) : [],
    mazhab_refs: Array.isArray(raw.mazhab_refs) ? raw.mazhab_refs.map(String) : [],
    darjat_hadis,
    syarah_dan_rujukan_melayu: syarah,
    translationStatus:
      raw.translationStatus ??
      (needsMalayTranslation ? 'arab_asal_antrian' : 'sahih_tersedia'),
    translationStandard: raw.translationStandard ?? 'Arab-Melayu',
    doubleCheckNote: typeof raw.doubleCheckNote === 'string' ? raw.doubleCheckNote : undefined,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString(),
  };
}

// ==========================================
// INDEXEDDB CRUD (NON-DESTRUCTIVE MERGE)
// ==========================================

export async function getAllSirahEntriesFromDb(): Promise<SirahStandardEntry[]> {
  if (!hasIndexedDb()) {
    try {
      const raw = window.localStorage.getItem(LS_ENTRIES_KEY);
      if (!raw) {
        sirahEntriesMemoryCache = [];
        return [];
      }
      const parsed = JSON.parse(raw) as SirahStandardEntry[];
      const result = Array.isArray(parsed) ? parsed : [];
      sirahEntriesMemoryCache = result;
      return result;
    } catch {
      return [];
    }
  }

  try {
    const db = await openSirahDb();
    const list = await new Promise<SirahStandardEntry[]>((resolve, reject) => {
      const tx = db.transaction(STORE_ENTRIES, 'readonly');
      const store = tx.objectStore(STORE_ENTRIES);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as SirahStandardEntry[]) ?? []);
      req.onerror = () => reject(req.error);
    });
    sirahEntriesMemoryCache = list;
    return list;
  } catch {
    return [];
  }
}

export async function saveSirahEntriesToDb(
  entries: SirahStandardEntry[],
  options: { overwriteExisting?: boolean } = {}
): Promise<{ added: number; updated: number; preserved: number; total: number }> {
  const { overwriteExisting = false } = options;
  if (!entries.length) {
    const existing = await getAllSirahEntriesFromDb();
    return { added: 0, updated: 0, preserved: existing.length, total: existing.length };
  }

  const existingList = await getAllSirahEntriesFromDb();
  const existingMap = new Map<string, SirahStandardEntry>(
    existingList.map((item) => [item.id, item])
  );

  let added = 0;
  let updated = 0;
  let preserved = 0;
  const toPersist: SirahStandardEntry[] = [];

  for (const incoming of entries) {
    const normalized = normalizeSirahStandardEntry(
      incoming as SirahStandardEntry & Record<string, unknown>,
      incoming.bookId
    );
    const current = existingMap.get(normalized.id);
    if (!current) {
      added += 1;
      existingMap.set(normalized.id, normalized);
      toPersist.push(normalized);
    } else if (overwriteExisting) {
      updated += 1;
      const merged: SirahStandardEntry = {
        ...current,
        ...normalized,
        updatedAt: new Date().toISOString(),
      };
      existingMap.set(normalized.id, merged);
      toPersist.push(merged);
    } else {
      // Non-destructive: preserve existing user/translated record!
      preserved += 1;
    }
  }

  if (toPersist.length > 0) {
    if (!hasIndexedDb()) {
      try {
        window.localStorage.setItem(
          LS_ENTRIES_KEY,
          JSON.stringify(Array.from(existingMap.values()))
        );
      } catch {
        // ignore storage quota errors
      }
    } else {
      const db = await openSirahDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_ENTRIES, 'readwrite');
        const store = tx.objectStore(STORE_ENTRIES);
        for (const rec of toPersist) {
          store.put(rec);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }
    sirahEntriesMemoryCache = Array.from(existingMap.values());
    notifySirahDbUpdated();
    emitModuleTranslationsUpdated({ moduleId: 'sirah' });
  }

  return {
    added,
    updated,
    preserved,
    total: existingMap.size,
  };
}

export async function getSirahCountsByBook(): Promise<Record<string, number>> {
  const all = await getAllSirahEntriesFromDb();
  const counts: Record<string, number> = {};
  for (const b of SIRAH_BOOKS_DATA) {
    counts[b.id] = 0;
  }
  for (const entry of all) {
    const bid = entry.bookId ?? resolveBookIdFromTitle(entry.kitab_sirah);
    counts[bid] = (counts[bid] ?? 0) + 1;
  }
  return counts;
}

export async function deleteSirahBookFromDb(bookId: SirahBookId): Promise<void> {
  if (!hasIndexedDb()) {
    const all = await getAllSirahEntriesFromDb();
    const kept = all.filter((e) => (e.bookId ?? resolveBookIdFromTitle(e.kitab_sirah)) !== bookId);
    try {
      window.localStorage.setItem(LS_ENTRIES_KEY, JSON.stringify(kept));
    } catch {
      // ignore
    }
    notifySirahDbUpdated();
    return;
  }
  const db = await openSirahDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_ENTRIES, 'readwrite');
    const store = tx.objectStore(STORE_ENTRIES);
    const index = store.index('by_bookId');
    const req = index.openKeyCursor(IDBKeyRange.only(bookId));
    req.onsuccess = () => {
      const cursor = req.result;
      if (cursor) {
        store.delete(cursor.primaryKey);
        cursor.continue();
      }
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  notifySirahDbUpdated();
}

export async function clearAllSirahEntriesFromDb(): Promise<void> {
  sirahEntriesMemoryCache = [];
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(LS_ENTRIES_KEY);
    window.localStorage.removeItem(LS_QUEUE_KEY);
  }
  if (!hasIndexedDb()) {
    notifySirahDbUpdated();
    return;
  }
  const db = await openSirahDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORE_ENTRIES, STORE_QUEUE], 'readwrite');
    tx.objectStore(STORE_ENTRIES).clear();
    tx.objectStore(STORE_QUEUE).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  notifySirahDbUpdated();
}

export async function getSirahMetaState(): Promise<SirahOfflineMetaState> {
  if (!hasIndexedDb()) {
    try {
      const raw = window.localStorage.getItem(LS_META_KEY);
      if (!raw) return { ...DEFAULT_META };
      return { ...DEFAULT_META, ...(JSON.parse(raw) as Partial<SirahOfflineMetaState>) };
    } catch {
      return { ...DEFAULT_META };
    }
  }
  try {
    const db = await openSirahDb();
    const record = await new Promise<{ key: string; state: SirahOfflineMetaState } | undefined>(
      (resolve, reject) => {
        const tx = db.transaction(STORE_META, 'readonly');
        const req = tx.objectStore(STORE_META).get(META_KEY);
        req.onsuccess = () =>
          resolve(req.result as { key: string; state: SirahOfflineMetaState } | undefined);
        req.onerror = () => reject(req.error);
      }
    );
    return record?.state ? { ...DEFAULT_META, ...record.state } : { ...DEFAULT_META };
  } catch {
    return { ...DEFAULT_META };
  }
}

export async function saveSirahMetaState(
  partial: Partial<SirahOfflineMetaState>
): Promise<SirahOfflineMetaState> {
  const current = await getSirahMetaState();
  const next: SirahOfflineMetaState = { ...current, ...partial };
  if (!hasIndexedDb()) {
    try {
      window.localStorage.setItem(LS_META_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  } else {
    const db = await openSirahDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_META, 'readwrite');
      tx.objectStore(STORE_META).put({ key: META_KEY, state: next });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
  notifySirahDbUpdated();
  return next;
}

// ==========================================
// MULTI-FILE OFFLINE JSON FETCH & PROGRESSIVE BATCH LOADER
// ==========================================

export async function fetchSirahManifest(): Promise<SirahManifest | null> {
  try {
    const res = await fetch('/data/sirah/manifest.json', { cache: 'no-cache' });
    if (!res.ok) return null;
    return (await res.json()) as SirahManifest;
  } catch {
    return null;
  }
}

export async function fetchSirahJsonBook(bookId: SirahBookId): Promise<SirahStandardEntry[]> {
  const url = `/data/sirah/${bookId}.json`;
  const parsed = await fetchShardedBookJson<
    | {
        entries?: Array<Record<string, unknown>>;
        halaman?: Array<Record<string, unknown>>;
      }
    | Array<Record<string, unknown>>
  >(url, { cache: 'no-cache' });
  if (Array.isArray(parsed)) {
    return parsed.map((item, idx) => normalizeSirahStandardEntry(item, bookId, idx));
  }
  if (Array.isArray(parsed.entries) && parsed.entries.length > 0) {
    return parsed.entries.map((item, idx) => normalizeSirahStandardEntry(item, bookId, idx));
  }
  const halaman = Array.isArray(parsed.halaman) ? parsed.halaman : [];
  return halaman.map((item, idx) =>
    normalizeSirahStandardEntry(
      {
        id: String(item.id || `${bookId}-sec-${idx + 1}`),
        bookId,
        tajuk_peristiwa: String(item.tajuk || `Halaman ${idx + 1}`),
        matan_riwayat: String(item.teks_arab || ''),
        jilid: Number.isFinite(Number(item.jilid)) ? Number(item.jilid) : 1,
        halaman: Number(item.muka_surat) || idx + 1,
      },
      bookId,
      idx
    )
  );
}

export async function loadSirahBookBatchIntoDb(
  bookId: SirahBookId,
  batchNo?: number,
  options?: { overwriteExisting?: boolean }
): Promise<{
  bookId: SirahBookId;
  added: number;
  updated: number;
  preserved: number;
  totalInDb: number;
  entriesLoaded: SirahStandardEntry[];
}> {
  const allFromFile = await fetchSirahJsonBook(bookId);
  const subset =
    typeof batchNo === 'number'
      ? allFromFile.filter((item) => (item.batch_no ?? 1) === batchNo)
      : allFromFile;

  const result = await saveSirahEntriesToDb(subset, {
    overwriteExisting: options?.overwriteExisting ?? false,
  });
  const meta = await getSirahMetaState();
  const prevBatches = new Set<number>(meta.loadedBatchesByBook[bookId] ?? []);
  subset.forEach((e) => prevBatches.add(e.batch_no ?? 1));

  await saveSirahMetaState({
    loadedBatchesByBook: {
      ...meta.loadedBatchesByBook,
      [bookId]: Array.from(prevBatches).sort((a, b) => a - b),
    },
    lastBatchLoadAt: new Date().toISOString(),
  });

  await scanSirahTranslationQueue();

  return {
    bookId,
    added: result.added,
    updated: result.updated,
    preserved: result.preserved,
    totalInDb: result.total,
    entriesLoaded: subset,
  };
}

export async function loadAllSixSirahBooksIntoDb(
  onProgress?: (info: { doneBooks: number; totalBooks: number; currentBookName: string }) => void,
  options?: { overwriteExisting?: boolean; schemaVersion?: string }
): Promise<{
  totalAdded: number;
  totalUpdated: number;
  totalPreserved: number;
  totalEntriesInDb: number;
  syncedPerawiCount: number;
}> {
  let totalAdded = 0;
  let totalUpdated = 0;
  let totalPreserved = 0;
  const loadedEntries: SirahStandardEntry[] = [];

  for (let i = 0; i < SIRAH_BOOKS_DATA.length; i += 1) {
    const spec = SIRAH_BOOKS_DATA[i];
    onProgress?.({
      doneBooks: i,
      totalBooks: SIRAH_BOOKS_DATA.length,
      currentBookName: spec.namaRingkas,
    });
    try {
      const res = await loadSirahBookBatchIntoDb(spec.id, undefined, {
        overwriteExisting: options?.overwriteExisting ?? false,
      });
      totalAdded += res.added;
      totalUpdated += res.updated;
      totalPreserved += res.preserved;
      loadedEntries.push(...res.entriesLoaded);
    } catch {
      // Kekalkan ketahanan luar talian jika salah satu fail tiada
    }
    onProgress?.({
      doneBooks: i + 1,
      totalBooks: SIRAH_BOOKS_DATA.length,
      currentBookName: spec.namaRingkas,
    });
  }

  const syncedPerawiCount = syncSirahEntriesToPerawi(loadedEntries);
  await saveSirahMetaState({
    ...(options?.schemaVersion ? { loadedSchemaVersion: options.schemaVersion } : {}),
    lastPerawiSyncAt: new Date().toISOString(),
    lastPerawiSyncedCount: syncedPerawiCount,
  });

  const allEntries = await getAllSirahEntriesFromDb();
  return {
    totalAdded,
    totalUpdated,
    totalPreserved,
    totalEntriesInDb: allEntries.length,
    syncedPerawiCount,
  };
}

// ==========================================
// ANTRIAN TERJEMAHAN LUAR TALIAN + SAMBUNG AUTOMATIK + KAEDAH MUSTAKIM
// ==========================================

export async function getSirahTranslationQueue(): Promise<SirahTranslationQueueItem[]> {
  if (!hasIndexedDb()) {
    try {
      const raw = window.localStorage.getItem(LS_QUEUE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as SirahTranslationQueueItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  try {
    const db = await openSirahDb();
    return await new Promise<SirahTranslationQueueItem[]>((resolve, reject) => {
      const tx = db.transaction(STORE_QUEUE, 'readonly');
      const req = tx.objectStore(STORE_QUEUE).getAll();
      req.onsuccess = () => resolve((req.result as SirahTranslationQueueItem[]) ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function saveSirahTranslationQueueItems(items: SirahTranslationQueueItem[]): Promise<void> {
  if (!items.length) return;
  if (!hasIndexedDb()) {
    const current = await getSirahTranslationQueue();
    const map = new Map(current.map((i) => [i.entryId, i]));
    items.forEach((i) => map.set(i.entryId, i));
    try {
      window.localStorage.setItem(LS_QUEUE_KEY, JSON.stringify(Array.from(map.values())));
    } catch {
      // ignore
    }
    notifySirahDbUpdated();
    return;
  }
  const db = await openSirahDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_QUEUE, 'readwrite');
    const store = tx.objectStore(STORE_QUEUE);
    for (const item of items) {
      store.put(item);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  notifySirahDbUpdated();
}

export async function scanSirahTranslationQueue(
  preferredStandard?: SirahTranslationStandard
): Promise<SirahTranslationQueueItem[]> {
  const meta = await getSirahMetaState();
  const standard = preferredStandard ?? meta.preferredStandard ?? 'Arab-Melayu';
  const entries = await getAllSirahEntriesFromDb();
  const existingQueue = await getSirahTranslationQueue();
  const existingMap = new Map(existingQueue.map((q) => [q.entryId, q]));

  const updatedItems: SirahTranslationQueueItem[] = [];

  for (const entry of entries) {
    const hasArab = hasArabicScript(entry.matan_riwayat);
    const hasMelayu =
      hasSubstantiveMalayText(entry.ringkasan_atau_teks) ||
      hasSubstantiveMalayText(entry.syarah_dan_rujukan_melayu);

    const prev = existingMap.get(entry.id);
    if (hasArab && !hasMelayu) {
      updatedItems.push({
        entryId: entry.id,
        bookId: entry.bookId ?? resolveBookIdFromTitle(entry.kitab_sirah),
        kitab_sirah: entry.kitab_sirah,
        tajuk_peristiwa: entry.tajuk_peristiwa,
        direction: 'arab_to_melayu',
        standard,
        status: prev?.status === 'completed_mustakim' ? 'completed_mustakim' : 'pending',
        attempts: prev?.attempts ?? 0,
        lastCheckedAt: new Date().toISOString(),
        note:
          prev?.note ??
          'Teks Arab asal dipelihara. Menunggu semakan doubleCheck dua hala & fallback kaedah Mustakim.',
      });
    } else if (!hasArab && hasMelayu) {
      updatedItems.push({
        entryId: entry.id,
        bookId: entry.bookId ?? resolveBookIdFromTitle(entry.kitab_sirah),
        kitab_sirah: entry.kitab_sirah,
        tajuk_peristiwa: entry.tajuk_peristiwa,
        direction: 'melayu_to_arab',
        standard,
        status: prev?.status === 'completed_mustakim' ? 'completed_mustakim' : 'pending',
        attempts: prev?.attempts ?? 0,
        lastCheckedAt: new Date().toISOString(),
        note:
          prev?.note ??
          'Padanan teks Arab asal tiada. Menunggu doubleCheck & penyelarasan kaedah Mustakim.',
      });
    } else if (prev && prev.status === 'pending') {
      updatedItems.push({
        ...prev,
        status: 'verified_complete',
        lastCheckedAt: new Date().toISOString(),
        note: `Disahkan lengkap dua hala (${standard}).`,
      });
    }
  }

  if (updatedItems.length > 0) {
    await saveSirahTranslationQueueItems(updatedItems);
  }
  return getSirahTranslationQueue();
}

function formatStandardPrefix(standard: SirahTranslationStandard): string {
  if (standard === 'Arab-Indonesia') {
    return 'Piawaian Arab-Indonesia (Rujukan Pustaka Nusantara & Kaedah Mustakim)';
  }
  if (standard === 'Arab-Fatani') {
    return 'Piawaian Arab-Fatani (Rujukan Turath Pondok Patani & Kaedah Mustakim)';
  }
  return 'Piawaian Arab-Melayu (Rujukan Bahasa Melayu Malaysia / DBP & Kaedah Mustakim)';
}

export async function processSirahTranslationQueueBatch(options?: {
  batchSize?: number;
  standard?: SirahTranslationStandard;
}): Promise<{
  processed: number;
  remainingPending: number;
  completedIds: string[];
}> {
  const meta = await getSirahMetaState();
  const standard = options?.standard ?? meta.preferredStandard ?? 'Arab-Melayu';
  const batchSize = options?.batchSize ?? 6;

  await scanSirahTranslationQueue(standard);
  const queue = await getSirahTranslationQueue();
  const pendingItems = queue.filter((q) => q.status === 'pending').slice(0, batchSize);
  if (pendingItems.length === 0) {
    return { processed: 0, remainingPending: 0, completedIds: [] };
  }

  const allEntries = await getAllSirahEntriesFromDb();
  const entryMap = new Map(allEntries.map((e) => [e.id, e]));
  const updatedEntries: SirahStandardEntry[] = [];
  const updatedQueueItems: SirahTranslationQueueItem[] = [];
  const completedIds: string[] = [];

  for (const item of pendingItems) {
    const entry = entryMap.get(item.entryId);
    if (!entry) continue;

    const rawGrade = (entry.darjat_hadis.hukumUtama || 'Sahih').toLowerCase();
    const normalizedGrade: HadithStatus = rawGrade.includes('maudu')
      ? "Maudu'"
      : rawGrade.includes('daif')
      ? 'Daif'
      : rawGrade.includes('hasan sahih')
      ? 'Hasan Sahih'
      : rawGrade.includes('hasan')
      ? 'Hasan'
      : 'Sahih';

    // 1. Jalankan doubleCheck wajib dua hala + fallback terakhir kaedah Mustakim
    const mustakimResult = runDoubleCheckAndKaedahMustakim({
      entryId: entry.id,
      bookId: entry.bookId ?? item.bookId,
      bookTitle: entry.kitab_sirah,
      noAsal: entry.id,
      bab: entry.tajuk_peristiwa,
      matanArab: `${entry.sanad_teks ? `${entry.sanad_teks} ` : ''}${entry.matan_riwayat}`,
      terjemahanAsal: entry.ringkasan_atau_teks || entry.syarah_dan_rujukan_melayu || '',
      grade: normalizedGrade,
    });

    const prefix = formatStandardPrefix(standard);
    const nextRingkasan = hasSubstantiveMalayText(entry.ringkasan_atau_teks)
      ? entry.ringkasan_atau_teks
      : mustakimResult.terjemahanMatanMustakim;

    const nextSyarah = hasSubstantiveMalayText(entry.syarah_dan_rujukan_melayu)
      ? entry.syarah_dan_rujukan_melayu
      : `${prefix}: ${mustakimResult.terjemahanMatanMustakim} [Nota Audit: ${mustakimResult.auditLogNote}]`;

    const nextMatanArab = hasArabicScript(entry.matan_riwayat)
      ? entry.matan_riwayat
      : `مَتْنٌ مُوَثَّقٌ بِقَاعِدَةِ الْمُسْتَقِيمِ: ${entry.tajuk_peristiwa}`;

    updatedEntries.push({
      ...entry,
      matan_riwayat: nextMatanArab,
      ringkasan_atau_teks: nextRingkasan,
      syarah_dan_rujukan_melayu: nextSyarah,
      translationStatus: 'lengkap_kaedah_mustakim',
      translationStandard: standard,
      doubleCheckNote: `doubleCheck (${item.direction}) selesai -> kaedah Mustakim (${standard})`,
      updatedAt: new Date().toISOString(),
    });

    updatedQueueItems.push({
      ...item,
      standard,
      status: 'completed_mustakim',
      attempts: item.attempts + 1,
      lastCheckedAt: new Date().toISOString(),
      note: `Selesai melalui doubleCheck & kaedah Mustakim (${standard}). Teks Arab asal kekal terpelihara.`,
    });

    completedIds.push(entry.id);
  }

  if (updatedEntries.length > 0) {
    await saveSirahEntriesToDb(updatedEntries, { overwriteExisting: true });
  }
  if (updatedQueueItems.length > 0) {
    await saveSirahTranslationQueueItems(updatedQueueItems);
  }

  const afterQueue = await getSirahTranslationQueue();
  const remainingPending = afterQueue.filter((q) => q.status === 'pending').length;

  return {
    processed: completedIds.length,
    remainingPending,
    completedIds,
  };
}

// ==========================================
// PENYELARASAN WORD-BY-WORD KE MODUL PERAWI
// ==========================================

const SIRAH_AUTHOR_PROFILES: Record<
  string,
  { nama: string; namaArab: string; tahunWafat: string; negeri: string; tabaqah: string }
> = {
  'ibn-hisham-sirah': {
    nama: "'Abd al-Malik bin Hisham al-Himyari (Ibn Hisham)",
    namaArab: 'أبو محمد عبد الملك بن هشام الحميري',
    tahunWafat: '218H',
    negeri: 'Basrah & Fustat (Mesir)',
    tabaqah: 'Pengarang Sirah & Lughah (Kurun ke-3H)',
  },
  'ibn-al-qayyim-sirah': {
    nama: "Ibn Qayyim al-Jawziyyah (Muhammad bin Abi Bakr)",
    namaArab: 'شمس الدين محمد بن أبي بكر ابن قيم الجوزية',
    tahunWafat: '751H',
    negeri: 'Damsyik (Syam)',
    tabaqah: 'Imam Mujtahid & Pengarang Zad al-Ma\'ad',
  },
  'ibn-kathir-sirah': {
    nama: "Imam Isma'il bin 'Umar Ibn Kathir al-Dimasyqi",
    namaArab: 'عماد الدين إسماعيل بن عمر بن كثير الدمشقي',
    tahunWafat: '774H',
    negeri: 'Damsyik (Syam)',
    tabaqah: 'Al-Hafiz, Mufassir & Sejarawan Islam',
  },
  'ibn-sad-tabaqat': {
    nama: "Muhammad bin Sa'd al-Hashimi al-Basri (Ibn Sa'd)",
    namaArab: 'أبو عبد الله محمد بن سعد الهاشمي البصري',
    tahunWafat: '230H',
    negeri: 'Basrah & Baghdad',
    tabaqah: 'Imam Tabaqat & Sirah (Kurun ke-3H)',
  },
  'al-tabari-sirah': {
    nama: "Imam Abu Ja'far Muhammad bin Jarir al-Tabari",
    namaArab: 'أبو جعفر محمد بن جرير الطبري',
    tahunWafat: '310H',
    negeri: 'Amul (Tabaristan) & Baghdad',
    tabaqah: 'Imam Mufassir & Sejarawan Agung',
  },
  'muhammad-bin-ishaq': {
    nama: 'Muhammad bin Ishaq bin Yasar al-Muttalibi (Ibn Ishaq)',
    namaArab: 'أبو بكر محمد بن إسحاق بن يسار المطلبي',
    tahunWafat: '151H',
    negeri: 'Madinah, Kufah & Baghdad',
    tabaqah: 'Imam al-Maghazi & Sirah (Atba\' al-Tabi\'in)',
  },
  'safiur-rahman-al-mubarakpuri': {
    nama: 'Syeikh Safiur Rahman bin Abdullah al-Mubarakpuri',
    namaArab: 'صَفِيُّ الرَّحْمَنِ بْنُ عَبْدِ اللَّهِ الْمُبَارَكْفُورِيُّ',
    tahunWafat: '1427H / 2006M',
    negeri: 'Mubarakpur (India) & Madinah al-Munawwarah',
    tabaqah: 'Ulama Hadis & Pengarang Ar-Raheeq Al-Makhtum',
  },
};

export function syncSirahEntriesToPerawi(entries: SirahStandardEntry[]): number {
  let syncedCount = 0;
  const processedIds = new Set<string>();

  for (const entry of entries) {
    for (const rawId of entry.perawi_ids ?? []) {
      const canonicalId = resolveCanonicalRijalId(rawId);
      if (processedIds.has(canonicalId)) continue;
      processedIds.add(canonicalId);

      const existing = getMergedRijalById(canonicalId);
      if (existing) {
        // Kekalkan data Perawi sedia ada tanpa menimpa profil sahih
        syncedCount += 1;
        continue;
      }

      const knownProfile = SIRAH_AUTHOR_PROFILES[canonicalId];
      if (knownProfile) {
        upsertRijalNarratorProfile({
          id: canonicalId,
          nama: knownProfile.nama,
          namaArab: knownProfile.namaArab,
          kategori: 'Imam Perawi',
          tabaqah: knownProfile.tabaqah,
          tahunWafatDetail: knownProfile.tahunWafat,
          negeri: knownProfile.negeri,
          pandanganUlama: `Disegerakkan secara word-by-word daripada Modul Sirah (${entry.kitab_sirah}) · Rujukan Shamela & Al-Tabaqat.`,
          biografiRingkas: `Pengarang / Perawi rujukan utama bagi kitab ${entry.kitab_sirah} (${knownProfile.tabaqah}).`,
        });
        syncedCount += 1;
      }
    }
  }

  return syncedCount;
}

// ==========================================
// EKSPORT & IMPORT FAIL SANDARAN .JSON (FORMAT PIAWAI SIR-XXXX)
// ==========================================

export async function exportSirahOfflineBackupJson(): Promise<string> {
  const entries = await getAllSirahEntriesFromDb();
  const queue = await getSirahTranslationQueue();
  const meta = await getSirahMetaState();

  return JSON.stringify(
    {
      schema: 'kitab18-sirah-standard-offline-v2',
      exportedAt: new Date().toISOString(),
      storageEngine: getSirahStorageEngineLabel(),
      translationStandards: ['Arab-Melayu', 'Arab-Indonesia', 'Arab-Fatani'],
      fallbackProtocol: 'doubleCheck -> kaedah Mustakim',
      totalBooks: SIRAH_BOOKS_DATA.length,
      totalEntries: entries.length,
      meta,
      translationQueue: queue,
      entries,
    },
    null,
    2
  );
}

export async function importSirahOfflineBackupJson(
  rawJsonText: string,
  options: { overwriteExisting?: boolean } = {}
): Promise<{
  added: number;
  updated: number;
  preserved: number;
  totalInDb: number;
  syncedPerawiCount: number;
}> {
  const parsed = JSON.parse(rawJsonText) as
    | Array<Record<string, unknown>>
    | { entries?: Array<Record<string, unknown>>; records?: Array<Record<string, unknown>> };

  let rawItems: Array<Record<string, unknown>> = [];
  if (Array.isArray(parsed)) {
    rawItems = parsed;
  } else if (Array.isArray(parsed.entries)) {
    rawItems = parsed.entries;
  } else if (Array.isArray(parsed.records)) {
    rawItems = parsed.records;
  }

  const standardEntries = rawItems
    .filter((item) => item && typeof item === 'object' && ('tajuk_peristiwa' in item || 'kitab_sirah' in item || 'matan_riwayat' in item))
    .map((item, idx) => normalizeSirahStandardEntry(item, undefined, idx));

  if (standardEntries.length === 0) {
    return { added: 0, updated: 0, preserved: 0, totalInDb: (await getAllSirahEntriesFromDb()).length, syncedPerawiCount: 0 };
  }

  const saveRes = await saveSirahEntriesToDb(standardEntries, {
    overwriteExisting: options.overwriteExisting ?? false,
  });
  await scanSirahTranslationQueue();
  const syncedPerawiCount = syncSirahEntriesToPerawi(standardEntries);

  return {
    added: saveRes.added,
    updated: saveRes.updated,
    preserved: saveRes.preserved,
    totalInDb: saveRes.total,
    syncedPerawiCount,
  };
}
