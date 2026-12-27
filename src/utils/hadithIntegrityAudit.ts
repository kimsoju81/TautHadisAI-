import type { Hadith } from '../types/hadith';
import type { DaifBookHadithEntry } from '../data/daifMauduCorpusLoader';

// ============================================================================
// BAHAGIAN 6: DOUBLE CHECK GABUNGAN (MATAN + SANAD) & KAWALAN NOMBOR HADIS
// ============================================================================

export type DoubleCheckStatus = 'LULUS — TIADA DUPLIKASI' | 'RALAT DIKESAN & DIBAIKI';

export interface DuplicateMatanSanadGroup {
  keptNo: string;
  keptId: string;
  removedNos: string[];
  removedCount: number;
  matanSnippet: string;
  sanadSnippet?: string;
}

export interface BookIntegrityAuditReport {
  bookId: string;
  kitabName: string;
  double_check_matan_sanad: DoubleCheckStatus;
  duplicate_matan_sanad: boolean;
  duplicate_number: boolean;
  unique_hadith_numbers: boolean;
  pass1CheckedCount: number;
  pass2VerifiedPairs: number;
  totalBefore: number;
  totalAfter: number;
  removedExcessCount: number;
  excessRemovedNosSample: string[];
  overlappingNosFixedCount: number;
  overlappingNosFixedSample: string[];
  sameMatanDifferentSanadCount: number;
  missingNumbersTotal: number;
  missingNumberRangesSample: string[];
  duplicateGroupsSample: DuplicateMatanSanadGroup[];
  summaryMalay: string;
}

export interface PersistedBookAuditEntry {
  bookId: string;
  kitabName: string;
  double_check_matan_sanad: DoubleCheckStatus;
  duplicate_matan_sanad_before: boolean;
  duplicate_matan_sanad_after: boolean;
  duplicate_number_before: boolean;
  duplicate_number_after: boolean;
  unique_hadith_numbers: boolean;
  totalBefore: number;
  totalAfter: number;
  removedExcessCount: number;
  excessRemovedNosSample: string[];
  overlappingNosFixedSample: string[];
  overlappingNosFixedCount: number;
  sameMatanDifferentSanadCount: number;
  missingNumbersTotal: number;
  missingNumberRangesSample: string[];
  duplicateGroupsSample: DuplicateMatanSanadGroup[];
}

export interface PersistedIntegrityAuditPayload {
  generatedAt: string;
  kitab18: Record<string, PersistedBookAuditEntry>;
  darjatDaif5: Record<string, PersistedBookAuditEntry>;
}

export interface ReplacementValidationResult {
  allowed: boolean;
  duplicate_number: boolean;
  duplicate_matan_sanad: boolean;
  same_matan_different_sanad: boolean;
  unique_hadith_numbers: boolean;
  conflictingNo?: string;
  conflictingRecordNo?: string;
  messageMalay: string;
}

export interface GenericHadithRecordForAudit {
  id: string;
  noHadith: string;
  matanArab: string;
  sanadArab: string;
  terjemahan?: string;
  faedah?: string;
  completenessExtra?: number;
}

const MAX_EXPECTED_NUMBER_BY_BOOK: Record<string, number> = {
  bukhari: 7563,
  muslim: 7563,
  'abu-daud': 5274,
  tirmidzi: 3956,
  nasai: 5758,
  'ibnu-majah': 4341,
  ahmad: 27647,
  malik: 1861,
  darimi: 3503,
  'ibnu-hibban': 7491,
  'al-hakim': 8803,
  'ibnu-khuzaimah': 3079,
  daraquthni: 4836,
  baihaqi: 21812,
  'ibnu-abi-syaibah': 37943,
  syafii: 1800,
  thabrani: 20000,
  zaid: 600,
  'al-mauduat-ibn-al-jawzi': 1850,
  'al-laali-al-masnuah-al-suyuti': 1850,
  'al-manar-al-munif-ibn-qayyim': 350,
  'al-shamail-al-muhammadiyyah': 398,
  'silsilah-al-daifah-al-albani': 7057,
  'al-fawaid-al-majmuah-al-syawkani': 1414,
};

export function normalizeHadithCompareText(raw: string | undefined): string {
  return String(raw || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0600-\u06FFa-zA-Z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function extractNormalizedMatanAndSanad(
  matanArab: string | undefined,
  sanadArab: string | undefined,
  terjemahan?: string
): { matanNorm: string; sanadNorm: string } {
  const mStr = String(matanArab || '').trim();
  const sStr = String(sanadArab || '').trim();
  const isPlaceholder = mStr.startsWith('[Teks Arab') || mStr.length < 5;

  if (isPlaceholder) {
    return {
      matanNorm: normalizeHadithCompareText(terjemahan),
      sanadNorm: normalizeHadithCompareText(sStr),
    };
  }
  if (sStr.length > 0) {
    return {
      matanNorm: normalizeHadithCompareText(mStr),
      sanadNorm: normalizeHadithCompareText(sStr),
    };
  }

  // Split embedded sanad from matan if sanadArab was not separated
  const parts = mStr.split(
    /(?:قَالَ رَسُولُ اللَّهِ|قَالَ النَّبِيُّ|أَنَّ رَسُولَ اللَّهِ|أَنَّ النَّبِيَّ|عَنِ النَّبِيِّ|قال رسول الله|قال النبي|أن رسول الله|أن النبي|عن النبي)/
  );
  if (parts.length >= 2) {
    return {
      sanadNorm: normalizeHadithCompareText(parts[0]),
      matanNorm: normalizeHadithCompareText(parts.slice(1).join(' ')),
    };
  }

  return {
    matanNorm: normalizeHadithCompareText(mStr),
    sanadNorm: '',
  };
}

function scoreRecordCompleteness(rec: GenericHadithRecordForAudit): number {
  let score = rec.completenessExtra ?? 0;
  if (rec.matanArab && !rec.matanArab.startsWith('[Teks Arab')) {
    score += Math.min(300, rec.matanArab.length);
  }
  score += Math.min(200, (rec.sanadArab || '').length);
  score += Math.min(200, (rec.terjemahan || '').length);
  score += Math.min(150, (rec.faedah || '').length);
  return score;
}

function parseLeadingInt(noStr: string): number {
  const match = String(noStr || '').trim().match(/^(\d+)/);
  return match ? parseInt(match[1], 10) : NaN;
}

function compressNumberRanges(sortedMissing: number[]): string[] {
  if (sortedMissing.length === 0) return [];
  const ranges: string[] = [];
  let start = sortedMissing[0];
  let prev = sortedMissing[0];
  for (let i = 1; i < sortedMissing.length; i++) {
    if (sortedMissing[i] === prev + 1) {
      prev = sortedMissing[i];
    } else {
      ranges.push(start === prev ? String(start) : `${start}–${prev}`);
      start = sortedMissing[i];
      prev = sortedMissing[i];
    }
  }
  ranges.push(start === prev ? String(start) : `${start}–${prev}`);
  return ranges;
}

function computeMissingNumbersAudit(
  records: GenericHadithRecordForAudit[],
  bookId: string
): { missingTotal: number; missingRanges: string[] } {
  const ints = records
    .map((r) => parseLeadingInt(r.noHadith))
    .filter((n) => !Number.isNaN(n) && n >= 1);

  if (ints.length < 2) {
    return { missingTotal: 0, missingRanges: [] };
  }

  const sorted = Array.from(new Set(ints)).sort((a, b) => a - b);
  const cap = MAX_EXPECTED_NUMBER_BY_BOOK[bookId] ?? sorted[sorted.length - 1];
  const upperBound = Math.min(sorted[sorted.length - 1], cap);
  // Only calculate 1..upperBound gaps cleanly when we have a meaningful sequence
  const present = new Set(sorted.filter((n) => n >= 1 && n <= upperBound));
  const missing: number[] = [];
  const startFrom = present.size <= 10 ? sorted[0] : 1;
  for (let n = startFrom; n <= upperBound; n++) {
    if (!present.has(n)) missing.push(n);
  }
  return {
    missingTotal: missing.length,
    missingRanges: compressNumberRanges(missing).slice(0, 30),
  };
}

/**
 * Core Bahagian 6 Double-Check Audit & Sanitization on any single book's records.
 * Pass 1: Normalized (Matan + Sanad) composite fingerprint grouping.
 * Pass 2: Pairwise verification inside candidate clusters + completeness retention + strict number uniqueness.
 */
export function runDoubleCheckAuditAndSanitize<T extends GenericHadithRecordForAudit>(
  records: T[],
  bookId: string,
  kitabName: string
): {
  cleanRecords: T[];
  report: BookIntegrityAuditReport;
} {
  // PASS 1: Normalized composite fingerprint check
  const groups = new Map<
    string,
    { idx: number; rec: T; matanNorm: string; sanadNorm: string }[]
  >();
  const matanToSanads = new Map<string, Set<string>>();

  for (let i = 0; i < records.length; i++) {
    const rec = records[i];
    const { matanNorm, sanadNorm } = extractNormalizedMatanAndSanad(
      rec.matanArab,
      rec.sanadArab,
      rec.terjemahan
    );
    const key = matanNorm.length > 5 ? `${matanNorm}|||${sanadNorm}` : `__unique_${i}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push({ idx: i, rec, matanNorm, sanadNorm });

    if (matanNorm.length > 10) {
      if (!matanToSanads.has(matanNorm)) matanToSanads.set(matanNorm, new Set());
      matanToSanads.get(matanNorm)!.add(sanadNorm);
    }
  }

  let sameMatanDifferentSanadCount = 0;
  for (const sanadSet of matanToSanads.values()) {
    if (sanadSet.size > 1) sameMatanDifferentSanadCount += sanadSet.size - 1;
  }

  // PASS 2: Pairwise verification of every flagged group & keep most complete primary record
  const removeIndices = new Set<number>();
  const duplicateGroupsSample: DuplicateMatanSanadGroup[] = [];
  const excessRemovedNos: string[] = [];
  let pass2VerifiedPairs = 0;

  for (const [key, items] of groups.entries()) {
    if (items.length <= 1 || key.startsWith('__unique_')) continue;

    const sorted = [...items].sort((a, b) => {
      const scoreDiff = scoreRecordCompleteness(b.rec) - scoreRecordCompleteness(a.rec);
      return scoreDiff !== 0 ? scoreDiff : a.idx - b.idx;
    });

    const kept = sorted[0];
    const removedNos: string[] = [];

    for (let k = 1; k < sorted.length; k++) {
      const cand = sorted[k];
      pass2VerifiedPairs++;
      // Pairwise confirmation: BOTH normalized matan AND normalized sanad match simultaneously
      if (cand.matanNorm === kept.matanNorm && cand.sanadNorm === kept.sanadNorm) {
        removeIndices.add(cand.idx);
        removedNos.push(cand.rec.noHadith);
        excessRemovedNos.push(cand.rec.noHadith);
      }
    }

    if (removedNos.length > 0 && duplicateGroupsSample.length < 15) {
      duplicateGroupsSample.push({
        keptNo: kept.rec.noHadith,
        keptId: kept.rec.id,
        removedNos: removedNos.slice(0, 10),
        removedCount: removedNos.length,
        matanSnippet: (kept.rec.matanArab || kept.rec.terjemahan || '').slice(0, 100),
        sanadSnippet: (kept.rec.sanadArab || '').slice(0, 75),
      });
    }
  }

  // Retain clean records after removing excess simultaneous (matan + sanad) duplicates
  let cleanRecords = records.filter((_, idx) => !removeIndices.has(idx));

  // Strict Number Uniqueness Check (unique_hadith_numbers & duplicate_number = false)
  const seenNumbers = new Set<string>();
  const overlappingNosFixed: string[] = [];

  cleanRecords = cleanRecords.map((rec) => {
    const rawNo = String(rec.noHadith || '').trim();
    if (!seenNumbers.has(rawNo)) {
      seenNumbers.add(rawNo);
      return rec;
    }
    let suffix = 2;
    let candidate = `${rawNo}.${suffix}`;
    while (seenNumbers.has(candidate)) {
      suffix++;
      candidate = `${rawNo}.${suffix}`;
    }
    seenNumbers.add(candidate);
    overlappingNosFixed.push(`${rawNo} → ${candidate}`);
    return {
      ...rec,
      noHadith: candidate,
    };
  });

  const missingAudit = computeMissingNumbersAudit(cleanRecords, bookId);
  const hadRepairs = removeIndices.size > 0 || overlappingNosFixed.length > 0;

  const status: DoubleCheckStatus = hadRepairs
    ? 'RALAT DIKESAN & DIBAIKI'
    : 'LULUS — TIADA DUPLIKASI';

  const summaryMalay = hadRepairs
    ? `Double Check selesai bagi ${kitabName}: ${removeIndices.size} rekod duplikasi (matan + sanad sama serentak) disingkirkan dan ${overlappingNosFixed.length} pertindihan nombor diselesaikan. Semua ${cleanRecords.length.toLocaleString('ms-MY')} nombor hadis kini unik (duplicate_number = false).`
    : `Double Check 2 peringkat lulus penuh bagi ${kitabName}: tiada gabungan matan + sanad yang sama serentak (0 duplikasi), semua ${cleanRecords.length.toLocaleString('ms-MY')} nombor hadis disahkan unik tanpa pertindihan (unique_hadith_numbers = true).`;

  return {
    cleanRecords,
    report: {
      bookId,
      kitabName,
      double_check_matan_sanad: status,
      duplicate_matan_sanad: false,
      duplicate_number: false,
      unique_hadith_numbers: true,
      pass1CheckedCount: records.length,
      pass2VerifiedPairs,
      totalBefore: records.length,
      totalAfter: cleanRecords.length,
      removedExcessCount: removeIndices.size,
      excessRemovedNosSample: excessRemovedNos.slice(0, 25),
      overlappingNosFixedCount: overlappingNosFixed.length,
      overlappingNosFixedSample: overlappingNosFixed.slice(0, 25),
      sameMatanDifferentSanadCount,
      missingNumbersTotal: missingAudit.missingTotal,
      missingNumberRangesSample: missingAudit.missingRanges,
      duplicateGroupsSample,
      summaryMalay,
    },
  };
}

/**
 * Convenience wrapper to sanitize Hadith[] from Kitab 18 Imam (used during load/import/save)
 */
export function sanitizeKitabHadithsWithDoubleCheck(
  hadiths: Hadith[],
  bookId: string,
  kitabName = bookId
): { cleanHadiths: Hadith[]; report: BookIntegrityAuditReport } {
  const mapped = hadiths.map((h) => ({
    ...h,
    completenessExtra:
      (h.sanadChain?.length ? 50 : 0) +
      (h.crossRefs ? 40 : 0) +
      (h.matanSuperiority ? 30 : 0),
  }));
  const { cleanRecords, report } = runDoubleCheckAuditAndSanitize(mapped, bookId, kitabName);
  const cleanHadiths: Hadith[] = cleanRecords.map(({ completenessExtra: _extra, ...rest }) => rest);
  return { cleanHadiths, report };
}

/**
 * Convenience wrapper for the 5 Da'if & Maudu' corpora inside Modul Darjat Hadis
 */
export function auditDaifBookCorpusEntries(
  entries: DaifBookHadithEntry[],
  bookId: string,
  kitabName: string
): BookIntegrityAuditReport {
  const mapped: GenericHadithRecordForAudit[] = entries.map((e) => ({
    id: `${bookId}-${e.n}`,
    noHadith: String(e.n),
    matanArab: e.matanArab,
    sanadArab: e.takhrijArab || e.hukumArab,
    terjemahan: e.terjemahanMelayu,
    faedah: e.takhrijArab,
  }));
  const { report } = runDoubleCheckAuditAndSanitize(mapped, bookId, kitabName);
  return report;
}

/**
 * Bahagian 6.3 — Strict Pre-Validation When Adding or Replacing a Hadith in a Book.
 * Checks:
 * 1) Candidate hadith_number MUST NOT collide with any existing hadith in the same book.
 * 2) Candidate (matan + sanad) MUST NOT duplicate an existing record simultaneously in the same book.
 *    (Same matan with DIFFERENT sanad is explicitly permitted as mutaba'ah/syahid.)
 */
export function validateHadithAdditionOrReplacement(
  existingRecords: GenericHadithRecordForAudit[],
  candidate: {
    noHadith: string;
    matanArab: string;
    sanadArab: string;
    terjemahan?: string;
    replacingRecordId?: string;
  }
): ReplacementValidationResult {
  const candidateNo = candidate.noHadith.trim();
  if (!candidateNo) {
    return {
      allowed: false,
      duplicate_number: false,
      duplicate_matan_sanad: false,
      same_matan_different_sanad: false,
      unique_hadith_numbers: false,
      messageMalay: 'Sila masukkan nombor hadis yang sah sebelum penggantian atau penambahan.',
    };
  }

  const activePool = candidate.replacingRecordId
    ? existingRecords.filter((r) => r.id !== candidate.replacingRecordId)
    : existingRecords;

  // 1. Strict Number Uniqueness Check
  const numberCollision = activePool.find(
    (r) => String(r.noHadith || '').trim().toLowerCase() === candidateNo.toLowerCase()
  );
  if (numberCollision) {
    return {
      allowed: false,
      duplicate_number: true,
      duplicate_matan_sanad: false,
      same_matan_different_sanad: false,
      unique_hadith_numbers: false,
      conflictingNo: numberCollision.noHadith,
      messageMalay: `DITOLAK (duplicate_number = true): Nombor hadis #${candidateNo} sudah wujud dalam kitab ini. Nombor hadis baharu atau ganti mesti unik dan tidak boleh bertindih.`,
    };
  }

  // 2. Simultaneous (Matan + Sanad) Prohibition Double-Check
  const candNorm = extractNormalizedMatanAndSanad(
    candidate.matanArab,
    candidate.sanadArab,
    candidate.terjemahan
  );

  if (candNorm.matanNorm.length >= 6) {
    let sameMatanDiffSanad = false;
    for (const rec of activePool) {
      const recNorm = extractNormalizedMatanAndSanad(
        rec.matanArab,
        rec.sanadArab,
        rec.terjemahan
      );
      if (recNorm.matanNorm === candNorm.matanNorm) {
        if (recNorm.sanadNorm === candNorm.sanadNorm) {
          return {
            allowed: false,
            duplicate_number: false,
            duplicate_matan_sanad: true,
            same_matan_different_sanad: false,
            unique_hadith_numbers: true,
            conflictingRecordNo: rec.noHadith,
            messageMalay: `DITOLAK (duplicate_matan_sanad = true): Gabungan MATAN dan SANAD ini sama serentak dengan Hadis #${rec.noHadith} dalam kitab yang sama. Larangan mutlak duplikasi (Matan + Sanad) dikuatkuasakan.`,
          };
        }
        sameMatanDiffSanad = true;
      }
    }

    if (sameMatanDiffSanad) {
      return {
        allowed: true,
        duplicate_number: false,
        duplicate_matan_sanad: false,
        same_matan_different_sanad: true,
        unique_hadith_numbers: true,
        messageMalay: `LULUS (unique_hadith_numbers = true): Nombor hadis #${candidateNo} adalah unik. Matan ini menyamai riwayat sedia ada tetapi SANAD berbeza — diiktiraf sebagai jalur penguat (mutaba’ah / syahid) dan BUKAN ralat duplikasi.`,
      };
    }
  }

  return {
    allowed: true,
    duplicate_number: false,
    duplicate_matan_sanad: false,
    same_matan_different_sanad: false,
    unique_hadith_numbers: true,
    messageMalay: `LULUS — TIADA DUPLIKASI: Nombor hadis #${candidateNo} disahkan unik (duplicate_number = false) dan gabungan Matan + Sanad disahkan tidak bertindih dengan mana-mana hadis sedia ada dalam kitab ini.`,
  };
}

// Cached fetcher for the precomputed dataset cleanup report (/data/integrity-audit-report.json)
let cachedPersistedReport: PersistedIntegrityAuditPayload | null = null;
let inflightPersistedReport: Promise<PersistedIntegrityAuditPayload | null> | null = null;

export async function loadPersistedIntegrityAuditReport(): Promise<PersistedIntegrityAuditPayload | null> {
  if (cachedPersistedReport) return cachedPersistedReport;
  if (inflightPersistedReport) return inflightPersistedReport;

  inflightPersistedReport = fetch('/data/integrity-audit-report.json')
    .then(async (res) => {
      if (!res.ok) return null;
      const json = (await res.json()) as PersistedIntegrityAuditPayload;
      cachedPersistedReport = json;
      inflightPersistedReport = null;
      return json;
    })
    .catch(() => {
      inflightPersistedReport = null;
      return null;
    });

  return inflightPersistedReport;
}
