import { type FormEvent, startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Atom,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Database,
  FileText,
  FolderTree,
  GitBranch,
  Info,
  Languages,
  Library,
  ListTree,
  Menu,
  Search,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import { KITAB_DATA } from './data/kitabData';
import { HADITH_DATA } from './data/hadithData';
import { RIJAL_DATA } from './data/rijalData';
import {
  MASTER_RIJAL_TOTAL,
  type RijalBookId,
} from './data/rijalFullCatalogGenerator';
import { ASBAB_NUZUL_DATA } from './data/asbabNuzulData';
import { FIQAH_MAZHAB_DATA } from './data/fiqahMazhabData';
import { KITAB_SECTIONS_BY_ID } from './data/kitabSectionsData';
import type { HadithGradeKey } from './data/hadithGradingRefData';
import type { CatalogTargetAction } from './data/masterCatalogData';
import { normalizeSearch } from './utils/arabic';
import {
  fetchKitabJsonDataset,
  fetchManifest,
  getFallbackManifest,
  loadAllStoredHadiths,
  loadKitabHadithsOnDemand,
  saveHadithsToDb,
} from './utils/hadithDb';
import type {
  BookmarkEntry,
  Hadith,
  HadithManifest,
  Kitab,
  MainTabId,
  ModuleId,
  PinpointTarget,
  ReaderSettings,
  Rijal,
} from './types/hadith';
import { Sidebar } from './components/Sidebar';
import { OfflineIndicator } from './components/PWAInstallControls';
import { LandscapeBanner } from './components/LandscapeBanner';
import { BookShelf3D } from './components/BookShelf3D';
import { ReaderToolbar } from './components/ReaderToolbar';
import { HadithCard } from './components/HadithCard';
import { PinpointPanel } from './components/PinpointPanel';
import { SearchModule, type SearchPriorityMode } from './components/modules/SearchModule';
import { IndexModule } from './components/modules/IndexModule';
import { RijalModule } from './components/modules/RijalModule';
import { BookmarksModule } from './components/modules/BookmarksModule';
import { CompareModule } from './components/modules/CompareModule';
import { ChaptersModule } from './components/modules/ChaptersModule';
import { FeaturedModule } from './components/modules/FeaturedModule';
import { KitabInfoModule } from './components/modules/KitabInfoModule';
import { SanadTreeModule } from './components/modules/SanadTreeModule';
import { AsbabNuzulModule } from './components/modules/AsbabNuzulModule';
import { FiqahMazhabModule, type MazhabSubTab } from './components/modules/FiqahMazhabModule';
import { TauhidModule } from './components/modules/TauhidModule';
import { QuranModule } from './components/modules/QuranModule';
import { MasterCatalogModule } from './components/modules/MasterCatalogModule';
import { TermsOfUseModule } from './components/modules/TermsOfUseModule';
import { MustalahModule } from './components/modules/MustalahModule';
import { HadisDaifMauduModule } from './components/modules/HadisDaifMauduModule';
import { KitabHadisTurathReader } from './components/modules/KitabHadisTurathReader';
import { TafsirModule } from './components/modules/TafsirModule';
import { SirahModule } from './components/modules/SirahModule';
import { MenuUtamaModule } from './components/modules/MenuUtamaModule';
import {
  MAZHAB_TO_KITAB_HADIS_REDIRECT,
  SENARAI_37_KITAB_MAZHAB,
} from './data/mazhabBookCatalog';
import { TAFSIR_BOOKS_DATA } from './data/tafsirData';
import type { SirahBookId } from './data/sirahData';
import {
  DatabaseManagerModule,
  downloadAll109OfflineKitabPacks,
  getAll109OfflineBookTargets,
  getTotalCachedOfflineBooksCount,
  TOTAL_ALL_MODULES_BOOKS,
  type GlobalModuleCategoryId,
} from './components/modules/DatabaseManagerModule';
import { BottomInteractiveToolbar } from './components/BottomInteractiveToolbar';
import {
  HadithIntegrityAuditPanel,
  MultiBookIntegritySummaryCard,
} from './components/HadithIntegrityAuditPanel';
import { TranslationQueuePanel } from './components/TranslationQueuePanel';
import { sanitizeKitabHadithsWithDoubleCheck } from './utils/hadithIntegrityAudit';
import {
  applyTranslationOverridesToHadiths,
  scanAndSyncTranslationQueue,
  useTranslationQueueState,
} from './utils/translationQueueEngine';
import {
  getMergedRijalById,
  getMergedRijalDirectory,
  syncRijalAuditFromHadiths,
  useRijalAuditStore,
} from './utils/rijalAuditEngine';
import { useReactiveCrossLinkStore } from './utils/reactiveCrossLinkEngine';

const BOOKMARKS_KEY = 'kitab17_bookmarks_v1';
const SETTINGS_KEY = 'kitab17_settings_v1';

const DEFAULT_SETTINGS: ReaderSettings = {
  hideSanad: false,
  hideHarakat: false,
  hideTranslation: false,
  arabicFontSize: 24,
  viewMode: 'buku',
};

type KitabSubView =
  | 'rak'
  | 'indeks'
  | 'pilihan'
  | 'bab'
  | 'banding'
  | 'sanad'
  | 'penanda'
  | 'info';

type SainsRujukanSubTab = 'katalog' | 'terma' | 'pangkalan-data';

export type SearchModuleFilter =
  | 'semua'
  | 'kitab'
  | 'sirah'
  | 'quran'
  | 'tafsir'
  | 'perawi'
  | 'asbab'
  | 'tauhid'
  | 'mazhab'
  | 'darjat'
  | 'hadis-daif';

function loadInitialBookmarks(): BookmarkEntry[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialSettings(): ReaderSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId | 'menu-utama'>('menu-utama');
  const [navHistory, setNavHistory] = useState<(ModuleId | 'menu-utama')[]>([]);

  const handleNavigateModule = (
    mod: ModuleId | 'menu-utama',
    opts?: { preserveSearch?: boolean }
  ) => {
    if (activeModule !== mod) {
      setNavHistory((prev) => [...prev, activeModule]);
    }
    if (mod === 'carian' && !opts?.preserveSearch) {
      setSubmittedSearchQuery('');
      setHeaderSearchInput('');
      setSearchPriorityMode('keutamaan');
      setSearchResetNonce((n) => n + 1);
    }
    startTransition(() => {
      setActiveModule(mod);
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackNavigation = () => {
    if (navHistory.length > 0) {
      const last = navHistory[navHistory.length - 1];
      setNavHistory((prev) => prev.slice(0, -1));
      startTransition(() => {
        setActiveModule(last);
      });
    } else {
      startTransition(() => {
        setActiveModule('menu-utama');
      });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const [kitabSubView, setKitabSubView] = useState<KitabSubView>('rak');
  const [showMesinJana, setShowMesinJana] = useState<boolean>(false);
  const [sainsRujukanTab, setSainsRujukanTab] = useState<SainsRujukanSubTab>('terma');
  const [mazhabInitialSubTab, setMazhabInitialSubTab] = useState<MazhabSubTab | undefined>(
    undefined
  );

  const [selectedKitabId, setSelectedKitabId] = useState<string | null>(null);
  const [selectedKitabBab, setSelectedKitabBab] = useState<string>('semua');
  const [kitabSearchQuery, setKitabSearchQuery] = useState('');
  const [kitabPage, setKitabPage] = useState(1);
  const [selectedRijalId, setSelectedRijalId] = useState<string | null>(null);
  const [selectedRijalBookId, setSelectedRijalBookId] = useState<
    RijalBookId | 'direktori-perawi' | null
  >(null);
  const [selectedSanadHadithId, setSelectedSanadHadithId] = useState<string>(HADITH_DATA[0].id);
  const [selectedAsbabKitabId, setSelectedAsbabKitabId] = useState<string | null>(null);
  const [selectedTauhidBookId, setSelectedTauhidBookId] = useState<string>('semua-kitab');
  const [selectedMazhabId, setSelectedMazhabId] = useState<string | null>(null);
  const [selectedMazhabBookId, setSelectedMazhabBookId] = useState<string | null>(null);
  const [selectedMustalahBookId, setSelectedMustalahBookId] = useState<string>('semua-kitab');
  const [selectedHadisDaifBookId, setSelectedHadisDaifBookId] = useState<string>('semua-kitab');
  const [selectedTafsirBookId, setSelectedTafsirBookId] = useState<string | null>(null);
  const [selectedSirahBookId, setSelectedSirahBookId] = useState<SirahBookId | 'semua-kitab'>('semua-kitab');
  const [selectedQuranTarget, setSelectedQuranTarget] = useState<{
    surahNum: number;
    ayahNum?: number;
  } | null>(null);
  const [selectedQuranBookId, setSelectedQuranBookId] = useState<string | null>(null);
  const [pinpointTarget, setPinpointTarget] = useState<PinpointTarget | null>(null);

  const [headerSearchInput, setHeaderSearchInput] = useState('');
  const [submittedSearchQuery, setSubmittedSearchQuery] = useState('');
  const [searchResetNonce, setSearchResetNonce] = useState(0);
  const [searchPriorityMode, setSearchPriorityMode] =
    useState<SearchPriorityMode>('keutamaan');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const swipeDownCountRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const lastSwipeTimestampRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 80) {
        swipeDownCountRef.current = 0;
        setShowBackToTop(false);
      } else {
        const delta = currentY - lastScrollYRef.current;
        const now = Date.now();
        if (delta > 35 && now - lastSwipeTimestampRef.current > 180) {
          swipeDownCountRef.current += 1;
          lastSwipeTimestampRef.current = now;
        }
        // Paparkan butang "Ke Atas" apabila pengguna scroll melebihi 5 kali swipe ke bawah (atau jarak bersamaan > 650px)
        if (swipeDownCountRef.current > 5 || currentY > 650) {
          setShowBackToTop(true);
        }
      }
      lastScrollYRef.current = currentY;
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 25) {
        const now = Date.now();
        if (now - lastSwipeTimestampRef.current > 180) {
          swipeDownCountRef.current += 1;
          lastSwipeTimestampRef.current = now;
          if (swipeDownCountRef.current > 5 && window.scrollY > 120) {
            setShowBackToTop(true);
          }
        }
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndY = e.changedTouches[0]?.clientY ?? 0;
      if (touchStartY - touchEndY > 35) {
        swipeDownCountRef.current += 1;
        if (swipeDownCountRef.current > 5 && window.scrollY > 100) {
          setShowBackToTop(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  const [manifest, setManifest] = useState<HadithManifest>(() => getFallbackManifest());
  const [storedHadiths, setStoredHadiths] = useState<Hadith[]>([]);
  const [sessionExtraHadiths, setSessionExtraHadiths] = useState<Hadith[]>([]);
  const [storageEngine, setStorageEngine] = useState<'IndexedDB' | 'LocalStorage'>('IndexedDB');
  const [quickLoadBusy, setQuickLoadBusy] = useState(false);
  const [quickLoadMsg, setQuickLoadMsg] = useState<string | null>(null);

  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>(loadInitialBookmarks);
  const [settings, setSettings] = useState<ReaderSettings>(loadInitialSettings);

  const refreshOfflineDatabase = useCallback(async () => {
    const [loadedManifest, storedResult] = await Promise.all([
      fetchManifest(),
      loadAllStoredHadiths(),
    ]);
    setManifest(loadedManifest);
    setStoredHadiths(storedResult.hadiths);
    setStorageEngine(storedResult.storageEngine);
    return storedResult.hadiths;
  }, []);

  const [showMandatoryOfflineDialog, setShowMandatoryOfflineDialog] = useState(false);
  const [offlineCachedCount, setOfflineCachedCount] = useState<number>(0);
  const [offlineDownloading, setOfflineDownloading] = useState(false);
  const [offlineDownloadProgress, setOfflineDownloadProgress] = useState<{
    done: number;
    total: number;
    currentBook: string;
  } | null>(null);

  // Semasa aplikasi bermula, muatkan manifest ringan (~6KB) dan semak sama ada Fail Di-Cache Luar Talian < 60
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const loadedManifest = await fetchManifest();
        if (cancelled) return;
        setManifest(loadedManifest);
        const cachedCount = await getTotalCachedOfflineBooksCount(loadedManifest, []);
        if (cancelled) return;
        setOfflineCachedCount(cachedCount);
        if (cachedCount < 60) {
          setShowMandatoryOfflineDialog(true);
        }
      } catch {
        // Fallback jika manifest gagal
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleConfirmMandatoryOfflineDownload = useCallback(async () => {
    if (offlineDownloading) return;
    setOfflineDownloading(true);
    try {
      const finalCached = await downloadAll109OfflineKitabPacks(manifest, (info) => {
        setOfflineCachedCount(info.cachedCount);
        setOfflineDownloadProgress({
          done: info.done,
          total: info.total,
          currentBook: info.currentBook,
        });
      });
      setOfflineCachedCount(finalCached);
      setShowMandatoryOfflineDialog(false);
    } finally {
      setOfflineDownloading(false);
      setOfflineDownloadProgress(null);
    }
  }, [manifest, offlineDownloading]);

  // Muatkan kitab hadis penuh secara atas permintaan (On-Demand) apabila pengguna memilih kitab pada rak atau melompat ke hadis
  const loadedSessionBookOrderRef = useRef<string[]>([]);
  const ensureKitabLoadedInSession = useCallback(async (kitabId: string) => {
    if (!kitabId) return;
    try {
      const records = await loadKitabHadithsOnDemand(kitabId);
      if (records.length === 0) return;
      setSessionExtraHadiths((prev) => {
        const order = loadedSessionBookOrderRef.current.filter((id) => id !== kitabId);
        order.push(kitabId);
        // Kekalkan maksimum 1 kitab penuh dalam state serentak supaya RAM telefon pintar kekal rendah & stabil
        const keepBookIds = new Set(order.slice(-1));
        loadedSessionBookOrderRef.current = Array.from(keepBookIds);
        const filtered = prev.filter(
          (item) => item.kitabId !== kitabId && keepBookIds.has(item.kitabId)
        );
        return [...filtered, ...records];
      });
    } catch {
      // Abaikan ralat rangkaian individu; pengguna boleh cuba semula dalam pembaca
    }
  }, []);

  useEffect(() => {
    if (!selectedKitabId) return;
    void ensureKitabLoadedInSession(selectedKitabId);
  }, [selectedKitabId, ensureKitabLoadedInSession]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  const translationQueueState = useTranslationQueueState();
  const auditStore = useRijalAuditStore();
  const reactiveCrossLinkStore = useReactiveCrossLinkStore();

  // Gabungkan hadis teras terbina dengan himpunan penuh JSON/IndexedDB tanpa duplikasi ID
  // Pastikan hadis baharu daripada fail JSON (sessionExtraHadiths) tidak ditimpa oleh cache IndexedDB lama yang belum berterjemah
  const rawAllHadiths = useMemo(() => {
    const map = new Map<string, Hadith>();
    for (const h of HADITH_DATA) {
      map.set(h.id, h);
    }
    for (const h of storedHadiths) {
      const prev = map.get(h.id);
      if (prev && !h.terjemahan?.trim() && prev.terjemahan?.trim()) {
        map.set(h.id, {
          ...h,
          terjemahan: prev.terjemahan,
          sanadTerjemahan: h.sanadTerjemahan?.trim() ? h.sanadTerjemahan : prev.sanadTerjemahan,
        });
      } else {
        map.set(h.id, h);
      }
    }
    for (const h of sessionExtraHadiths) {
      const prev = map.get(h.id);
      if (prev && !h.terjemahan?.trim() && prev.terjemahan?.trim()) {
        map.set(h.id, {
          ...h,
          terjemahan: prev.terjemahan,
          sanadTerjemahan: h.sanadTerjemahan?.trim() ? h.sanadTerjemahan : prev.sanadTerjemahan,
        });
      } else {
        map.set(h.id, h);
      }
    }
    return Array.from(map.values());
  }, [sessionExtraHadiths, storedHadiths]);

  // Gabungkan terjemahan/normalisasi reaktif (Protokol Utama & kaedah Mustakim) secara langsung
  const allHadiths = useMemo(
    () => applyTranslationOverridesToHadiths(rawAllHadiths),
    [rawAllHadiths, translationQueueState.overridesById]
  );

  const hadithByIdMap = useMemo(() => {
    const map = new Map<string, Hadith>();
    for (const h of allHadiths) {
      map.set(h.id, h);
    }
    return map;
  }, [allHadiths]);

  const kitabMap = useMemo(() => {
    const map: Record<string, Kitab> = {};
    for (const k of KITAB_DATA) map[k.id] = k;
    return map;
  }, []);

  const kitabNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const k of KITAB_DATA) map[k.id] = k.nama;
    return map;
  }, []);

  // Imbas barisan terjemahan hanya apabila pengguna membuka panel Mesin Jana atau pengurus pangkalan data
  useEffect(() => {
    const shouldScanQueue =
      showMesinJana || (activeModule === 'sains-rujukan' && sainsRujukanTab === 'pangkalan-data');
    if (!shouldScanQueue || rawAllHadiths.length === 0) return;
    const timer = window.setTimeout(() => {
      void scanAndSyncTranslationQueue(rawAllHadiths, kitabNameMap, false);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [showMesinJana, activeModule, sainsRujukanTab, rawAllHadiths, kitabNameMap]);

  // Segerakkan rekod Rijal/Perawi secara reaktif hanya apabila terdapat rekod buatan pengguna atau syarah baharu
  useEffect(() => {
    const hasCustomSyarah = Object.keys(reactiveCrossLinkStore.syarahByTargetKey).length > 0;
    const hasUserHadiths = allHadiths.some(
      (h) => h.sourceBatch === 'user-created' || h.sourceBatch === 'user-import'
    );
    if (!hasCustomSyarah && !hasUserHadiths) {
      return;
    }
    const timer = window.setTimeout(() => {
      syncRijalAuditFromHadiths(allHadiths, reactiveCrossLinkStore.syarahByTargetKey);
    }, 500);
    return () => window.clearTimeout(timer);
  }, [allHadiths, reactiveCrossLinkStore.syarahByTargetKey]);

  const rijalMap = useMemo(() => {
    const map: Record<string, Rijal> = {};
    for (const r of RIJAL_DATA) {
      const ov = auditStore.overridesById[r.id];
      map[r.id] = ov ? ({ ...r, ...ov } as Rijal) : r;
    }
    for (const dyn of Object.values(auditStore.dynamicNarratorsById)) {
      const ov = auditStore.overridesById[dyn.id];
      map[dyn.id] = ov ? ({ ...dyn, ...ov } as Rijal) : dyn;
    }
    for (const id of Object.keys(auditStore.overridesById)) {
      if (!map[id]) {
        const merged = getMergedRijalById(id, auditStore);
        if (merged) map[id] = merged;
      }
    }
    return map;
  }, [auditStore]);

  const bookmarksMap = useMemo(() => {
    const map: Record<string, BookmarkEntry> = {};
    for (const b of bookmarks) map[b.hadithId] = b;
    return map;
  }, [bookmarks]);

  const hadithsByKitab = useMemo(() => {
    const grouped: Record<string, Hadith[]> = {};
    for (const h of allHadiths) {
      if (!grouped[h.kitabId]) grouped[h.kitabId] = [];
      grouped[h.kitabId].push(h);
    }
    return grouped;
  }, [allHadiths]);

  const hadithCountsByKitab = useMemo(() => {
    const counts: Record<string, number> = {};
    const userExtraByKitab: Record<string, number> = {};
    for (const [kitabId, list] of Object.entries(hadithsByKitab)) {
      counts[kitabId] = list.length;
      let userExtra = 0;
      for (const h of list) {
        if (h.sourceBatch === 'user-created' || h.sourceBatch === 'user-import') {
          userExtra += 1;
        }
      }
      userExtraByKitab[kitabId] = userExtra;
    }
    for (const entry of manifest.books) {
      const manifestCount = entry.loadedHadithCount || entry.totalEntriesEstimate || 0;
      const effectiveManifestCount = manifestCount + (userExtraByKitab[entry.bookId] ?? 0);
      if (effectiveManifestCount > (counts[entry.bookId] ?? 0)) {
        counts[entry.bookId] = effectiveManifestCount;
      }
    }
    return counts;
  }, [hadithsByKitab, manifest.books]);

  const totalCatalogHadithsCount = useMemo(() => {
    const sum = Object.values(hadithCountsByKitab).reduce((acc, n) => acc + n, 0);
    return sum > 0 ? sum : allHadiths.length;
  }, [hadithCountsByKitab, allHadiths.length]);

  const totalCatalogBooksCount = useMemo(() => {
    const bookIds = new Set(getAll109OfflineBookTargets(manifest).map((t) => t.bookId));
    for (const k of KITAB_DATA) {
      if (k.id) bookIds.add(k.id);
    }
    for (const h of allHadiths) {
      if (h.kitabId) bookIds.add(h.kitabId);
    }
    return bookIds.size;
  }, [manifest, allHadiths]);

  const totalCatalogRijalCount = useMemo(() => {
    if (Object.keys(auditStore.dynamicNarratorsById).length === 0) {
      return MASTER_RIJAL_TOTAL;
    }
    return getMergedRijalDirectory(auditStore).length;
  }, [auditStore]);

  const activeKitab = selectedKitabId ? kitabMap[selectedKitabId] ?? null : null;
  const activeTafsirBook = useMemo(
    () =>
      selectedTafsirBookId
        ? TAFSIR_BOOKS_DATA.find((b) => b.id === selectedTafsirBookId) ?? null
        : null,
    [selectedTafsirBookId]
  );

  const sanitizedKitabCacheRef = useRef<
    Map<string, { signature: string; cleanHadiths: Hadith[] }>
  >(new Map());

  const activeKitabHadiths = useMemo(() => {
    if (!selectedKitabId) return [];
    const rawList = hadithsByKitab[selectedKitabId] ?? [];
    if (rawList.length === 0) return [];
    const customCount = rawList.reduce(
      (acc, h) =>
        acc + (h.sourceBatch === 'user-created' || h.sourceBatch === 'user-import' ? 1 : 0),
      0
    );
    // Rekod json-pack sudah disanitasi semasa dimuatkan; jalankan Double-Check berat hanya jika ada import pengguna
    if (customCount === 0) {
      return rawList;
    }
    const firstId = rawList[0]?.id ?? '';
    const lastId = rawList[rawList.length - 1]?.id ?? '';
    const signature = `${rawList.length}:${firstId}:${lastId}:${customCount}`;
    const cached = sanitizedKitabCacheRef.current.get(selectedKitabId);
    if (cached && cached.signature === signature) {
      return cached.cleanHadiths;
    }
    const kitabName = kitabMap[selectedKitabId]?.nama ?? selectedKitabId;
    const cleanHadiths = sanitizeKitabHadithsWithDoubleCheck(
      rawList,
      selectedKitabId,
      kitabName
    ).cleanHadiths;
    sanitizedKitabCacheRef.current.set(selectedKitabId, { signature, cleanHadiths });
    return cleanHadiths;
  }, [hadithsByKitab, selectedKitabId, kitabMap]);

  const activeKitabBabCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const h of activeKitabHadiths) {
      map.set(h.bab, (map.get(h.bab) ?? 0) + 1);
    }
    return map;
  }, [activeKitabHadiths]);

  const activeKitabBabs = useMemo(
    () => Array.from(activeKitabBabCounts.keys()),
    [activeKitabBabCounts]
  );

  const visibleKitabHadiths = useMemo(() => {
    const q = normalizeSearch(kitabSearchQuery);
    return activeKitabHadiths.filter((h) => {
      if (selectedKitabBab !== 'semua' && h.bab !== selectedKitabBab) return false;
      if (!q) return true;
      return normalizeSearch(
        `${h.noHadith} ${h.bab} ${h.matanArab} ${h.terjemahan} ${h.sanadTerjemahan}`
      ).includes(q);
    });
  }, [activeKitabHadiths, selectedKitabBab, kitabSearchQuery]);

  const PAGE_SIZE = 20;
  const totalKitabPages = Math.max(1, Math.ceil(visibleKitabHadiths.length / PAGE_SIZE));
  const safeKitabPage = Math.min(kitabPage, totalKitabPages);
  const pagedKitabHadiths = useMemo(() => {
    const start = (safeKitabPage - 1) * PAGE_SIZE;
    return visibleKitabHadiths.slice(start, start + PAGE_SIZE);
  }, [visibleKitabHadiths, safeKitabPage]);

  // Handlers
  const handleToggleBookmark = (hadithId: string) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.hadithId === hadithId);
      if (exists) return prev.filter((b) => b.hadithId !== hadithId);
      return [{ hadithId, savedAt: new Date().toISOString(), note: '' }, ...prev];
    });
  };

  const handleSaveNote = (hadithId: string, note: string) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.hadithId === hadithId);
      if (exists) {
        return prev.map((b) => (b.hadithId === hadithId ? { ...b, note } : b));
      }
      return [{ hadithId, savedAt: new Date().toISOString(), note }, ...prev];
    });
  };

  const handleSelectKitab = (kitabId: string) => {
    if (kitabId === 'al-manar-al-munif-ibn-qayyim') {
      setSelectedHadisDaifBookId(kitabId);
      handleNavigateModule('hadis-daif');
      return;
    }
    const canonicalKitabId = MAZHAB_TO_KITAB_HADIS_REDIRECT[kitabId] ?? kitabId;
    setSelectedKitabId(canonicalKitabId);
    setSelectedKitabBab('semua');
    setKitabSearchQuery('');
    setKitabPage(1);
    setQuickLoadMsg(null);
    setKitabSubView('rak');
    handleNavigateModule('kitab');
  };

  const handleQuickLoadActiveKitab = async (kitab: Kitab) => {
    setQuickLoadBusy(true);
    setQuickLoadMsg(null);
    try {
      const entry = manifest.books.find((b) => b.bookId === kitab.id);
      const fileName = entry?.fileName ?? `data/hadith/${kitab.id}.json`;
      const records = await fetchKitabJsonDataset(fileName, kitab.id);
      if (records.length > 0) {
        setSessionExtraHadiths((prev) => {
          const filtered = prev.filter((item) => item.kitabId !== kitab.id);
          return [...filtered, ...records];
        });
      }
      const count = await saveHadithsToDb(records);
      await refreshOfflineDatabase();
      setSessionExtraHadiths((prev) => prev.filter((item) => item.kitabId !== kitab.id));
      setQuickLoadMsg(
        `Berjaya memuatkan ${count.toLocaleString('ms-MY')} hadis set JSON ${kitab.nama} ke ${storageEngine}.`
      );
    } catch (err) {
      setQuickLoadMsg(
        err instanceof Error ? err.message : 'Gagal memuatkan set hadis JSON kitab ini.'
      );
    } finally {
      setQuickLoadBusy(false);
    }
  };

  const handleJumpToHadith = (kitabId: string, hadithId: string) => {
    setSelectedKitabId(kitabId);
    setSelectedKitabBab('semua');
    setKitabSearchQuery('');
    const targetList = allHadiths.filter((h) => h.kitabId === kitabId);
    const targetIdx = targetList.findIndex((h) => h.id === hadithId);
    setKitabPage(targetIdx >= 0 ? Math.floor(targetIdx / PAGE_SIZE) + 1 : 1);
    setKitabSubView('rak');
    handleNavigateModule('kitab');
    window.setTimeout(() => {
      const el = document.getElementById(`hadith-${hadithId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
  };

  const handleOpenRijal = (rijalId: string) => {
    setSelectedRijalId(rijalId);
    handleNavigateModule('perawi');
  };

  const handleOpenSanadTree = (hadithId: string) => {
    setSelectedSanadHadithId(hadithId);
    setSelectedKitabId(null);
    setKitabSubView('sanad');
    handleNavigateModule('kitab');
  };

  const handleOpenAsbab = (kitabId?: string) => {
    setSelectedAsbabKitabId(kitabId ?? null);
    handleNavigateModule('asbab');
  };

  const handleOpenMazhab = (mazhabId?: string, subTab?: MazhabSubTab) => {
    const legacyBookAliasMap: Record<string, string> = {
      'al-umm-syafii': 'syafii-kitab-al-umm',
      'al-risalah-syafii': 'syafii-al-risalah',
      'fiqh-akbar-hanafi': 'hanafi-fiqh-akbar-absath',
      'al-kharaj-abu-yusuf': 'hanafi-al-kharaj-abu-yusuf',
      'al-mughni-ibn-qudamah': 'hanbali-al-mughni-ibn-qudamah',
      'mudawwanah-maliki': 'maliki-al-mudawwanah-al-kubra',
      'muwatta-malik-fiqh': 'maliki-al-muwatta',
      'musnad-zaid-fiqh': 'zaidiyyah-musnad-imam-zaid',
    };
    const resolvedId = mazhabId ? (legacyBookAliasMap[mazhabId] ?? mazhabId) : undefined;
    if (resolvedId && MAZHAB_TO_KITAB_HADIS_REDIRECT[resolvedId]) {
      handleSelectKitab(MAZHAB_TO_KITAB_HADIS_REDIRECT[resolvedId]);
      return;
    }
    const isDirectBook = Boolean(
      resolvedId && SENARAI_37_KITAB_MAZHAB.some((b) => b.id === resolvedId)
    );
    if (isDirectBook && resolvedId) {
      setSelectedMazhabId(null);
      setSelectedMazhabBookId(resolvedId);
    } else {
      setSelectedMazhabBookId(null);
      setSelectedMazhabId(resolvedId ?? null);
    }
    setMazhabInitialSubTab(subTab ?? 'ensiklopedia');
    handleNavigateModule('mazhab');
  };

  const handleOpenQuranRef = (surahNum: number, ayahNum?: number) => {
    setSelectedQuranTarget({ surahNum, ayahNum });
    setSelectedQuranBookId(`surah-${surahNum}`);
    handleNavigateModule('quran');
  };

  const handleOpenTauhid = (bookId?: string) => {
    if (bookId !== undefined) {
      setSelectedTauhidBookId(bookId);
    }
    handleNavigateModule('tauhid');
  };

  const handleOpenTafsir = (bookId?: string) => {
    if (bookId !== undefined) setSelectedTafsirBookId(bookId);
    handleNavigateModule('tafsir');
  };

  const handleOpenHadisDaifBook = (bookId?: string) => {
    if (bookId) setSelectedHadisDaifBookId(bookId);
    handleNavigateModule('hadis-daif');
  };

  const handleOpenSirah = (bookId?: string) => {
    if (bookId) {
      setSelectedSirahBookId(bookId as SirahBookId);
    } else {
      setSelectedSirahBookId('semua-kitab');
    }
    handleNavigateModule('sirah');
  };

  const handleResetHome = () => {
    setSelectedKitabId(null);
    setSelectedKitabBab('semua');
    setKitabSubView('rak');
    handleNavigateModule('menu-utama');
  };

  const handleSelectMainTab = (tab: MainTabId) => {
    if (tab === 'kitab') {
      setSelectedKitabId(null);
      setKitabSubView('rak');
    } else if (tab === 'perawi') {
      setSelectedRijalId(null);
      setSelectedRijalBookId(null);
    } else if (tab === 'quran') {
      setSelectedQuranTarget(null);
      setSelectedQuranBookId(null);
    } else if (tab === 'tafsir') {
      setSelectedTafsirBookId(null);
    } else if (tab === 'asbab') {
      setSelectedAsbabKitabId(null);
    } else if (tab === 'tauhid') {
      setSelectedTauhidBookId('semua-kitab');
    } else if (tab === 'mazhab') {
      setSelectedMazhabId(null);
      setSelectedMazhabBookId(null);
    } else if (tab === 'darjat') {
      setSelectedMustalahBookId('semua-kitab');
    } else if (tab === 'hadis-daif') {
      setSelectedHadisDaifBookId('semua-kitab');
    } else if (tab === 'sirah') {
      setSelectedSirahBookId('semua-kitab');
    }
    handleNavigateModule(tab);
  };

  const handleHeaderSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmittedSearchQuery(headerSearchInput);
    setSearchPriorityMode('keutamaan');
    handleNavigateModule('carian', { preserveSearch: true });
  };

  const handleFilterGradeInSearch = (gradeKey: HadithGradeKey) => {
    const modeMap: Record<HadithGradeKey, SearchPriorityMode> = {
      Maqbul: 'maqbul',
      Sahih: 'sahih',
      Hasan: 'hasan',
      Daif: 'daif',
      Maudu: 'maudu',
    };
    setSearchPriorityMode(modeMap[gradeKey]);
    setSubmittedSearchQuery('');
    setHeaderSearchInput('');
    handleNavigateModule('carian', { preserveSearch: true });
  };

  const handleCatalogAction = (action: CatalogTargetAction) => {
    if (action.kind === 'kitab') {
      if (action.targetId) {
        handleSelectKitab(action.targetId);
      } else {
        handleResetHome();
      }
      return;
    }
    if (action.kind === 'perawi') {
      setSelectedRijalId(null);
      setSelectedRijalBookId((action.targetId as RijalBookId) ?? null);
      handleNavigateModule('perawi');
      return;
    }
    if (action.kind === 'asbab') {
      handleOpenAsbab(action.targetId);
      return;
    }
    if (action.kind === 'mazhab') {
      handleOpenMazhab(action.targetId, 'ensiklopedia');
      return;
    }
    if (action.kind === 'syafii-scholars') {
      handleOpenMazhab(undefined, 'tokoh-syafii');
      return;
    }
    if (action.kind === 'tauhid') {
      handleOpenTauhid(action.targetId ?? 'semua-kitab');
      return;
    }
    if (action.kind === 'bahasa') {
      setSainsRujukanTab('terma');
      handleNavigateModule('sains-rujukan');
      return;
    }
    if (action.kind === 'mustalah') {
      handleNavigateModule('darjat');
      return;
    }
    if (action.kind === 'quran') {
      handleOpenQuranRef(1, 1);
      return;
    }
    if (action.kind === 'hadis-daif') {
      handleOpenHadisDaifBook(action.targetId);
      return;
    }
    if (action.kind === 'tafsir') {
      handleOpenTafsir(action.targetId);
      return;
    }
    if (action.kind === 'sirah') {
      handleOpenSirah(action.targetId);
    }
  };

  const handleOpenModuleBookFromDb = (moduleId: GlobalModuleCategoryId, bookId: string) => {
    if (moduleId === 'kitab') {
      handleSelectKitab(bookId);
      return;
    }
    if (moduleId === 'perawi') {
      setSelectedRijalId(null);
      setSelectedRijalBookId(bookId as RijalBookId);
      handleNavigateModule('perawi');
      return;
    }
    if (moduleId === 'quran') {
      handleOpenQuranRef(1, 1);
      return;
    }
    if (moduleId === 'tafsir') {
      handleOpenTafsir(bookId);
      return;
    }
    if (moduleId === 'asbab') {
      handleOpenAsbab(bookId);
      return;
    }
    if (moduleId === 'tauhid') {
      setSelectedTauhidBookId(bookId);
      handleOpenTauhid();
      return;
    }
    if (moduleId === 'mazhab') {
      if (MAZHAB_TO_KITAB_HADIS_REDIRECT[bookId]) {
        handleSelectKitab(MAZHAB_TO_KITAB_HADIS_REDIRECT[bookId]);
        return;
      }
      setSelectedMazhabId(null);
      setSelectedMazhabBookId(bookId);
      setMazhabInitialSubTab('ensiklopedia');
      handleNavigateModule('mazhab');
      return;
    }
    if (moduleId === 'darjat') {
      setSelectedMustalahBookId(bookId);
      handleNavigateModule('darjat');
      return;
    }
    if (moduleId === 'hadis-daif') {
      handleOpenHadisDaifBook(bookId);
      return;
    }
    if (moduleId === 'sirah') {
      handleOpenSirah(bookId);
    }
  };

  // Resolve banner display module accurately for current active tab & sub-tab
  const bannerModuleId: ModuleId = useMemo(() => {
    if (activeModule === 'kitab' && !activeKitab) {
      if (kitabSubView !== 'rak') return kitabSubView;
    }
    if (activeModule === 'sains-rujukan') {
      return 'sains-rujukan';
    }
    return activeModule;
  }, [activeModule, activeKitab, kitabSubView, sainsRujukanTab]);

  // Prev / Next Kitab navigation when reading a book
  const currentKitabIndex = activeKitab
    ? KITAB_DATA.findIndex((k) => k.id === activeKitab.id)
    : -1;
  const prevKitab = currentKitabIndex > 0 ? KITAB_DATA[currentKitabIndex - 1] : null;
  const nextKitab =
    currentKitabIndex >= 0 && currentKitabIndex < KITAB_DATA.length - 1
      ? KITAB_DATA[currentKitabIndex + 1]
      : null;

  return (
    <div
      className={`flex bg-gradient-to-br from-[#EEF7F2] via-[#E8F4ED] to-[#E2F1E8] text-[#183627] ${
        activeModule === 'menu-utama'
          ? 'h-[100dvh] overflow-hidden'
          : 'min-h-screen overflow-x-hidden'
      }`}
    >
      {/* Left Sidebar (Desktop Sticky + Mobile Drawer, dynamic top list & separated module tabs) */}
      <Sidebar
        activeModule={activeModule}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onSelectMainTab={(tab) => {
          handleSelectMainTab(tab);
        }}
      />

      {/* Main Content Area */}
      <div
        className={`flex min-w-0 flex-1 flex-col ${
          activeModule === 'menu-utama' ? 'h-full min-h-0 overflow-hidden' : ''
        }`}
      >
        {/* Panel Atas Bar Carian (Disorokkan pada Menu Utama & semasa pembaca kitab turath.io aktif) */}
        {activeModule !== 'menu-utama' &&
          !(
            (activeModule === 'kitab' && Boolean(activeKitab)) ||
            (activeModule === 'asbab' && Boolean(selectedAsbabKitabId)) ||
            (activeModule === 'hadis-daif' &&
              Boolean(selectedHadisDaifBookId) &&
              selectedHadisDaifBookId !== 'semua-kitab') ||
            (activeModule === 'mazhab' && Boolean(selectedMazhabBookId)) ||
            (activeModule === 'darjat' &&
              Boolean(selectedMustalahBookId) &&
              selectedMustalahBookId !== 'semua-kitab') ||
            (activeModule === 'tafsir' && Boolean(selectedTafsirBookId)) ||
            (activeModule === 'sirah' &&
              Boolean(selectedSirahBookId) &&
              selectedSirahBookId !== 'semua-kitab') ||
            (activeModule === 'tauhid' &&
              Boolean(selectedTauhidBookId) &&
              selectedTauhidBookId !== 'semua-kitab') ||
            (activeModule === 'quran' && Boolean(selectedQuranBookId)) ||
            (activeModule === 'perawi' &&
              Boolean(selectedRijalBookId) &&
              selectedRijalBookId !== 'direktori-perawi' &&
              !selectedRijalId)
          ) && (
          <header className="sticky top-0 z-40 border-b border-[#B8DEC8] bg-[#FAFDFB] px-3 py-2.5 shadow-xs sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1260px]">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(true)}
                  aria-label="Buka menu 21 Kitab dan modul"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] text-[#183627] hover:bg-[#D8EDE1] lg:hidden"
                >
                  <Menu className="h-5 w-5" />
                </button>

                <div className="relative flex min-w-0 flex-1">
                  <form
                    onSubmit={handleHeaderSearchSubmit}
                    className="flex w-full items-center gap-2"
                  >
                    <div className="relative flex flex-1 items-center rounded-xl border border-[#B8DEC8] bg-[#EEF7F2]/80 transition-all focus-within:border-[#4E8F6C] focus-within:bg-[#FAFDFB] focus-within:ring-2 focus-within:ring-[#4E8F6C]/20">
                      <input
                        type="text"
                        value={headerSearchInput}
                        onChange={(e) => setHeaderSearchInput(e.target.value)}
                        placeholder=""
                        aria-label="Bar carian utama"
                        className="w-full bg-transparent py-2 pr-8 pl-3.5 text-xs font-medium text-[#183627] focus:outline-none sm:text-sm"
                      />

                      {headerSearchInput && (
                        <button
                          type="button"
                          onClick={() => setHeaderSearchInput('')}
                          aria-label="Padam carian"
                          className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#527462] hover:text-[#183627]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="shrink-0 rounded-xl bg-[#4E8F6C] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#3E7B5A] sm:px-5 sm:text-sm"
                    >
                      Cari
                    </button>

                    {/* Back Button with clean ArrowLeft icon */}
                    <button
                      type="button"
                      onClick={handleBackNavigation}
                      title="Kembali ke halaman sebelumnya atau Menu Utama"
                      aria-label="Kembali ke halaman sebelumnya"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#4E8F6C] bg-[#EEF7F2] text-[#183627] shadow-xs transition-colors hover:bg-[#D8EDE1]"
                    >
                      <ArrowLeft className="h-4 w-4 text-[#4E8F6C]" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </header>
        )}

        <main
          className={
            activeModule === 'menu-utama'
              ? 'mx-auto flex w-full max-w-[1260px] min-h-0 flex-1 flex-col overflow-hidden bg-[#e8f3eb]'
              : (activeModule === 'kitab' && Boolean(activeKitab)) ||
                  (activeModule === 'asbab' && Boolean(selectedAsbabKitabId)) ||
                  (activeModule === 'hadis-daif' &&
                    Boolean(selectedHadisDaifBookId) &&
                    selectedHadisDaifBookId !== 'semua-kitab') ||
                  (activeModule === 'mazhab' && Boolean(selectedMazhabBookId)) ||
                  (activeModule === 'darjat' &&
                    Boolean(selectedMustalahBookId) &&
                    selectedMustalahBookId !== 'semua-kitab') ||
                  (activeModule === 'tafsir' && Boolean(selectedTafsirBookId)) ||
                  (activeModule === 'sirah' &&
                    Boolean(selectedSirahBookId) &&
                    selectedSirahBookId !== 'semua-kitab') ||
                  (activeModule === 'tauhid' &&
                    Boolean(selectedTauhidBookId) &&
                    selectedTauhidBookId !== 'semua-kitab') ||
                  (activeModule === 'quran' && Boolean(selectedQuranBookId)) ||
                  (activeModule === 'perawi' &&
                    Boolean(selectedRijalBookId) &&
                    selectedRijalBookId !== 'direktori-perawi' &&
                    !selectedRijalId)
                ? 'w-full flex-1 flex flex-col bg-[#F7FBF8]'
                : 'mx-auto w-full max-w-[1260px] flex-1 space-y-5 px-3 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-7'
          }
        >
          <div
            className={
              activeModule === 'menu-utama'
                ? 'flex min-h-0 flex-1 flex-col overflow-hidden'
                : 'hidden'
            }
          >
            <MenuUtamaModule
              onNavigate={handleNavigateModule}
              onOpenSidebar={() => setMobileSidebarOpen(true)}
              hadithList={allHadiths}
              kitabMap={kitabMap}
            />
          </div>

          {activeModule !== 'menu-utama' &&
            !(
              (activeModule === 'kitab' && Boolean(activeKitab)) ||
              (activeModule === 'asbab' && Boolean(selectedAsbabKitabId)) ||
              (activeModule === 'hadis-daif' &&
                Boolean(selectedHadisDaifBookId) &&
                selectedHadisDaifBookId !== 'semua-kitab') ||
              (activeModule === 'mazhab' && Boolean(selectedMazhabBookId)) ||
              (activeModule === 'darjat' &&
                Boolean(selectedMustalahBookId) &&
                selectedMustalahBookId !== 'semua-kitab') ||
              (activeModule === 'tafsir' && Boolean(selectedTafsirBookId)) ||
              (activeModule === 'sirah' &&
                Boolean(selectedSirahBookId) &&
                selectedSirahBookId !== 'semua-kitab') ||
              (activeModule === 'tauhid' &&
                Boolean(selectedTauhidBookId) &&
                selectedTauhidBookId !== 'semua-kitab') ||
              (activeModule === 'quran' && Boolean(selectedQuranBookId)) ||
              (activeModule === 'perawi' &&
                Boolean(selectedRijalBookId) &&
                selectedRijalBookId !== 'direktori-perawi' &&
                !selectedRijalId)
            ) && (
            <LandscapeBanner
              activeModule={bannerModuleId}
              activeKitab={activeKitab}
              activeTafsirBook={activeTafsirBook}
              totalKitab={totalCatalogBooksCount}
              totalHadiths={totalCatalogHadithsCount}
              totalRijal={totalCatalogRijalCount}
              onResetHome={handleResetHome}
            />
          )}

          {/* TAB 1: KITAB (Rak 21 Kitab + Sub-Ruangan Ilmu Hadis + Bacaan Hadis) */}
          {activeModule === 'kitab' && !activeKitab && (
            <div className="space-y-5">
              {/* Sub-bar kemas dalam Tab Kitab (mengekalkan semua alat bacaan tanpa menyesakkan sidebar) */}
              <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-2.5 shadow-xs">
                {(
                  [
                    { id: 'rak', label: 'Rak 21 Kitab', icon: BookOpen },
                    { id: 'indeks', label: 'Indeks Topik', icon: ListTree },
                    { id: 'info', label: 'Garis Masa 21 Imam', icon: Info },
                  ] as const
                ).map((sub) => {
                  const Icon = sub.icon;
                  const isActive = kitabSubView === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setKitabSubView(sub.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#4E8F6C] text-white'
                          : 'border border-transparent bg-[#EEF7F2] text-[#244B37] hover:border-[#B8DEC8] hover:bg-[#D8EDE1]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{sub.label}</span>
                    </button>
                  );
                })}
              </div>

              {kitabSubView === 'rak' && (
                <div className="space-y-4">
                  <BookShelf3D
                    kitabList={KITAB_DATA}
                    selectedKitabId={selectedKitabId}
                    hadithCounts={hadithCountsByKitab}
                    onSelectKitab={handleSelectKitab}
                  />
                </div>
              )}

              {kitabSubView === 'indeks' && (
                <IndexModule
                  hadithList={allHadiths}
                  kitabMap={kitabMap}
                  rijalMap={rijalMap}
                  settings={settings}
                  bookmarksMap={bookmarksMap}
                  onSettingsChange={setSettings}
                  onToggleBookmark={handleToggleBookmark}
                  onSaveNote={handleSaveNote}
                  onOpenRijal={handleOpenRijal}
                  onOpenPinpoint={setPinpointTarget}
                  onOpenSanadTree={handleOpenSanadTree}
                  onOpenKitabHadith={handleJumpToHadith}
                />
              )}

              {kitabSubView === 'pilihan' && (
                <FeaturedModule
                  hadithList={allHadiths}
                  kitabMap={kitabMap}
                  rijalMap={rijalMap}
                  settings={settings}
                  bookmarksMap={bookmarksMap}
                  onSettingsChange={setSettings}
                  onToggleBookmark={handleToggleBookmark}
                  onSaveNote={handleSaveNote}
                  onOpenRijal={handleOpenRijal}
                  onOpenPinpoint={setPinpointTarget}
                  onOpenSanadTree={handleOpenSanadTree}
                  onOpenKitabHadith={handleJumpToHadith}
                />
              )}

              {kitabSubView === 'bab' && (
                <ChaptersModule
                  kitabList={KITAB_DATA}
                  hadithList={allHadiths}
                  kitabMap={kitabMap}
                  rijalMap={rijalMap}
                  settings={settings}
                  bookmarksMap={bookmarksMap}
                  onSettingsChange={setSettings}
                  onToggleBookmark={handleToggleBookmark}
                  onSaveNote={handleSaveNote}
                  onOpenRijal={handleOpenRijal}
                  onOpenPinpoint={setPinpointTarget}
                  onOpenSanadTree={handleOpenSanadTree}
                  onOpenKitabHadith={handleJumpToHadith}
                />
              )}

              {kitabSubView === 'banding' && (
                <CompareModule
                  kitabList={KITAB_DATA}
                  hadithList={allHadiths}
                  settings={settings}
                  onSettingsChange={setSettings}
                  onOpenRijal={handleOpenRijal}
                  onOpenKitab={handleSelectKitab}
                />
              )}

              {kitabSubView === 'sanad' && (
                <SanadTreeModule
                  hadithList={allHadiths}
                  kitabMap={kitabMap}
                  rijalMap={rijalMap}
                  selectedHadithId={selectedSanadHadithId}
                  onSelectHadith={setSelectedSanadHadithId}
                  onOpenRijal={handleOpenRijal}
                  onOpenPinpoint={setPinpointTarget}
                  onJumpToHadith={handleJumpToHadith}
                />
              )}

              {kitabSubView === 'penanda' && (
                <BookmarksModule
                  bookmarks={bookmarks}
                  hadithList={allHadiths}
                  kitabMap={kitabMap}
                  rijalMap={rijalMap}
                  settings={settings}
                  onSettingsChange={setSettings}
                  onToggleBookmark={handleToggleBookmark}
                  onSaveNote={handleSaveNote}
                  onClearAllBookmarks={() => setBookmarks([])}
                  onOpenRijal={handleOpenRijal}
                  onOpenPinpoint={setPinpointTarget}
                  onOpenSanadTree={handleOpenSanadTree}
                  onOpenKitabHadith={handleJumpToHadith}
                />
              )}

              {kitabSubView === 'info' && (
                <KitabInfoModule
                  kitabList={KITAB_DATA}
                  onOpenKitab={handleSelectKitab}
                  onOpenRijal={handleOpenRijal}
                />
              )}
            </div>
          )}

          {/* BACAAN KITAB TERPILIH (TURATH.IO CONTINUOUS FULL-BLEED READER) */}
          {activeModule === 'kitab' && activeKitab && (
            <KitabHadisTurathReader
              kitab={activeKitab}
              hadiths={activeKitabHadiths}
              rijalMap={rijalMap}
              onBackToShelf={() => setSelectedKitabId(null)}
              onOpenRijal={handleOpenRijal}
              onOpenPinpoint={setPinpointTarget}
              onOpenSanadTree={handleOpenSanadTree}
              onFilterGradeInSearch={handleFilterGradeInSearch}
            />
          )}



          {/* CARIAN BERKEUTAMAAN & KAJI SILANG (Dipanggil dari Kotak Carian Header atau Mustalah) */}
          {activeModule === 'carian' && (
            <SearchModule
              key={searchResetNonce}
              hadithList={allHadiths}
              kitabList={KITAB_DATA}
              kitabMap={kitabMap}
              rijalMap={rijalMap}
              asbabList={ASBAB_NUZUL_DATA}
              mazhabList={FIQAH_MAZHAB_DATA}
              settings={settings}
              bookmarksMap={bookmarksMap}
              externalQuery={submittedSearchQuery}
              initialPriorityMode={searchPriorityMode}
              initialFilter="mazhab"
              onSettingsChange={setSettings}
              onToggleBookmark={handleToggleBookmark}
              onSaveNote={handleSaveNote}
              onOpenRijal={handleOpenRijal}
              onOpenPinpoint={setPinpointTarget}
              onOpenSanadTree={handleOpenSanadTree}
              onOpenKitabHadith={handleJumpToHadith}
              onOpenQuranRef={handleOpenQuranRef}
              onOpenTauhid={handleOpenTauhid}
              onOpenAsbab={handleOpenAsbab}
              onOpenMazhab={handleOpenMazhab}
              onOpenSirah={handleOpenSirah}
              onOpenHadisDaif={handleOpenHadisDaifBook}
              onOpenTafsir={handleOpenTafsir}
            />
          )}

          {/* TAB 2: DIREKTORI RIJAL AL-HADITH */}
          {activeModule === 'perawi' && (
            <RijalModule
              rijalList={RIJAL_DATA}
              hadithList={allHadiths}
              kitabMap={kitabMap}
              selectedRijalId={selectedRijalId}
              selectedRijalBookId={selectedRijalBookId}
              onSelectRijalBook={setSelectedRijalBookId}
              onSelectRijal={setSelectedRijalId}
              onJumpToHadith={handleJumpToHadith}
              onOpenKitabHadith={handleSelectKitab}
              onOpenHadisDaif={handleOpenHadisDaifBook}
              onOpenDarjat={(bookId) => {
                if (bookId) setSelectedMustalahBookId(bookId);
                handleNavigateModule('darjat');
              }}
              onOpenSirah={handleOpenSirah}
            />
          )}

          {/* TAB 3: AL-QURAN 30 JUZUK & 114 SURAH */}
          {activeModule === 'quran' && (
            <QuranModule
              initialTarget={selectedQuranTarget}
              selectedBookId={selectedQuranBookId}
              onSelectBook={(bookId) => {
                setSelectedQuranBookId(bookId);
                if (!bookId) setSelectedQuranTarget(null);
              }}
              settings={settings}
              hadithList={allHadiths}
              kitabMap={kitabMap}
              asbabList={ASBAB_NUZUL_DATA}
              mazhabList={FIQAH_MAZHAB_DATA}
              onSettingsChange={setSettings}
              onJumpToHadith={handleJumpToHadith}
              onOpenAsbab={handleOpenAsbab}
              onOpenMazhab={handleOpenMazhab}
              onOpenTauhid={(bookId) => {
                if (bookId) setSelectedTauhidBookId(bookId);
                handleOpenTauhid();
              }}
              onOpenDarjat={(mustalahBookId) => {
                if (mustalahBookId) setSelectedMustalahBookId(mustalahBookId);
                setActiveModule('darjat');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenPinpoint={setPinpointTarget}
              onOpenFullRijal={handleOpenRijal}
              onOpenKitabHadith={handleSelectKitab}
            />
          )}

          {/* TAB 4: ASBAB AL-NUZUL (7 Kitab Asbab Al-Nuzul & Riwayat Sebab Turun Ayat) */}
          {activeModule === 'asbab' && (
            <AsbabNuzulModule
              asbabList={ASBAB_NUZUL_DATA}
              selectedKitabId={selectedAsbabKitabId}
              hideHarakat={settings.hideHarakat}
              onSelectKitab={setSelectedAsbabKitabId}
              onOpenQuranRef={handleOpenQuranRef}
              onOpenPerawi={(rijalId) =>
                setPinpointTarget({ type: 'rijal', rijalId, fromHadithId: HADITH_DATA[0].id })
              }
              onOpenKitabHadith={handleSelectKitab}
              onOpenDarjat={(gradeKey) =>
                setPinpointTarget({ type: 'grade', gradeKey })
              }
              onOpenTauhid={(bookId) => {
                if (bookId) setSelectedTauhidBookId(bookId);
                handleOpenTauhid();
              }}
              onOpenMazhab={(mazhabId) => handleOpenMazhab(mazhabId)}
            />
          )}

          {/* TAB 5: TAUHID (Rububiyyah, Uluhiyyah, Asma' wa Sifat & Manhaj Asy'ariyyah / Maturidiyyah) */}
          {activeModule === 'tauhid' && (
            <TauhidModule
              hadithList={allHadiths}
              kitabMap={kitabMap}
              asbabList={ASBAB_NUZUL_DATA}
              mazhabList={FIQAH_MAZHAB_DATA}
              selectedBookId={selectedTauhidBookId}
              onSelectBook={setSelectedTauhidBookId}
              onOpenQuranRef={handleOpenQuranRef}
              onJumpToHadith={handleJumpToHadith}
              onOpenAsbab={handleOpenAsbab}
              onOpenMazhab={handleOpenMazhab}
              onOpenPerawi={(rijalId) =>
                setPinpointTarget({ type: 'rijal', rijalId, fromHadithId: HADITH_DATA[0].id })
              }
              onOpenKitabHadith={handleSelectKitab}
              onOpenDarjat={(gradeKey) =>
                setPinpointTarget({ type: 'grade', gradeKey })
              }
            />
          )}

          {/* TAB 6: MAZHAB (4 Mazhab Utama, Zaidiyyah, Pupus, Tokoh Syafi'iyyah & Perbandingan Dalil) */}
          {activeModule === 'mazhab' && (
            <FiqahMazhabModule
              mazhabList={FIQAH_MAZHAB_DATA}
              hadithList={allHadiths}
              kitabMap={kitabMap}
              highlightedMazhabId={selectedMazhabId}
              selectedMazhabBookId={selectedMazhabBookId}
              onSelectMazhabBook={setSelectedMazhabBookId}
              initialSubTab={mazhabInitialSubTab}
              onClearHighlight={() => setSelectedMazhabId(null)}
              onOpenKitab={handleSelectKitab}
              onOpenRijal={handleOpenRijal}
              onJumpToHadith={handleJumpToHadith}
              onOpenQuranRef={handleOpenQuranRef}
              onOpenAsbab={handleOpenAsbab}
              onOpenTauhid={handleOpenTauhid}
              onOpenPerawi={(rijalId) =>
                setPinpointTarget({ type: 'rijal', rijalId, fromHadithId: HADITH_DATA[0].id })
              }
              onOpenDarjat={(gradeKey) =>
                setPinpointTarget({ type: 'grade', gradeKey })
              }
              onOpenPinpoint={setPinpointTarget}
              onOpenBahasa={() => {
                setSainsRujukanTab('terma');
                setActiveModule('sains-rujukan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* TAB 7: DARJAT HADIS (Maqbul, Sahih, Hasan, Daif, Maudu' & Kitab Mustalah) */}
          {activeModule === 'darjat' && (
            <MustalahModule
              selectedBookId={selectedMustalahBookId}
              onSelectBook={setSelectedMustalahBookId}
              hadithList={allHadiths}
              kitabMap={kitabMap}
              onFilterGradeInSearch={handleFilterGradeInSearch}
              onJumpToHadith={handleJumpToHadith}
              onOpenPerawi={(rijalId) =>
                setPinpointTarget({ type: 'rijal', rijalId, fromHadithId: HADITH_DATA[0].id })
              }
              onOpenKitabHadith={handleSelectKitab}
              onOpenQuranRef={handleOpenQuranRef}
              onOpenAsbab={handleOpenAsbab}
              onOpenTauhid={(bookId) => {
                if (bookId) setSelectedTauhidBookId(bookId);
                handleOpenTauhid();
              }}
              onOpenMazhab={(mazhabId) => handleOpenMazhab(mazhabId)}
              onOpenPinpoint={setPinpointTarget}
              onOpenBahasa={() => {
                setSainsRujukanTab('terma');
                setActiveModule('sains-rujukan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenTafsir={handleOpenTafsir}
              onOpenHadisDaifBook={handleOpenHadisDaifBook}
            />
          )}

          {/* TAB: HADIS DAIF & MAUDU' (5 Kitab Saringan Hadis Da'if & Palsu) */}
          {activeModule === 'hadis-daif' && (
            <HadisDaifMauduModule
              selectedBookId={selectedHadisDaifBookId}
              onSelectBook={setSelectedHadisDaifBookId}
              hadithList={allHadiths}
              kitabMap={kitabMap}
              onFilterGradeInSearch={handleFilterGradeInSearch}
              onJumpToHadith={handleJumpToHadith}
              onOpenPerawi={(rijalId) =>
                setPinpointTarget({ type: 'rijal', rijalId, fromHadithId: HADITH_DATA[0].id })
              }
              onOpenKitabHadith={handleSelectKitab}
              onOpenQuranRef={handleOpenQuranRef}
              onOpenAsbab={handleOpenAsbab}
              onOpenTauhid={(bookId) => {
                if (bookId) setSelectedTauhidBookId(bookId);
                handleOpenTauhid();
              }}
              onOpenMazhab={(mazhabId) => handleOpenMazhab(mazhabId)}
              onOpenPinpoint={setPinpointTarget}
              onOpenBahasa={() => {
                setSainsRujukanTab('terma');
                setActiveModule('sains-rujukan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenMustalahBook={(bookId) => {
                setSelectedMustalahBookId(bookId);
                setActiveModule('darjat');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenTafsir={handleOpenTafsir}
            />
          )}

          {/* TAB: TAFSIR AL-QURAN (Rak 3D 5 Kitab Tafsir Muktabar) */}
          {activeModule === 'tafsir' && (
            <TafsirModule
              selectedBookId={selectedTafsirBookId}
              onSelectBook={(bookId) => {
                setSelectedTafsirBookId(bookId);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              hadithList={allHadiths}
              kitabMap={kitabMap}
              onOpenQuran={() => {
                setActiveModule('quran');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenQuranRef={handleOpenQuranRef}
              onJumpToHadith={handleJumpToHadith}
              onOpenPerawi={(rijalId) =>
                setPinpointTarget({ type: 'rijal', rijalId, fromHadithId: HADITH_DATA[0].id })
              }
              onOpenKitabHadith={handleSelectKitab}
              onOpenAsbab={handleOpenAsbab}
              onOpenTauhid={(bookId) => {
                if (bookId) setSelectedTauhidBookId(bookId);
                handleOpenTauhid();
              }}
              onOpenMazhab={(mazhabId) => handleOpenMazhab(mazhabId)}
              onFilterGradeInSearch={handleFilterGradeInSearch}
              onOpenPinpoint={setPinpointTarget}
              onOpenBahasa={() => {
                setSainsRujukanTab('terma');
                setActiveModule('sains-rujukan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenHadisDaif={handleOpenHadisDaifBook}
            />
          )}

          {/* TAB: SIRAH NABAWIYYAH (Rak 3D 7 Kitab Induk Sirah, Maghazi & Tabaqat) */}
          {activeModule === 'sirah' && (
            <SirahModule
              selectedBookId={selectedSirahBookId}
              onSelectBook={(bookId) => {
                setSelectedSirahBookId(bookId);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              readerSettings={settings}
              onJumpToHadith={handleJumpToHadith}
              onOpenKitabHadith={handleSelectKitab}
              onOpenPerawi={handleOpenRijal}
              onOpenQuranRef={handleOpenQuranRef}
              onOpenTafsir={handleOpenTafsir}
              onOpenAsbab={handleOpenAsbab}
              onOpenTauhid={(bookId) => {
                if (bookId) setSelectedTauhidBookId(bookId);
                handleOpenTauhid();
              }}
              onOpenMazhab={(mazhabId) => handleOpenMazhab(mazhabId)}
              onOpenDarjat={(gradeKey) =>
                setPinpointTarget({ type: 'grade', gradeKey })
              }
              onOpenHadisDaif={handleOpenHadisDaifBook}
              onOpenBahasa={() => {
                setSainsRujukanTab('terma');
                setActiveModule('sains-rujukan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenTetapan={() => {
                setSainsRujukanTab('pangkalan-data');
                setActiveModule('sains-rujukan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenPinpoint={setPinpointTarget}
            />
          )}

          {/* TAB: TETAPAN (TERMA PENGGUNAAN & PENGURUS PANGKALAN DATA KESELURUHAN) */}
          {activeModule === 'sains-rujukan' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-2.5 shadow-xs">
                {(
                  [
                    { id: 'terma', label: 'Terma Penggunaan', icon: FileText },
                    {
                      id: 'pangkalan-data',
                      label: 'Urus Pangkalan Data',
                      icon: Database,
                    },
                  ] as const
                ).map((sub) => {
                  const Icon = sub.icon;
                  const isActive = sainsRujukanTab === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setSainsRujukanTab(sub.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#4E8F6C] text-white'
                          : 'bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{sub.label}</span>
                    </button>
                  );
                })}
              </div>

              {sainsRujukanTab === 'terma' && <TermsOfUseModule />}

              {sainsRujukanTab === 'pangkalan-data' && (
                <DatabaseManagerModule
                  manifest={manifest}
                  kitabList={KITAB_DATA}
                  allHadiths={allHadiths}
                  storedHadiths={storedHadiths}
                  rijalList={RIJAL_DATA}
                  storageEngine={storageEngine}
                  onRefreshStored={async () => {
                    await refreshOfflineDatabase();
                  }}
                  onOpenKitab={handleSelectKitab}
                  onOpenModuleBook={handleOpenModuleBookFromDb}
                />
              )}
            </div>
          )}

          {/* Subtle Archival Footer (Disembunyikan pada Menu Utama sahaja tanpa memadam DOM/kod) */}
          <footer
            className={
              activeModule === 'menu-utama'
                ? 'hidden'
                : 'border-t border-[#CBE3D5] pt-5 pb-6 text-center text-sm text-[#4B6B5A]'
            }
          >
            <p className="font-semibold text-[#244B37]">
              Himpunan Kitab
            </p>
            <p className="mt-1 text-[13px] text-[#527462]">
              Piawaian Bahasa Melayu
            </p>
          </footer>
        </main>
      </div>

      {/* Global Slide-Over Pinpoint Panel */}
      <PinpointPanel
        target={pinpointTarget}
        onClose={() => setPinpointTarget(null)}
        rijalMap={rijalMap}
        kitabMap={kitabMap}
        hadithList={allHadiths}
        asbabList={ASBAB_NUZUL_DATA}
        mazhabList={FIQAH_MAZHAB_DATA}
        onOpenFullRijal={handleOpenRijal}
        onJumpToHadith={handleJumpToHadith}
        onOpenAsbab={handleOpenAsbab}
        onOpenMazhab={handleOpenMazhab}
      />

      {/* Back to Top Button ("Ke Atas") di sebelah kanan penjuru bawah apabila scroll melebihi 5 kali swipe ke bawah */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => {
            swipeDownCountRef.current = 0;
            setShowBackToTop(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Kembali ke bahagian atas halaman"
          title="Ke Atas"
          className="fixed right-4 bottom-20 z-50 inline-flex items-center gap-1.5 rounded-xl border border-[#3E7B5A] bg-[#4E8F6C] px-3.5 py-2 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#3E7B5A] sm:right-6"
        >
          <span>Ke Atas</span>
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Dialog Wajib: Muat Turun "Data Kitab Offline" jika Fail Di-Cache Luar Talian < 60 (Tiada butang Tidak atau Close, hanya butang Teruskan) */}
      {showMandatoryOfflineDialog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mandatory-offline-dialog-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-3xl border border-[#9fc4b0] bg-[#f4faf6] p-6 text-[#143323] shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#dff0e5] text-[#1c5236]">
                <Database className="h-6 w-6" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-[#e0f0e6] px-2.5 py-0.5 text-[13px] font-bold text-[#1e5338]">
                  Pengurus Pangkalan Data Keseluruhan ({TOTAL_ALL_MODULES_BOOKS} Kitab · 10 Modul)
                </span>
                <h2
                  id="mandatory-offline-dialog-title"
                  className="mt-1 text-lg font-bold text-[#143323]"
                >
                  Data Kitab Offline
                </h2>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#cce3d5] bg-white p-3.5">
              <div className="flex items-center justify-between text-sm font-semibold text-[#476b58]">
                <span>Fail Di-Cache Luar Talian</span>
                <span className="font-bold text-[#143323] tabular-nums">
                  {offlineCachedCount} / {TOTAL_ALL_MODULES_BOOKS} Kitab
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#e3f0e8]">
                <div
                  className="h-full rounded-full bg-[#2e6f4e] transition-all duration-300"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round((offlineCachedCount / TOTAL_ALL_MODULES_BOOKS) * 100)
                    )}%`,
                  }}
                />
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#2d523f]">
              Sistem mendapati bahagian <strong>Fail Di-Cache Luar Talian</strong> masih kurang
              daripada 60 kitab ({offlineCachedCount} / {TOTAL_ALL_MODULES_BOOKS} Kitab). Muat turun{' '}
              <strong>Data Kitab Offline</strong> adalah wajib bagi memastikan bacaan dan rujukan
              kitab berfungsi sepenuhnya secara luar talian (offline) kelak.
            </p>

            {offlineDownloading && offlineDownloadProgress && (
              <div className="mt-3 rounded-xl border border-[#c5dfd0] bg-[#e8f4ec] px-3.5 py-2.5 text-sm font-medium text-[#1b4a32]">
                <div className="flex items-center justify-between">
                  <span>Memuat turun Data Kitab Offline...</span>
                  <span className="font-bold tabular-nums">
                    {offlineDownloadProgress.done} / {offlineDownloadProgress.total}
                  </span>
                </div>
                <p className="mt-1 truncate text-[13px] text-[#456b57]">
                  {offlineDownloadProgress.currentBook}
                </p>
              </div>
            )}

            <div className="mt-5">
              <button
                type="button"
                disabled={offlineDownloading}
                onClick={() => void handleConfirmMandatoryOfflineDownload()}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1f5c3d] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#17492f] disabled:cursor-wait disabled:opacity-80"
              >
                <span>
                  {offlineDownloading ? 'Sedang Memuat Turun Data Kitab Offline...' : 'Teruskan'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
      <OfflineIndicator />
    </div>
  );
}
