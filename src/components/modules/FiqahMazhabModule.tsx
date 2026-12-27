import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import {
  KATEGORI_FILTER_MAZHAB,
  MAZHAB_TO_KITAB_HADIS_REDIRECT,
  MazhabBookJsonPayload,
  MazhabCatalogBook,
  MazhabPageSection,
  MazhabTocItem,
  SENARAI_37_KITAB_MAZHAB,
} from '../../data/mazhabBookCatalog';
import {
  buildMazhabTranslationCacheKey,
  getAllCachedTranslationsForBook,
  MazhabTranslationStateItem,
  syncBundledMazhabTranslationsToDb,
  translateMazhabPageWithMustakim,
} from '../../utils/mazhabTranslationDb';
import { MODULE_TRANSLATIONS_UPDATED_EVENT } from '../../utils/crossModuleTranslationSync';
import { registerAndScanModuleBookPages } from '../../utils/translationQueueEngine';
import { fetchShardedBookJson } from '../../utils/shardedJsonLoader';
import type { HadithGradeKey } from '../../data/hadithGradingRefData';
import type { MazhabItem } from '../../data/fiqahMazhabData';
import type { Hadith, Kitab, PinpointTarget } from '../../types/hadith';
import {
  ReferenceBookShelfGrid,
  type ReferenceBookCardItem,
} from '../ReferenceBookCard3D';
import {
  TurathContinuousBookReader,
  type TurathReaderPageSection,
} from '../turath/TurathContinuousBookReader';

export type MazhabSubTab =
  | 'ensiklopedia'
  | 'biografi'
  | 'perbandingan'
  | 'usul'
  | 'glosari'
  | 'kitab-induk'
  | 'tokoh-syafii';

export interface FiqahMazhabModuleProps {
  activeSubTab?: MazhabSubTab;
  onSubTabChange?: (tab: MazhabSubTab) => void;
  mazhabList?: MazhabItem[];
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
  highlightedMazhabId?: string | null;
  selectedMazhabBookId?: string | null;
  onSelectMazhabBook?: (bookId: string | null) => void;
  initialSubTab?: MazhabSubTab;
  onClearHighlight?: () => void;
  onOpenKitab?: (kitabId: string) => void;
  onOpenRijal?: (rijalId: string) => void;
  onJumpToHadith?: (kitabId: string, hadithId: string) => void;
  onOpenQuranRef?: (surahNum: number, ayahNum?: number) => void;
  onOpenAsbab?: (kitabId?: string) => void;
  onOpenTauhid?: (bookId?: string) => void;
  onOpenPerawi?: (rijalId: string) => void;
  onOpenDarjat?: (gradeKey: HadithGradeKey) => void;
  onOpenPinpoint?: (target: PinpointTarget) => void;
  onOpenBahasa?: () => void;
}

function normalizeBookPayload(
  catalogBook: MazhabCatalogBook,
  rawJson: Record<string, unknown>
): MazhabBookJsonPayload {
  const rawHalaman = Array.isArray(rawJson.halaman) ? rawJson.halaman : [];
  const rawEntries = Array.isArray(rawJson.entries) ? rawJson.entries : [];
  const rawToc = Array.isArray(rawJson.senarai_tajuk) ? rawJson.senarai_tajuk : [];
  const rawIndeks = Array.isArray(rawJson.indeksBab) ? rawJson.indeksBab : [];

  const parseJilid = (val: unknown): number => {
    if (typeof val === 'number' && !Number.isNaN(val) && val >= 0) return val;
    if (val !== undefined && val !== null && String(val).trim() !== '') {
      const n = Number(val);
      if (Number.isFinite(n) && n >= 0) return n;
    }
    return 1;
  };

  const terjByPage =
    rawJson.terjemahan_by_page &&
    typeof rawJson.terjemahan_by_page === 'object' &&
    !Array.isArray(rawJson.terjemahan_by_page)
      ? (rawJson.terjemahan_by_page as Record<string, unknown>)
      : null;

  const halaman: MazhabPageSection[] =
    rawHalaman.length > 0
      ? rawHalaman.map((item: Record<string, unknown>, idx: number) => {
          const tp = Number(item.turath_page) > 0 ? Number(item.turath_page) : idx + 1;
          const mapTerj =
            typeof terjByPage?.[String(tp)] === 'string'
              ? String(terjByPage[String(tp)]).trim()
              : '';
          const directTerj = item.terjemahan_melayu ? String(item.terjemahan_melayu).trim() : '';
          return {
            id: String(item.id || `${catalogBook.id}-sec-${idx + 1}`),
            jilid: parseJilid(item.jilid),
            muka_surat: Number(item.muka_surat) > 0 ? Number(item.muka_surat) : idx + 1,
            bab_id: String(item.bab_id || `${catalogBook.id}-bab-${idx + 1}`),
            tajuk: String(item.tajuk || catalogBook.nama_arab),
            sub_tajuk: item.sub_tajuk ? String(item.sub_tajuk) : undefined,
            tajuk_melayu: item.tajuk_melayu ? String(item.tajuk_melayu) : undefined,
            teks_arab: String(item.teks_arab || ''),
            nota_kaki: item.nota_kaki ? String(item.nota_kaki) : undefined,
            terjemahan_melayu: directTerj || mapTerj || undefined,
            sumber_halaman: item.sumber_halaman ? String(item.sumber_halaman) : undefined,
          };
        })
      : rawEntries.map((entry: Record<string, unknown>, idx: number) => ({
          id: String(entry.id || `${catalogBook.id}-sec-${idx + 1}`),
          jilid: parseJilid(entry.jilid),
          muka_surat: Number(entry.halaman) > 0 ? Number(entry.halaman) : idx + 1,
          bab_id: String(entry.chapterId || `${catalogBook.id}-bab-${idx + 1}`),
          tajuk: String(entry.chapterTitleAr || entry.topicAr || catalogBook.nama_arab),
          tajuk_melayu: entry.chapterTitleMs ? String(entry.chapterTitleMs) : undefined,
          teks_arab: String(entry.arabicText || ''),
          nota_kaki: entry.footnotesAr ? String(entry.footnotesAr) : undefined,
          terjemahan_melayu: entry.malayTranslation ? String(entry.malayTranslation) : undefined,
        }));

  const senarai_tajuk: MazhabTocItem[] =
    rawToc.length > 0
      ? rawToc.map((t: Record<string, unknown>, idx: number) => {
          const rawLevel = Number(t.level) || 1;
          const level: 1 | 2 | 3 = rawLevel === 2 ? 2 : rawLevel >= 3 ? 3 : 1;
          return {
            id: String(t.id || `${catalogBook.id}-toc-${idx + 1}`),
            tajuk: String(t.tajuk || catalogBook.nama_arab),
            tajuk_melayu: t.tajuk_melayu ? String(t.tajuk_melayu) : undefined,
            level,
            jilid: parseJilid(t.jilid),
            muka_surat: Number(t.muka_surat) > 0 ? Number(t.muka_surat) : idx + 1,
            section_id: String(
              t.section_id || halaman[idx]?.id || halaman[0]?.id || `${catalogBook.id}-sec-1`
            ),
          };
        })
      : rawIndeks.map((b: Record<string, unknown>, idx: number) => ({
          id: String(b.id || `${catalogBook.id}-toc-${idx + 1}`),
          tajuk: String(b.titleAr || catalogBook.nama_arab),
          tajuk_melayu: b.titleMs ? String(b.titleMs) : undefined,
          level: 1,
          jilid: parseJilid(b.jilid),
          muka_surat: Number(b.halamanMula) > 0 ? Number(b.halamanMula) : idx + 1,
          section_id: halaman[idx]?.id || halaman[0]?.id || `${catalogBook.id}-sec-1`,
        }));

  return {
    id: catalogBook.id,
    nama_arab: String(rawJson.nama_arab || catalogBook.nama_arab),
    nama_melayu: String(rawJson.nama_melayu || catalogBook.nama_melayu),
    pengarang: String(rawJson.pengarang || catalogBook.pengarang),
    tahun_wafat: String(rawJson.tahun_wafat || catalogBook.tahun_wafat),
    kategori: String(rawJson.kategori || catalogBook.kategori),
    sumber_json: catalogBook.sumber_json,
    sumber_utama: catalogBook.sumber_utama,
    turath_id: catalogBook.turath_id ?? null,
    shamela_id: catalogBook.shamela_id ?? null,
    pautan_sumber: catalogBook.pautan_sumber,
    senarai_tajuk,
    halaman,
  };
}

export const FiqahMazhabModule: React.FC<FiqahMazhabModuleProps> = ({
  highlightedMazhabId,
  selectedMazhabBookId,
  onSelectMazhabBook,
  initialSubTab,
  onOpenKitab,
}) => {
  // Shelf filtering state
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | MazhabCatalogBook['sub_kategori']
  >(() => (initialSubTab === 'tokoh-syafii' ? 'tokoh-syafii' : 'all'));
  const [shelfSearchQuery, setShelfSearchQuery] = useState('');

  // Selected book & lazy-loaded JSON payload
  const [selectedBookId, setSelectedBookId] = useState<string | null>(
    selectedMazhabBookId ?? null
  );

  useEffect(() => {
    if (initialSubTab === 'tokoh-syafii') {
      setSelectedCategory('tokoh-syafii');
    }
  }, [initialSubTab]);

  useEffect(() => {
    if (!highlightedMazhabId) return;
    if (MAZHAB_TO_KITAB_HADIS_REDIRECT[highlightedMazhabId]) {
      onSelectMazhabBook?.(null);
      onOpenKitab?.(MAZHAB_TO_KITAB_HADIS_REDIRECT[highlightedMazhabId]);
      return;
    }
    const directBook = SENARAI_37_KITAB_MAZHAB.find((b) => b.id === highlightedMazhabId);
    if (directBook) {
      setSelectedBookId(directBook.id);
      onSelectMazhabBook?.(directBook.id);
      return;
    }
    const categoryAliasMap: Record<string, MazhabCatalogBook['sub_kategori']> = {
      hanafi: 'hanafi',
      maliki: 'maliki',
      syafii: 'syafii',
      'tokoh-syafii': 'tokoh-syafii',
      hanbali: 'hanbali',
      zaidiyyah: 'zaidiyyah',
      'salaf-lain': 'salaf-lain',
      'al-zahiri': 'salaf-lain',
      zahiri: 'salaf-lain',
      'al-awzai': 'salaf-lain',
      awzai: 'salaf-lain',
      'al-thawri': 'salaf-lain',
      thawri: 'salaf-lain',
      'al-laythi': 'salaf-lain',
      laythi: 'salaf-lain',
      'al-nakhai': 'salaf-lain',
      nakhai: 'salaf-lain',
      'lain-lain': 'salaf-lain',
    };
    const mappedCategory = categoryAliasMap[highlightedMazhabId];
    if (mappedCategory) {
      setSelectedCategory(mappedCategory);
    }
  }, [highlightedMazhabId, onSelectMazhabBook, onOpenKitab]);

  useEffect(() => {
    if (selectedMazhabBookId !== undefined) {
      if (selectedMazhabBookId && MAZHAB_TO_KITAB_HADIS_REDIRECT[selectedMazhabBookId]) {
        onSelectMazhabBook?.(null);
        onOpenKitab?.(MAZHAB_TO_KITAB_HADIS_REDIRECT[selectedMazhabBookId]);
        return;
      }
      setSelectedBookId(selectedMazhabBookId);
    }
  }, [selectedMazhabBookId, onSelectMazhabBook, onOpenKitab]);

  const handleSelectBookId = useCallback(
    (id: string | null) => {
      if (id && MAZHAB_TO_KITAB_HADIS_REDIRECT[id]) {
        onSelectMazhabBook?.(null);
        onOpenKitab?.(MAZHAB_TO_KITAB_HADIS_REDIRECT[id]);
        return;
      }
      setSelectedBookId(id);
      onSelectMazhabBook?.(id);
    },
    [onSelectMazhabBook, onOpenKitab]
  );

  const [bookPayload, setBookPayload] = useState<MazhabBookJsonPayload | null>(null);
  const [isLoadingBook, setIsLoadingBook] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Translation cache state (loaded from IndexedDB + live Kaedah Mustakim generations)
  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, MazhabTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  // Session cache for lazy-loaded book JSONs + request sequence guard against races
  const loadedBooksMemoryCacheRef = useRef<Record<string, MazhabBookJsonPayload>>({});
  const bundledTranslationsCacheRef = useRef<
    Record<string, Record<string, MazhabTranslationStateItem>>
  >({});
  const loadRequestSeqRef = useRef<number>(0);

  const selectedCatalogBook = useMemo(
    () => SENARAI_37_KITAB_MAZHAB.find((b) => b.id === selectedBookId) || null,
    [selectedBookId]
  );

  // Filter 37 books on the shelf
  const filteredCatalogBooks = useMemo(() => {
    const q = shelfSearchQuery.trim().toLowerCase();
    return SENARAI_37_KITAB_MAZHAB.filter((b) => {
      if (selectedCategory !== 'all' && b.sub_kategori !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        b.nama_melayu.toLowerCase().includes(q) ||
        b.nama_arab.toLowerCase().includes(q) ||
        b.pengarang.toLowerCase().includes(q) ||
        b.kategori.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, shelfSearchQuery]);

  const shelfItems = useMemo<ReferenceBookCardItem[]>(
    () =>
      filteredCatalogBooks.map((book) => ({
        id: book.id,
        urutan: book.urutan,
        title: book.nama_melayu,
        titleArab: book.nama_arab,
        subtitle: `${book.pengarang} (${book.tahun_wafat})`,
        metaText: `${book.kategori} · ${book.sumber_utama}`,
      })),
    [filteredCatalogBooks]
  );

  // Lazy load JSON only when a book is selected by the user
  const lazyLoadBookData = useCallback(async (catalogBook: MazhabCatalogBook) => {
    const requestSeq = ++loadRequestSeqRef.current;
    setIsLoadingBook(true);
    setLoadError(null);

    try {
      const cachedMapPromise = getAllCachedTranslationsForBook(catalogBook.id);

      let payload = loadedBooksMemoryCacheRef.current[catalogBook.id];
      if (!payload) {
        const rawJson = await fetchShardedBookJson<Record<string, unknown>>(
          catalogBook.sumber_json
        );
        payload = normalizeBookPayload(catalogBook, rawJson);
        loadedBooksMemoryCacheRef.current[catalogBook.id] = payload;
      }

      let bundledTranslations = bundledTranslationsCacheRef.current[catalogBook.id];
      if (!bundledTranslations) {
        bundledTranslations = {};
        for (const page of payload.halaman) {
          if (!page.terjemahan_melayu || !page.terjemahan_melayu.trim()) continue;
          const key = buildMazhabTranslationCacheKey(
            catalogBook.id,
            page.jilid,
            page.muka_surat
          );
          if (!bundledTranslations[key]) {
            bundledTranslations[key] = {
              cacheKey: key,
              bookId: catalogBook.id,
              jilid: page.jilid,
              muka_surat: page.muka_surat,
              tajuk_arab: page.tajuk,
              tajuk_melayu: page.tajuk_melayu || '',
              terjemahan_melayu: page.terjemahan_melayu.trim(),
              nota_kaki_melayu: '',
              kaedah: 'Terjemahan Kitab (BM)',
              updatedAt: 0,
              status_sumber: 'cache',
            };
          }
        }
        bundledTranslationsCacheRef.current[catalogBook.id] = bundledTranslations;
      }

      const cachedTranslations = await cachedMapPromise;
      if (loadRequestSeqRef.current !== requestSeq) return;

      const bundledList = Object.values(bundledTranslations);
      if (bundledList.length > 0) {
        void syncBundledMazhabTranslationsToDb(
          bundledList,
          new Set(Object.keys(cachedTranslations))
        );
      }

      const mergedTranslations: Record<string, MazhabTranslationStateItem> = {
        ...bundledTranslations,
        ...cachedTranslations,
      };

      setTranslationsByKey(mergedTranslations);
      setBookPayload(payload);
      void registerAndScanModuleBookPages({
        moduleId: 'mazhab',
        bookId: catalogBook.id,
        kitabNama: catalogBook.nama_melayu,
        pages: payload.halaman,
        translationsByKey: mergedTranslations,
      });
    } catch (err) {
      if (loadRequestSeqRef.current !== requestSeq) return;
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Ralat tidak dijangka semasa memuatkan data JSON kitab.'
      );
      setBookPayload(null);
    } finally {
      if (loadRequestSeqRef.current === requestSeq) {
        setIsLoadingBook(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!selectedCatalogBook) {
      loadRequestSeqRef.current += 1;
      setBookPayload(null);
      setLoadError(null);
      setIsLoadingBook(false);
      return;
    }
    void lazyLoadBookData(selectedCatalogBook);
  }, [selectedCatalogBook, lazyLoadBookData]);

  useEffect(() => {
    if (!selectedCatalogBook) return;
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ moduleId?: string; bookId?: string }>).detail;
      if (detail?.moduleId && detail.moduleId !== 'mazhab') return;
      if (detail?.bookId && detail.bookId !== selectedCatalogBook.id) return;
      void getAllCachedTranslationsForBook(selectedCatalogBook.id).then((cached) => {
        const bundled = bundledTranslationsCacheRef.current[selectedCatalogBook.id] || {};
        setTranslationsByKey({
          ...bundled,
          ...cached,
        });
      });
    };
    window.addEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
    return () => window.removeEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
  }, [selectedCatalogBook]);

  // Trigger Kaedah Mustakim translation (or load from IndexedDB) for a specific page/section
  const handleTranslatePage = useCallback(
    async (page: TurathReaderPageSection, forceRefresh = false) => {
      if (!bookPayload) return;
      const cacheKey = buildMazhabTranslationCacheKey(
        bookPayload.id,
        page.jilid,
        page.muka_surat
      );

      setTranslatingKeys((prev) => ({ ...prev, [cacheKey]: true }));
      setTranslationErrors((prev) => {
        const next = { ...prev };
        delete next[cacheKey];
        return next;
      });

      try {
        const item = await translateMazhabPageWithMustakim({
          bookId: bookPayload.id,
          bookTitleMs: bookPayload.nama_melayu,
          jilid: page.jilid,
          muka_surat: page.muka_surat,
          tajuk_arab: page.tajuk,
          teks_arab: page.teks_arab,
          nota_kaki: page.nota_kaki,
          forceRefresh,
        });

        setTranslationsByKey((prev) => ({
          ...prev,
          [cacheKey]: item,
        }));
      } catch (err) {
        setTranslationErrors((prev) => ({
          ...prev,
          [cacheKey]:
            err instanceof Error
              ? err.message
              : 'Ralat semasa menjana terjemahan Kaedah Mustakim.',
        }));
      } finally {
        setTranslatingKeys((prev) => ({ ...prev, [cacheKey]: false }));
      }
    },
    [bookPayload]
  );

  // ============================================================================
  // VIEW 1: 37-BOOK MAZHAB SHELF (when no book is selected)
  // ============================================================================
  if (!selectedBookId || !selectedCatalogBook) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-[#EEF7F2] border border-[#CFE4D8] rounded-2xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#183627]">
                Koleksi {SENARAI_37_KITAB_MAZHAB.length} Kitab Induk Fiqah &amp; Tokoh Mazhab
              </h2>
              <p className="text-sm text-[#4B6B5A]">
                Pilih mana-mana kitab pada rak untuk membuka pembaca kitab berterusan ala turath.io dengan terjemahan On-Demand Kaedah Mustakim &amp; cache IndexedDB.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#4B6B5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={shelfSearchQuery}
                onChange={(e) => setShelfSearchQuery(e.target.value)}
                placeholder={`Cari daripada ${SENARAI_37_KITAB_MAZHAB.length} kitab mazhab...`}
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {KATEGORI_FILTER_MAZHAB.map((kat) => {
              const isActive = selectedCategory === kat.id;
              return (
                <button
                  key={kat.id}
                  type="button"
                  onClick={() => setSelectedCategory(kat.id)}
                  className={`px-3 py-1.5 rounded-xl text-sm font-semibold border transition-colors ${
                    isActive
                      ? 'bg-[#285940] text-white border-[#285940]'
                      : 'bg-white text-[#183627] border-[#CFE4D8] hover:bg-[#E2F1E8]'
                  }`}
                >
                  {kat.label}
                </button>
              );
            })}
          </div>
        </div>

        <ReferenceBookShelfGrid
          books={shelfItems}
          activeBookId={selectedBookId}
          onSelectBook={(id: string) => handleSelectBookId(id)}
        />
      </div>
    );
  }

  // ============================================================================
  // VIEW 2: TURATH.IO CONTINUOUS FULL-BLEED BOOK READER
  // ============================================================================
  return (
    <TurathContinuousBookReader
      backButtonLabel={`Rak ${SENARAI_37_KITAB_MAZHAB.length} Kitab`}
      onBackToShelf={() => handleSelectBookId(null)}
      bookMeta={selectedCatalogBook}
      pages={bookPayload?.halaman || []}
      tocItems={bookPayload?.senarai_tajuk || []}
      isLoading={isLoadingBook}
      loadError={loadError}
      onRetryLoad={() => void lazyLoadBookData(selectedCatalogBook)}
      buildCacheKey={buildMazhabTranslationCacheKey}
      translationsByKey={translationsByKey}
      translatingKeys={translatingKeys}
      translationErrors={translationErrors}
      onTranslatePage={handleTranslatePage}
    />
  );
};

export default FiqahMazhabModule;
