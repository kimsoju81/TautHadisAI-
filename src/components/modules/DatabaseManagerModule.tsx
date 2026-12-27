import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  BookOpenText,
  BookText,
  CheckCircle2,
  ChevronDown,
  Compass,
  Database,
  Download,
  FileJson,
  HardDrive,
  Languages,
  Layers,
  Loader2,
  Plus,
  RotateCcw,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import type {
  Hadith,
  HadithManifest,
  HadithStatus,
  Kitab,
  Rijal,
  TopikId,
} from '../../types/hadith';
import {
  clearAllDbHadiths,
  clearAllOfflineModulePacks,
  deleteKitabFromDb,
  deleteOfflineModulePack,
  fetchAndCacheModuleJsonPack,
  fetchKitabJsonDataset,
  fetchMasterManifest,
  getOfflineModulePack,
  listOfflineModulePackMetas,
  parseUploadedHadithFile,
  saveHadithsToDb,
  type MasterModuleManifest,
  type OfflineModulePackMeta,
} from '../../utils/hadithDb';
import { fetchShardedBookJson } from '../../utils/shardedJsonLoader';
import { RIJAL_BOOKS_DATA } from '../../data/rijalData';
import { JUZUK_LIST, SURAH_LIST } from '../../data/quranData';
import { TAFSIR_BOOKS_DATA } from '../../data/tafsirData';
import { ASBAB_NUZUL_DATA } from '../../data/asbabNuzulData';
import { TAUHID_BOOKS_FULL_DATA } from '../../data/tauhidBooksFullData';
import { MAZHAB_BOOKS_FULL_DATA } from '../../data/mazhabBooksFullData';
import { SYAFII_SCHOLAR_BOOKS_ARABIC } from '../../data/turathArabicTextsData';
import { MUSTALAH_BOOKS_FULL_DATA } from '../../data/hadithGradingRefData';
import { DAIF_MAUDU_CORPUS_META } from '../../data/daifMauduCorpusLoader';
import { MUSTALAH_CORPUS_META } from '../../data/mustalahCorpusLoader';
import { SIRAH_BOOKS_DATA, type SirahBookId } from '../../data/sirahData';
import { normalizeSearch } from '../../utils/arabic';
import { TranslationQueuePanel } from '../TranslationQueuePanel';
import { MultiBookIntegritySummaryCard } from '../HadithIntegrityAuditPanel';
import {
  doubleCheckAndProcessSingleItem,
  scanAndSyncTranslationQueue,
} from '../../utils/translationQueueEngine';
import { syncRijalAuditFromHadiths } from '../../utils/rijalAuditEngine';
import {
  clearAllSirahEntriesFromDb,
  deleteSirahBookFromDb,
  exportSirahOfflineBackupJson,
  getSirahCountsByBook,
  importSirahOfflineBackupJson,
  loadSirahBookBatchIntoDb,
  SIRAH_IDB_UPDATED_EVENT,
  syncSirahEntriesToPerawi,
} from '../../utils/sirahDb';

export type GlobalModuleCategoryId =
  | 'kitab'
  | 'sirah'
  | 'perawi'
  | 'quran'
  | 'tafsir'
  | 'asbab'
  | 'tauhid'
  | 'mazhab'
  | 'darjat'
  | 'hadis-daif';

export interface UnifiedDatabaseBookEntry {
  globalOrder: number;
  moduleOrder: number;
  moduleId: GlobalModuleCategoryId;
  moduleLabel: string;
  bookId: string;
  fileName: string;
  kitabName: string;
  arabicTitle?: string;
  imamName: string;
  deathYear: string;
  builtInLoadedCount: number;
  totalEntriesEstimate: number;
  unitLabel: string;
  editionNote: string;
}

interface DatabaseManagerModuleProps {
  manifest: HadithManifest;
  kitabList: Kitab[];
  allHadiths: Hadith[];
  storedHadiths: Hadith[];
  rijalList: Rijal[];
  storageEngine: 'IndexedDB' | 'LocalStorage';
  onRefreshStored: () => Promise<void>;
  onOpenKitab: (kitabId: string) => void;
  onOpenModuleBook?: (moduleId: GlobalModuleCategoryId, bookId: string) => void;
}

const TOPICS: TopikId[] = [
  'Iman',
  'Solat',
  'Ilmu',
  'Akhlak',
  'Muamalat',
  'Doa & Zikir',
  'Puasa & Zakat',
  'Adab & Keluarga',
];

const STATUS_OPTIONS: HadithStatus[] = [
  'Sahih',
  'Hasan',
  'Maqbul',
  'Hasan Sahih',
  'Sahih Li Ghairihi',
  'Daif',
  "Maudu'",
];

export const TEN_MODULES_SUMMARY: {
  id: GlobalModuleCategoryId;
  no: number;
  label: string;
  shortLabel: string;
  folderPath: string;
  bookCount: number;
  subtitle: string;
  icon: typeof BookOpen;
}[] = [
  {
    id: 'kitab',
    no: 1,
    label: 'Modul 1 · Kitab Hadis',
    shortLabel: 'Kitab Hadis (21)',
    folderPath: 'data/hadith/*.json',
    bookCount: 21,
    subtitle:
      "21 Kitab Induk Hadis (34 Fail · 176,308 Hadis · 115,195 Terjemahan BM · Bukhari → Al-Arba'in & Al-Adab al-Mufrad)",
    icon: BookOpen,
  },
  {
    id: 'quran',
    no: 2,
    label: 'Modul 2 · Al-Quran',
    shortLabel: 'Al-Quran (1)',
    folderPath: 'data/quran/*.json',
    bookCount: 1,
    subtitle: '1 Mushaf Induk (30 Juzuk · 114 Surah · 6,236 Ayat · 100% Terjemahan BM)',
    icon: BookOpenText,
  },
  {
    id: 'perawi',
    no: 3,
    label: 'Modul 3 · Perawi (Ilmu Rijal & Al-Kuna)',
    shortLabel: 'Perawi (9)',
    folderPath: 'data/rijal/*.json',
    bookCount: 9,
    subtitle: '9 Kitab Induk Ilmu Rijal & Al-Kuna (38,780 Biografi & Entri Perawi)',
    icon: Users,
  },
  {
    id: 'tafsir',
    no: 4,
    label: 'Modul 4 · Tafsir Al-Quran',
    shortLabel: 'Tafsir Al-Quran (5)',
    folderPath: 'data/tafsir/*.json',
    bookCount: 5,
    subtitle:
      '5 Kitab Induk Tafsir (37,491 Halaman Turath · 43,286 Petikan BM · Ibn Kathir → Al-Azhar Hamka)',
    icon: BookMarked,
  },
  {
    id: 'asbab',
    no: 5,
    label: 'Modul 5 · Asbab Al-Nuzul',
    shortLabel: 'Asbab Al-Nuzul (7)',
    folderPath: 'data/asbab/*.json',
    bookCount: 7,
    subtitle:
      '7 Kitab Riwayat Sebab Turun Ayat Al-Quran (8,680 Halaman Turath · 609 Riwayat Teras & 218 BM Al-Suyuti)',
    icon: BookText,
  },
  {
    id: 'tauhid',
    no: 6,
    label: 'Modul 6 · Tauhid & Akidah',
    shortLabel: 'Tauhid (14)',
    folderPath: 'data/tauhid/*.json',
    bookCount: 14,
    subtitle: '14 Kitab Induk Tauhid & 3 Manhaj Akidah (4,731 Halaman · 2,980 Terjemahan BM)',
    icon: Compass,
  },
  {
    id: 'mazhab',
    no: 7,
    label: 'Modul 7 · Mazhab Fiqah',
    shortLabel: 'Mazhab (37)',
    folderPath: 'data/mazhab/*.json',
    bookCount: 37,
    subtitle:
      "37 Kitab Fiqah (19 Kitab Induk 10 Mazhab + 18 Kitab Tokoh Syafi'i · 41 Fail · 97,977 Halaman · 47,378 BM)",
    icon: Scale,
  },
  {
    id: 'darjat',
    no: 8,
    label: 'Modul 8 · Darjat Hadis',
    shortLabel: 'Darjat Hadis (9)',
    folderPath: 'data/darjat/*.json',
    bookCount: 9,
    subtitle:
      '9 Kitab Mustalah al-Hadith & Takhrij Penilaian (13,390 Rekod & Halaman · 5,143 Terjemahan BM)',
    icon: ShieldCheck,
  },
  {
    id: 'sirah',
    no: 9,
    label: 'Modul 9 · Sirah Nabawiyyah',
    shortLabel: 'Sirah (7)',
    folderPath: 'data/sirah/*.json',
    bookCount: 7,
    subtitle:
      '7 Kitab Induk Sirah, Maghazi & Tabaqat (8 Fail · 22,569 Halaman · 19,057 BM · 654 Entri SIR-XXXX)',
    icon: BookOpen,
  },
  {
    id: 'hadis-daif',
    no: 10,
    label: "Modul 10 · Hadis Da'if & Maudu'",
    shortLabel: 'Hadis Daif (5)',
    folderPath: 'data/daif/*.json',
    bookCount: 5,
    subtitle:
      "5 Kitab Saringan Hadis Da'if & Maudu' (6 Fail · 12,521 Hadis · 2,470 Terjemahan BM)",
    icon: ShieldAlert,
  },
];

// Alias keserasian ke belakang
export const NINE_MODULES_SUMMARY = TEN_MODULES_SUMMARY;

export const TOTAL_ALL_MODULES_BOOKS = TEN_MODULES_SUMMARY.reduce(
  (sum, m) => sum + m.bookCount,
  0
);

export const OFFLINE_PACKS_UPDATED_EVENT = 'tauthadis:offline-packs-updated';

export interface OfflineBookTargetSpec {
  bookId: string;
  moduleId: GlobalModuleCategoryId;
  fileName: string;
  kitabName: string;
}

export function getAll109OfflineBookTargets(manifest: HadithManifest): OfflineBookTargetSpec[] {
  const targets: OfflineBookTargetSpec[] = [];

  // 1. Kitab Hadis (21)
  for (const b of manifest.books) {
    targets.push({
      bookId: b.bookId,
      moduleId: 'kitab',
      fileName: b.fileName,
      kitabName: b.kitabName,
    });
  }

  // 2. Al-Quran (1)
  targets.push({
    bookId: 'mushaf-uthmani-30-juzuk',
    moduleId: 'quran',
    fileName: 'data/quran/mushaf-uthmani-30-juzuk.json',
    kitabName: 'Al-Quran Al-Karim Rasm Uthmani (30 Juzuk · 114 Surah)',
  });

  // 3. Perawi / Ilmu Rijal (9)
  for (const b of RIJAL_BOOKS_DATA) {
    targets.push({
      bookId: b.id,
      moduleId: 'perawi',
      fileName: `data/rijal/${b.id}.json`,
      kitabName: b.judul,
    });
  }

  // 4. Tafsir Al-Quran (5)
  for (const b of TAFSIR_BOOKS_DATA) {
    targets.push({
      bookId: b.id,
      moduleId: 'tafsir',
      fileName: `data/tafsir/${b.id}.json`,
      kitabName: b.nama,
    });
  }

  // 5. Asbab Al-Nuzul (7)
  for (const b of ASBAB_NUZUL_DATA) {
    targets.push({
      bookId: b.id,
      moduleId: 'asbab',
      fileName: `data/asbab/${b.id}.json`,
      kitabName: b.nama,
    });
  }

  // 6. Tauhid & Akidah (14)
  for (const b of TAUHID_BOOKS_FULL_DATA) {
    targets.push({
      bookId: b.id,
      moduleId: 'tauhid',
      fileName: `data/tauhid/${b.id}.json`,
      kitabName: b.judul,
    });
  }

  // 7. Mazhab Fiqah (36)
  const addedMazhab = new Set<string>();
  for (const b of MAZHAB_BOOKS_FULL_DATA) {
    addedMazhab.add(b.id);
    targets.push({
      bookId: b.id,
      moduleId: 'mazhab',
      fileName: `data/mazhab/${b.id}.json`,
      kitabName: `${b.judulRingkas || b.judul} (${b.mazhabNama})`,
    });
  }
  for (const sBooks of Object.values(SYAFII_SCHOLAR_BOOKS_ARABIC)) {
    for (const sb of sBooks) {
      if (addedMazhab.has(sb.id)) continue;
      addedMazhab.add(sb.id);
      targets.push({
        bookId: sb.id,
        moduleId: 'mazhab',
        fileName: `data/mazhab/${sb.id}.json`,
        kitabName: `${sb.judul} (Mazhab Syafi'i · Tokoh)`,
      });
    }
  }

  // 8. Darjat Hadis (9)
  for (const b of MUSTALAH_BOOKS_FULL_DATA.filter((x) => x.group !== 'hadis-daif-maudu')) {
    targets.push({
      bookId: b.id,
      moduleId: 'darjat',
      fileName: `data/darjat/${b.id}.json`,
      kitabName: b.judul,
    });
  }

  // 9. Sirah Nabawiyyah (7)
  for (const b of SIRAH_BOOKS_DATA) {
    targets.push({
      bookId: b.id,
      moduleId: 'sirah',
      fileName: `data/sirah/${b.id}.json`,
      kitabName: b.nama,
    });
  }

  // 10. Hadis Da'if & Maudu' (5)
  for (const b of MUSTALAH_BOOKS_FULL_DATA.filter((x) => x.group === 'hadis-daif-maudu')) {
    targets.push({
      bookId: b.id,
      moduleId: 'hadis-daif',
      fileName: `data/daif/${b.id}.json`,
      kitabName: b.judul,
    });
  }

  return targets;
}

export async function getTotalCachedOfflineBooksCount(
  manifest: HadithManifest,
  storedHadiths: Hadith[]
): Promise<number> {
  const [sirahCounts, metas] = await Promise.all([
    getSirahCountsByBook(),
    listOfflineModulePackMetas(),
  ]);
  const storedByKitab = new Set<string>();
  for (const s of storedHadiths) {
    if (s.kitabId) storedByKitab.add(s.kitabId);
  }
  const metaByBook = new Map<string, number>();
  for (const m of metas) {
    if (m.recordCount > 0) metaByBook.set(m.bookId, m.recordCount);
  }

  const allTargets = getAll109OfflineBookTargets(manifest);
  let totalCachedBooks = 0;
  for (const t of allTargets) {
    const isCached =
      (metaByBook.get(t.bookId) ?? 0) > 0 ||
      storedByKitab.has(t.bookId) ||
      (t.moduleId === 'sirah' && (sirahCounts[t.bookId] ?? 0) > 0);
    if (isCached) {
      totalCachedBooks += 1;
    }
  }
  return totalCachedBooks;
}

export async function downloadAll109OfflineKitabPacks(
  manifest: HadithManifest,
  onProgress?: (info: { done: number; total: number; currentBook: string; cachedCount: number }) => void
): Promise<number> {
  const allTargets = getAll109OfflineBookTargets(manifest);
  // Utamakan 93 kitab modul ringan terlebih dahulu diikuti 21 kitab hadis supaya pantas & lancar
  const prioritized = [
    ...allTargets.filter((t) => t.moduleId !== 'kitab'),
    ...allTargets.filter((t) => t.moduleId === 'kitab'),
  ];

  const existingMetas = await listOfflineModulePackMetas();
  const cachedIds = new Set<string>(
    existingMetas.filter((m) => m.recordCount > 0).map((m) => m.bookId)
  );

  let done = 0;
  const total = prioritized.length;
  const CONCURRENCY = 5;

  for (let i = 0; i < prioritized.length; i += CONCURRENCY) {
    const batch = prioritized.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (item) => {
        try {
          if (!cachedIds.has(item.bookId)) {
            if (
              item.moduleId === 'sirah' &&
              SIRAH_BOOKS_DATA.some((sb) => sb.id === item.bookId)
            ) {
              const res = await loadSirahBookBatchIntoDb(item.bookId as SirahBookId);
              syncSirahEntriesToPerawi(res.entriesLoaded);
            }
            await fetchAndCacheModuleJsonPack({
              bookId: item.bookId,
              moduleId: item.moduleId,
              fileName: item.fileName,
              kitabName: item.kitabName,
            });
            cachedIds.add(item.bookId);
          }
        } catch {
          // Teruskan jika satu fail gagal supaya kitab lain selesai dimuat turun
        } finally {
          done += 1;
          onProgress?.({
            done,
            total,
            currentBook: item.kitabName,
            cachedCount: cachedIds.size,
          });
        }
      })
    );
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OFFLINE_PACKS_UPDATED_EVENT));
  }
  return cachedIds.size;
}

export function DatabaseManagerModule({
  manifest,
  kitabList,
  allHadiths,
  storedHadiths,
  rijalList,
  storageEngine,
  onRefreshStored,
  onOpenKitab,
  onOpenModuleBook,
}: DatabaseManagerModuleProps) {
  const [selectedModuleFilter, setSelectedModuleFilter] = useState<
    'semua' | GlobalModuleCategoryId
  >('semua');
  const [query, setQuery] = useState('');
  const [busyBookId, setBusyBookId] = useState<string | null>(null);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [bulkProgress, setBulkProgress] = useState<{ done: number; total: number } | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const [showMesinJana, setShowMesinJana] = useState(false);

  // Structured Entry Creator modal state
  const [builderBookId, setBuilderBookId] = useState<string | null>(null);
  const [noHadith, setNoHadith] = useState('');
  const [bab, setBab] = useState('');
  const [topik, setTopik] = useState<TopikId>('Iman');
  const [status, setStatus] = useState<HadithStatus>('Sahih');
  const [narrationCount, setNarrationCount] = useState(5);
  const [perawiId, setPerawiId] = useState('abu-hurairah');
  const [sanadArab, setSanadArab] = useState('');
  const [sanadTerjemahan, setSanadTerjemahan] = useState('');
  const [matanArab, setMatanArab] = useState('');
  const [terjemahan, setTerjemahan] = useState('');
  const [faedah, setFaedah] = useState('');
  const [afdaliyyahNote, setAfdaliyyahNote] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadTargetBookId, setUploadTargetBookId] = useState<string>('bukhari');
  const [sirahIdbCounts, setSirahIdbCounts] = useState<Record<string, number>>({});
  const [offlinePackMetas, setOfflinePackMetas] = useState<Record<string, OfflineModulePackMeta>>(
    {}
  );
  const [masterManifest, setMasterManifest] = useState<MasterModuleManifest | null>(null);

  const refreshOfflinePacksAndSirah = async () => {
    const [counts, metas] = await Promise.all([
      getSirahCountsByBook(),
      listOfflineModulePackMetas(),
    ]);
    setSirahIdbCounts(counts);
    const packMap: Record<string, OfflineModulePackMeta> = {};
    for (const m of metas) {
      packMap[m.bookId] = m;
    }
    setOfflinePackMetas(packMap);
  };

  useEffect(() => {
    void refreshOfflinePacksAndSirah();
    void fetchMasterManifest().then((m) => {
      if (m) setMasterManifest(m);
    });
    const onSirahUpdated = () => {
      void refreshOfflinePacksAndSirah();
    };
    window.addEventListener(SIRAH_IDB_UPDATED_EVENT, onSirahUpdated);
    window.addEventListener(OFFLINE_PACKS_UPDATED_EVENT, onSirahUpdated);
    return () => {
      window.removeEventListener(SIRAH_IDB_UPDATED_EVENT, onSirahUpdated);
      window.removeEventListener(OFFLINE_PACKS_UPDATED_EVENT, onSirahUpdated);
    };
  }, []);

  const countsByKitab = useMemo(() => {
    const map: Record<string, { total: number; stored: number }> = {};
    for (const h of allHadiths) {
      if (!map[h.kitabId]) map[h.kitabId] = { total: 0, stored: 0 };
      map[h.kitabId].total += 1;
    }
    for (const s of storedHadiths) {
      if (!map[s.kitabId]) map[s.kitabId] = { total: 0, stored: 0 };
      map[s.kitabId].stored += 1;
    }
    return map;
  }, [allHadiths, storedHadiths]);

  // Peta maklumat fail JSON sebenar daripada master-manifest.json
  const manifestBookInfoMap = useMemo(() => {
    const map: Record<
      string,
      {
        recordCount: number;
        translatedCount: number;
        partCount: number;
        byteSize: number;
        rawByteSize: number;
        exists: boolean;
      }
    > = {};
    if (masterManifest?.modules) {
      for (const mod of masterManifest.modules) {
        for (const b of mod.books) {
          if (b.isRedirect && map[b.bookId]) continue;
          const info = {
            recordCount: b.recordCount,
            translatedCount: b.translatedCount ?? 0,
            partCount: b.partCount ?? 1,
            byteSize: b.byteSize,
            rawByteSize: b.rawByteSize ?? b.byteSize,
            exists: b.exists,
          };
          map[b.bookId] = info;
          map[b.fileName] = info;
        }
      }
    }
    return map;
  }, [masterManifest]);

  const manifestModuleMap = useMemo(() => {
    const map: Record<
      string,
      {
        bookCount: number;
        physicalFileCount: number;
        totalRecordsInJson: number;
        totalTranslatedInJson: number;
        totalBytes: number;
        totalRawBytes: number;
      }
    > = {};
    if (masterManifest?.modules) {
      for (const mod of masterManifest.modules) {
        map[mod.moduleId] = {
          bookCount: mod.bookCount,
          physicalFileCount: mod.physicalFileCount ?? mod.bookCount,
          totalRecordsInJson: mod.totalRecordsInJson,
          totalTranslatedInJson: mod.totalTranslatedInJson ?? 0,
          totalBytes: mod.totalBytes,
          totalRawBytes: mod.totalRawBytes ?? mod.totalBytes,
        };
      }
    }
    return map;
  }, [masterManifest]);

  // Build the complete unified manifest across all 10 modules (115 Kitab & Mushaf Induk)
  const unifiedAllBooks = useMemo<UnifiedDatabaseBookEntry[]>(() => {
    const list: UnifiedDatabaseBookEntry[] = [];
    let globalOrder = 1;

    // 1. MODUL 1: KITAB HADIS (21 KITAB)
    manifest.books.forEach((b, idx) => {
      const k = kitabList.find((item) => item.id === b.bookId);
      const stat = countsByKitab[b.bookId];
      const jsonInfo = manifestBookInfoMap[b.fileName] ?? manifestBookInfoMap[b.bookId];
      const loadedCount = Math.max(
        stat?.total ?? 0,
        b.loadedHadithCount ?? 0,
        jsonInfo?.recordCount ?? 0
      );
      list.push({
        globalOrder: globalOrder++,
        moduleOrder: idx + 1,
        moduleId: 'kitab',
        moduleLabel: 'Modul 1 · Kitab Hadis',
        bookId: b.bookId,
        fileName: b.fileName,
        kitabName: b.kitabName,
        arabicTitle: k?.namaArab,
        imamName: b.imamName,
        deathYear: b.deathYear,
        builtInLoadedCount: loadedCount,
        totalEntriesEstimate: Math.max(b.totalEntriesEstimate, loadedCount),
        unitLabel: 'hadis',
        editionNote: b.editionNote,
      });
    });

    // 2. MODUL 2: AL-QURAN (1 MUSHAF INDUK · 30 JUZUK / 114 SURAH)
    list.push({
      globalOrder: globalOrder++,
      moduleOrder: 1,
      moduleId: 'quran',
      moduleLabel: 'Modul 2 · Al-Quran',
      bookId: 'mushaf-uthmani-30-juzuk',
      fileName: 'data/quran/mushaf-uthmani-30-juzuk.json',
      kitabName: 'Al-Quran Al-Karim Rasm Uthmani (30 Juzuk · 114 Surah)',
      arabicTitle: 'الْمُصْحَفُ الشَّرِيفُ بِالرَّسْمِ الْعُثْمَانِيِّ (٣٠ جُزْءًا · ١١٤ سُورَةً)',
      imamName: 'Wahyu Ilahi · Riwayat Hafs ‘an ‘Asim',
      deathYear: `${JUZUK_LIST.length} Juzuk · ${SURAH_LIST.length} Surah`,
      builtInLoadedCount: 6236,
      totalEntriesEstimate: 6236,
      unitLabel: 'ayat & surah',
      editionNote:
        'Mushaf Al-Quran Al-Karim 30 Juzuk (114 Surah, 6,236 Ayat) dengan terjemahan Bahasa Melayu & pautan kaji silang ke Hadis, Tafsir, Asbab al-Nuzul, Tauhid, dan Mazhab.',
    });

    // 3. MODUL 3: PERAWI / ILMU RIJAL & AL-KUNA (9 KITAB: 4 SILSILAH + 5 AL-KUNA)
    RIJAL_BOOKS_DATA.forEach((b, idx) => {
      const fileName = `data/rijal/${b.id}.json`;
      const jsonInfo = manifestBookInfoMap[fileName] ?? manifestBookInfoMap[b.id];
      const count = Math.max(b.totalLoadedEntries, jsonInfo?.recordCount ?? 0);
      list.push({
        globalOrder: globalOrder++,
        moduleOrder: idx + 1,
        moduleId: 'perawi',
        moduleLabel: 'Modul 3 · Perawi (Ilmu Rijal)',
        bookId: b.id,
        fileName,
        kitabName: b.judul,
        arabicTitle: b.judulArab,
        imamName: b.pengarang,
        deathYear: b.tahunWafat,
        builtInLoadedCount: count,
        totalEntriesEstimate: count,
        unitLabel: 'profil perawi',
        editionNote: `${b.anggaranEntriRingkas} · ${b.metodologiRingkas}`,
      });
    });

    // 4. MODUL 4: TAFSIR AL-QURAN (5 KITAB · 37,491 HALAMAN TURATH · 43,286 PETIKAN BM)
    TAFSIR_BOOKS_DATA.forEach((b, idx) => {
      const meta = MUSTALAH_CORPUS_META[b.id];
      const fileName = `data/tafsir/${b.id}.json`;
      const jsonInfo = manifestBookInfoMap[fileName] ?? manifestBookInfoMap[b.id];
      const entryCount = jsonInfo?.recordCount ?? meta?.totalCount ?? b.senaraiBab.length;
      list.push({
        globalOrder: globalOrder++,
        moduleOrder: idx + 1,
        moduleId: 'tafsir',
        moduleLabel: 'Modul 4 · Tafsir Al-Quran',
        bookId: b.id,
        fileName,
        kitabName: b.nama,
        arabicTitle: b.namaArab,
        imamName: b.pengarang,
        deathYear: b.tahunWafat,
        builtInLoadedCount: entryCount,
        totalEntriesEstimate: entryCount,
        unitLabel: 'halaman & tafsir surah',
        editionNote: meta?.sourceNote ?? `${b.anggaranJilid} · ${b.kategoriTafsir}`,
      });
    });

    // 5. MODUL 5: ASBAB AL-NUZUL (7 KITAB · 8,680 HALAMAN TURATH · 609 RIWAYAT TERAS)
    ASBAB_NUZUL_DATA.forEach((b, idx) => {
      const fileName = `data/asbab/${b.id}.json`;
      const jsonInfo = manifestBookInfoMap[fileName] ?? manifestBookInfoMap[b.id];
      const count = Math.max(b.entri.length, jsonInfo?.recordCount ?? 0);
      list.push({
        globalOrder: globalOrder++,
        moduleOrder: idx + 1,
        moduleId: 'asbab',
        moduleLabel: 'Modul 5 · Asbab Al-Nuzul',
        bookId: b.id,
        fileName,
        kitabName: b.nama,
        arabicTitle: b.namaArab,
        imamName: b.pengarang,
        deathYear: b.tahunWafat,
        builtInLoadedCount: count,
        totalEntriesEstimate: count,
        unitLabel: 'halaman & riwayat asbab',
        editionNote: b.metodologi,
      });
    });

    // 6. MODUL 6: TAUHID & AKIDAH (14 KITAB · 4,731 HALAMAN · 2,980 BM)
    TAUHID_BOOKS_FULL_DATA.forEach((b, idx) => {
      const meta = MUSTALAH_CORPUS_META[b.id];
      const fileName = `data/tauhid/${b.id}.json`;
      const jsonInfo = manifestBookInfoMap[fileName] ?? manifestBookInfoMap[b.id];
      const count = jsonInfo?.recordCount ?? meta?.totalCount ?? b.senaraiBab.length;
      list.push({
        globalOrder: globalOrder++,
        moduleOrder: idx + 1,
        moduleId: 'tauhid',
        moduleLabel: 'Modul 6 · Tauhid & Akidah',
        bookId: b.id,
        fileName,
        kitabName: b.judul,
        arabicTitle: b.judulArab,
        imamName: b.pengarang,
        deathYear: b.tahunWafat,
        builtInLoadedCount: count,
        totalEntriesEstimate: count,
        unitLabel: 'halaman & fasal matan',
        editionNote: meta?.sourceNote ?? `${b.groupLabel} · ${b.anggaranJilidAtauBab}`,
      });
    });

    // 7. MODUL 7: MAZHAB FIQAH (37 KITAB: 19 KITAB INDUK 10 MAZHAB + 18 KITAB TOKOH SYAFI'I)
    let mazhabModuleOrder = 1;
    const addedMazhabIds = new Set<string>();
    MAZHAB_BOOKS_FULL_DATA.forEach((b) => {
      addedMazhabIds.add(b.id);
      const meta = MUSTALAH_CORPUS_META[b.id];
      const fileName = `data/mazhab/${b.id}.json`;
      const jsonInfo = manifestBookInfoMap[fileName] ?? manifestBookInfoMap[b.id];
      const count = jsonInfo?.recordCount ?? meta?.totalCount ?? b.senaraiBab.length;
      list.push({
        globalOrder: globalOrder++,
        moduleOrder: mazhabModuleOrder++,
        moduleId: 'mazhab',
        moduleLabel: 'Modul 7 · Mazhab Fiqah',
        bookId: b.id,
        fileName,
        kitabName: `${b.judulRingkas || b.judul} (${b.mazhabNama})`,
        arabicTitle: b.judulArab,
        imamName: b.pengarang,
        deathYear: b.tahunWafat,
        builtInLoadedCount: count,
        totalEntriesEstimate: count,
        unitLabel: 'halaman & fasal fikah',
        editionNote: meta?.sourceNote ?? `${b.mazhabNama} · ${b.anggaranJilidAtauBab}`,
      });
    });

    for (const sBooks of Object.values(SYAFII_SCHOLAR_BOOKS_ARABIC)) {
      for (const sb of sBooks) {
        if (addedMazhabIds.has(sb.id)) continue;
        addedMazhabIds.add(sb.id);
        const meta = MUSTALAH_CORPUS_META[sb.id];
        const fileName = `data/mazhab/${sb.id}.json`;
        const jsonInfo = manifestBookInfoMap[fileName] ?? manifestBookInfoMap[sb.id];
        const count = jsonInfo?.recordCount ?? meta?.totalCount ?? 50;
        list.push({
          globalOrder: globalOrder++,
          moduleOrder: mazhabModuleOrder++,
          moduleId: 'mazhab',
          moduleLabel: 'Modul 7 · Mazhab Fiqah',
          bookId: sb.id,
          fileName,
          kitabName: `${sb.judul} (Mazhab Syafi'i · Tokoh)`,
          arabicTitle: sb.judulArab,
          imamName: sb.pengarang,
          deathYear: sb.tahunWafat,
          builtInLoadedCount: count,
          totalEntriesEstimate: count,
          unitLabel: 'halaman & fasal fikah',
          editionNote: meta?.sourceNote ?? `${sb.anggaranJilid} · ${sb.huraianManhajArab}`,
        });
      }
    }

    // 8. MODUL 8: DARJAT HADIS (9 KITAB · 13,390 REKOD · 5,143 BM)
    const darjatBooks = MUSTALAH_BOOKS_FULL_DATA.filter(
      (b) => b.group !== 'hadis-daif-maudu'
    );
    darjatBooks.forEach((b, idx) => {
      const meta = MUSTALAH_CORPUS_META[b.id];
      const fileName = `data/darjat/${b.id}.json`;
      const jsonInfo = manifestBookInfoMap[fileName] ?? manifestBookInfoMap[b.id];
      const count = jsonInfo?.recordCount ?? meta?.totalCount ?? b.senaraiBab.length;
      list.push({
        globalOrder: globalOrder++,
        moduleOrder: idx + 1,
        moduleId: 'darjat',
        moduleLabel: 'Modul 8 · Darjat Hadis',
        bookId: b.id,
        fileName,
        kitabName: b.judul,
        arabicTitle: b.judulArab,
        imamName: b.pengarang,
        deathYear: b.tahunWafat,
        builtInLoadedCount: count,
        totalEntriesEstimate: count,
        unitLabel: 'halaman & poin mustalah',
        editionNote: meta?.sourceNote ?? `${b.groupLabel} · ${b.anggaranJilidAtauBab}`,
      });
    });

    // 9. MODUL 9: SIRAH NABAWIYYAH (7 KITAB INDUK SIRAH, MAGHAZI & TABAQAT · 22,569 HALAMAN)
    SIRAH_BOOKS_DATA.forEach((b, idx) => {
      const idbCount = sirahIdbCounts[b.id] ?? 0;
      const fileName = `data/sirah/${b.id}.json`;
      const jsonInfo = manifestBookInfoMap[fileName] ?? manifestBookInfoMap[b.id];
      const baseCount = Math.max(b.anggaranEntriRiwayat, jsonInfo?.recordCount ?? 0);
      list.push({
        globalOrder: globalOrder++,
        moduleOrder: idx + 1,
        moduleId: 'sirah',
        moduleLabel: 'Modul 9 · Sirah Nabawiyyah',
        bookId: b.id,
        fileName,
        kitabName: b.nama,
        arabicTitle: b.namaArab,
        imamName: b.pengarang,
        deathYear: b.tahunWafat,
        builtInLoadedCount: baseCount + idbCount,
        totalEntriesEstimate: baseCount,
        unitLabel: 'halaman & riwayat sirah',
        editionNote: `${b.bilanganJilid} · ${b.anggaranMukaSurat} · Fail JSON: ${(jsonInfo?.recordCount ?? baseCount).toLocaleString('ms-MY')} halaman (${(jsonInfo?.translatedCount ?? 0).toLocaleString('ms-MY')} BM) · IndexedDB Luar Talian: ${idbCount} entri SIR-XXXX · ${b.cetakanDanTahqiq}`,
      });
    });

    // 10. MODUL 10: HADIS DAIF & MAUDU' (5 KITAB — data/daif/*.json · 12,521 HADIS)
    const daifBooks = MUSTALAH_BOOKS_FULL_DATA.filter(
      (b) => b.group === 'hadis-daif-maudu'
    );
    daifBooks.forEach((b, idx) => {
      const meta = DAIF_MAUDU_CORPUS_META[b.id];
      const fileName = `data/daif/${b.id}.json`;
      const jsonInfo = manifestBookInfoMap[fileName] ?? manifestBookInfoMap[b.id];
      const count = jsonInfo?.recordCount ?? meta?.totalCount ?? b.senaraiBab.length;
      list.push({
        globalOrder: globalOrder++,
        moduleOrder: idx + 1,
        moduleId: 'hadis-daif',
        moduleLabel: "Modul 10 · Hadis Da'if & Maudu'",
        bookId: b.id,
        fileName,
        kitabName: b.judul,
        arabicTitle: b.judulArab,
        imamName: b.pengarang,
        deathYear: b.tahunWafat,
        builtInLoadedCount: count,
        totalEntriesEstimate: count,
        unitLabel: 'hadis saringan',
        editionNote: `${b.anggaranJilidAtauBab} · ${b.fokusRingkas}`,
      });
    });

    return list;
  }, [manifest.books, kitabList, countsByKitab, sirahIdbCounts, manifestBookInfoMap]);

  const getOfflineStoredCountForBook = (book: UnifiedDatabaseBookEntry): number => {
    if (book.moduleId === 'kitab') {
      return Math.max(
        countsByKitab[book.bookId]?.stored ?? 0,
        offlinePackMetas[book.bookId]?.recordCount ?? 0
      );
    }
    if (book.moduleId === 'sirah') {
      return Math.max(
        sirahIdbCounts[book.bookId] ?? 0,
        offlinePackMetas[book.bookId]?.recordCount ?? 0
      );
    }
    return (
      (offlinePackMetas[book.bookId]?.recordCount ?? 0) +
      (countsByKitab[book.bookId]?.stored ?? 0)
    );
  };

  const offlineStatsSummary = useMemo(() => {
    let totalCachedBooks = 0;
    let totalOfflineRecords = 0;
    const byModule: Record<
      GlobalModuleCategoryId,
      { cachedBooks: number; totalBooks: number; cachedRecords: number }
    > = {
      kitab: { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
      quran: { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
      perawi: { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
      tafsir: { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
      asbab: { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
      tauhid: { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
      mazhab: { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
      darjat: { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
      sirah: { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
      'hadis-daif': { cachedBooks: 0, totalBooks: 0, cachedRecords: 0 },
    };

    for (const book of unifiedAllBooks) {
      byModule[book.moduleId].totalBooks += 1;
      const storedCount = getOfflineStoredCountForBook(book);
      if (storedCount > 0) {
        totalCachedBooks += 1;
        totalOfflineRecords += storedCount;
        byModule[book.moduleId].cachedBooks += 1;
        byModule[book.moduleId].cachedRecords += storedCount;
      }
    }

    return { totalCachedBooks, totalOfflineRecords, byModule };
  }, [unifiedAllBooks, countsByKitab, sirahIdbCounts, offlinePackMetas]);

  const kitabNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const k of kitabList) map[k.id] = k.nama;
    for (const b of unifiedAllBooks) map[b.bookId] = b.kitabName;
    return map;
  }, [kitabList, unifiedAllBooks]);

  const filteredBooks = useMemo(() => {
    const q = normalizeSearch(query);
    return unifiedAllBooks.filter((b) => {
      if (selectedModuleFilter !== 'semua' && b.moduleId !== selectedModuleFilter) {
        return false;
      }
      if (!q) return true;
      return normalizeSearch(
        `${b.kitabName} ${b.arabicTitle ?? ''} ${b.imamName} ${b.bookId} ${b.fileName} ${b.deathYear} ${b.moduleLabel} ${b.editionNote}`
      ).includes(q);
    });
  }, [unifiedAllBooks, selectedModuleFilter, query]);

  const totalBuiltInAndLoadedAcrossBooks = useMemo(
    () =>
      unifiedAllBooks.reduce((sum, b) => {
        const storedExtra = countsByKitab[b.bookId]?.stored ?? 0;
        const val =
          b.moduleId === 'kitab'
            ? Math.max(countsByKitab[b.bookId]?.total ?? 0, b.builtInLoadedCount)
            : b.builtInLoadedCount + storedExtra;
        return sum + val;
      }, 0),
    [unifiedAllBooks, countsByKitab]
  );

  const handleOpenBookInModule = (book: UnifiedDatabaseBookEntry) => {
    if (onOpenModuleBook) {
      onOpenModuleBook(book.moduleId, book.bookId);
      return;
    }
    onOpenKitab(book.bookId);
  };

  const isSirahBookId = (bookId: string): bookId is SirahBookId =>
    SIRAH_BOOKS_DATA.some((b) => b.id === bookId);

  const handleLoadBookJson = async (book: UnifiedDatabaseBookEntry) => {
    setBusyBookId(book.bookId);
    setFeedback(null);
    try {
      if (book.moduleId === 'sirah' && isSirahBookId(book.bookId)) {
        const res = await loadSirahBookBatchIntoDb(book.bookId);
        const syncedPerawi = syncSirahEntriesToPerawi(res.entriesLoaded);
        await refreshOfflinePacksAndSirah();
        void scanAndSyncTranslationQueue(allHadiths, kitabNameMap, true, { forceRescan: true });
        setFeedback({
          kind: 'ok',
          text: `Berjaya memuatkan ${res.entriesLoaded.length} entri piawai SIR-XXXX bagi ${book.kitabName} (${book.fileName}) ke IndexedDB luar talian (+${res.added} baharu, ${res.preserved} terpelihara · ${syncedPerawi} rujukan Perawi disegerakkan).`,
        });
        return;
      }

      if (book.moduleId === 'kitab') {
        const records = await fetchKitabJsonDataset(book.fileName, book.bookId);
        const count = await saveHadithsToDb(records);
        await onRefreshStored();
        void scanAndSyncTranslationQueue(records, kitabNameMap, true, { forceRescan: true });
        setFeedback({
          kind: 'ok',
          text: `Berjaya memuatkan ${count.toLocaleString('ms-MY')} hadis bagi ${book.kitabName} (${book.fileName}) ke storan luar talian (${storageEngine}).`,
        });
        return;
      }

      const meta = await fetchAndCacheModuleJsonPack({
        bookId: book.bookId,
        moduleId: book.moduleId,
        fileName: book.fileName,
        kitabName: book.kitabName,
      });
      await refreshOfflinePacksAndSirah();
      void scanAndSyncTranslationQueue(allHadiths, kitabNameMap, true, { forceRescan: true });
      setFeedback({
        kind: 'ok',
        text: `Berjaya menyimpan fail JSON ${book.kitabName} (${book.fileName} · ${meta.recordCount.toLocaleString('ms-MY')} rekod) ke storan luar talian (${storageEngine}).`,
      });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Gagal memuatkan dataset JSON.',
      });
    } finally {
      setBusyBookId(null);
    }
  };

  const handleLoadAllBooks = async () => {
    setBulkLoading(true);
    setFeedback(null);
    let totalSaved = 0;
    let successBooks = 0;
    const failedFiles: string[] = [];
    const targetList =
      selectedModuleFilter === 'semua'
        ? unifiedAllBooks
        : unifiedAllBooks.filter((b) => b.moduleId === selectedModuleFilter);

    try {
      setBulkProgress({ done: 0, total: targetList.length });
      for (let i = 0; i < targetList.length; i += 1) {
        const b = targetList[i];
        try {
          if (b.moduleId === 'sirah' && isSirahBookId(b.bookId)) {
            const res = await loadSirahBookBatchIntoDb(b.bookId);
            syncSirahEntriesToPerawi(res.entriesLoaded);
            totalSaved += res.entriesLoaded.length;
            successBooks += 1;
          } else if (b.moduleId === 'kitab') {
            const records = await fetchKitabJsonDataset(b.fileName, b.bookId);
            totalSaved += await saveHadithsToDb(records);
            successBooks += 1;
          } else {
            const meta = await fetchAndCacheModuleJsonPack({
              bookId: b.bookId,
              moduleId: b.moduleId,
              fileName: b.fileName,
              kitabName: b.kitabName,
            });
            totalSaved += meta.recordCount;
            successBooks += 1;
          }
        } catch {
          failedFiles.push(b.fileName);
        }
        setBulkProgress({ done: i + 1, total: targetList.length });
      }
      await Promise.all([refreshOfflinePacksAndSirah(), onRefreshStored()]);
      void scanAndSyncTranslationQueue(allHadiths, kitabNameMap, true, { forceRescan: true });
      setFeedback({
        kind: failedFiles.length === 0 ? 'ok' : 'err',
        text:
          failedFiles.length === 0
            ? `Kesemua ${successBooks}/${targetList.length} fail JSON kitab merentas 10 modul (${totalSaved.toLocaleString('ms-MY')} rekod termasuk Sirah & Hadis Daif) berjaya disimpan ke ${storageEngine} untuk akses luar talian penuh.`
            : `${successBooks}/${targetList.length} fail JSON berjaya disimpan (${totalSaved.toLocaleString('ms-MY')} rekod). Gagal: ${failedFiles.slice(0, 3).join(', ')}.`,
      });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Sebahagian dataset gagal dimuatkan.',
      });
    } finally {
      setBulkLoading(false);
      setBulkProgress(null);
    }
  };

  const handleTriggerUpload = (bookId: string) => {
    setUploadTargetBookId(bookId);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusyBookId(uploadTargetBookId);
    setFeedback(null);
    try {
      const text = await file.text();
      if (isSirahBookId(uploadTargetBookId)) {
        const res = await importSirahOfflineBackupJson(text, { overwriteExisting: false });
        setSirahIdbCounts(await getSirahCountsByBook());
        void scanAndSyncTranslationQueue(allHadiths, kitabNameMap, true, { forceRescan: true });
        setFeedback({
          kind: 'ok',
          text: `Berjaya mengimport fail Sirah "${file.name}" ke IndexedDB tanpa menimpa data sedia ada (+${res.added} baharu, ${res.preserved} terpelihara · ${res.syncedPerawiCount} perawi disegerakkan & antrian terjemahan diimbas).`,
        });
        return;
      }
      const parsed = parseUploadedHadithFile(text, uploadTargetBookId);
      if (parsed.length === 0) {
        throw new Error(
          'Tiada rekod sah dijumpai dalam fail. Pastikan medan matanArab/terjemahan atau entries disertakan.'
        );
      }
      await saveHadithsToDb(parsed);
      await onRefreshStored();
      await scanAndSyncTranslationQueue(parsed, kitabNameMap, true, { forceRescan: true });
      syncRijalAuditFromHadiths(parsed);
      setFeedback({
        kind: 'ok',
        text: `Berjaya mengimport ${parsed.length} rekod daripada fail "${file.name}" ke dalam storan luar talian serta mengimbas semakan Double-Check Arab ↔ Melayu.`,
      });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Fail JSON/JSONL tidak sah.',
      });
    } finally {
      setBusyBookId(null);
    }
  };

  const handleExportBookJson = async (book: UnifiedDatabaseBookEntry) => {
    if (book.moduleId === 'sirah') {
      try {
        let rawText: string;
        try {
          const fullJson = await fetchShardedBookJson<unknown>(`/${book.fileName}`);
          rawText = JSON.stringify(fullJson, null, 2);
        } catch {
          rawText = await exportSirahOfflineBackupJson();
        }
        const blob = new Blob([rawText], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${book.bookId}-sirah-offline.json`;
        a.click();
        URL.revokeObjectURL(url);
      } catch {
        // Abaikan ralat eksport
      }
      return;
    }

    const bookHadiths = allHadiths.filter((h) => h.kitabId === book.bookId);
    if (bookHadiths.length > 0) {
      const blob = new Blob(
        [
          JSON.stringify(
            {
              bookId: book.bookId,
              module: book.moduleLabel,
              kitabName: book.kitabName,
              entriesCount: bookHadiths.length,
              hadiths: bookHadiths,
            },
            null,
            2
          ),
        ],
        { type: 'application/json' }
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${book.bookId}-dataset.json`;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }

    // Utamakan cache IndexedDB luar talian dahulu sebelum fetch rangkaian
    try {
      const cachedPack = await getOfflineModulePack(book.bookId);
      let rawText: string | null = cachedPack?.payload
        ? JSON.stringify(cachedPack.payload, null, 2)
        : null;
      if (!rawText) {
        try {
          const fullJson = await fetchShardedBookJson<unknown>(`/${book.fileName}`);
          rawText = JSON.stringify(fullJson, null, 2);
        } catch {
          rawText = JSON.stringify(
            {
              bookId: book.bookId,
              module: book.moduleLabel,
              kitabName: book.kitabName,
              imamName: book.imamName,
              builtInLoadedCount: book.builtInLoadedCount,
            },
            null,
            2
          );
        }
      }
      const blob = new Blob([rawText], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${book.bookId}-dataset.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // Abaikan ralat eksport
    }
  };

  const handleResetBookDb = async (book: UnifiedDatabaseBookEntry) => {
    setBusyBookId(book.bookId);
    try {
      if (book.moduleId === 'sirah' && isSirahBookId(book.bookId)) {
        await deleteSirahBookFromDb(book.bookId);
      } else {
        await Promise.all([
          deleteKitabFromDb(book.bookId),
          deleteOfflineModulePack(book.bookId),
        ]);
      }
      await Promise.all([refreshOfflinePacksAndSirah(), onRefreshStored()]);
      setFeedback({
        kind: 'ok',
        text: `Cache luar talian (${storageEngine}) bagi ${book.kitabName} telah dikosongkan; data asal terbina kekal sedia ada.`,
      });
    } finally {
      setBusyBookId(null);
    }
  };

  const handleClearAllDb = async () => {
    setBulkLoading(true);
    try {
      await Promise.all([
        clearAllDbHadiths(),
        clearAllOfflineModulePacks(),
        clearAllSirahEntriesFromDb(),
      ]);
      await Promise.all([refreshOfflinePacksAndSirah(), onRefreshStored()]);
      setFeedback({
        kind: 'ok',
        text: `Semua data cache luar talian (${storageEngine}) bagi kesemua 10 modul telah ditetapkan semula.`,
      });
    } finally {
      setBulkLoading(false);
    }
  };

  const handleSaveCustomHadith = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!builderBookId || !matanArab.trim() || !terjemahan.trim()) return;

    const perawiObj = rijalList.find((r) => r.id === perawiId);
    const unifiedBookObj = unifiedAllBooks.find((b) => b.bookId === builderBookId);
    const kitabObj = kitabList.find((k) => k.id === builderBookId);
    const displayBookName = kitabObj?.nama ?? unifiedBookObj?.kitabName ?? builderBookId;
    const cleanNo = noHadith.trim() || String(Date.now()).slice(-4);

    const customId = `${builderBookId}-custom-${cleanNo}-${Date.now().toString(36)}`;
    const initialBab = bab.trim() || 'Bab Tambahan Pangkalan Data Keseluruhan';
    const initialSanadArab =
      sanadArab.trim() || `عَنْ ${perawiObj?.namaArab ?? 'الصَّحَابِيِّ'} رضي الله عنه قَالَ:`;
    const initialSanadTerj =
      sanadTerjemahan.trim() ||
      `Daripada ${perawiObj?.nama ?? 'Sahabat r.a.'} berkata: Rasulullah ﷺ bersabda:`;
    const initialFaedah =
      faedah.trim() ||
      'Terjemahan disemak mengikut Protokol BM 3 Langkah (Matan Selari → Konteks Logik → Fatwa BM & Kitab Jawi Pondokan).';

    const dcResult = await doubleCheckAndProcessSingleItem({
      hadithId: customId,
      moduleId: unifiedBookObj?.moduleId ?? 'kitab',
      kitabId: builderBookId,
      kitabNama: displayBookName,
      noHadith: cleanNo,
      bab: initialBab,
      matanArab: matanArab.trim(),
      terjemahan: terjemahan.trim(),
      sanadArab: initialSanadArab,
      sanadTerjemahan: initialSanadTerj,
      faedah: initialFaedah,
    });

    const newHadith: Hadith = {
      id: customId,
      kitabId: builderBookId,
      noHadith: cleanNo,
      penomboranLain: [{ sumber: displayBookName, nombor: cleanNo }],
      bab: initialBab,
      topik,
      status,
      ulasanDarjat: `Darjat ${status} (direkodkan melalui Pengurus Pangkalan Data Keseluruhan).`,
      perawiUtamaId: perawiId,
      sanadArab: initialSanadArab,
      sanadTerjemahan: dcResult.sanadTerjemahan || initialSanadTerj,
      sanadChain: [
        {
          nama: kitabObj?.imam ?? unifiedBookObj?.imamName ?? 'Imam Mukharrij',
          namaArab: kitabObj?.namaArab ?? unifiedBookObj?.arabicTitle ?? '',
          peranan: 'Mukharrij / Pengarang',
          hubungan: 'Riwayat Kitab',
          rijalId: kitabObj?.imamId,
        },
        ...(perawiObj
          ? [
              {
                nama: perawiObj.nama,
                namaArab: perawiObj.namaArab,
                peranan: perawiObj.kategori,
                hubungan: '‘Anin-Nabi ﷺ',
                rijalId: perawiObj.id,
              },
            ]
          : []),
      ],
      matanArab: dcResult.matanArab,
      terjemahan: dcResult.terjemahan,
      faedah: dcResult.faedah || initialFaedah,
      narrationCount: Math.max(1, Number(narrationCount) || 1),
      afdaliyyahNote: afdaliyyahNote.trim() || undefined,
      crossRefs: {
        rijalIds: [perawiId, kitabObj?.imamId ?? ''].filter(Boolean),
        mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali'],
      },
      sourceBatch: 'user-created',
    };

    await saveHadithsToDb([newHadith]);
    syncRijalAuditFromHadiths([newHadith]);
    await onRefreshStored();
    setBuilderBookId(null);
    setNoHadith('');
    setBab('');
    setSanadArab('');
    setSanadTerjemahan('');
    setMatanArab('');
    setTerjemahan('');
    setFaedah('');
    setAfdaliyyahNote('');
    setFeedback({
      kind: 'ok',
      text: `Entri #${newHadith.noHadith} berjaya ditambah ke ${displayBookName} (${storageEngine}) & disahkan Double-Check Arab ↔ Melayu.`,
    });
  };

  return (
    <section className="space-y-5">
      {/* Hidden shared file input for .json / .jsonl dataset upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,.jsonl,application/json"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Header & 10-Module Summary Card */}
      <div className="space-y-4 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D8EDE1] text-[#246644]">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#183627]">
                Pengurus Pangkalan Data Keseluruhan (Luar Talian {storageEngine})
              </h2>
              <p className="mt-0.5 text-sm leading-relaxed text-[#4B6B5A]">
                Seni bina pangkalan data luar talian menyeluruh merangkumi kesemua{' '}
                <strong className="text-[#183627]">
                  {TOTAL_ALL_MODULES_BOOKS} Kitab &amp; Mushaf Induk ({masterManifest?.totalFilesOnDisk ?? 134} Fail Fizikal) dalam 10 Modul Utama
                </strong>{' '}
                (<code className="text-[#244B37]">data/hadith/*.json</code>,{' '}
                <code className="text-[#244B37]">data/quran/*.json</code>,{' '}
                <code className="text-[#244B37]">data/rijal/*.json</code>,{' '}
                <code className="text-[#244B37]">data/tafsir/*.json</code>,{' '}
                <code className="text-[#244B37]">data/asbab/*.json</code>,{' '}
                <code className="text-[#244B37]">data/tauhid/*.json</code>,{' '}
                <code className="text-[#244B37]">data/mazhab/*.json</code>,{' '}
                <code className="text-[#244B37]">data/darjat/*.json</code>,{' '}
                <code className="text-[#244B37]">data/sirah/*.json</code>, dan{' '}
                <code className="text-[#244B37]">data/daif/*.json</code>) dengan storan pelayar{' '}
                <code className="text-[#244B37]">{storageEngine}</code>.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={bulkLoading}
              onClick={handleLoadAllBooks}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E8F6C] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#3D7758] disabled:opacity-60"
            >
              {bulkLoading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              {bulkProgress
                ? `Memuatkan (${bulkProgress.done}/${bulkProgress.total})...`
                : selectedModuleFilter === 'semua'
                ? `Muat Semua ${TOTAL_ALL_MODULES_BOOKS} Dataset JSON (10 Modul)`
                : `Muat Semua Dataset Modul Ini (${filteredBooks.length} Kitab)`}
            </button>

            {offlineStatsSummary.totalOfflineRecords > 0 && (
              <button
                type="button"
                disabled={bulkLoading}
                onClick={handleClearAllDb}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E1ADA9] bg-[#FDECEB] px-3 py-2 text-sm font-semibold text-[#7A2D28] hover:bg-[#F9DDD9] disabled:opacity-60"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Kosongkan {storageEngine}
              </button>
            )}
          </div>
        </div>

        {/* Benchmark Metrics Strip */}
        <div className="grid grid-cols-2 gap-3 border-t border-[#E2F1E8] pt-3.5 text-sm sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3">
            <p className="text-[13px] font-medium text-[#4B6B5A]">
              Kitab &amp; Fail Fizikal (10 Modul)
            </p>
            <p className="mt-0.5 text-lg font-bold text-[#183627] tabular-nums">
              {masterManifest?.totalBooks ?? TOTAL_ALL_MODULES_BOOKS} Kitab ·{' '}
              {masterManifest?.totalFilesOnDisk ?? 134} Fail
            </p>
            {masterManifest?.totalBytes ? (
              <p className="mt-0.5 text-xs font-medium text-[#4B6B5A] tabular-nums">
                Cakera (.br): {(masterManifest.totalBytes / (1024 * 1024)).toFixed(2)} MB · JSON Mentah:{' '}
                {((masterManifest.totalRawBytes ?? masterManifest.totalBytes) / (1024 * 1024)).toFixed(2)} MB
              </p>
            ) : null}
          </div>
          <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3">
            <p className="text-[13px] font-medium text-[#4B6B5A]">
              Rekod &amp; Halaman JSON (10 Modul)
            </p>
            <p className="mt-0.5 text-lg font-bold text-[#246644] tabular-nums">
              {(masterManifest?.totalRecordsInJson ?? totalBuiltInAndLoadedAcrossBooks).toLocaleString('ms-MY')} Rekod
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#4B6B5A] tabular-nums">
              Aktif &amp; Terbina: {totalBuiltInAndLoadedAcrossBooks.toLocaleString('ms-MY')} entri
            </p>
          </div>
          <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3">
            <p className="text-[13px] font-medium text-[#4B6B5A]">
              Terjemahan Bahasa Melayu
            </p>
            <p className="mt-0.5 text-lg font-bold text-[#246644] tabular-nums">
              {(masterManifest?.totalTranslatedInJson ?? 241963).toLocaleString('ms-MY')} Rekod BM
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#4B6B5A] tabular-nums">
              Disahkan dalam fail JSON &amp; korpus
            </p>
          </div>
          <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3">
            <p className="text-[13px] font-medium text-[#4B6B5A]">
              Kitab Di-Cache Luar Talian
            </p>
            <p className="mt-0.5 text-lg font-bold text-[#183627] tabular-nums">
              {offlineStatsSummary.totalCachedBooks} / {TOTAL_ALL_MODULES_BOOKS} Kitab
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#4B6B5A]">
              Kemas kini: {masterManifest?.updatedAt ?? '2026-12-10'}
            </p>
          </div>
          <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3">
            <p className="text-[13px] font-medium text-[#4B6B5A]">
              Disimpan Luar Talian ({storageEngine})
            </p>
            <p className="mt-0.5 text-lg font-bold text-[#183627] tabular-nums">
              {offlineStatsSummary.totalOfflineRecords.toLocaleString('ms-MY')} Rekod
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#4B6B5A]">
              Storan Pelayar Kekal
            </p>
          </div>
        </div>

        {/* Pecahan Jumlah Kitab Mengikut Setiap 10 Modul Utama */}
        <div className="space-y-2.5 border-t border-[#E2F1E8] pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
              <Layers className="h-3.5 w-3.5 text-[#4E8F6C]" />
              Pecahan Inventori Fail JSON, Rekod, Terjemahan BM &amp; Status Luar Talian Bagi 10 Modul Utama ({TOTAL_ALL_MODULES_BOOKS} Kitab · {masterManifest?.totalFilesOnDisk ?? 134} Fail):
            </p>
            <button
              type="button"
              onClick={() => setSelectedModuleFilter('semua')}
              className={`rounded-lg border px-2.5 py-1 text-[13px] font-semibold transition-colors ${
                selectedModuleFilter === 'semua'
                  ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white'
                  : 'border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              Papar Semua 10 Modul ({TOTAL_ALL_MODULES_BOOKS} Kitab)
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {TEN_MODULES_SUMMARY.map((mod) => {
              const Icon = mod.icon;
              const isSelected = selectedModuleFilter === mod.id;
              const modOffline = offlineStatsSummary.byModule[mod.id];
              const mInfo = manifestModuleMap[mod.id];
              const isFullyCached =
                modOffline.totalBooks > 0 && modOffline.cachedBooks >= modOffline.totalBooks;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() =>
                    setSelectedModuleFilter((prev) => (prev === mod.id ? 'semua' : mod.id))
                  }
                  className={`flex items-center justify-between gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                    isSelected
                      ? 'border-[#3E7B5A] bg-[#D8EDE1] text-[#143324] shadow-2xs'
                      : 'border-[#D8EDE1] bg-[#F4FAF7] text-[#183627] hover:border-[#9BCBB0] hover:bg-[#EEF7F2]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        isSelected
                          ? 'bg-[#4E8F6C] text-white'
                          : 'bg-[#E2F1E8] text-[#2F684B]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">{mod.label}</p>
                      <p className="truncate font-mono text-xs text-[#3B6A52]">
                        {mInfo
                          ? `${mInfo.physicalFileCount} fail (${(mInfo.totalBytes / (1024 * 1024)).toFixed(2)} MB) · ${mInfo.totalRecordsInJson.toLocaleString('ms-MY')} rek · ${mInfo.totalTranslatedInJson.toLocaleString('ms-MY')} BM`
                          : `${mod.folderPath} · ${modOffline.cachedBooks}/${mod.bookCount} IndexedDB`}
                      </p>
                      <p className="truncate text-[11.5px] font-semibold text-[#2F684B]">
                        IndexedDB: {modOffline.cachedBooks}/{mod.bookCount} kitab di-cache
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-lg px-2 py-1 text-[13px] font-bold tabular-nums ${
                      isSelected
                        ? 'bg-[#4E8F6C] text-white'
                        : isFullyCached
                        ? 'border border-[#75B893] bg-[#E3F5EB] text-[#14472C]'
                        : 'border border-[#B8DEC8] bg-white text-[#246644]'
                    }`}
                  >
                    {mod.bookCount} Kitab
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`flex items-start justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm ${
              feedback.kind === 'ok'
                ? 'border-[#9BCBB0] bg-[#E5F4EC] text-[#14472C]'
                : 'border-[#E1ADA9] bg-[#FDECEB] text-[#7A2D28]'
            }`}
          >
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{feedback.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Tutup makluman"
              className="shrink-0 opacity-70 hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Search Input Across All Books */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#68A684]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Tapis ${TOTAL_ALL_MODULES_BOOKS} fail JSON kitab merentas 10 modul (cth: bukhari.json, sirah-ibn-hisham, al-mauduat, tafsir-ibn-kathir)...`}
            aria-label={`Tapis senarai pangkalan data keseluruhan ${TOTAL_ALL_MODULES_BOOKS} kitab`}
            className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] py-2.5 pr-9 pl-10 text-sm text-[#183627] placeholder-[#6B8B7A] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#6B8B7A] hover:text-[#183627]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <section
        aria-label="Mesin Jana Latar Belakang Pangkalan Data"
        className="overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#EEF7F2]/85 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#A5D3B8] bg-[#D8EDE1] text-[#246644]">
              <Languages className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-[#183627]">Mesin Jana</span>
                <span className="inline-flex items-center gap-1 rounded-md border border-[#7DB596] bg-[#E2F3EA] px-2 py-0.5 text-xs font-bold text-[#14472C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#246644]" />
                  Aktif di Latar Belakang
                </span>
              </div>
              <p className="text-[13px] text-[#4B6B5A]">
                A. Barisan Terjemahan Automatik &amp; Kaedah Mustakim · B. Bahagian 6 · Double Check (Matan + Sanad) &amp; Kawalan Nombor
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowMesinJana((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-sm font-bold transition-colors ${
              showMesinJana
                ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white'
                : 'border-[#B8DEC8] bg-white text-[#183627] hover:bg-[#D8EDE1]'
            }`}
          >
            <span>{showMesinJana ? 'Hide Mesin Jana' : 'Unhide Mesin Jana'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                showMesinJana ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {showMesinJana && (
          <div className="space-y-4 border-t border-[#D8EDE1] bg-[#F4FAF7]/60 p-4 sm:p-5">
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-[#183627]">
                A. Barisan Terjemahan Automatik &amp; Kaedah Mustakim
              </p>
              <TranslationQueuePanel
                mode="compact"
                allHadiths={allHadiths}
                kitabNameMap={kitabNameMap}
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-sm font-bold text-[#183627]">
                B. Bahagian 6 · Double Check (Matan + Sanad) &amp; Kawalan Nombor
              </p>
              <MultiBookIntegritySummaryCard
                scope="kitab18"
                title="Audit Integriti 21 Kitab Hadis: Larangan Duplikasi (Matan + Sanad) & Kawalan Nombor Hadis Unik"
                subtitle="Semakan dua peringkat (normalisasi + pasangan rekod) ke atas kesemua 21 Kitab Hadis; salinan lebihan dibuang, nombor bertindih disusun unik, dan jurang nombor dilaporkan secara telus."
                onSelectBook={(bId) => {
                  if (onOpenModuleBook) {
                    onOpenModuleBook('kitab', bId);
                  } else {
                    onOpenKitab(bId);
                  }
                }}
              />
            </div>
          </div>
        )}
      </section>

      {/* Barisan Terjemahan Automatik Kaedah Mustakim */}
      <TranslationQueuePanel
        mode="full"
        allHadiths={allHadiths}
        kitabNameMap={kitabNameMap}
      />

      {/* Active Filter Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] px-4 py-2.5 text-sm">
        <span className="font-semibold text-[#183627]">
          Memaparkan <strong>{filteredBooks.length}</strong> daripada{' '}
          <strong>{TOTAL_ALL_MODULES_BOOKS} Kitab</strong> merentas 10 Modul Utama
        </span>
        {selectedModuleFilter !== 'semua' && (
          <button
            type="button"
            onClick={() => setSelectedModuleFilter('semua')}
            className="text-sm font-semibold text-[#2F684B] underline hover:text-[#183627]"
          >
            Reset Penapis Modul
          </button>
        )}
      </div>

      {/* Per-Book Manifest & Data Management Cards (All Books across 10 Modules) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredBooks.map((book) => {
          const stat = countsByKitab[book.bookId] ?? { total: 0, stored: 0 };
          const offlineStoredCount = getOfflineStoredCountForBook(book);
          const jsonInfo =
            manifestBookInfoMap[book.fileName] ?? manifestBookInfoMap[book.bookId];
          const loadedCount =
            book.moduleId === 'kitab'
              ? Math.max(stat.total, book.builtInLoadedCount)
              : book.builtInLoadedCount + stat.stored;
          const isBusy = busyBookId === book.bookId;
          const pct = Math.min(
            100,
            Math.max(
              2,
              book.totalEntriesEstimate > 0
                ? (loadedCount / book.totalEntriesEstimate) * 100
                : 100
            )
          );

          return (
            <article
              key={`${book.moduleId}-${book.bookId}`}
              className="flex flex-col justify-between rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold text-[#4E8F6C]">
                      <span className="rounded-md bg-[#EEF7F2] px-2 py-0.5 text-xs font-bold text-[#246644]">
                        #{String(book.globalOrder).padStart(2, '0')} · {book.moduleLabel}
                      </span>
                      <span className="font-mono text-[13px]">{book.fileName}</span>
                      {jsonInfo?.exists && (
                        <span className="rounded-md bg-[#E3F5EB] px-1.5 py-0.5 text-xs font-semibold text-[#14472C]">
                          JSON Sah ({jsonInfo.recordCount.toLocaleString('ms-MY')} rekod
                          {jsonInfo.partCount > 1 ? ` · ${jsonInfo.partCount} fail` : ''}
                          {jsonInfo.byteSize > 0
                            ? ` · ${(jsonInfo.byteSize / (1024 * 1024)).toFixed(2)} MB`
                            : ''}
                          )
                        </span>
                      )}
                      {jsonInfo && jsonInfo.translatedCount > 0 && (
                        <span className="rounded-md border border-[#9BCBB0] bg-[#EEF7F2] px-1.5 py-0.5 text-xs font-semibold text-[#184D33]">
                          BM: {jsonInfo.translatedCount.toLocaleString('ms-MY')}
                        </span>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{book.deathYear}</span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[15px] font-bold text-[#183627]">{book.kitabName}</h3>
                      {book.arabicTitle && (
                        <span className="font-arabic text-base font-bold text-[#2F684B]" dir="rtl">
                          {book.arabicTitle}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#4B6B5A]">{book.imamName}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenBookInModule(book)}
                    className="shrink-0 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 text-[13px] font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
                  >
                    Baca Kitab
                  </button>
                </div>

                {/* Progress vs Estimate */}
                <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 tabular-nums">
                    <span className="font-semibold text-[#183627]">
                      Dimuatkan: {loadedCount.toLocaleString('ms-MY')} {book.unitLabel}
                      {offlineStoredCount > 0
                        ? ` · ${offlineStoredCount.toLocaleString('ms-MY')} di-cache (${storageEngine})`
                        : ''}
                    </span>
                    <span className="text-[13px] text-[#4B6B5A]">
                      Sasaran: ~{book.totalEntriesEstimate.toLocaleString('ms-MY')}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#DCEEE4]">
                    <div
                      className="h-full rounded-full bg-[#4E8F6C] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#4B6B5A]">
                    {book.editionNote}
                  </p>
                </div>
              </div>

              {/* Action Controls */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#E2F1E8] pt-3">
                <button
                  type="button"
                  disabled={isBusy || bulkLoading}
                  onClick={() => handleLoadBookJson(book)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-2.5 py-1.5 text-[13px] font-semibold text-white hover:bg-[#3D7758] disabled:opacity-50"
                >
                  {isBusy ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <FileJson className="h-3 w-3" />
                  )}
                  {offlineStoredCount > 0 ? 'Segerak JSON' : 'Muat JSON'}
                </button>

                <button
                  type="button"
                  disabled={isBusy || bulkLoading}
                  onClick={() => handleTriggerUpload(book.bookId)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37] hover:bg-[#D8EDE1] disabled:opacity-50"
                >
                  <Upload className="h-3 w-3" />
                  Import .json/.jsonl
                </button>

                <button
                  type="button"
                  onClick={() => setBuilderBookId(book.bookId)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37] hover:bg-[#EEF7F2]"
                >
                  <Plus className="h-3 w-3" />
                  Tambah Entri
                </button>

                <button
                  type="button"
                  onClick={() => void handleExportBookJson(book)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#D8EDE1] bg-white px-2.5 py-1.5 text-[13px] font-medium text-[#355A47] hover:bg-[#EEF7F2]"
                >
                  <HardDrive className="h-3 w-3" />
                  Eksport
                </button>

                {offlineStoredCount > 0 && (
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleResetBookDb(book)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E1ADA9] bg-[#FDECEB] px-2 py-1.5 text-[13px] font-medium text-[#7A2D28] hover:bg-[#F9DDD9]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Structured Entry Builder Modal */}
      {builderBookId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183627]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Tambah Entri Berstruktur"
          onClick={() => setBuilderBookId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D8EDE1] pb-3">
              <div>
                <p className="text-[13px] font-semibold text-[#4E8F6C]">
                  Pemasukan Data Berstruktur ke {storageEngine} (Pengurus Pangkalan Data Keseluruhan)
                </p>
                <h3 className="text-base font-bold text-[#183627]">
                  Tambah Entri:{' '}
                  {unifiedAllBooks.find((k) => k.bookId === builderBookId)?.kitabName ??
                    builderBookId}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBuilderBookId(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomHadith} className="mt-4 space-y-3.5 text-sm">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-semibold text-[#183627]">
                    Nombor Hadis / Fasal
                  </label>
                  <input
                    type="text"
                    required
                    value={noHadith}
                    onChange={(e) => setNoHadith(e.target.value)}
                    placeholder="cth: 2045"
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-[#183627]">
                    Darjat / Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as HadithStatus)}
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-[#183627]">
                    Bilangan Jalur (`narrationCount`)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={narrationCount}
                    onChange={(e) => setNarrationCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-semibold text-[#183627]">
                    Tajuk Bab / Kitab Kecil
                  </label>
                  <input
                    type="text"
                    value={bab}
                    onChange={(e) => setBab(e.target.value)}
                    placeholder="cth: Kitab Solat — Kelebihan Solat Berjemaah"
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-[#183627]">Topik</label>
                  <select
                    value={topik}
                    onChange={(e) => setTopik(e.target.value as TopikId)}
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#183627]">
                  Perawi Utama (Pinpoint Rijal)
                </label>
                <select
                  value={perawiId}
                  onChange={(e) => setPerawiId(e.target.value)}
                  className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                >
                  {rijalList.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.nama} ({r.kategori})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#183627]">
                  Matan Arab *
                </label>
                <textarea
                  required
                  rows={2}
                  dir="rtl"
                  value={matanArab}
                  onChange={(e) => setMatanArab(e.target.value)}
                  placeholder="أدخل متن الحديث أو النص باللغة العربية..."
                  className="font-arabic w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-base text-[#183627]"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#183627]">
                  Terjemahan Bahasa Melayu (Protokol 3 Langkah) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={terjemahan}
                  onChange={(e) => setTerjemahan(e.target.value)}
                  placeholder="Masukkan terjemahan Bahasa Melayu yang tepat..."
                  className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-[#183627]">
                    Teks Sanad Arab (Pilihan)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={sanadArab}
                    onChange={(e) => setSanadArab(e.target.value)}
                    placeholder="حَدَّثَنَا..."
                    className="font-arabic w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-base text-[#183627]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-[#183627]">
                    Faedah &amp; Afdaliyyah Ringkas
                  </label>
                  <input
                    type="text"
                    value={faedah}
                    onChange={(e) => setFaedah(e.target.value)}
                    placeholder="Pengajaran utama..."
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#183627]">
                  Catatan Fiqh Al-Afdaliyyah (Pilihan)
                </label>
                <input
                  type="text"
                  value={afdaliyyahNote}
                  onChange={(e) => setAfdaliyyahNote(e.target.value)}
                  placeholder="Kelebihan amalan mengikut konteks & fiqh al-awlawiyyat..."
                  className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-[#D8EDE1] pt-3">
                <button
                  type="button"
                  onClick={() => setBuilderBookId(null)}
                  className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-4 py-2 font-semibold text-[#244B37]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#4E8F6C] px-4 py-2 font-semibold text-white hover:bg-[#3D7758]"
                >
                  Simpan ke {storageEngine}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
