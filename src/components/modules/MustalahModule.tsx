import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import {
  type DarjatBookJsonPayload,
  type DarjatCatalogBook,
  type DarjatPageSection,
  type DarjatTocItem,
  SENARAI_4_KITAB_TAKHRIJ,
  SENARAI_5_KITAB_MUSTALAH,
  SENARAI_KITAB_DARJAT,
} from '../../data/darjatBookCatalog';
import type { HadithGradeKey } from '../../data/hadithGradingRefData';
import type { Hadith, Kitab, PinpointTarget } from '../../types/hadith';
import {
  buildDarjatTranslationCacheKey,
  type DarjatTranslationStateItem,
  getAllCachedDarjatTranslationsForBook,
  syncBundledDarjatTranslationsToDb,
  translateDarjatPageWithMustakim,
} from '../../utils/darjatTranslationDb';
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

export interface MustalahModuleProps {
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
  selectedBookId?: string;
  onSelectBook?: (bookId: string) => void;
  onFilterGradeInSearch?: (gradeKey: HadithGradeKey) => void;
  onOpenPerawi?: (rijalId: string) => void;
  onOpenKitabHadith?: (kitabId: string) => void;
  onJumpToHadith?: (kitabId: string, hadithId: string) => void;
  onOpenQuranRef?: (surahNum: number, ayahNum?: number) => void;
  onOpenAsbab?: (kitabId?: string) => void;
  onOpenTauhid?: (bookId?: string) => void;
  onOpenMazhab?: (mazhabId?: string) => void;
  onOpenPinpoint?: (target: PinpointTarget) => void;
  onOpenBahasa?: () => void;
  onOpenTafsir?: (bookId?: string) => void;
  onOpenHadisDaifBook?: (bookId?: string) => void;
}

function parseSafeJilid(val: unknown): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (trimmed === '0') return 0;
    const match = trimmed.match(/\d+/);
    if (match) return Number(match[0]);
  }
  return 1;
}

function normalizeDarjatBookPayload(
  catalogBook: DarjatCatalogBook,
  rawJson: Record<string, unknown>
): DarjatBookJsonPayload {
  const rawHalaman = Array.isArray(rawJson.halaman) ? rawJson.halaman : [];
  const rawEntries = Array.isArray(rawJson.entries) ? rawJson.entries : [];
  const rawToc = Array.isArray(rawJson.senarai_tajuk) ? rawJson.senarai_tajuk : [];
  const rawIndeks = Array.isArray(rawJson.indeksBab) ? rawJson.indeksBab : [];

  const terjByPage =
    rawJson.terjemahan_by_page && typeof rawJson.terjemahan_by_page === 'object'
      ? (rawJson.terjemahan_by_page as Record<string, string>)
      : null;

  const halaman: DarjatPageSection[] =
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
      : rawEntries.map((entry: Record<string, unknown>, idx: number) => ({
          id: String(entry.id || `${catalogBook.id}-sec-${idx + 1}`),
          jilid: parseSafeJilid(entry.vol ?? entry.jilid),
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
        }));

  const senarai_tajuk: DarjatTocItem[] =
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
          jilid: parseSafeJilid(b.jilid),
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

export function MustalahModule({
  selectedBookId: externalBookId,
  onSelectBook: onExternalSelectBook,
}: MustalahModuleProps) {
  const [shelfSearchQuery, setShelfSearchQuery] = useState('');

  // Active selected book ID (null when on the shelves)
  const [selectedBookId, setSelectedBookId] = useState<string | null>(() => {
    if (
      externalBookId &&
      externalBookId !== 'semua-kitab' &&
      SENARAI_KITAB_DARJAT.some((b) => b.id === externalBookId)
    ) {
      return externalBookId;
    }
    return null;
  });

  useEffect(() => {
    if (externalBookId !== undefined) {
      if (
        !externalBookId ||
        externalBookId === 'semua-kitab' ||
        !SENARAI_KITAB_DARJAT.some((b) => b.id === externalBookId)
      ) {
        setSelectedBookId(null);
      } else {
        setSelectedBookId(externalBookId);
      }
    }
  }, [externalBookId]);

  const handleSelectBookId = useCallback(
    (id: string | null) => {
      setSelectedBookId(id);
      onExternalSelectBook?.(id ?? 'semua-kitab');
    },
    [onExternalSelectBook]
  );

  // Lazy-loaded JSON payload state
  const [bookPayload, setBookPayload] = useState<DarjatBookJsonPayload | null>(null);
  const [isLoadingBook, setIsLoadingBook] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Translation cache state (IndexedDB + live Kaedah Mustakim)
  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, DarjatTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  // Session memory cache for lazy-loaded book JSONs
  const loadedBooksMemoryCacheRef = useRef<Record<string, DarjatBookJsonPayload>>({});

  const selectedCatalogBook = useMemo(
    () => SENARAI_KITAB_DARJAT.find((b) => b.id === selectedBookId) || null,
    [selectedBookId]
  );

  const filterShelfBooks = useCallback(
    (list: DarjatCatalogBook[]): ReferenceBookCardItem[] => {
      const q = shelfSearchQuery.trim().toLowerCase();
      return list
        .filter((b) => {
          if (!q) return true;
          return (
            b.nama_melayu.toLowerCase().includes(q) ||
            b.nama_arab.toLowerCase().includes(q) ||
            b.pengarang.toLowerCase().includes(q) ||
            b.kategori.toLowerCase().includes(q)
          );
        })
        .map((book) => ({
          id: book.id,
          urutan: book.urutan_rak,
          title: book.nama_melayu,
          titleArab: book.nama_arab,
          subtitle: `${book.pengarang} (${book.tahun_wafat})`,
          metaText: `${book.kategori} · ${book.sumber_utama}`,
          themeIndex: book.urutan - 1,
        }));
    },
    [shelfSearchQuery]
  );

  const shelfItemsMustalah = useMemo(
    () => filterShelfBooks(SENARAI_5_KITAB_MUSTALAH),
    [filterShelfBooks]
  );

  const shelfItemsTakhrij = useMemo(
    () => filterShelfBooks(SENARAI_4_KITAB_TAKHRIJ),
    [filterShelfBooks]
  );

  // Lazy load JSON only when a Darjat book is selected by the user
  const lazyLoadBookData = useCallback(async (catalogBook: DarjatCatalogBook) => {
    setIsLoadingBook(true);
    setLoadError(null);

    try {
      const cachedMapPromise = getAllCachedDarjatTranslationsForBook(catalogBook.id);

      let payload = loadedBooksMemoryCacheRef.current[catalogBook.id];
      if (!payload) {
        const rawJson = await fetchShardedBookJson<Record<string, unknown>>(
          catalogBook.sumber_json
        );
        payload = normalizeDarjatBookPayload(catalogBook, rawJson);
        loadedBooksMemoryCacheRef.current[catalogBook.id] = payload;
      }

      const cachedTranslations = await cachedMapPromise;
      const mergedTranslations: Record<string, DarjatTranslationStateItem> = {
        ...cachedTranslations,
      };
      const bundledRecords: DarjatTranslationStateItem[] = [];
      for (const page of payload.halaman) {
        if (!page.terjemahan_melayu) continue;
        const key = buildDarjatTranslationCacheKey(catalogBook.id, page.jilid, page.muka_surat);
        const rec: DarjatTranslationStateItem = {
          cacheKey: key,
          bookId: catalogBook.id,
          jilid: page.jilid,
          muka_surat: page.muka_surat,
          tajuk_arab: page.tajuk,
          tajuk_melayu: page.tajuk_melayu || '',
          terjemahan_melayu: page.terjemahan_melayu,
          nota_kaki_melayu: '',
          kaedah: 'Terjemahan Kitab (BM)',
          updatedAt: 0,
          status_sumber: 'cache',
        };
        bundledRecords.push(rec);
        if (!mergedTranslations[key]) {
          mergedTranslations[key] = rec;
        }
      }
      if (bundledRecords.length > 0) {
        void syncBundledDarjatTranslationsToDb(
          bundledRecords,
          new Set(Object.keys(cachedTranslations))
        );
      }
      setTranslationsByKey(mergedTranslations);
      setBookPayload(payload);
      void registerAndScanModuleBookPages({
        moduleId: 'darjat',
        bookId: catalogBook.id,
        kitabNama: catalogBook.nama_melayu,
        pages: payload.halaman,
        translationsByKey: mergedTranslations,
      });
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Ralat tidak dijangka semasa memuatkan data JSON kitab Darjat Hadis.'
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
      if (detail?.moduleId && detail.moduleId !== 'darjat') return;
      if (detail?.bookId && detail.bookId !== selectedCatalogBook.id) return;
      void getAllCachedDarjatTranslationsForBook(selectedCatalogBook.id).then((cached) => {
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
      const cacheKey = buildDarjatTranslationCacheKey(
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
        const item = await translateDarjatPageWithMustakim({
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
  // VIEW 1: TWO SHELVES — RAK 5 KITAB INDUK MUSTALAH & RAK 4 KITAB INDUK TAKHRIJ
  // ============================================================================
  if (!selectedBookId || !selectedCatalogBook) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div className="bg-[#EEF7F2] border border-[#CFE4D8] rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#183627]">
              Koleksi Kitab Induk Mustalah al-Hadith & Takhrij
            </h2>
            <p className="text-sm text-[#4B6B5A]">
              Pilih mana-mana kitab pada Rak 5 Kitab Induk Mustalah al-Hadith atau Rak 4 Kitab Induk Takhrij untuk membuka pembaca kitab berterusan ala turath.io.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#4B6B5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={shelfSearchQuery}
              onChange={(e) => setShelfSearchQuery(e.target.value)}
              placeholder="Cari kitab Mustalah atau Takhrij..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D]"
            />
          </div>
        </div>

        {/* RAK 1: Rak 5 Kitab Induk Mustalah al-Hadith */}
        <section className="rounded-2xl border border-[#CFE4D8] bg-[#FAFDFB] p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2F1E8] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E2F1E8] text-[#285940]">
                <BookOpen className="h-4.5 w-4.5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#183627]">
                  Rak 5 Kitab Induk Mustalah al-Hadith
                </h3>
                <p className="text-sm text-[#4B6B5A]">
                  5 Kitab Asas Ilmu Mustalah & Ulum al-Hadith (Sumber utama: turath.io)
                </p>
              </div>
            </div>
          </div>

          <ReferenceBookShelfGrid
            books={shelfItemsMustalah}
            activeBookId={selectedBookId}
            onSelectBook={(id: string) => handleSelectBookId(id)}
            columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
          />
        </section>

        {/* RAK 2: Rak 4 Kitab Induk Takhrij */}
        <section className="rounded-2xl border border-[#CFE4D8] bg-[#FAFDFB] p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2F1E8] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E2F1E8] text-[#285940]">
                <BookOpen className="h-4.5 w-4.5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#183627]">
                  Rak 4 Kitab Induk Takhrij
                </h3>
                <p className="text-sm text-[#4B6B5A]">
                  4 Kitab Induk Takhrij Hadis Fiqah, Zawa’id & Penilaian Darjat (turath.io / shamela.ws)
                </p>
              </div>
            </div>
          </div>

          <ReferenceBookShelfGrid
            books={shelfItemsTakhrij}
            activeBookId={selectedBookId}
            onSelectBook={(id: string) => handleSelectBookId(id)}
            columnsClass="grid-cols-2 sm:grid-cols-2 md:grid-cols-4"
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
      backButtonLabel="Rak Kitab Darjat"
      onBackToShelf={() => handleSelectBookId(null)}
      bookMeta={selectedCatalogBook}
      pages={bookPayload?.halaman || []}
      tocItems={bookPayload?.senarai_tajuk || []}
      isLoading={isLoadingBook}
      loadError={loadError}
      onRetryLoad={() => void lazyLoadBookData(selectedCatalogBook)}
      buildCacheKey={buildDarjatTranslationCacheKey}
      translationsByKey={translationsByKey}
      translatingKeys={translatingKeys}
      translationErrors={translationErrors}
      onTranslatePage={handleTranslatePage}
    />
  );
}

export default MustalahModule;
