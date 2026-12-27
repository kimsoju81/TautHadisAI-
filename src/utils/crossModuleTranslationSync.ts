import { ASBAB_NUZUL_DATA } from '../data/asbabNuzulData';
import { MUSTALAH_BOOKS_FULL_DATA } from '../data/mustalahBooksFullData';
import { OFFLINE_SURAHS, SURAH_LIST } from '../data/quranData';
import { RIJAL_BOOKS_DATA, RIJAL_DATA } from '../data/rijalData';
import { SIRAH_BOOKS_DATA } from '../data/sirahData';
import { TAFSIR_BOOKS_DATA } from '../data/tafsirData';
import { TAUHID_BOOKS_FULL_DATA } from '../data/tauhidBooksFullData';

export type ModuleId =
  | 'kitab'
  | 'quran'
  | 'perawi'
  | 'tafsir'
  | 'asbab'
  | 'tauhid'
  | 'mazhab'
  | 'darjat'
  | 'sirah'
  | 'hadis-daif';

export const MODULE_LABELS: Record<ModuleId, string> = {
  kitab: 'Kitab Hadis',
  quran: 'Al-Quran',
  perawi: 'Perawi / Rijal',
  tafsir: 'Tafsir Al-Quran',
  asbab: 'Asbabul Nuzul',
  tauhid: 'Tauhid',
  mazhab: 'Fiqah Mazhab',
  darjat: 'Darjat / Mustalah',
  sirah: 'Sirah Nabawi',
  'hadis-daif': 'Hadis Daif & Maudu',
};

export const ALL_MODULE_IDS: ModuleId[] = [
  'kitab',
  'quran',
  'perawi',
  'tafsir',
  'asbab',
  'tauhid',
  'mazhab',
  'darjat',
  'sirah',
  'hadis-daif',
];

export const MODULE_TRANSLATIONS_UPDATED_EVENT = 'kitab18-module-translations-updated';

interface ModuleDbSpec {
  dbName: string;
  storeName: string;
  lsPrefix: string;
}

const MODULE_DB_SPECS: Record<ModuleId, ModuleDbSpec> = {
  kitab: {
    dbName: 'kitab_hadis_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'kitab_hadis_mustakim_idb_fallback::',
  },
  quran: {
    dbName: 'quran_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'quran_mustakim_idb_fallback::',
  },
  perawi: {
    dbName: 'rijal_perawi_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'rijal_perawi_mustakim_idb_fallback::',
  },
  tafsir: {
    dbName: 'tafsir_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'tafsir_mustakim_idb_fallback::',
  },
  asbab: {
    dbName: 'asbab_nuzul_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'asbab_nuzul_mustakim_idb_fallback::',
  },
  tauhid: {
    dbName: 'tauhid_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'tauhid_mustakim_idb_fallback::',
  },
  mazhab: {
    dbName: 'mazhab_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'mazhab_mustakim_idb_fallback::',
  },
  darjat: {
    dbName: 'darjat_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'darjat_mustakim_idb_fallback::',
  },
  sirah: {
    dbName: 'sirah_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'sirah_mustakim_idb_fallback::',
  },
  'hadis-daif': {
    dbName: 'hadis_daif_mustakim_cache_db',
    storeName: 'page_translations',
    lsPrefix: 'hadis_daif_mustakim_idb_fallback::',
  },
};

export interface GenericModulePageCacheRecord {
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

export interface NormalizedCrossModuleRecord {
  id: string;
  moduleId: ModuleId;
  moduleLabel: string;
  kitabId: string;
  kitabNama: string;
  recordType: 'hadith' | 'page' | 'entry' | 'rijal';
  noHadith: string;
  bab: string;
  babMelayu?: string;
  jilid?: number;
  mukaSurat?: number;
  cacheKey?: string;
  matanArab: string;
  terjemahan: string;
  sanadArab: string;
  sanadTerjemahan: string;
  syarahArab?: string;
  syarahTerjemahan?: string;
  faedah: string;
}

const openedModuleDbPromises = new Map<ModuleId, Promise<IDBDatabase | null>>();

function openModuleCacheDb(moduleId: ModuleId): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  const existing = openedModuleDbPromises.get(moduleId);
  if (existing) return existing;

  const spec = MODULE_DB_SPECS[moduleId];
  const promise = new Promise<IDBDatabase | null>((resolve) => {
    try {
      const req = window.indexedDB.open(spec.dbName, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(spec.storeName)) {
          const store = db.createObjectStore(spec.storeName, { keyPath: 'cacheKey' });
          store.createIndex('by_bookId', 'bookId', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  openedModuleDbPromises.set(moduleId, promise);
  return promise;
}

export function buildModulePageCacheKey(
  bookId: string,
  jilid: number | string,
  mukaSurat: number | string
): string {
  const cleanBook = String(bookId || '').trim();
  const cleanJilid = Number(jilid) >= 0 ? Math.trunc(Number(jilid)) : 1;
  const cleanPage = Number(mukaSurat) || 1;
  return `${cleanBook}::jilid-${cleanJilid}::ms-${cleanPage}`;
}

export function emitModuleTranslationsUpdated(detail: {
  moduleId?: ModuleId;
  bookId?: string;
  cacheKey?: string;
}) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(MODULE_TRANSLATIONS_UPDATED_EVENT, { detail }));
  }
}

export async function readAllCachedRecordsForModule(
  moduleId: ModuleId
): Promise<Map<string, GenericModulePageCacheRecord>> {
  const result = new Map<string, GenericModulePageCacheRecord>();
  const spec = MODULE_DB_SPECS[moduleId];
  const db = await openModuleCacheDb(moduleId);

  if (db) {
    try {
      const rows = await new Promise<GenericModulePageCacheRecord[]>((resolve) => {
        const tx = db.transaction(spec.storeName, 'readonly');
        const req = tx.objectStore(spec.storeName).getAll();
        req.onsuccess = () => resolve((req.result as GenericModulePageCacheRecord[]) || []);
        req.onerror = () => resolve([]);
      });
      for (const row of rows) {
        if (row && row.cacheKey) {
          result.set(row.cacheKey, row);
        }
      }
    } catch {
      // Abaikan ralat bacaan IDB
    }
  }

  if (typeof window !== 'undefined') {
    try {
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith(spec.lsPrefix)) {
          const raw = window.localStorage.getItem(key);
          if (!raw) continue;
          const parsed = JSON.parse(raw) as GenericModulePageCacheRecord;
          if (parsed && parsed.cacheKey && !result.has(parsed.cacheKey)) {
            result.set(parsed.cacheKey, parsed);
          }
        }
      }
    } catch {
      // Abaikan ralat localStorage
    }
  }

  return result;
}

export async function writeBackModulePageTranslationsBatch(
  updates: Array<{
    moduleId: ModuleId;
    record: GenericModulePageCacheRecord;
  }>
): Promise<void> {
  if (updates.length === 0) return;
  const grouped = new Map<ModuleId, GenericModulePageCacheRecord[]>();
  const touchedBooks = new Set<string>();

  for (const item of updates) {
    const arr = grouped.get(item.moduleId) ?? [];
    arr.push(item.record);
    grouped.set(item.moduleId, arr);
    touchedBooks.add(`${item.moduleId}::${item.record.bookId}`);
  }

  for (const [moduleId, records] of grouped.entries()) {
    const spec = MODULE_DB_SPECS[moduleId];
    const db = await openModuleCacheDb(moduleId);
    if (db) {
      try {
        await new Promise<void>((resolve) => {
          const tx = db.transaction(spec.storeName, 'readwrite');
          const store = tx.objectStore(spec.storeName);
          for (const rec of records) {
            store.put(rec);
          }
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        });
      } catch {
        // Fallback ke localStorage di bawah
      }
    }
    if (typeof window !== 'undefined') {
      for (const rec of records.slice(0, 60)) {
        try {
          window.localStorage.setItem(`${spec.lsPrefix}${rec.cacheKey}`, JSON.stringify(rec));
        } catch {
          break;
        }
      }
    }
  }

  for (const token of touchedBooks) {
    const [moduleId, bookId] = token.split('::');
    emitModuleTranslationsUpdated({
      moduleId: moduleId as ModuleId,
      bookId,
    });
  }
}

export function extractNormalizedModuleRecordsFromPayload(params: {
  moduleId: ModuleId;
  bookId: string;
  kitabNama: string;
  payload: unknown;
  cachedPageTranslations?: Map<string, GenericModulePageCacheRecord>;
}): NormalizedCrossModuleRecord[] {
  const { moduleId, bookId, kitabNama, payload, cachedPageTranslations } = params;
  if (!payload || typeof payload !== 'object') return [];
  const obj = payload as Record<string, unknown>;
  const moduleLabel = MODULE_LABELS[moduleId];
  const out: NormalizedCrossModuleRecord[] = [];

  const rawHalaman = Array.isArray(obj.halaman) ? (obj.halaman as Record<string, unknown>[]) : [];
  const rawEntries = Array.isArray(obj.entries) ? (obj.entries as Record<string, unknown>[]) : [];
  const rawHadiths = Array.isArray(obj.hadiths) ? (obj.hadiths as Record<string, unknown>[]) : [];

  if (rawHalaman.length > 0) {
    for (let idx = 0; idx < rawHalaman.length; idx++) {
      const h = rawHalaman[idx];
      const jilid =
        typeof h.jilid === 'number' && Number.isFinite(h.jilid)
          ? Math.trunc(h.jilid)
          : Number.isFinite(Number(h.jilid)) && h.jilid !== '' && h.jilid !== null
            ? Math.trunc(Number(h.jilid))
            : 1;
      const mukaSurat = Number(h.muka_surat) || idx + 1;
      const cacheKey = buildModulePageCacheKey(bookId, jilid, mukaSurat);
      const cached = cachedPageTranslations?.get(cacheKey);
      const baseTerj = String(h.terjemahan_melayu || h.terjemahanMelayu || h.terjemahan || '').trim();
      const effectiveTerj = cached?.terjemahan_melayu || baseTerj;
      const baseTajukMs = String(h.tajuk_melayu || '').trim();
      const effectiveTajukMs = cached?.tajuk_melayu || baseTajukMs;
      const baseNota = String(h.nota_kaki || '').trim();
      const effectiveNotaMs = cached?.nota_kaki_melayu || String(h.nota_kaki_melayu || '').trim();

      out.push({
        id: `${moduleId}::${cacheKey}`,
        moduleId,
        moduleLabel,
        kitabId: bookId,
        kitabNama,
        recordType: 'page',
        noHadith: `Jil.${jilid} Hlm.${mukaSurat}`,
        bab: String(h.tajuk || kitabNama),
        babMelayu: effectiveTajukMs || undefined,
        jilid,
        mukaSurat,
        cacheKey,
        matanArab: String(h.teks_arab || h.matanArab || ''),
        terjemahan: effectiveTerj,
        sanadArab: '',
        sanadTerjemahan: '',
        syarahArab: baseNota || undefined,
        syarahTerjemahan: effectiveNotaMs || undefined,
        faedah: effectiveNotaMs,
      });
    }
    return out;
  }

  if (rawEntries.length > 0) {
    for (let idx = 0; idx < rawEntries.length; idx++) {
      const e = rawEntries[idx];
      const jilid =
        typeof e.jilid === 'number' && Number.isFinite(e.jilid)
          ? Math.trunc(e.jilid)
          : Number.isFinite(Number(e.vol))
            ? Math.trunc(Number(e.vol))
            : 1;
      const mukaSurat =
        Number(e.halaman) || Number(e.shamelaPage) || Number(e.muka_surat) || Number(e.n) || idx + 1;
      const cacheKey = buildModulePageCacheKey(bookId, jilid, mukaSurat);
      const cached = cachedPageTranslations?.get(cacheKey);

      const matanArab = String(
        e.matanArab || e.arabicText || e.teks_arab || e.petikanArab || ''
      ).trim();
      const baseTerj = String(
        e.terjemahanMelayu || e.malayTranslation || e.terjemahan_melayu || e.terjemahan || ''
      ).trim();
      const effectiveTerj = cached?.terjemahan_melayu || baseTerj;

      const bab = String(
        e.bab || e.chapterTitleAr || e.topicAr || e.tajuk || kitabNama
      ).trim();
      const babMelayu =
        cached?.tajuk_melayu ||
        String(e.chapterTitleMs || e.tajuk_melayu || '').trim() ||
        undefined;

      const syarahArab = [e.syarahArab, e.hukumArab, e.takhrijArab, e.notaKakiArab, e.footnotesAr, e.komentarUlamaArab]
        .filter((x) => typeof x === 'string' && x.trim().length > 0)
        .join('\n')
        .trim();
      const syarahTerjemahan =
        cached?.nota_kaki_melayu ||
        String(e.terjemahanSyarah || e.nota_kaki_melayu || '').trim() ||
        undefined;

      out.push({
        id: `${moduleId}::${cacheKey}`,
        moduleId,
        moduleLabel,
        kitabId: bookId,
        kitabNama,
        recordType: 'entry',
        noHadith: String(e.noAsal || e.n || `Jil.${jilid} Hlm.${mukaSurat}`),
        bab,
        babMelayu,
        jilid,
        mukaSurat,
        cacheKey,
        matanArab,
        terjemahan: effectiveTerj,
        sanadArab: '',
        sanadTerjemahan: '',
        syarahArab: syarahArab || undefined,
        syarahTerjemahan,
        faedah: syarahTerjemahan || '',
      });
    }
    return out;
  }

  if (rawHadiths.length > 0 && moduleId !== 'kitab') {
    for (let idx = 0; idx < rawHadiths.length; idx++) {
      const h = rawHadiths[idx];
      const recId = String(h.id || `${bookId}-${idx + 1}`);
      const jilid = Number(h.jilid) || 1;
      const mukaSurat = Number(h.mukaSurat) || idx + 1;
      const cacheKey = buildModulePageCacheKey(bookId, jilid, mukaSurat);
      const cached = cachedPageTranslations?.get(cacheKey);
      out.push({
        id: `${moduleId}::${recId}`,
        moduleId,
        moduleLabel,
        kitabId: bookId,
        kitabNama,
        recordType: 'hadith',
        noHadith: String(h.noHadith || idx + 1),
        bab: String(h.bab || kitabNama),
        jilid,
        mukaSurat,
        cacheKey,
        matanArab: String(h.matanArab || ''),
        terjemahan: cached?.terjemahan_melayu || String(h.terjemahan || ''),
        sanadArab: String(h.sanadArab || ''),
        sanadTerjemahan: String(h.sanadTerjemahan || ''),
        faedah: String(h.faedah || ''),
      });
    }
  }

  return out;
}

export function collectInMemoryModuleRecords(): NormalizedCrossModuleRecord[] {
  const out: NormalizedCrossModuleRecord[] = [];

  // 1. Perawi / Rijal (RIJAL_DATA + contoh entri RIJAL_BOOKS_DATA)
  for (const r of RIJAL_DATA) {
    out.push({
      id: `perawi::rijal::${r.id}`,
      moduleId: 'perawi',
      moduleLabel: MODULE_LABELS.perawi,
      kitabId: 'rijal-teras',
      kitabNama: 'Direktori Perawi Teras (Rijal Al-Hadith)',
      recordType: 'rijal',
      noHadith: r.id,
      bab: `${r.nama} (${r.kategori})`,
      matanArab: `${r.namaArab} ${r.kunyah ? `— ${r.kunyah}` : ''}`.trim(),
      terjemahan: `${r.biografiRingkas} ${r.tahunWafat ? `(${r.tahunWafat})` : ''}`.trim(),
      sanadArab: '',
      sanadTerjemahan: '',
      faedah: r.jarhWaTadil || r.pandanganUlama || '',
    });
  }

  for (const book of RIJAL_BOOKS_DATA) {
    for (let idx = 0; idx < book.contohEntri.length; idx++) {
      const ent = book.contohEntri[idx];
      const cacheKey = buildModulePageCacheKey(book.id, 1, idx + 1);
      out.push({
        id: `perawi::${cacheKey}`,
        moduleId: 'perawi',
        moduleLabel: MODULE_LABELS.perawi,
        kitabId: book.id,
        kitabNama: book.judul,
        recordType: 'entry',
        noHadith: ent.id || String(idx + 1),
        bab: `${ent.namaPerawi} (${ent.tabaqahAtauKategori})`,
        jilid: 1,
        mukaSurat: idx + 1,
        cacheKey,
        matanArab: ent.petikanArab,
        terjemahan: ent.terjemahanMelayu,
        sanadArab: '',
        sanadTerjemahan: '',
        faedah: ent.ulasanKitab,
      });
    }
  }

  // 2. Asbabul Nuzul (ASBAB_NUZUL_DATA)
  for (const k of ASBAB_NUZUL_DATA) {
    for (let idx = 0; idx < k.entri.length; idx++) {
      const e = k.entri[idx];
      const cacheKey = buildModulePageCacheKey(k.id, 1, idx + 1);
      out.push({
        id: `asbab::${cacheKey}`,
        moduleId: 'asbab',
        moduleLabel: MODULE_LABELS.asbab,
        kitabId: k.id,
        kitabNama: k.nama,
        recordType: 'entry',
        noHadith: `${e.surah} (${e.noAyat})`,
        bab: e.tema || `${e.surah} Ayat ${e.noAyat}`,
        jilid: 1,
        mukaSurat: idx + 1,
        cacheKey,
        matanArab: e.ayatArab,
        terjemahan: `${e.terjemahanAyat}${e.ringkasanAsbab ? `\n\n${e.ringkasanAsbab}` : ''}`.trim(),
        sanadArab: '',
        sanadTerjemahan: '',
        faedah: e.sumberRiwayat,
      });
    }
  }

  // 3. Tauhid (TAUHID_BOOKS_FULL_DATA)
  for (const b of TAUHID_BOOKS_FULL_DATA) {
    for (const bab of b.senaraiBab) {
      const cacheKey = buildModulePageCacheKey(b.id, 1, bab.noBab);
      out.push({
        id: `tauhid::${cacheKey}`,
        moduleId: 'tauhid',
        moduleLabel: MODULE_LABELS.tauhid,
        kitabId: b.id,
        kitabNama: b.judul,
        recordType: 'entry',
        noHadith: `Bab ${bab.noBab}`,
        bab: bab.tajukArab || bab.tajukBab,
        babMelayu: bab.tajukBab,
        jilid: 1,
        mukaSurat: bab.noBab,
        cacheKey,
        matanArab: bab.petikanArab,
        terjemahan: bab.terjemahanPetikan,
        sanadArab: '',
        sanadTerjemahan: '',
        syarahTerjemahan: bab.huraianBab,
        faedah: bab.kaedahUtama,
      });
    }
  }

  // 4. Darjat & Mustalah (MUSTALAH_BOOKS_FULL_DATA)
  for (const b of MUSTALAH_BOOKS_FULL_DATA) {
    for (const bab of b.senaraiBab) {
      const cacheKey = buildModulePageCacheKey(b.id, 1, bab.noBab);
      out.push({
        id: `darjat::${cacheKey}`,
        moduleId: 'darjat',
        moduleLabel: MODULE_LABELS.darjat,
        kitabId: b.id,
        kitabNama: b.judul,
        recordType: 'entry',
        noHadith: `Bab ${bab.noBab}`,
        bab: bab.tajukArab || bab.tajukBab,
        babMelayu: bab.tajukBab,
        jilid: 1,
        mukaSurat: bab.noBab,
        cacheKey,
        matanArab: bab.petikanArab,
        terjemahan: bab.terjemahanPetikan,
        sanadArab: '',
        sanadTerjemahan: '',
        syarahTerjemahan: bab.huraianBab,
        faedah: bab.kaedahPenilaian,
      });
    }
  }

  // 5. Tafsir (TAFSIR_BOOKS_DATA)
  for (const b of TAFSIR_BOOKS_DATA) {
    for (const bab of b.senaraiBab) {
      const cacheKey = buildModulePageCacheKey(b.id, 1, bab.noBab);
      out.push({
        id: `tafsir::${cacheKey}`,
        moduleId: 'tafsir',
        moduleLabel: MODULE_LABELS.tafsir,
        kitabId: b.id,
        kitabNama: b.nama,
        recordType: 'entry',
        noHadith: `Bab ${bab.noBab}`,
        bab: bab.tajukArab || bab.tajukBab,
        babMelayu: bab.tajukBab,
        jilid: 1,
        mukaSurat: bab.noBab,
        cacheKey,
        matanArab: bab.petikanArab,
        terjemahan: bab.terjemahanPetikan,
        sanadArab: '',
        sanadTerjemahan: '',
        syarahTerjemahan: bab.huraianBab,
        faedah: bab.kaedahPenilaian,
      });
    }
  }

  // 6. Sirah bab teras (SIRAH_BOOKS_DATA)
  for (const b of SIRAH_BOOKS_DATA) {
    for (let idx = 0; idx < b.senaraiBab.length; idx++) {
      const bab = b.senaraiBab[idx];
      const jilid = Number(bab.jilid) || 1;
      const mukaSurat = Number(bab.mukaSurat) || idx + 1;
      const cacheKey = buildModulePageCacheKey(b.id, jilid, mukaSurat);
      out.push({
        id: `sirah::teras::${b.id}::${bab.id}`,
        moduleId: 'sirah',
        moduleLabel: MODULE_LABELS.sirah,
        kitabId: b.id,
        kitabNama: b.nama,
        recordType: 'entry',
        noHadith: bab.babNumber,
        bab: bab.judulArab || bab.judulBab,
        babMelayu: bab.judulBab,
        jilid,
        mukaSurat,
        cacheKey,
        matanArab: bab.judulArab,
        terjemahan: `${bab.judulBab} — ${bab.ringkasan}`.trim(),
        sanadArab: '',
        sanadTerjemahan: '',
        faedah: '',
      });
    }
  }

  // 7. Al-Quran luar talian teras (OFFLINE_SURAHS)
  for (const [surahNumStr, ayahs] of Object.entries(OFFLINE_SURAHS)) {
    const surahNum = Number(surahNumStr);
    const meta = SURAH_LIST.find((s) => s.number === surahNum);
    const bookId = `quran-surah-${surahNum}`;
    const kitabNama = meta ? `Surah ${meta.nameMelayu} (${meta.nameArab})` : `Surah ${surahNum}`;
    for (const a of ayahs) {
      const juzuk = meta?.juzukStart || 1;
      const cacheKey = buildModulePageCacheKey(bookId, juzuk, a.ayahNumber);
      out.push({
        id: `quran::${cacheKey}`,
        moduleId: 'quran',
        moduleLabel: MODULE_LABELS.quran,
        kitabId: bookId,
        kitabNama,
        recordType: 'entry',
        noHadith: `${surahNum}:${a.ayahNumber}`,
        bab: kitabNama,
        jilid: juzuk,
        mukaSurat: a.ayahNumber,
        cacheKey,
        matanArab: a.arabic,
        terjemahan: a.malay,
        sanadArab: '',
        sanadTerjemahan: '',
        faedah: '',
      });
    }
  }

  return out;
}
