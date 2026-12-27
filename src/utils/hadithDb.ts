import { KITAB_DATA } from '../data/kitabData';
import type {
  Hadith,
  HadithManifest,
  HadithStatus,
  KitabManifestEntry,
  TopikId,
} from '../types/hadith';
import { sanitizeKitabHadithsWithDoubleCheck } from './hadithIntegrityAudit';
import { fetchShardedBookJson, fetchShardedBookJsonWithStats } from './shardedJsonLoader';

const DB_NAME = 'kitab17_offline_db';
const DB_VERSION = 2;
const STORE_HADITHS = 'hadiths';
const STORE_MODULE_PACKS = 'module_json_packs';
const FALLBACK_LS_KEY = 'kitab17_indexeddb_fallback_v1';
const FALLBACK_PACKS_META_KEY = 'kitab17_module_packs_meta_v2';

export interface OfflineModulePackMeta {
  bookId: string;
  moduleId: string;
  fileName: string;
  kitabName: string;
  recordCount: number;
  byteSize: number;
  cachedAt: string;
}

export interface OfflineModulePackRecord<T = unknown> extends OfflineModulePackMeta {
  payload: T;
}

export interface MasterModuleManifestBook {
  bookId: string;
  moduleId: string;
  fileName: string;
  title: string;
  titleArab: string;
  author: string;
  arrayKey: string;
  recordCount: number;
  translatedCount?: number;
  partCount?: number;
  byteSize: number;
  rawByteSize?: number;
  exists: boolean;
  isRedirect?: boolean;
}

export interface MasterModuleManifestEntry {
  no: number;
  moduleId: string;
  label: string;
  folder: string;
  bookCount: number;
  physicalFileCount?: number;
  totalRecordsInJson: number;
  totalTranslatedInJson?: number;
  totalBytes: number;
  totalRawBytes?: number;
  books: MasterModuleManifestBook[];
}

export interface MasterModuleManifest {
  schemaVersion: string;
  updatedAt: string;
  generatedAt?: string;
  storageArchitecture: string;
  totalModules: number;
  totalBooks: number;
  totalFilesOnDisk?: number;
  totalRecordsInJson: number;
  totalTranslatedInJson?: number;
  totalBytes: number;
  totalRawBytes?: number;
  totalMB?: number;
  totalRawMB?: number;
  modules: MasterModuleManifestEntry[];
}

const VALID_TOPICS: TopikId[] = [
  'Iman',
  'Solat',
  'Ilmu',
  'Akhlak',
  'Muamalat',
  'Doa & Zikir',
  'Puasa & Zakat',
  'Adab & Keluarga',
];

const FALLBACK_ESTIMATES: Record<
  string,
  { fileName: string; totalEntriesEstimate: number; loadedHadithCount: number; editionNote: string }
> = {
  bukhari: {
    fileName: 'data/hadith/bukhari.json',
    totalEntriesEstimate: 7563,
    loadedHadithCount: 7271,
    editionNote: 'Penuh 97 Kitab (7,271 entri berstruktur dimuat daripada edisi Fathul Bari / Al-Sultaniyyah).',
  },
  muslim: {
    fileName: 'data/hadith/muslim.json',
    totalEntriesEstimate: 8200,
    loadedHadithCount: 7329,
    editionNote: 'Penuh 57 Kitab (7,329 entri berstruktur dimuat daripada edisi Abdul Baqi / Syarah An-Nawawi).',
  },
  'abu-daud': {
    fileName: 'data/hadith/abu-daud.json',
    totalEntriesEstimate: 5274,
    loadedHadithCount: 5268,
    editionNote: 'Penuh 43 Kitab (5,268 entri berstruktur dimuat daripada edisi Muhyiddin Abdul Hamid berserta darjat).',
  },
  tirmidzi: {
    fileName: 'data/hadith/tirmidzi.json',
    totalEntriesEstimate: 3956,
    loadedHadithCount: 3972,
    editionNote: 'Penuh 49 Kitab (3,972 entri berstruktur dimuat daripada edisi Ahmad Syakir / Tuhfatul Ahwadzi berserta darjat).',
  },
  nasai: {
    fileName: 'data/hadith/nasai.json',
    totalEntriesEstimate: 5758,
    loadedHadithCount: 5756,
    editionNote: 'Penuh 51 Kitab (5,756 entri berstruktur dimuat daripada As-Sunan As-Sughra / Al-Mujtaba berserta darjat).',
  },
  'ibnu-majah': {
    fileName: 'data/hadith/ibnu-majah.json',
    totalEntriesEstimate: 4341,
    loadedHadithCount: 4343,
    editionNote: 'Penuh 38 Kitab (4,343 entri berstruktur dimuat daripada edisi Muhammad Fuad Abdul Baqi berserta darjat).',
  },
  ahmad: {
    fileName: 'data/hadith/ahmad.json',
    totalEntriesEstimate: 26854,
    loadedHadithCount: 26854,
    editionNote: 'Penuh 45 Jilid & 1,040 Bab (26,854 riwayat daripada Turath.io #25794 — Tahqiq Syaikh Syu’aib al-Arnauth).',
  },
  malik: {
    fileName: 'data/hadith/malik.json',
    totalEntriesEstimate: 1861,
    loadedHadithCount: 1858,
    editionNote: 'Penuh 61 Kitab (1,858 entri berstruktur riwayat marfu’ dan athar dimuat daripada Al-Muwatta’).',
  },
  darimi: {
    fileName: 'data/hadith/darimi.json',
    totalEntriesEstimate: 3503,
    loadedHadithCount: 3363,
    editionNote: 'Penuh 24 Bahagian (Mukadimah & 23 Kitab · 3,363 entri berstruktur dimuat daripada tahqiq Husain Salim Asad).',
  },
  'ibnu-hibban': {
    fileName: 'data/hadith/ibnu-hibban.json',
    totalEntriesEstimate: 7491,
    loadedHadithCount: 7479,
    editionNote: 'Penuh 59 Bahagian (7,479 entri berstruktur dimuat daripada susunan Al-Ihsan beserta takhrij).',
  },
  'al-hakim': {
    fileName: 'data/hadith/mustadrak-hakim.json',
    totalEntriesEstimate: 8803,
    loadedHadithCount: 8775,
    editionNote: 'Penuh 52 Kitab (8,775 entri berstruktur dimuat daripada edisi Al-Mustadrak beserta Talkhis Adz-Dzahabi).',
  },
  'ibnu-khuzaimah': {
    fileName: 'data/hadith/ibnu-khuzaimah.json',
    totalEntriesEstimate: 3079,
    loadedHadithCount: 3051,
    editionNote: 'Penuh 7 Kitab Terpelihara (3,051 entri berstruktur dimuat daripada tahqiq Dr. Muhammad Mustafa Al-A’zami).',
  },
  daraquthni: {
    fileName: 'data/hadith/daraquthni.json',
    totalEntriesEstimate: 4836,
    loadedHadithCount: 4827,
    editionNote: 'Penuh 30 Kitab (4,827 entri berstruktur dimuat daripada Sunan Ad-Daraquthni).',
  },
  baihaqi: {
    fileName: 'data/hadith/baihaqi-kubra.json',
    totalEntriesEstimate: 21968,
    loadedHadithCount: 21968,
    editionNote: 'Penuh 10 Jilid & 4,234 Bab (21,968 riwayat daripada Turath.io #7861 — Dar al-Kutub al-‘Ilmiyyah).',
  },
  'ibnu-abi-syaibah': {
    fileName: 'data/hadith/ibnu-abi-syaibah.json',
    totalEntriesEstimate: 37963,
    loadedHadithCount: 37963,
    editionNote: 'Penuh 7 Jilid & 5,446 Bab (37,963 riwayat daripada Turath.io #9944 — Tahqiq Kamal Yusuf al-Hut).',
  },
  syafii: {
    fileName: 'data/hadith/syafii.json',
    totalEntriesEstimate: 1675,
    loadedHadithCount: 1792,
    editionNote: 'Penuh 18 Kitab (1,792 entri berstruktur dimuat beserta teks Arab dan terjemahan penuh Bahasa Melayu).',
  },
  thabrani: {
    fileName: 'data/hadith/thabrani-kabir.json',
    totalEntriesEstimate: 21878,
    loadedHadithCount: 21878,
    editionNote: 'Penuh 21 Jilid & 4,562 Bab (21,878 riwayat daripada Turath.io #1733 — Tahqiq Hamdi al-Salafi).',
  },
  zaid: {
    fileName: 'data/hadith/zaid.json',
    totalEntriesEstimate: 779,
    loadedHadithCount: 779,
    editionNote: 'Penuh Jilid 1 & 249 Bab/Kitab (779 entri Majmu’ Al-Fiqh & Majmu’ Al-Hadith berserta sanad Ahlul Bait).',
  },
  'al-shamail-al-muhammadiyyah': {
    fileName: 'data/hadith/al-shamail-al-muhammadiyyah.json',
    totalEntriesEstimate: 398,
    loadedHadithCount: 398,
    editionNote:
      "Penuh 55 Bab & 398 Entri (Edisi Dar Ihya' al-Turath al-'Arabi, Beirut).",
  },
  'arbain-nawawi': {
    fileName: 'data/hadith/arbain-nawawi.json',
    totalEntriesEstimate: 42,
    loadedHadithCount: 42,
    editionNote:
      "Penuh 42 Hadis Terpilih + Muqaddimah Imam al-Nawawi (Turath #12836) dengan terjemahan rasmi Bahasa Melayu.",
  },
  'adab-mufrad': {
    fileName: 'data/hadith/adab-mufrad.json',
    totalEntriesEstimate: 1342,
    loadedHadithCount: 1342,
    editionNote:
      'Penuh 644 Bab & 1,342 Riwayat Akhlak dan Adab Islam (Turath #12991) berserta darjat Syeikh al-Albani.',
  },
};

export function getFallbackManifest(): HadithManifest {
  const books: KitabManifestEntry[] = KITAB_DATA.map((k) => {
    const est = FALLBACK_ESTIMATES[k.id] ?? {
      fileName: `data/hadith/${k.id}.json`,
      totalEntriesEstimate: 3000,
      loadedHadithCount: 3,
      editionNote: k.anggaranHadis,
    };
    return {
      bookId: k.id,
      fileName: est.fileName,
      kitabName: k.nama,
      imamName: k.imam,
      deathYear: k.tahunWafat,
      totalEntriesEstimate: est.totalEntriesEstimate,
      loadedHadithCount: est.loadedHadithCount,
      editionNote: est.editionNote,
    };
  });
  return {
    schemaVersion: '1.0.0',
    updatedAt: '2026-12-10',
    totalBooks: books.length,
    totalEstimateAllBooks: books.reduce((s, b) => s + b.totalEntriesEstimate, 0),
    books,
  };
}

export async function fetchManifest(): Promise<HadithManifest> {
  try {
    const res = await fetch('/data/manifest.json');
    if (!res.ok) throw new Error('Manifest unavailable');
    const json = (await res.json()) as HadithManifest;
    if (Array.isArray(json.books) && json.books.length > 0) {
      return json;
    }
    return getFallbackManifest();
  } catch {
    return getFallbackManifest();
  }
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB tidak disokong oleh pelayar ini.'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_HADITHS)) {
        const store = db.createObjectStore(STORE_HADITHS, { keyPath: 'id' });
        store.createIndex('by_kitab', 'kitabId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_MODULE_PACKS)) {
        const packStore = db.createObjectStore(STORE_MODULE_PACKS, { keyPath: 'bookId' });
        packStore.createIndex('by_module', 'moduleId', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Gagal membuka IndexedDB.'));
  });
}

function countJsonPayloadRecords(json: unknown): number {
  if (Array.isArray(json)) return Math.max(1, json.length);
  if (!json || typeof json !== 'object') return 1;
  const obj = json as Record<string, unknown>;
  if (typeof obj.total_pages === 'number' && obj.total_pages > 0) {
    return obj.total_pages;
  }
  for (const key of ['hadiths', 'halaman', 'entries', 'data', 'surahs', 'books', 'senarai_tajuk']) {
    if (Array.isArray(obj[key]) && (obj[key] as unknown[]).length > 0) {
      return (obj[key] as unknown[]).length;
    }
  }
  return 1;
}

function writePackMetaToLocalIndex(meta: OfflineModulePackMeta): void {
  if (meta.bookId.startsWith('__')) return;
  try {
    const existing = JSON.parse(
      window.localStorage.getItem(FALLBACK_PACKS_META_KEY) || '{}'
    ) as Record<string, OfflineModulePackMeta>;
    existing[meta.bookId] = meta;
    window.localStorage.setItem(FALLBACK_PACKS_META_KEY, JSON.stringify(existing));
  } catch {
    // Abaikan ralat kuota LocalStorage
  }
}

export async function saveOfflineModulePack<T = unknown>(
  record: OfflineModulePackRecord<T>
): Promise<OfflineModulePackMeta> {
  const meta: OfflineModulePackMeta = {
    bookId: record.bookId,
    moduleId: record.moduleId,
    fileName: record.fileName,
    kitabName: record.kitabName,
    recordCount: Math.max(1, record.recordCount),
    byteSize: record.byteSize,
    cachedAt: record.cachedAt,
  };
  writePackMetaToLocalIndex(meta);
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MODULE_PACKS, 'readwrite');
      tx.objectStore(STORE_MODULE_PACKS).put({ ...record, recordCount: meta.recordCount });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Gagal menyimpan fail JSON ke IndexedDB.'));
    });
  } catch {
    // Indeks metadata telah disimpan dalam LocalStorage
  }
  return meta;
}

export async function getOfflineModulePack<T = unknown>(
  bookId: string
): Promise<OfflineModulePackRecord<T> | null> {
  try {
    const db = await openDb();
    return await new Promise<OfflineModulePackRecord<T> | null>((resolve, reject) => {
      const tx = db.transaction(STORE_MODULE_PACKS, 'readonly');
      const req = tx.objectStore(STORE_MODULE_PACKS).get(bookId);
      req.onsuccess = () =>
        resolve((req.result as OfflineModulePackRecord<T> | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function listOfflineModulePackMetas(): Promise<OfflineModulePackMeta[]> {
  const byId = new Map<string, OfflineModulePackMeta>();
  try {
    const existing = JSON.parse(
      window.localStorage.getItem(FALLBACK_PACKS_META_KEY) || '{}'
    ) as Record<string, OfflineModulePackMeta>;
    for (const m of Object.values(existing)) {
      if (m && m.bookId && !m.bookId.startsWith('__')) {
        byId.set(m.bookId, m);
      }
    }
  } catch {
    // ignore
  }

  if (byId.size > 0) {
    return Array.from(byId.values());
  }

  try {
    const db = await openDb();
    return await new Promise<OfflineModulePackMeta[]>((resolve, reject) => {
      const metas: OfflineModulePackMeta[] = [];
      const tx = db.transaction(STORE_MODULE_PACKS, 'readonly');
      const req = tx.objectStore(STORE_MODULE_PACKS).openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (cursor) {
          const val = cursor.value as OfflineModulePackRecord;
          if (val && val.bookId && !val.bookId.startsWith('__')) {
            const meta: OfflineModulePackMeta = {
              bookId: val.bookId,
              moduleId: val.moduleId,
              fileName: val.fileName,
              kitabName: val.kitabName,
              recordCount: Math.max(1, val.recordCount || 1),
              byteSize: val.byteSize,
              cachedAt: val.cachedAt,
            };
            metas.push(meta);
            writePackMetaToLocalIndex(meta);
          }
          cursor.continue();
        } else {
          resolve(metas);
        }
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return Array.from(byId.values());
  }
}

export async function deleteOfflineModulePack(bookId: string): Promise<void> {
  try {
    const existing = JSON.parse(
      window.localStorage.getItem(FALLBACK_PACKS_META_KEY) || '{}'
    ) as Record<string, OfflineModulePackMeta>;
    delete existing[bookId];
    window.localStorage.setItem(FALLBACK_PACKS_META_KEY, JSON.stringify(existing));
  } catch {
    // ignore
  }
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MODULE_PACKS, 'readwrite');
      tx.objectStore(STORE_MODULE_PACKS).delete(bookId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}

export async function clearAllOfflineModulePacks(): Promise<void> {
  try {
    window.localStorage.removeItem(FALLBACK_PACKS_META_KEY);
  } catch {
    // ignore
  }
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MODULE_PACKS, 'readwrite');
      tx.objectStore(STORE_MODULE_PACKS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}

export async function fetchAndCacheModuleJsonPack(params: {
  bookId: string;
  moduleId: string;
  fileName: string;
  kitabName: string;
}): Promise<OfflineModulePackMeta> {
  const url = params.fileName.startsWith('/') ? params.fileName : `/${params.fileName}`;
  const { data: payload, byteSize } = await fetchShardedBookJsonWithStats<unknown>(url, {
    skipRemoteTurathHydrate: true,
  });
  const recordCount = countJsonPayloadRecords(payload);
  return saveOfflineModulePack({
    bookId: params.bookId,
    moduleId: params.moduleId,
    fileName: params.fileName,
    kitabName: params.kitabName,
    recordCount,
    byteSize,
    cachedAt: new Date().toISOString(),
    payload,
  });
}

const MASTER_MANIFEST_CACHE_ID = '__master_manifest_v2__';

export async function fetchMasterManifest(): Promise<MasterModuleManifest | null> {
  try {
    const res = await fetch('/data/master-manifest.json', { cache: 'no-cache' });
    if (res.ok) {
      const rawText = await res.text();
      const manifest = JSON.parse(rawText) as MasterModuleManifest;
      if (manifest && Array.isArray(manifest.modules)) {
        void saveOfflineModulePack({
          bookId: MASTER_MANIFEST_CACHE_ID,
          moduleId: 'system',
          fileName: 'data/master-manifest.json',
          kitabName: 'Master Manifest 10 Modul',
          recordCount: manifest.totalBooks,
          byteSize: new Blob([rawText]).size,
          cachedAt: new Date().toISOString(),
          payload: manifest,
        });
        return manifest;
      }
    }
  } catch {
    // Fallback offline ke IndexedDB
  }
  const cached = await getOfflineModulePack<MasterModuleManifest>(MASTER_MANIFEST_CACHE_ID);
  return cached?.payload ?? null;
}

export async function loadAllStoredHadiths(): Promise<{
  hadiths: Hadith[];
  storageEngine: 'IndexedDB' | 'LocalStorage';
}> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_HADITHS, 'readonly');
      const store = tx.objectStore(STORE_HADITHS);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? (req.result as Hadith[]) : [];
        const filtered = list.filter((h) => h.kitabId !== 'al-manar-al-munif-ibn-qayyim');
        resolve({ hadiths: filtered, storageEngine: 'IndexedDB' });
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = window.localStorage.getItem(FALLBACK_LS_KEY);
      if (!raw) return { hadiths: [], storageEngine: 'LocalStorage' };
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? (parsed as Hadith[]) : [];
      return {
        hadiths: list.filter((h) => h.kitabId !== 'al-manar-al-munif-ibn-qayyim'),
        storageEngine: 'LocalStorage',
      };
    } catch {
      return { hadiths: [], storageEngine: 'LocalStorage' };
    }
  }
}

export async function saveHadithsToDb(records: Hadith[]): Promise<number> {
  if (records.length === 0) return 0;
  try {
    const db = await openDb();
    const CHUNK_SIZE = 2500;
    for (let i = 0; i < records.length; i += CHUNK_SIZE) {
      const chunk = records.slice(i, i + CHUNK_SIZE);
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_HADITHS, 'readwrite');
        const store = tx.objectStore(STORE_HADITHS);
        for (const rec of chunk) {
          store.put(rec);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error('Gagal menyimpan ke IndexedDB.'));
      });
    }
    return records.length;
  } catch {
    try {
      const current = await loadAllStoredHadiths();
      const map = new Map<string, Hadith>();
      for (const h of current.hadiths) map.set(h.id, h);
      for (const r of records) map.set(r.id, r);
      window.localStorage.setItem(FALLBACK_LS_KEY, JSON.stringify(Array.from(map.values())));
    } catch {
      // Abaikan ralat kuota LocalStorage bagi dataset besar (kekal dalam memori/IndexedDB)
    }
    return records.length;
  }
}

export async function deleteKitabFromDb(kitabId: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_HADITHS, 'readwrite');
      const store = tx.objectStore(STORE_HADITHS);
      const index = store.index('by_kitab');
      const cursorReq = index.openKeyCursor(IDBKeyRange.only(kitabId));
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor) {
          store.delete(cursor.primaryKey);
          cursor.continue();
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    const current = await loadAllStoredHadiths();
    const next = current.hadiths.filter((h) => h.kitabId !== kitabId);
    window.localStorage.setItem(FALLBACK_LS_KEY, JSON.stringify(next));
  }
}

export async function clearAllDbHadiths(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_HADITHS, 'readwrite');
      tx.objectStore(STORE_HADITHS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    window.localStorage.removeItem(FALLBACK_LS_KEY);
  }
}

function normalizeStatus(rawGrade: unknown): HadithStatus {
  const val = String(rawGrade ?? 'Sahih').trim().toLowerCase();
  if (val.includes('maudu') || val.includes('mawdu') || val.includes('palsu')) return "Maudu'";
  if (val.includes('daif') || val.includes("dha'if") || val.includes('lemah')) return 'Daif';
  if (val.includes('maqbul')) return 'Maqbul';
  if (val.includes('hasan sahih')) return 'Hasan Sahih';
  if (val.includes('sahih li ghairihi') || val.includes('sahih lighairihi')) return 'Sahih Li Ghairihi';
  if (val.includes('hasan')) return 'Hasan';
  return 'Sahih';
}

function normalizeTopic(rawTopic: unknown): TopikId {
  const str = String(rawTopic ?? '').trim().toLowerCase();
  const matched = VALID_TOPICS.find((t) => t.toLowerCase() === str);
  if (matched) return matched;
  if (str.includes('solat') || str.includes('taharah') || str.includes('wuduk')) return 'Solat';
  if (str.includes('ilmu')) return 'Ilmu';
  if (str.includes('akhlak') || str.includes('adab')) return 'Akhlak';
  if (str.includes('jual') || str.includes('muamalat')) return 'Muamalat';
  if (str.includes('doa') || str.includes('zikir')) return 'Doa & Zikir';
  if (str.includes('puasa') || str.includes('zakat')) return 'Puasa & Zakat';
  if (str.includes('keluarga')) return 'Adab & Keluarga';
  return 'Iman';
}

export function normalizeDatasetRecord(
  raw: Record<string, unknown>,
  defaultKitabId: string,
  sourceBatch: Hadith['sourceBatch'] = 'user-import',
  indexHint = 0
): Hadith {
  const kitabId = String(raw.kitabId || raw.bookId || defaultKitabId).trim() || defaultKitabId;
  const noHadith = String(
    raw.noHadith ?? raw.number ?? raw.hadithNumber ?? raw.noAsal ?? raw.n ?? indexHint + 1
  ).trim();
  const id = String(raw.id ?? `${kitabId}-${noHadith}-${indexHint + 1}`).trim();
  const status = normalizeStatus(raw.status ?? raw.grade);

  const sanadChainRaw = Array.isArray(raw.sanadChain) ? raw.sanadChain : [];
  const sanadChain = sanadChainRaw.map((node) => {
    if (typeof node === 'string') {
      return { nama: node, namaArab: node, peranan: 'Perawi' };
    }
    const n = (node ?? {}) as Record<string, unknown>;
    return {
      nama: String(n.nama ?? n.name ?? 'Perawi'),
      namaArab: String(n.namaArab ?? n.arabicName ?? n.nama ?? ''),
      peranan: String(n.peranan ?? n.role ?? 'Perawi'),
      hubungan: n.hubungan ? String(n.hubungan) : undefined,
      rijalId: n.rijalId ? String(n.rijalId) : undefined,
    };
  });

  const penomboranLain = Array.isArray(raw.penomboranLain)
    ? raw.penomboranLain.map((p) => {
        const item = (p ?? {}) as Record<string, unknown>;
        return {
          sumber: String(item.sumber ?? 'Kitab Induk'),
          nombor: String(item.nombor ?? noHadith),
        };
      })
    : [
        {
          sumber: kitabId === 'ahmad' ? 'Musnad Ahmad (Al-Alamiyah)' : 'Nombor Rekod',
          nombor: noHadith,
        },
      ];

  const defaultUlasan =
    kitabId === 'ahmad'
      ? 'Riwayat Musnad Ahmad — rujuk tahqiq Syaikh Syu’aib Al-Arnauth bagi penilaian darjat sanad terperinci.'
      : `Darjat direkodkan: ${status} (semakan Mustalah & sanad kitab).`;

  const parsedJilid = Number(raw.jilid ?? raw.vol);
  const parsedMukaSurat = Number(raw.mukaSurat ?? raw.page);

  return {
    id,
    kitabId,
    noHadith,
    penomboranLain,
    bab: String(raw.bab ?? raw.chapter ?? raw.tajukSub ?? 'Bab Umum & Himpunan Riwayat'),
    topik: normalizeTopic(raw.topik ?? raw.topic),
    status,
    ulasanDarjat: String(raw.ulasanDarjat ?? raw.gradeNote ?? raw.takhrijArab ?? defaultUlasan),
    perawiUtamaId: String(raw.perawiUtamaId ?? 'abu-hurairah'),
    sanadArab: String(raw.sanadArab ?? raw.sanad ?? ''),
    sanadTerjemahan: String(raw.sanadTerjemahan ?? raw.sanadTranslation ?? ''),
    sanadChain,
    matanArab: String(raw.matanArab ?? raw.arab ?? raw.arabic ?? raw.text_ar ?? ''),
    terjemahan: String(
      raw.terjemahan ??
        raw.terjemahanMelayu ??
        raw.translation ??
        raw.text_ms ??
        raw.melayu ??
        ''
    ),
    faedah: String(
      raw.faedah ??
        raw.benefit ??
        raw.komentarUlamaArab ??
        raw.syarahArab ??
        'Riwayat berstruktur yang dimuatkan dalam pangkalan data luar talian untuk rujukan silang.'
    ),
    hadisBerkaitanIds: Array.isArray(raw.hadisBerkaitanIds)
      ? raw.hadisBerkaitanIds.map(String)
      : undefined,
    isPilihan: Boolean(raw.isPilihan),
    narrationCount:
      typeof raw.narrationCount === 'number' ? raw.narrationCount : undefined,
    isMuttafaqunAlaih:
      typeof raw.isMuttafaqunAlaih === 'boolean' ? raw.isMuttafaqunAlaih : undefined,
    matanSuperiority: raw.matanSuperiority ? String(raw.matanSuperiority) : undefined,
    afdaliyyahNote: raw.afdaliyyahNote ? String(raw.afdaliyyahNote) : undefined,
    crossRefs:
      raw.crossRefs && typeof raw.crossRefs === 'object'
        ? (raw.crossRefs as Hadith['crossRefs'])
        : undefined,
    jilid: Number.isFinite(parsedJilid) && parsedJilid > 0 ? parsedJilid : undefined,
    mukaSurat:
      Number.isFinite(parsedMukaSurat) && parsedMukaSurat > 0 ? parsedMukaSurat : undefined,
    sourceBatch,
  };
}

const kitabDatasetMemoryCache = new Map<string, Hadith[]>();
const inflightKitabDatasetLoads = new Map<string, Promise<Hadith[]>>();
const MAX_CACHED_KITAB_DATASETS = 2;

function setCachedKitabDataset(bookId: string, records: Hadith[]): void {
  if (kitabDatasetMemoryCache.has(bookId)) {
    kitabDatasetMemoryCache.delete(bookId);
  } else if (kitabDatasetMemoryCache.size >= MAX_CACHED_KITAB_DATASETS) {
    const oldestKey = kitabDatasetMemoryCache.keys().next().value;
    if (oldestKey) kitabDatasetMemoryCache.delete(oldestKey);
  }
  kitabDatasetMemoryCache.set(bookId, records);
}

export function getCachedKitabDataset(bookId: string): Hadith[] | undefined {
  return kitabDatasetMemoryCache.get(bookId);
}

export function clearKitabDatasetMemoryCache(keepBookId?: string): void {
  if (!keepBookId) {
    kitabDatasetMemoryCache.clear();
    return;
  }
  for (const key of Array.from(kitabDatasetMemoryCache.keys())) {
    if (key !== keepBookId) {
      kitabDatasetMemoryCache.delete(key);
    }
  }
}

export function resolveKitabFileName(bookId: string): string {
  return FALLBACK_ESTIMATES[bookId]?.fileName ?? `data/hadith/${bookId}.json`;
}

export async function loadKitabHadithsFromDb(kitabId: string): Promise<Hadith[]> {
  try {
    const db = await openDb();
    return await new Promise<Hadith[]>((resolve, reject) => {
      const tx = db.transaction(STORE_HADITHS, 'readonly');
      const store = tx.objectStore(STORE_HADITHS);
      const index = store.index('by_kitab');
      const req = index.getAll(IDBKeyRange.only(kitabId));
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? (req.result as Hadith[]) : [];
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

/**
 * Kueri cursor/indeks terus daripada IndexedDB tanpa memuatkan semua rekod ke dalam RAM serentak.
 * Menyokong penapisan secara berperingkat dan henti awal (early termination) sebaik had dicapai.
 */
export async function scanHadithsFromDbCursorAsync(params: {
  kitabId?: string | null;
  maxMatches: number;
  maxInspect?: number;
  isCancelled?: () => boolean;
  onRecord: (record: Hadith) => boolean;
  onStats?: (stats: { inspected: number; matched: number }) => void;
}): Promise<number> {
  const maxInspect = params.maxInspect ?? 50000;
  let inspected = 0;
  let matched = 0;
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      let settled = false;
      const done = () => {
        if (!settled) {
          settled = true;
          resolve();
        }
      };
      try {
        const tx = db.transaction(STORE_HADITHS, 'readonly');
        const store = tx.objectStore(STORE_HADITHS);
        const source = params.kitabId ? store.index('by_kitab') : store;
        const range = params.kitabId ? IDBKeyRange.only(params.kitabId) : undefined;
        const cursorReq = source.openCursor(range);
        cursorReq.onsuccess = () => {
          const cursor = cursorReq.result;
          if (
            !cursor ||
            params.isCancelled?.() ||
            matched >= params.maxMatches ||
            inspected >= maxInspect
          ) {
            done();
            return;
          }
          inspected += 1;
          try {
            const rec = cursor.value as Hadith | undefined;
            if (rec && rec.id && rec.kitabId !== 'al-manar-al-munif-ibn-qayyim') {
              if (params.onRecord(rec)) {
                matched += 1;
              }
            }
          } catch {
            // Abaikan rekod rosak individu
          }
          if (matched >= params.maxMatches || inspected >= maxInspect) {
            done();
            return;
          }
          cursor.continue();
        };
        cursorReq.onerror = () => done();
        tx.onabort = () => done();
      } catch {
        done();
      }
    });
  } catch {
    // IndexedDB tidak tersedia
  }
  try {
    params.onStats?.({ inspected, matched });
  } catch {
    // Abaikan ralat callback statistik
  }
  return matched;
}

function fastDeduplicateNormalizedHadiths(records: Hadith[]): Hadith[] {
  const seenIds = new Set<string>();
  const seenNumbers = new Set<string>();
  const out: Hadith[] = [];
  for (let i = 0; i < records.length; i++) {
    const rec = records[i];
    if (!rec.matanArab && !rec.terjemahan) continue;
    let id = rec.id;
    if (seenIds.has(id)) {
      id = `${id}-${i + 1}`;
    }
    seenIds.add(id);

    const rawNo = String(rec.noHadith || i + 1).trim();
    let finalNo = rawNo;
    if (seenNumbers.has(finalNo)) {
      let suffix = 2;
      while (seenNumbers.has(`${rawNo}.${suffix}`)) {
        suffix += 1;
      }
      finalNo = `${rawNo}.${suffix}`;
    }
    seenNumbers.add(finalNo);

    if (id !== rec.id || finalNo !== rec.noHadith) {
      out.push({ ...rec, id, noHadith: finalNo });
    } else {
      out.push(rec);
    }
  }
  return out;
}

export async function fetchKitabJsonDataset(
  fileName: string,
  bookId: string
): Promise<Hadith[]> {
  const cached = kitabDatasetMemoryCache.get(bookId);
  if (cached && cached.length > 0) {
    return cached;
  }

  const inflight = inflightKitabDatasetLoads.get(bookId);
  if (inflight) {
    return inflight;
  }

  const promise = (async () => {
    const url = fileName.startsWith('/') ? fileName : `/${fileName}`;
    const json = await fetchShardedBookJson<Record<string, unknown> | unknown[]>(url);
    const rows: unknown[] = Array.isArray(json)
      ? json
      : Array.isArray(json.hadiths)
      ? json.hadiths
      : Array.isArray(json.entries)
      ? json.entries
      : Array.isArray(json.data)
      ? json.data
      : [];

    const normalized = rows
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((row, idx) => normalizeDatasetRecord(row, bookId, 'json-pack', idx));

    const clean = fastDeduplicateNormalizedHadiths(normalized);
    setCachedKitabDataset(bookId, clean);
    void syncBundledKitabHadithsToIdb(bookId, clean);
    return clean;
  })().finally(() => {
    inflightKitabDatasetLoads.delete(bookId);
  });

  inflightKitabDatasetLoads.set(bookId, promise);
  return promise;
}

const syncedKitabIdbSession = new Set<string>();

async function syncBundledKitabHadithsToIdb(bookId: string, records: Hadith[]): Promise<void> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return;
  if (syncedKitabIdbSession.has(bookId)) return;
  const translated = records.filter((h) => h.terjemahan && h.terjemahan.trim().length > 3);
  if (translated.length === 0) return;
  syncedKitabIdbSession.add(bookId);

  try {
    const existing = await loadKitabHadithsFromDb(bookId);
    const existingTranslatedIds = new Set(
      existing
        .filter((h) => h.terjemahan && h.terjemahan.trim().length > 3)
        .map((h) => h.id)
    );
    const toWrite = translated.filter((h) => !existingTranslatedIds.has(h.id));
    if (toWrite.length > 0) {
      await saveHadithsToDb(toWrite);
    }
  } catch {
    // Non-blocking background sync — ignore IndexedDB quota/permission errors
  }
}

export async function loadKitabHadithsOnDemand(
  bookId: string,
  customFileName?: string
): Promise<Hadith[]> {
  const cached = kitabDatasetMemoryCache.get(bookId);
  if (cached && cached.length > 0) {
    return cached;
  }
  const fileName = customFileName || resolveKitabFileName(bookId);
  return fetchKitabJsonDataset(fileName, bookId);
}

export function parseUploadedHadithFile(
  rawText: string,
  defaultKitabId: string
): Hadith[] {
  const trimmed = rawText.trim();
  if (!trimmed) return [];

  let items: Record<string, unknown>[] = [];
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        items = parsed.filter(
          (x): x is Record<string, unknown> => Boolean(x && typeof x === 'object')
        );
      } else if (parsed && typeof parsed === 'object') {
        const obj = parsed as Record<string, unknown>;
        const arr = Array.isArray(obj.hadiths)
          ? obj.hadiths
          : Array.isArray(obj.entries)
          ? obj.entries
          : Array.isArray(obj.data)
          ? obj.data
          : [obj];
        items = arr.filter(
          (x): x is Record<string, unknown> => Boolean(x && typeof x === 'object')
        );
      }
    } catch {
      // Fallback to JSONL line-by-line parsing
      items = trimmed
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => JSON.parse(line) as Record<string, unknown>);
    }
  } else {
    items = trimmed
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => JSON.parse(line) as Record<string, unknown>);
  }

  const parsedList = items
    .map((row, idx) => normalizeDatasetRecord(row, defaultKitabId, 'user-import', idx))
    .filter((h) => Boolean(h.matanArab || h.terjemahan));

  // Enforce Bahagian 6 Double-Check per book on user imports
  const byBook = new Map<string, Hadith[]>();
  for (const h of parsedList) {
    if (!byBook.has(h.kitabId)) byBook.set(h.kitabId, []);
    byBook.get(h.kitabId)!.push(h);
  }
  const cleanAll: Hadith[] = [];
  for (const [bId, list] of byBook.entries()) {
    cleanAll.push(...sanitizeKitabHadithsWithDoubleCheck(list, bId).cleanHadiths);
  }
  return cleanAll;
}
