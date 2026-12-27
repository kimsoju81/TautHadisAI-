import {
  translateArabicHeadingMustakim,
  translateArabicParagraphsToMalay,
} from './kaedahMustakimEngine';

export interface MazhabCachedTranslationRecord {
  cacheKey: string;
  bookId: string;
  jilid: number;
  muka_surat: number;
  tajuk_arab: string;
  tajuk_melayu: string;
  terjemahan_melayu: string;
  nota_kaki_melayu: string;
  kaedah: 'Kaedah Mustakim' | 'Terjemahan Kitab (BM)';
  updatedAt: number;
}

export interface MazhabTranslationStateItem extends MazhabCachedTranslationRecord {
  status_sumber: 'cache' | 'baru';
}

const DB_NAME = 'mazhab_mustakim_cache_db';
const DB_VERSION = 1;
const STORE_NAME = 'page_translations';
const LS_FALLBACK_PREFIX = 'mazhab_mustakim_idb_fallback::';

let dbInstancePromise: Promise<IDBDatabase | null> | null = null;

/**
 * Generates a unique deterministic key based on (id kitab, jilid, nombor muka surat)
 */
export function buildMazhabTranslationCacheKey(
  bookId: string,
  jilid: number | string,
  mukaSurat: number | string
): string {
  const cleanBook = String(bookId || '').trim();
  const parsedJilid = Number(jilid);
  const cleanJilid =
    String(jilid ?? '').trim() !== '' && Number.isFinite(parsedJilid) && parsedJilid >= 0
      ? parsedJilid
      : 1;
  const parsedPage = Number(mukaSurat);
  const cleanPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  return `${cleanBook}::jilid-${cleanJilid}::ms-${cleanPage}`;
}

function openMazhabTranslationDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  if (dbInstancePromise) {
    return dbInstancePromise;
  }

  dbInstancePromise = new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'cacheKey' });
          store.createIndex('by_bookId', 'bookId', { unique: false });
        }
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        resolve(null);
      };
    } catch {
      resolve(null);
    }
  });

  return dbInstancePromise;
}

export async function getCachedMazhabPageTranslation(
  bookId: string,
  jilid: number,
  mukaSurat: number
): Promise<MazhabCachedTranslationRecord | null> {
  const cacheKey = buildMazhabTranslationCacheKey(bookId, jilid, mukaSurat);
  const db = await openMazhabTranslationDb();

  if (db) {
    try {
      const record = await new Promise<MazhabCachedTranslationRecord | null>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(cacheKey);
        req.onsuccess = () => {
          resolve((req.result as MazhabCachedTranslationRecord) || null);
        };
        req.onerror = () => resolve(null);
      });
      if (record && record.terjemahan_melayu) {
        return record;
      }
    } catch {
      // Fall through to localStorage fallback
    }
  }

  try {
    const raw = window.localStorage.getItem(`${LS_FALLBACK_PREFIX}${cacheKey}`);
    if (raw) {
      const parsed = JSON.parse(raw) as MazhabCachedTranslationRecord;
      if (parsed && parsed.terjemahan_melayu) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }

  return null;
}

export async function getAllCachedTranslationsForBook(
  bookId: string
): Promise<Record<string, MazhabTranslationStateItem>> {
  const result: Record<string, MazhabTranslationStateItem> = {};
  const db = await openMazhabTranslationDb();

  if (db) {
    try {
      const records = await new Promise<MazhabCachedTranslationRecord[]>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        if (store.indexNames.contains('by_bookId')) {
          const idx = store.index('by_bookId');
          const req = idx.getAll(IDBKeyRange.only(bookId));
          req.onsuccess = () => resolve((req.result as MazhabCachedTranslationRecord[]) || []);
          req.onerror = () => resolve([]);
        } else {
          const req = store.getAll();
          req.onsuccess = () => {
            const all = (req.result as MazhabCachedTranslationRecord[]) || [];
            resolve(all.filter((r) => r.bookId === bookId));
          };
          req.onerror = () => resolve([]);
        }
      });

      for (const rec of records) {
        if (rec && rec.cacheKey && rec.terjemahan_melayu) {
          result[rec.cacheKey] = {
            ...rec,
            status_sumber: 'cache',
          };
        }
      }
    } catch {
      // ignore IndexedDB read error
    }
  }

  try {
    const prefix = `${LS_FALLBACK_PREFIX}${bookId}::`;
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(prefix)) {
        const raw = window.localStorage.getItem(k);
        if (raw) {
          const parsed = JSON.parse(raw) as MazhabCachedTranslationRecord;
          if (parsed && parsed.cacheKey && !result[parsed.cacheKey]) {
            result[parsed.cacheKey] = {
              ...parsed,
              status_sumber: 'cache',
            };
          }
        }
      }
    }
  } catch {
    // ignore localStorage read error
  }

  return result;
}

export async function saveCachedMazhabPageTranslation(
  record: MazhabCachedTranslationRecord
): Promise<void> {
  const db = await openMazhabTranslationDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // ignore IndexedDB write error
    }
  }

  try {
    window.localStorage.setItem(
      `${LS_FALLBACK_PREFIX}${record.cacheKey}`,
      JSON.stringify(record)
    );
  } catch {
    // ignore storage quota error
  }
}

/**
 * Records bundled official Malay translations from offline kitab JSON into IndexedDB
 * in chunked transactions without overwriting any existing user/cached records.
 */
export async function syncBundledMazhabTranslationsToDb(
  records: MazhabCachedTranslationRecord[],
  existingKeys?: Set<string>
): Promise<number> {
  const missing = existingKeys
    ? records.filter((r) => r.cacheKey && r.terjemahan_melayu && !existingKeys.has(r.cacheKey))
    : records.filter((r) => r.cacheKey && r.terjemahan_melayu);
  if (missing.length === 0) return 0;

  const db = await openMazhabTranslationDb();
  if (!db) return 0;

  const CHUNK_SIZE = 500;
  let written = 0;
  const now = Date.now();
  try {
    for (let i = 0; i < missing.length; i += CHUNK_SIZE) {
      const chunk = missing.slice(i, i + CHUNK_SIZE);
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        for (const rec of chunk) {
          store.put({
            ...rec,
            kaedah: rec.kaedah || 'Terjemahan Kitab (BM)',
            updatedAt: rec.updatedAt || now,
          });
          written += 1;
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    }
  } catch {
    // Ignore IndexedDB quota/write errors silently
  }
  return written;
}

export interface TranslateMazhabPageParams {
  bookId: string;
  bookTitleMs: string;
  jilid: number;
  muka_surat: number;
  tajuk_arab: string;
  teks_arab: string;
  nota_kaki?: string;
  forceRefresh?: boolean;
}

/**
 * Translates an Arabic page/section into standard Bahasa Melayu Malaysia using Kaedah Mustakim.
 * - First checks IndexedDB cache by (bookId, jilid, muka_surat) unless forceRefresh is true.
 * - Calls /api/mustakim/translate-entry if not cached or when regenerating.
 * - Seamlessly falls back to the local Kaedah Mustakim engine if offline/API error so translation is always reliable.
 * - Persists the final Kaedah Mustakim translation in IndexedDB.
 */
export async function translateMazhabPageWithMustakim(
  params: TranslateMazhabPageParams
): Promise<MazhabTranslationStateItem> {
  const {
    bookId,
    bookTitleMs,
    jilid,
    muka_surat,
    tajuk_arab,
    teks_arab,
    nota_kaki = '',
    forceRefresh = false,
  } = params;

  const cacheKey = buildMazhabTranslationCacheKey(bookId, jilid, muka_surat);

  if (!forceRefresh) {
    const existing = await getCachedMazhabPageTranslation(bookId, jilid, muka_surat);
    if (existing && existing.terjemahan_melayu.trim().length > 0) {
      return {
        ...existing,
        status_sumber: 'cache',
      };
    }
  }

  let tajukMelayu = '';
  let terjemahanMelayu = '';
  let notaKakiMelayu = '';

  try {
    const response = await fetch('/api/mustakim/translate-entry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bookTitle: bookTitleMs,
        chapterTitleAr: tajuk_arab,
        topicAr: tajuk_arab,
        arabicText: teks_arab,
        footnotesAr: nota_kaki,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data && typeof data.malayTranslation === 'string' && data.malayTranslation.trim()) {
        tajukMelayu = String(data.chapterTitleMs || data.topicMs || '').trim();
        terjemahanMelayu = String(data.malayTranslation).trim();
        if (data.footnotesMs) {
          notaKakiMelayu = String(data.footnotesMs).trim();
        }
      }
    }
  } catch {
    // Fall back to deterministic Kaedah Mustakim engine below
  }

  if (!tajukMelayu) {
    tajukMelayu = translateArabicHeadingMustakim(
      tajuk_arab,
      `${bookTitleMs} (Jilid ${jilid}, Hlm. ${muka_surat})`
    );
  }

  if (!terjemahanMelayu) {
    terjemahanMelayu = translateArabicParagraphsToMalay(teks_arab, bookTitleMs);
  }

  if (nota_kaki && !notaKakiMelayu) {
    notaKakiMelayu = translateArabicParagraphsToMalay(nota_kaki, bookTitleMs);
  }

  const record: MazhabCachedTranslationRecord = {
    cacheKey,
    bookId,
    jilid,
    muka_surat,
    tajuk_arab,
    tajuk_melayu: tajukMelayu,
    terjemahan_melayu: terjemahanMelayu,
    nota_kaki_melayu: notaKakiMelayu,
    kaedah: 'Kaedah Mustakim',
    updatedAt: Date.now(),
  };

  await saveCachedMazhabPageTranslation(record);

  return {
    ...record,
    status_sumber: 'baru',
  };
}
