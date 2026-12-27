import { useEffect, useState } from 'react';
import { KITAB_DATA } from '../data/kitabData';
import type { Hadith } from '../types/hadith';
import {
  ALL_MODULE_IDS,
  collectInMemoryModuleRecords,
  emitModuleTranslationsUpdated,
  extractNormalizedModuleRecordsFromPayload,
  MODULE_LABELS,
  type GenericModulePageCacheRecord,
  type ModuleId,
  type NormalizedCrossModuleRecord,
  readAllCachedRecordsForModule,
  writeBackModulePageTranslationsBatch,
} from './crossModuleTranslationSync';
import {
  fetchMasterManifest,
  getOfflineModulePack,
  listOfflineModulePackMetas,
} from './hadithDb';
import { fetchShardedBookJson } from './shardedJsonLoader';

export type TranslationQueueReason =
  | 'empty-malay'
  | 'placeholder-malay'
  | 'indonesian-style'
  | 'defective-malay'
  | 'missing-arab'
  | 'syarah-sync';

export type TranslationDirection = 'ar-to-ms' | 'ms-to-ar' | 'both' | 'normalize-ms';

export interface OfflineTranslationQueueItem {
  hadithId: string;
  moduleId?: ModuleId;
  moduleLabel?: string;
  kitabId: string;
  kitabNama: string;
  recordType?: 'hadith' | 'page' | 'entry' | 'rijal';
  noHadith: string;
  bab: string;
  babMelayu?: string;
  jilid?: number;
  mukaSurat?: number;
  cacheKey?: string;
  reason: TranslationQueueReason;
  direction: TranslationDirection;
  matanArab: string;
  terjemahan: string;
  sanadArab: string;
  sanadTerjemahan: string;
  syarahArab?: string;
  syarahTerjemahan?: string;
  faedah: string;
  attempts: number;
  status: 'pending' | 'processing' | 'deferred';
  lastAttemptAt?: string;
  note?: string;
}

export interface TranslatedHadithOverride {
  hadithId: string;
  moduleId?: ModuleId;
  moduleLabel?: string;
  kitabId: string;
  noHadith: string;
  jilid?: number;
  mukaSurat?: number;
  cacheKey?: string;
  bab?: string;
  babMelayu?: string;
  matanArab?: string;
  terjemahan?: string;
  sanadTerjemahan?: string;
  syarahTerjemahan?: string;
  faedah?: string;
  method: 'Protokol Utama' | 'kaedah Mustakim';
  doubleCheckPassed: boolean;
  doubleCheckDirection: 'Arab ↔ Melayu';
  updatedAt: string;
}

export interface TranslationLogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'success' | 'warn';
  message: string;
}

export interface ModuleQueueStats {
  moduleId: ModuleId;
  label: string;
  booksCount: number;
  booksScannedCount: number;
  scannedRecords: number;
  queuedCount: number;
  validUntouched: number;
  completedCount: number;
}

export interface TranslationQueueSnapshot {
  initialized: boolean;
  isOnline: boolean;
  realConnectivityOk: boolean;
  mustakimAvailable: boolean;
  isProcessing: boolean;
  isScanning: boolean;
  paused: boolean;
  batchSize: number;
  currentBatchDone: number;
  currentBatchTotal: number;
  queue: OfflineTranslationQueueItem[];
  overridesById: Record<string, TranslatedHadithOverride>;
  stats: {
    totalBooksInCatalog: number;
    booksScannedCount: number;
    totalScanned: number;
    validUntouched: number;
    queuedCount: number;
    completedCount: number;
    doubleCheckPassedCount: number;
    mustakimCount: number;
    primaryProtocolCount: number;
    moduleBreakdown: Record<ModuleId, ModuleQueueStats>;
  };
  logs: TranslationLogEntry[];
  lastScanAt: string | null;
}

const DB_NAME = 'kitab18_translation_queue_db';
const DB_VERSION = 1;
const STORE_QUEUE = 'queue';
const STORE_OVERRIDES = 'overrides';
const STORE_META = 'meta';

const META_LS_KEY = 'kitab18_translation_meta_v2';
const FALLBACK_LS_KEY = 'kitab18_translation_queue_fallback_v2';
const SNAPSHOT_EVENT = 'kitab18-translation-queue-updated';

const DEFAULT_BATCH_SIZE = 30;
const MIN_BATCH_SIZE = 25;
const MAX_BATCH_SIZE = 50;

let latestHadithsRef: Hadith[] = [];
let kitabNamesRef: Record<string, string> = {};
let isProcessingLock = false;
let activeScanPromise: Promise<{
  newlyQueued: number;
  totalQueue: number;
  validUntouched: number;
}> | null = null;
let resumeTimerId: number | null = null;
let autoMonitorStarted = false;
let mustakimCooldownUntil = 0;

function createEmptyModuleBreakdown(): Record<ModuleId, ModuleQueueStats> {
  const out = {} as Record<ModuleId, ModuleQueueStats>;
  for (const modId of ALL_MODULE_IDS) {
    out[modId] = {
      moduleId: modId,
      label: MODULE_LABELS[modId],
      booksCount: 0,
      booksScannedCount: 0,
      scannedRecords: 0,
      queuedCount: 0,
      validUntouched: 0,
      completedCount: 0,
    };
  }
  return out;
}

let currentSnapshot: TranslationQueueSnapshot = {
  initialized: false,
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  realConnectivityOk: typeof navigator !== 'undefined' ? navigator.onLine : true,
  mustakimAvailable: true,
  isProcessing: false,
  isScanning: false,
  paused: false,
  batchSize: DEFAULT_BATCH_SIZE,
  currentBatchDone: 0,
  currentBatchTotal: 0,
  queue: [],
  overridesById: {},
  stats: {
    totalBooksInCatalog: 119,
    booksScannedCount: 0,
    totalScanned: 0,
    validUntouched: 0,
    queuedCount: 0,
    completedCount: 0,
    doubleCheckPassedCount: 0,
    mustakimCount: 0,
    primaryProtocolCount: 0,
    moduleBreakdown: createEmptyModuleBreakdown(),
  },
  logs: [],
  lastScanAt: null,
};

function yieldToMain(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined') {
      window.setTimeout(resolve, 0);
    } else {
      resolve();
    }
  });
}

function emitSnapshotUpdate() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SNAPSHOT_EVENT));
  }
}

function addLog(level: TranslationLogEntry['level'], message: string) {
  const entry: TranslationLogEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    level,
    message,
  };
  currentSnapshot = {
    ...currentSnapshot,
    logs: [entry, ...currentSnapshot.logs].slice(0, 80),
  };
  emitSnapshotUpdate();
}

function clampBatchSize(val: number): number {
  if (!Number.isFinite(val)) return DEFAULT_BATCH_SIZE;
  return Math.max(MIN_BATCH_SIZE, Math.min(MAX_BATCH_SIZE, Math.round(val)));
}

// ============================================================================
// PENGESANAN TERJEMAHAN KOSONG / PLACEHOLDER / CACAT / INDONESIA & NORMALISASI BM
// ============================================================================

const PLACEHOLDER_MALAY_REGEX =
  /terjemahan terperinci bahasa melayu bagi riwayat ini sedang diselaraskan|terjemahan (?:bm )?sedang dikemaskini|tiada terjemahan bahasa melayu|^perbahasan teks asal \(/i;

const PLACEHOLDER_ARAB_REGEX =
  /\[teks arab tidak tersedia|teks arab sedang dikemaskini|tiada teks arab/i;

const DEFECTIVE_TRUNCATION_REGEX =
  /(?:\[\.\.\.\]|…\s*$|\[bersambung\]|\[terputus\]|\.\.\.\s*["”']?$)/i;

const INDONESIAN_LEXICON_REGEX =
  /\b(?:sholat|shalat|bersholat|bershalat|wudhu|wudlu|berwudhu|berwudlu|karena|saja|hadits|shahih|dhaif|dha'if|fiqih|barangsiapa|shadaqah|adzab|dzikir|do'a|mu'min|shohabat|selalau|mengkomsumsi|mengkonsumsi|dikonsumsi|konsumsi|terong|obat|pengobatan|berbeda|perbedaan|penyaket)\b|\bmeriwayatkan\s+dari\b|\bdari\s+(?:Nabi|Rasulullah|Abu|Ibnu|Ibn|Aisyah|Umar|Ali|Anas|Jabir|Utsman)\b/i;

export function isPlaceholderOrEmptyMalay(text: string | undefined | null): boolean {
  const trimmed = (text || '').trim();
  if (trimmed.length < 6) return true;
  return PLACEHOLDER_MALAY_REGEX.test(trimmed);
}

export function isPlaceholderOrMissingArab(text: string | undefined | null): boolean {
  const trimmed = (text || '').trim();
  if (trimmed.length < 5) return true;
  if (PLACEHOLDER_ARAB_REGEX.test(trimmed)) return true;
  return !/[\u0600-\u06FF]/.test(trimmed);
}

export function hasIndonesianLanguageMarkers(text: string | undefined | null): boolean {
  if (!text) return false;
  return INDONESIAN_LEXICON_REGEX.test(text);
}

export function hasDefectiveOrTruncatedMalay(
  malayText: string | undefined | null,
  arabText?: string | undefined | null
): boolean {
  const trimmed = (malayText || '').trim();
  if (!trimmed) return false;

  if (DEFECTIVE_TRUNCATION_REGEX.test(trimmed)) {
    return true;
  }

  // Kurungan terbuka tanpa penutup di hujung teks terputus
  const openParens = (trimmed.match(/\(/g) || []).length;
  const closeParens = (trimmed.match(/\)/g) || []).length;
  if (openParens > closeParens + 1 && trimmed.length < 450) {
    return true;
  }

  // Teks Arab panjang tercicir di dalam medan terjemahan Melayu tanpa padanan Rumi yang memadai
  const arabChars = (trimmed.match(/[\u0600-\u06FF]/g) || []).length;
  const latinChars = (trimmed.match(/[A-Za-z]/g) || []).length;
  if (arabChars > 45 && latinChars < 20) {
    return true;
  }

  // Matan Arab sangat panjang tetapi terjemahan terputus terlalu pendek
  const arabLen = (arabText || '').trim().length;
  if (arabLen > 320 && trimmed.length < 20) {
    return true;
  }

  return false;
}

function preserveCaseReplace(
  source: string,
  pattern: RegExp,
  targetLower: string,
  targetTitle?: string
): string {
  return source.replace(pattern, (matched) => {
    const firstChar = matched.charAt(0);
    if (
      firstChar &&
      firstChar === firstChar.toUpperCase() &&
      firstChar !== firstChar.toLowerCase()
    ) {
      return targetTitle ?? `${targetLower.charAt(0).toUpperCase()}${targetLower.slice(1)}`;
    }
    return targetLower;
  });
}

export function normalizeToMalaysianMalayText(text: string): string {
  if (!text) return '';
  let out = text;
  out = preserveCaseReplace(
    out,
    /\b(?:selalau|selalu)\s+(?:mengkomsumsi|mengkonsumsi)\b/gi,
    'sentiasa mengamalkan',
    'Sentiasa mengamalkan'
  );
  out = preserveCaseReplace(out, /\bselalau\b/gi, 'sentiasa', 'Sentiasa');
  out = preserveCaseReplace(
    out,
    /\b(?:mengkomsumsi|mengkonsumsi)\b/gi,
    'mengamalkan',
    'Mengamalkan'
  );
  out = preserveCaseReplace(out, /\bdikonsumsi\b/gi, 'diamalkan', 'Diamalkan');
  out = preserveCaseReplace(out, /\bkonsumsi\b/gi, 'pengambilan', 'Pengambilan');
  out = preserveCaseReplace(out, /\b(?:penyaket|pnyakit|pnykt)\b/gi, 'penyakit', 'Penyakit');
  out = preserveCaseReplace(out, /\bterong\b/gi, 'terung', 'Terung');
  out = preserveCaseReplace(out, /\bpengobatan\b/gi, 'perubatan', 'Perubatan');
  out = preserveCaseReplace(out, /\bobat\b/gi, 'ubat', 'Ubat');
  out = preserveCaseReplace(out, /\bberbeda\b/gi, 'berbeza', 'Berbeza');
  out = preserveCaseReplace(out, /\bperbedaan\b/gi, 'perbezaan', 'Perbezaan');
  out = preserveCaseReplace(out, /\bmerujuk\s+pada\b/gi, 'merujuk kepada', 'Merujuk kepada');
  out = preserveCaseReplace(out, /\b(?:bersholat|bershalat)\b/gi, 'bersolat', 'Bersolat');
  out = preserveCaseReplace(out, /\b(?:sholat|shalat)\b/gi, 'solat', 'Solat');
  out = preserveCaseReplace(out, /\b(?:berwudhu|berwudlu)\b/gi, 'berwuduk', 'Berwuduk');
  out = preserveCaseReplace(out, /\b(?:wudhu|wudlu)\b/gi, 'wuduk', 'Wuduk');
  out = preserveCaseReplace(out, /\bhanya saja\b/gi, 'hanya sahaja', 'Hanya sahaja');
  out = preserveCaseReplace(out, /\bkarena\b/gi, 'kerana', 'Kerana');
  out = preserveCaseReplace(out, /\bsaja\b/gi, 'sahaja', 'Sahaja');
  out = preserveCaseReplace(out, /\bhadits\b/gi, 'hadis', 'Hadis');
  out = preserveCaseReplace(out, /\bshahih\b/gi, 'sahih', 'Sahih');
  out = preserveCaseReplace(out, /\bdha'?if\b/gi, "da'if", "Da'if");
  out = preserveCaseReplace(out, /\bfiqih\b/gi, 'fikah', 'Fikah');
  out = preserveCaseReplace(out, /\bbarangsiapa\b/gi, 'sesiapa yang', 'Sesiapa yang');
  out = out.replace(/\bmeriwayatkan\s+dari\b/gi, (m) =>
    m.startsWith('M') ? 'Meriwayatkan daripada' : 'meriwayatkan daripada'
  );
  out = out.replace(
    /\bdari\s+(Nabi|Rasulullah|Abu|Ibnu|Ibn|Aisyah|Umar|Ali|Anas|Jabir|Utsman)\b/gi,
    (_m, name) => `daripada ${name}`
  );
  out = preserveCaseReplace(out, /\bshadaqah\b/gi, 'sedekah', 'Sedekah');
  out = preserveCaseReplace(out, /\badzab\b/gi, 'azab', 'Azab');
  out = preserveCaseReplace(out, /\bdzikir\b/gi, 'zikir', 'Zikir');
  out = preserveCaseReplace(out, /\bdo'a\b/gi, 'doa', 'Doa');
  out = preserveCaseReplace(out, /\bmu'min\b/gi, 'mukmin', 'Mukmin');
  out = preserveCaseReplace(out, /\bshohabat\b/gi, 'sahabat', 'Sahabat');
  return out;
}

export function normalizeArabicKey(text: string): string {
  return (text || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0600-\u06FF\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function inspectRecordTranslationStatus(record: {
  matanArab?: string;
  terjemahan?: string;
  sanadTerjemahan?: string;
  syarahArab?: string;
  syarahTerjemahan?: string;
  faedah?: string;
}): {
  needsQueue: boolean;
  reason?: TranslationQueueReason;
  direction?: TranslationDirection;
} {
  const missingArab = isPlaceholderOrMissingArab(record.matanArab);
  const emptyMalay = !(record.terjemahan || '').trim();
  const placeholderMalay = !emptyMalay && isPlaceholderOrEmptyMalay(record.terjemahan);
  const defectiveMalay =
    !emptyMalay && !placeholderMalay && hasDefectiveOrTruncatedMalay(record.terjemahan, record.matanArab);
  const indoMalay =
    hasIndonesianLanguageMarkers(record.terjemahan) ||
    hasIndonesianLanguageMarkers(record.sanadTerjemahan) ||
    hasIndonesianLanguageMarkers(record.syarahTerjemahan) ||
    hasIndonesianLanguageMarkers(record.faedah);

  const missingSyarahTerj =
    Boolean((record.syarahArab || '').trim()) &&
    !isPlaceholderOrMissingArab(record.syarahArab) &&
    (isPlaceholderOrEmptyMalay(record.syarahTerjemahan) ||
      hasDefectiveOrTruncatedMalay(record.syarahTerjemahan, record.syarahArab));

  if (missingArab && (emptyMalay || placeholderMalay)) {
    return { needsQueue: false };
  }

  if (missingArab && !emptyMalay && !placeholderMalay) {
    return {
      needsQueue: true,
      reason: 'missing-arab',
      direction: 'ms-to-ar',
    };
  }

  if (emptyMalay) {
    return {
      needsQueue: true,
      reason: 'empty-malay',
      direction: 'ar-to-ms',
    };
  }

  if (placeholderMalay) {
    return {
      needsQueue: true,
      reason: 'placeholder-malay',
      direction: 'ar-to-ms',
    };
  }

  if (defectiveMalay) {
    return {
      needsQueue: true,
      reason: 'defective-malay',
      direction: 'ar-to-ms',
    };
  }

  if (missingSyarahTerj) {
    return {
      needsQueue: true,
      reason: 'syarah-sync',
      direction: 'ar-to-ms',
    };
  }

  if (indoMalay) {
    return {
      needsQueue: true,
      reason: 'indonesian-style',
      direction: 'normalize-ms',
    };
  }

  return { needsQueue: false };
}

export function isBidirectionalDoubleCheckValid(record: {
  matanArab?: string;
  terjemahan?: string;
  sanadTerjemahan?: string;
  syarahArab?: string;
  syarahTerjemahan?: string;
}): boolean {
  const arabOk = !isPlaceholderOrMissingArab(record.matanArab);
  const malayOk =
    !isPlaceholderOrEmptyMalay(record.terjemahan) &&
    !hasDefectiveOrTruncatedMalay(record.terjemahan, record.matanArab) &&
    !hasIndonesianLanguageMarkers(record.terjemahan) &&
    !hasIndonesianLanguageMarkers(record.sanadTerjemahan) &&
    !hasIndonesianLanguageMarkers(record.syarahTerjemahan);
  const syarahOk =
    !record.syarahArab ||
    isPlaceholderOrMissingArab(record.syarahArab) ||
    (!isPlaceholderOrEmptyMalay(record.syarahTerjemahan) &&
      !hasDefectiveOrTruncatedMalay(record.syarahTerjemahan, record.syarahArab));
  return arabOk && malayOk && syarahOk;
}

// ============================================================================
// STORAN INDEXEDDB + LOCALSTORAGE FALLBACK (KEKAL BILA OFFLINE / TUTUP TAB)
// ============================================================================

function openQueueDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB tidak disokong'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_QUEUE)) {
        db.createObjectStore(STORE_QUEUE, { keyPath: 'hadithId' });
      }
      if (!db.objectStoreNames.contains(STORE_OVERRIDES)) {
        db.createObjectStore(STORE_OVERRIDES, { keyPath: 'hadithId' });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Gagal membuka IndexedDB terjemahan'));
  });
}

function saveMetaToLocalStorage() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      META_LS_KEY,
      JSON.stringify({
        paused: currentSnapshot.paused,
        batchSize: currentSnapshot.batchSize,
        logs: currentSnapshot.logs.slice(0, 40),
        lastScanAt: currentSnapshot.lastScanAt,
        stats: currentSnapshot.stats,
      })
    );
  } catch {
    // Abaikan kuota LocalStorage
  }
}

async function putItemsInChunks<T>(
  db: IDBDatabase,
  storeName: string,
  items: T[],
  clearFirst = false
): Promise<void> {
  if (clearFirst) {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  const CHUNK = 500;
  for (let i = 0; i < items.length; i += CHUNK) {
    const slice = items.slice(i, i + CHUNK);
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      for (const item of slice) {
        store.put(item);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    if (i + CHUNK < items.length) {
      await yieldToMain();
    }
  }
}

async function persistQueueAndOverrides(
  queueItems: OfflineTranslationQueueItem[],
  overridesSubset: TranslatedHadithOverride[],
  replaceQueue = false
): Promise<void> {
  saveMetaToLocalStorage();
  try {
    const db = await openQueueDb();
    if (replaceQueue || queueItems.length > 0) {
      await putItemsInChunks(db, STORE_QUEUE, queueItems, replaceQueue);
    }
    if (overridesSubset.length > 0) {
      await putItemsInChunks(db, STORE_OVERRIDES, overridesSubset, false);
    }
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_META, 'readwrite');
      tx.objectStore(STORE_META).put({
        key: 'state',
        paused: currentSnapshot.paused,
        batchSize: currentSnapshot.batchSize,
        logs: currentSnapshot.logs.slice(0, 40),
        lastScanAt: currentSnapshot.lastScanAt,
        stats: currentSnapshot.stats,
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(
          FALLBACK_LS_KEY,
          JSON.stringify({
            queue: queueItems.slice(0, 120),
            overridesById: Object.fromEntries(
              overridesSubset.slice(0, 120).map((ov) => [ov.hadithId, ov])
            ),
          })
        );
      } catch {
        // Abaikan ralat kuota LocalStorage
      }
    }
  }
}

async function removeQueueIdsFromDb(hadithIds: string[]): Promise<void> {
  if (hadithIds.length === 0) return;
  try {
    const db = await openQueueDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_QUEUE, 'readwrite');
      const qStore = tx.objectStore(STORE_QUEUE);
      for (const id of hadithIds) {
        qStore.delete(id);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Abaikan jika fallback aktif
  }
}

function recomputeModuleBreakdownStats(
  baseBreakdown: Record<ModuleId, ModuleQueueStats>,
  queue: OfflineTranslationQueueItem[],
  overridesById: Record<string, TranslatedHadithOverride>
): Record<ModuleId, ModuleQueueStats> {
  const next = createEmptyModuleBreakdown();
  for (const modId of ALL_MODULE_IDS) {
    next[modId] = {
      ...baseBreakdown[modId],
      queuedCount: 0,
      completedCount: 0,
    };
  }
  for (const q of queue) {
    const modId = q.moduleId ?? 'kitab';
    if (next[modId]) {
      next[modId].queuedCount += 1;
    }
  }
  for (const ov of Object.values(overridesById)) {
    const modId = ov.moduleId ?? 'kitab';
    if (next[modId]) {
      next[modId].completedCount += 1;
    }
  }
  return next;
}

export async function initializeTranslationQueueStore(): Promise<TranslationQueueSnapshot> {
  if (currentSnapshot.initialized) return currentSnapshot;

  let loadedQueue: OfflineTranslationQueueItem[] = [];
  let loadedOverrides: Record<string, TranslatedHadithOverride> = {};
  let metaData: {
    paused?: boolean;
    batchSize?: number;
    logs?: TranslationLogEntry[];
    lastScanAt?: string | null;
    stats?: Partial<TranslationQueueSnapshot['stats']>;
  } = {};

  if (typeof window !== 'undefined') {
    try {
      const rawMeta = window.localStorage.getItem(META_LS_KEY);
      if (rawMeta) {
        metaData = JSON.parse(rawMeta);
      }
    } catch {
      // Abaikan
    }
  }

  try {
    const db = await openQueueDb();
    const result = await new Promise<{
      q: OfflineTranslationQueueItem[];
      o: TranslatedHadithOverride[];
      m: typeof metaData | null;
    }>((resolve, reject) => {
      const tx = db.transaction([STORE_QUEUE, STORE_OVERRIDES, STORE_META], 'readonly');
      const qReq = tx.objectStore(STORE_QUEUE).getAll();
      const oReq = tx.objectStore(STORE_OVERRIDES).getAll();
      const mReq = tx.objectStore(STORE_META).get('state');
      tx.oncomplete = () => {
        resolve({
          q: Array.isArray(qReq.result) ? (qReq.result as OfflineTranslationQueueItem[]) : [],
          o: Array.isArray(oReq.result) ? (oReq.result as TranslatedHadithOverride[]) : [],
          m: (mReq.result as typeof metaData | undefined) ?? null,
        });
      };
      tx.onerror = () => reject(tx.error);
    });

    loadedQueue = result.q;
    for (const ov of result.o) {
      loadedOverrides[ov.hadithId] = ov;
    }
    if (result.m) {
      metaData = { ...metaData, ...result.m };
    }
  } catch {
    if (typeof window !== 'undefined') {
      try {
        const rawFb = window.localStorage.getItem(FALLBACK_LS_KEY);
        if (rawFb) {
          const parsed = JSON.parse(rawFb) as {
            queue?: OfflineTranslationQueueItem[];
            overridesById?: Record<string, TranslatedHadithOverride>;
          };
          loadedQueue = Array.isArray(parsed.queue) ? parsed.queue : [];
          loadedOverrides = parsed.overridesById ?? {};
        }
      } catch {
        // Abaikan
      }
    }
  }

  const overridesList = Object.values(loadedOverrides);
  const baseBreakdown = metaData.stats?.moduleBreakdown ?? createEmptyModuleBreakdown();
  currentSnapshot = {
    ...currentSnapshot,
    initialized: true,
    paused: Boolean(metaData.paused),
    batchSize: clampBatchSize(metaData.batchSize ?? DEFAULT_BATCH_SIZE),
    logs: Array.isArray(metaData.logs) ? metaData.logs : [],
    lastScanAt: metaData.lastScanAt ?? null,
    queue: loadedQueue,
    overridesById: loadedOverrides,
    stats: {
      totalBooksInCatalog: metaData.stats?.totalBooksInCatalog ?? 119,
      booksScannedCount: metaData.stats?.booksScannedCount ?? 0,
      totalScanned: metaData.stats?.totalScanned ?? 0,
      validUntouched: metaData.stats?.validUntouched ?? 0,
      queuedCount: loadedQueue.length,
      completedCount: overridesList.length,
      doubleCheckPassedCount: overridesList.filter((o) => o.doubleCheckPassed).length,
      mustakimCount: overridesList.filter((o) => o.method === 'kaedah Mustakim').length,
      primaryProtocolCount: overridesList.filter((o) => o.method === 'Protokol Utama').length,
      moduleBreakdown: recomputeModuleBreakdownStats(baseBreakdown, loadedQueue, loadedOverrides),
    },
  };

  startConnectivityMonitor();
  emitSnapshotUpdate();
  return currentSnapshot;
}

// ============================================================================
// PENYELIAAN SAMBUNGAN NYATA & AUTO-RESUME
// ============================================================================

export async function verifyRealConnectivity(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    currentSnapshot = { ...currentSnapshot, isOnline: false, realConnectivityOk: false };
    emitSnapshotUpdate();
    return false;
  }

  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4000);
    const res = await fetch('/api/health', {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    window.clearTimeout(timeout);
    if (!res.ok) {
      currentSnapshot = { ...currentSnapshot, isOnline: true, realConnectivityOk: false };
      emitSnapshotUpdate();
      return false;
    }
    const data = (await res.json()) as { ok?: boolean; mustakimReady?: boolean };
    const ok = Boolean(data?.ok);
    const ready = data?.mustakimReady !== false;
    if (ready && mustakimCooldownUntil > 0) {
      mustakimCooldownUntil = 0;
    }
    currentSnapshot = {
      ...currentSnapshot,
      isOnline: true,
      realConnectivityOk: ok,
      mustakimAvailable: ready,
    };
    emitSnapshotUpdate();
    return ok;
  } catch {
    currentSnapshot = { ...currentSnapshot, realConnectivityOk: false };
    emitSnapshotUpdate();
    return false;
  }
}

function scheduleAutoResume(delayMs = 500) {
  if (typeof window === 'undefined') return;
  if (resumeTimerId !== null) {
    window.clearTimeout(resumeTimerId);
    resumeTimerId = null;
  }
  if (currentSnapshot.paused || currentSnapshot.queue.length === 0) return;

  resumeTimerId = window.setTimeout(() => {
    resumeTimerId = null;
    void attemptAutoResume();
  }, delayMs);
}

async function attemptAutoResume() {
  if (currentSnapshot.paused || isProcessingLock || currentSnapshot.queue.length === 0) return;
  const ok = await verifyRealConnectivity();
  if (!ok) return;
  // Jika pelayan sedang cooldown dan tiada item Protokol Utama tempatan, elakkan gelung spam
  if (Date.now() < mustakimCooldownUntil) {
    const hasPrimaryWork = currentSnapshot.queue.some(
      (q) => q.direction === 'normalize-ms' || q.reason === 'indonesian-style'
    );
    if (!hasPrimaryWork) return;
  }
  await processNextTranslationBatch(latestHadithsRef, kitabNamesRef);
}

function startConnectivityMonitor() {
  if (autoMonitorStarted || typeof window === 'undefined') return;
  autoMonitorStarted = true;

  window.addEventListener('online', () => {
    mustakimCooldownUntil = 0;
    currentSnapshot = { ...currentSnapshot, isOnline: true };
    addLog(
      'info',
      'Sambungan internet dikesan aktif semula. Menyemak ketersambungan nyata untuk sambung automatik merentas 109+ kitab...'
    );
    scheduleAutoResume(600);
  });

  window.addEventListener('offline', () => {
    currentSnapshot = {
      ...currentSnapshot,
      isOnline: false,
      realConnectivityOk: false,
    };
    addLog(
      'warn',
      'Sambungan terputus (luar talian). Kemajuan sedia ada disimpan ke storan lokal; baki rekod kekal selamat dalam barisan.'
    );
    emitSnapshotUpdate();
  });

  window.setInterval(() => {
    if (!currentSnapshot.paused && currentSnapshot.queue.length > 0 && !isProcessingLock) {
      void attemptAutoResume();
    }
  }, 20000);
}

// ============================================================================
// PENGIMBASAN REKOD MERENTAS SEMUA 109+ KITAB & 10 MODUL
// ============================================================================

export function applyTranslationOverridesToHadiths(hadiths: Hadith[]): Hadith[] {
  const map = currentSnapshot.overridesById;
  if (!map || Object.keys(map).length === 0) return hadiths;
  let changed = false;
  const next = hadiths.map((h) => {
    const ov = map[h.id];
    if (!ov) return h;
    changed = true;
    return {
      ...h,
      matanArab: ov.matanArab ?? h.matanArab,
      terjemahan: ov.terjemahan ?? h.terjemahan,
      sanadTerjemahan: ov.sanadTerjemahan ?? h.sanadTerjemahan,
      faedah: ov.faedah ?? h.faedah,
    };
  });
  return changed ? next : hadiths;
}

let lastScannedHadithCount = -1;

export async function scanAndSyncTranslationQueue(
  allHadiths: Hadith[],
  kitabNameMap: Record<string, string>,
  autoStartIfOnline = true,
  options?: { deepScanAllPublicBooks?: boolean; forceRescan?: boolean }
): Promise<{ newlyQueued: number; totalQueue: number; validUntouched: number }> {
  await initializeTranslationQueueStore();
  const deepScan = Boolean(options?.deepScanAllPublicBooks);
  const forceRescan = Boolean(options?.forceRescan) || deepScan;

  if (
    !forceRescan &&
    lastScannedHadithCount === allHadiths.length &&
    currentSnapshot.lastScanAt !== null
  ) {
    return {
      newlyQueued: 0,
      totalQueue: currentSnapshot.queue.length,
      validUntouched: currentSnapshot.stats.validUntouched,
    };
  }

  if (activeScanPromise) {
    return activeScanPromise;
  }

  activeScanPromise = (async () => {
    latestHadithsRef = allHadiths;
    kitabNamesRef = kitabNameMap;
    currentSnapshot = { ...currentSnapshot, isScanning: true };
    emitSnapshotUpdate();

    try {
      const existingQueueMap = new Map<string, OfflineTranslationQueueItem>();
      for (const item of currentSnapshot.queue) {
        existingQueueMap.set(item.hadithId, item);
      }

      const masterManifest = await fetchMasterManifest().catch(() => null);
      const breakdown = createEmptyModuleBreakdown();
      const scannedBooksSet = new Set<string>();
      const seenRecordIds = new Set<string>();
      const nextQueue: OfflineTranslationQueueItem[] = [];
      let validUntouched = 0;
      let newlyQueued = 0;
      let totalScanned = 0;

      // Isi kiraan katalog 109+ kitab daripada master-manifest.json
      if (masterManifest && Array.isArray(masterManifest.modules)) {
        for (const mod of masterManifest.modules) {
          const modId = mod.moduleId as ModuleId;
          if (breakdown[modId]) {
            breakdown[modId].booksCount = mod.books.length;
          }
        }
      } else {
        breakdown.kitab.booksCount = KITAB_DATA.length;
      }

      const inspectAndQueueNormalizedRecord = (rec: NormalizedCrossModuleRecord) => {
        if (seenRecordIds.has(rec.id)) return;
        seenRecordIds.add(rec.id);
        scannedBooksSet.add(`${rec.moduleId}::${rec.kitabId}`);
        totalScanned += 1;

        const modStats = breakdown[rec.moduleId];
        if (modStats) {
          modStats.scannedRecords += 1;
        }

        const ov = currentSnapshot.overridesById[rec.id];
        const effectiveArab = ov?.matanArab ?? rec.matanArab;
        const effectiveTerj = ov?.terjemahan ?? rec.terjemahan;
        const effectiveSanadTerj = ov?.sanadTerjemahan ?? rec.sanadTerjemahan;
        const effectiveSyarahTerj = ov?.syarahTerjemahan ?? rec.syarahTerjemahan;
        const effectiveFaedah = ov?.faedah ?? rec.faedah;

        const inspection = inspectRecordTranslationStatus({
          matanArab: effectiveArab,
          terjemahan: effectiveTerj,
          sanadTerjemahan: effectiveSanadTerj,
          syarahArab: rec.syarahArab,
          syarahTerjemahan: effectiveSyarahTerj,
          faedah: effectiveFaedah,
        });

        if (!inspection.needsQueue || !inspection.reason || !inspection.direction) {
          validUntouched += 1;
          if (modStats) modStats.validUntouched += 1;
          return;
        }

        if (modStats) modStats.queuedCount += 1;

        const existing = existingQueueMap.get(rec.id);
        if (existing) {
          nextQueue.push({
            ...existing,
            moduleId: rec.moduleId,
            moduleLabel: rec.moduleLabel,
            kitabId: rec.kitabId,
            kitabNama: rec.kitabNama,
            recordType: rec.recordType,
            jilid: rec.jilid,
            mukaSurat: rec.mukaSurat,
            cacheKey: rec.cacheKey,
            babMelayu: ov?.babMelayu ?? rec.babMelayu,
            matanArab: effectiveArab,
            terjemahan: effectiveTerj,
            sanadArab: rec.sanadArab,
            sanadTerjemahan: effectiveSanadTerj,
            syarahArab: rec.syarahArab,
            syarahTerjemahan: effectiveSyarahTerj,
            faedah: effectiveFaedah,
            reason: inspection.reason,
            direction: inspection.direction,
          });
        } else {
          newlyQueued += 1;
          nextQueue.push({
            hadithId: rec.id,
            moduleId: rec.moduleId,
            moduleLabel: rec.moduleLabel,
            kitabId: rec.kitabId,
            kitabNama: rec.kitabNama,
            recordType: rec.recordType,
            noHadith: rec.noHadith,
            bab: rec.bab,
            babMelayu: rec.babMelayu,
            jilid: rec.jilid,
            mukaSurat: rec.mukaSurat,
            cacheKey: rec.cacheKey,
            reason: inspection.reason,
            direction: inspection.direction,
            matanArab: effectiveArab,
            terjemahan: effectiveTerj,
            sanadArab: rec.sanadArab,
            sanadTerjemahan: effectiveSanadTerj,
            syarahArab: rec.syarahArab,
            syarahTerjemahan: effectiveSyarahTerj,
            faedah: effectiveFaedah,
            attempts: 0,
            status: 'pending',
          });
        }
      };

      // 1. Imbas 19 Kitab Hadis daripada korpus in-memory (`allHadiths`)
      for (let i = 0; i < allHadiths.length; i++) {
        if (i > 0 && i % 3500 === 0) {
          await yieldToMain();
        }
        const h = allHadiths[i];
        inspectAndQueueNormalizedRecord({
          id: h.id,
          moduleId: 'kitab',
          moduleLabel: MODULE_LABELS.kitab,
          kitabId: h.kitabId,
          kitabNama: kitabNameMap[h.kitabId] ?? h.kitabId,
          recordType: 'hadith',
          noHadith: h.noHadith,
          bab: h.bab,
          jilid: h.jilid,
          mukaSurat: h.mukaSurat,
          matanArab: h.matanArab,
          terjemahan: h.terjemahan,
          sanadArab: h.sanadArab,
          sanadTerjemahan: h.sanadTerjemahan,
          faedah: h.faedah,
        });
      }

      // 2. Muatkan peta cache terjemahan sedia ada merentas kesemua 10 modul (*TranslationDb)
      const moduleCacheMaps = new Map<ModuleId, Map<string, GenericModulePageCacheRecord>>();
      for (const modId of ALL_MODULE_IDS) {
        const cacheMap = await readAllCachedRecordsForModule(modId);
        moduleCacheMaps.set(modId, cacheMap);
        // Semak rekod yang sudah ada dalam cache modul jika ada ejaan Indonesia atau kecacatan
        for (const rec of cacheMap.values()) {
          if (!rec.tajuk_arab && !rec.terjemahan_melayu) continue;
          const syntheticId = `${modId}::${rec.cacheKey}`;
          if (seenRecordIds.has(syntheticId)) continue;
          const inspection = inspectRecordTranslationStatus({
            matanArab: rec.tajuk_arab || 'نص عربي',
            terjemahan: rec.terjemahan_melayu,
            syarahTerjemahan: rec.nota_kaki_melayu,
          });
          if (inspection.needsQueue && inspection.reason === 'indonesian-style') {
            inspectAndQueueNormalizedRecord({
              id: syntheticId,
              moduleId: modId,
              moduleLabel: MODULE_LABELS[modId],
              kitabId: rec.bookId,
              kitabNama: rec.bookId,
              recordType: 'page',
              noHadith: `Jil.${rec.jilid} Hlm.${rec.muka_surat}`,
              bab: rec.tajuk_arab || rec.tajuk_melayu || rec.bookId,
              babMelayu: rec.tajuk_melayu,
              jilid: rec.jilid,
              mukaSurat: rec.muka_surat,
              cacheKey: rec.cacheKey,
              matanArab: rec.tajuk_arab || 'نص عربي',
              terjemahan: rec.terjemahan_melayu,
              sanadArab: '',
              sanadTerjemahan: '',
              syarahTerjemahan: rec.nota_kaki_melayu,
              faedah: rec.nota_kaki_melayu,
            });
          }
        }
      }

      // 3. Imbas data teras dalam memori merentas modul (Perawi, Asbabul Nuzul, Tauhid, Darjat, Tafsir, Sirah, Al-Quran)
      const inMemoryRecords = collectInMemoryModuleRecords();
      for (let i = 0; i < inMemoryRecords.length; i++) {
        if (i > 0 && i % 1500 === 0) await yieldToMain();
        inspectAndQueueNormalizedRecord(inMemoryRecords[i]);
      }

      // 4. Imbas pek modul yang telah dimuat ke IndexedDB (STORE_MODULE_PACKS)
      const cachedPackMetas = await listOfflineModulePackMetas().catch(() => []);
      const scannedPublicFiles = new Set<string>();
      for (const meta of cachedPackMetas) {
        if (meta.moduleId === 'kitab') continue;
        const modId = (ALL_MODULE_IDS.includes(meta.moduleId as ModuleId)
          ? meta.moduleId
          : 'mazhab') as ModuleId;
        const pack = await getOfflineModulePack(meta.bookId).catch(() => null);
        if (!pack?.payload) continue;
        scannedPublicFiles.add(meta.fileName);
        const extracted = extractNormalizedModuleRecordsFromPayload({
          moduleId: modId,
          bookId: meta.bookId,
          kitabNama: meta.kitabName || meta.bookId,
          payload: pack.payload,
          cachedPageTranslations: moduleCacheMaps.get(modId),
        });
        for (let i = 0; i < extracted.length; i++) {
          if (i > 0 && i % 2000 === 0) await yieldToMain();
          inspectAndQueueNormalizedRecord(extracted[i]);
        }
      }

      // 5. Imbas fail JSON awam dalam master-manifest.json hanya apabila pengguna meminta Deep Scan secara eksplisit
      if (deepScan && masterManifest && Array.isArray(masterManifest.modules)) {
        for (const mod of masterManifest.modules) {
          const modId = mod.moduleId as ModuleId;
          if (modId === 'kitab' || !ALL_MODULE_IDS.includes(modId)) continue;

          for (const book of mod.books) {
            if (!book.exists || !book.fileName) continue;
            if (scannedPublicFiles.has(book.fileName)) continue;

            try {
              const rawJson = await fetchShardedBookJson<unknown>(`/${book.fileName}`);
              scannedPublicFiles.add(book.fileName);

              const extracted = extractNormalizedModuleRecordsFromPayload({
                moduleId: modId,
                bookId: book.bookId,
                kitabNama: book.title || book.bookId,
                payload: rawJson,
                cachedPageTranslations: moduleCacheMaps.get(modId),
              });
              for (let i = 0; i < extracted.length; i++) {
                if (i > 0 && i % 2500 === 0) await yieldToMain();
                inspectAndQueueNormalizedRecord(extracted[i]);
              }
              await yieldToMain();
            } catch {
              // Abaikan ralat rangkaian individu dan teruskan kitab lain
            }
          }
        }
      }

      // Kekalkan mana-mana item barisan sedia ada dari kitab mega yang belum diimbas dalam pas ringan
      for (const existing of currentSnapshot.queue) {
        if (!seenRecordIds.has(existing.hadithId)) {
          nextQueue.push(existing);
          const modId = existing.moduleId ?? 'kitab';
          if (breakdown[modId]) {
            breakdown[modId].queuedCount += 1;
          }
          if (existing.moduleId && existing.kitabId) {
            scannedBooksSet.add(`${existing.moduleId}::${existing.kitabId}`);
          }
        }
      }

      // Kira bilangan kitab diimbas mengikut modul
      const booksPerModule = new Map<ModuleId, number>();
      for (const token of scannedBooksSet) {
        const [modId] = token.split('::') as [ModuleId, string];
        booksPerModule.set(modId, (booksPerModule.get(modId) ?? 0) + 1);
      }
      for (const modId of ALL_MODULE_IDS) {
        breakdown[modId].booksScannedCount = booksPerModule.get(modId) ?? 0;
        if (breakdown[modId].booksCount === 0 && breakdown[modId].booksScannedCount > 0) {
          breakdown[modId].booksCount = breakdown[modId].booksScannedCount;
        }
      }

      const overridesList = Object.values(currentSnapshot.overridesById);
      for (const ov of overridesList) {
        const modId = ov.moduleId ?? 'kitab';
        if (breakdown[modId]) {
          breakdown[modId].completedCount += 1;
        }
      }

      const totalBooksInCatalog = masterManifest?.totalBooks ?? 119;

      currentSnapshot = {
        ...currentSnapshot,
        isScanning: false,
        queue: nextQueue,
        lastScanAt: new Date().toISOString(),
        stats: {
          totalBooksInCatalog,
          booksScannedCount: scannedBooksSet.size,
          totalScanned,
          validUntouched,
          queuedCount: nextQueue.length,
          completedCount: overridesList.length,
          doubleCheckPassedCount: overridesList.filter((o) => o.doubleCheckPassed).length,
          mustakimCount: overridesList.filter((o) => o.method === 'kaedah Mustakim').length,
          primaryProtocolCount: overridesList.filter((o) => o.method === 'Protokol Utama').length,
          moduleBreakdown: breakdown,
        },
      };

      lastScannedHadithCount = allHadiths.length;
      await persistQueueAndOverrides(nextQueue, [], true);

      if (newlyQueued > 0 || deepScan) {
        addLog(
          'info',
          `Imbasan merentas ${scannedBooksSet.size}/${totalBooksInCatalog} kitab (10 modul) selesai: ${newlyQueued.toLocaleString('ms-MY')} rekod ditambah ke barisan; ${validUntouched.toLocaleString('ms-MY')} terjemahan BM sah dikekalkan tanpa ubahan.`
        );
      } else {
        emitSnapshotUpdate();
      }

      if (autoStartIfOnline && nextQueue.length > 0 && !currentSnapshot.paused) {
        scheduleAutoResume(700);
      }

      return {
        newlyQueued,
        totalQueue: nextQueue.length,
        validUntouched,
      };
    } finally {
      currentSnapshot = { ...currentSnapshot, isScanning: false };
      emitSnapshotUpdate();
      activeScanPromise = null;
    }
  })();

  return activeScanPromise;
}

/**
 * Dipanggil secara reaktif oleh mana-mana pembaca modul (Sirah, Mazhab, Tafsir, Tauhid, Darjat, Hadis Daif, Perawi, Asbab, Al-Quran)
 * apabila sesuatu kitab dibuka atau halaman dimuatkan agar rekodnya terus dikesan & diimbas ke dalam barisan tanpa duplikasi.
 */
export async function registerAndScanModuleBookPages(params: {
  moduleId: ModuleId;
  bookId: string;
  kitabNama: string;
  pages: Array<{
    id?: string;
    jilid: number;
    muka_surat: number;
    tajuk: string;
    tajuk_melayu?: string;
    teks_arab: string;
    terjemahan_melayu?: string;
    nota_kaki?: string;
  }>;
  translationsByKey?: Record<string, { terjemahan_melayu?: string; tajuk_melayu?: string; nota_kaki_melayu?: string }>;
}): Promise<{ newlyQueued: number }> {
  await initializeTranslationQueueStore();
  const { moduleId, bookId, kitabNama, pages, translationsByKey } = params;
  if (!pages || pages.length === 0) return { newlyQueued: 0 };

  const existingIds = new Set(currentSnapshot.queue.map((q) => q.hadithId));
  const newlyAdded: OfflineTranslationQueueItem[] = [];
  let validCount = 0;

  for (let i = 0; i < pages.length; i++) {
    if (i > 0 && i % 2500 === 0) await yieldToMain();
    const p = pages[i];
    const cacheKey = `${bookId}::jilid-${p.jilid}::ms-${p.muka_surat}`;
    const recordId = `${moduleId}::${cacheKey}`;
    if (existingIds.has(recordId)) continue;

    const ov = currentSnapshot.overridesById[recordId];
    const cached = translationsByKey?.[cacheKey];
    const effectiveTerj = ov?.terjemahan ?? cached?.terjemahan_melayu ?? p.terjemahan_melayu ?? '';
    const effectiveNotaMs = ov?.syarahTerjemahan ?? cached?.nota_kaki_melayu ?? '';
    const effectiveArab = ov?.matanArab ?? p.teks_arab ?? '';

    const inspection = inspectRecordTranslationStatus({
      matanArab: effectiveArab,
      terjemahan: effectiveTerj,
      syarahArab: p.nota_kaki,
      syarahTerjemahan: effectiveNotaMs,
    });

    if (!inspection.needsQueue || !inspection.reason || !inspection.direction) {
      validCount += 1;
      continue;
    }

    newlyAdded.push({
      hadithId: recordId,
      moduleId,
      moduleLabel: MODULE_LABELS[moduleId],
      kitabId: bookId,
      kitabNama,
      recordType: 'page',
      noHadith: `Jil.${p.jilid} Hlm.${p.muka_surat}`,
      bab: p.tajuk || kitabNama,
      babMelayu: cached?.tajuk_melayu ?? p.tajuk_melayu,
      jilid: p.jilid,
      mukaSurat: p.muka_surat,
      cacheKey,
      reason: inspection.reason,
      direction: inspection.direction,
      matanArab: effectiveArab,
      terjemahan: effectiveTerj,
      sanadArab: '',
      sanadTerjemahan: '',
      syarahArab: p.nota_kaki,
      syarahTerjemahan: effectiveNotaMs,
      faedah: effectiveNotaMs,
      attempts: 0,
      status: 'pending',
    });
  }

  if (newlyAdded.length > 0) {
    const mergedQueue = [...currentSnapshot.queue, ...newlyAdded];
    const nextBreakdown = recomputeModuleBreakdownStats(
      currentSnapshot.stats.moduleBreakdown,
      mergedQueue,
      currentSnapshot.overridesById
    );
    nextBreakdown[moduleId].scannedRecords = Math.max(
      nextBreakdown[moduleId].scannedRecords,
      pages.length
    );
    nextBreakdown[moduleId].validUntouched += validCount;

    currentSnapshot = {
      ...currentSnapshot,
      queue: mergedQueue,
      stats: {
        ...currentSnapshot.stats,
        queuedCount: mergedQueue.length,
        moduleBreakdown: nextBreakdown,
      },
    };
    await persistQueueAndOverrides(newlyAdded, [], false);
    addLog(
      'info',
      `Modul ${MODULE_LABELS[moduleId]} (${kitabNama}): ${newlyAdded.length.toLocaleString('ms-MY')} halaman ditambah ke barisan terjemahan luar talian.`
    );
    if (!currentSnapshot.paused) {
      scheduleAutoResume(800);
    }
  }

  return { newlyQueued: newlyAdded.length };
}

// ============================================================================
// PROTOKOL TERJEMAHAN UTAMA + DOUBLE-CHECK + KAEDAH MUSTAKIM (BATCH 25-50)
// ============================================================================

async function buildParallelMatanIndex(
  hadiths: Hadith[],
  overridesById: Record<string, TranslatedHadithOverride>
): Promise<Map<string, { terjemahan: string; sanadTerjemahan?: string }>> {
  const index = new Map<string, { terjemahan: string; sanadTerjemahan?: string }>();
  for (let i = 0; i < hadiths.length; i++) {
    if (i > 0 && i % 3500 === 0) {
      await yieldToMain();
    }
    const h = hadiths[i];
    const ov = overridesById[h.id];
    const arab = ov?.matanArab ?? h.matanArab;
    const terj = ov?.terjemahan ?? h.terjemahan;
    const sanadTerj = ov?.sanadTerjemahan ?? h.sanadTerjemahan;
    if (
      !isPlaceholderOrMissingArab(arab) &&
      !isPlaceholderOrEmptyMalay(terj) &&
      !hasDefectiveOrTruncatedMalay(terj, arab) &&
      !hasIndonesianLanguageMarkers(terj)
    ) {
      const key = normalizeArabicKey(arab);
      if (key.length >= 16 && !index.has(key)) {
        index.set(key, {
          terjemahan: terj,
          sanadTerjemahan: sanadTerj,
        });
      }
    }
  }
  return index;
}

interface MustakimBatchResponseItem {
  id: string;
  matanArab?: string;
  terjemahan?: string;
  sanadTerjemahan?: string;
  syarahTerjemahan?: string;
  tajukMelayu?: string;
}

async function invokeKaedahMustakimApi(
  items: {
    id: string;
    moduleId?: string;
    kitabName?: string;
    bab?: string;
    direction: TranslationDirection;
    matanArab?: string;
    terjemahan?: string;
    sanadArab?: string;
    sanadTerjemahan?: string;
    syarahArab?: string;
    syarahTerjemahan?: string;
    tajukArab?: string;
    tajukMelayu?: string;
    parallelMatchHint?: string;
  }[]
): Promise<{ ok: boolean; status?: number; results: MustakimBatchResponseItem[]; error?: string }> {
  try {
    const res = await fetch('/api/mustakim/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      results?: MustakimBatchResponseItem[];
      error?: string;
    };
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        status: res.status,
        results: [],
        error:
          data.error ||
          'Pemprosesan kaedah Mustakim tidak tersedia buat sementara waktu.',
      };
    }
    return {
      ok: true,
      status: res.status,
      results: Array.isArray(data.results) ? data.results : [],
    };
  } catch {
    return {
      ok: false,
      results: [],
      error: 'Sambungan terputus semasa menjalankan kaedah Mustakim.',
    };
  }
}

async function syncResolvedOverridesToModuleStores(
  overrides: TranslatedHadithOverride[]
): Promise<void> {
  const pageWrites: Array<{ moduleId: ModuleId; record: GenericModulePageCacheRecord }> = [];
  for (const ov of overrides) {
    if (!ov.moduleId || !ov.cacheKey) continue;
    if (!ov.terjemahan) continue;
    pageWrites.push({
      moduleId: ov.moduleId,
      record: {
        cacheKey: ov.cacheKey,
        bookId: ov.kitabId,
        jilid: ov.jilid ?? 1,
        muka_surat: ov.mukaSurat ?? 1,
        tajuk_arab: ov.bab || ov.kitabId,
        tajuk_melayu: ov.babMelayu || ov.bab || ov.kitabId,
        terjemahan_melayu: ov.terjemahan,
        nota_kaki_melayu: ov.syarahTerjemahan || ov.faedah || '',
        kaedah: 'Kaedah Mustakim',
        updatedAt: Date.now(),
      },
    });
  }
  if (pageWrites.length > 0) {
    await writeBackModulePageTranslationsBatch(pageWrites);
  }
}

export async function processNextTranslationBatch(
  allHadiths: Hadith[] = latestHadithsRef,
  kitabNameMap: Record<string, string> = kitabNamesRef
): Promise<void> {
  if (isProcessingLock || currentSnapshot.paused || currentSnapshot.queue.length === 0) {
    return;
  }

  isProcessingLock = true;
  if (allHadiths.length > 0) latestHadithsRef = allHadiths;
  if (Object.keys(kitabNameMap).length > 0) kitabNamesRef = kitabNameMap;

  const batchSize = clampBatchSize(currentSnapshot.batchSize);
  // Utamakan rekod Protokol Utama (normalisasi BM) jika kaedah Mustakim sedang cooldown
  const prioritizePrimary = Date.now() < mustakimCooldownUntil;
  const sortedCandidates = prioritizePrimary
    ? [
        ...currentSnapshot.queue.filter(
          (q) => q.direction === 'normalize-ms' || q.reason === 'indonesian-style'
        ),
        ...currentSnapshot.queue.filter(
          (q) => q.direction !== 'normalize-ms' && q.reason !== 'indonesian-style'
        ),
      ]
    : currentSnapshot.queue;

  const batch = sortedCandidates.slice(0, batchSize);

  currentSnapshot = {
    ...currentSnapshot,
    isProcessing: true,
    currentBatchDone: 0,
    currentBatchTotal: batch.length,
  };
  emitSnapshotUpdate();

  try {
    const parallelIndex = await buildParallelMatanIndex(
      latestHadithsRef,
      currentSnapshot.overridesById
    );
    const updatedOverrides: Record<string, TranslatedHadithOverride> = {
      ...currentSnapshot.overridesById,
    };
    const newlyResolvedOverrides: TranslatedHadithOverride[] = [];
    const completedIds: string[] = [];
    const unresolvedForMustakim: {
      item: OfflineTranslationQueueItem;
      draftArab: string;
      draftTerjemahan: string;
      draftSanadTerjemahan: string;
      draftSyarahTerjemahan: string;
      draftBabMelayu: string;
      draftFaedah: string;
    }[] = [];

    // 1. Protokol Utama (Matan Selari + Normalisasi Bahasa Melayu Malaysia + Konteks Bab/Kitab)
    for (let i = 0; i < batch.length; i++) {
      const item = batch[i];
      const nextArab = item.matanArab;
      let nextTerj = item.terjemahan;
      let nextSanadTerj = item.sanadTerjemahan;
      let nextSyarahTerj = item.syarahTerjemahan ?? '';
      let nextBabMelayu = item.babMelayu ?? '';
      let nextFaedah = item.faedah;

      if (item.direction === 'normalize-ms') {
        nextTerj = normalizeToMalaysianMalayText(item.terjemahan);
        nextSanadTerj = normalizeToMalaysianMalayText(item.sanadTerjemahan);
        nextSyarahTerj = normalizeToMalaysianMalayText(nextSyarahTerj);
        nextFaedah = normalizeToMalaysianMalayText(item.faedah);
      } else if (item.direction === 'ar-to-ms' || item.direction === 'both') {
        const arabKey = normalizeArabicKey(item.matanArab);
        const parallelMatch = arabKey ? parallelIndex.get(arabKey) : undefined;
        if (parallelMatch) {
          nextTerj = normalizeToMalaysianMalayText(parallelMatch.terjemahan);
          if (
            (!nextSanadTerj || hasIndonesianLanguageMarkers(nextSanadTerj)) &&
            parallelMatch.sanadTerjemahan
          ) {
            nextSanadTerj = normalizeToMalaysianMalayText(parallelMatch.sanadTerjemahan);
          }
        }
        if (nextSyarahTerj) {
          nextSyarahTerj = normalizeToMalaysianMalayText(nextSyarahTerj);
        }
      }

      // 2. Mandatory Double-Check selepas Protokol Utama
      const passedDoubleCheck = isBidirectionalDoubleCheckValid({
        matanArab: nextArab,
        terjemahan: nextTerj,
        sanadTerjemahan: nextSanadTerj,
        syarahArab: item.syarahArab,
        syarahTerjemahan: nextSyarahTerj,
      });

      if (passedDoubleCheck) {
        const ov: TranslatedHadithOverride = {
          hadithId: item.hadithId,
          moduleId: item.moduleId ?? 'kitab',
          moduleLabel: item.moduleLabel ?? MODULE_LABELS[item.moduleId ?? 'kitab'],
          kitabId: item.kitabId,
          noHadith: item.noHadith,
          jilid: item.jilid,
          mukaSurat: item.mukaSurat,
          cacheKey: item.cacheKey,
          bab: item.bab,
          babMelayu: nextBabMelayu || undefined,
          matanArab: nextArab,
          terjemahan: nextTerj,
          sanadTerjemahan: nextSanadTerj,
          syarahTerjemahan: nextSyarahTerj || undefined,
          faedah: nextFaedah,
          method: 'Protokol Utama',
          doubleCheckPassed: true,
          doubleCheckDirection: 'Arab ↔ Melayu',
          updatedAt: new Date().toISOString(),
        };
        updatedOverrides[item.hadithId] = ov;
        newlyResolvedOverrides.push(ov);
        completedIds.push(item.hadithId);
        currentSnapshot = {
          ...currentSnapshot,
          currentBatchDone: completedIds.length,
        };
      } else {
        unresolvedForMustakim.push({
          item,
          draftArab: nextArab,
          draftTerjemahan: nextTerj,
          draftSanadTerjemahan: nextSanadTerj,
          draftSyarahTerjemahan: nextSyarahTerj,
          draftBabMelayu: nextBabMelayu,
          draftFaedah: nextFaedah,
        });
      }
    }

    // Simpan kemajuan Protokol Utama serta-merta & kemas kini cache modul berkaitan
    if (completedIds.length > 0) {
      const completedSet = new Set(completedIds);
      const remainingAfterPrimary = currentSnapshot.queue.filter(
        (q) => !completedSet.has(q.hadithId)
      );
      const ovValues = Object.values(updatedOverrides);
      currentSnapshot = {
        ...currentSnapshot,
        queue: remainingAfterPrimary,
        overridesById: updatedOverrides,
        stats: {
          ...currentSnapshot.stats,
          queuedCount: remainingAfterPrimary.length,
          completedCount: ovValues.length,
          doubleCheckPassedCount: ovValues.filter((o) => o.doubleCheckPassed).length,
          mustakimCount: ovValues.filter((o) => o.method === 'kaedah Mustakim').length,
          primaryProtocolCount: ovValues.filter((o) => o.method === 'Protokol Utama').length,
          moduleBreakdown: recomputeModuleBreakdownStats(
            currentSnapshot.stats.moduleBreakdown,
            remainingAfterPrimary,
            updatedOverrides
          ),
        },
      };
      await syncResolvedOverridesToModuleStores(newlyResolvedOverrides);
      await persistQueueAndOverrides([], newlyResolvedOverrides, false);
      await removeQueueIdsFromDb(completedIds);
      emitSnapshotUpdate();
    }

    // 3. Jika masih ada rekod tidak lengkap dalam semakan doubleCheck -> aktifkan kaedah Mustakim
    if (unresolvedForMustakim.length > 0) {
      const onlineOk = await verifyRealConnectivity();
      if (!onlineOk) {
        addLog(
          'warn',
          `${completedIds.length} rekod disiapkan secara luar talian (Protokol Utama). ${unresolvedForMustakim.length} rekod menunggu kaedah Mustakim apabila sambungan kembali aktif.`
        );
        return;
      }

      if (Date.now() < mustakimCooldownUntil) {
        return;
      }

      const CHUNK_SIZE = 10;
      let mustakimResolvedCount = 0;

      for (let c = 0; c < unresolvedForMustakim.length; c += CHUNK_SIZE) {
        if (currentSnapshot.paused) break;
        const subChunk = unresolvedForMustakim.slice(c, c + CHUNK_SIZE);

        const apiResp = await invokeKaedahMustakimApi(
          subChunk.map((entry) => ({
            id: entry.item.hadithId,
            moduleId: entry.item.moduleId ?? 'kitab',
            kitabName: entry.item.kitabNama,
            bab: entry.item.bab,
            direction: entry.item.direction,
            matanArab: entry.draftArab,
            terjemahan: entry.draftTerjemahan,
            sanadArab: entry.item.sanadArab,
            sanadTerjemahan: entry.draftSanadTerjemahan,
            syarahArab: entry.item.syarahArab,
            syarahTerjemahan: entry.draftSyarahTerjemahan,
            tajukArab: entry.item.bab,
            tajukMelayu: entry.draftBabMelayu,
          }))
        );

        if (!apiResp.ok) {
          if (apiResp.status === 503 || apiResp.status === 502) {
            mustakimCooldownUntil = Date.now() + 60_000;
            currentSnapshot = {
              ...currentSnapshot,
              mustakimAvailable: apiResp.status !== 503,
            };
          }
          addLog(
            'warn',
            apiResp.error ||
              'kaedah Mustakim tergendala buat sementara waktu; kemajuan telah disimpan & baki rekod kekal dalam barisan.'
          );
          break;
        }

        const resultMap = new Map<string, MustakimBatchResponseItem>();
        for (const r of apiResp.results) {
          resultMap.set(r.id, r);
        }

        const subCompletedIds: string[] = [];
        const subOverrides: TranslatedHadithOverride[] = [];
        for (const entry of subChunk) {
          const resItem = resultMap.get(entry.item.hadithId);
          if (!resItem) continue;

          const finalArab =
            resItem.matanArab && !isPlaceholderOrMissingArab(resItem.matanArab)
              ? resItem.matanArab.trim()
              : entry.draftArab;
          const finalTerj =
            resItem.terjemahan && !isPlaceholderOrEmptyMalay(resItem.terjemahan)
              ? normalizeToMalaysianMalayText(resItem.terjemahan.trim())
              : normalizeToMalaysianMalayText(entry.draftTerjemahan);
          const finalSanadTerj =
            resItem.sanadTerjemahan && resItem.sanadTerjemahan.trim().length >= 4
              ? normalizeToMalaysianMalayText(resItem.sanadTerjemahan.trim())
              : normalizeToMalaysianMalayText(entry.draftSanadTerjemahan);
          const finalSyarahTerj =
            resItem.syarahTerjemahan && resItem.syarahTerjemahan.trim().length >= 4
              ? normalizeToMalaysianMalayText(resItem.syarahTerjemahan.trim())
              : normalizeToMalaysianMalayText(entry.draftSyarahTerjemahan);
          const finalBabMelayu =
            resItem.tajukMelayu && resItem.tajukMelayu.trim().length >= 2
              ? normalizeToMalaysianMalayText(resItem.tajukMelayu.trim())
              : entry.draftBabMelayu;

          const doubleOk = isBidirectionalDoubleCheckValid({
            matanArab: finalArab,
            terjemahan: finalTerj,
            sanadTerjemahan: finalSanadTerj,
            syarahArab: entry.item.syarahArab,
            syarahTerjemahan: finalSyarahTerj,
          });

          if (doubleOk) {
            const ov: TranslatedHadithOverride = {
              hadithId: entry.item.hadithId,
              moduleId: entry.item.moduleId ?? 'kitab',
              moduleLabel: entry.item.moduleLabel ?? MODULE_LABELS[entry.item.moduleId ?? 'kitab'],
              kitabId: entry.item.kitabId,
              noHadith: entry.item.noHadith,
              jilid: entry.item.jilid,
              mukaSurat: entry.item.mukaSurat,
              cacheKey: entry.item.cacheKey,
              bab: entry.item.bab,
              babMelayu: finalBabMelayu || undefined,
              matanArab: finalArab,
              terjemahan: finalTerj,
              sanadTerjemahan: finalSanadTerj,
              syarahTerjemahan: finalSyarahTerj || undefined,
              faedah: normalizeToMalaysianMalayText(
                finalSyarahTerj || entry.draftFaedah
              ),
              method: 'kaedah Mustakim',
              doubleCheckPassed: true,
              doubleCheckDirection: 'Arab ↔ Melayu',
              updatedAt: new Date().toISOString(),
            };
            updatedOverrides[entry.item.hadithId] = ov;
            subOverrides.push(ov);
            subCompletedIds.push(entry.item.hadithId);
            mustakimResolvedCount += 1;
          }
        }

        if (subCompletedIds.length > 0) {
          const doneSet = new Set(subCompletedIds);
          const nextQueue = currentSnapshot.queue.filter((q) => !doneSet.has(q.hadithId));
          const ovValues = Object.values(updatedOverrides);
          currentSnapshot = {
            ...currentSnapshot,
            queue: nextQueue,
            overridesById: updatedOverrides,
            currentBatchDone: completedIds.length + mustakimResolvedCount,
            stats: {
              ...currentSnapshot.stats,
              queuedCount: nextQueue.length,
              completedCount: ovValues.length,
              doubleCheckPassedCount: ovValues.filter((o) => o.doubleCheckPassed).length,
              mustakimCount: ovValues.filter((o) => o.method === 'kaedah Mustakim').length,
              primaryProtocolCount: ovValues.filter((o) => o.method === 'Protokol Utama')
                .length,
              moduleBreakdown: recomputeModuleBreakdownStats(
                currentSnapshot.stats.moduleBreakdown,
                nextQueue,
                updatedOverrides
              ),
            },
          };
          await syncResolvedOverridesToModuleStores(subOverrides);
          await persistQueueAndOverrides([], subOverrides, false);
          await removeQueueIdsFromDb(subCompletedIds);
          emitSnapshotUpdate();
        }
      }

      if (mustakimResolvedCount > 0) {
        addLog(
          'success',
          `Batch selesai & lulus Double-Check Arab ↔ Melayu: ${completedIds.length} rekod (Protokol Utama) + ${mustakimResolvedCount} rekod (kaedah Mustakim). Baki barisan: ${currentSnapshot.queue.length.toLocaleString('ms-MY')}.`
        );
      }
    } else if (completedIds.length > 0) {
      addLog(
        'success',
        `Batch selesai (${completedIds.length} rekod melalui Protokol Utama & lulus Double-Check Arab ↔ Melayu). Baki barisan: ${currentSnapshot.queue.length.toLocaleString('ms-MY')}.`
      );
    }
  } finally {
    isProcessingLock = false;
    currentSnapshot = {
      ...currentSnapshot,
      isProcessing: false,
    };
    emitSnapshotUpdate();

    if (!currentSnapshot.paused && currentSnapshot.queue.length > 0) {
      const stillOnline =
        typeof navigator === 'undefined' ? true : navigator.onLine && currentSnapshot.realConnectivityOk;
      if (stillOnline && Date.now() >= mustakimCooldownUntil) {
        scheduleAutoResume(450);
      }
    }
  }
}

// ============================================================================
// SEMAKAN DOUBLE-CHECK REAKTIF BAGI PENAMBAHAN / SUNTINGAN MANA-MANA MODUL
// ============================================================================

export async function doubleCheckAndProcessSingleItem(input: {
  hadithId: string;
  moduleId?: ModuleId;
  kitabId: string;
  kitabNama: string;
  noHadith: string;
  bab: string;
  jilid?: number;
  mukaSurat?: number;
  cacheKey?: string;
  matanArab: string;
  terjemahan: string;
  sanadArab?: string;
  sanadTerjemahan?: string;
  syarahArab?: string;
  syarahTerjemahan?: string;
  faedah?: string;
}): Promise<{
  status: 'valid' | 'normalized' | 'mustakim-resolved' | 'queued-offline';
  matanArab: string;
  terjemahan: string;
  sanadTerjemahan: string;
  syarahTerjemahan: string;
  faedah: string;
}> {
  await initializeTranslationQueueStore();
  const moduleId = input.moduleId ?? 'kitab';
  const moduleLabel = MODULE_LABELS[moduleId];

  let cleanTerj = normalizeToMalaysianMalayText(input.terjemahan);
  let cleanSanadTerj = normalizeToMalaysianMalayText(input.sanadTerjemahan ?? '');
  let cleanSyarahTerj = normalizeToMalaysianMalayText(input.syarahTerjemahan ?? '');
  let cleanFaedah = normalizeToMalaysianMalayText(input.faedah ?? '');
  let cleanArab = input.matanArab;

  const hadIndoChanges =
    cleanTerj !== input.terjemahan ||
    cleanSanadTerj !== (input.sanadTerjemahan ?? '') ||
    cleanSyarahTerj !== (input.syarahTerjemahan ?? '') ||
    cleanFaedah !== (input.faedah ?? '');

  if (
    isBidirectionalDoubleCheckValid({
      matanArab: cleanArab,
      terjemahan: cleanTerj,
      sanadTerjemahan: cleanSanadTerj,
      syarahArab: input.syarahArab,
      syarahTerjemahan: cleanSyarahTerj,
    })
  ) {
    if (hadIndoChanges || input.cacheKey) {
      const ov: TranslatedHadithOverride = {
        hadithId: input.hadithId,
        moduleId,
        moduleLabel,
        kitabId: input.kitabId,
        noHadith: input.noHadith,
        jilid: input.jilid,
        mukaSurat: input.mukaSurat,
        cacheKey: input.cacheKey,
        bab: input.bab,
        matanArab: cleanArab,
        terjemahan: cleanTerj,
        sanadTerjemahan: cleanSanadTerj,
        syarahTerjemahan: cleanSyarahTerj || undefined,
        faedah: cleanFaedah,
        method: 'Protokol Utama',
        doubleCheckPassed: true,
        doubleCheckDirection: 'Arab ↔ Melayu',
        updatedAt: new Date().toISOString(),
      };
      const nextOverrides = { ...currentSnapshot.overridesById, [input.hadithId]: ov };
      currentSnapshot = {
        ...currentSnapshot,
        overridesById: nextOverrides,
        stats: {
          ...currentSnapshot.stats,
          moduleBreakdown: recomputeModuleBreakdownStats(
            currentSnapshot.stats.moduleBreakdown,
            currentSnapshot.queue,
            nextOverrides
          ),
        },
      };
      await syncResolvedOverridesToModuleStores([ov]);
      await persistQueueAndOverrides([], [ov], false);
      if (hadIndoChanges) {
        addLog(
          'success',
          `Double-Check Arab ↔ Melayu lulus & Bahasa Melayu Malaysia diselaraskan bagi ${input.kitabNama} (${input.noHadith}).`
        );
      }
      emitSnapshotUpdate();
      return {
        status: hadIndoChanges ? 'normalized' : 'valid',
        matanArab: cleanArab,
        terjemahan: cleanTerj,
        sanadTerjemahan: cleanSanadTerj,
        syarahTerjemahan: cleanSyarahTerj,
        faedah: cleanFaedah,
      };
    }
    return {
      status: 'valid',
      matanArab: cleanArab,
      terjemahan: cleanTerj,
      sanadTerjemahan: cleanSanadTerj,
      syarahTerjemahan: cleanSyarahTerj,
      faedah: cleanFaedah,
    };
  }

  // Cuba kaedah Mustakim jika dalam talian
  const missingArab = isPlaceholderOrMissingArab(cleanArab);
  const missingMalay =
    isPlaceholderOrEmptyMalay(cleanTerj) || hasDefectiveOrTruncatedMalay(cleanTerj, cleanArab);
  const direction: TranslationDirection =
    missingArab && missingMalay
      ? 'both'
      : missingArab
      ? 'ms-to-ar'
      : missingMalay
      ? 'ar-to-ms'
      : 'normalize-ms';

  const onlineOk = await verifyRealConnectivity();
  if (onlineOk && Date.now() >= mustakimCooldownUntil) {
    const resp = await invokeKaedahMustakimApi([
      {
        id: input.hadithId,
        moduleId,
        kitabName: input.kitabNama,
        bab: input.bab,
        direction,
        matanArab: cleanArab,
        terjemahan: cleanTerj,
        sanadArab: input.sanadArab,
        sanadTerjemahan: cleanSanadTerj,
        syarahArab: input.syarahArab,
        syarahTerjemahan: cleanSyarahTerj,
      },
    ]);
    const item = resp.ok ? resp.results[0] : undefined;
    if (item) {
      if (item.matanArab && !isPlaceholderOrMissingArab(item.matanArab)) {
        cleanArab = item.matanArab.trim();
      }
      if (item.terjemahan && !isPlaceholderOrEmptyMalay(item.terjemahan)) {
        cleanTerj = normalizeToMalaysianMalayText(item.terjemahan.trim());
      }
      if (item.sanadTerjemahan) {
        cleanSanadTerj = normalizeToMalaysianMalayText(item.sanadTerjemahan.trim());
      }
      if (item.syarahTerjemahan) {
        cleanSyarahTerj = normalizeToMalaysianMalayText(item.syarahTerjemahan.trim());
      }
      if (
        isBidirectionalDoubleCheckValid({
          matanArab: cleanArab,
          terjemahan: cleanTerj,
          sanadTerjemahan: cleanSanadTerj,
          syarahArab: input.syarahArab,
          syarahTerjemahan: cleanSyarahTerj,
        })
      ) {
        const ov: TranslatedHadithOverride = {
          hadithId: input.hadithId,
          moduleId,
          moduleLabel,
          kitabId: input.kitabId,
          noHadith: input.noHadith,
          jilid: input.jilid,
          mukaSurat: input.mukaSurat,
          cacheKey: input.cacheKey,
          bab: input.bab,
          matanArab: cleanArab,
          terjemahan: cleanTerj,
          sanadTerjemahan: cleanSanadTerj,
          syarahTerjemahan: cleanSyarahTerj || undefined,
          faedah: cleanFaedah || cleanSyarahTerj,
          method: 'kaedah Mustakim',
          doubleCheckPassed: true,
          doubleCheckDirection: 'Arab ↔ Melayu',
          updatedAt: new Date().toISOString(),
        };
        const nextOverrides = { ...currentSnapshot.overridesById, [input.hadithId]: ov };
        const nextQueue = currentSnapshot.queue.filter((q) => q.hadithId !== input.hadithId);
        currentSnapshot = {
          ...currentSnapshot,
          queue: nextQueue,
          overridesById: nextOverrides,
          stats: {
            ...currentSnapshot.stats,
            queuedCount: nextQueue.length,
            completedCount: Object.keys(nextOverrides).length,
            doubleCheckPassedCount: Object.values(nextOverrides).filter((o) => o.doubleCheckPassed)
              .length,
            mustakimCount: Object.values(nextOverrides).filter(
              (o) => o.method === 'kaedah Mustakim'
            ).length,
            moduleBreakdown: recomputeModuleBreakdownStats(
              currentSnapshot.stats.moduleBreakdown,
              nextQueue,
              nextOverrides
            ),
          },
        };
        await syncResolvedOverridesToModuleStores([ov]);
        await persistQueueAndOverrides([], [ov], false);
        await removeQueueIdsFromDb([input.hadithId]);
        addLog(
          'success',
          `Semakan Double-Check Arab ↔ Melayu berjaya dilengkapkan melalui kaedah Mustakim bagi ${input.kitabNama} (${input.noHadith}).`
        );
        emitSnapshotUpdate();
        return {
          status: 'mustakim-resolved',
          matanArab: cleanArab,
          terjemahan: cleanTerj,
          sanadTerjemahan: cleanSanadTerj,
          syarahTerjemahan: cleanSyarahTerj,
          faedah: cleanFaedah,
        };
      }
    }
  }

  // Jika luar talian atau belum lengkap: simpan dalam offlineTranslationQueue
  const queuedItem: OfflineTranslationQueueItem = {
    hadithId: input.hadithId,
    moduleId,
    moduleLabel,
    kitabId: input.kitabId,
    kitabNama: input.kitabNama,
    recordType: input.cacheKey ? 'page' : 'hadith',
    noHadith: input.noHadith,
    bab: input.bab,
    jilid: input.jilid,
    mukaSurat: input.mukaSurat,
    cacheKey: input.cacheKey,
    reason: missingArab ? 'missing-arab' : missingMalay ? 'empty-malay' : 'syarah-sync',
    direction,
    matanArab: cleanArab,
    terjemahan: cleanTerj,
    sanadArab: input.sanadArab ?? '',
    sanadTerjemahan: cleanSanadTerj,
    syarahArab: input.syarahArab,
    syarahTerjemahan: cleanSyarahTerj,
    faedah: cleanFaedah,
    attempts: 0,
    status: 'pending',
  };
  const nextQueue = [
    queuedItem,
    ...currentSnapshot.queue.filter((q) => q.hadithId !== input.hadithId),
  ];
  currentSnapshot = {
    ...currentSnapshot,
    queue: nextQueue,
    stats: {
      ...currentSnapshot.stats,
      queuedCount: nextQueue.length,
      moduleBreakdown: recomputeModuleBreakdownStats(
        currentSnapshot.stats.moduleBreakdown,
        nextQueue,
        currentSnapshot.overridesById
      ),
    },
  };
  await persistQueueAndOverrides([queuedItem], [], false);
  addLog(
    'warn',
    `Rekod ${input.kitabNama} (${input.noHadith}) dimasukkan ke barisan luar talian untuk semakan Double-Check & kaedah Mustakim.`
  );
  emitSnapshotUpdate();
  return {
    status: 'queued-offline',
    matanArab: cleanArab,
    terjemahan: cleanTerj,
    sanadTerjemahan: cleanSanadTerj,
    syarahTerjemahan: cleanSyarahTerj,
    faedah: cleanFaedah,
  };
}

// ============================================================================
// KAWALAN PENGGUNA (SAMBUNG, JEDA, SAIZ BATCH) & SANDARAN .JSON
// ============================================================================

export function setTranslationBatchSize(size: number) {
  currentSnapshot = {
    ...currentSnapshot,
    batchSize: clampBatchSize(size),
  };
  saveMetaToLocalStorage();
  emitSnapshotUpdate();
}

export function pauseTranslationProcessing() {
  if (typeof window !== 'undefined' && resumeTimerId !== null) {
    window.clearTimeout(resumeTimerId);
    resumeTimerId = null;
  }
  currentSnapshot = {
    ...currentSnapshot,
    paused: true,
  };
  saveMetaToLocalStorage();
  addLog('info', 'Pemprosesan barisan terjemahan dijeda oleh pengguna.');
  emitSnapshotUpdate();
}

export async function resumeOrProcessNow(
  allHadiths: Hadith[] = latestHadithsRef,
  kitabNameMap: Record<string, string> = kitabNamesRef
): Promise<void> {
  await initializeTranslationQueueStore();
  if (allHadiths.length > 0) latestHadithsRef = allHadiths;
  if (Object.keys(kitabNameMap).length > 0) kitabNamesRef = kitabNameMap;

  mustakimCooldownUntil = 0;
  currentSnapshot = {
    ...currentSnapshot,
    paused: false,
  };
  saveMetaToLocalStorage();
  addLog(
    'info',
    'Memulakan / menyambung pemprosesan batch terjemahan dan semakan Double-Check Arab ↔ Melayu merentas semua modul...'
  );
  emitSnapshotUpdate();

  if (currentSnapshot.queue.length === 0) {
    await scanAndSyncTranslationQueue(latestHadithsRef, kitabNamesRef, false, {
      forceRescan: true,
    });
  }
  await processNextTranslationBatch(latestHadithsRef, kitabNamesRef);
}

export async function runDoubleCheckAuditOnOverrides(): Promise<{
  totalChecked: number;
  passed: number;
  requeued: number;
}> {
  await initializeTranslationQueueStore();
  const nextOverrides: Record<string, TranslatedHadithOverride> = {};
  const requeuedItems: OfflineTranslationQueueItem[] = [];
  let passed = 0;

  for (const ov of Object.values(currentSnapshot.overridesById)) {
    const ok = isBidirectionalDoubleCheckValid({
      matanArab: ov.matanArab,
      terjemahan: ov.terjemahan,
      sanadTerjemahan: ov.sanadTerjemahan,
      syarahTerjemahan: ov.syarahTerjemahan,
    });
    if (ok) {
      nextOverrides[ov.hadithId] = { ...ov, doubleCheckPassed: true };
      passed += 1;
    } else {
      requeuedItems.push({
        hadithId: ov.hadithId,
        moduleId: ov.moduleId ?? 'kitab',
        moduleLabel: ov.moduleLabel ?? MODULE_LABELS[ov.moduleId ?? 'kitab'],
        kitabId: ov.kitabId,
        kitabNama: kitabNamesRef[ov.kitabId] ?? ov.kitabId,
        noHadith: ov.noHadith,
        jilid: ov.jilid,
        mukaSurat: ov.mukaSurat,
        cacheKey: ov.cacheKey,
        bab: ov.bab || 'Semakan Semula Double-Check',
        babMelayu: ov.babMelayu,
        reason: isPlaceholderOrMissingArab(ov.matanArab) ? 'missing-arab' : 'defective-malay',
        direction: isPlaceholderOrMissingArab(ov.matanArab) ? 'ms-to-ar' : 'ar-to-ms',
        matanArab: ov.matanArab ?? '',
        terjemahan: ov.terjemahan ?? '',
        sanadArab: '',
        sanadTerjemahan: ov.sanadTerjemahan ?? '',
        syarahTerjemahan: ov.syarahTerjemahan ?? '',
        faedah: ov.faedah ?? '',
        attempts: 0,
        status: 'pending',
      });
    }
  }

  const existingIds = new Set(currentSnapshot.queue.map((q) => q.hadithId));
  const mergedQueue = [
    ...currentSnapshot.queue,
    ...requeuedItems.filter((item) => !existingIds.has(item.hadithId)),
  ];

  currentSnapshot = {
    ...currentSnapshot,
    queue: mergedQueue,
    overridesById: nextOverrides,
    stats: {
      ...currentSnapshot.stats,
      queuedCount: mergedQueue.length,
      completedCount: Object.keys(nextOverrides).length,
      doubleCheckPassedCount: passed,
      moduleBreakdown: recomputeModuleBreakdownStats(
        currentSnapshot.stats.moduleBreakdown,
        mergedQueue,
        nextOverrides
      ),
    },
  };
  await persistQueueAndOverrides(mergedQueue, Object.values(nextOverrides), true);
  addLog(
    'info',
    `Audit Double-Check Arab ↔ Melayu merentas semua modul selesai: ${passed.toLocaleString('ms-MY')} rekod lulus; ${requeuedItems.length} rekod dikembalikan ke barisan.`
  );
  emitSnapshotUpdate();
  return {
    totalChecked: passed + requeuedItems.length,
    passed,
    requeued: requeuedItems.length,
  };
}

export interface TranslationBackupPayload {
  schema: 'kitab18-translation-backup-v1' | 'kitab18-translation-backup-v2';
  exportedAt: string;
  stats: TranslationQueueSnapshot['stats'];
  translatedRecords: TranslatedHadithOverride[];
  offlineTranslationQueue: OfflineTranslationQueueItem[];
  processLogs: TranslationLogEntry[];
}

export function buildTranslationBackupPayload(): TranslationBackupPayload {
  return {
    schema: 'kitab18-translation-backup-v2',
    exportedAt: new Date().toISOString(),
    stats: currentSnapshot.stats,
    translatedRecords: Object.values(currentSnapshot.overridesById),
    offlineTranslationQueue: currentSnapshot.queue,
    processLogs: currentSnapshot.logs,
  };
}

export async function importTranslationBackupPayload(rawJsonText: string): Promise<{
  restoredTranslated: number;
  restoredQueue: number;
}> {
  await initializeTranslationQueueStore();
  const parsed = JSON.parse(rawJsonText) as Partial<TranslationBackupPayload>;
  const translatedList = Array.isArray(parsed.translatedRecords) ? parsed.translatedRecords : [];
  const queueList = Array.isArray(parsed.offlineTranslationQueue)
    ? parsed.offlineTranslationQueue
    : [];

  const nextOverrides: Record<string, TranslatedHadithOverride> = {
    ...currentSnapshot.overridesById,
  };
  const restoredSubset: TranslatedHadithOverride[] = [];

  for (const rec of translatedList) {
    if (!rec || !rec.hadithId) continue;
    const normalizedTerj = rec.terjemahan
      ? normalizeToMalaysianMalayText(rec.terjemahan)
      : rec.terjemahan;
    const normalizedSanad = rec.sanadTerjemahan
      ? normalizeToMalaysianMalayText(rec.sanadTerjemahan)
      : rec.sanadTerjemahan;
    const normalizedSyarah = rec.syarahTerjemahan
      ? normalizeToMalaysianMalayText(rec.syarahTerjemahan)
      : rec.syarahTerjemahan;

    const cleanOv: TranslatedHadithOverride = {
      ...rec,
      terjemahan: normalizedTerj,
      sanadTerjemahan: normalizedSanad,
      syarahTerjemahan: normalizedSyarah,
      doubleCheckPassed: isBidirectionalDoubleCheckValid({
        matanArab: rec.matanArab,
        terjemahan: normalizedTerj,
        sanadTerjemahan: normalizedSanad,
        syarahTerjemahan: normalizedSyarah,
      }),
    };
    nextOverrides[rec.hadithId] = cleanOv;
    restoredSubset.push(cleanOv);
  }

  const queueMap = new Map<string, OfflineTranslationQueueItem>();
  for (const q of currentSnapshot.queue) {
    if (!nextOverrides[q.hadithId]?.doubleCheckPassed) {
      queueMap.set(q.hadithId, q);
    }
  }
  for (const q of queueList) {
    if (q && q.hadithId && !nextOverrides[q.hadithId]?.doubleCheckPassed) {
      queueMap.set(q.hadithId, q);
    }
  }

  const mergedQueue = Array.from(queueMap.values());
  const ovValues = Object.values(nextOverrides);
  currentSnapshot = {
    ...currentSnapshot,
    queue: mergedQueue,
    overridesById: nextOverrides,
    stats: {
      ...currentSnapshot.stats,
      queuedCount: mergedQueue.length,
      completedCount: ovValues.length,
      doubleCheckPassedCount: ovValues.filter((o) => o.doubleCheckPassed).length,
      mustakimCount: ovValues.filter((o) => o.method === 'kaedah Mustakim').length,
      primaryProtocolCount: ovValues.filter((o) => o.method === 'Protokol Utama').length,
      moduleBreakdown: recomputeModuleBreakdownStats(
        currentSnapshot.stats.moduleBreakdown,
        mergedQueue,
        nextOverrides
      ),
    },
  };

  await syncResolvedOverridesToModuleStores(restoredSubset);
  await persistQueueAndOverrides(mergedQueue, restoredSubset, true);
  emitModuleTranslationsUpdated({});
  addLog(
    'success',
    `Sandaran .json berjaya dipulihkan merentas modul: ${translatedList.length} rekod terjemahan & ${mergedQueue.length} item barisan luar talian disahkan Double-Check.`
  );
  emitSnapshotUpdate();

  return {
    restoredTranslated: translatedList.length,
    restoredQueue: mergedQueue.length,
  };
}

export function getTranslationQueueSnapshot(): TranslationQueueSnapshot {
  return currentSnapshot;
}

export function useTranslationQueueState(): TranslationQueueSnapshot {
  const [snap, setSnap] = useState<TranslationQueueSnapshot>(currentSnapshot);

  useEffect(() => {
    void initializeTranslationQueueStore();
    const handler = () => {
      setSnap({ ...currentSnapshot });
    };
    window.addEventListener(SNAPSHOT_EVENT, handler);
    return () => {
      window.removeEventListener(SNAPSHOT_EVENT, handler);
    };
  }, []);

  return snap;
}
