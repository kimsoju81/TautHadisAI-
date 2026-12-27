import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import type { HadithGradeKey } from '../../data/hadithGradingRefData';
import {
  SENARAI_5_KITAB_TAFSIR,
  type TafsirBookJsonPayload,
  type TafsirCatalogBook,
  type TafsirPageSection,
  type TafsirTocItem,
} from '../../data/tafsirBookCatalog';
import type { TafsirKitab } from '../../data/tafsirData';
import type { Hadith, Kitab, PinpointTarget } from '../../types/hadith';
import {
  buildTafsirTranslationCacheKey,
  getAllCachedTafsirTranslationsForBook,
  type TafsirTranslationStateItem,
  translateTafsirPageWithMustakim,
} from '../../utils/tafsirTranslationDb';
import { MODULE_TRANSLATIONS_UPDATED_EVENT } from '../../utils/crossModuleTranslationSync';
import { registerAndScanModuleBookPages } from '../../utils/translationQueueEngine';
import { fetchShardedBookJson } from '../../utils/shardedJsonLoader';
import {
  ReferenceBookShelfGrid,
  type ReferenceBookCardItem,
} from '../ReferenceBookCard3D';
import {
  TurathContinuousBookReader,
  type TurathReaderPageSection,
} from '../turath/TurathContinuousBookReader';

export interface TafsirModuleProps {
  books?: TafsirKitab[];
  selectedBookId: string | null;
  onSelectBook: (bookId: string | null) => void;
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
  onOpenQuran?: () => void;
  onOpenQuranRef?: (surahNum: number, ayahNum?: number) => void;
  onOpenPerawi?: (rijalId: string) => void;
  onOpenKitabHadith?: (kitabId: string) => void;
  onJumpToHadith?: (kitabId: string, hadithId: string) => void;
  onOpenAsbab?: (kitabId?: string) => void;
  onOpenTauhid?: (bookId?: string) => void;
  onOpenMazhab?: (mazhabId?: string) => void;
  onFilterGradeInSearch?: (gradeKey: HadithGradeKey) => void;
  onOpenPinpoint?: (target: PinpointTarget) => void;
  onOpenBahasa?: () => void;
  onOpenHadisDaif?: (bookId?: string) => void;
}

function parseSafeJilid(val: unknown): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  const str = String(val ?? '').trim();
  if (str !== '' && Number.isFinite(Number(str))) return Number(str);
  return 1;
}

function normalizeTafsirBookPayload(
  catalogBook: TafsirCatalogBook,
  rawJson: Record<string, unknown>
): TafsirBookJsonPayload {
  const rawHalaman = Array.isArray(rawJson.halaman) ? rawJson.halaman : [];
  const rawEntries = Array.isArray(rawJson.entries) ? rawJson.entries : [];
  const rawToc = Array.isArray(rawJson.senarai_tajuk) ? rawJson.senarai_tajuk : [];
  const rawIndeks = Array.isArray(rawJson.indeksBab) ? rawJson.indeksBab : [];

  const terjByPage =
    rawJson.terjemahan_by_page && typeof rawJson.terjemahan_by_page === 'object'
      ? (rawJson.terjemahan_by_page as Record<string, string>)
      : null;

  const halaman: TafsirPageSection[] =
    rawHalaman.length > 0
      ? rawHalaman.map((item: Record<string, unknown>, idx: number) => {
          const turathPageKey = String(Number(item.turath_page) || idx + 1);
          const bundledMalay =
            (typeof item.terjemahan_melayu === 'string' && item.terjemahan_melayu.trim()) ||
            (terjByPage && typeof terjByPage[turathPageKey] === 'string' && terjByPage[turathPageKey].trim()) ||
            '';
          return {
            id: String(item.id || `${catalogBook.id}-sec-${idx + 1}`),
            jilid: parseSafeJilid(item.jilid),
            muka_surat: Number(item.muka_surat) || idx + 1,
            bab_id: String(item.bab_id || `${catalogBook.id}-bab-${idx + 1}`),
            tajuk: String(item.tajuk || catalogBook.nama_arab),
            sub_tajuk: item.sub_tajuk ? String(item.sub_tajuk) : undefined,
            tajuk_melayu: item.tajuk_melayu ? String(item.tajuk_melayu) : undefined,
            teks_arab: String(item.teks_arab || ''),
            nota_kaki: item.nota_kaki ? String(item.nota_kaki) : undefined,
            terjemahan_melayu: bundledMalay || undefined,
            sumber_halaman: item.sumber_halaman ? String(item.sumber_halaman) : undefined,
          };
        })
      : rawEntries.map((entry: Record<string, unknown>, idx: number) => {
          const rawVolStr = String(entry.vol || entry.jilid || '1').replace(/[^\d]/g, '');
          return {
            id: String(entry.id || `${catalogBook.id}-sec-${idx + 1}`),
            jilid: rawVolStr !== '' ? parseInt(rawVolStr, 10) : 1,
            muka_surat: Number(entry.shamelaPage || entry.halaman) || idx + 1,
            bab_id: String(entry.chapterId || `${catalogBook.id}-bab-${idx + 1}`),
            tajuk: String(
              entry.bab || entry.chapterTitleAr || entry.topicAr || catalogBook.nama_arab
            ),
            tajuk_melayu: entry.chapterTitleMs ? String(entry.chapterTitleMs) : undefined,
            teks_arab: String(entry.matanArab || entry.arabicText || ''),
            nota_kaki:
              entry.notaKakiArab || entry.footnotesAr
                ? String(entry.notaKakiArab || entry.footnotesAr)
                : undefined,
            terjemahan_melayu:
              entry.terjemahanMelayu || entry.malayTranslation
                ? String(entry.terjemahanMelayu || entry.malayTranslation)
                : undefined,
          };
        });

  const senarai_tajuk: TafsirTocItem[] =
    rawToc.length > 0
      ? rawToc.map((t: Record<string, unknown>, idx: number) => {
          const rawLevel = Number(t.level) || 1;
          const level: 1 | 2 | 3 = rawLevel === 2 ? 2 : rawLevel >= 3 ? 3 : 1;
          return {
            id: String(t.id || `${catalogBook.id}-toc-${idx + 1}`),
            tajuk: String(t.tajuk || catalogBook.nama_arab),
            tajuk_melayu: t.tajuk_melayu ? String(t.tajuk_melayu) : undefined,
            level,
            jilid: parseSafeJilid(t.jilid),
            muka_surat: Number(t.muka_surat) || idx + 1,
            section_id: String(
              t.section_id || halaman[idx]?.id || halaman[0]?.id || `${catalogBook.id}-sec-1`
            ),
          };
        })
      : rawIndeks.map((b: Record<string, unknown>, idx: number) => ({
          id: String(b.id || `${catalogBook.id}-toc-${idx + 1}`),
          tajuk: String(b.bab || b.titleAr || catalogBook.nama_arab),
          tajuk_melayu: b.titleMs ? String(b.titleMs) : undefined,
          level: 1,
          jilid: Number(b.jilid) || 1,
          muka_surat: Number(b.startPage || b.halamanMula) || idx + 1,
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

export function TafsirModule({
  selectedBookId: externalBookId,
  onSelectBook: onExternalSelectBook,
}: TafsirModuleProps) {
  const [shelfSearchQuery, setShelfSearchQuery] = useState('');

  // Active selected book ID (null when on the 5-book shelf)
  const [selectedBookId, setSelectedBookId] = useState<string | null>(() => {
    if (
      externalBookId &&
      SENARAI_5_KITAB_TAFSIR.some((b) => b.id === externalBookId)
    ) {
      return externalBookId;
    }
    return null;
  });

  useEffect(() => {
    if (
      externalBookId &&
      SENARAI_5_KITAB_TAFSIR.some((b) => b.id === externalBookId)
    ) {
      setSelectedBookId(externalBookId);
    } else {
      setSelectedBookId(null);
    }
  }, [externalBookId]);

  const handleSelectBookId = useCallback(
    (id: string | null) => {
      setSelectedBookId(id);
      onExternalSelectBook(id);
    },
    [onExternalSelectBook]
  );

  // Lazy-loaded JSON payload state
  const [bookPayload, setBookPayload] = useState<TafsirBookJsonPayload | null>(null);
  const [isLoadingBook, setIsLoadingBook] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Translation cache state (IndexedDB + live Kaedah Mustakim)
  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, TafsirTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  // Session memory cache for lazy-loaded book JSONs
  const loadedBooksMemoryCacheRef = useRef<Record<string, TafsirBookJsonPayload>>({});

  const selectedCatalogBook = useMemo(
    () => SENARAI_5_KITAB_TAFSIR.find((b) => b.id === selectedBookId) || null,
    [selectedBookId]
  );

  const shelfItems = useMemo<ReferenceBookCardItem[]>(() => {
    const q = shelfSearchQuery.trim().toLowerCase();
    return SENARAI_5_KITAB_TAFSIR.filter((b) => {
      if (!q) return true;
      return (
        b.nama_melayu.toLowerCase().includes(q) ||
        b.nama_arab.toLowerCase().includes(q) ||
        b.pengarang.toLowerCase().includes(q) ||
        b.kategori.toLowerCase().includes(q)
      );
    }).map((book) => ({
      id: book.id,
      urutan: book.urutan,
      title: book.nama_melayu,
      titleArab: book.nama_arab,
      subtitle: `${book.pengarang} (${book.tahun_wafat})`,
      metaText: `${book.kategori} · ${book.sumber_utama}`,
      themeIndex: book.urutan - 1,
    }));
  }, [shelfSearchQuery]);

  // Lazy load JSON only when a Tafsir book is selected by the user
  const lazyLoadBookData = useCallback(async (catalogBook: TafsirCatalogBook) => {
    setIsLoadingBook(true);
    setLoadError(null);

    try {
      const cachedMapPromise = getAllCachedTafsirTranslationsForBook(catalogBook.id);

      let payload = loadedBooksMemoryCacheRef.current[catalogBook.id];
      if (!payload) {
        const rawJson = await fetchShardedBookJson<Record<string, unknown>>(
          catalogBook.sumber_json
        );
        payload = normalizeTafsirBookPayload(catalogBook, rawJson);
        loadedBooksMemoryCacheRef.current[catalogBook.id] = payload;
      }

      const cachedTranslations = await cachedMapPromise;
      const mergedTranslations: Record<string, TafsirTranslationStateItem> = {
        ...cachedTranslations,
      };
      for (const page of payload.halaman) {
        if (!page.terjemahan_melayu) continue;
        const key = buildTafsirTranslationCacheKey(catalogBook.id, page.jilid, page.muka_surat);
        if (!mergedTranslations[key]) {
          mergedTranslations[key] = {
            cacheKey: key,
            bookId: catalogBook.id,
            jilid: page.jilid,
            muka_surat: page.muka_surat,
            tajuk_arab: page.tajuk,
            tajuk_melayu: page.tajuk_melayu || '',
            terjemahan_melayu: page.terjemahan_melayu,
            nota_kaki_melayu: '',
            kaedah: 'Kaedah Mustakim',
            updatedAt: 0,
            status_sumber: 'cache',
          };
        }
      }
      setTranslationsByKey(mergedTranslations);
      setBookPayload(payload);
      void registerAndScanModuleBookPages({
        moduleId: 'tafsir',
        bookId: catalogBook.id,
        kitabNama: catalogBook.nama_melayu,
        pages: payload.halaman,
        translationsByKey: mergedTranslations,
      });
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Ralat tidak dijangka semasa memuatkan data JSON kitab Tafsir.'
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
      if (detail?.moduleId && detail.moduleId !== 'tafsir') return;
      if (detail?.bookId && detail.bookId !== selectedCatalogBook.id) return;
      void getAllCachedTafsirTranslationsForBook(selectedCatalogBook.id).then((cached) => {
        setTranslationsByKey((prev) => ({
          ...prev,
          ...cached,
        }));
      });
    };
    window.addEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
    return () => window.removeEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
  }, [selectedCatalogBook]);

  // Trigger Kaedah Mustakim translation (or load from IndexedDB) for a specific page/section
  const handleTranslatePage = useCallback(
    async (page: TurathReaderPageSection, forceRefresh = false) => {
      if (!bookPayload) return;
      const cacheKey = buildTafsirTranslationCacheKey(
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
        const item = await translateTafsirPageWithMustakim({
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
  // VIEW 1: RAK 5 KITAB TAFSIR AL-QURAN (when no book is selected)
  // ============================================================================
  if (!selectedBookId || !selectedCatalogBook) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <section className="rounded-2xl border border-[#CFE4D8] bg-[#FAFDFB] p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#E2F1E8] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E2F1E8] text-[#285940]">
                <BookOpen className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#183627]">
                  Rak 5 Kitab Tafsir Al-Quran
                </h2>
                <p className="text-sm text-[#4B6B5A]">
                  Pilih mana-mana kitab pada rak untuk membuka pembaca kitab berterusan ala turath.io dengan terjemahan On-Demand Kaedah Mustakim & cache IndexedDB.
                </p>
              </div>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#4B6B5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={shelfSearchQuery}
                onChange={(e) => setShelfSearchQuery(e.target.value)}
                placeholder="Cari daripada 5 kitab tafsir..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D]"
              />
            </div>
          </div>

          <ReferenceBookShelfGrid
            books={shelfItems}
            activeBookId={selectedBookId}
            onSelectBook={(id: string) => handleSelectBookId(id)}
            columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
          />
        </section>
      </div>
    );
  }

  // ============================================================================
  // VIEW 2: TURATH.IO CONTINUOUS FULL-BLEED BOOK READER
  // ============================================================================
  return (
    <TurathContinuousBookReader
      backButtonLabel="Rak 5 Kitab Tafsir"
      onBackToShelf={() => handleSelectBookId(null)}
      bookMeta={selectedCatalogBook}
      pages={bookPayload?.halaman || []}
      tocItems={bookPayload?.senarai_tajuk || []}
      isLoading={isLoadingBook}
      loadError={loadError}
      onRetryLoad={() => void lazyLoadBookData(selectedCatalogBook)}
      buildCacheKey={buildTafsirTranslationCacheKey}
      translationsByKey={translationsByKey}
      translatingKeys={translatingKeys}
      translationErrors={translationErrors}
      onTranslatePage={handleTranslatePage}
    />
  );
}

export default TafsirModule;
