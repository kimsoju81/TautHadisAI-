import { Component, type ErrorInfo, type ReactNode, useDeferredValue, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  BookOpen,
  BookOpenText,
  BookText,
  Compass,
  Delete,
  Keyboard,
  Loader2,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type {
  BookmarkEntry,
  Hadith,
  Kitab,
  PinpointTarget,
  ReaderSettings,
  Rijal,
} from '../../types/hadith';
import {
  hadithGradingRefData,
  MUSTALAH_BOOKS_FULL_DATA,
  MUSTALAH_SPECIMENS,
} from '../../data/hadithGradingRefData';
import { searchQuranVersesAsync, type QuranAyahSearchResult } from '../../utils/quranSearchService';
import { TAFSIR_BOOKS_DATA } from '../../data/tafsirData';
import { SIRAH_BOOKS_DATA } from '../../data/sirahData';
import { TAUHID_BOOKS_FULL_DATA } from '../../data/tauhidData';
import { RIJAL_BOOKS_DATA } from '../../data/rijalData';
import type { AsbabKitab } from '../../data/asbabNuzulData';
import { MAZHAB_BOOKS_FULL_DATA, type MazhabItem } from '../../data/fiqahMazhabData';
import { SYAFII_SCHOLAR_BOOKS_ARABIC } from '../../data/turathArabicTextsData';
import {
  KITAB_CATEGORY_MAP,
  MAZHAB_CATEGORY_MAP,
  type KitabContentCategory,
} from '../../data/kitabAlUmmAndMazhabOfflineCorpus';
import {
  MAZHAB_CORPUS_META,
  MUSTALAH_CORPUS_META,
  SIRAH_CORPUS_META,
  TAFSIR_CORPUS_META,
  TAKHRIJ_CORPUS_META,
  TAUHID_CORPUS_META,
  getCachedMustalahBookCorpus,
  loadMustalahBookCorpus,
  setReactiveMazhabCategory,
  subscribeAnyCorpusStore,
  subscribeMazhabCorpusStore,
  subscribeReactiveMazhabCategory,
} from '../../data/mustalahCorpusLoader';
import {
  DAIF_MAUDU_CORPUS_META,
  getCachedDaifBookCorpus,
  loadDaifBookCorpus,
} from '../../data/daifMauduCorpusLoader';
import { normalizeSearch } from '../../utils/arabic';
import {
  clearTransientSearchCaches,
  ensureCrossBookCorporaLoaded,
  evaluateUnifiedSearchMatch,
  parseUnifiedSearchQuery,
  scanAll21KitabHadithsProgressiveAsync,
  scanAllRemainingModuleBooksProgressiveAsync,
  searchUnifiedAsbab,
  searchUnifiedDarjat,
  searchUnifiedHadisDaif,
  searchUnifiedHadith18Async,
  searchUnifiedMazhab,
  searchUnifiedQuran,
  searchUnifiedRijal,
  searchUnifiedSirah,
  searchUnifiedTafsir,
  searchUnifiedTauhid,
  type ProgressiveCrossModuleMatchBatch,
  type RankedHadithSearchItem,
} from '../../utils/unifiedSearchIndex';
import {
  ensureSirahIdbCacheLoaded,
  getCachedSirahIdbEntries,
  SIRAH_IDB_UPDATED_EVENT,
  type SirahStandardEntry,
} from '../../utils/sirahDb';
import { getCachedKitabDataset, loadKitabHadithsOnDemand } from '../../utils/hadithDb';
import { HadithCard } from '../HadithCard';
import { KitabCategoryBadge } from '../KitabCategoryDropdown';
import { ReaderToolbar } from '../ReaderToolbar';
import { KaedahMustakimButtonPanel } from '../KaedahMustakimButtonPanel';

export type SearchPriorityMode =
  | 'keutamaan'
  | 'terbanyak'
  | 'maqbul'
  | 'sahih'
  | 'hasan'
  | 'daif'
  | 'maudu';

interface SearchModuleProps {
  hadithList: Hadith[];
  kitabList: Kitab[];
  kitabMap: Record<string, Kitab>;
  rijalMap: Record<string, Rijal>;
  asbabList: AsbabKitab[];
  mazhabList: MazhabItem[];
  settings: ReaderSettings;
  bookmarksMap: Record<string, BookmarkEntry>;
  externalQuery?: string;
  initialPriorityMode?: SearchPriorityMode;
  initialFilter?: string;
  onSettingsChange: (next: ReaderSettings) => void;
  onToggleBookmark: (hadithId: string) => void;
  onSaveNote: (hadithId: string, note: string) => void;
  onOpenRijal: (rijalId: string) => void;
  onOpenPinpoint: (target: PinpointTarget) => void;
  onOpenSanadTree: (hadithId: string) => void;
  onOpenKitabHadith: (kitabId: string, hadithId: string) => void;
  onOpenQuranRef: (surahNum: number, ayahNum?: number) => void;
  onOpenTauhid: () => void;
  onOpenAsbab: (kitabId?: string) => void;
  onOpenMazhab: (mazhabId?: string) => void;
  onOpenSirah?: (bookId?: string) => void;
  onOpenHadisDaif?: (bookId?: string) => void;
  onOpenTafsir?: (bookId?: string) => void;
}

type PriorityMode = SearchPriorityMode;
export type ResultTab =
  | 'semua'
  | 'hadis'
  | 'sirah'
  | 'quran'
  | 'tafsir'
  | 'perawi'
  | 'asbab'
  | 'tauhid'
  | 'mazhab'
  | 'darjat'
  | 'hadis-daif';

const ARABIC_KEYS = [
  ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د'],
  ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط'],
  ['ئ', 'ء', 'ؤ', 'ر', 'لا', 'ى', 'ة', 'و', 'ز', 'ظ', 'ذ'],
];

function SearchModuleContent({
  hadithList,
  kitabList,
  kitabMap,
  rijalMap,
  asbabList,
  mazhabList,
  settings,
  bookmarksMap,
  externalQuery,
  initialPriorityMode,
  initialFilter,
  onSettingsChange,
  onToggleBookmark,
  onSaveNote,
  onOpenRijal,
  onOpenPinpoint,
  onOpenSanadTree,
  onOpenKitabHadith,
  onOpenQuranRef,
  onOpenTauhid,
  onOpenAsbab,
  onOpenMazhab,
  onOpenSirah,
  onOpenHadisDaif,
  onOpenTafsir,
}: SearchModuleProps) {
  const [query, setQuery] = useState(externalQuery ?? '');
  const [debouncedQuery, setDebouncedQuery] = useState(externalQuery ?? '');
  const deferredQuery = useDeferredValue(debouncedQuery);
  const [kitabFilter, setKitabFilter] = useState<string>('semua');
  const [categoryFilter, setCategoryFilter] = useState<KitabContentCategory | 'semua'>('semua');
  const [mazhabCorpusRev, setMazhabCorpusRev] = useState(0);
  const [extraCorpusRev, setExtraCorpusRev] = useState(0);
  const [hadithDatasetRev, setHadithDatasetRev] = useState(0);
  const [dynamicQuranMatches, setDynamicQuranMatches] = useState<QuranAyahSearchResult[]>([]);
  const [rankedResults, setRankedResults] = useState<RankedHadithSearchItem[]>([]);
  const [isSearchingHadith, setIsSearchingHadith] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const MAX_MODULE_RESULTS = 25;
  const INITIAL_VISIBLE_RESULTS = 15;

  // Debounce input carian supaya menaip kekal lancar tanpa menyekat UI
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setDebouncedQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 260);
    return () => window.clearTimeout(timer);
  }, [query]);

  // Bersihkan cache memori sementara apabila pengguna keluar daripada modul carian
  useEffect(() => {
    return () => {
      clearTransientSearchCaches();
    };
  }, []);

  // Gabungkan hadithList asas dengan mana-mana Kitab Hadis yang dimuatkan atas permintaan dalam cache LRU
  const effectiveHadithList = useMemo(() => {
    const mergedMap = new Map<string, Hadith>();
    if (Array.isArray(hadithList)) {
      for (let i = 0; i < hadithList.length; i++) {
        const item = hadithList[i];
        if (item && item.id) mergedMap.set(item.id, item);
      }
    }
    for (let k = 0; k < kitabList.length; k++) {
      const cached = getCachedKitabDataset(kitabList[k].id);
      if (cached && cached.length > 0) {
        for (let i = 0; i < cached.length; i++) {
          const item = cached[i];
          if (item && item.id) mergedMap.set(item.id, item);
        }
      }
    }
    return Array.from(mergedMap.values());
  }, [hadithList, kitabList, hadithDatasetRev]);

  // Peta hadis O(1) untuk carian hadis berkaitan tanpa linear scan O(N)
  const hadithByIdMap = useMemo(() => {
    const map = new Map<string, Hadith>();
    for (let i = 0; i < effectiveHadithList.length; i++) {
      map.set(effectiveHadithList[i].id, effectiveHadithList[i]);
    }
    return map;
  }, [effectiveHadithList]);

  // Katalog menyeluruh semua kitab (~115 kitab) disusun mengikut keutamaan: Mazhab -> Al-Quran -> Hadis -> seterusnya
  const allBookGroups = useMemo(() => {
    const syafiiScholarBooks = Object.values(SYAFII_SCHOLAR_BOOKS_ARABIC).flat();
    const mustalahOnlyBooks = MUSTALAH_BOOKS_FULL_DATA.filter((b) => b.group !== 'hadis-daif-maudu');
    const daifOnlyBooks = MUSTALAH_BOOKS_FULL_DATA.filter((b) => b.group === 'hadis-daif-maudu');

    return [
      {
        moduleKey: 'mazhab' as ResultTab,
        groupLabel: `Modul Mazhab & Fatwa (${MAZHAB_BOOKS_FULL_DATA.length + syafiiScholarBooks.length} Kitab)`,
        books: [
          ...MAZHAB_BOOKS_FULL_DATA.map((b, idx) => ({
            value: `mazhab:${b.id}`,
            bookId: b.id,
            label: `${idx + 1}. ${b.judulRingkas} (${b.mazhabNama})`,
          })),
          ...syafiiScholarBooks.map((sb, idx) => ({
            value: `mazhab:${sb.id}`,
            bookId: sb.id,
            label: `${MAZHAB_BOOKS_FULL_DATA.length + idx + 1}. ${sb.judul} — ${sb.pengarang}`,
          })),
        ],
      },
      {
        moduleKey: 'quran' as ResultTab,
        groupLabel: 'Modul Al-Quran (30 Juzuk · 114 Surah)',
        books: [
          {
            value: 'quran:alquran-30j',
            bookId: 'alquran-30j',
            label: 'Al-Quran Al-Karim (30 Juzuk · 114 Surah)',
          },
        ],
      },
      {
        moduleKey: 'hadis' as ResultTab,
        groupLabel: `Modul Hadis (${kitabList.length} Kitab Imam)`,
        books: kitabList.map((k) => ({
          value: `hadis:${k.id}`,
          bookId: k.id,
          label: `${k.urutan}. ${k.nama}`,
        })),
      },
      {
        moduleKey: 'tafsir' as ResultTab,
        groupLabel: `Modul Tafsir Al-Quran (${TAFSIR_BOOKS_DATA.length} Kitab)`,
        books: TAFSIR_BOOKS_DATA.map((b, idx) => ({
          value: `tafsir:${b.id}`,
          bookId: b.id,
          label: `${idx + 1}. ${b.namaRingkas} — ${b.pengarang}`,
        })),
      },
      {
        moduleKey: 'sirah' as ResultTab,
        groupLabel: `Modul Sirah Nabawiyyah (${SIRAH_BOOKS_DATA.length} Kitab)`,
        books: SIRAH_BOOKS_DATA.map((b, idx) => ({
          value: `sirah:${b.id}`,
          bookId: b.id,
          label: `${idx + 1}. ${b.nama} — ${b.pengarang}`,
        })),
      },
      {
        moduleKey: 'asbab' as ResultTab,
        groupLabel: `Modul Asbab al-Nuzul (${asbabList.length} Kitab)`,
        books: asbabList.map((k, idx) => ({
          value: `asbab:${k.id}`,
          bookId: k.id,
          label: `${idx + 1}. ${k.nama} — ${k.pengarang}`,
        })),
      },
      {
        moduleKey: 'tauhid' as ResultTab,
        groupLabel: `Modul Tauhid & Akidah (${TAUHID_BOOKS_FULL_DATA.length} Kitab)`,
        books: TAUHID_BOOKS_FULL_DATA.map((b, idx) => ({
          value: `tauhid:${b.id}`,
          bookId: b.id,
          label: `${idx + 1}. ${b.judul}`,
        })),
      },
      {
        moduleKey: 'perawi' as ResultTab,
        groupLabel: `Modul Perawi & Rijal (${RIJAL_BOOKS_DATA.length} Kitab)`,
        books: RIJAL_BOOKS_DATA.map((b, idx) => ({
          value: `perawi:${b.id}`,
          bookId: b.id,
          label: `${idx + 1}. ${b.judulRingkas} — ${b.pengarangRingkas}`,
        })),
      },
      {
        moduleKey: 'darjat' as ResultTab,
        groupLabel: `Modul Darjat & Mustalah Hadis (${mustalahOnlyBooks.length} Kitab)`,
        books: mustalahOnlyBooks.map((b, idx) => ({
          value: `darjat:${b.id}`,
          bookId: b.id,
          label: `${idx + 1}. ${b.judulRingkas} — ${b.pengarang}`,
        })),
      },
      {
        moduleKey: 'hadis-daif' as ResultTab,
        groupLabel: `Modul Hadis Da'if & Maudu' (${daifOnlyBooks.length} Kitab)`,
        books: daifOnlyBooks.map((b, idx) => ({
          value: `hadis-daif:${b.id}`,
          bookId: b.id,
          label: `${idx + 1}. ${b.judulRingkas} — ${b.pengarang}`,
        })),
      },
    ];
  }, [kitabList, asbabList]);

  const totalAllBooksCount = useMemo(
    () => allBookGroups.reduce((sum, g) => sum + g.books.length, 0),
    [allBookGroups]
  );

  const selectedBookFilter = useMemo<{
    moduleKey: ResultTab | null;
    bookId: string | null;
    label: string | null;
  }>(() => {
    if (kitabFilter === 'semua') {
      return { moduleKey: null, bookId: null, label: null };
    }
    const colonIdx = kitabFilter.indexOf(':');
    if (colonIdx > 0) {
      const mKey = kitabFilter.slice(0, colonIdx) as ResultTab;
      const bId = kitabFilter.slice(colonIdx + 1);
      const foundBook = allBookGroups
        .find((g) => g.moduleKey === mKey)
        ?.books.find((b) => b.bookId === bId);
      return { moduleKey: mKey, bookId: bId, label: foundBook?.label ?? bId };
    }
    // Keserasian ke belakang jika ID kitab hadis dihantar terus
    const foundHadithBook = kitabList.find((k) => k.id === kitabFilter);
    return {
      moduleKey: 'hadis',
      bookId: kitabFilter,
      label: foundHadithBook?.nama ?? kitabFilter,
    };
  }, [kitabFilter, allBookGroups, kitabList]);

  const [sirahIdbEntries, setSirahIdbEntries] = useState<SirahStandardEntry[]>(() =>
    getCachedSirahIdbEntries()
  );
  const [priorityMode, setPriorityMode] = useState<PriorityMode>(
    initialPriorityMode ?? 'keutamaan'
  );
  const [resultTab, setResultTab] = useState<ResultTab>(() => {
    if (initialFilter && initialFilter !== 'semua') {
      if (initialFilter === 'kitab') return 'hadis';
      return initialFilter as ResultTab;
    }
    return 'mazhab';
  });
  const [showArabicKeyboard, setShowArabicKeyboard] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_VISIBLE_RESULTS);

  const trimmedDeferred = deferredQuery.trim();
  const hasActiveSearch =
    trimmedDeferred.length >= 2 ||
    /^\d+$/.test(trimmedDeferred) ||
    kitabFilter !== 'semua' ||
    categoryFilter !== 'semua' ||
    priorityMode !== 'keutamaan';

  // Carian Al-Quran dinamik secara lazy hanya apabila tab Al-Quran / Semua aktif
  useEffect(() => {
    let cancelled = false;
    const cleanQ = debouncedQuery.trim();
    const shouldSearchQuran =
      cleanQ.length >= 2 &&
      (resultTab === 'quran' ||
        resultTab === 'semua' ||
        selectedBookFilter.moduleKey === 'quran');

    if (!shouldSearchQuran) {
      setDynamicQuranMatches([]);
      return;
    }

    const timer = window.setTimeout(async () => {
      try {
        const matches = await searchQuranVersesAsync(cleanQ);
        if (!cancelled) {
          setDynamicQuranMatches(matches.slice(0, MAX_MODULE_RESULTS));
        }
      } catch {
        if (!cancelled) setDynamicQuranMatches([]);
      }
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [debouncedQuery, resultTab, selectedBookFilter.moduleKey]);

  useEffect(() => {
    let mazhabBatchTimer: number | null = null;
    let extraBatchTimer: number | null = null;
    const unsubMazhab = subscribeMazhabCorpusStore(() => {
      if (mazhabBatchTimer !== null) window.clearTimeout(mazhabBatchTimer);
      mazhabBatchTimer = window.setTimeout(() => {
        mazhabBatchTimer = null;
        setMazhabCorpusRev((r) => r + 1);
      }, 400);
    });
    const unsubAny = subscribeAnyCorpusStore(() => {
      if (extraBatchTimer !== null) window.clearTimeout(extraBatchTimer);
      extraBatchTimer = window.setTimeout(() => {
        extraBatchTimer = null;
        setExtraCorpusRev((v) => v + 1);
      }, 400);
    });
    const unsubCat = subscribeReactiveMazhabCategory((next) => {
      setCategoryFilter(next);
    });
    return () => {
      if (mazhabBatchTimer !== null) window.clearTimeout(mazhabBatchTimer);
      if (extraBatchTimer !== null) window.clearTimeout(extraBatchTimer);
      unsubMazhab();
      unsubAny();
      unsubCat();
    };
  }, []);

  // Lazy loading korpus: JANGAN muatkan JSON kitab ke RAM semasa halaman dibuka (hanya apabila carian/tapisan aktif)
  useEffect(() => {
    const trimmedQ = debouncedQuery.trim();
    if (trimmedQ.length < 2 && kitabFilter === 'semua' && categoryFilter === 'semua') {
      return;
    }

    let cancelled = false;

    if (selectedBookFilter.bookId) {
      const bId = selectedBookFilter.bookId;
      if (selectedBookFilter.moduleKey === 'hadis' && !getCachedKitabDataset(bId)) {
        void loadKitabHadithsOnDemand(bId)
          .then(() => {
            if (!cancelled) setHadithDatasetRev((v) => v + 1);
          })
          .catch(() => {});
        return () => {
          cancelled = true;
        };
      }
      if (
        (MAZHAB_CORPUS_META[bId] ||
          TAFSIR_CORPUS_META[bId] ||
          TAUHID_CORPUS_META[bId] ||
          MUSTALAH_CORPUS_META[bId] ||
          TAKHRIJ_CORPUS_META[bId] ||
          SIRAH_CORPUS_META[bId]) &&
        !getCachedMustalahBookCorpus(bId)
      ) {
        void loadMustalahBookCorpus(bId, {
          skipRemoteTurathHydrate: true,
          skipIdbSave: true,
        })
          .then(() => {
            if (!cancelled) setExtraCorpusRev((v) => v + 1);
          })
          .catch(() => {});
      } else if (DAIF_MAUDU_CORPUS_META[bId] && !getCachedDaifBookCorpus(bId)) {
        void loadDaifBookCorpus(bId)
          .then(() => {
            if (!cancelled) setExtraCorpusRev((v) => v + 1);
          })
          .catch(() => {});
      }
      return () => {
        cancelled = true;
      };
    }

    const isCorpusTab =
      resultTab === 'mazhab' ||
      resultTab === 'tafsir' ||
      resultTab === 'sirah' ||
      resultTab === 'tauhid' ||
      resultTab === 'darjat' ||
      resultTab === 'hadis-daif';

    if ((isCorpusTab || resultTab === 'semua') && (trimmedQ.length >= 2 || categoryFilter !== 'semua')) {
      void ensureCrossBookCorporaLoaded({
        moduleHint: resultTab,
        timeoutMs: 2200,
      })
        .then(() => {
          if (!cancelled) setExtraCorpusRev((v) => v + 1);
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
    };
  }, [categoryFilter, debouncedQuery, kitabFilter, selectedBookFilter.bookId, selectedBookFilter.moduleKey, resultTab]);

  // Lazy load IndexedDB Sirah hanya apabila carian aktif pada tab Sirah / Semua
  useEffect(() => {
    const shouldLoadSirah =
      hasActiveSearch &&
      (resultTab === 'sirah' ||
        resultTab === 'semua' ||
        selectedBookFilter.moduleKey === 'sirah');
    if (!shouldLoadSirah) return;

    let active = true;
    void ensureSirahIdbCacheLoaded()
      .then((entries) => {
        if (active) setSirahIdbEntries(entries);
      })
      .catch(() => {});
    const onSync = () => {
      setSirahIdbEntries(getCachedSirahIdbEntries());
    };
    window.addEventListener(SIRAH_IDB_UPDATED_EVENT, onSync);
    return () => {
      active = false;
      window.removeEventListener(SIRAH_IDB_UPDATED_EVENT, onSync);
    };
  }, [hasActiveSearch, resultTab, selectedBookFilter.moduleKey]);

  useEffect(() => {
    if (externalQuery !== undefined) {
      setQuery(externalQuery);
      setDebouncedQuery(externalQuery);
    }
  }, [externalQuery]);

  useEffect(() => {
    if (initialPriorityMode) {
      setPriorityMode(initialPriorityMode);
      if (initialPriorityMode !== 'keutamaan') {
        setResultTab('hadis');
      }
    }
  }, [initialPriorityMode]);

  useEffect(() => {
    if (initialFilter && initialFilter !== 'semua') {
      if (initialFilter === 'kitab') setResultTab('hadis');
      else if (initialFilter === 'sirah') setResultTab('sirah');
      else if (initialFilter === 'quran') setResultTab('quran');
      else if (initialFilter === 'tafsir') setResultTab('tafsir');
      else if (initialFilter === 'perawi') setResultTab('perawi');
      else if (initialFilter === 'asbab') setResultTab('asbab');
      else if (initialFilter === 'tauhid') setResultTab('tauhid');
      else if (initialFilter === 'mazhab') setResultTab('mazhab');
      else if (initialFilter === 'darjat') setResultTab('darjat');
      else if (initialFilter === 'hadis-daif') setResultTab('hadis-daif');
    }
  }, [initialFilter]);

  useEffect(() => {
    setVisibleLimit(INITIAL_VISIBLE_RESULTS);
  }, [debouncedQuery, kitabFilter, priorityMode, resultTab]);

  // Kosongkan memori & hasil apabila carian kembali kosong (reset 0)
  useEffect(() => {
    if (!hasActiveSearch) {
      setRankedResults([]);
      setStreamedCrossMatches({});
      setDynamicQuranMatches([]);
      setSearchError(null);
      setProgressiveScanStatus(null);
      clearTransientSearchCaches();
    }
  }, [hasActiveSearch]);

  const normalizedQuery = normalizeSearch(deferredQuery);

  const [progressiveScanStatus, setProgressiveScanStatus] = useState<string | null>(null);
  const [streamedCrossMatches, setStreamedCrossMatches] = useState<ProgressiveCrossModuleMatchBatch>({});

  // 1. Ranked Hadiths (hanya dijalankan secara lazy apabila carian aktif pada tab Hadis / Semua, had 15 hasil teratas)
  useEffect(() => {
    const shouldRunHadithSearch =
      hasActiveSearch &&
      (resultTab === 'hadis' ||
        resultTab === 'semua' ||
        selectedBookFilter.moduleKey === 'hadis') &&
      (!selectedBookFilter.moduleKey || selectedBookFilter.moduleKey === 'hadis');

    if (!shouldRunHadithSearch) {
      setRankedResults([]);
      setIsSearchingHadith(false);
      return;
    }

    let cancelled = false;
    setIsSearchingHadith(true);
    setSearchError(null);

    const bookIdFilter =
      selectedBookFilter.moduleKey === 'hadis' ? selectedBookFilter.bookId : null;

    void (async () => {
      try {
        const initialResults = await searchUnifiedHadith18Async({
          query: debouncedQuery,
          hadithList: effectiveHadithList,
          kitabMap,
          rijalMap,
          bookIdFilter,
          priorityMode,
          limit: MAX_MODULE_RESULTS,
          isCancelled: () => cancelled,
        });
        if (cancelled) return;
        setRankedResults(initialResults.slice(0, MAX_MODULE_RESULTS));

        const trimmed = debouncedQuery.trim();
        const isNumericQuery = /^\d+$/.test(trimmed);
        if (trimmed.length >= 2 || isNumericQuery) {
          const countByKitab = new Map<string, number>();
          for (let i = 0; i < effectiveHadithList.length; i++) {
            const kId = effectiveHadithList[i]?.kitabId;
            if (kId) countByKitab.set(kId, (countByKitab.get(kId) ?? 0) + 1);
          }
          const alreadyFullBookIds = new Set<string>();
          for (const [kId, cnt] of countByKitab.entries()) {
            const est =
              Number(String(kitabMap[kId]?.anggaranHadis || '').replace(/[^0-9]/g, '')) || 5000;
            // Hanya anggap kitab sudah diimbas penuh jika >= 95% jumlah sebenar kitab ada dalam memori
            if (cnt >= Math.floor(est * 0.95)) {
              alreadyFullBookIds.add(kId);
            }
          }

          await scanAll21KitabHadithsProgressiveAsync({
            query: debouncedQuery,
            kitabMap,
            rijalMap,
            alreadySearchedBookIds: alreadyFullBookIds,
            bookIdFilter,
            priorityMode,
            maxTotalMatches: MAX_MODULE_RESULTS,
            isCancelled: () => cancelled,
            onProgress: (done, total, bookName) => {
              if (!cancelled) {
                setProgressiveScanStatus(
                  `Mengimbas Kitab Hadis (${done}/${total}: ${bookName})...`
                );
              }
            },
            onBatchMatches: (newMatches) => {
              if (cancelled || newMatches.length === 0) return;
              setRankedResults((prev) => {
                const seen = new Set(prev.map((item) => item.hadith.id));
                const combined = [...prev];
                for (const m of newMatches) {
                  if (!seen.has(m.hadith.id)) {
                    seen.add(m.hadith.id);
                    combined.push(m);
                  }
                }
                combined.sort((a, b) => {
                  if (priorityMode === 'terbanyak') {
                    return b.narrationCount - a.narrationCount || b.matchScore - a.matchScore;
                  }
                  if (b.matchScore !== a.matchScore) {
                    return b.matchScore - a.matchScore || b.rank.score - a.rank.score;
                  }
                  return b.rank.score - a.rank.score;
                });
                return combined.slice(0, MAX_MODULE_RESULTS);
              });
            },
          });
          countByKitab.clear();
          alreadyFullBookIds.clear();
        }
      } catch {
        if (!cancelled) {
          setRankedResults([]);
          setSearchError('Carian hadis terganggu sementara pada memori peranti. Sila cuba kata kunci ringkas.');
        }
      } finally {
        if (!cancelled) {
          setIsSearchingHadith(false);
          setProgressiveScanStatus(null);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [hasActiveSearch, resultTab, effectiveHadithList, debouncedQuery, selectedBookFilter, priorityMode, kitabMap, rijalMap]);

  // Imbasan progresif lazy rentas kitab bukan-Hadis mengikut tab aktif (had 15 hasil teratas setiap modul)
  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (!hasActiveSearch || (trimmed.length < 2 && !selectedBookFilter.bookId)) {
      setStreamedCrossMatches({});
      return;
    }
    if (
      resultTab === 'hadis' ||
      resultTab === 'quran' ||
      selectedBookFilter.moduleKey === 'hadis' ||
      selectedBookFilter.moduleKey === 'quran'
    ) {
      setStreamedCrossMatches({});
      return;
    }

    let cancelled = false;
    setStreamedCrossMatches({});
    setSearchError(null);

    void scanAllRemainingModuleBooksProgressiveAsync({
      query: debouncedQuery,
      activeModuleTab: selectedBookFilter.moduleKey || resultTab,
      bookIdFilter: selectedBookFilter.bookId,
      categoryFilter,
      isCancelled: () => cancelled,
      onProgress: (bookTitle) => {
        if (!cancelled) {
          setProgressiveScanStatus(`Mengimbas korpus: ${bookTitle}...`);
        }
      },
      onBatch: (batch) => {
        if (cancelled) return;
        setStreamedCrossMatches((prev: ProgressiveCrossModuleMatchBatch) => ({
          tafsir: batch.tafsir
            ? [...(prev.tafsir ?? []), ...batch.tafsir].slice(0, MAX_MODULE_RESULTS)
            : prev.tafsir,
          tauhid: batch.tauhid
            ? [...(prev.tauhid ?? []), ...batch.tauhid].slice(0, MAX_MODULE_RESULTS)
            : prev.tauhid,
          mazhab: batch.mazhab
            ? [...(prev.mazhab ?? []), ...batch.mazhab].slice(0, MAX_MODULE_RESULTS)
            : prev.mazhab,
          sirahIdb: batch.sirahIdb
            ? [...(prev.sirahIdb ?? []), ...batch.sirahIdb].slice(0, MAX_MODULE_RESULTS)
            : prev.sirahIdb,
          darjat: batch.darjat
            ? [...(prev.darjat ?? []), ...batch.darjat].slice(0, MAX_MODULE_RESULTS)
            : prev.darjat,
          asbab: batch.asbab
            ? [...(prev.asbab ?? []), ...batch.asbab].slice(0, MAX_MODULE_RESULTS)
            : prev.asbab,
          rijalBooks: batch.rijalBooks
            ? [...(prev.rijalBooks ?? []), ...batch.rijalBooks].slice(0, MAX_MODULE_RESULTS)
            : prev.rijalBooks,
          daif: batch.daif
            ? [...(prev.daif ?? []), ...batch.daif].slice(0, MAX_MODULE_RESULTS)
            : prev.daif,
        }));
      },
    })
      .catch(() => {
        if (!cancelled) {
          setSearchError('Sebahagian imbasan korpus luar talian terganggu sementara.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setProgressiveScanStatus(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [hasActiveSearch, debouncedQuery, resultTab, selectedBookFilter, categoryFilter]);

  const isModuleActive = (mod: ResultTab) =>
    resultTab === 'semua' || resultTab === mod || selectedBookFilter.moduleKey === mod;

  // Educational Mustalah Specimens for Daif / Maudu filter
  const matchedSpecimens = useMemo(() => {
    if (!hasActiveSearch) return [];
    if (priorityMode !== 'daif' && priorityMode !== 'maudu') return [];
    if (!isModuleActive('hadis') && !isModuleActive('darjat') && !isModuleActive('hadis-daif')) {
      return [];
    }
    try {
      const targetKey = priorityMode === 'daif' ? 'Daif' : 'Maudu';
      const parsed = parseUnifiedSearchQuery(deferredQuery);
      return MUSTALAH_SPECIMENS.filter((s) => {
        if (s.gradeKey !== targetKey) return false;
        if (!normalizedQuery) return true;
        return evaluateUnifiedSearchMatch(
          `${s.terjemahan} ${s.sebabPenilaian} ${s.sumberKitabMustalah}`,
          s.lafazArab,
          parsed
        ).matched;
      }).slice(0, MAX_MODULE_RESULTS);
    } catch {
      return [];
    }
  }, [hasActiveSearch, priorityMode, deferredQuery, normalizedQuery, resultTab, selectedBookFilter]);

  // 2. Quran Cross-Ref Matches (Al-Quran 30 Juzuk & 114 Surah) — had 15 hasil teratas
  const quranMatches = useMemo(() => {
    if (!hasActiveSearch || !isModuleActive('quran')) return [];
    if (selectedBookFilter.moduleKey && selectedBookFilter.moduleKey !== 'quran') {
      return [];
    }
    try {
      return searchUnifiedQuran({
        query: deferredQuery,
        dynamicQuranMatches,
        limit: MAX_MODULE_RESULTS,
      }).slice(0, MAX_MODULE_RESULTS);
    } catch {
      return [];
    }
  }, [hasActiveSearch, resultTab, deferredQuery, selectedBookFilter, dynamicQuranMatches]);

  // 3. Tauhid Matches — had 15 hasil teratas
  const tauhidSearchBundle = useMemo(() => {
    if (!hasActiveSearch || !isModuleActive('tauhid')) {
      return { topics: [], bookItems: [] };
    }
    if (selectedBookFilter.moduleKey && selectedBookFilter.moduleKey !== 'tauhid') {
      return { topics: [], bookItems: [] };
    }
    try {
      const base = searchUnifiedTauhid({
        query: deferredQuery,
        bookIdFilter:
          selectedBookFilter.moduleKey === 'tauhid' ? selectedBookFilter.bookId : null,
        limit: MAX_MODULE_RESULTS,
      });
      const streamed = streamedCrossMatches.tauhid ?? [];
      if (streamed.length === 0) {
        return {
          topics: base.topics.slice(0, MAX_MODULE_RESULTS),
          bookItems: base.bookItems.slice(0, MAX_MODULE_RESULTS),
        };
      }
      const seen = new Set(base.bookItems.map((x) => x.id));
      const merged = [...base.bookItems];
      for (const s of streamed) {
        if (!seen.has(s.id)) {
          seen.add(s.id);
          merged.push(s);
        }
      }
      return {
        topics: base.topics.slice(0, MAX_MODULE_RESULTS),
        bookItems: merged.sort((a, b) => b.score - a.score).slice(0, MAX_MODULE_RESULTS),
      };
    } catch {
      return { topics: [], bookItems: [] };
    }
  }, [hasActiveSearch, resultTab, deferredQuery, selectedBookFilter, extraCorpusRev, streamedCrossMatches.tauhid]);

  const tauhidMatches = tauhidSearchBundle.topics;
  const tauhidBookMatches = tauhidSearchBundle.bookItems;

  // 4. Asbab Al-Nuzul — had 15 hasil teratas
  const asbabMatches = useMemo(() => {
    if (!hasActiveSearch || !isModuleActive('asbab')) return [];
    if (selectedBookFilter.moduleKey && selectedBookFilter.moduleKey !== 'asbab') {
      return [];
    }
    try {
      const base = searchUnifiedAsbab({
        query: deferredQuery,
        asbabList,
        bookIdFilter:
          selectedBookFilter.moduleKey === 'asbab' ? selectedBookFilter.bookId : null,
      });
      const streamed = streamedCrossMatches.asbab ?? [];
      if (streamed.length === 0) return base.slice(0, MAX_MODULE_RESULTS);
      const seen = new Set(base.map((x) => `${x.kitab.id}-${x.entry.id}`));
      const merged = [...base];
      for (const s of streamed) {
        const key = `${s.kitab.id}-${s.entry.id}`;
        if (!seen.has(key)) {
          seen.add(key);
          merged.push(s);
        }
      }
      return merged.slice(0, MAX_MODULE_RESULTS);
    } catch {
      return [];
    }
  }, [hasActiveSearch, resultTab, asbabList, deferredQuery, selectedBookFilter, streamedCrossMatches.asbab]);

  // 5. Mazhab & Fatwa (Keutamaan #1) — had 15 hasil teratas
  const mazhabSearchBundle = useMemo(() => {
    if (!hasActiveSearch || !isModuleActive('mazhab')) {
      return { mazhabs: [], fasals: [] };
    }
    if (selectedBookFilter.moduleKey && selectedBookFilter.moduleKey !== 'mazhab') {
      return { mazhabs: [], fasals: [] };
    }
    try {
      const base = searchUnifiedMazhab({
        query: deferredQuery,
        mazhabList,
        bookIdFilter:
          selectedBookFilter.moduleKey === 'mazhab' ? selectedBookFilter.bookId : null,
        categoryFilter,
        limit: MAX_MODULE_RESULTS,
      });
      const streamed = streamedCrossMatches.mazhab ?? [];
      if (streamed.length === 0) {
        return {
          mazhabs: base.mazhabs.slice(0, MAX_MODULE_RESULTS),
          fasals: base.fasals.slice(0, MAX_MODULE_RESULTS),
        };
      }
      const seen = new Set(base.fasals.map((x) => x.id));
      const merged = [...base.fasals];
      for (const s of streamed) {
        if (!seen.has(s.id)) {
          seen.add(s.id);
          merged.push(s);
        }
      }
      return {
        mazhabs: base.mazhabs.slice(0, MAX_MODULE_RESULTS),
        fasals: merged.sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, MAX_MODULE_RESULTS),
      };
    } catch {
      return { mazhabs: [], fasals: [] };
    }
  }, [
    hasActiveSearch,
    resultTab,
    mazhabList,
    deferredQuery,
    categoryFilter,
    mazhabCorpusRev,
    extraCorpusRev,
    selectedBookFilter,
    streamedCrossMatches.mazhab,
  ]);

  const mazhabMatches = mazhabSearchBundle.mazhabs;
  const mazhabBookFasalMatches = mazhabSearchBundle.fasals;

  // 6. Perawi (Rijal al-Hadith) — had 15 hasil teratas
  const rijalSearchBundle = useMemo(() => {
    if (!hasActiveSearch || !isModuleActive('perawi')) {
      return { perawiMatches: [], rijalBookMatches: [] };
    }
    if (selectedBookFilter.moduleKey && selectedBookFilter.moduleKey !== 'perawi') {
      return { perawiMatches: [], rijalBookMatches: [] };
    }
    try {
      const base = searchUnifiedRijal({
        query: deferredQuery,
        rijalMap,
        bookIdFilter:
          selectedBookFilter.moduleKey === 'perawi' ? selectedBookFilter.bookId : null,
      });
      const streamed = streamedCrossMatches.rijalBooks ?? [];
      if (streamed.length === 0) {
        return {
          perawiMatches: base.perawiMatches.slice(0, MAX_MODULE_RESULTS),
          rijalBookMatches: base.rijalBookMatches.slice(0, MAX_MODULE_RESULTS),
        };
      }
      const seen = new Set(base.rijalBookMatches.map((x) => x.id));
      const merged = [...base.rijalBookMatches];
      for (const s of streamed) {
        if (!seen.has(s.id)) {
          seen.add(s.id);
          merged.push(s);
        }
      }
      return {
        perawiMatches: base.perawiMatches.slice(0, MAX_MODULE_RESULTS),
        rijalBookMatches: merged.slice(0, MAX_MODULE_RESULTS),
      };
    } catch {
      return { perawiMatches: [], rijalBookMatches: [] };
    }
  }, [hasActiveSearch, resultTab, rijalMap, deferredQuery, selectedBookFilter, streamedCrossMatches.rijalBooks]);

  const perawiMatches = rijalSearchBundle.perawiMatches;
  const rijalBookMatches = rijalSearchBundle.rijalBookMatches;

  // 7. Darjat Hadis & 9 Kitab Mustalah/Takhrij — had 15 hasil teratas
  const darjatSearchBundle = useMemo(() => {
    if (!hasActiveSearch || !isModuleActive('darjat')) {
      return { darjatMatches: [], mustalahBookMatches: [] };
    }
    if (selectedBookFilter.moduleKey && selectedBookFilter.moduleKey !== 'darjat') {
      return { darjatMatches: [], mustalahBookMatches: [] };
    }
    try {
      const base = searchUnifiedDarjat({
        query: deferredQuery,
        bookIdFilter:
          selectedBookFilter.moduleKey === 'darjat' ? selectedBookFilter.bookId : null,
      });
      const streamed = streamedCrossMatches.darjat ?? [];
      if (streamed.length === 0) {
        return {
          darjatMatches: base.darjatMatches.slice(0, MAX_MODULE_RESULTS),
          mustalahBookMatches: base.mustalahBookMatches.slice(0, MAX_MODULE_RESULTS),
        };
      }
      const seen = new Set(base.mustalahBookMatches.map((x) => x.id));
      const merged = [...base.mustalahBookMatches];
      for (const s of streamed) {
        if (!seen.has(s.id)) {
          seen.add(s.id);
          merged.push(s);
        }
      }
      return {
        darjatMatches: base.darjatMatches.slice(0, MAX_MODULE_RESULTS),
        mustalahBookMatches: merged.slice(0, MAX_MODULE_RESULTS),
      };
    } catch {
      return { darjatMatches: [], mustalahBookMatches: [] };
    }
  }, [hasActiveSearch, resultTab, deferredQuery, selectedBookFilter, extraCorpusRev, streamedCrossMatches.darjat]);

  const darjatMatches = darjatSearchBundle.darjatMatches;
  const mustalahBookMatches = darjatSearchBundle.mustalahBookMatches;

  // 8. Modul Sirah — had 15 hasil teratas
  const sirahSearchBundle = useMemo(() => {
    if (!hasActiveSearch || !isModuleActive('sirah')) {
      return { primary: [], idb: [] };
    }
    if (selectedBookFilter.moduleKey && selectedBookFilter.moduleKey !== 'sirah') {
      return { primary: [], idb: [] };
    }
    try {
      const base = searchUnifiedSirah({
        query: deferredQuery,
        bookIdFilter:
          selectedBookFilter.moduleKey === 'sirah' ? selectedBookFilter.bookId : null,
        categoryFilter,
        sirahIdbEntries,
      });
      const streamed = streamedCrossMatches.sirahIdb ?? [];
      if (streamed.length === 0) {
        return {
          primary: base.primary.slice(0, MAX_MODULE_RESULTS),
          idb: base.idb.slice(0, MAX_MODULE_RESULTS),
        };
      }
      const seen = new Set(base.idb.map((x) => x.entry.id));
      const merged = [...base.idb];
      for (const s of streamed) {
        if (!seen.has(s.entry.id)) {
          seen.add(s.entry.id);
          merged.push(s);
        }
      }
      return {
        primary: base.primary.slice(0, MAX_MODULE_RESULTS),
        idb: merged.slice(0, MAX_MODULE_RESULTS),
      };
    } catch {
      return { primary: [], idb: [] };
    }
  }, [
    hasActiveSearch,
    resultTab,
    deferredQuery,
    categoryFilter,
    selectedBookFilter,
    sirahIdbEntries,
    extraCorpusRev,
    streamedCrossMatches.sirahIdb,
  ]);

  const sirahMatches = sirahSearchBundle.primary;
  const sirahIdbMatches = sirahSearchBundle.idb;

  // 9. Modul Tafsir Al-Quran — had 15 hasil teratas
  const tafsirMatches = useMemo(() => {
    if (!hasActiveSearch || !isModuleActive('tafsir')) return [];
    if (selectedBookFilter.moduleKey && selectedBookFilter.moduleKey !== 'tafsir') {
      return [];
    }
    try {
      const base = searchUnifiedTafsir({
        query: deferredQuery,
        bookIdFilter:
          selectedBookFilter.moduleKey === 'tafsir' ? selectedBookFilter.bookId : null,
        limit: MAX_MODULE_RESULTS,
      });
      const streamed = streamedCrossMatches.tafsir ?? [];
      if (streamed.length === 0) return base.slice(0, MAX_MODULE_RESULTS);
      const seen = new Set(base.map((x) => `${x.bookId}-${x.surahLabel}-${x.titleMs}`));
      const merged = [...base];
      for (const s of streamed) {
        const key = `${s.bookId}-${s.surahLabel}-${s.titleMs}`;
        if (!seen.has(key)) {
          seen.add(key);
          merged.push(s);
        }
      }
      return merged.sort((a, b) => b.score - a.score).slice(0, MAX_MODULE_RESULTS);
    } catch {
      return [];
    }
  }, [hasActiveSearch, resultTab, deferredQuery, selectedBookFilter, extraCorpusRev, streamedCrossMatches.tafsir]);

  // 10. Modul Hadis Daif — gabungkan carian tempatan + imbasan progresif 5 kitab (12,521 hadis)
  const hadisDaifMatches = useMemo(() => {
    if (!hasActiveSearch || !isModuleActive('hadis-daif')) return [];
    if (selectedBookFilter.moduleKey && selectedBookFilter.moduleKey !== 'hadis-daif') {
      return [];
    }
    try {
      const base = searchUnifiedHadisDaif({
        query: deferredQuery,
        bookIdFilter:
          selectedBookFilter.moduleKey === 'hadis-daif' ? selectedBookFilter.bookId : null,
        hadithList,
        kitabMap,
        limit: MAX_MODULE_RESULTS,
      });
      const streamed = streamedCrossMatches.daif ?? [];
      if (streamed.length === 0) return base.slice(0, MAX_MODULE_RESULTS);
      const seen = new Set(base.map((x) => x.id));
      const merged = [...base];
      for (const s of streamed) {
        if (!seen.has(s.id)) {
          seen.add(s.id);
          merged.push(s);
        }
      }
      return merged.sort((a, b) => b.score - a.score).slice(0, MAX_MODULE_RESULTS);
    } catch {
      return [];
    }
  }, [
    hasActiveSearch,
    resultTab,
    deferredQuery,
    selectedBookFilter,
    extraCorpusRev,
    hadithList,
    kitabMap,
    streamedCrossMatches.daif,
  ]);

  const appendChar = (ch: string) => setQuery((prev) => prev + ch);
  const backspaceChar = () => setQuery((prev) => prev.slice(0, -1));

  return (
    <section className="space-y-5">
      {/* Unified Cross-Reference Search Bar */}
      <div className="space-y-4 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 shadow-xs">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            {isSearchingHadith ? (
              <Loader2
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 animate-spin text-[#4E8F6C]"
                aria-hidden="true"
              />
            ) : (
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#68A684]"
                aria-hidden="true"
              />
            )}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Taip kata kunci (cth: wuduk, niat, solat jamak) — carian bermula dengan Mazhab & Fatwa dahulu..."
              aria-label="Carian pintar kaji silang semua kitab"
              className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] py-2.5 pr-10 pl-10 text-sm text-[#183627] placeholder-[#6B8B7A] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDebouncedQuery('');
                }}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#6B8B7A] hover:text-[#183627]"
                aria-label="Kosongkan carian"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={kitabFilter}
              onChange={(e) => {
                const nextVal = e.target.value;
                setKitabFilter(nextVal);
                if (nextVal !== 'semua') {
                  const colonIdx = nextVal.indexOf(':');
                  if (colonIdx > 0) {
                    const targetTab = nextVal.slice(0, colonIdx) as ResultTab;
                    setResultTab(targetTab);
                  }
                }
              }}
              aria-label={`Tapis mengikut semua ${totalAllBooksCount} kitab`}
              className="max-w-[300px] rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] px-3 py-2.5 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
            >
              <option value="semua">Ikut Modul Aktif (Tiada Tapisan Kitab)</option>
              {allBookGroups.map((group) => (
                <optgroup key={group.moduleKey} label={group.groupLabel}>
                  {group.books.map((book) => (
                    <option key={book.value} value={book.value}>
                      {book.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowArabicKeyboard((v) => !v)}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                showArabicKeyboard
                  ? 'border-[#4E8F6C] bg-[#4E8F6C] text-white'
                  : 'border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              <Keyboard className="h-4 w-4" />
              Kekunci Arab
            </button>
          </div>
        </div>

        {/* On-Screen Arabic Keyboard */}
        {showArabicKeyboard && (
          <div className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] p-3">
            <div className="mb-2 flex items-center justify-between text-[13px] font-semibold text-[#315D47]">
              <span>Papan Kekunci Arab Atas Skrin</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => appendChar(' ')}
                  className="rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1 text-[13px] font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
                >
                  Ruang
                </button>
                <button
                  type="button"
                  onClick={backspaceChar}
                  className="flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1 text-[13px] font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
                >
                  <Delete className="h-3.5 w-3.5" />
                  Padam
                </button>
              </div>
            </div>
            <div className="space-y-1.5">
              {ARABIC_KEYS.map((row, idx) => (
                <div key={idx} className="flex flex-wrap justify-center gap-1">
                  {row.map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => appendChar(key)}
                      className="font-arabic min-w-[34px] rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2 py-1 text-base font-bold text-[#183627] transition-colors hover:border-[#4E8F6C] hover:bg-[#D8EDE1]"
                    >
                      {key}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {progressiveScanStatus && (
          <div className="flex items-center gap-2 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3.5 py-2 text-xs font-semibold text-[#246644]">
            <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#4E8F6C]" />
            <span>{progressiveScanStatus}</span>
          </div>
        )}
        {searchError && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E6C5BF] bg-[#FFF8F6] px-3.5 py-2 text-xs font-semibold text-[#7A2D28]">
            <span>{searchError}</span>
            <button
              type="button"
              onClick={() => setSearchError(null)}
              className="text-[#7A2D28] hover:underline"
            >
              Tutup
            </button>
          </div>
        )}
      </div>

      {/* Unified Cross-Reference Result Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#B8DEC8] bg-[#EEF7F2] p-1.5">
        {(
          [
            {
              id: 'mazhab',
              label: 'Mazhab & Fatwa (37 Kitab)',
              count: mazhabMatches.length + mazhabBookFasalMatches.length,
              icon: Scale,
            },
            {
              id: 'quran',
              label: 'Modul Al-Quran (30 Juzuk · 114 Surah)',
              count: quranMatches.length,
              icon: BookOpenText,
            },
            {
              id: 'hadis',
              label: 'Modul Hadis (21 Kitab)',
              count:
                priorityMode === 'daif' || priorityMode === 'maudu'
                  ? rankedResults.length + matchedSpecimens.length
                  : rankedResults.length,
              icon: BookOpen,
            },
            { id: 'tafsir', label: 'Tafsir Al-Quran', count: tafsirMatches.length, icon: BookMarked },
            { id: 'sirah', label: 'Sirah', count: sirahMatches.length + sirahIdbMatches.length, icon: BookOpen },
            { id: 'asbab', label: 'Asbab Al-Nuzul', count: asbabMatches.length, icon: BookText },
            {
              id: 'tauhid',
              label: 'Tauhid (14 Kitab)',
              count: tauhidMatches.length + tauhidBookMatches.length,
              icon: Compass,
            },
            {
              id: 'perawi',
              label: 'Perawi & Rijal (9 Kitab)',
              count: perawiMatches.length + rijalBookMatches.length,
              icon: Users,
            },
            {
              id: 'darjat',
              label: 'Darjat & Mustalah (9 Kitab)',
              count: darjatMatches.length + mustalahBookMatches.length + matchedSpecimens.length,
              icon: ShieldCheck,
            },
            {
              id: 'hadis-daif',
              label: 'Hadis Daif (5 Kitab)',
              count: hadisDaifMatches.length,
              icon: ShieldAlert,
            },
            {
              id: 'semua',
              label: `Semua Modul (${totalAllBooksCount} Kitab)`,
              count:
                rankedResults.length +
                sirahMatches.length +
                sirahIdbMatches.length +
                quranMatches.length +
                tafsirMatches.length +
                perawiMatches.length +
                rijalBookMatches.length +
                asbabMatches.length +
                tauhidMatches.length +
                tauhidBookMatches.length +
                mazhabMatches.length +
                mazhabBookFasalMatches.length +
                darjatMatches.length +
                mustalahBookMatches.length +
                hadisDaifMatches.length,
              icon: Sparkles,
            },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = resultTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setResultTab(tab.id)}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#4E8F6C] text-white shadow-xs'
                  : 'text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
              <span
                className={`tabular-nums text-[13px] ${
                  active ? 'text-[#FFF8E7]' : 'text-[#4E8F6C]'
                }`}
              >
                ({tab.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Paparan Mula Segar (Reset 0) sebelum pengguna menaip carian */}
      {!hasActiveSearch && (
        <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-8 text-center shadow-xs">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF7F2] text-[#4E8F6C]">
            <Search className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-base font-bold text-[#183627]">
            Sedia untuk Carian Kitab (Mod Jimat RAM · 0 Rekod Dimuatkan)
          </h3>
          <p className="mx-auto mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4B6B5A]">
            Taip sekurang-kurangnya <strong>2 aksara</strong> atau pilih kitab khusus di atas untuk memulakan carian.
            Secara lalai, carian bermula dengan <strong>Mazhab &amp; Fatwa (37 Kitab)</strong> dahulu, diikuti{' '}
            <strong>Al-Quran (30 Juzuk · 114 Surah)</strong>, <strong>Modul Hadis (21 Kitab)</strong>, dan modul lain bagi mengelakkan beban memori pada pelayar telefon pintar (had maksimum 15 keputusan teratas setiap modul).
          </p>
        </div>
      )}

      {/* TAB 1: Hadis 21 Imam (hanya dipaparkan apabila carian aktif) */}
      {hasActiveSearch && resultTab === 'hadis' && (
        <div className="space-y-4">
          {priorityMode === 'daif' || priorityMode === 'maudu' ? (() => {
            const gradeKey = priorityMode === 'daif' ? 'Daif' : 'Maudu';
            const ref = hadithGradingRefData[gradeKey];
            return (
              <div className="space-y-4">
                <div className={`space-y-2 rounded-2xl border border-[#B8DEC8] p-5 text-sm ${ref.panelBgClass}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
                      <ShieldAlert className="h-4 w-4 text-[#7A2D28]" />
                      Tapisan Pendidikan Mustalah: {ref.label}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenPinpoint({ type: 'grade', gradeKey })}
                      className="font-semibold text-[#4E8F6C] hover:underline"
                    >
                      Buka Rujukan Kitab Penuh →
                    </button>
                  </div>
                  <p className="leading-relaxed text-[#244B37]">{ref.definition}</p>
                  <p className="leading-relaxed text-[#355A47]">
                    <strong>Kedudukan Istidlal:</strong> {ref.rulingInIstidlal}
                  </p>
                  <p className="text-[13px] font-semibold text-[#4E8F6C]">
                    Kitab Rujukan Utama: {ref.referenceBooks.join(' · ')}
                  </p>
                </div>

                {rankedResults.length > 0 && (
                  <div className="space-y-4">
                    {rankedResults.slice(0, visibleLimit).map(({ hadith, rank }) => {
                      const kitab = kitabMap[hadith.kitabId];
                      if (!kitab) return null;
                      return (
                        <HadithCard
                          key={hadith.id}
                          hadith={hadith}
                          kitab={kitab}
                          perawiUtama={rijalMap[hadith.perawiUtamaId]}
                          settings={settings}
                          bookmark={bookmarksMap[hadith.id]}
                          forceCardMode
                          rankBadge={{ tier: rank.tier, label: rank.label }}
                          onToggleBookmark={onToggleBookmark}
                          onSaveNote={onSaveNote}
                          onOpenRijal={onOpenRijal}
                          onOpenPinpoint={onOpenPinpoint}
                          onOpenSanadTree={onOpenSanadTree}
                          onOpenKitabHadith={onOpenKitabHadith}
                        />
                      );
                    })}
                    {rankedResults.length > visibleLimit && (
                      <div className="flex justify-center pt-2">
                        <button
                          type="button"
                          onClick={() => setVisibleLimit((v) => v + 15)}
                          className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-5 py-2.5 text-sm font-semibold text-[#244B37] shadow-xs transition-colors hover:bg-[#D8EDE1]"
                        >
                          Papar 15 Keputusan Lagi ({visibleLimit} /{' '}
                          {rankedResults.length.toLocaleString('ms-MY')})
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {matchedSpecimens.map((spec) => (
                    <article
                      key={spec.id}
                      className="space-y-2.5 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`rounded-md border px-2 py-0.5 text-[13px] font-bold ${ref.badgeClasses}`}>
                          {ref.label} · Bahan Pendidikan
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenPinpoint({ type: 'grade', gradeKey })}
                          className="text-[13px] font-semibold text-[#4E8F6C] hover:underline"
                        >
                          Rujukan Mustalah ↗
                        </button>
                      </div>
                      <p className="font-arabic text-right text-xl text-[#183627]">{spec.lafazArab}</p>
                      <p className="italic text-[#355A47]">{spec.terjemahan}</p>
                      <p className="leading-relaxed text-[#244B37]">
                        <strong>Sebab Penilaian:</strong> {spec.sebabPenilaian}
                      </p>
                      <p className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3 leading-relaxed text-[#244B37]">
                        <strong>Panduan Amalan:</strong> {spec.panduanAmalan}
                      </p>
                      <p className="text-[13px] font-semibold text-[#4E8F6C]">
                        Kitab Semakan: {spec.sumberKitabMustalah}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            );
          })() : (
            <>
              <ReaderToolbar settings={settings} onChange={onSettingsChange} showViewToggle />

              <div className="flex items-center justify-between text-sm font-medium text-[#4B6B5A]">
                <span>
                  Keputusan berkeutamaan:{' '}
                  <strong className="text-[#183627] tabular-nums">{rankedResults.length}</strong> hadis disusun
                </span>
                {(query || kitabFilter !== 'semua' || priorityMode !== 'keutamaan') && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setKitabFilter('semua');
                      setPriorityMode('keutamaan');
                    }}
                    className="font-semibold text-[#4E8F6C] hover:underline"
                  >
                    Tetapkan semula tapisan
                  </button>
                )}
              </div>

              {rankedResults.length === 0 ? (
                <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-10 text-center">
                  <p className="text-sm font-semibold text-[#183627]">
                    {isSearchingHadith ? 'Sedang menapis korpus hadis...' : 'Tiada hadis sepadan ditemui'}
                  </p>
                  {!isSearchingHadith && (
                    <p className="mt-1 text-sm text-[#527462]">
                      Semak tab <strong>Al-Quran</strong>, <strong>Fasal Tauhid</strong>, atau <strong>Asbab Al-Nuzul &amp; Mazhab</strong> di atas untuk padanan kaji silang.
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {rankedResults.slice(0, visibleLimit).map(({ hadith, rank }) => {
                    const kitab = kitabMap[hadith.kitabId];
                    if (!kitab) return null;
                    const related = (hadith.hadisBerkaitanIds ?? [])
                      .map((id) => hadithByIdMap.get(id))
                      .filter((h): h is Hadith => Boolean(h))
                      .map((h) => ({ hadith: h, kitab: kitabMap[h.kitabId] }))
                      .filter((item) => Boolean(item.kitab));

                    return (
                      <HadithCard
                        key={hadith.id}
                        hadith={hadith}
                        kitab={kitab}
                        perawiUtama={rijalMap[hadith.perawiUtamaId]}
                        relatedHadiths={related}
                        settings={settings}
                        bookmark={bookmarksMap[hadith.id]}
                        rankBadge={{ tier: rank.tier, label: rank.label }}
                        onToggleBookmark={onToggleBookmark}
                        onSaveNote={onSaveNote}
                        onOpenRijal={onOpenRijal}
                        onOpenPinpoint={onOpenPinpoint}
                        onOpenSanadTree={onOpenSanadTree}
                        onOpenKitabHadith={onOpenKitabHadith}
                      />
                    );
                  })}

                  {rankedResults.length > visibleLimit && (
                    <div className="flex justify-center pt-2">
                      <button
                        type="button"
                        onClick={() => setVisibleLimit((v) => v + 15)}
                        className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-5 py-2.5 text-sm font-semibold text-[#244B37] shadow-xs transition-colors hover:bg-[#D8EDE1]"
                      >
                        Papar 15 Keputusan Lagi ({visibleLimit} /{' '}
                        {rankedResults.length.toLocaleString('ms-MY')})
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB 2: Al-Quran Matches */}
      {hasActiveSearch && resultTab === 'quran' && (
        <div className="space-y-3">
          {quranMatches.length === 0 ? (
            <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-8 text-center text-sm text-[#527462]">
              Tiada ayat luar talian sepadan; buka modul <strong>Al-Quran 30J</strong> untuk menelusuri kesemua 114 surah.
            </div>
          ) : (
            quranMatches.map((item) => (
              <article
                key={`${item.surahNum}-${item.ayahNum}`}
                className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#183627]">
                    Surah {item.surahName} ({item.surahNum}:{item.ayahNum})
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenQuranRef(item.surahNum, item.ayahNum)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-3 py-1 text-sm font-semibold text-white hover:bg-[#3D7758]"
                  >
                    Buka &amp; Pinpoint Ayat
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="font-arabic mt-2 text-right text-xl leading-loose text-[#143022]">
                  {item.arabic}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#355A47]">{item.malay}</p>
              </article>
            ))
          )}
        </div>
      )}

      {/* TAB 3: Fasal & 14 Kitab Tauhid Matches */}
      {hasActiveSearch && resultTab === 'tauhid' && (
        <div className="space-y-4">
          <h4 className="flex items-center gap-1.5 text-[15px] font-bold text-[#183627]">
            <Compass className="h-4 w-4 text-[#4E8F6C]" />
            Padanan Modul Tauhid &amp; Akidah · 14 Kitab Tauhid ({tauhidMatches.length + tauhidBookMatches.length} Rekod)
          </h4>

          {tauhidMatches.length === 0 && tauhidBookMatches.length === 0 ? (
            <p className="rounded-2xl border border-[#D8EDE1] bg-white p-6 text-center text-sm text-[#527462]">
              Tiada fasal atau bab kitab tauhid ditemui bagi carian &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <>
              {tauhidMatches.length > 0 && (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {tauhidMatches.map((t) => (
                    <article
                      key={t.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 text-sm"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-[#4E8F6C]">{t.category}</p>
                            <h4 className="text-base font-bold text-[#183627]">{t.title}</h4>
                          </div>
                          <p className="font-arabic text-lg font-bold text-[#2F684B]">{t.arabicTitle}</p>
                        </div>
                        <p className="mt-2 leading-relaxed text-[#355A47]">{t.definition}</p>
                      </div>
                      <button
                        type="button"
                        onClick={onOpenTauhid}
                        className="mt-4 inline-flex w-fit items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 font-semibold text-white hover:bg-[#3D7758]"
                      >
                        Buka Modul Tauhid
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </article>
                  ))}
                </div>
              )}

              {tauhidBookMatches.length > 0 && (
                <div className="space-y-3">
                  {tauhidBookMatches.map((item) => (
                    <article
                      key={item.id}
                      className="space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 text-sm shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                        <div>
                          <span className="inline-block rounded-md bg-[#4E8F6C] px-2 py-0.5 text-[12.5px] font-bold text-white">
                            {item.bookTitle}
                          </span>
                          <span className="ml-1.5 rounded-md border border-[#B8DEC8] bg-[#EEF7F2] px-2 py-0.5 text-xs font-semibold text-[#244B37]">
                            {item.groupLabel}
                          </span>
                          <h5 className="mt-1 text-[15px] font-bold text-[#183627]">{item.babTitle}</h5>
                          <p className="text-[13px] text-[#527462]">{item.author}</p>
                        </div>
                        <button
                          type="button"
                          onClick={onOpenTauhid}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
                        >
                          Buka Modul Tauhid
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {item.petikanArab && (
                        <p className="font-arabic text-right text-base leading-loose font-bold text-[#143022]" dir="rtl">
                          {item.petikanArab}
                        </p>
                      )}
                      {item.terjemahan && (
                        <p className="italic leading-relaxed text-[#244B37]">&ldquo;{item.terjemahan}&rdquo;</p>
                      )}
                      {item.huraian && (
                        <p className="leading-relaxed text-[#355A47]">{item.huraian}</p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB: Perawi & 9 Kitab Rijal Matches */}
      {hasActiveSearch && resultTab === 'perawi' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-[15px] font-bold text-[#183627]">
              <Users className="h-4 w-4 text-[#4E8F6C]" />
              Padanan Direktori Perawi &amp; 9 Kitab Rijal ({perawiMatches.length + rijalBookMatches.length} Rekod)
            </h4>
          </div>
          {perawiMatches.length === 0 && rijalBookMatches.length === 0 ? (
            <p className="rounded-2xl border border-[#D8EDE1] bg-white p-6 text-center text-sm text-[#527462]">
              Tiada perawi atau entri kitab rijal ditemui bagi carian &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <>
              {perawiMatches.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {perawiMatches.map((r) => (
                    <div
                      key={r.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 text-sm shadow-2xs"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-bold text-[#183627]">{r.nama}</span>
                          <span className="font-arabic font-bold text-base text-[#2E684B]" dir="rtl">
                            {r.namaArab}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 text-xs">
                          <span className="rounded bg-[#EEF7F2] px-1.5 py-0.5 font-semibold text-[#246644]">
                            {r.kategori}
                          </span>
                          <span className="rounded bg-[#FFF8E7] px-1.5 py-0.5 font-semibold text-[#6F5B2D]">
                            {r.tabaqah}
                          </span>
                          {r.negeri && (
                            <span className="rounded bg-[#E3F2FD] px-1.5 py-0.5 font-semibold text-[#1E425E]">
                              {r.negeri}
                            </span>
                          )}
                        </div>
                        <p className="line-clamp-2 text-[#355A47] leading-relaxed">
                          {r.biografiRingkas}
                        </p>
                        <p className="border-t border-[#EEF7F2] pt-1 text-[13px] font-semibold text-[#4E8F6C]">
                          {r.jarhWaTadil}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-[#E8F4ED] pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenPinpoint({
                              type: 'rijal',
                              rijalId: r.id,
                              fromHadithId: hadithList[0]?.id ?? '',
                            })
                          }
                          className="font-bold text-[#4E8F6C] hover:underline"
                        >
                          Panel Rijal ↗
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenRijal(r.id)}
                          className="rounded-lg bg-[#4E8F6C] px-2.5 py-1 text-[13px] font-bold text-white hover:bg-[#3D7758]"
                        >
                          Profil Penuh
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {rijalBookMatches.length > 0 && (
                <div className="space-y-3">
                  {rijalBookMatches.map((item) => (
                    <article
                      key={item.id}
                      className="space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 text-sm shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                        <div>
                          <span className="inline-block rounded-md bg-[#4E8F6C] px-2 py-0.5 text-[12.5px] font-bold text-white">
                            {item.bookTitle}
                          </span>
                          <span className="ml-1.5 text-[13px] text-[#527462]">{item.author}</span>
                          <h5 className="mt-1 text-[15px] font-bold text-[#183627]">
                            {item.namaPerawi} · <span className="font-arabic text-[#2E684B]">{item.namaArab}</span>
                          </h5>
                        </div>
                        {item.rijalId && (
                          <button
                            type="button"
                            onClick={() => onOpenRijal(item.rijalId!)}
                            className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
                          >
                            Buka Profil Rijal
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="font-arabic text-right text-base leading-loose font-bold text-[#143022]" dir="rtl">
                        {item.petikanArab}
                      </p>
                      <p className="italic text-[#244B37]">&ldquo;{item.terjemahan}&rdquo;</p>
                      <p className="text-[#355A47]">{item.ulasan}</p>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB: Asbab al-Nuzul Matches */}
      {hasActiveSearch && resultTab === 'asbab' && (
        <div className="space-y-3">
          <h4 className="flex items-center gap-1.5 text-[15px] font-bold text-[#183627]">
            <BookText className="h-4 w-4 text-[#4E8F6C]" />
            Padanan Asbab al-Nuzul ({asbabMatches.length} Entri)
          </h4>
          {asbabMatches.length === 0 ? (
            <p className="rounded-2xl border border-[#D8EDE1] bg-white p-6 text-center text-sm text-[#527462]">
              Tiada riwayat asbab al-nuzul ditemui bagi carian &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {asbabMatches.map(({ kitab, entry }) => (
                <button
                  key={`${kitab.id}-${entry.id}`}
                  type="button"
                  onClick={() => onOpenAsbab(kitab.id)}
                  className="w-full rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 text-left text-sm transition-all hover:border-[#4E8F6C] hover:bg-[#EEF7F2]"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#E2F1E8] pb-1.5">
                    <span className="font-bold text-[#183627]">
                      Surah {entry.surah} (Ayat {entry.noAyat})
                    </span>
                    <span className="rounded bg-[#D8EDE1] px-2 py-0.5 text-xs font-bold text-[#183627]">
                      {kitab.nama}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-[#355A47]">
                    {entry.ringkasanAsbab}
                  </p>
                  <p className="mt-2 text-[13px] font-semibold text-[#4E8F6C]">
                    Pengarang: {kitab.pengarang} · Klik untuk buka kitab ↗
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: Fiqah Mazhab & Kitab Al-Umm (8 Kategori Penuh) Matches */}
      {hasActiveSearch && resultTab === 'mazhab' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-1.5 text-[15px] font-bold text-[#183627]">
              <Scale className="h-4 w-4 text-[#4E8F6C]" />
              Padanan Kitab Al-Umm &amp; 37 Kitab Fiqah Mazhab ({mazhabBookFasalMatches.length} Fasal Teks Arab · {mazhabMatches.length} Mazhab)
            </h4>
          </div>

          {mazhabMatches.length > 0 && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {mazhabMatches.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onOpenMazhab(m.id)}
                  className="w-full rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 text-left text-sm transition-all hover:border-[#4E8F6C] hover:bg-[#EEF7F2]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#183627]">{m.nama}</span>
                    <span className="rounded bg-[#E3F2FD] px-2 py-0.5 text-xs font-bold text-[#1E425E]">
                      {m.labelKategori}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#315D47]">Imam: {m.imam}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-[#355A47] leading-relaxed">
                    {m.metodologiUsul}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1 border-t border-[#E8F4ED] pt-1.5">
                    <span className="text-xs font-semibold text-[#4E8F6C]">
                      Kitab: {m.kitabUtama.slice(0, 3).join(', ')}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {mazhabBookFasalMatches.length === 0 ? (
            <p className="rounded-2xl border border-[#D8EDE1] bg-white p-6 text-center text-sm text-[#527462]">
              Tiada fasal kitab mazhab ditemui bagi carian &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="space-y-3">
              {mazhabBookFasalMatches.map((item) => {
                const catMeta = MAZHAB_CATEGORY_MAP[item.kategoriKandungan];
                const hasPresetMalay =
                  typeof item.terjemahanMatan === 'string' &&
                  item.terjemahanMatan.trim().length > 0;
                return (
                  <article
                    key={item.id}
                    className="space-y-2.5 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 text-sm shadow-2xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-[#4E8F6C] px-2 py-0.5 text-[12.5px] font-bold text-white">
                            {item.bookTitle} #{item.noBab}
                          </span>
                          {catMeta && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[12.5px] font-bold ${catMeta.badgeClass}`}
                            >
                              <span>{catMeta.labelMelayu}</span>
                              <span className="font-arabic text-xs font-normal">
                                ({catMeta.labelArab})
                              </span>
                            </span>
                          )}
                          {item.jilid && (
                            <span className="font-arabic rounded-md border border-[#B8DEC8] bg-white px-2 py-0.5 text-[13px] font-bold text-[#244B37]">
                              {item.jilid}
                              {item.shamelaPage ? ` · ص ${item.shamelaPage}` : ''}
                            </span>
                          )}
                          {item.darjatHadis && (
                            <span className="rounded-md border border-[#B8DEC8] bg-[#EEF7F2] px-2 py-0.5 text-xs font-bold text-[#183627]">
                              {item.darjatHadis}
                            </span>
                          )}
                        </div>
                        <p className="font-arabic text-base font-bold text-[#183627]" dir="rtl">
                          {item.tajukArab}
                        </p>
                        <h5 className="text-[15px] font-bold text-[#2F684B]">{item.tajukBab}</h5>
                        <p className="text-[13px] text-[#527462]">{item.author}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenMazhab(item.bookId || item.mazhabId)}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
                      >
                        Buka Kitab dalam Modul Mazhab
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="rounded-xl border border-[#D8EDE1] bg-white p-3.5 space-y-2">
                      <p
                        className="font-arabic text-right text-base leading-[2.15] font-bold text-[#143022]"
                        dir="rtl"
                      >
                        {item.matanArab}
                      </p>

                      {hasPresetMalay ? (
                        <p className="border-t border-[#E2F1E8] pt-2 text-sm italic leading-relaxed text-[#244B37]">
                          “{item.terjemahanMatan}”
                        </p>
                      ) : (
                        <div className="border-t border-[#E2F1E8] pt-2">
                          <KaedahMustakimButtonPanel
                            entryId={`search-${item.id}`}
                            bookId={item.bookId}
                            bookTitle={item.bookTitle}
                            noAsal={
                              item.jilid
                                ? `${item.jilid}${item.shamelaPage ? ` ص ${item.shamelaPage}` : ''}`
                                : `Bab #${item.noBab}`
                            }
                            bab={item.tajukArab}
                            tajukSub={item.tajukBab}
                            matanArab={item.matanArab}
                            syarahArab={item.huraianFiqh}
                            takhrijArab={item.kaedahUsulAtauHukum}
                            grade={item.darjatHadis ?? 'Maqbul'}
                            shamelaId={MAZHAB_CORPUS_META[item.bookId]?.shamelaId ?? 384}
                            hadithList={hadithList}
                            kitabMap={kitabMap}
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3 leading-relaxed text-[#355A47]">
                      {item.key_points && item.key_points.length > 0 && (
                        <ul className="list-disc space-y-0.5 pl-4 text-[11.5px] text-[#244B37]">
                          {item.key_points.slice(0, 3).map((kp, kpIdx) => (
                            <li key={`${item.id}-kp-${kpIdx}`}>{kp}</li>
                          ))}
                        </ul>
                      )}
                      <p>
                        <strong>Huraian &amp; Kaedah ({catMeta?.labelMelayu ?? 'Fikah'}):</strong>{' '}
                        {item.huraianFiqh} — <em>{item.kaedahUsulAtauHukum}</em>
                      </p>
                      {(item.tahunHijrah !== undefined || item.tahunMasihi !== undefined) && (
                        <p className="text-[12.5px] font-semibold text-[#4B6B5A] tabular-nums">
                          {item.tahunHijrah || item.tahunMasihi
                            ? `Tarikh Sumber: ${item.tahunHijrah ? `${item.tahunHijrah}H` : '—'}${item.tahunMasihi ? ` / ${item.tahunMasihi}M` : ''}`
                            : 'Tarikh angka Hijrah/Masihi: tidak disebut dalam sumber (null)'}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB: Darjat Hadis & 9 Kitab Mustalah/Takhrij Matches */}
      {hasActiveSearch && resultTab === 'darjat' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-[15px] font-bold text-[#183627]">
              <ShieldCheck className="h-4 w-4 text-[#4E8F6C]" />
              Padanan Istilah &amp; 9 Kitab Mustalah / Takhrij ({darjatMatches.length + mustalahBookMatches.length + matchedSpecimens.length})
            </h4>
          </div>
          {darjatMatches.length === 0 && mustalahBookMatches.length === 0 ? (
            <p className="rounded-2xl border border-[#D8EDE1] bg-white p-6 text-center text-sm text-[#527462]">
              Tiada istilah atau bab kitab mustalah ditemui bagi carian &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <>
              {darjatMatches.length > 0 && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {darjatMatches.map((t) => (
                    <article
                      key={t.key}
                      className="flex flex-col justify-between rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 text-sm shadow-2xs"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2 border-b border-[#EEF7F2] pb-2">
                          <div>
                            <span className={`inline-block rounded px-2 py-0.5 text-xs font-bold ${t.badgeClasses}`}>
                              {t.label}
                            </span>
                            <h4 className="mt-1 text-[15px] font-bold text-[#183627]">{t.fullName}</h4>
                            <p className="text-xs text-[#527462]">{t.kategoriLabel}</p>
                          </div>
                          <span className="font-arabic text-base font-bold text-[#2E684B]" dir="rtl">
                            {t.namaArab}
                          </span>
                        </div>
                        <p className="leading-relaxed text-[#2D543F]">{t.huraianHadis}</p>
                        <div className="rounded-xl border border-[#B8DEC8] bg-white p-2.5">
                          <p className="text-xs font-bold text-[#183627]">
                            النَّصُّ الْعَرَبِيُّ (المكتبة الشاملة / إسلام ويب):
                          </p>
                          <p className="font-arabic mt-1 text-right text-base leading-relaxed font-bold text-[#143022]" dir="rtl">
                            {t.definisiArab}
                          </p>
                        </div>
                        <p className="rounded-lg bg-[#FFF8E7] p-2 text-[13px] text-[#5A4820]">
                          <strong>Hukum Istidlal:</strong> {t.hukumIstidlal}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-[#E8F4ED] pt-2">
                        <button
                          type="button"
                          onClick={() => onOpenPinpoint({ type: 'grade', gradeKey: t.key, mustalahKey: t.key })}
                          className="font-bold text-[#4E8F6C] hover:underline"
                        >
                          Buka Rujukan Pinpoint ↗
                        </button>
                        <span className="text-xs text-[#527462]">{t.acceptanceGroup}</span>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {mustalahBookMatches.length > 0 && (
                <div className="space-y-3">
                  {mustalahBookMatches.map((item) => (
                    <article
                      key={item.id}
                      className="space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 text-sm shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                        <div>
                          <span className="inline-block rounded-md bg-[#4E8F6C] px-2 py-0.5 text-[12.5px] font-bold text-white">
                            {item.bookTitle}
                          </span>
                          <h5 className="mt-1 text-[15px] font-bold text-[#183627]">{item.babTitle}</h5>
                          <p className="text-[13px] text-[#527462]">{item.author}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenPinpoint({ type: 'grade', gradeKey: 'Sahih' })}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
                        >
                          Rujukan Mustalah
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {item.petikanArab && (
                        <p className="font-arabic text-right text-base leading-loose font-bold text-[#143022]" dir="rtl">
                          {item.petikanArab}
                        </p>
                      )}
                      {item.terjemahan && (
                        <p className="italic text-[#244B37]">&ldquo;{item.terjemahan}&rdquo;</p>
                      )}
                      {item.huraian && <p className="leading-relaxed text-[#355A47]">{item.huraian}</p>}
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB: Modul Sirah (7 Kitab Sirah Nabawiyyah + 654 Entri SIR-XXXX) */}
      {hasActiveSearch && resultTab === 'sirah' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-1.5 text-[15px] font-bold text-[#183627]">
              <BookOpen className="h-4 w-4 text-[#4E8F6C]" />
              Padanan Modul Sirah · 7 Kitab Induk Sirah Nabawiyyah ({sirahMatches.length + sirahIdbMatches.length} Rekod)
            </h4>
            {categoryFilter !== 'semua' && (
              <KitabCategoryBadge
                categoryId={categoryFilter}
                onClick={() => setCategoryFilter('semua')}
              />
            )}
          </div>
          {sirahMatches.length === 0 && sirahIdbMatches.length === 0 ? (
            <p className="rounded-2xl border border-[#D8EDE1] bg-white p-6 text-center text-sm text-[#527462]">
              Tiada riwayat sirah ditemui bagi carian &ldquo;{query}&rdquo; dalam kategori dipilih.
            </p>
          ) : (
            <div className="space-y-3">
              {sirahIdbMatches.map(({ entry, primaryCategory, secondaryCategories }) => (
                <article
                  key={`idb-${entry.id}`}
                  className="space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 text-sm shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-[#183627] px-2 py-0.5 text-[12.5px] font-bold text-white">
                          {entry.id}
                        </span>
                        <span className="rounded-md border border-[#9CCAB0] bg-[#E8F4ED] px-2 py-0.5 text-[12.5px] font-bold text-[#183627]">
                          {entry.kitab_sirah} · {entry.fasa_sirah}
                        </span>
                        <KitabCategoryBadge
                          categoryId={primaryCategory}
                          onClick={() => setCategoryFilter(primaryCategory)}
                        />
                        {secondaryCategories.slice(0, 1).map((sec) => (
                          <KitabCategoryBadge
                            key={`idb-${entry.id}-sec-${sec}`}
                            categoryId={sec}
                            secondary
                            onClick={() => setCategoryFilter(sec)}
                          />
                        ))}
                      </div>
                      <h5 className="text-[15px] font-bold text-[#183627]">
                        {entry.tajuk_peristiwa} — {entry.tahun_hijrah_atau_fasa}
                      </h5>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenSirah?.(entry.bookId)}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
                    >
                      Buka Kitab Sirah
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {entry.matan_riwayat && (
                    <p className="font-arabic text-right text-base leading-loose font-bold text-[#143022]" dir="rtl">
                      {entry.matan_riwayat}
                    </p>
                  )}
                  <p className="leading-relaxed text-[#244B37]">{entry.ringkasan_atau_teks}</p>
                  {entry.key_points && entry.key_points.length > 0 && (
                    <ul className="space-y-0.5 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-2.5 text-[13px] text-[#355A47]">
                      {entry.key_points.slice(0, 3).map((kp, i) => (
                        <li key={`idb-${entry.id}-kp-${i}`}>• {kp}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}

              {sirahMatches.map(({ record, book, primaryCategory, secondaryCategories }) => (
                <article
                  key={record.id}
                  className="space-y-2.5 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 text-sm shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-block rounded-md border border-[#9CCAB0] bg-[#E8F4ED] px-2 py-0.5 text-[13px] font-bold text-[#183627]">
                          {book?.nama ?? record.bookId} · No. #{record.noRiwayat}
                        </span>
                        <KitabCategoryBadge
                          categoryId={primaryCategory}
                          onClick={() => setCategoryFilter(primaryCategory)}
                        />
                        {secondaryCategories.slice(0, 1).map((sec) => (
                          <KitabCategoryBadge
                            key={`${record.id}-sec-${sec}`}
                            categoryId={sec}
                            secondary
                            onClick={() => setCategoryFilter(sec)}
                          />
                        ))}
                      </div>
                      <h5 className="text-[15px] font-bold text-[#183627]">
                        {record.babTitle} — {record.eraKronologi} ({record.tahunPeristiwa})
                      </h5>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenSirah?.(record.bookId)}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
                    >
                      Buka Kitab Sirah
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="font-arabic text-right text-lg leading-loose font-bold text-[#143022]" dir="rtl">
                    {record.matanArab}
                  </p>
                  <p className="leading-relaxed text-[#244B37]">{record.matanMelayu}</p>
                  <p className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3 leading-relaxed text-[#355A47]">
                    <strong>Syarah &amp; Takhrij Sirah:</strong> {record.syarahIlmiah} ({record.dimensiDarjat7.sifatAtauIllat})
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: Modul Tafsir Al-Quran (5 Kitab Tafsir Muktabar) */}
      {hasActiveSearch && resultTab === 'tafsir' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-[15px] font-bold text-[#183627]">
              <BookMarked className="h-4 w-4 text-[#4E8F6C]" />
              Padanan Modul Tafsir Al-Quran · 5 Kitab Tafsir ({tafsirMatches.length} Petikan)
            </h4>
          </div>
          {tafsirMatches.length === 0 ? (
            <p className="rounded-2xl border border-[#D8EDE1] bg-white p-6 text-center text-sm text-[#527462]">
              Tiada petikan tafsir ditemui bagi carian &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="space-y-3">
              {tafsirMatches.map((item, idx) => (
                <article
                  key={`${item.bookId}-${idx}`}
                  className="space-y-2.5 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 text-sm shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                    <div>
                      <span className="inline-block rounded-md border border-[#9CCAB0] bg-[#E8F4ED] px-2 py-0.5 text-[13px] font-bold text-[#183627]">
                        {item.bookName} ({item.surahLabel})
                      </span>
                      <h5 className="mt-1 text-[15px] font-bold text-[#183627]">{item.titleMs}</h5>
                      <p className="text-[13px] text-[#527462]">{item.author}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenTafsir?.(item.bookId)}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
                    >
                      Buka Kitab Tafsir
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="font-arabic text-right text-lg leading-loose font-bold text-[#143022]" dir="rtl">
                    {item.arabicExcerpt}
                  </p>
                  <p className="leading-relaxed text-[#244B37]">{item.malayTranslation}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: Modul Hadis Daif (5 Kitab Hadis Da'if & Maudu') */}
      {hasActiveSearch && resultTab === 'hadis-daif' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-[15px] font-bold text-[#183627]">
              <ShieldAlert className="h-4 w-4 text-[#8C3D35]" />
              Padanan Modul Hadis Daif · 5 Kitab Saringan Da&rsquo;if &amp; Maudu&rsquo; ({hadisDaifMatches.length} Rekod)
            </h4>
          </div>
          {hadisDaifMatches.length === 0 ? (
            <p className="rounded-2xl border border-[#D8EDE1] bg-white p-6 text-center text-sm text-[#527462]">
              Tiada rekod hadis daif/maudu&rsquo; ditemui bagi carian &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="space-y-3">
              {hadisDaifMatches.map((item) => (
                <article
                  key={item.id}
                  className="space-y-2.5 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 text-sm shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                    <div>
                      <span className="inline-block rounded-md border border-[#E6B8B2] bg-[#FDF2F0] px-2 py-0.5 text-[13px] font-bold text-[#7A2D28]">
                        {item.gradeLabel} · {item.bookTitle}
                      </span>
                      <h5 className="mt-1 text-[15px] font-bold text-[#183627]">{item.babTitle}</h5>
                      <p className="text-[13px] text-[#527462]">{item.author}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenHadisDaif?.(item.bookId)}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
                    >
                      Buka Modul Hadis Daif
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="font-arabic text-right text-lg leading-loose font-bold text-[#143022]" dir="rtl">
                    {item.matanArab}
                  </p>
                  <p className="leading-relaxed text-[#244B37]">{item.terjemahan}</p>
                  <p className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3 leading-relaxed text-[#355A47]">
                    <strong>Penilaian &amp; Sebab Da&rsquo;if/Maudu&rsquo;:</strong> {item.sebabPenilaian}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: Semua Modul — Keputusan Merentas ~115 Kitab Disusun Mengikut Susunan Keutamaan Baru */}
      {hasActiveSearch && resultTab === 'semua' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#B8DEC8] bg-[#EEF7F2] p-4 text-sm">
            <div>
              <p className="text-sm font-bold text-[#183627]">
                Keputusan Carian Merentas {totalAllBooksCount} Kitab (Maksimum 15 Hasil Setiap Modul) — &ldquo;{query || 'Tapisan Aktif'}&rdquo;
              </p>
              <p className="mt-1 text-[#355A47]">
                Mazhab &amp; Fatwa ({mazhabMatches.length + mazhabBookFasalMatches.length}) · Al-Quran ({quranMatches.length}) · Hadis ({rankedResults.length}) · Tafsir ({tafsirMatches.length}) · Sirah ({sirahMatches.length + sirahIdbMatches.length}) · Asbab Al-Nuzul ({asbabMatches.length}) · Tauhid ({tauhidMatches.length + tauhidBookMatches.length}) · Perawi &amp; Rijal ({perawiMatches.length + rijalBookMatches.length}) · Darjat &amp; Mustalah ({darjatMatches.length + mustalahBookMatches.length}) · Hadis Daif ({hadisDaifMatches.length})
              </p>
            </div>
            {(query || kitabFilter !== 'semua' || categoryFilter !== 'semua' || priorityMode !== 'keutamaan') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDebouncedQuery('');
                  setKitabFilter('semua');
                  setCategoryFilter('semua');
                  setReactiveMazhabCategory('semua');
                  setPriorityMode('keutamaan');
                  setResultTab('mazhab');
                }}
                className="rounded-xl border border-[#B8DEC8] bg-white px-3 py-1.5 text-sm font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
              >
                Tetapkan Semula Tapisan
              </button>
            )}
          </div>

          {/* KATEGORI LABEL MODUL 1: Modul Mazhab & Fatwa (37 Kitab) */}
          {(mazhabMatches.length > 0 || mazhabBookFasalMatches.length > 0) && (
            <section className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEEE4] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#2B5D7A] px-2.5 py-1 text-sm font-bold text-white">
                    <Scale className="h-3.5 w-3.5" />
                    Modul Mazhab &amp; Fatwa (37 Kitab Fiqah &amp; Fatwa)
                  </span>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {mazhabMatches.length + mazhabBookFasalMatches.length} padanan
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('mazhab')}
                  className="text-sm font-bold text-[#4E8F6C] hover:underline"
                >
                  Lihat Semua dalam Modul Mazhab ({mazhabMatches.length + mazhabBookFasalMatches.length}) →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {mazhabBookFasalMatches.slice(0, 4).map((item) => {
                  const catMeta = MAZHAB_CATEGORY_MAP[item.kategoriKandungan];
                  return (
                    <article
                      key={`all-mz-${item.id}`}
                      className="space-y-2 rounded-xl border border-[#D8EDE1] bg-white p-4 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded bg-[#4E8F6C] px-2 py-0.5 text-xs font-bold text-white">
                          {item.bookTitle} #{item.noBab}
                        </span>
                        {catMeta && (
                          <span className={`rounded border px-1.5 py-0.5 text-xs font-bold ${catMeta.badgeClass}`}>
                            {catMeta.labelMelayu}
                          </span>
                        )}
                      </div>
                      <h5 className="font-bold text-[#183627]">{item.tajukBab}</h5>
                      <p className="font-arabic line-clamp-2 text-right text-base leading-loose font-bold text-[#143022]" dir="rtl">
                        {item.matanArab}
                      </p>
                      {(item.terjemahanMatan || item.huraianFiqh) && (
                        <p className="line-clamp-2 leading-relaxed text-[#355A47]">
                          {item.terjemahanMatan || item.huraianFiqh}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenMazhab(item.bookId || item.mazhabId)}
                        className="inline-flex items-center gap-1 font-bold text-[#4E8F6C] hover:underline"
                      >
                        Buka dalam Modul Mazhab <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </article>
                  );
                })}
                {mazhabBookFasalMatches.length === 0 &&
                  mazhabMatches.slice(0, 4).map((m) => (
                    <button
                      key={`all-mzm-${m.id}`}
                      type="button"
                      onClick={() => onOpenMazhab(m.id)}
                      className="rounded-xl border border-[#D8EDE1] bg-white p-4 text-left text-sm hover:border-[#4E8F6C]"
                    >
                      <p className="font-bold text-[#183627]">{m.nama}</p>
                      <p className="mt-0.5 text-[13px] font-semibold text-[#4E8F6C]">Imam: {m.imam}</p>
                      <p className="mt-1 line-clamp-2 text-[#355A47]">{m.metodologiUsul}</p>
                    </button>
                  ))}
              </div>
            </section>
          )}

          {/* KATEGORI LABEL MODUL 2: Modul Al-Quran (30 Juzuk · 114 Surah) */}
          {quranMatches.length > 0 && (
            <section className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEEE4] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#245A40] px-2.5 py-1 text-sm font-bold text-white">
                    <BookOpenText className="h-3.5 w-3.5" />
                    Modul Al-Quran (30 Juzuk · 114 Surah)
                  </span>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {quranMatches.length} ayat
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('quran')}
                  className="text-sm font-bold text-[#4E8F6C] hover:underline"
                >
                  Lihat Semua Ayat ({quranMatches.length}) →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {quranMatches.slice(0, 4).map((item) => (
                  <article
                    key={`all-q-${item.surahNum}-${item.ayahNum}`}
                    className="rounded-xl border border-[#D8EDE1] bg-white p-4 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#183627]">
                        Surah {item.surahName} ({item.surahNum}:{item.ayahNum})
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenQuranRef(item.surahNum, item.ayahNum)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-2.5 py-1 text-[13px] font-semibold text-white hover:bg-[#3D7758]"
                      >
                        Buka Ayat
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="font-arabic mt-2 text-right text-lg leading-loose text-[#143022]" dir="rtl">
                      {item.arabic}
                    </p>
                    <p className="mt-1.5 line-clamp-3 leading-relaxed text-[#355A47]">{item.malay}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* KATEGORI LABEL MODUL 3: Modul Hadis (21 Kitab Imam) */}
          {rankedResults.length > 0 && (
            <section className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEEE4] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#183627] px-2.5 py-1 text-sm font-bold text-white">
                    <BookOpen className="h-3.5 w-3.5" />
                    Modul Hadis (21 Kitab Imam)
                  </span>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {rankedResults.length.toLocaleString('ms-MY')} padanan
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('hadis')}
                  className="text-sm font-bold text-[#4E8F6C] hover:underline"
                >
                  Lihat Semua dalam Modul Hadis ({rankedResults.length}) →
                </button>
              </div>
              <div className="space-y-3">
                {rankedResults.slice(0, 4).map(({ hadith, rank }) => {
                  const kitab = kitabMap[hadith.kitabId];
                  if (!kitab) return null;
                  return (
                    <HadithCard
                      key={`all-h-${hadith.id}`}
                      hadith={hadith}
                      kitab={kitab}
                      perawiUtama={rijalMap[hadith.perawiUtamaId]}
                      settings={settings}
                      bookmark={bookmarksMap[hadith.id]}
                      forceCardMode
                      rankBadge={{ tier: rank.tier, label: rank.label }}
                      onToggleBookmark={onToggleBookmark}
                      onSaveNote={onSaveNote}
                      onOpenRijal={onOpenRijal}
                      onOpenPinpoint={onOpenPinpoint}
                      onOpenSanadTree={onOpenSanadTree}
                      onOpenKitabHadith={onOpenKitabHadith}
                    />
                  );
                })}
              </div>
            </section>
          )}

          {/* KATEGORI LABEL MODUL 4: Modul Tafsir Al-Quran (5 Kitab) */}
          {tafsirMatches.length > 0 && (
            <section className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEEE4] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#2E6B52] px-2.5 py-1 text-sm font-bold text-white">
                    <BookMarked className="h-3.5 w-3.5" />
                    Modul Tafsir Al-Quran (5 Kitab Tafsir)
                  </span>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {tafsirMatches.length} petikan
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('tafsir')}
                  className="text-sm font-bold text-[#4E8F6C] hover:underline"
                >
                  Lihat Semua dalam Modul Tafsir ({tafsirMatches.length}) →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {tafsirMatches.slice(0, 4).map((item, idx) => (
                  <article
                    key={`all-tf-${item.bookId}-${idx}`}
                    className="space-y-1.5 rounded-xl border border-[#D8EDE1] bg-white p-4 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[#E8F4ED] px-2 py-0.5 text-[12.5px] font-bold text-[#183627]">
                        {item.bookName} ({item.surahLabel})
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenTafsir?.(item.bookId)}
                        className="font-bold text-[#4E8F6C] hover:underline"
                      >
                        Buka ↗
                      </button>
                    </div>
                    <h5 className="font-bold text-[#183627]">{item.titleMs}</h5>
                    <p className="font-arabic line-clamp-2 text-right text-base leading-loose font-bold text-[#143022]" dir="rtl">
                      {item.arabicExcerpt}
                    </p>
                    <p className="line-clamp-2 text-[#355A47]">{item.malayTranslation}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* KATEGORI LABEL MODUL 5: Modul Sirah Nabawiyyah (7 Kitab) */}
          {(sirahMatches.length > 0 || sirahIdbMatches.length > 0) && (
            <section className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEEE4] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#6B5125] px-2.5 py-1 text-sm font-bold text-white">
                    <BookOpen className="h-3.5 w-3.5" />
                    Modul Sirah Nabawiyyah (7 Kitab Induk Sirah)
                  </span>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {sirahMatches.length + sirahIdbMatches.length} riwayat
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('sirah')}
                  className="text-sm font-bold text-[#4E8F6C] hover:underline"
                >
                  Lihat Semua dalam Modul Sirah ({sirahMatches.length + sirahIdbMatches.length}) →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {sirahMatches.slice(0, 4).map(({ record, book }) => (
                  <article
                    key={`all-sr-${record.id}`}
                    className="space-y-1.5 rounded-xl border border-[#D8EDE1] bg-white p-4 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[#FFF8E7] px-2 py-0.5 text-[12.5px] font-bold text-[#6F5B2D]">
                        {book?.nama ?? record.bookId} · #{record.noRiwayat}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenSirah?.(record.bookId)}
                        className="font-bold text-[#4E8F6C] hover:underline"
                      >
                        Buka ↗
                      </button>
                    </div>
                    <h5 className="font-bold text-[#183627]">
                      {record.babTitle} ({record.tahunPeristiwa})
                    </h5>
                    <p className="line-clamp-2 text-[#355A47]">{record.matanMelayu}</p>
                  </article>
                ))}
                {sirahMatches.length < 4 &&
                  sirahIdbMatches.slice(0, 4 - sirahMatches.length).map(({ entry }) => (
                    <article
                      key={`all-sridb-${entry.id}`}
                      className="space-y-1.5 rounded-xl border border-[#D8EDE1] bg-white p-4 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded bg-[#183627] px-2 py-0.5 text-[12.5px] font-bold text-white">
                          {entry.id} · {entry.kitab_sirah}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenSirah?.(entry.bookId)}
                          className="font-bold text-[#4E8F6C] hover:underline"
                        >
                          Buka ↗
                        </button>
                      </div>
                      <h5 className="font-bold text-[#183627]">{entry.tajuk_peristiwa}</h5>
                      <p className="line-clamp-2 text-[#355A47]">{entry.ringkasan_atau_teks}</p>
                    </article>
                  ))}
              </div>
            </section>
          )}

          {/* KATEGORI LABEL MODUL 6: Modul Asbab al-Nuzul (7 Kitab) */}
          {asbabMatches.length > 0 && (
            <section className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEEE4] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#3C6E58] px-2.5 py-1 text-sm font-bold text-white">
                    <BookText className="h-3.5 w-3.5" />
                    Modul Asbab al-Nuzul (7 Kitab)
                  </span>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {asbabMatches.length} entri
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('asbab')}
                  className="text-sm font-bold text-[#4E8F6C] hover:underline"
                >
                  Lihat Semua dalam Modul Asbab ({asbabMatches.length}) →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {asbabMatches.slice(0, 4).map(({ kitab, entry }) => (
                  <button
                    key={`all-as-${kitab.id}-${entry.id}`}
                    type="button"
                    onClick={() => onOpenAsbab(kitab.id)}
                    className="rounded-xl border border-[#D8EDE1] bg-white p-4 text-left text-sm hover:border-[#4E8F6C]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#183627]">
                        Surah {entry.surah} (Ayat {entry.noAyat})
                      </span>
                      <span className="rounded bg-[#D8EDE1] px-2 py-0.5 text-xs font-bold text-[#183627]">
                        {kitab.nama}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[#355A47]">{entry.ringkasanAsbab}</p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* KATEGORI LABEL MODUL 7: Modul Tauhid & Akidah (14 Kitab) */}
          {(tauhidMatches.length > 0 || tauhidBookMatches.length > 0) && (
            <section className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEEE4] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#3B4C7A] px-2.5 py-1 text-sm font-bold text-white">
                    <Compass className="h-3.5 w-3.5" />
                    Modul Tauhid &amp; Akidah (14 Kitab)
                  </span>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {tauhidMatches.length + tauhidBookMatches.length} padanan
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('tauhid')}
                  className="text-sm font-bold text-[#4E8F6C] hover:underline"
                >
                  Lihat Semua dalam Modul Tauhid ({tauhidMatches.length + tauhidBookMatches.length}) →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {tauhidBookMatches.slice(0, 4).map((item) => (
                  <article
                    key={`all-tb-${item.id}`}
                    className="space-y-1.5 rounded-xl border border-[#D8EDE1] bg-white p-4 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[#EEF2FA] px-2 py-0.5 text-[12.5px] font-bold text-[#3B4C7A]">
                        {item.bookTitle}
                      </span>
                      <button
                        type="button"
                        onClick={onOpenTauhid}
                        className="font-bold text-[#4E8F6C] hover:underline"
                      >
                        Buka ↗
                      </button>
                    </div>
                    <h5 className="font-bold text-[#183627]">{item.babTitle}</h5>
                    {item.petikanArab && (
                      <p className="font-arabic line-clamp-2 text-right text-base font-bold text-[#143022]" dir="rtl">
                        {item.petikanArab}
                      </p>
                    )}
                    <p className="line-clamp-2 text-[#355A47]">{item.terjemahan || item.huraian}</p>
                  </article>
                ))}
                {tauhidBookMatches.length < 4 &&
                  tauhidMatches.slice(0, 4 - tauhidBookMatches.length).map((t) => (
                    <article
                      key={`all-td-${t.id}`}
                      className="space-y-1 rounded-xl border border-[#D8EDE1] bg-white p-4 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#4E8F6C]">{t.category}</span>
                        <span className="font-arabic font-bold text-[#2F684B]">{t.arabicTitle}</span>
                      </div>
                      <h5 className="font-bold text-[#183627]">{t.title}</h5>
                      <p className="line-clamp-2 text-[#355A47]">{t.definition}</p>
                    </article>
                  ))}
              </div>
            </section>
          )}

          {/* KATEGORI LABEL MODUL 8: Modul Perawi & Rijal (9 Kitab Rijal) */}
          {(perawiMatches.length > 0 || rijalBookMatches.length > 0) && (
            <section className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEEE4] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#5B4573] px-2.5 py-1 text-sm font-bold text-white">
                    <Users className="h-3.5 w-3.5" />
                    Modul Perawi &amp; Rijal (9 Kitab Rijal)
                  </span>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {perawiMatches.length + rijalBookMatches.length} padanan
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('perawi')}
                  className="text-sm font-bold text-[#4E8F6C] hover:underline"
                >
                  Lihat Semua dalam Modul Perawi ({perawiMatches.length + rijalBookMatches.length}) →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {perawiMatches.slice(0, 3).map((r) => (
                  <button
                    key={`all-pr-${r.id}`}
                    type="button"
                    onClick={() => onOpenRijal(r.id)}
                    className="rounded-xl border border-[#D8EDE1] bg-white p-3.5 text-left text-sm hover:border-[#4E8F6C]"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-[#183627]">{r.nama}</span>
                      <span className="font-arabic font-bold text-[#2E684B]">{r.namaArab}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[#355A47]">{r.biografiRingkas}</p>
                    <p className="mt-1 text-[12.5px] font-semibold text-[#4E8F6C]">{r.jarhWaTadil}</p>
                  </button>
                ))}
                {rijalBookMatches.slice(0, 3).map((item) => (
                  <article
                    key={`all-rb-${item.id}`}
                    className="rounded-xl border border-[#D8EDE1] bg-white p-3.5 text-sm"
                  >
                    <span className="inline-block rounded bg-[#F3EEF8] px-2 py-0.5 text-xs font-bold text-[#5B4573]">
                      {item.bookTitle}
                    </span>
                    <h5 className="mt-1 font-bold text-[#183627]">{item.namaPerawi}</h5>
                    <p className="mt-1 line-clamp-2 text-[#355A47]">{item.terjemahan}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* KATEGORI LABEL MODUL 9: Modul Darjat & Mustalah Hadis (9 Kitab) */}
          {(darjatMatches.length > 0 || mustalahBookMatches.length > 0) && (
            <section className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEEE4] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#2A6F63] px-2.5 py-1 text-sm font-bold text-white">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Modul Darjat &amp; Mustalah Hadis (9 Kitab Mustalah &amp; Takhrij)
                  </span>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {darjatMatches.length + mustalahBookMatches.length} padanan
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('darjat')}
                  className="text-sm font-bold text-[#4E8F6C] hover:underline"
                >
                  Lihat Semua dalam Modul Darjat ({darjatMatches.length + mustalahBookMatches.length}) →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {mustalahBookMatches.slice(0, 2).map((item) => (
                  <article
                    key={`all-mb-${item.id}`}
                    className="space-y-1 rounded-xl border border-[#D8EDE1] bg-white p-4 text-sm"
                  >
                    <span className="inline-block rounded bg-[#E8F4ED] px-2 py-0.5 text-[12.5px] font-bold text-[#183627]">
                      {item.bookTitle}
                    </span>
                    <h5 className="font-bold text-[#183627]">{item.babTitle}</h5>
                    <p className="line-clamp-2 text-[#355A47]">{item.terjemahan || item.huraian}</p>
                  </article>
                ))}
                {darjatMatches.slice(0, 2).map((t) => (
                  <article
                    key={`all-dr-${t.key}`}
                    className="space-y-1 rounded-xl border border-[#D8EDE1] bg-white p-4 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded px-2 py-0.5 text-xs font-bold ${t.badgeClasses}`}>
                        {t.label}
                      </span>
                      <span className="font-arabic font-bold text-[#2E684B]">{t.namaArab}</span>
                    </div>
                    <h5 className="font-bold text-[#183627]">{t.fullName}</h5>
                    <p className="line-clamp-2 text-[#355A47]">{t.huraianHadis}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* KATEGORI LABEL MODUL 10: Modul Hadis Da'if & Maudu' (5 Kitab) */}
          {hadisDaifMatches.length > 0 && (
            <section className="space-y-3 rounded-2xl border border-[#E6C5BF] bg-[#FFFDFC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2DDD9] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#8C3D35] px-2.5 py-1 text-sm font-bold text-white">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Modul Hadis Da&rsquo;if &amp; Maudu&rsquo; (5 Kitab Saringan)
                  </span>
                  <span className="text-sm font-semibold text-[#8C3D35] tabular-nums">
                    {hadisDaifMatches.length} rekod
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResultTab('hadis-daif')}
                  className="text-sm font-bold text-[#8C3D35] hover:underline"
                >
                  Lihat Semua dalam Modul Hadis Daif ({hadisDaifMatches.length}) →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {hadisDaifMatches.slice(0, 4).map((item) => (
                  <article
                    key={`all-df-${item.id}`}
                    className="space-y-1.5 rounded-xl border border-[#EED5D0] bg-white p-4 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[#FDF2F0] px-2 py-0.5 text-[12.5px] font-bold text-[#7A2D28]">
                        {item.gradeLabel} · {item.bookTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenHadisDaif?.(item.bookId)}
                        className="font-bold text-[#8C3D35] hover:underline"
                      >
                        Buka ↗
                      </button>
                    </div>
                    <h5 className="font-bold text-[#183627]">{item.babTitle}</h5>
                    <p className="line-clamp-2 text-[#355A47]">{item.terjemahan || item.sebabPenilaian}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Jika tiada sebarang padanan merentas kesemua kitab */}
          {!isSearchingHadith &&
            rankedResults.length === 0 &&
            quranMatches.length === 0 &&
            mazhabMatches.length === 0 &&
            mazhabBookFasalMatches.length === 0 &&
            tafsirMatches.length === 0 &&
            sirahMatches.length === 0 &&
            sirahIdbMatches.length === 0 &&
            asbabMatches.length === 0 &&
            tauhidMatches.length === 0 &&
            tauhidBookMatches.length === 0 &&
            perawiMatches.length === 0 &&
            rijalBookMatches.length === 0 &&
            darjatMatches.length === 0 &&
            mustalahBookMatches.length === 0 &&
            hadisDaifMatches.length === 0 && (
              <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-10 text-center">
                <p className="text-sm font-semibold text-[#183627]">
                  Tiada rekod sepadan ditemui dalam {totalAllBooksCount} kitab bagi &ldquo;{query}&rdquo;
                </p>
                <p className="mt-1 text-sm text-[#527462]">
                  Cuba kata kunci lain dalam Bahasa Melayu atau Bahasa Arab, atau tukar pilihan kitab kepada &ldquo;Semua {totalAllBooksCount} Kitab&rdquo;.
                </p>
              </div>
            )}
        </div>
      )}
    </section>
  );
}

class SearchModuleErrorBoundary extends Component<
  { children: ReactNode; resetKey?: string },
  { hasError: boolean; errorMsg: string }
> {
  state = { hasError: false, errorMsg: '' };

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      errorMsg: error?.message || 'Ralat tidak dijangka pada modul carian.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('SearchModule caught runtime error:', error, info);
  }

  componentDidUpdate(prevProps: { resetKey?: string }) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, errorMsg: '' });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="rounded-2xl border border-[#E6C5BF] bg-[#FFFDFC] p-6 text-center shadow-xs">
          <h3 className="text-base font-bold text-[#7A2D28]">
            Modul Carian Hadis mengalami gangguan sementara
          </h3>
          <p className="mt-1.5 text-sm text-[#527462]">
            Sila tetapkan semula carian untuk menyambung semula carian kitab tanpa menjejaskan data anda.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, errorMsg: '' })}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#4E8F6C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3D7758]"
          >
            Tetapkan Semula Carian
          </button>
        </section>
      );
    }
    return this.props.children;
  }
}

export function SearchModule(props: SearchModuleProps) {
  return (
    <SearchModuleErrorBoundary
      resetKey={`${props.externalQuery ?? ''}|${props.initialPriorityMode ?? ''}|${props.initialFilter ?? ''}`}
    >
      <SearchModuleContent {...props} />
    </SearchModuleErrorBoundary>
  );
}
