import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import type { HadithGradeKey } from '../../data/hadithGradingRefData';
import type { SirahBookId } from '../../data/sirahData';
import {
  KATEGORI_FILTER_SIRAH,
  SENARAI_7_KITAB_SIRAH,
  type SirahBookJsonPayload,
  type SirahCatalogBook,
  type SirahPageSection,
  type SirahTocItem,
} from '../../data/sirahBookCatalog';
import type { Hadith, Kitab, PinpointTarget, ReaderSettings } from '../../types/hadith';
import {
  buildSirahTranslationCacheKey,
  getAllCachedSirahTranslationsForBook,
  type SirahTranslationStateItem,
  translateSirahPageWithMustakim,
} from '../../utils/sirahTranslationDb';
import { MODULE_TRANSLATIONS_UPDATED_EVENT } from '../../utils/crossModuleTranslationSync';
import { fetchShardedBookJson } from '../../utils/shardedJsonLoader';
import { registerAndScanModuleBookPages } from '../../utils/translationQueueEngine';
import {
  ReferenceBookShelfGrid,
  type ReferenceBookCardItem,
} from '../ReferenceBookCard3D';
import {
  TurathContinuousBookReader,
  type TurathReaderPageSection,
} from '../turath/TurathContinuousBookReader';

export interface SirahModuleProps {
  selectedBookId?: SirahBookId | 'semua-kitab' | null;
  onSelectBook?: (bookId: SirahBookId | 'semua-kitab') => void;
  readerSettings?: ReaderSettings;
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
  onOpenPerawi?: (rijalId: string) => void;
  onOpenKitabHadith?: (kitabId: string) => void;
  onJumpToHadith?: (kitabId: string, hadithId: string) => void;
  onOpenQuranRef?: (surahNum: number, ayahNum?: number) => void;
  onOpenTafsir?: (bookId?: string) => void;
  onOpenAsbab?: (kitabId?: string) => void;
  onOpenTauhid?: (bookId?: string) => void;
  onOpenMazhab?: (mazhabId?: string) => void;
  onOpenDarjat?: (gradeKey: HadithGradeKey) => void;
  onOpenHadisDaif?: (bookId?: string) => void;
  onOpenSanadTree?: (hadithId?: string) => void;
  onOpenBahasa?: () => void;
  onOpenTetapan?: () => void;
  onOpenPinpoint?: (target: PinpointTarget) => void;
}

function normalizeSirahBookPayload(
  catalogBook: SirahCatalogBook,
  rawJson: Record<string, unknown>
): SirahBookJsonPayload {
  const rawHalaman = Array.isArray(rawJson.halaman) ? rawJson.halaman : [];
  const rawEntries = Array.isArray(rawJson.entries) ? rawJson.entries : [];
  const rawToc = Array.isArray(rawJson.senarai_tajuk) ? rawJson.senarai_tajuk : [];
  const rawIndeks = Array.isArray(rawJson.indeksBab) ? rawJson.indeksBab : [];

  const parseJilid = (value: unknown): number => {
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? Math.trunc(n) : 1;
  };

  const terjemahanByPageMap =
    rawJson.terjemahan_by_page &&
    typeof rawJson.terjemahan_by_page === 'object' &&
    !Array.isArray(rawJson.terjemahan_by_page)
      ? (rawJson.terjemahan_by_page as Record<string, string>)
      : null;

  const halaman: SirahPageSection[] =
    rawHalaman.length > 0
      ? rawHalaman.map((item: Record<string, unknown>, idx: number) => {
          const tp = Number(item.turath_page) || idx + 1;
          const inlineMs =
            typeof item.terjemahan_melayu === 'string' && item.terjemahan_melayu.trim()
              ? item.terjemahan_melayu.trim()
              : terjemahanByPageMap && typeof terjemahanByPageMap[String(tp)] === 'string'
                ? terjemahanByPageMap[String(tp)].trim()
                : undefined;
          return {
            id: String(item.id || `${catalogBook.id}-sec-${idx + 1}`),
            jilid: parseJilid(item.jilid),
            muka_surat: Number(item.muka_surat) || idx + 1,
            bab_id: String(item.bab_id || `${catalogBook.id}-bab-${idx + 1}`),
            tajuk: String(item.tajuk || catalogBook.nama_arab),
            sub_tajuk: item.sub_tajuk ? String(item.sub_tajuk) : undefined,
            tajuk_melayu: item.tajuk_melayu ? String(item.tajuk_melayu) : undefined,
            teks_arab: String(item.teks_arab || ''),
            terjemahan_melayu: inlineMs,
            nota_kaki: item.nota_kaki ? String(item.nota_kaki) : undefined,
            sumber_halaman: item.sumber_halaman ? String(item.sumber_halaman) : undefined,
          };
        })
      : rawEntries.map((entry: Record<string, unknown>, idx: number) => ({
          id: String(entry.id || `${catalogBook.id}-sec-${idx + 1}`),
          jilid: parseJilid(entry.jilid),
          muka_surat: Number(entry.halaman) || idx + 1,
          bab_id: String(entry.chapterId || `${catalogBook.id}-bab-${idx + 1}`),
          tajuk: String(entry.chapterTitleAr || entry.topicAr || catalogBook.nama_arab),
          tajuk_melayu: entry.chapterTitleMs ? String(entry.chapterTitleMs) : undefined,
          teks_arab: String(entry.arabicText || ''),
          nota_kaki: entry.footnotesAr ? String(entry.footnotesAr) : undefined,
        }));

  const senarai_tajuk: SirahTocItem[] =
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
            muka_surat: Number(t.muka_surat) || idx + 1,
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
          muka_surat: Number(b.halamanMula) || idx + 1,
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

export function SirahModule({
  selectedBookId: externalBookId,
  onSelectBook: onExternalSelectBook,
}: SirahModuleProps) {
  // Shelf filtering state
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | SirahCatalogBook['sub_kategori']
  >('all');
  const [shelfSearchQuery, setShelfSearchQuery] = useState('');

  // Active selected book ID (null when on the 7-book shelf)
  const [selectedBookId, setSelectedBookId] = useState<SirahBookId | null>(
    externalBookId && externalBookId !== 'semua-kitab' ? externalBookId : null
  );

  useEffect(() => {
    if (externalBookId !== undefined) {
      if (externalBookId === null || externalBookId === 'semua-kitab') {
        setSelectedBookId(null);
      } else {
        setSelectedBookId(externalBookId);
      }
    }
  }, [externalBookId]);

  const handleSelectBookId = useCallback(
    (id: SirahBookId | null) => {
      setSelectedBookId(id);
      onExternalSelectBook?.(id ?? 'semua-kitab');
    },
    [onExternalSelectBook]
  );

  // Lazy-loaded JSON payload state
  const [bookPayload, setBookPayload] = useState<SirahBookJsonPayload | null>(null);
  const [isLoadingBook, setIsLoadingBook] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Translation cache state (IndexedDB + live Kaedah Mustakim)
  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, SirahTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  // Session memory cache for lazy-loaded book JSONs and bundled translations
  const loadedBooksMemoryCacheRef = useRef<Record<string, SirahBookJsonPayload>>({});
  const bundledTranslationsCacheRef = useRef<
    Record<string, Record<string, SirahTranslationStateItem>>
  >({});

  const selectedCatalogBook = useMemo(
    () => SENARAI_7_KITAB_SIRAH.find((b) => b.id === selectedBookId) || null,
    [selectedBookId]
  );

  // Filter 7 Sirah books on the shelf
  const filteredCatalogBooks = useMemo(() => {
    const q = shelfSearchQuery.trim().toLowerCase();
    return SENARAI_7_KITAB_SIRAH.filter((b) => {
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

  // Lazy load JSON only when a Sirah book is selected by the user
  const lazyLoadBookData = useCallback(async (catalogBook: SirahCatalogBook) => {
    setIsLoadingBook(true);
    setLoadError(null);

    try {
      const cachedMapPromise = getAllCachedSirahTranslationsForBook(catalogBook.id);

      let payload = loadedBooksMemoryCacheRef.current[catalogBook.id];
      if (!payload) {
        const rawJson = await fetchShardedBookJson<Record<string, unknown>>(
          catalogBook.sumber_json
        );
        payload = normalizeSirahBookPayload(catalogBook, rawJson);
        loadedBooksMemoryCacheRef.current[catalogBook.id] = payload;
      }

      let bundledTranslations = bundledTranslationsCacheRef.current[catalogBook.id];
      if (!bundledTranslations) {
        bundledTranslations = {};
        for (const page of payload.halaman) {
          if (!page.terjemahan_melayu || !page.terjemahan_melayu.trim()) continue;
          const cacheKey = buildSirahTranslationCacheKey(
            catalogBook.id,
            page.jilid,
            page.muka_surat
          );
          if (!bundledTranslations[cacheKey]) {
            bundledTranslations[cacheKey] = {
              cacheKey,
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
      const mergedTranslations: Record<string, SirahTranslationStateItem> = {
        ...bundledTranslations,
        ...cachedTranslations,
      };
      setTranslationsByKey(mergedTranslations);
      setBookPayload(payload);
      void registerAndScanModuleBookPages({
        moduleId: 'sirah',
        bookId: catalogBook.id,
        kitabNama: catalogBook.nama_melayu,
        pages: payload.halaman,
        translationsByKey: mergedTranslations,
      });
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Ralat tidak dijangka semasa memuatkan data JSON kitab Sirah.'
      );
      setBookPayload(null);
    } finally {
      setIsLoadingBook(false);
    }
  }, []);

  useEffect(() => {
    if (!selectedCatalogBook) {
      setBookPayload(null);
      setLoadError(null);
      return;
    }
    void lazyLoadBookData(selectedCatalogBook);
  }, [selectedCatalogBook, lazyLoadBookData]);

  useEffect(() => {
    if (!selectedCatalogBook) return;
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ moduleId?: string; bookId?: string }>).detail;
      if (detail?.moduleId && detail.moduleId !== 'sirah') return;
      if (detail?.bookId && detail.bookId !== selectedCatalogBook.id) return;
      void getAllCachedSirahTranslationsForBook(selectedCatalogBook.id).then((cached) => {
        const bundled = bundledTranslationsCacheRef.current[selectedCatalogBook.id] || {};
        setTranslationsByKey({ ...bundled, ...cached });
      });
    };
    window.addEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
    return () => window.removeEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
  }, [selectedCatalogBook]);

  // Trigger Kaedah Mustakim translation (or load from IndexedDB) for a specific page/section
  const handleTranslatePage = useCallback(
    async (page: TurathReaderPageSection, forceRefresh = false) => {
      if (!bookPayload) return;
      const cacheKey = buildSirahTranslationCacheKey(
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
        const item = await translateSirahPageWithMustakim({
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
  // VIEW 1: 7-BOOK SIRAH SHELF (when no book is selected)
  // ============================================================================
  if (!selectedBookId || !selectedCatalogBook) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-[#EEF7F2] border border-[#CFE4D8] rounded-2xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#183627]">
                Koleksi 7 Kitab Induk Sirah Nabawiyyah & Maghazi
              </h2>
              <p className="text-sm text-[#4B6B5A]">
                Pilih mana-mana kitab pada rak untuk membuka pembaca kitab berterusan ala turath.io dengan terjemahan On-Demand Kaedah Mustakim & cache IndexedDB.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#4B6B5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={shelfSearchQuery}
                onChange={(e) => setShelfSearchQuery(e.target.value)}
                placeholder="Cari daripada 7 kitab sirah..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {KATEGORI_FILTER_SIRAH.map((kat) => {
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
          onSelectBook={(id: string) => handleSelectBookId(id as SirahBookId)}
          columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-4"
        />
      </div>
    );
  }

  // ============================================================================
  // VIEW 2: TURATH.IO CONTINUOUS FULL-BLEED BOOK READER
  // ============================================================================
  return (
    <TurathContinuousBookReader
      backButtonLabel="Rak 7 Kitab Sirah"
      onBackToShelf={() => handleSelectBookId(null)}
      bookMeta={selectedCatalogBook}
      pages={bookPayload?.halaman || []}
      tocItems={bookPayload?.senarai_tajuk || []}
      isLoading={isLoadingBook}
      loadError={loadError}
      onRetryLoad={() => void lazyLoadBookData(selectedCatalogBook)}
      buildCacheKey={buildSirahTranslationCacheKey}
      translationsByKey={translationsByKey}
      translatingKeys={translatingKeys}
      translationErrors={translationErrors}
      onTranslatePage={handleTranslatePage}
    />
  );
}

export default SirahModule;
