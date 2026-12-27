import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import {
  MUSTALAH_BOOKS_FULL_DATA,
  type HadithGradeKey,
  type MustalahReferenceBook,
} from '../../data/hadithGradingRefData';
import {
  buildStructuredDaifEntryHadith,
  DAIF_MAUDU_CORPUS_META,
  loadDaifBookCorpus,
  type DaifBookCorpusPayload,
  type DaifBookHadithEntry,
} from '../../data/daifMauduCorpusLoader';
import type { Hadith, Kitab, PinpointTarget } from '../../types/hadith';
import {
  buildHadisDaifTranslationCacheKey,
  getAllCachedHadisDaifTranslationsForBook,
  type HadisDaifTranslationStateItem,
  syncBundledHadisDaifTranslationsToDb,
  translateHadisDaifPageWithMustakim,
} from '../../utils/hadisDaifTranslationDb';
import { MODULE_TRANSLATIONS_UPDATED_EVENT } from '../../utils/crossModuleTranslationSync';
import { registerAndScanModuleBookPages } from '../../utils/translationQueueEngine';
import { ModuleHadithCard } from '../ModuleHadithCard';
import { MUSTALAH_BOOK_SANAD_NARRATORS } from '../MustalahBookDetailCard';
import {
  ReferenceBookShelfGrid,
  type ReferenceBookCardItem,
} from '../ReferenceBookCard3D';
import {
  TurathContinuousBookReader,
  type TurathReaderBookMeta,
  type TurathReaderPageSection,
  type TurathReaderTocItem,
} from '../turath/TurathContinuousBookReader';

export interface HadisDaifMauduModuleProps {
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
  onOpenMustalahBook?: (bookId: string) => void;
  onOpenTafsir?: (bookId?: string) => void;
}

interface NormalizedDaifBookPayload {
  bookMeta: TurathReaderBookMeta;
  pages: TurathReaderPageSection[];
  tocItems: TurathReaderTocItem[];
  entryBySectionId: Record<string, DaifBookHadithEntry>;
  initialTranslations: Record<string, HadisDaifTranslationStateItem>;
}

function parseJilidNumber(volStr?: string): number {
  if (!volStr) return 1;
  const match = String(volStr).match(/\d+/);
  return match ? Math.max(1, Number(match[0])) : 1;
}

function buildDaifReaderMeta(book: MustalahReferenceBook): TurathReaderBookMeta {
  const corpusMeta = DAIF_MAUDU_CORPUS_META[book.id];
  const shortTitle = book.judulRingkas || book.judul.split('—')[0].trim();
  const shamelaId = corpusMeta?.shamelaId || 0;
  return {
    id: book.id,
    nama_arab: book.judulArab,
    nama_melayu: shortTitle,
    pengarang: book.pengarang,
    tahun_wafat: book.tahunWafat,
    kategori: book.groupLabel,
    sumber_json: corpusMeta?.jsonPath || `/data/daif/${book.id}.json`,
    sumber_utama: shamelaId > 0 ? `Turath.io / Shamela #${shamelaId}` : 'Turath.io / Maktabah Shamela',
    pautan_sumber: {
      turath: shamelaId > 0 ? `https://app.turath.io/book/${shamelaId}` : 'https://app.turath.io/',
      shamela: corpusMeta?.shamelaUrl || 'https://shamela.ws/',
      archive: 'https://archive.org/',
      islamweb: corpusMeta?.islamwebUrl || 'https://www.islamweb.net/en/ebooks',
    },
  };
}

function normalizeDaifBookPayload(
  book: MustalahReferenceBook,
  rawPayload: DaifBookCorpusPayload
): NormalizedDaifBookPayload {
  const bookMeta = buildDaifReaderMeta(book);
  const rawHadiths = Array.isArray(rawPayload.hadiths) ? rawPayload.hadiths : [];

  const pages: TurathReaderPageSection[] = [];
  const entryBySectionId: Record<string, DaifBookHadithEntry> = {};
  const initialTranslations: Record<string, HadisDaifTranslationStateItem> = {};
  const usedPageNumbersByJilid: Record<number, Set<number>> = {};

  const tocItems: TurathReaderTocItem[] = [];
  const seenChapters = new Set<string>();

  rawHadiths.forEach((entry, idx) => {
    const jilid = parseJilidNumber(entry.vol);
    if (!usedPageNumbersByJilid[jilid]) {
      usedPageNumbersByJilid[jilid] = new Set<number>();
    }
    let mukaSurat = Number(entry.shamelaPage) || entry.n || idx + 1;
    while (usedPageNumbersByJilid[jilid].has(mukaSurat)) {
      mukaSurat += 1;
    }
    usedPageNumbersByJilid[jilid].add(mukaSurat);

    const sectionId = `${book.id}-sec-${entry.n || idx + 1}`;
    const chapterTitle = (entry.bab || book.judulArab).trim();

    const arabicParts = [entry.matanArab, entry.hukumArab ? `الحكم: ${entry.hukumArab}` : '']
      .map((s) => s.trim())
      .filter(Boolean);
    const footnoteParts = [
      entry.takhrijArab && entry.takhrijArab !== entry.matanArab ? entry.takhrijArab : '',
      entry.vol ? `المصدر: ${entry.vol}` : '',
    ]
      .map((s) => s.trim())
      .filter(Boolean);

    const bundledMalay = entry.terjemahanMelayu?.trim() || '';
    const page: TurathReaderPageSection = {
      id: sectionId,
      jilid,
      muka_surat: mukaSurat,
      bab_id: `${book.id}-bab-${idx + 1}`,
      tajuk: chapterTitle,
      teks_arab: arabicParts.join('\n\n'),
      terjemahan_melayu: bundledMalay || undefined,
      nota_kaki: footnoteParts.length > 0 ? footnoteParts.join('\n') : undefined,
      sumber_halaman: bookMeta.pautan_sumber.turath,
    };

    pages.push(page);
    entryBySectionId[sectionId] = {
      ...entry,
      shamelaPage: mukaSurat,
    };

    if (!seenChapters.has(chapterTitle)) {
      seenChapters.add(chapterTitle);
      tocItems.push({
        id: `${book.id}-toc-${tocItems.length + 1}`,
        tajuk: chapterTitle,
        level: 1,
        jilid,
        muka_surat: mukaSurat,
        section_id: sectionId,
      });
    }

    if (bundledMalay) {
      const cacheKey = buildHadisDaifTranslationCacheKey(book.id, jilid, mukaSurat);
      if (!initialTranslations[cacheKey]) {
        initialTranslations[cacheKey] = {
          cacheKey,
          bookId: book.id,
          jilid,
          muka_surat: mukaSurat,
          tajuk_arab: chapterTitle,
          tajuk_melayu: chapterTitle,
          terjemahan_melayu: bundledMalay,
          nota_kaki_melayu: `Darjat: ${entry.grade} · ${entry.hukumArab || ''}`,
          kaedah: 'Terjemahan Kitab (BM)',
          updatedAt: 0,
          status_sumber: 'cache',
        };
      }
    }
  });

  if (tocItems.length === 0 && pages.length > 0) {
    pages.slice(0, 60).forEach((p, idx) => {
      tocItems.push({
        id: `${book.id}-toc-${idx + 1}`,
        tajuk: p.tajuk,
        level: 1,
        jilid: p.jilid,
        muka_surat: p.muka_surat,
        section_id: p.id,
      });
    });
  }

  return {
    bookMeta,
    pages,
    tocItems,
    entryBySectionId,
    initialTranslations,
  };
}

export function HadisDaifMauduModule({
  hadithList = [],
  kitabMap = {},
  selectedBookId: externalBookId,
  onSelectBook: onExternalSelectBook,
  onFilterGradeInSearch,
  onOpenPerawi,
  onOpenKitabHadith,
  onJumpToHadith,
  onOpenQuranRef,
  onOpenAsbab,
  onOpenTauhid,
  onOpenMazhab,
  onOpenPinpoint,
  onOpenBahasa,
  onOpenTafsir,
}: HadisDaifMauduModuleProps) {
  const [shelfSearchQuery, setShelfSearchQuery] = useState('');

  // Active selected book ID (null when on the 5-book shelf)
  const [selectedBookId, setSelectedBookId] = useState<string | null>(
    externalBookId && externalBookId !== 'semua-kitab' ? externalBookId : null
  );

  // Pop-out modal state for "Buka Analisis Sanad, Kritikan Matan, Afdaliyyah & 8 Pautan Silang"
  const [activeAnalysisPopup, setActiveAnalysisPopup] = useState<{
    page: TurathReaderPageSection;
    entry: DaifBookHadithEntry;
  } | null>(null);

  useEffect(() => {
    if (externalBookId !== undefined) {
      if (!externalBookId || externalBookId === 'semua-kitab') {
        setSelectedBookId(null);
      } else {
        setSelectedBookId(externalBookId);
      }
    }
  }, [externalBookId]);

  // Close pop-out on Escape key
  useEffect(() => {
    if (!activeAnalysisPopup) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveAnalysisPopup(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeAnalysisPopup]);

  const handleSelectBookId = useCallback(
    (id: string | null) => {
      setSelectedBookId(id);
      setActiveAnalysisPopup(null);
      onExternalSelectBook?.(id ?? 'semua-kitab');
    },
    [onExternalSelectBook]
  );

  const booksDaifMaudu = useMemo(
    () => MUSTALAH_BOOKS_FULL_DATA.filter((b) => b.group === 'hadis-daif-maudu'),
    []
  );

  const selectedBook = useMemo(
    () => booksDaifMaudu.find((b) => b.id === selectedBookId) || null,
    [booksDaifMaudu, selectedBookId]
  );

  const filteredBooks = useMemo(() => {
    const q = shelfSearchQuery.trim().toLowerCase();
    if (!q) return booksDaifMaudu;
    return booksDaifMaudu.filter(
      (b) =>
        b.judul.toLowerCase().includes(q) ||
        b.judulArab.toLowerCase().includes(q) ||
        b.pengarang.toLowerCase().includes(q)
    );
  }, [booksDaifMaudu, shelfSearchQuery]);

  const shelfItems = useMemo<ReferenceBookCardItem[]>(
    () =>
      filteredBooks.map((b) => {
        const daifMeta = DAIF_MAUDU_CORPUS_META[b.id];
        return {
          id: b.id,
          urutan: b.urutan,
          title: b.judul.split('—')[0].trim(),
          titleArab: b.judulArab,
          subtitle: `${b.pengarang} (${b.tahunWafat})`,
          metaText: daifMeta
            ? `${daifMeta.totalCount.toLocaleString('ms-MY')} hadis · Saringan Da’if/Maudu’`
            : `${b.senaraiBab.length} bab · Matan Arab`,
          themeIndex: b.urutan - 1,
        };
      }),
    [filteredBooks]
  );

  // Lazy-loaded JSON payload state
  const [bookPayload, setBookPayload] = useState<NormalizedDaifBookPayload | null>(null);
  const [isLoadingBook, setIsLoadingBook] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Translation cache state (IndexedDB + live Kaedah Mustakim)
  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, HadisDaifTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  const loadedBooksMemoryCacheRef = useRef<Record<string, NormalizedDaifBookPayload>>({});

  const lazyLoadBookData = useCallback(async (book: MustalahReferenceBook) => {
    setIsLoadingBook(true);
    setLoadError(null);

    try {
      const cachedMapPromise = getAllCachedHadisDaifTranslationsForBook(book.id);

      let payload = loadedBooksMemoryCacheRef.current[book.id];
      if (!payload) {
        const rawCorpus = await loadDaifBookCorpus(book.id);
        payload = normalizeDaifBookPayload(book, rawCorpus);
        loadedBooksMemoryCacheRef.current[book.id] = payload;
      }

      const cachedTranslations = await cachedMapPromise;
      const bundledList = Object.values(payload.initialTranslations);
      if (bundledList.length > 0) {
        void syncBundledHadisDaifTranslationsToDb(
          bundledList,
          new Set(Object.keys(cachedTranslations))
        );
      }
      const mergedTranslations = {
        ...payload.initialTranslations,
        ...cachedTranslations,
      };
      setTranslationsByKey(mergedTranslations);
      setBookPayload(payload);
      void registerAndScanModuleBookPages({
        moduleId: 'hadis-daif',
        bookId: book.id,
        kitabNama: book.judul,
        pages: payload.pages,
        translationsByKey: mergedTranslations,
      });
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Ralat tidak dijangka semasa memuatkan data JSON kitab Hadis Da’if & Maudu’.'
      );
      setBookPayload(null);
    } finally {
      setIsLoadingBook(false);
    }
  }, []);

  useEffect(() => {
    if (!selectedBook) {
      setBookPayload(null);
      setLoadError(null);
      setActiveAnalysisPopup(null);
      return;
    }
    void lazyLoadBookData(selectedBook);
  }, [selectedBook, lazyLoadBookData]);

  useEffect(() => {
    if (!selectedBook || !bookPayload) return;
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ moduleId?: string; bookId?: string }>).detail;
      if (detail?.moduleId && detail.moduleId !== 'hadis-daif') return;
      if (detail?.bookId && detail.bookId !== selectedBook.id) return;
      void getAllCachedHadisDaifTranslationsForBook(selectedBook.id).then((cached) => {
        setTranslationsByKey({
          ...bookPayload.initialTranslations,
          ...cached,
        });
      });
    };
    window.addEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
    return () => window.removeEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
  }, [selectedBook, bookPayload]);

  const handleTranslatePage = useCallback(
    async (page: TurathReaderPageSection, forceRefresh = false) => {
      if (!bookPayload) return;
      const cacheKey = buildHadisDaifTranslationCacheKey(
        bookPayload.bookMeta.id,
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
        const item = await translateHadisDaifPageWithMustakim({
          bookId: bookPayload.bookMeta.id,
          bookTitleMs: bookPayload.bookMeta.nama_melayu,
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

  const narratorIds = useMemo(
    () =>
      selectedBook
        ? (MUSTALAH_BOOK_SANAD_NARRATORS[selectedBook.id] ?? []).map((n) => n.id)
        : [],
    [selectedBook]
  );

  // ============================================================================
  // VIEW 1: 5-BOOK HADIS DA'IF & MAUDU' SHELF (when no book is selected)
  // ============================================================================
  if (!selectedBookId || !selectedBook) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-[#EEF7F2] border border-[#CFE4D8] rounded-2xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#183627]">
                Koleksi 5 Kitab Induk Hadis Da’if &amp; Maudu’ serta Fadail Amal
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
                placeholder="Cari daripada 5 kitab hadis da’if..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D]"
              />
            </div>
          </div>
        </div>

        <ReferenceBookShelfGrid
          books={shelfItems}
          activeBookId={selectedBookId}
          onSelectBook={(id: string) => handleSelectBookId(id)}
          columnsClass="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
        />
      </div>
    );
  }

  const readerMeta = bookPayload?.bookMeta || buildDaifReaderMeta(selectedBook);

  // ============================================================================
  // VIEW 2: TURATH.IO CONTINUOUS FULL-BLEED BOOK READER + POP-OUT ANALYSIS MODAL
  // ============================================================================
  return (
    <>
      <TurathContinuousBookReader
        backButtonLabel="Rak 5 Kitab Hadis Da’if"
        onBackToShelf={() => handleSelectBookId(null)}
        bookMeta={readerMeta}
        pages={bookPayload?.pages || []}
        tocItems={bookPayload?.tocItems || []}
        isLoading={isLoadingBook}
        loadError={loadError}
        onRetryLoad={() => void lazyLoadBookData(selectedBook)}
        buildCacheKey={buildHadisDaifTranslationCacheKey}
        translationsByKey={translationsByKey}
        translatingKeys={translatingKeys}
        translationErrors={translationErrors}
        onTranslatePage={handleTranslatePage}
        renderPageFooterAction={(page) => {
          const entry = bookPayload?.entryBySectionId[page.id];
          if (!entry) return null;
          return (
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => setActiveAnalysisPopup({ page, entry })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3.5 py-2 text-sm font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#4E8F6C] shrink-0" />
                <span>
                  Buka Analisis Sanad, Kritikan Matan, Afdaliyyah &amp; 8 Pautan Silang
                </span>
              </button>
            </div>
          );
        }}
      />

      {/* Pop-Out Modal for "Buka Analisis Sanad, Kritikan Matan, Afdaliyyah & 8 Pautan Silang" */}
      {activeAnalysisPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183627]/55 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setActiveAnalysisPopup(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Analisis Sanad, Kritikan Matan, Afdaliyyah dan 8 Pautan Silang"
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#F7FBF8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pop-Out Modal Header with ❌ Close Button */}
            <div className="flex items-center justify-between gap-3 border-b border-[#CFE4D8] bg-[#EEF7F2] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#285940]">
                  Analisis Sanad, Kritikan Matan, Afdaliyyah &amp; 8 Pautan Silang
                </p>
                <h3 className="truncate text-[15px] sm:text-[15px] font-bold text-[#183627]">
                  {readerMeta.nama_melayu} · Halaman {activeAnalysisPopup.page.jilid} /{' '}
                  {activeAnalysisPopup.page.muka_surat}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveAnalysisPopup(null)}
                aria-label="Tutup pop-out analisis"
                title="Tutup pop-out"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#CFE4D8] bg-white text-sm font-bold text-[#183627] transition-colors hover:bg-[#FDECEC] hover:border-red-300"
              >
                <span aria-hidden="true">❌</span>
              </button>
            </div>

            {/* Pop-Out Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <ModuleHadithCard
                data={buildStructuredDaifEntryHadith(
                  selectedBook,
                  activeAnalysisPopup.entry,
                  narratorIds,
                  hadithList,
                  kitabMap
                )}
                onOpenPerawi={(rijalId) => {
                  setActiveAnalysisPopup(null);
                  onOpenPerawi?.(rijalId);
                }}
                onOpenPinpoint={(target) => {
                  setActiveAnalysisPopup(null);
                  onOpenPinpoint?.(target);
                }}
                onJumpToHadith={(kId, hId) => {
                  setActiveAnalysisPopup(null);
                  onJumpToHadith?.(kId, hId);
                }}
                onOpenKitab={(kId) => {
                  setActiveAnalysisPopup(null);
                  onOpenKitabHadith?.(kId);
                }}
                onOpenQuranRef={(sNum, aNum) => {
                  setActiveAnalysisPopup(null);
                  onOpenQuranRef?.(sNum, aNum);
                }}
                onOpenAsbab={(aId) => {
                  setActiveAnalysisPopup(null);
                  onOpenAsbab?.(aId);
                }}
                onOpenTauhid={() => {
                  setActiveAnalysisPopup(null);
                  onOpenTauhid?.();
                }}
                onOpenMazhab={(mId) => {
                  setActiveAnalysisPopup(null);
                  onOpenMazhab?.(mId);
                }}
                onOpenDarjat={(gKey) => {
                  setActiveAnalysisPopup(null);
                  onFilterGradeInSearch?.(gKey);
                }}
                onOpenBahasa={() => {
                  setActiveAnalysisPopup(null);
                  onOpenBahasa?.();
                }}
                onOpenTafsir={(bId) => {
                  setActiveAnalysisPopup(null);
                  onOpenTafsir?.(bId);
                }}
                onOpenHadisDaif={(bId) => {
                  setActiveAnalysisPopup(null);
                  if (bId) handleSelectBookId(bId);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default HadisDaifMauduModule;
