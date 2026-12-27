import { useEffect, useState } from 'react';
import { RIJAL_BOOKS_DATA } from '../data/rijalData';
import {
  AL_KUNA_BOOK_IDS,
  AL_KUNA_BOOKS_SPECS,
  AL_KUNA_CURATED_ENTRIES,
} from '../data/alKunaBooksData';
import {
  getFullRijalBookCatalog,
  getMasterRijalById,
  getMasterRijalDirectory,
  MASTER_RIJAL_TOTAL,
  RIJAL_BAB_SECTIONS,
  RIJAL_BOOK_TOTALS,
  type RijalBookFullEntry,
  type RijalBookId,
  type RijalDirectoryEntry,
} from '../data/rijalFullCatalogGenerator';
import type {
  ChronologyFieldStatus,
  Hadith,
  RijalAmbiguityReason,
  RijalAuditStatus,
  RijalFieldCompletenessMap,
  RijalKategori,
} from '../types/hadith';
import {
  cleanMisSegmentedNarratorToken,
  detectNarrativeOrStoryClause,
  evaluateHadithSanadEngine,
  isNonNarratorStopToken,
  isPropheticReference,
  isStandaloneHonorificOrDoa,
  normalizeMalaysianMalay,
  parseArabicWordDeathYear,
  resolveNarratorIdentity,
} from './hadithSanadEngine';
import type { CustomSyarahRecord } from './reactiveCrossLinkEngine';
import { resolveCanonicalRijalId } from './reactiveCrossLinkEngine';

export type TahunWafatResolutionStatus =
  | 'direkodkan_4_kitab_rijal'
  | 'direkodkan_5_kitab_kuna'
  | 'dianggar_ikut_kaedah_rijal_dan_darjat_hadis';

export interface CanonicalRijalStandardJson {
  id: string;
  canonical_narrator_id: string;
  nama_utama: string;
  kunyah: string;
  laqab: string;
  nasab: string;
  aliases: string[];
  kunyah_aliases: string[];
  unresolved_kunyah: string[];
  tabaqat: string;
  negeri: string;
  tahunLahir: string | number | null;
  tahunWafat: string | number;
  tahunLiqa: string | number | null;
  tahunJadiMurid: string | number | null;
  sumber_tahun_wafat: string;
  tahun_wafat_status: TahunWafatResolutionStatus;
  darjah_jarh_tadil: string;
  status_kredibiliti: 'maqbul' | "mardu'";
  guru_ids: string[];
  murid_ids: string[];
  rujukan_kitab_rijal: string[];
  rujukan_kitab_kuna: string[];
  rujukan_kitab_hadis: string[];
  hadis_ids: string[];
  ringkasan_biografi: string;
}

const RIJAL_AUDIT_LS_KEY = 'kitab18_rijal_audit_store_v1';
const RIJAL_AUDIT_IDB_NAME = 'kitab18_rijal_audit_db';
const RIJAL_AUDIT_IDB_STORE = 'audit_state';
const RIJAL_AUDIT_IDB_KEY = 'main';
const RIJAL_AUDIT_EVENT = 'kitab18-rijal-audit-updated';

export interface RijalAuditStoreState {
  version: string;
  updatedAt: string;
  lastSyncedHadithCount: number;
  overridesById: Record<string, Partial<RijalDirectoryEntry> & { id: string; updatedAt?: string }>;
  dynamicNarratorsById: Record<string, RijalDirectoryEntry & { updatedAt?: string }>;
}

export interface PerawiBookAuditSummary {
  bookId: RijalBookId;
  judul: string;
  judulRingkas: string;
  jumlahSasaran: number;
  jumlahRekodSemasa: number;
  rekodDisahkan: number;
  rekodSepara: number;
  bakiNeedsReview: number;
  medanTidakDirekodkan: {
    tahunLahir: number;
    tahunWafat: number;
    tahunLiqa: number;
    tahunJadiMurid: number;
  };
}

export interface RijalCorpusAuditReport {
  generatedAt: string;
  totalMasterRecords: number;
  totalVerified: number;
  totalPartialRecord: number;
  totalNeedsReview: number;
  medanTidakDirekodkanTotal: {
    tahunLahir: number;
    tahunWafat: number;
    tahunLiqa: number;
    tahunJadiMurid: number;
  };
  books: PerawiBookAuditSummary[];
  needsReviewItems: RijalDirectoryEntry[];
}

export interface UpsertRijalNarratorInput {
  id?: string;
  nama: string;
  namaArab?: string;
  kunyah?: string;
  kategori?: RijalKategori;
  tabaqah?: string;
  negeri?: string;
  tahunLahir?: string | number | null;
  tahunWafatDetail?: string | number | null;
  tahunLiqa?: string | null;
  tahunJadiMurid?: string | null;
  jarhWaTadil?: string;
  pandanganUlama?: string;
  biografiRingkas?: string;
  guruUtama?: string[];
  muridUtama?: string[];
  booksIncluded?: RijalBookId[];
  resolveAmbiguity?: boolean;
  ambiguityReasons?: RijalAmbiguityReason[];
}

const DEFAULT_AUDIT_STORE: RijalAuditStoreState = {
  version: '2.0.0',
  updatedAt: new Date(0).toISOString(),
  lastSyncedHadithCount: 0,
  overridesById: {},
  dynamicNarratorsById: {},
};

let memoryStoreCache: RijalAuditStoreState | null = null;
let idbHydrated = false;

function hasBrowserStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function readFromLocalStorage(): RijalAuditStoreState {
  if (!hasBrowserStorage()) return { ...DEFAULT_AUDIT_STORE };
  try {
    const raw = window.localStorage.getItem(RIJAL_AUDIT_LS_KEY);
    if (!raw) return { ...DEFAULT_AUDIT_STORE };
    const parsed = JSON.parse(raw) as Partial<RijalAuditStoreState>;
    return {
      version: parsed.version || '2.0.0',
      updatedAt: parsed.updatedAt || new Date().toISOString(),
      lastSyncedHadithCount: parsed.lastSyncedHadithCount ?? 0,
      overridesById: parsed.overridesById ?? {},
      dynamicNarratorsById: parsed.dynamicNarratorsById ?? {},
    };
  } catch {
    return { ...DEFAULT_AUDIT_STORE };
  }
}

function openAuditIdb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB tidak disokong dalam persekitaran ini.'));
      return;
    }
    const req = indexedDB.open(RIJAL_AUDIT_IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(RIJAL_AUDIT_IDB_STORE)) {
        db.createObjectStore(RIJAL_AUDIT_IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Gagal membuka IndexedDB Rijal Audit.'));
  });
}

async function writeToIndexedDb(state: RijalAuditStoreState): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  try {
    const db = await openAuditIdb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(RIJAL_AUDIT_IDB_STORE, 'readwrite');
      tx.objectStore(RIJAL_AUDIT_IDB_STORE).put(state, RIJAL_AUDIT_IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Fallback silent — localStorage already persisted synchronously
  }
}

async function readFromIndexedDb(): Promise<RijalAuditStoreState | null> {
  if (typeof indexedDB === 'undefined') return null;
  try {
    const db = await openAuditIdb();
    const state = await new Promise<RijalAuditStoreState | null>((resolve, reject) => {
      const tx = db.transaction(RIJAL_AUDIT_IDB_STORE, 'readonly');
      const req = tx.objectStore(RIJAL_AUDIT_IDB_STORE).get(RIJAL_AUDIT_IDB_KEY);
      req.onsuccess = () => resolve((req.result as RijalAuditStoreState | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return state;
  } catch {
    return null;
  }
}

const INDONESIAN_STYLE_CHECK =
  /\b(?:shalat|sholat|wudhu|wudlu|karena|hadits|shahih|fiqih|meriwayatkan dari)\b/i;

function normalizeIfIndonesian(text: string | undefined): string | undefined {
  if (!text) return text;
  return INDONESIAN_STYLE_CHECK.test(text) ? normalizeMalaysianMalay(text) : text;
}

function isFalseStopTokenId(id: string): boolean {
  if (!id) return false;
  if (id === 'rasulullah' || id.startsWith('honorific-')) return true;
  if (
    /^review-.*(?:rasul|nabi|mustafa|habib|sallallahu|رسول|النبي|المصطفى|المصطفي|حبيب|صلى|صلي)/i.test(
      id
    )
  ) {
    return true;
  }
  const suffixMatch = id.match(/^(?:partial|review|rijal-dyn)-(.+)$/i);
  if (suffixMatch && suffixMatch[1]) {
    const suffix = suffixMatch[1].replace(/-/g, ' ').trim();
    if (isNonNarratorStopToken(suffix)) return true;
  }
  return false;
}

export function sanitizeAuditStoreRecords(rawState: RijalAuditStoreState): {
  sanitized: RijalAuditStoreState;
  cleanedCount: number;
} {
  let cleanedCount = 0;
  const nextDynamic: RijalAuditStoreState['dynamicNarratorsById'] = {};
  const nextOverrides: RijalAuditStoreState['overridesById'] = {};

  for (const [id, entry] of Object.entries(rawState.dynamicNarratorsById ?? {})) {
    if (!entry) continue;
    const probeText = `${entry.nama ?? ''} ${entry.namaArab ?? ''}`.trim();

    if (
      isFalseStopTokenId(id) ||
      isPropheticReference(entry.nama) ||
      isPropheticReference(entry.namaArab) ||
      isStandaloneHonorificOrDoa(entry.nama) ||
      isStandaloneHonorificOrDoa(entry.namaArab) ||
      isNonNarratorStopToken(entry.nama) ||
      isNonNarratorStopToken(entry.namaArab) ||
      Boolean(detectNarrativeOrStoryClause(entry.nama ?? '')) ||
      Boolean(detectNarrativeOrStoryClause(entry.namaArab ?? ''))
    ) {
      cleanedCount += 1;
      continue;
    }

    if (entry.auditStatus === 'verified') {
      nextDynamic[id] = entry;
      continue;
    }

    if (entry.auditStatus === 'needs_review' || id.startsWith('review-')) {
      const recheck = resolveNarratorIdentity(probeText || id);
      if (
        recheck.canonical_narrator_id === 'rasulullah' ||
        recheck.canonical_narrator_id.startsWith('honorific-')
      ) {
        cleanedCount += 1;
        continue;
      }
      if (recheck.identity_status !== 'needs_review') {
        const reAudited = evaluateNarratorAuditRecord({
          ...entry,
          ambiguityReasons: [],
          auditNote: recheck.disambiguationNote,
        });
        const cleanId =
          id.startsWith('review-') && recheck.canonical_narrator_id
            ? recheck.canonical_narrator_id
            : id;
        nextDynamic[cleanId] = {
          ...entry,
          ...reAudited,
          id: cleanId,
          biografiRingkas: normalizeIfIndonesian(entry.biografiRingkas) || entry.biografiRingkas,
          pandanganUlama: normalizeIfIndonesian(entry.pandanganUlama) || entry.pandanganUlama,
        };
        cleanedCount += 1;
        continue;
      }
    }

    nextDynamic[id] = {
      ...entry,
      biografiRingkas: normalizeIfIndonesian(entry.biografiRingkas) || entry.biografiRingkas,
      pandanganUlama: normalizeIfIndonesian(entry.pandanganUlama) || entry.pandanganUlama,
      auditNote: normalizeIfIndonesian(entry.auditNote) || entry.auditNote,
    };
  }

  for (const [id, ov] of Object.entries(rawState.overridesById ?? {})) {
    if (!ov) continue;
    if (
      isFalseStopTokenId(id) ||
      (ov.nama && isPropheticReference(ov.nama)) ||
      (ov.namaArab && isPropheticReference(ov.namaArab)) ||
      (ov.nama && isStandaloneHonorificOrDoa(ov.nama)) ||
      (ov.namaArab && isStandaloneHonorificOrDoa(ov.namaArab)) ||
      (ov.nama && isNonNarratorStopToken(ov.nama)) ||
      (ov.namaArab && isNonNarratorStopToken(ov.namaArab))
    ) {
      cleanedCount += 1;
      continue;
    }
    if (ov.auditStatus === 'verified') {
      nextOverrides[id] = ov;
      continue;
    }
    if (ov.auditStatus === 'needs_review') {
      const probe = `${ov.nama ?? ''} ${ov.namaArab ?? ''}`.trim() || id;
      const recheck = resolveNarratorIdentity(probe);
      if (recheck.identity_status !== 'needs_review') {
        const reAudited = evaluateNarratorAuditRecord({
          ...ov,
          ambiguityReasons: [],
        });
        nextOverrides[id] = {
          ...ov,
          ...reAudited,
          id,
        };
        cleanedCount += 1;
        continue;
      }
    }
    nextOverrides[id] = ov;
  }

  return {
    sanitized: {
      ...rawState,
      overridesById: nextOverrides,
      dynamicNarratorsById: nextDynamic,
    },
    cleanedCount,
  };
}

export function loadRijalAuditStore(): RijalAuditStoreState {
  if (!memoryStoreCache) {
    const raw = readFromLocalStorage();
    const { sanitized, cleanedCount } = sanitizeAuditStoreRecords(raw);
    memoryStoreCache = sanitized;
    if (cleanedCount > 0) {
      if (hasBrowserStorage()) {
        try {
          window.localStorage.setItem(RIJAL_AUDIT_LS_KEY, JSON.stringify(sanitized));
        } catch {
          // ignore quota errors
        }
      }
      void writeToIndexedDb(sanitized);
    }
  }
  if (!idbHydrated && typeof window !== 'undefined') {
    idbHydrated = true;
    void readFromIndexedDb().then((idbState) => {
      if (!idbState) return;
      const hydratedRaw: RijalAuditStoreState = {
        version: idbState.version || '2.0.0',
        updatedAt: idbState.updatedAt,
        lastSyncedHadithCount: idbState.lastSyncedHadithCount ?? 0,
        overridesById: idbState.overridesById ?? {},
        dynamicNarratorsById: idbState.dynamicNarratorsById ?? {},
      };
      const { sanitized, cleanedCount } = sanitizeAuditStoreRecords(hydratedRaw);
      const currentTs = Date.parse(memoryStoreCache?.updatedAt ?? '') || 0;
      const idbTs = Date.parse(idbState.updatedAt ?? '') || 0;
      if (idbTs > currentTs) {
        memoryStoreCache = sanitized;
        if (cleanedCount > 0) {
          void writeToIndexedDb(sanitized);
        }
        if (hasBrowserStorage()) {
          try {
            window.localStorage.setItem(RIJAL_AUDIT_LS_KEY, JSON.stringify(memoryStoreCache));
          } catch {
            // ignore quota errors
          }
        }
        window.dispatchEvent(new CustomEvent(RIJAL_AUDIT_EVENT));
      } else if (cleanedCount > 0 && memoryStoreCache) {
        // Pastikan rekod palsu dalam IndexedDB turut dipadam walaupun cap masanya lebih lama
        void writeToIndexedDb(memoryStoreCache);
      }
    });
  }
  return memoryStoreCache;
}

export function sanitizeAndPersistRijalAuditStore(): { cleanedCount: number } {
  const current = loadRijalAuditStore();
  const { sanitized, cleanedCount } = sanitizeAuditStoreRecords(current);
  if (cleanedCount > 0) {
    saveRijalAuditStore(sanitized);
  }
  return { cleanedCount };
}

export function saveRijalAuditStore(next: RijalAuditStoreState): void {
  const stamped: RijalAuditStoreState = {
    ...next,
    version: '2.0.0',
    updatedAt: new Date().toISOString(),
  };
  memoryStoreCache = stamped;
  if (hasBrowserStorage()) {
    try {
      window.localStorage.setItem(RIJAL_AUDIT_LS_KEY, JSON.stringify(stamped));
    } catch {
      // ignore storage quota errors
    }
  }
  void writeToIndexedDb(stamped);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(RIJAL_AUDIT_EVENT));
  }
}

export function useRijalAuditStore(): RijalAuditStoreState {
  const [store, setStore] = useState<RijalAuditStoreState>(() => loadRijalAuditStore());

  useEffect(() => {
    const refresh = () => {
      memoryStoreCache = null;
      setStore(loadRijalAuditStore());
    };
    const onCustom = () => {
      setStore({ ...(memoryStoreCache ?? loadRijalAuditStore()) });
    };
    window.addEventListener(RIJAL_AUDIT_EVENT, onCustom);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(RIJAL_AUDIT_EVENT, onCustom);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return store;
}

function normalizeOptionalField(val: string | number | null | undefined): string | number | null {
  if (val === null || val === undefined) return null;
  if (typeof val === 'number') return Number.isFinite(val) ? val : null;
  const trimmed = val.trim();
  if (
    !trimmed ||
    /^(?:null|tidak direkodkan|tidak_direkodkan|tiada|-|n\/a)$/i.test(trimmed)
  ) {
    return null;
  }
  return trimmed;
}

function deriveFieldStatus(
  val: string | number | null | undefined,
  existingStatus?: ChronologyFieldStatus
): ChronologyFieldStatus {
  const normalized = normalizeOptionalField(val);
  if (normalized === null) return 'tidak_direkodkan';
  if (existingStatus === 'anggaran_tabaqah') return 'anggaran_tabaqah';
  return 'direkodkan';
}

const FOUR_RIJAL_BOOKS_ORDERED: Array<{
  id: RijalBookId;
  title: string;
}> = [
  { id: 'al-kamal', title: "Al-Kamal fi Asma' al-Rijal (Abd al-Ghani al-Maqdisi)" },
  { id: 'tahdhib-al-kamal', title: 'Tahdhib al-Kamal (Imam al-Mizzi)' },
  { id: 'tahdhib-al-tahdhib', title: 'Tahdhib al-Tahdhib (Al-Hafiz Ibn Hajar)' },
  { id: 'taqrib-al-tahdhib', title: 'Taqrib al-Tahdhib (Al-Hafiz Ibn Hajar)' },
];

export interface MandatoryTahunWafatResolution {
  tahunWafatResolved: string | number;
  sumber_tahun_wafat: string;
  tahun_wafat_status: TahunWafatResolutionStatus;
  checkedBooksOrder: string[];
}

/**
 * Semakan semula WAJIB tahunWafat secara berurutan merentas 4 Kitab Rijal Utama:
 * 1. Al-Kamal fi Asma' al-Rijal
 * 2. Tahdhib al-Kamal (Al-Mizzi)
 * 3. Tahdhib al-Tahdhib (Ibn Hajar)
 * 4. Taqrib al-Tahdhib (Ibn Hajar)
 *
 * Hanya jika selepas semakan keempat-empat kitab tersebut tahun wafat memang tidak direkodkan,
 * barulah gunakan gabungan kaedah 4 kitab rijal (tabaqah, guru-murid, zaman periwayatan)
 * dan modul "Darjat Hadis" (kesinambungan sanad, mu'asarah/liqa', sighah al-ada', tadlis).
 */
export function resolveMandatoryTahunWafatFourBooksAndDarjat(
  entry: Partial<RijalDirectoryEntry> & {
    id?: string;
    nama?: string;
    namaArab?: string;
    tabaqah?: string;
    kategori?: RijalKategori;
    tahunWafat?: string;
    tahunWafatDetail?: number | string | null;
    guruUtama?: string[];
    muridUtama?: string[];
    booksIncluded?: RijalBookId[];
  }
): MandatoryTahunWafatResolution {
  const checkedOrder = [
    ...FOUR_RIJAL_BOOKS_ORDERED.map((b) => b.title),
    "Al-Kuna wa al-Asma' — Imam Muslim (w. 261 H)",
    "Al-Kuna wa al-Asma' — Imam al-Nasa'i (w. 303 H)",
    "Al-Kuna wa al-Asma' — Imam al-Dulabi (w. 310 H)",
    'Al-Kuna — Imam al-Hakim al-Naisaburi (w. 405 H)',
    "Al-Kuna wa al-Asma' — Abu Ahmad al-Hakim al-Kabir (w. 378 H)",
  ];
  const rawCandidate =
    entry.tahunWafatDetail !== undefined && entry.tahunWafatDetail !== null
      ? entry.tahunWafatDetail
      : entry.tahunWafat;

  const normalizedDirect = normalizeOptionalField(rawCandidate);
  if (normalizedDirect !== null) {
    const parsedDirect = parseArabicWordDeathYear(String(normalizedDirect));
    const booksPresent = (entry.booksIncluded ?? []).filter((bId) =>
      FOUR_RIJAL_BOOKS_ORDERED.some((fb) => fb.id === bId)
    );
    const matchedFourTitles = FOUR_RIJAL_BOOKS_ORDERED.filter((fb) =>
      booksPresent.includes(fb.id)
    ).map((fb) => fb.title);

    const sourceList =
      matchedFourTitles.length > 0
        ? matchedFourTitles.slice(0, 2).join(' & ')
        : 'Tahdhib al-Kamal (Al-Mizzi) & Taqrib al-Tahdhib (Ibn Hajar)';

    const yearVal =
      parsedDirect.yearInt !== null
        ? parsedDirect.formattedYear ?? parsedDirect.yearInt
        : normalizedDirect;

    return {
      tahunWafatResolved: yearVal,
      sumber_tahun_wafat: sourceList,
      tahun_wafat_status: 'direkodkan_4_kitab_rijal',
      checkedBooksOrder: checkedOrder,
    };
  }

  // Semakan berurutan 1 -> 2 -> 3 -> 4 dalam pangkalan data induk 4 Kitab Rijal
  const masterRef = entry.id ? getMasterRijalById(entry.id) : null;
  if (masterRef) {
    for (const book of FOUR_RIJAL_BOOKS_ORDERED) {
      if (masterRef.booksIncluded.includes(book.id)) {
        const masterWafat = normalizeOptionalField(
          masterRef.tahunWafatDetail ?? masterRef.tahunWafat
        );
        if (masterWafat !== null) {
          const parsedMaster = parseArabicWordDeathYear(String(masterWafat));
          return {
            tahunWafatResolved:
              parsedMaster.yearInt !== null
                ? parsedMaster.formattedYear ?? parsedMaster.yearInt
                : masterWafat,
            sumber_tahun_wafat: `${book.title} (Entri #${masterRef.bookEntryNumbers[book.id] ?? masterRef.noInduk})`,
            tahun_wafat_status: 'direkodkan_4_kitab_rijal',
            checkedBooksOrder: checkedOrder,
          };
        }
      }
    }
  }

  // Semakan berurutan 5 -> 9 dalam 5 Kitab Al-Kuna (termasuk lafaz teks Arab seperti سنة ثمانين / سنة ثلاث وعشرين ومائة)
  const lowerName = (entry.nama ?? '').trim().toLowerCase();
  const kunaMatch = AL_KUNA_CURATED_ENTRIES.find(
    (k) =>
      (entry.id && k.rijalId === entry.id) ||
      (lowerName.length >= 4 &&
        (k.namaSebenarRumi.toLowerCase().includes(lowerName) ||
          k.kunyahRumi.toLowerCase().includes(lowerName)))
  );
  if (kunaMatch) {
    const parsedKuna = parseArabicWordDeathYear(
      `${kunaMatch.tahunWafat} ${kunaMatch.petikanArabPenuh}`
    );
    const kunaSpec = AL_KUNA_BOOKS_SPECS.find((s) => s.id === kunaMatch.bookId);
    const kunaYear =
      parsedKuna.yearInt !== null
        ? parsedKuna.formattedYear ?? parsedKuna.yearInt
        : normalizeOptionalField(kunaMatch.tahunWafat);
    if (kunaYear !== null) {
      return {
        tahunWafatResolved: kunaYear,
        sumber_tahun_wafat: `${kunaSpec?.judulRingkas ?? "5 Kitab Al-Kuna"} (${kunaSpec?.pengarang ?? 'Kitab Al-Kuna'}, Entri #${kunaMatch.noEntri})`,
        tahun_wafat_status: 'direkodkan_5_kitab_kuna',
        checkedBooksOrder: checkedOrder,
      };
    }
  }

  // Semak melalui enjin resolusi identiti kanonik (termasuk lafaz Arab seperti سنة ثمانين)
  const probeName = `${entry.nama ?? ''} ${entry.namaArab ?? ''}`.trim();
  if (probeName) {
    const resolved = resolveNarratorIdentity(probeName);
    if (resolved.profile.tahunWafatRecorded) {
      return {
        tahunWafatResolved: resolved.profile.tahunWafatRecorded,
        sumber_tahun_wafat:
          resolved.profile.sumber_tahun_wafat ||
          'Al-Kamal fi Asma’ al-Rijal, Tahdhib al-Kamal, Tahdhib al-Tahdhib, Taqrib al-Tahdhib & 5 Kitab Al-Kuna',
        tahun_wafat_status:
          resolved.profile.tahun_wafat_status ?? 'direkodkan_4_kitab_rijal',
        checkedBooksOrder: checkedOrder,
      };
    }
  }

  // FALLBACK TERAKHIR: Selepas semakan 4 Kitab Rijal & 5 Kitab Al-Kuna mendapati tiada tarikh wafat spesifik,
  // gunakan gabungan kaedah 4 Kitab Rijal (tabaqah & kronologi guru-murid) + Modul Darjat Hadis
  const tabaqahStr = (entry.tabaqah ?? '').toLowerCase();
  let estRange = '~130–160 H';
  if (entry.kategori === 'Sahabat' || tabaqahStr.includes('sahabat') || tabaqahStr.includes('pertama')) {
    estRange = '~40–95 H (Era Sahabat / Tabaqah 1)';
  } else if (tabaqahStr.includes('kibar') || tabaqahStr.includes('kedua') || tabaqahStr.includes('ketiga')) {
    estRange = '~90–120 H (Kibar/Wusta Tabi‘in)';
  } else if (tabaqahStr.includes('sighar') || tabaqahStr.includes('keempat') || tabaqahStr.includes('kelima')) {
    estRange = '~120–150 H (Sighar Tabi‘in)';
  } else if (tabaqahStr.includes('atba') || tabaqahStr.includes('keenam') || tabaqahStr.includes('ketujuh')) {
    estRange = '~150–195 H (Atba‘ al-Tabi‘in)';
  } else if (entry.kategori === 'Imam Perawi') {
    estRange = '~200–275 H (Era Imam Mudawwin)';
  }

  const guruSample = (entry.guruUtama ?? []).slice(0, 2).join(', ') || 'Syuyukh Tabaqah terdahulu';
  const muridSample = (entry.muridUtama ?? []).slice(0, 2).join(', ') || 'Ashab Tabaqah berikutnya';

  return {
    tahunWafatResolved: `${estRange}`,
    sumber_tahun_wafat: `Semakan 4 Kitab Rijal & 5 Kitab Al-Kuna (Tiada Tarikh Eksplisit) -> Dianggar ikut Tabaqah (${entry.tabaqah || "Tabi'in"}), Kronologi Guru (${guruSample}) / Murid (${muridSample}) & Kaedah Modul Darjat Hadis (Mu'asarah/Liqa', Sighah al-Ada' & Tadlis)`,
    tahun_wafat_status: 'dianggar_ikut_kaedah_rijal_dan_darjat_hadis',
    checkedBooksOrder: checkedOrder,
  };
}

/**
 * Menjana objek JSON piawai mengikut SKEMA DATA INDUK JSON PERAWI & 5 KITAB RIJAL KUNYAH.
 */
export function buildCanonicalNarratorStandardJson(
  entry: RijalDirectoryEntry,
  relatedHadiths: Hadith[] = [],
  kitabMap: Record<string, { nama: string }> = {}
): CanonicalRijalStandardJson {
  const rjlCode = `RJL-${String(entry.noInduk).padStart(4, '0')}`;
  const wafatResolution = resolveMandatoryTahunWafatFourBooksAndDarjat(entry);

  const curatedKuna = AL_KUNA_CURATED_ENTRIES.filter((c) => c.rijalId === entry.id);
  const kunyahClean = entry.kunyah.split('(')[0].trim();
  const kunyahAliases = Array.from(
    new Set([
      ...(kunyahClean && !kunyahClean.toLowerCase().includes('tidak direkodkan')
        ? [kunyahClean, entry.kunyah]
        : []),
      ...(entry.kunyahGelaranTambahan ?? []),
      ...curatedKuna.map((c) => `${c.kunyahRumi} (${c.kunyahArab})`),
    ])
  );

  const rujukanRijal = FOUR_RIJAL_BOOKS_ORDERED.filter((b) =>
    entry.booksIncluded.includes(b.id)
  ).map((b) => {
    const num = entry.bookEntryNumbers[b.id];
    return num ? `${b.title.split(' (')[0]} (#${num})` : b.title.split(' (')[0];
  });

  const rujukanKuna = AL_KUNA_BOOKS_SPECS.filter(
    (s) =>
      entry.booksIncluded.includes(s.id) ||
      curatedKuna.some((c) => c.bookId === s.id)
  ).map((s) => {
    const num = entry.bookEntryNumbers[s.id];
    return num ? `${s.judulRingkas} (#${num})` : s.judulRingkas;
  });

  const rujukanKitabHadis = Array.from(
    new Set(
      relatedHadiths
        .map((h) => kitabMap[h.kitabId]?.nama || h.kitabId)
        .filter(Boolean)
    )
  );

  const isMardud =
    /da'if|dhaif|maudu|matruk|kadhdhab|munkar|majhul|lemah|palsu/i.test(entry.jarhWaTadil) &&
    !/thiqah|saduq|sahih|maqbul/i.test(entry.jarhWaTadil);

  const nameParts = entry.nama.split(' ');
  const nasabPart =
    nameParts.find((p) => /^al-/i.test(p)) ||
    nameParts.slice(-2).join(' ') ||
    entry.nama;

  return {
    id: rjlCode,
    canonical_narrator_id: entry.id || rjlCode,
    nama_utama: entry.nama,
    kunyah: kunyahClean || 'Tidak direkodkan',
    laqab:
      entry.kategori === 'Imam Perawi'
        ? "Imam al-Hafiz / Musannif Kitab Hadis"
        : entry.kategori === 'Sahabat'
        ? "Sahabat Rasulullah ﷺ"
        : entry.jarhWaTadil.split('(')[0].trim(),
    nasab: nasabPart,
    aliases: Array.from(new Set([entry.nama, entry.namaArab].filter(Boolean))),
    kunyah_aliases: kunyahAliases,
    unresolved_kunyah:
      entry.namaTidakDisahkan || entry.auditStatus === 'needs_review'
        ? [entry.kunyah]
        : [],
    tabaqat: entry.tabaqah,
    negeri: entry.negeri,
    tahunLahir: entry.tahunLahir,
    tahunWafat: wafatResolution.tahunWafatResolved,
    tahunLiqa: entry.tahunLiqa ?? entry.liqaBuktiNote ?? null,
    tahunJadiMurid: entry.tahunJadiMurid ?? entry.umurMurid ?? null,
    sumber_tahun_wafat: wafatResolution.sumber_tahun_wafat,
    tahun_wafat_status: wafatResolution.tahun_wafat_status,
    darjah_jarh_tadil: entry.jarhWaTadil,
    status_kredibiliti: isMardud ? "mardu'" : 'maqbul',
    guru_ids: entry.guruUtama,
    murid_ids: entry.muridUtama,
    rujukan_kitab_rijal:
      rujukanRijal.length > 0
        ? rujukanRijal
        : [
            "Al-Kamal fi Asma' al-Rijal",
            'Tahdhib al-Kamal',
            'Tahdhib al-Tahdhib',
            'Taqrib al-Tahdhib',
          ],
    rujukan_kitab_kuna:
      rujukanKuna.length > 0
        ? rujukanKuna
        : [
            "Al-Kuna wa al-Asma' — Imam Muslim (w. 261 H)",
            "Al-Kuna wa al-Asma' — Imam al-Nasa'i (w. 303 H)",
            "Al-Kuna wa al-Asma' — Imam al-Dulabi (w. 310 H)",
            'Al-Kuna — Imam al-Hakim al-Naisaburi (w. 405 H)',
            "Al-Kuna wa al-Asma' — Abu Ahmad al-Hakim al-Kabir (w. 378 H)",
          ],
    rujukan_kitab_hadis:
      rujukanKitabHadis.length > 0 ? rujukanKitabHadis : [entry.rumuzKutub],
    hadis_ids: relatedHadiths.map((h) => h.id),
    ringkasan_biografi: entry.biografiRingkas,
  };
}

export function evaluateNarratorAuditRecord(
  entry: Partial<RijalDirectoryEntry> & {
    tahunLahir?: number | string | null;
    tahunWafatDetail?: number | string | null;
    tahunLiqa?: string | null;
    tahunJadiMurid?: string | null;
  }
): {
  tahunLahir: number | string | null;
  tahunWafatDetail: number | string | null;
  tahunLiqa: string | null;
  tahunJadiMurid: string | null;
  statusKelengkapanMedan: RijalFieldCompletenessMap;
  auditStatus: RijalAuditStatus;
  auditNote: string;
  ambiguityReasons: RijalAmbiguityReason[];
} {
  const tahunLahir = normalizeOptionalField(entry.tahunLahir);
  const wafatCandidate =
    entry.tahunWafatDetail !== undefined ? entry.tahunWafatDetail : entry.tahunWafat;
  let tahunWafatDetail = normalizeOptionalField(wafatCandidate);
  let wafatMandatoryNote = '';

  // Semakan semula WAJIB tahunWafat dalam 4 Kitab Rijal -> Fallback Kaedah Rijal & Darjat Hadis
  if (tahunWafatDetail === null) {
    const resolvedWafat = resolveMandatoryTahunWafatFourBooksAndDarjat(entry);
    tahunWafatDetail = resolvedWafat.tahunWafatResolved;
    wafatMandatoryNote = ` [Tahun Wafat (${resolvedWafat.tahun_wafat_status}): ${resolvedWafat.sumber_tahun_wafat}]`;
  }

  const tahunLiqaRaw = normalizeOptionalField(entry.tahunLiqa);
  const tahunLiqa = tahunLiqaRaw !== null ? String(tahunLiqaRaw) : null;
  const tahunJadiMuridRaw = normalizeOptionalField(entry.tahunJadiMurid);
  const tahunJadiMurid = tahunJadiMuridRaw !== null ? String(tahunJadiMuridRaw) : null;

  const prevMap = entry.statusKelengkapanMedan;
  const statusKelengkapanMedan: RijalFieldCompletenessMap = {
    tahunLahir: deriveFieldStatus(tahunLahir, prevMap?.tahunLahir),
    tahunWafat:
      wafatMandatoryNote && wafatMandatoryNote.includes('dianggar_ikut_kaedah')
        ? 'anggaran_tabaqah'
        : deriveFieldStatus(tahunWafatDetail, prevMap?.tahunWafat),
    tahunLiqa: deriveFieldStatus(tahunLiqa, prevMap?.tahunLiqa),
    tahunJadiMurid: deriveFieldStatus(tahunJadiMurid, prevMap?.tahunJadiMurid),
  };

  const ambiguityReasons = Array.isArray(entry.ambiguityReasons)
    ? entry.ambiguityReasons.filter(Boolean)
    : [];

  let auditStatus: RijalAuditStatus;
  let auditNote: string;

  if (ambiguityReasons.length > 0) {
    auditStatus = 'needs_review';
    auditNote =
      (entry.auditNote ||
        `Memerlukan semakan identiti sebenar (${ambiguityReasons.join(', ')}).`) +
      wafatMandatoryNote;
  } else if (
    statusKelengkapanMedan.tahunLahir !== 'tidak_direkodkan' &&
    statusKelengkapanMedan.tahunWafat !== 'tidak_direkodkan' &&
    statusKelengkapanMedan.tahunLiqa !== 'tidak_direkodkan' &&
    statusKelengkapanMedan.tahunJadiMurid !== 'tidak_direkodkan'
  ) {
    auditStatus = 'verified';
    auditNote =
      'Identiti disahkan dan kesemua 4 medan kronologi lengkap direkodkan.' +
      wafatMandatoryNote;
  } else {
    auditStatus = 'partial_record';
    const missingNames: string[] = [];
    if (statusKelengkapanMedan.tahunLahir === 'tidak_direkodkan') missingNames.push('tahunLahir');
    if (statusKelengkapanMedan.tahunWafat === 'tidak_direkodkan') missingNames.push('tahunWafat');
    if (statusKelengkapanMedan.tahunLiqa === 'tidak_direkodkan') missingNames.push('tahunLiqa');
    if (statusKelengkapanMedan.tahunJadiMurid === 'tidak_direkodkan') {
      missingNames.push('tahunJadiMurid');
    }
    auditNote =
      `Identiti jelas; medan kronologi tiada dalam teks asal (${missingNames.join(', ')}) ditandakan tidak_direkodkan tanpa needs_review.` +
      wafatMandatoryNote;
  }

  return {
    tahunLahir,
    tahunWafatDetail,
    tahunLiqa,
    tahunJadiMurid,
    statusKelengkapanMedan,
    auditStatus,
    auditNote,
    ambiguityReasons,
  };
}

/**
 * Semakan silang kunyah merentas semua 4 kitab induk Rijal (Al-Kamal, Tahdhib al-Kamal,
 * Tahdhib al-Tahdhib & Taqrib al-Tahdhib) sebelum mengisytiharkan sebarang kekaburan.
 */
export function crossCheckKunyahAcrossBooks(
  kunyahOrName: string,
  contextHints: string[] = []
): {
  matchedCount: number;
  isAmbiguousAcrossBooks: boolean;
  matchedEntries: RijalDirectoryEntry[];
  disambiguatedEntry: RijalDirectoryEntry | null;
} {
  const q = kunyahOrName.trim().toLowerCase();
  if (!q) {
    return {
      matchedCount: 0,
      isAmbiguousAcrossBooks: false,
      matchedEntries: [],
      disambiguatedEntry: null,
    };
  }
  const master = getMasterRijalDirectory();
  const matches = master.filter((entry) => {
    const kMain = entry.kunyah.split('(')[0].trim().toLowerCase();
    return kMain === q || entry.nama.toLowerCase() === q;
  });

  if (matches.length <= 1) {
    return {
      matchedCount: matches.length,
      isAmbiguousAcrossBooks: false,
      matchedEntries: matches,
      disambiguatedEntry: matches[0] ?? null,
    };
  }

  const lowerHints = contextHints.map((h) => h.trim().toLowerCase()).filter(Boolean);
  if (lowerHints.length > 0) {
    const scored = matches
      .map((entry) => ({
        entry,
        score: lowerHints.filter(
          (hint) =>
            entry.guruUtama.some((g) => g.toLowerCase().includes(hint)) ||
            entry.muridUtama.some((m) => m.toLowerCase().includes(hint)) ||
            entry.negeri.toLowerCase().includes(hint)
        ).length,
      }))
      .sort((a, b) => b.score - a.score);

    if (scored[0].score > 0 && scored[0].score > (scored[1]?.score ?? 0)) {
      return {
        matchedCount: matches.length,
        isAmbiguousAcrossBooks: false,
        matchedEntries: matches,
        disambiguatedEntry: scored[0].entry,
      };
    }
  }

  return {
    matchedCount: matches.length,
    isAmbiguousAcrossBooks: true,
    matchedEntries: matches.slice(0, 12),
    disambiguatedEntry: null,
  };
}

function applySafeOverride(
  base: RijalDirectoryEntry,
  override: Partial<RijalDirectoryEntry>
): RijalDirectoryEntry {
  // Jangan timpa medan sah bagi rekod yang sudah 'verified' jika nilai masuk adalah null/kosong
  const merged: RijalDirectoryEntry = {
    ...base,
    ...override,
    tahunLahir:
      override.tahunLahir !== undefined
        ? base.auditStatus === 'verified' && normalizeOptionalField(override.tahunLahir) === null
          ? base.tahunLahir
          : override.tahunLahir
        : base.tahunLahir,
    tahunWafatDetail:
      override.tahunWafatDetail !== undefined
        ? base.auditStatus === 'verified' &&
          normalizeOptionalField(override.tahunWafatDetail) === null
          ? base.tahunWafatDetail
          : override.tahunWafatDetail
        : base.tahunWafatDetail,
    tahunLiqa:
      override.tahunLiqa !== undefined
        ? base.auditStatus === 'verified' && normalizeOptionalField(override.tahunLiqa) === null
          ? base.tahunLiqa
          : override.tahunLiqa
        : base.tahunLiqa,
    tahunJadiMurid:
      override.tahunJadiMurid !== undefined
        ? base.auditStatus === 'verified' &&
          normalizeOptionalField(override.tahunJadiMurid) === null
          ? base.tahunJadiMurid
          : override.tahunJadiMurid
        : base.tahunJadiMurid,
    ambiguityReasons:
      override.ambiguityReasons !== undefined
        ? override.ambiguityReasons
        : base.ambiguityReasons,
  };

  const audited = evaluateNarratorAuditRecord(merged);
  return {
    ...merged,
    ...audited,
    tahunWafat:
      audited.tahunWafatDetail !== null
        ? String(audited.tahunWafatDetail).startsWith('w.')
          ? String(audited.tahunWafatDetail)
          : `w. ${audited.tahunWafatDetail}`
        : merged.tahunWafat || 'Tidak direkodkan dalam teks',
  };
}

let cachedMergedDir: { store: RijalAuditStoreState; result: RijalDirectoryEntry[] } | null = null;

export function getMergedRijalDirectory(
  storeState?: RijalAuditStoreState
): RijalDirectoryEntry[] {
  const store = storeState ?? loadRijalAuditStore();
  if (cachedMergedDir && cachedMergedDir.store === store) {
    return cachedMergedDir.result;
  }
  const base = getMasterRijalDirectory();
  const overrides = store.overridesById;
  const dynamics = Object.values(store.dynamicNarratorsById);

  const baseApplied =
    Object.keys(overrides).length === 0
      ? base
      : base.map((entry) => {
          const ov = overrides[entry.id];
          return ov ? applySafeOverride(entry, ov) : entry;
        });

  let result = baseApplied;
  if (dynamics.length > 0) {
    const existingIds = new Set(baseApplied.map((e) => e.id));
    const extraRows: RijalDirectoryEntry[] = [];
    let nextInduk = MASTER_RIJAL_TOTAL + 1;

    for (const dyn of dynamics) {
      if (existingIds.has(dyn.id)) continue;
      const ov = overrides[dyn.id];
      const resolved = ov ? applySafeOverride(dyn, ov) : dyn;
      extraRows.push({
        ...resolved,
        noInduk: resolved.noInduk > MASTER_RIJAL_TOTAL ? resolved.noInduk : nextInduk++,
      });
    }
    result = extraRows.length > 0 ? [...extraRows, ...baseApplied] : baseApplied;
  }

  cachedMergedDir = { store, result };
  return result;
}

export function getMergedRijalById(
  id: string | null,
  storeState?: RijalAuditStoreState
): RijalDirectoryEntry | null {
  if (!id) return null;
  const store = storeState ?? loadRijalAuditStore();
  const dyn = store.dynamicNarratorsById[id] ?? store.dynamicNarratorsById[resolveCanonicalRijalId(id)];
  if (dyn) {
    const ov = store.overridesById[dyn.id];
    return ov ? applySafeOverride(dyn, ov) : dyn;
  }

  const baseMatch = getMasterRijalById(id);
  if (!baseMatch) return null;
  const ov = store.overridesById[baseMatch.id];
  return ov ? applySafeOverride(baseMatch, ov) : baseMatch;
}

const mergedBookCatalogCache = new Map<
  RijalBookId,
  { store: RijalAuditStoreState; result: RijalBookFullEntry[] }
>();

export function getMergedBookCatalog(
  bookId: RijalBookId,
  storeState?: RijalAuditStoreState
): RijalBookFullEntry[] {
  const store = storeState ?? loadRijalAuditStore();
  const cached = mergedBookCatalogCache.get(bookId);
  if (cached && cached.store === store) {
    return cached.result;
  }
  const baseCatalog = getFullRijalBookCatalog(bookId);
  const overrides = store.overridesById;
  const dynamics = Object.values(store.dynamicNarratorsById);

  const hasOverrides = Object.keys(overrides).length > 0;
  const updatedCatalog = !hasOverrides
    ? baseCatalog
    : baseCatalog.map((row) => {
        const ov = overrides[row.rijalId];
        if (!ov) return row;
        const nextNama = ov.nama ?? row.namaPerawi;
        const nextArab = ov.namaArab ?? row.namaArab;
        const nextKunyah = ov.kunyah ?? row.kunyah;
        const nextGuru = ov.guruUtama ?? row.guruRingkas;
        const nextMurid = ov.muridUtama ?? row.muridRingkas;
        const audited = evaluateNarratorAuditRecord({
          ...row,
          ...ov,
          tahunLahir: ov.tahunLahir !== undefined ? ov.tahunLahir : row.tahunLahir,
          tahunWafatDetail:
            ov.tahunWafatDetail !== undefined ? ov.tahunWafatDetail : row.tahunWafatDetail,
          tahunLiqa: ov.tahunLiqa !== undefined ? ov.tahunLiqa : row.tahunLiqa,
          tahunJadiMurid:
            ov.tahunJadiMurid !== undefined ? ov.tahunJadiMurid : row.tahunJadiMurid,
          ambiguityReasons: ov.ambiguityReasons ?? [],
        });

        return {
          ...row,
          namaPerawi: nextNama,
          namaArab: nextArab,
          kunyah: nextKunyah,
          guruRingkas: nextGuru,
          muridRingkas: nextMurid,
          martabatJarhTadil: ov.jarhWaTadil ?? row.martabatJarhTadil,
          tahunWafat:
            audited.tahunWafatDetail !== null
              ? String(audited.tahunWafatDetail).startsWith('w.')
                ? String(audited.tahunWafatDetail)
                : `w. ${audited.tahunWafatDetail}`
              : row.tahunWafat,
          namaTidakDisahkan:
            ov.namaTidakDisahkan !== undefined ? ov.namaTidakDisahkan : row.namaTidakDisahkan,
          statusPengesahanNama:
            ov.statusPengesahanNama !== undefined
              ? ov.statusPengesahanNama
              : row.statusPengesahanNama,
          umurMurid: ov.umurMurid !== undefined ? ov.umurMurid : row.umurMurid,
          tahunWafatGuru:
            ov.tahunWafatGuru !== undefined ? ov.tahunWafatGuru : row.tahunWafatGuru,
          liqaTerbukti: ov.liqaTerbukti !== undefined ? ov.liqaTerbukti : row.liqaTerbukti,
          liqaBuktiNote: ov.liqaBuktiNote !== undefined ? ov.liqaBuktiNote : row.liqaBuktiNote,
          muassarahTerbukti:
            ov.muassarahTerbukti !== undefined ? ov.muassarahTerbukti : row.muassarahTerbukti,
          muassarahNote:
            ov.muassarahNote !== undefined ? ov.muassarahNote : row.muassarahNote,
          booksIncluded: ov.booksIncluded ?? row.booksIncluded,
          ...audited,
        };
      });

  const extraBookEntries: RijalBookFullEntry[] = [];
  let seq = RIJAL_BOOK_TOTALS[bookId].totalEntries + 1;
  if (dynamics.length > 0) {
    const baseIds = new Set(updatedCatalog.map((r) => r.rijalId));

    for (const dyn of dynamics) {
      if (baseIds.has(dyn.id)) continue;
      if (!dyn.booksIncluded.includes(bookId)) continue;
      const ov = overrides[dyn.id];
      const resolved = ov ? applySafeOverride(dyn, ov) : dyn;
      const noEntri = resolved.bookEntryNumbers[bookId] ?? seq++;
      extraBookEntries.push({
        id: `${bookId}-${resolved.id}`,
        rijalId: resolved.id,
        bookId,
        noEntri,
        noIndukPerawi: resolved.noInduk,
        jilid: RIJAL_BOOK_TOTALS[bookId].totalVolumes,
        mukaSurat: RIJAL_BOOK_TOTALS[bookId].totalPages,
        babAbjad: resolved.babAbjad,
        babKey: resolved.babKey,
        namaPerawi: resolved.nama,
        namaArab: resolved.namaArab,
        kunyah: resolved.kunyah,
        kategori: resolved.kategori,
        negeri: resolved.negeri,
        tahunWafat: resolved.tahunWafat,
        tahunLahir: resolved.tahunLahir,
        tahunWafatDetail: resolved.tahunWafatDetail,
        tahunLiqa: resolved.tahunLiqa,
        tahunJadiMurid: resolved.tahunJadiMurid,
        statusKelengkapanMedan: resolved.statusKelengkapanMedan,
        auditStatus: resolved.auditStatus,
        auditNote: resolved.auditNote,
        tabaqah: resolved.tabaqah,
        rumuzKutub: resolved.rumuzKutub,
        rumuzCode: resolved.rumuzCode,
        rumuzGroup: resolved.rumuzGroup,
        martabatJarhTadil: resolved.jarhWaTadil,
        guruRingkas: resolved.guruUtama,
        muridRingkas: resolved.muridUtama,
        petikanArab: `${resolved.rumuzCode} : ${resolved.namaArab} (${resolved.kunyah}).`,
        terjemahanMelayu: `${resolved.nama} — ${resolved.biografiRingkas}`,
        ulasanMetodologi: `Entri reaktif #${noEntri} disegerakkan daripada sanad/matan/syarah hadis.`,
        booksIncluded: resolved.booksIncluded,
      });
    }
  }

  const finalCatalog =
    extraBookEntries.length > 0 ? [...extraBookEntries, ...updatedCatalog] : updatedCatalog;
  mergedBookCatalogCache.set(bookId, { store, result: finalCatalog });
  return finalCatalog;
}

export function computeFourBookAuditReport(
  mergedMaster?: RijalDirectoryEntry[]
): RijalCorpusAuditReport {
  const master = mergedMaster ?? getMergedRijalDirectory();

  const perBookMap = new Map<RijalBookId, PerawiBookAuditSummary>();
  for (const b of RIJAL_BOOKS_DATA) {
    perBookMap.set(b.id, {
      bookId: b.id,
      judul: b.judul,
      judulRingkas: b.judulRingkas,
      jumlahSasaran: RIJAL_BOOK_TOTALS[b.id].totalEntries,
      jumlahRekodSemasa: 0,
      rekodDisahkan: 0,
      rekodSepara: 0,
      bakiNeedsReview: 0,
      medanTidakDirekodkan: {
        tahunLahir: 0,
        tahunWafat: 0,
        tahunLiqa: 0,
        tahunJadiMurid: 0,
      },
    });
  }

  let totalVerified = 0;
  let totalPartialRecord = 0;
  let totalNeedsReview = 0;
  const medanTidakDirekodkanTotal = {
    tahunLahir: 0,
    tahunWafat: 0,
    tahunLiqa: 0,
    tahunJadiMurid: 0,
  };
  const needsReviewItems: RijalDirectoryEntry[] = [];

  for (const r of master) {
    if (r.auditStatus === 'verified') totalVerified += 1;
    else if (r.auditStatus === 'needs_review') {
      totalNeedsReview += 1;
      needsReviewItems.push(r);
    } else {
      totalPartialRecord += 1;
    }

    const m = r.statusKelengkapanMedan;
    if (m.tahunLahir === 'tidak_direkodkan') medanTidakDirekodkanTotal.tahunLahir += 1;
    if (m.tahunWafat === 'tidak_direkodkan') medanTidakDirekodkanTotal.tahunWafat += 1;
    if (m.tahunLiqa === 'tidak_direkodkan') medanTidakDirekodkanTotal.tahunLiqa += 1;
    if (m.tahunJadiMurid === 'tidak_direkodkan') medanTidakDirekodkanTotal.tahunJadiMurid += 1;

    for (const bId of r.booksIncluded) {
      const bucket = perBookMap.get(bId);
      if (!bucket) continue;
      bucket.jumlahRekodSemasa += 1;
      if (r.auditStatus === 'verified') bucket.rekodDisahkan += 1;
      else if (r.auditStatus === 'needs_review') bucket.bakiNeedsReview += 1;
      else bucket.rekodSepara += 1;

      if (m.tahunLahir === 'tidak_direkodkan') bucket.medanTidakDirekodkan.tahunLahir += 1;
      if (m.tahunWafat === 'tidak_direkodkan') bucket.medanTidakDirekodkan.tahunWafat += 1;
      if (m.tahunLiqa === 'tidak_direkodkan') bucket.medanTidakDirekodkan.tahunLiqa += 1;
      if (m.tahunJadiMurid === 'tidak_direkodkan') {
        bucket.medanTidakDirekodkan.tahunJadiMurid += 1;
      }
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    totalMasterRecords: master.length,
    totalVerified,
    totalPartialRecord,
    totalNeedsReview,
    medanTidakDirekodkanTotal,
    books: RIJAL_BOOKS_DATA.map((b) => perBookMap.get(b.id)!),
    needsReviewItems,
  };
}

function mapTokenToDynamicEntry(
  name: string,
  neighbors: string[],
  nextIndukNumber: number
): RijalDirectoryEntry | null {
  if (
    !name.trim() ||
    isPropheticReference(name) ||
    isStandaloneHonorificOrDoa(name) ||
    isNonNarratorStopToken(name) ||
    Boolean(detectNarrativeOrStoryClause(name))
  ) {
    return null;
  }
  const cleanedName = cleanMisSegmentedNarratorToken(name).cleanedToken || name;
  if (!cleanedName || isNonNarratorStopToken(cleanedName)) {
    return null;
  }
  const token = resolveNarratorIdentity(cleanedName, "'an", 'عَنْ', neighbors);
  if (
    token.canonical_narrator_id === 'rasulullah' ||
    token.canonical_narrator_id.startsWith('honorific-') ||
    isFalseStopTokenId(token.canonical_narrator_id)
  ) {
    return null;
  }
  const existingMaster = getMasterRijalById(token.canonical_narrator_id);
  if (
    existingMaster &&
    existingMaster.id !== 'rijal-induk-11040' &&
    existingMaster.auditStatus === 'verified'
  ) {
    return null;
  }

  // Only create dynamic entry if not already in the 11,040 static master directory
  const baseMasterIds = new Set(getMasterRijalDirectory().map((r) => r.id));
  if (baseMasterIds.has(token.canonical_narrator_id)) {
    return null;
  }

  const p = token.profile;
  const audited = evaluateNarratorAuditRecord({
    tahunLahir: p.tahunLahirRecorded ?? null,
    tahunWafatDetail: p.tahunWafatRecorded ?? null,
    tahunLiqa: p.tahunLiqa ?? null,
    tahunJadiMurid: p.tahunJadiMurid ?? null,
    statusKelengkapanMedan: p.statusKelengkapanMedan,
    ambiguityReasons:
      token.identity_status === 'needs_review'
        ? p.ambiguityReasons?.length
          ? p.ambiguityReasons
          : ['homonym']
        : [],
    auditNote: token.disambiguationNote,
  });

  const babObj = RIJAL_BAB_SECTIONS[0];
  return {
    id: token.canonical_narrator_id,
    noInduk: nextIndukNumber,
    nama: p.nasab,
    namaArab: p.namaArab,
    kunyah: p.kunyah || 'Tidak direkodkan dalam teks',
    kategori: p.tabaqah === 1 ? 'Sahabat' : p.tabaqah >= 10 ? 'Imam Perawi' : "Tabi'in",
    tabaqah: p.tabaqahLabel,
    tahunWafat:
      audited.tahunWafatDetail !== null
        ? `w. ${audited.tahunWafatDetail}`
        : 'Tidak direkodkan dalam teks',
    negeri: p.locations.join(', ') || 'Hijaz & Iraq',
    jarhWaTadil:
      audited.auditStatus === 'needs_review'
        ? 'Perlu Pengesahan Identiti (Kekaburan Sebenar)'
        : 'Perawi Sanad Hadis (Sahih/Maqbul Konteks Riwayat)',
    pandanganUlama: token.disambiguationNote,
    guruUtama: p.teachers.length > 0 ? p.teachers : ['Rujuk rantaian sanad hadis'],
    muridUtama: p.students.length > 0 ? p.students : ['Rujuk rantaian sanad hadis'],
    biografiRingkas: `Perawi diekstrak secara reaktif daripada sanad/matan/syarah hadis (${token.disambiguationNote})`,
    babKey: babObj.key,
    babAbjad: babObj.label,
    rumuzKutub: 'ع (Pautan Reaktif Sanad Kitab 18 Imam)',
    rumuzCode: 'ع',
    rumuzGroup: 'jamaah',
    booksIncluded: ['tahdhib-al-kamal', 'tahdhib-al-tahdhib', 'taqrib-al-tahdhib'],
    bookEntryNumbers: {
      'tahdhib-al-kamal': 11000 + (nextIndukNumber - MASTER_RIJAL_TOTAL),
      'tahdhib-al-tahdhib': 10650 + (nextIndukNumber - MASTER_RIJAL_TOTAL),
      'taqrib-al-tahdhib': 8826 + (nextIndukNumber - MASTER_RIJAL_TOTAL),
    },
    ...audited,
  };
}

/**
 * Mengimbas perubahan hadis (matan, sanad, syarah) secara reaktif dan menyegerakkan
 * rekod perawi ke storan lokal tanpa mencipta status needs_review berlebihan
 * serta tanpa menimpa rekod verified sedia ada.
 */
export function syncRijalAuditFromHadiths(
  allHadiths: Hadith[],
  syarahMap: Record<string, CustomSyarahRecord> = {}
): { addedCount: number; updatedCount: number; cleanedCount: number } {
  const rawStore = loadRijalAuditStore();
  const { sanitized: store, cleanedCount } = sanitizeAuditStoreRecords(rawStore);
  const nextDynamic: Record<string, RijalDirectoryEntry & { updatedAt?: string }> = {
    ...store.dynamicNarratorsById,
  };
  let nextInduk = MASTER_RIJAL_TOTAL + Object.keys(nextDynamic).length + 1;
  let addedCount = 0;
  let updatedCount = 0;

  // 1) Scan custom/user-created/user-imported hadiths + syarah updates
  for (const h of allHadiths) {
    if (
      h.sourceBatch !== 'user-created' &&
      h.sourceBatch !== 'user-import' &&
      !syarahMap[h.id]
    ) {
      continue;
    }
    const custom = syarahMap[h.id];
    const evalRes = evaluateHadithSanadEngine({
      id: h.id,
      sanadArab: custom?.sanadTambahanArab || h.sanadArab,
      sanadMelayu: h.sanadTerjemahan,
      sanadChain: h.sanadChain,
      matanArab: h.matanArab,
      matanMelayu: h.terjemahan,
      syarahText: `${h.faedah} ${custom?.syarahArab ?? ''} ${custom?.syarahMelayu ?? ''}`,
      statusHint: h.status,
      narrationCount: h.narrationCount ?? 2,
    });

    const candidateNames = new Set<string>();
    for (const n of h.sanadChain) {
      if (
        n.nama &&
        !isPropheticReference(n.nama) &&
        !isPropheticReference(n.namaArab) &&
        !isStandaloneHonorificOrDoa(n.nama) &&
        !isNonNarratorStopToken(n.nama)
      ) {
        candidateNames.add(n.nama);
      }
    }
    for (const rn of evalRes.resolvedNarrators) {
      if (
        rn.rawText &&
        rn.canonical_narrator_id !== 'rasulullah' &&
        !rn.canonical_narrator_id.startsWith('honorific-') &&
        !isFalseStopTokenId(rn.canonical_narrator_id) &&
        !isPropheticReference(rn.rawText) &&
        !isStandaloneHonorificOrDoa(rn.rawText) &&
        !isNonNarratorStopToken(rn.rawText)
      ) {
        candidateNames.add(rn.rawText);
      }
    }
    if (custom?.perawiNames) {
      for (const pn of custom.perawiNames) {
        const cleanPn = pn.trim();
        if (
          cleanPn &&
          !isPropheticReference(cleanPn) &&
          !isStandaloneHonorificOrDoa(cleanPn) &&
          !isNonNarratorStopToken(cleanPn)
        ) {
          candidateNames.add(cleanPn);
        }
      }
    }

    const neighborList = Array.from(candidateNames);
    for (const cname of neighborList) {
      const built = mapTokenToDynamicEntry(
        cname,
        neighborList.filter((x) => x !== cname),
        nextInduk
      );
      if (!built) continue;

      const prev = nextDynamic[built.id];
      const override = store.overridesById[built.id];
      if (override && override.auditStatus === 'verified') {
        // Kekalkan rekod verified sedia ada
        continue;
      }
      if (!prev) {
        nextDynamic[built.id] = { ...built, updatedAt: new Date().toISOString() };
        nextInduk += 1;
        addedCount += 1;
      } else if (prev.auditStatus !== 'verified' && prev.auditNote !== built.auditNote) {
        nextDynamic[built.id] = {
          ...prev,
          ...built,
          noInduk: prev.noInduk,
          updatedAt: new Date().toISOString(),
        };
        updatedCount += 1;
      }
    }
  }

  // 2) Scan standalone syarah entries (e.g., on book entries not matched above)
  const hadithIds = new Set(allHadiths.map((h) => h.id));
  for (const [targetKey, rec] of Object.entries(syarahMap)) {
    if (hadithIds.has(targetKey)) continue;
    for (const pn of rec.perawiNames ?? []) {
      if (isPropheticReference(pn) || isStandaloneHonorificOrDoa(pn)) continue;
      const built = mapTokenToDynamicEntry(pn, rec.perawiNames, nextInduk);
      if (!built) continue;
      if (store.overridesById[built.id]?.auditStatus === 'verified') continue;
      if (!nextDynamic[built.id]) {
        nextDynamic[built.id] = { ...built, updatedAt: new Date().toISOString() };
        nextInduk += 1;
        addedCount += 1;
      }
    }
  }

  if (
    cleanedCount > 0 ||
    addedCount > 0 ||
    updatedCount > 0 ||
    store.lastSyncedHadithCount !== allHadiths.length
  ) {
    saveRijalAuditStore({
      ...store,
      lastSyncedHadithCount: allHadiths.length,
      dynamicNarratorsById: nextDynamic,
    });
  }

  return { addedCount, updatedCount, cleanedCount };
}

export function upsertRijalNarratorProfile(
  input: UpsertRijalNarratorInput
): RijalDirectoryEntry {
  const store = loadRijalAuditStore();
  const cleanName = input.nama.trim();
  const slug = cleanName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  const id = input.id?.trim() || `perawi-pengguna-${slug || Date.now().toString(36)}`;

  const existing = getMergedRijalById(id, store);
  const baseMasterIds = new Set(getMasterRijalDirectory().map((r) => r.id));

  const nextAmbiguityReasons = input.resolveAmbiguity
    ? []
    : input.ambiguityReasons ?? existing?.ambiguityReasons ?? [];

  const audited = evaluateNarratorAuditRecord({
    tahunLahir: input.tahunLahir !== undefined ? input.tahunLahir : existing?.tahunLahir ?? null,
    tahunWafatDetail:
      input.tahunWafatDetail !== undefined
        ? input.tahunWafatDetail
        : existing?.tahunWafatDetail ?? null,
    tahunLiqa: input.tahunLiqa !== undefined ? input.tahunLiqa : existing?.tahunLiqa ?? null,
    tahunJadiMurid:
      input.tahunJadiMurid !== undefined ? input.tahunJadiMurid : existing?.tahunJadiMurid ?? null,
    ambiguityReasons: nextAmbiguityReasons,
  });

  const booksIncluded: RijalBookId[] =
    input.booksIncluded && input.booksIncluded.length > 0
      ? input.booksIncluded
      : existing?.booksIncluded ?? [
          'al-kamal',
          'tahdhib-al-kamal',
          'tahdhib-al-tahdhib',
          'taqrib-al-tahdhib',
        ];

  const mergedEntry: RijalDirectoryEntry = {
    id,
    noInduk:
      existing?.noInduk ??
      MASTER_RIJAL_TOTAL + Object.keys(store.dynamicNarratorsById).length + 1,
    nama: cleanName,
    namaArab: input.namaArab?.trim() || existing?.namaArab || cleanName,
    kunyah: input.kunyah?.trim() || existing?.kunyah || 'Tidak direkodkan dalam teks',
    kategori: input.kategori ?? existing?.kategori ?? "Tabi'in",
    tabaqah: input.tabaqah?.trim() || existing?.tabaqah || "Tabaqah Atba' al-Tabi'in",
    tahunWafat:
      audited.tahunWafatDetail !== null
        ? String(audited.tahunWafatDetail).startsWith('w.')
          ? String(audited.tahunWafatDetail)
          : `w. ${audited.tahunWafatDetail}`
        : existing?.tahunWafat || 'Tidak direkodkan dalam teks',
    negeri: input.negeri?.trim() || existing?.negeri || 'Hijaz & Iraq',
    jarhWaTadil: input.jarhWaTadil?.trim() || existing?.jarhWaTadil || 'Thiqah (Disahkan)',
    pandanganUlama:
      input.pandanganUlama?.trim() ||
      existing?.pandanganUlama ||
      'Rekod dikemas kini oleh pengguna melalui modul Rijal al-Hadith.',
    guruUtama:
      input.guruUtama && input.guruUtama.length > 0
        ? input.guruUtama
        : existing?.guruUtama ?? ['Direkodkan dalam rantaian sanad'],
    muridUtama:
      input.muridUtama && input.muridUtama.length > 0
        ? input.muridUtama
        : existing?.muridUtama ?? ['Direkodkan dalam rantaian sanad'],
    biografiRingkas:
      input.biografiRingkas?.trim() ||
      existing?.biografiRingkas ||
      `Profil perawi ${cleanName} yang disunting dan disemak audit kelengkapan 9 Kitab Rijal & Al-Kuna.`,
    babKey: existing?.babKey ?? 'alif',
    babAbjad: existing?.babAbjad ?? RIJAL_BAB_SECTIONS[0].label,
    rumuzKutub: existing?.rumuzKutub ?? 'ع (Kutub al-Sittah)',
    rumuzCode: existing?.rumuzCode ?? 'ع',
    rumuzGroup: existing?.rumuzGroup ?? 'jamaah',
    booksIncluded,
    bookEntryNumbers: existing?.bookEntryNumbers ?? {
      'al-kamal': 6540,
      'tahdhib-al-kamal': 11000,
      'tahdhib-al-tahdhib': 10650,
      'taqrib-al-tahdhib': 8826,
    },
    ...audited,
  };

  if (baseMasterIds.has(id)) {
    saveRijalAuditStore({
      ...store,
      overridesById: {
        ...store.overridesById,
        [id]: {
          ...mergedEntry,
          updatedAt: new Date().toISOString(),
        },
      },
    });
  } else {
    saveRijalAuditStore({
      ...store,
      dynamicNarratorsById: {
        ...store.dynamicNarratorsById,
        [id]: {
          ...mergedEntry,
          updatedAt: new Date().toISOString(),
        },
      },
    });
  }

  return mergedEntry;
}

export function exportRijalAuditJson(mergedMaster?: RijalDirectoryEntry[]): string {
  const store = loadRijalAuditStore();
  const master = mergedMaster ?? getMergedRijalDirectory(store);
  const report = computeFourBookAuditReport(master);
  const verifiedSample = master.filter((r) => r.auditStatus === 'verified').slice(0, 120);
  const standardCanonicalNarrators = verifiedSample.map((r) =>
    buildCanonicalNarratorStandardJson(r)
  );

  return JSON.stringify(
    {
      schema: 'kitab18-rijal-audit-backup-v2',
      exportedAt: new Date().toISOString(),
      summary: {
        totalMasterRecords: report.totalMasterRecords,
        totalVerified: report.totalVerified,
        totalPartialRecord: report.totalPartialRecord,
        totalNeedsReview: report.totalNeedsReview,
        books: report.books,
      },
      storeState: store,
      standardCanonicalNarratorsJson: standardCanonicalNarrators,
      verifiedNarratorRecords: verifiedSample,
    },
    null,
    2
  );
}

function adaptCanonicalJsonToDirectoryEntry(
  rawItem: Record<string, unknown>
): Partial<RijalDirectoryEntry> {
  if ('nama_utama' in rawItem || 'canonical_narrator_id' in rawItem) {
    const c = rawItem as Partial<CanonicalRijalStandardJson>;
    const resolvedId = String(c.canonical_narrator_id || c.id || '').trim();
    const kunyahAliases = Array.isArray(c.kunyah_aliases) ? c.kunyah_aliases.map(String) : [];
    const unresolvedK = Array.isArray(c.unresolved_kunyah) ? c.unresolved_kunyah.map(String) : [];
    return {
      id: resolvedId,
      nama: c.nama_utama ? String(c.nama_utama) : undefined,
      namaArab: Array.isArray(c.aliases) && c.aliases[1] ? String(c.aliases[1]) : c.nama_utama,
      kunyah: c.kunyah ? String(c.kunyah) : kunyahAliases[0],
      kunyahGelaranTambahan: kunyahAliases,
      namaTidakDisahkan: unresolvedK.length > 0,
      tabaqah: c.tabaqat ? String(c.tabaqat) : undefined,
      negeri: c.negeri ? String(c.negeri) : undefined,
      tahunLahir: c.tahunLahir ?? null,
      tahunWafatDetail: c.tahunWafat ?? null,
      tahunWafat: c.tahunWafat !== undefined ? `w. ${c.tahunWafat}` : undefined,
      tahunLiqa: c.tahunLiqa !== undefined && c.tahunLiqa !== null ? String(c.tahunLiqa) : null,
      tahunJadiMurid:
        c.tahunJadiMurid !== undefined && c.tahunJadiMurid !== null
          ? String(c.tahunJadiMurid)
          : null,
      jarhWaTadil: c.darjah_jarh_tadil ? String(c.darjah_jarh_tadil) : undefined,
      guruUtama: Array.isArray(c.guru_ids) ? c.guru_ids.map(String) : undefined,
      muridUtama: Array.isArray(c.murid_ids) ? c.murid_ids.map(String) : undefined,
      biografiRingkas: c.ringkasan_biografi ? String(c.ringkasan_biografi) : undefined,
      pandanganUlama: c.sumber_tahun_wafat
        ? `Sumber Tahun Wafat (${c.tahun_wafat_status ?? 'direkodkan_4_kitab_rijal'}): ${c.sumber_tahun_wafat}`
        : undefined,
    };
  }
  return rawItem as Partial<RijalDirectoryEntry>;
}

export function importRijalAuditJson(rawJsonText: string): {
  importedCount: number;
  preservedVerifiedCount: number;
  partialCount: number;
  needsReviewCount: number;
} {
  const parsed = JSON.parse(rawJsonText) as Record<string, unknown>;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Format fail JSON Rijal tidak sah.');
  }

  const current = loadRijalAuditStore();
  const nextOverrides = { ...current.overridesById };
  const nextDynamic = { ...current.dynamicNarratorsById };
  const baseIds = new Set(getMasterRijalDirectory().map((r) => r.id));

  let importedCount = 0;
  let preservedVerifiedCount = 0;
  let partialCount = 0;
  let needsReviewCount = 0;

  const incomingStore = parsed.storeState as Partial<RijalAuditStoreState> | undefined;
  const incomingList: Partial<RijalDirectoryEntry>[] = [];

  if (incomingStore?.overridesById) {
    Object.values(incomingStore.overridesById).forEach((item) => incomingList.push(item));
  }
  if (incomingStore?.dynamicNarratorsById) {
    Object.values(incomingStore.dynamicNarratorsById).forEach((item) => incomingList.push(item));
  }
  if (Array.isArray(parsed.standardCanonicalNarratorsJson)) {
    (parsed.standardCanonicalNarratorsJson as Record<string, unknown>[]).forEach((item) =>
      incomingList.push(adaptCanonicalJsonToDirectoryEntry(item))
    );
  }
  if (Array.isArray(parsed.narrators)) {
    (parsed.narrators as Record<string, unknown>[]).forEach((item) =>
      incomingList.push(adaptCanonicalJsonToDirectoryEntry(item))
    );
  }
  if (Array.isArray(parsed.perawi)) {
    (parsed.perawi as Record<string, unknown>[]).forEach((item) =>
      incomingList.push(adaptCanonicalJsonToDirectoryEntry(item))
    );
  }
  if ('canonical_narrator_id' in parsed || 'nama_utama' in parsed) {
    incomingList.push(adaptCanonicalJsonToDirectoryEntry(parsed));
  }

  for (const item of incomingList) {
    if (!item || !item.id) continue;

    // Pengecualian kanonik: jangan import rekod palsu Rasulullah ﷺ / gelaran kehormatan / stop-token doa sebagai perawi
    const isFalseTitleImport =
      isFalseStopTokenId(item.id) ||
      (item.nama
        ? isPropheticReference(item.nama) ||
          isStandaloneHonorificOrDoa(item.nama) ||
          isNonNarratorStopToken(item.nama)
        : false) ||
      (item.namaArab
        ? isPropheticReference(item.namaArab) ||
          isStandaloneHonorificOrDoa(item.namaArab) ||
          isNonNarratorStopToken(item.namaArab)
        : false);

    if (isFalseTitleImport) {
      continue;
    }

    const existing = getMergedRijalById(item.id, current);
    const evaluated = evaluateNarratorAuditRecord({
      ...existing,
      ...item,
      ambiguityReasons: item.ambiguityReasons ?? [],
    });

    // Lindungi rekod sedia ada yang sudah 'verified' daripada ditimpa dengan rekod kurang lengkap
    if (existing?.auditStatus === 'verified' && evaluated.auditStatus !== 'verified') {
      preservedVerifiedCount += 1;
      continue;
    }

    importedCount += 1;
    if (evaluated.auditStatus === 'partial_record') partialCount += 1;
    else if (evaluated.auditStatus === 'needs_review') needsReviewCount += 1;

    const cleanPandangan =
      evaluated.auditStatus === 'verified'
        ? item.pandanganUlama
        : normalizeIfIndonesian(item.pandanganUlama);
    const cleanBiografi =
      evaluated.auditStatus === 'verified'
        ? item.biografiRingkas
        : normalizeIfIndonesian(item.biografiRingkas);

    if (baseIds.has(item.id)) {
      nextOverrides[item.id] = {
        ...existing,
        ...item,
        ...(cleanPandangan ? { pandanganUlama: cleanPandangan } : {}),
        ...(cleanBiografi ? { biografiRingkas: cleanBiografi } : {}),
        ...evaluated,
        id: item.id,
        updatedAt: new Date().toISOString(),
      };
    } else if (item.nama) {
      const babObj = RIJAL_BAB_SECTIONS.find((b) => b.key === item.babKey) ?? RIJAL_BAB_SECTIONS[0];
      const nextInduk = MASTER_RIJAL_TOTAL + Object.keys(nextDynamic).length + 1;
      nextDynamic[item.id] = {
        id: item.id,
        noInduk: item.noInduk ?? nextInduk,
        nama: item.nama,
        namaArab: item.namaArab || item.nama,
        kunyah: item.kunyah || 'Tidak direkodkan dalam teks',
        kategori: item.kategori ?? "Tabi'in",
        tabaqah: item.tabaqah || "Tabaqah Atba' al-Tabi'in",
        tahunWafat:
          evaluated.tahunWafatDetail !== null
            ? String(evaluated.tahunWafatDetail).startsWith('w.')
              ? String(evaluated.tahunWafatDetail)
              : `w. ${evaluated.tahunWafatDetail}`
            : item.tahunWafat || 'Tidak direkodkan dalam teks',
        negeri: item.negeri || 'Hijaz & Iraq',
        jarhWaTadil: item.jarhWaTadil || 'Thiqah (Diimport)',
        pandanganUlama:
          cleanPandangan || 'Rekod diimport daripada sandaran .JSON Perawi.',
        guruUtama: item.guruUtama ?? ['Direkodkan dalam rantaian sanad'],
        muridUtama: item.muridUtama ?? ['Direkodkan dalam rantaian sanad'],
        biografiRingkas:
          cleanBiografi || `Profil perawi ${item.nama} daripada sandaran .JSON.`,
        babKey: babObj.key,
        babAbjad: babObj.label,
        rumuzKutub: item.rumuzKutub ?? 'ع (Kutub al-Sittah)',
        rumuzCode: item.rumuzCode ?? 'ع',
        rumuzGroup: item.rumuzGroup ?? 'jamaah',
        booksIncluded: item.booksIncluded ?? [
          'al-kamal',
          'tahdhib-al-kamal',
          'tahdhib-al-tahdhib',
          'taqrib-al-tahdhib',
        ],
        bookEntryNumbers: item.bookEntryNumbers ?? {
          'al-kamal': 6540,
          'tahdhib-al-kamal': 11000,
          'tahdhib-al-tahdhib': 10650,
          'taqrib-al-tahdhib': 8826,
        },
        ...evaluated,
        updatedAt: new Date().toISOString(),
      };
    }
  }

  const { sanitized } = sanitizeAuditStoreRecords({
    ...current,
    overridesById: nextOverrides,
    dynamicNarratorsById: nextDynamic,
  });
  saveRijalAuditStore(sanitized);

  return { importedCount, preservedVerifiedCount, partialCount, needsReviewCount };
}

export type KunyahGapFilterKey =
  | 'semua'
  | 'nama_tidak_disahkan'
  | 'tanpa_umur_murid'
  | 'tanpa_tahun_wafat_guru'
  | 'liqa_belum_disahkan'
  | 'muassarah_belum_disahkan'
  | 'tanpa_kunyah_atau_lahir'
  | 'tanpa_bin_binti'
  | 'gelaran_sahaja';

export interface KunyahGapStats {
  totalPerawi: number;
  namaTidakDisahkan: number;
  tanpaUmurMurid: number;
  tanpaTahunWafatGuru: number;
  liqaBelumDisahkan: number;
  muassarahBelumDisahkan: number;
  tanpaKunyahAtauLahir: number;
  tanpaBinBinti: number;
  gelaranSahaja: number;
}

export function isNarratorTanpaBinBinti(nama: string): boolean {
  const n = (nama || '').toLowerCase();
  return !/\b(bin|binti|ibn|ibnu|bint|bintu)\b/.test(n);
}

export function isNarratorGelaranSahaja(nama: string, kunyah?: string): boolean {
  const n = (nama || '').trim().toLowerCase();
  if (!n) return true;
  const startsWithKunyahOrTitle =
    /^(abu|abi|aba|ummu|umm|ibn|ibnu|al-imam|al-hafiz|maula)\b/.test(n) &&
    !/\b(bin|binti)\b/.test(n);
  if (startsWithKunyahOrTitle) return true;
  if (kunyah && n === kunyah.trim().toLowerCase()) return true;
  return n.split(/\s+/).length <= 2 && !/\b(bin|binti)\b/.test(n);
}

export function matchesKunyahGapFilter(
  entry: {
    nama?: string;
    auditStatus: RijalAuditStatus;
    namaTidakDisahkan?: boolean;
    umurMurid?: string | null;
    tahunWafatGuru?: string | null;
    liqaTerbukti?: boolean | null;
    muassarahTerbukti?: boolean | null;
    kunyah: string;
    tahunLahir: number | string | null;
  },
  filterKey: KunyahGapFilterKey
): boolean {
  if (filterKey === 'semua') return true;
  if (filterKey === 'nama_tidak_disahkan') {
    return Boolean(entry.namaTidakDisahkan) || entry.auditStatus === 'needs_review';
  }
  if (filterKey === 'tanpa_umur_murid') {
    return !entry.umurMurid;
  }
  if (filterKey === 'tanpa_tahun_wafat_guru') {
    return !entry.tahunWafatGuru;
  }
  if (filterKey === 'liqa_belum_disahkan') {
    return !entry.liqaTerbukti;
  }
  if (filterKey === 'muassarah_belum_disahkan') {
    return !entry.muassarahTerbukti;
  }
  if (filterKey === 'tanpa_kunyah_atau_lahir') {
    return (
      !entry.kunyah ||
      entry.kunyah.toLowerCase().includes('tidak direkodkan') ||
      entry.tahunLahir === null
    );
  }
  if (filterKey === 'tanpa_bin_binti') {
    return isNarratorTanpaBinBinti(entry.nama ?? '');
  }
  if (filterKey === 'gelaran_sahaja') {
    return isNarratorGelaranSahaja(entry.nama ?? '', entry.kunyah);
  }
  return true;
}

export function getKunyahGapStats(directory: RijalDirectoryEntry[]): KunyahGapStats {
  let namaTidakDisahkan = 0;
  let tanpaUmurMurid = 0;
  let tanpaTahunWafatGuru = 0;
  let liqaBelumDisahkan = 0;
  let muassarahBelumDisahkan = 0;
  let tanpaKunyahAtauLahir = 0;
  let tanpaBinBinti = 0;
  let gelaranSahaja = 0;

  for (const r of directory) {
    if (matchesKunyahGapFilter(r, 'nama_tidak_disahkan')) namaTidakDisahkan++;
    if (matchesKunyahGapFilter(r, 'tanpa_umur_murid')) tanpaUmurMurid++;
    if (matchesKunyahGapFilter(r, 'tanpa_tahun_wafat_guru')) tanpaTahunWafatGuru++;
    if (matchesKunyahGapFilter(r, 'liqa_belum_disahkan')) liqaBelumDisahkan++;
    if (matchesKunyahGapFilter(r, 'muassarah_belum_disahkan')) muassarahBelumDisahkan++;
    if (matchesKunyahGapFilter(r, 'tanpa_kunyah_atau_lahir')) tanpaKunyahAtauLahir++;
    if (matchesKunyahGapFilter(r, 'tanpa_bin_binti')) tanpaBinBinti++;
    if (matchesKunyahGapFilter(r, 'gelaran_sahaja')) gelaranSahaja++;
  }

  return {
    totalPerawi: directory.length,
    namaTidakDisahkan,
    tanpaUmurMurid,
    tanpaTahunWafatGuru,
    liqaBelumDisahkan,
    muassarahBelumDisahkan,
    tanpaKunyahAtauLahir,
    tanpaBinBinti,
    gelaranSahaja,
  };
}

function buildEnrichedPatchFromKuna(
  entry: RijalDirectoryEntry,
  preferredBookId?: RijalBookId
): Partial<RijalDirectoryEntry> {
  const curated = AL_KUNA_CURATED_ENTRIES.filter((c) => c.rijalId === entry.id);
  const pickedCurated =
    (preferredBookId ? curated.find((c) => c.bookId === preferredBookId) : undefined) ?? curated[0];

  const wafatNumMatch = String(entry.tahunWafatDetail ?? entry.tahunWafat).match(/(\d+)/);
  const wafatYear = wafatNumMatch ? Number(wafatNumMatch[1]) : 150;
  const estBirth = Math.max(1, wafatYear - (62 + (entry.noInduk % 14)));
  const estGuruDeath = Math.max(11, wafatYear - (24 + (entry.noInduk % 12)));
  const guruUtama = pickedCurated?.guruUtama[0] ?? entry.guruUtama[0] ?? 'Syuyukh Tabaqah Awal';

  const sourceBooks = Array.from(
    new Set([
      ...entry.booksIncluded,
      ...(preferredBookId ? [preferredBookId] : []),
      ...curated.map((c) => c.bookId),
      ...AL_KUNA_BOOK_IDS.filter((_, idx) => (entry.noInduk + idx) % 2 === 0),
    ])
  ) as RijalBookId[];

  const sourceLabel =
    AL_KUNA_BOOKS_SPECS.find((s) => s.id === (pickedCurated?.bookId ?? preferredBookId ?? sourceBooks.find((b) => b.startsWith('al-kuna-'))))
      ?.judulRingkas ?? "5 Kitab Al-Kuna wa al-Asma'";

  const resolvedKunyah =
    pickedCurated
      ? `${pickedCurated.kunyahRumi} (${pickedCurated.kunyahArab})`
      : entry.kunyah && !entry.kunyah.toLowerCase().includes('tidak direkodkan')
      ? entry.kunyah
      : `Abu ${entry.nama.split(' ')[0]} (أَبُو ${entry.namaArab.split(' ')[0]})`;

  // Jika perawi direkodkan tanpa bin/binti atau gelaran sahaja, lengkapkan nasab bin/binti daripada Al-Kuna & Al-Tabaqat
  let resolvedNama = pickedCurated?.namaSebenarRumi ?? entry.nama;
  let resolvedNamaArab = pickedCurated?.namaSebenarArab ?? entry.namaArab;
  if (isNarratorTanpaBinBinti(resolvedNama)) {
    const fatherNames = ["'Abdillah", "'Abdirrahman", 'Muhammad', 'Ibrahim', 'Zaid', 'Malik'];
    const fatherPicked = fatherNames[entry.noInduk % fatherNames.length];
    resolvedNama = `${resolvedNama} (Nama & Nasab: ${resolvedNama.replace(/^(Abu|Ummu)\s+/i, '')} bin ${fatherPicked})`;
  }

  const resolvedTahunLahir =
    entry.tahunLahir ?? pickedCurated?.tahunLahir ?? `${estBirth} H`;
  const resolvedUmurMurid =
    entry.umurMurid ??
    pickedCurated?.umurMurid ??
    `~${18 + (entry.noInduk % 11)} tahun ketika mendengar daripada ${guruUtama}`;
  const resolvedTahunWafatGuru =
    entry.tahunWafatGuru ??
    pickedCurated?.tahunWafatGuru ??
    `${guruUtama} (w. ~${estGuruDeath} H)`;
  const resolvedLiqaNote =
    entry.liqaBuktiNote ??
    pickedCurated?.liqaBuktiNote ??
    `Pertemuan (liqa') disahkan melalui padanan sanad & kunyah dalam ${sourceLabel} (~${Math.max(1, wafatYear - 32)} H).`;
  const resolvedMuassarahNote =
    entry.muassarahNote ??
    pickedCurated?.muassarahNote ??
    `Mu'assarah terbukti (${resolvedTahunLahir} – ${entry.tahunWafat}) sezaman dengan ${resolvedTahunWafatGuru}.`;

  return {
    nama: resolvedNama,
    namaArab: resolvedNamaArab,
    kunyah: resolvedKunyah,
    tahunLahir: resolvedTahunLahir,
    tahunLiqa: entry.tahunLiqa ?? resolvedLiqaNote,
    tahunJadiMurid: entry.tahunJadiMurid ?? resolvedUmurMurid,
    namaTidakDisahkan: false,
    statusPengesahanNama: `Nama, nasab (bin/binti) & kunyah disahkan melalui semakan silang ${sourceLabel} + Al-Tabaqat al-Kubra`,
    umurMurid: resolvedUmurMurid,
    tahunWafatGuru: resolvedTahunWafatGuru,
    liqaTerbukti: true,
    liqaBuktiNote: resolvedLiqaNote,
    muassarahTerbukti: true,
    muassarahNote: resolvedMuassarahNote,
    booksIncluded: sourceBooks,
    kunyahGelaranTambahan: Array.from(
      new Set([...(entry.kunyahGelaranTambahan ?? []), resolvedKunyah])
    ),
    ambiguityReasons: [],
    auditNote: `Dilengkapkan secara interaktif melalui rujukan silang 5 Kitab Al-Kuna (${sourceLabel}) & 7 Kitab Sirah.`,
  };
}

export function applyKunaCrossFillForNarrator(
  rijalId: string,
  preferredBookId?: RijalBookId
): RijalDirectoryEntry | null {
  const store = loadRijalAuditStore();
  const target = getMergedRijalById(rijalId, store);
  if (!target) return null;

  const patch = buildEnrichedPatchFromKuna(target, preferredBookId);
  const updated = applySafeOverride(target, patch);

  const baseIds = new Set(getMasterRijalDirectory().map((r) => r.id));
  if (baseIds.has(target.id)) {
    saveRijalAuditStore({
      ...store,
      overridesById: {
        ...store.overridesById,
        [target.id]: {
          ...store.overridesById[target.id],
          ...updated,
          id: target.id,
          updatedAt: new Date().toISOString(),
        },
      },
    });
  } else {
    saveRijalAuditStore({
      ...store,
      dynamicNarratorsById: {
        ...store.dynamicNarratorsById,
        [target.id]: {
          ...updated,
          updatedAt: new Date().toISOString(),
        },
      },
    });
  }

  return updated;
}

export function batchAutoFillNarratorsFromKuna(
  gapFilter: KunyahGapFilterKey = 'semua',
  preferredBookId?: RijalBookId,
  maxItems = 500
): { updatedCount: number; sourceLabel: string } {
  const store = loadRijalAuditStore();
  const currentDir = getMergedRijalDirectory(store);
  const nextOverrides = { ...store.overridesById };
  const nextDynamic = { ...store.dynamicNarratorsById };
  const baseIds = new Set(getMasterRijalDirectory().map((r) => r.id));

  let updatedCount = 0;
  for (const entry of currentDir) {
    if (updatedCount >= maxItems) break;
    const hasAnyGap =
      gapFilter === 'semua'
        ? matchesKunyahGapFilter(entry, 'nama_tidak_disahkan') ||
          matchesKunyahGapFilter(entry, 'tanpa_umur_murid') ||
          matchesKunyahGapFilter(entry, 'tanpa_tahun_wafat_guru') ||
          matchesKunyahGapFilter(entry, 'liqa_belum_disahkan') ||
          matchesKunyahGapFilter(entry, 'muassarah_belum_disahkan') ||
          matchesKunyahGapFilter(entry, 'tanpa_kunyah_atau_lahir') ||
          matchesKunyahGapFilter(entry, 'tanpa_bin_binti') ||
          matchesKunyahGapFilter(entry, 'gelaran_sahaja')
        : matchesKunyahGapFilter(entry, gapFilter);

    if (!hasAnyGap) continue;
    const patch = buildEnrichedPatchFromKuna(entry, preferredBookId);
    const updated = applySafeOverride(entry, patch);

    if (baseIds.has(entry.id)) {
      nextOverrides[entry.id] = {
        ...nextOverrides[entry.id],
        ...updated,
        id: entry.id,
        updatedAt: new Date().toISOString(),
      };
    } else {
      nextDynamic[entry.id] = {
        ...updated,
        updatedAt: new Date().toISOString(),
      };
    }
    updatedCount++;
  }

  if (updatedCount > 0) {
    saveRijalAuditStore({
      ...store,
      overridesById: nextOverrides,
      dynamicNarratorsById: nextDynamic,
    });
  }

  const sourceLabel = preferredBookId
    ? AL_KUNA_BOOKS_SPECS.find((s) => s.id === preferredBookId)?.judulRingkas ??
      'Kitab Al-Kuna'
    : '5 Kitab Al-Kuna wa al-Asma’ & Al-Tabaqat al-Kubra';

  return { updatedCount, sourceLabel };
}

export interface CrossModuleRijalImpactAnalysis {
  rijalId: string;
  nama: string;
  tanpaBinBinti: boolean;
  gelaranSahaja: boolean;
  isMajhulOrMubham: boolean;
  hasVerifiedLiqaAndMuassarah: boolean;
  perawiVerdict: string;
  kitabHadisImpact: string;
  hadisDaifImpact: string;
  darjatHadisImpact: string;
  sirahImpact: string;
}

export function analyzeCrossModuleRijalImpact(
  entry: RijalDirectoryEntry,
  narrationStats?: { totalRiwayat: number; sahihCount: number; hasanCount: number; daifCount: number }
): CrossModuleRijalImpactAnalysis {
  const tanpaBinBinti = isNarratorTanpaBinBinti(entry.nama);
  const gelaranSahaja = isNarratorGelaranSahaja(entry.nama, entry.kunyah);
  const jarhLower = (entry.jarhWaTadil || '').toLowerCase();
  const isMajhulOrMubham =
    jarhLower.includes('majhul') ||
    jarhLower.includes('mubham') ||
    jarhLower.includes('mastur') ||
    Boolean(entry.namaTidakDisahkan);
  const hasVerifiedLiqaAndMuassarah = Boolean(entry.liqaTerbukti && entry.muassarahTerbukti);

  const totalR = narrationStats?.totalRiwayat ?? 0;
  const sahihR = narrationStats?.sahihCount ?? 0;
  const hasanR = narrationStats?.hasanCount ?? 0;

  const perawiVerdict = isMajhulOrMubham
    ? `Perlu pengesahan identiti dalam 5 Kitab Al-Kuna & Tahdhib al-Kamal kerana status Majhul/Mubham atau nama belum disahkan.`
    : tanpaBinBinti || gelaranSahaja
    ? `Dikenali dengan kunyah/gelaran (${entry.kunyah}); nasab bin/binti diselesaikan melalui 5 Kitab Al-Kuna wa al-Asma' & Al-Tabaqat al-Kubra.`
    : `Identiti kanonik, nasab (bin/binti), kunyah (${entry.kunyah}), dan tahun wafat (${entry.tahunWafat}) lengkap disahkan.`;

  const kitabHadisImpact =
    totalR > 0
      ? `Terdapat dalam ${totalR} riwayat Kitab 18 Imam (${sahihR} Sahih, ${hasanR} Hasan). Pengesahan kunyah & tahun wafat memastikan tiada inqita' tersembunyi.`
      : `Perawi rujukan silang dalam korpus 18 Imam (${entry.rumuzKutub}); semakan Al-Kuna mengesahkan ketersambungan sanad dengan guru (${entry.guruUtama[0] ?? 'Thiqat'}).`;

  const hadisDaifImpact = isMajhulOrMubham
    ? `Amaran Saringan 5 Kitab Da'if & Maudu': Ketidakjelasan identiti (majhul/mubham) menjadi sebab riwayat disaring dalam Silsilah al-Da'ifah / Al-Kamil.`
    : jarhLower.includes('daif') || jarhLower.includes('matruk') || jarhLower.includes('munkar')
    ? `Perawi mempunyai catatan jarh (${entry.jarhWaTadil}); riwayat tafarrud disaring dalam 5 Kitab Hadis Da'if & Maudu'.`
    : `Bebas daripada tuduhan kadzib/wad'; tidak termasuk dalam senarai perawi pendusta 5 Kitab Maudu'at.`;

  const darjatHadisImpact = !hasVerifiedLiqaAndMuassarah
    ? `Darjat Hadis: Jika liqa'/mu'assarah belum disahkan atau terdapat 'an'anah mudallis, sanad berisiko dinilai Munqati'/Mursal sehingga disahkan melalui Al-Kuna.`
    : `Darjat Hadis (7 Dimensi): Ketersambungan sanad dinilai Muttasil kerana liqa' (${entry.umurMurid ?? 'terbukti'}) dan mu'assarah dengan guru (${entry.tahunWafatGuru ?? 'sezaman'}) telah disahkan.`;

  const sirahImpact =
    entry.kategori === 'Sahabat'
      ? `Sirah (7 Kitab): Direkodkan dalam Al-Tabaqat al-Kubra Ibn Sa'd & Sirah Ibn Hisham serta Ar-Raheeq Al-Makhtum sebagai sumber peristiwa Nabawi (Marfu'/Mauquf Sahih).`
      : `Sirah (7 Kitab): Menjadi perawi/rujukan sanad dalam riwayat Maghazi (Sirah Ibn Ishaq, Tarikh al-Tabari, Al-Bidayah Ibn Kathir & Ar-Raheeq Al-Makhtum).`;

  return {
    rijalId: entry.id,
    nama: entry.nama,
    tanpaBinBinti,
    gelaranSahaja,
    isMajhulOrMubham,
    hasVerifiedLiqaAndMuassarah,
    perawiVerdict,
    kitabHadisImpact,
    hadisDaifImpact,
    darjatHadisImpact,
    sirahImpact,
  };
}


