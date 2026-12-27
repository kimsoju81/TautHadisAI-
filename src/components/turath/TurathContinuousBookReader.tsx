import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Database,
  ExternalLink,
  Languages,
  ListTree,
  Loader2,
  MoreHorizontal,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { translateArabicHeadingMustakim } from '../../utils/kaedahMustakimEngine';
import { MazhabTocDrawer } from '../mazhab/MazhabTocDrawer';

export type TurathDisplayMode = 'arab-sahaja' | 'melayu-sahaja' | 'dwi-bahasa';

export interface TurathReaderPageSection {
  id: string;
  jilid: number;
  muka_surat: number;
  turath_page?: number;
  bab_id: string;
  tajuk: string;
  sub_tajuk?: string;
  tajuk_melayu?: string;
  teks_arab: string;
  terjemahan_melayu?: string;
  nota_kaki?: string;
  sumber_halaman?: string;
}

export interface TurathReaderTocItem {
  id: string;
  tajuk: string;
  tajuk_melayu?: string;
  level: 1 | 2 | 3;
  jilid: number;
  muka_surat: number;
  section_id: string;
}

export interface TurathReaderTranslationItem {
  key?: string;
  cacheKey?: string;
  bookId: string;
  jilid: number;
  muka_surat: number;
  tajuk_arab: string;
  tajuk_melayu?: string;
  terjemahan_melayu: string;
  nota_kaki_melayu?: string;
  status_sumber: 'cache' | 'baru' | 'baru_dijana';
  updatedAt?: number;
}

export interface TurathReaderBookMeta {
  id: string;
  nama_arab: string;
  nama_melayu: string;
  pengarang: string;
  tahun_wafat: string;
  kategori: string;
  sumber_json: string;
  sumber_utama: string;
  pautan_sumber: {
    turath: string;
    shamela: string;
    archive: string;
    islamweb: string;
  };
}

export interface TurathContinuousBookReaderProps {
  backButtonLabel: string;
  onBackToShelf: () => void;
  bookMeta: TurathReaderBookMeta;
  pages: TurathReaderPageSection[];
  tocItems: TurathReaderTocItem[];
  isLoading: boolean;
  loadError: string | null;
  onRetryLoad: () => void;
  buildCacheKey: (bookId: string, jilid: number, mukaSurat: number) => string;
  translationsByKey: Record<string, TurathReaderTranslationItem>;
  translatingKeys: Record<string, boolean>;
  translationErrors: Record<string, string>;
  onTranslatePage: (page: TurathReaderPageSection, forceRefresh?: boolean) => Promise<void> | void;
  renderPageFooterAction?: (page: TurathReaderPageSection, index: number) => React.ReactNode;
}

export const TurathContinuousBookReader: React.FC<TurathContinuousBookReaderProps> = ({
  backButtonLabel,
  onBackToShelf,
  bookMeta,
  pages,
  tocItems,
  isLoading,
  loadError,
  onRetryLoad,
  buildCacheKey,
  translationsByKey,
  translatingKeys,
  translationErrors,
  onTranslatePage,
  renderPageFooterAction,
}) => {
  const [displayMode, setDisplayMode] = useState<TurathDisplayMode>('dwi-bahasa');
  const [selectedJilid, setSelectedJilid] = useState<number | 'all'>('all');
  const [isTocOpen, setIsTocOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1280 : false
  );
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [openPageMenuId, setOpenPageMenuId] = useState<string | null>(null);
  const [copiedPageId, setCopiedPageId] = useState<string | null>(null);

  // In-book text search bar state
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [inBookSearchQuery, setInBookSearchQuery] = useState<string>('');

  const sectionElementRefs = useRef<Record<string, HTMLElement | null>>({});
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const pendingJumpSectionIdRef = useRef<string | null>(null);
  const autoStartAppliedKeyRef = useRef<string>('');

  // Reset active state when book changes
  useEffect(() => {
    pendingJumpSectionIdRef.current = null;
    autoStartAppliedKeyRef.current = '';
    setSelectedJilid('all');
    setOpenPageMenuId(null);
    setInBookSearchQuery('');
    if (pages.length > 0) {
      setActiveSectionId(pages[0].id);
    } else {
      setActiveSectionId('');
    }
  }, [bookMeta.id, pages]);

  // Distinct volumes in current book
  const availableVolumes = useMemo(() => {
    const set = new Set<number>();
    for (const p of pages) {
      set.add(p.jilid);
    }
    return Array.from(set).sort((a, b) => a - b);
  }, [pages]);

  // Pages filtered by volume
  const visiblePages = useMemo(() => {
    if (selectedJilid === 'all') return pages;
    return pages.filter((p) => p.jilid === selectedJilid);
  }, [pages, selectedJilid]);

  // Detect books whose Malay translation begins after modern Arabic Muqaddimah Tahqiq (editor foreword)
  // e.g. Muqaddimah Ibn al-Salah (p.145), Al-Talkhis al-Habir (p.110), Al-Bidayah (p.97), Al-Waraqat (p.53), Al-Targhib (p.34), Sirah Ibn Hisham (p.24)
  const firstTranslatedMainStartIdx = useMemo(() => {
    if (visiblePages.length === 0) return 0;
    const hasTranslationAt = (p: TurathReaderPageSection): boolean => {
      if (p.terjemahan_melayu && p.terjemahan_melayu.trim().length > 0) return true;
      const key = buildCacheKey(bookMeta.id, p.jilid, p.muka_surat);
      return Boolean(translationsByKey[key]?.terjemahan_melayu?.trim());
    };
    if (hasTranslationAt(visiblePages[0])) return 0;
    let firstIdx = -1;
    let translatedCount = 0;
    for (let i = 1; i < visiblePages.length; i++) {
      if (hasTranslationAt(visiblePages[i])) {
        if (firstIdx === -1) firstIdx = i;
        translatedCount += 1;
      }
    }
    if (firstIdx > 0 && translatedCount >= 15) {
      return firstIdx;
    }
    return 0;
  }, [visiblePages, bookMeta.id, buildCacheKey, translationsByKey]);

  // Progressive continuous windowing for large books (> 80 pages) so 1,800+ or 10,000+ page books render with zero lag
  const WINDOW_BATCH = 60;
  const [renderWindow, setRenderWindow] = useState<{ start: number; end: number }>({
    start: 0,
    end: WINDOW_BATCH,
  });

  useEffect(() => {
    const pendingId = pendingJumpSectionIdRef.current;
    if (pendingId) {
      const targetIdx = visiblePages.findIndex((p) => p.id === pendingId);
      if (targetIdx >= 0) {
        pendingJumpSectionIdRef.current = null;
        if (visiblePages.length > WINDOW_BATCH) {
          setRenderWindow({
            start: Math.max(0, targetIdx - 20),
            end: Math.min(visiblePages.length, targetIdx + 40),
          });
        } else {
          setRenderWindow({ start: 0, end: visiblePages.length });
        }
        setActiveSectionId(pendingId);
        window.setTimeout(() => {
          const el = sectionElementRefs.current[pendingId];
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
        return;
      }
    }

    const startKey = `${bookMeta.id}::${selectedJilid}::${visiblePages.length}::${firstTranslatedMainStartIdx}`;
    if (
      firstTranslatedMainStartIdx > 0 &&
      visiblePages.length > WINDOW_BATCH &&
      autoStartAppliedKeyRef.current !== startKey
    ) {
      autoStartAppliedKeyRef.current = startKey;
      setRenderWindow({
        start: firstTranslatedMainStartIdx,
        end: Math.min(visiblePages.length, firstTranslatedMainStartIdx + WINDOW_BATCH),
      });
      const targetPage = visiblePages[firstTranslatedMainStartIdx];
      if (targetPage) {
        setActiveSectionId(targetPage.id);
      }
      return;
    }

    if (autoStartAppliedKeyRef.current === startKey && firstTranslatedMainStartIdx > 0) {
      return;
    }

    setRenderWindow({
      start: 0,
      end: Math.min(visiblePages.length || WINDOW_BATCH, WINDOW_BATCH),
    });
  }, [bookMeta.id, selectedJilid, visiblePages, firstTranslatedMainStartIdx]);

  const windowedPages = useMemo(() => {
    if (visiblePages.length <= WINDOW_BATCH) {
      return visiblePages.map((page, idx) => ({ page, globalIdx: idx }));
    }
    const safeStart = Math.max(0, Math.min(renderWindow.start, visiblePages.length - 1));
    const safeEnd = Math.max(safeStart + 1, Math.min(renderWindow.end, visiblePages.length));
    return visiblePages
      .slice(safeStart, safeEnd)
      .map((page, i) => ({ page, globalIdx: safeStart + i }));
  }, [visiblePages, renderWindow]);

  // Resolve per-section translation: live/IndexedDB user overrides (updatedAt > 0) win;
  // otherwise prefer exact per-section bundled terjemahan_melayu so sections sharing a printed
  // page number (e.g. Tafsir al-Jalalayn ayah-level sections) each display their own translation.
  const resolvePageTranslation = useCallback(
    (page: TurathReaderPageSection | null): TurathReaderTranslationItem | null => {
      if (!page) return null;
      const key = buildCacheKey(bookMeta.id, page.jilid, page.muka_surat);
      const cached = translationsByKey[key] || null;
      const bundledText = (page.terjemahan_melayu || '').trim();
      if (cached && (cached.updatedAt ?? 0) > 0 && cached.terjemahan_melayu?.trim()) {
        return cached;
      }
      if (bundledText) {
        return {
          cacheKey: key,
          bookId: bookMeta.id,
          jilid: page.jilid,
          muka_surat: page.muka_surat,
          tajuk_arab: page.tajuk,
          tajuk_melayu: page.tajuk_melayu || cached?.tajuk_melayu || '',
          terjemahan_melayu: bundledText,
          nota_kaki_melayu: cached?.nota_kaki_melayu || '',
          status_sumber: 'cache',
          updatedAt: 0,
        };
      }
      return cached;
    },
    [bookMeta.id, buildCacheKey, translationsByKey]
  );

  // Map of section_id -> whether translated in IndexedDB or bundled
  const translatedSectionsMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const p of pages) {
      if (p.terjemahan_melayu?.trim()) {
        map[p.id] = true;
        continue;
      }
      const key = buildCacheKey(bookMeta.id, p.jilid, p.muka_surat);
      if (translationsByKey[key]?.terjemahan_melayu) {
        map[p.id] = true;
      }
    }
    return map;
  }, [pages, bookMeta.id, buildCacheKey, translationsByKey]);

  // Active page object and index
  const activePageIndex = useMemo(() => {
    if (visiblePages.length === 0) return 0;
    const idx = visiblePages.findIndex((p) => p.id === activeSectionId);
    return idx >= 0 ? idx : 0;
  }, [visiblePages, activeSectionId]);

  const activePage = visiblePages[activePageIndex] || visiblePages[0] || null;

  // Auto-expand continuous window as activePageIndex approaches window edges during scrolling
  useEffect(() => {
    if (visiblePages.length <= WINDOW_BATCH) return;
    setRenderWindow((prev) => {
      let nextStart = prev.start;
      let nextEnd = prev.end;
      if (activePageIndex >= prev.end - 12 && prev.end < visiblePages.length) {
        nextEnd = Math.min(visiblePages.length, prev.end + WINDOW_BATCH);
      }
      if (
        activePageIndex <= prev.start + 8 &&
        prev.start > 0 &&
        !(firstTranslatedMainStartIdx > 0 && prev.start === firstTranslatedMainStartIdx && activePageIndex >= prev.start)
      ) {
        nextStart = Math.max(0, prev.start - WINDOW_BATCH);
      }
      if (nextStart === prev.start && nextEnd === prev.end) return prev;
      return { start: nextStart, end: nextEnd };
    });
  }, [activePageIndex, visiblePages.length, firstTranslatedMainStartIdx]);

  // In-book search matches (fast scan without per-page translation overhead for 10,000+ page books)
  const searchMatches = useMemo(() => {
    const q = inBookSearchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: TurathReaderPageSection[] = [];
    for (const p of visiblePages) {
      const trans = resolvePageTranslation(p);
      const headingMs = trans?.tajuk_melayu || p.tajuk_melayu || '';
      if (
        p.tajuk.toLowerCase().includes(q) ||
        p.teks_arab.toLowerCase().includes(q) ||
        (headingMs && headingMs.toLowerCase().includes(q)) ||
        (trans?.terjemahan_melayu || '').toLowerCase().includes(q) ||
        String(p.muka_surat) === q
      ) {
        results.push(p);
        if (results.length >= 60) break;
      }
    }
    return results;
  }, [inBookSearchQuery, visiblePages, resolvePageTranslation]);

  // Close per-page (•••) menu when clicking outside
  useEffect(() => {
    if (!openPageMenuId) return;
    const handleClickOutside = () => setOpenPageMenuId(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, [openPageMenuId]);

  // Track active section during vertical scroll to update sticky chapter sub-header & bottom scrubber
  useEffect(() => {
    if (windowedPages.length === 0) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const secId = entry.target.getAttribute('data-section-id');
            if (secId) {
              setActiveSectionId(secId);
              break;
            }
          }
        }
      },
      {
        root: null,
        rootMargin: '-12% 0px -72% 0px',
        threshold: 0.01,
      }
    );

    for (const { page } of windowedPages) {
      const el = sectionElementRefs.current[page.id];
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [windowedPages]);

  // Smooth jump to a specific section
  const handleJumpToSection = useCallback(
    (sectionId: string) => {
      const targetPage = pages.find((p) => p.id === sectionId);
      const needsVolumeReset = Boolean(
        targetPage && selectedJilid !== 'all' && targetPage.jilid !== selectedJilid
      );

      if (needsVolumeReset) {
        pendingJumpSectionIdRef.current = sectionId;
        setSelectedJilid('all');
        return;
      }

      const targetIdx = visiblePages.findIndex((p) => p.id === sectionId);
      if (targetIdx >= 0 && visiblePages.length > WINDOW_BATCH) {
        setRenderWindow({
          start: Math.max(0, targetIdx - 20),
          end: Math.min(visiblePages.length, targetIdx + 40),
        });
      }

      setActiveSectionId(sectionId);

      window.setTimeout(() => {
        const el = sectionElementRefs.current[sectionId];
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50);
    },
    [pages, visiblePages, selectedJilid]
  );

  // Scrubber slider change handler
  const handleScrubberChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const nextIdx = Number(e.target.value);
      const targetPage = visiblePages[nextIdx];
      if (!targetPage) return;
      if (visiblePages.length > WINDOW_BATCH) {
        setRenderWindow({
          start: Math.max(0, nextIdx - 20),
          end: Math.min(visiblePages.length, nextIdx + 40),
        });
      }
      setActiveSectionId(targetPage.id);
      window.setTimeout(() => {
        const el = sectionElementRefs.current[targetPage.id];
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 20);
    },
    [visiblePages]
  );

  // Translate currently active page from bottom bar
  const handleTranslateActivePage = useCallback(
    (forceRefresh = false) => {
      if (!activePage) return;
      void onTranslatePage(activePage, forceRefresh);
    },
    [activePage, onTranslatePage]
  );

  // Copy page text to clipboard
  const handleCopyPage = useCallback(
    async (page: TurathReaderPageSection, translationRecord: TurathReaderTranslationItem | null) => {
      const parts = [
        `${bookMeta.nama_arab} (${bookMeta.nama_melayu})`,
        `${page.tajuk} — [${page.jilid} / ${page.muka_surat}]`,
        '',
        page.teks_arab,
      ];
      if (translationRecord?.terjemahan_melayu) {
        parts.push('', '--- Terjemahan Bahasa Melayu (Kaedah Mustakim) ---', translationRecord.terjemahan_melayu);
      }
      try {
        await navigator.clipboard.writeText(parts.join('\n'));
        setCopiedPageId(page.id);
        setTimeout(() => {
          setCopiedPageId((prev) => (prev === page.id ? null : prev));
        }, 2000);
      } catch {
        // Ignore clipboard errors in restricted environments
      }
    },
    [bookMeta.nama_arab, bookMeta.nama_melayu]
  );

  const activeCacheKey = activePage
    ? buildCacheKey(bookMeta.id, activePage.jilid, activePage.muka_surat)
    : '';
  const activeTranslationRecord = resolvePageTranslation(activePage);
  const isActivePageTranslating = activeCacheKey ? Boolean(translatingKeys[activeCacheKey]) : false;

  const activeChapterMalay = activePage
    ? activeTranslationRecord?.tajuk_melayu ||
      activePage.tajuk_melayu ||
      translateArabicHeadingMustakim(activePage.tajuk, '')
    : '';

  const totalCachedCount = Object.keys(translatedSectionsMap).length;

  return (
    <div className="w-full min-h-screen bg-[#F7FBF8] text-[#183627] flex flex-col relative pb-20">
      {/* =====================================================================
          1. STICKY TOP HEADER + STICKY CHAPTER SUB-HEADER (Turath.io style)
         ===================================================================== */}
      <div className="sticky top-0 z-30 w-full bg-[#F1F8F4]/95 backdrop-blur-md border-b border-[#CFE4D8]">
        {/* Top Row: Compact Book Navigation Bar (Book Name & Author + Open TOC Button) */}
        <div className="w-full px-3 sm:px-6 h-12 flex items-center justify-between gap-3">
          {/* Left: Back to Shelf + Book Title & Author */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackToShelf}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#E4F2EA] hover:bg-[#D5E9DE] text-[#183627] text-sm font-semibold transition-colors shrink-0"
              title={backButtonLabel}
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#285940]" />
              <span className="hidden sm:inline">{backButtonLabel}</span>
            </button>

            <div className="h-4 w-px bg-[#CFE4D8] shrink-0" aria-hidden="true" />

            <div className="flex items-baseline gap-2 min-w-0 truncate">
              <span
                className="font-arabic text-base sm:text-lg font-bold text-[#183627] shrink-0"
                dir="rtl"
              >
                {bookMeta.nama_arab}
              </span>
              <span className="text-sm sm:text-sm font-bold text-[#183627] truncate">
                {bookMeta.nama_melayu}
              </span>
              <span className="hidden md:inline text-sm text-[#4B6B5A] truncate">
                · {bookMeta.pengarang} ({bookMeta.tahun_wafat})
              </span>
            </div>
          </div>

          {/* Right: Jilid selector (if multi-volume), Source link, Search & Open TOC Button */}
          <div className="flex items-center gap-1.5 shrink-0">
            {availableVolumes.length > 1 && availableVolumes.length <= 6 && (
              <div className="hidden sm:flex items-center gap-1 mr-1">
                <button
                  type="button"
                  onClick={() => setSelectedJilid('all')}
                  className={`px-2 py-1 rounded text-[13px] font-semibold transition-colors ${
                    selectedJilid === 'all'
                      ? 'bg-[#285940] text-white'
                      : 'text-[#285940] hover:bg-[#E2F1E8]'
                  }`}
                >
                  Semua Jilid
                </button>
                {availableVolumes.map((vol) => (
                  <button
                    key={vol}
                    type="button"
                    onClick={() => setSelectedJilid(vol)}
                    className={`px-2 py-1 rounded text-[13px] font-semibold tabular-nums transition-colors ${
                      selectedJilid === vol
                        ? 'bg-[#285940] text-white'
                        : 'text-[#285940] hover:bg-[#E2F1E8]'
                    }`}
                  >
                    {vol === 0 ? 'مقدمة' : `ج ${vol}`}
                  </button>
                ))}
              </div>
            )}
            {availableVolumes.length > 6 && (
              <select
                value={selectedJilid === 'all' ? 'all' : String(selectedJilid)}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedJilid(val === 'all' ? 'all' : Number(val));
                }}
                aria-label="Pilih Jilid"
                className="hidden sm:block mr-1 px-2 py-1 rounded-lg border border-[#CFE4D8] bg-[#FAFDFB] text-[#183627] text-[13px] font-semibold focus:outline-none focus:border-[#285940]"
              >
                <option value="all">Semua Jilid ({availableVolumes.length})</option>
                {availableVolumes.map((vol) => (
                  <option key={vol} value={String(vol)}>
                    {vol === 0 ? 'Muqaddimah (المقدمة)' : `Jilid ${vol} (ج ${vol})`}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={() => {
                setIsSearchOpen((prev) => {
                  const next = !prev;
                  if (next) {
                    setTimeout(() => searchInputRef.current?.focus(), 50);
                  }
                  return next;
                });
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                isSearchOpen
                  ? 'bg-[#285940] text-white'
                  : 'bg-[#E4F2EA] hover:bg-[#D5E9DE] text-[#183627]'
              }`}
              title="Cari dalam kitab"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Cari</span>
            </button>

            <button
              type="button"
              onClick={() => setIsTocOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                isTocOpen
                  ? 'bg-[#183627] text-white'
                  : 'bg-[#E4F2EA] hover:bg-[#D5E9DE] text-[#183627]'
              }`}
              title="Buka atau tutup Daftar Isi (TOC)"
            >
              <ListTree className="w-3.5 h-3.5" />
              <span>Daftar Isi</span>
            </button>
          </div>
        </div>

        {/* Sticky Sub-Header: Current Active Chapter Title (auto-updated on scroll) */}
        <div className="w-full px-3 sm:px-6 py-1.5 bg-[#EAF4EE]/95 border-t border-[#D8EAE0] flex items-center justify-between gap-3 text-sm">
          <button
            type="button"
            onClick={() => setIsTocOpen((prev) => !prev)}
            className="flex items-center gap-2 min-w-0 text-left group"
            title="Klik untuk membuka Daftar Isi (TOC)"
          >
            <span className="text-[13px] font-semibold text-[#285940] shrink-0">
              Bab Semasa:
            </span>
            {activePage ? (
              <div className="flex items-baseline gap-2 min-w-0 truncate">
                <span
                  className="font-arabic text-base sm:text-base font-bold text-[#183627] group-hover:text-[#285940] truncate"
                  dir="rtl"
                >
                  {activePage.tajuk}
                </span>
                {displayMode !== 'arab-sahaja' && activeChapterMalay && (
                  <span className="hidden sm:inline text-sm text-[#315442] truncate">
                    — {activeChapterMalay}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-sm text-[#4B6B5A]">Memuatkan bab...</span>
            )}
          </button>

          <div className="flex items-center gap-3 shrink-0 text-[13px] text-[#315442] tabular-nums">
            {activePage && (
              <span className="font-semibold text-[#183627]">
                {activePage.jilid === 0 ? 'Muq.' : activePage.jilid} / {activePage.muka_surat}
              </span>
            )}
            <span className="hidden sm:inline text-[#6B8A7A]">·</span>
            <a
              href={bookMeta.pautan_sumber.turath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-[#285940] hover:underline font-medium"
              title="Buka rujukan asal di turath.io"
            >
              <span>{bookMeta.sumber_utama}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Collapsible In-Book Quick Search Bar */}
        {isSearchOpen && (
          <div className="w-full px-3 sm:px-6 py-2 bg-[#F7FBF8] border-t border-[#CFE4D8]">
            <div className="max-w-3xl mx-auto space-y-2">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-[#4B6B5A] absolute left-3 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={inBookSearchQuery}
                  onChange={(e) => setInBookSearchQuery(e.target.value)}
                  placeholder="Cari kalimah Arab, terjemahan Melayu, atau nombor halaman..."
                  className="w-full pl-9 pr-8 py-1.5 text-sm rounded-lg bg-white border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D]"
                />
                {inBookSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setInBookSearchQuery('')}
                    className="absolute right-2.5 text-[#4B6B5A] hover:text-[#183627]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {inBookSearchQuery.trim() && (
                <div className="max-h-48 overflow-y-auto divide-y divide-[#E2F1E8] bg-white rounded-lg border border-[#CFE4D8]">
                  {searchMatches.length === 0 ? (
                    <div className="p-3 text-center text-sm text-[#4B6B5A]">
                      Tiada padanan ditemui untuk &ldquo;{inBookSearchQuery}&rdquo;.
                    </div>
                  ) : (
                    searchMatches.map((match) => (
                      <button
                        key={match.id}
                        type="button"
                        onClick={() => {
                          handleJumpToSection(match.id);
                          setIsSearchOpen(false);
                        }}
                        className="w-full px-3 py-2 text-left hover:bg-[#EEF7F2] flex items-center justify-between gap-3 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="font-arabic text-base font-bold text-[#183627] truncate" dir="rtl">
                            {match.tajuk}
                          </p>
                          <p className="font-arabic text-base text-[#4B6B5A] truncate" dir="rtl">
                            {match.teks_arab.slice(0, 140)}...
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-[#285940] tabular-nums shrink-0">
                          {match.jilid} / {match.muka_surat}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          2. FULL-BLEED CONTINUOUS READING CANVAS + COLLAPSIBLE RIGHT TOC DRAWER
         ===================================================================== */}
      <div className="flex-1 w-full flex items-stretch relative">
        {/* Main Flat Full-Bleed Continuous Reading Flow */}
        <div className="flex-1 min-w-0 w-full bg-[#F7FBF8]">
          {/* Loading State */}
          {isLoading && (
            <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-3">
              <Loader2 className="w-7 h-7 text-[#2F6E4D] animate-spin mx-auto" />
              <p className="text-sm font-semibold text-[#183627]">
                Memuatkan teks kitab...
              </p>
            </div>
          )}

          {/* Error State */}
          {!isLoading && loadError && (
            <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-3">
              <AlertCircle className="w-7 h-7 text-red-600 mx-auto" />
              <h3 className="text-[15px] font-bold text-[#183627]">
                Gagal Memuatkan Kandungan Kitab
              </h3>
              <p className="text-sm text-[#4B6B5A]">{loadError}</p>
              <button
                type="button"
                onClick={onRetryLoad}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#285940] text-white text-sm font-semibold hover:bg-[#183627] transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Muat Semula</span>
              </button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !loadError && visiblePages.length === 0 && (
            <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-2">
              <BookOpen className="w-7 h-7 text-[#4B6B5A] mx-auto opacity-70" />
              <p className="text-sm font-semibold text-[#183627]">
                Tiada halaman ditemui untuk pilihan jilid ini.
              </p>
            </div>
          )}

          {/* Continuous Book Sheet (Zero cards, zero shadows, continuous flow) */}
          {!isLoading && !loadError && visiblePages.length > 0 && (
            <div
              className={`mx-auto px-4 sm:px-8 lg:px-12 pt-6 pb-16 ${
                displayMode === 'dwi-bahasa' ? 'max-w-5xl' : 'max-w-3xl'
              }`}
            >
              {visiblePages.length > WINDOW_BATCH && renderWindow.start > 0 && (
                <div className="mb-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                  {firstTranslatedMainStartIdx > 0 &&
                    renderWindow.start === firstTranslatedMainStartIdx && (
                      <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-[#EEF7F2] border border-[#CFE4D8] text-xs sm:text-sm text-[#244A36]">
                        <span>
                          Dibuka terus pada teks utama berterjemah (Halaman{' '}
                          {visiblePages[firstTranslatedMainStartIdx]?.muka_surat ??
                            firstTranslatedMainStartIdx + 1}
                          ; {firstTranslatedMainStartIdx} halaman awal ialah Muqaddimah Tahqiq Arab).
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setRenderWindow({
                              start: 0,
                              end: Math.min(visiblePages.length, WINDOW_BATCH),
                            });
                            if (visiblePages[0]) {
                              setActiveSectionId(visiblePages[0].id);
                            }
                          }}
                          className="underline font-semibold text-[#183627] hover:text-[#2F6E4D]"
                        >
                          Lihat Halaman 1
                        </button>
                      </div>
                    )}
                  <button
                    type="button"
                    onClick={() =>
                      setRenderWindow((prev) => ({
                        start: Math.max(0, prev.start - WINDOW_BATCH),
                        end: prev.end,
                      }))
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E4F2EA] hover:bg-[#D5E9DE] text-[#183627] text-sm font-semibold border border-[#CFE4D8] transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>
                      Muat Halaman Sebelumnya ({renderWindow.start} halaman di atas)
                    </span>
                  </button>
                </div>
              )}

              {windowedPages.map(({ page, globalIdx: idx }) => {
                const cacheKey = buildCacheKey(bookMeta.id, page.jilid, page.muka_surat);
                const translationRecord = resolvePageTranslation(page);
                const isTranslating = Boolean(translatingKeys[cacheKey]);
                const translationError = translationErrors[cacheKey] || null;

                // Show chapter title inside the continuous stream only when the chapter changes
                const prevPage = idx > 0 ? visiblePages[idx - 1] : null;
                const isNewChapter = !prevPage || prevPage.tajuk !== page.tajuk;

                const headingMalay =
                  translationRecord?.tajuk_melayu ||
                  page.tajuk_melayu ||
                  translateArabicHeadingMustakim(page.tajuk, '');

                const arabicParagraphs = page.teks_arab
                  .split(/\n+/)
                  .map((p) => p.trim())
                  .filter(Boolean);

                const malayParagraphs = (translationRecord?.terjemahan_melayu || '')
                  .split(/\n+/)
                  .map((p) => p.trim())
                  .filter(Boolean);

                const isMenuOpen = openPageMenuId === page.id;
                const isCopied = copiedPageId === page.id;

                return (
                  <section
                    key={page.id}
                    ref={(el) => {
                      sectionElementRefs.current[page.id] = el;
                    }}
                    data-section-id={page.id}
                    id={page.id}
                    className="scroll-mt-24"
                  >
                    {/* Minimalist Turath.io Page Divider BEFORE page (for idx > 0) */}
                    {idx > 0 && (
                      <div className="relative flex items-center gap-3 my-6 select-none">
                        <div className="flex-1 h-px bg-[#CFE4D8]" />
                        <div className="inline-flex items-center gap-2 text-sm font-medium text-[#4B6B5A] tabular-nums">
                          <span>
                            {page.jilid === 0 ? 'Muq.' : page.jilid} / {page.muka_surat}
                          </span>
                          {translationRecord && (
                            <span
                              className="text-xs text-[#285940] font-semibold"
                              title={
                                translationRecord.status_sumber === 'cache'
                                  ? 'Terjemahan tersedia dalam cache IndexedDB'
                                  : 'Terjemahan baru dijana'
                              }
                            >
                              · Terjemahan
                            </span>
                          )}
                        </div>
                        <div className="flex-1 h-px bg-[#CFE4D8]" />

                        {/* Small (•••) Page Options Button on the side */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenPageMenuId((prev) => (prev === page.id ? null : page.id));
                            }}
                            className="p-1 rounded hover:bg-[#E2F1E8] text-[#4B6B5A] hover:text-[#183627] transition-colors"
                            title={`Pilihan Halaman ${page.jilid} / ${page.muka_surat}`}
                            aria-label={`Pilihan Halaman ${page.jilid} / ${page.muka_surat}`}
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>

                          {isMenuOpen && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 top-7 z-30 w-60 rounded-xl bg-white border border-[#CFE4D8] shadow-lg py-1.5 text-sm text-[#183627]"
                            >
                              <div className="px-3 py-1.5 border-b border-[#E2F1E8] flex items-center justify-between text-[13px] text-[#4B6B5A]">
                                <span className="font-semibold text-[#183627] tabular-nums">
                                  {page.jilid === 0 ? 'Muqaddimah' : `Jilid ${page.jilid}`} · Halaman {page.muka_surat}
                                </span>
                                {translationRecord && (
                                  <span className="inline-flex items-center gap-1 text-[#285940] font-medium">
                                    {translationRecord.status_sumber === 'cache' ? (
                                      <>
                                        <Database className="w-3 h-3" />
                                        <span>IndexedDB</span>
                                      </>
                                    ) : (
                                      <>
                                        <Sparkles className="w-3 h-3" />
                                        <span>Baru</span>
                                      </>
                                    )}
                                  </span>
                                )}
                              </div>

                              <button
                                type="button"
                                disabled={isTranslating}
                                onClick={() => {
                                  setOpenPageMenuId(null);
                                  void onTranslatePage(page, Boolean(translationRecord));
                                }}
                                className="w-full px-3 py-2 text-left hover:bg-[#EEF7F2] flex items-center gap-2 font-medium text-[#183627] disabled:opacity-50"
                              >
                                {isTranslating ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#285940]" />
                                ) : translationRecord ? (
                                  <RefreshCw className="w-3.5 h-3.5 text-[#285940]" />
                                ) : (
                                  <Languages className="w-3.5 h-3.5 text-[#285940]" />
                                )}
                                <span>
                                  {translationRecord
                                    ? 'Terjemah Semula Halaman Ini'
                                    : 'Terjemah Halaman Ini'}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setOpenPageMenuId(null);
                                  void handleCopyPage(page, translationRecord);
                                }}
                                className="w-full px-3 py-2 text-left hover:bg-[#EEF7F2] flex items-center gap-2 font-medium text-[#183627]"
                              >
                                {isCopied ? (
                                  <Check className="w-3.5 h-3.5 text-[#285940]" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5 text-[#285940]" />
                                )}
                                <span>{isCopied ? 'Teks Disalin' : 'Salin Teks Halaman'}</span>
                              </button>

                              <a
                                href={
                                  page.sumber_halaman && page.sumber_halaman.startsWith('http')
                                    ? page.sumber_halaman
                                    : bookMeta.pautan_sumber.turath
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setOpenPageMenuId(null)}
                                className="w-full px-3 py-2 text-left hover:bg-[#EEF7F2] flex items-center gap-2 font-medium text-[#285940]"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Buka Halaman di {bookMeta.sumber_utama}</span>
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* First Page Top Minimalist Page Marker (idx === 0) */}
                    {idx === 0 && (
                      <div className="relative flex items-center gap-3 mb-5 select-none">
                        <div className="flex-1 h-px bg-[#CFE4D8]" />
                        <div className="inline-flex items-center gap-2 text-sm font-medium text-[#4B6B5A] tabular-nums">
                          <span>
                            {page.jilid === 0 ? 'Muq.' : page.jilid} / {page.muka_surat}
                          </span>
                          {translationRecord && (
                            <span className="text-xs text-[#285940] font-semibold">
                              · Terjemahan
                            </span>
                          )}
                        </div>
                        <div className="flex-1 h-px bg-[#CFE4D8]" />

                        <div className="relative">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenPageMenuId((prev) => (prev === page.id ? null : page.id));
                            }}
                            className="p-1 rounded hover:bg-[#E2F1E8] text-[#4B6B5A] hover:text-[#183627] transition-colors"
                            title={`Pilihan Halaman ${page.jilid} / ${page.muka_surat}`}
                            aria-label={`Pilihan Halaman ${page.jilid} / ${page.muka_surat}`}
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>

                          {isMenuOpen && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 top-7 z-30 w-60 rounded-xl bg-white border border-[#CFE4D8] shadow-lg py-1.5 text-sm text-[#183627]"
                            >
                              <div className="px-3 py-1.5 border-b border-[#E2F1E8] flex items-center justify-between text-[13px] text-[#4B6B5A]">
                                <span className="font-semibold text-[#183627] tabular-nums">
                                  {page.jilid === 0 ? 'Muqaddimah' : `Jilid ${page.jilid}`} · Halaman {page.muka_surat}
                                </span>
                                {translationRecord && (
                                  <span className="inline-flex items-center gap-1 text-[#285940] font-medium">
                                    {translationRecord.status_sumber === 'cache' ? (
                                      <>
                                        <Database className="w-3 h-3" />
                                        <span>IndexedDB</span>
                                      </>
                                    ) : (
                                      <>
                                        <Sparkles className="w-3 h-3" />
                                        <span>Baru</span>
                                      </>
                                    )}
                                  </span>
                                )}
                              </div>

                              <button
                                type="button"
                                disabled={isTranslating}
                                onClick={() => {
                                  setOpenPageMenuId(null);
                                  void onTranslatePage(page, Boolean(translationRecord));
                                }}
                                className="w-full px-3 py-2 text-left hover:bg-[#EEF7F2] flex items-center gap-2 font-medium text-[#183627] disabled:opacity-50"
                              >
                                {isTranslating ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#285940]" />
                                ) : translationRecord ? (
                                  <RefreshCw className="w-3.5 h-3.5 text-[#285940]" />
                                ) : (
                                  <Languages className="w-3.5 h-3.5 text-[#285940]" />
                                )}
                                <span>
                                  {translationRecord
                                    ? 'Terjemah Semula Halaman Ini'
                                    : 'Terjemah Halaman Ini'}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setOpenPageMenuId(null);
                                  void handleCopyPage(page, translationRecord);
                                }}
                                className="w-full px-3 py-2 text-left hover:bg-[#EEF7F2] flex items-center gap-2 font-medium text-[#183627]"
                              >
                                {isCopied ? (
                                  <Check className="w-3.5 h-3.5 text-[#285940]" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5 text-[#285940]" />
                                )}
                                <span>{isCopied ? 'Teks Disalin' : 'Salin Teks Halaman'}</span>
                              </button>

                              <a
                                href={
                                  page.sumber_halaman && page.sumber_halaman.startsWith('http')
                                    ? page.sumber_halaman
                                    : bookMeta.pautan_sumber.turath
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setOpenPageMenuId(null)}
                                className="w-full px-3 py-2 text-left hover:bg-[#EEF7F2] flex items-center gap-2 font-medium text-[#285940]"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Buka Halaman di {bookMeta.sumber_utama}</span>
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Inline Chapter Heading when a new chapter begins */}
                    {isNewChapter && (
                      <div className="mb-4 pt-1">
                        {displayMode !== 'melayu-sahaja' && (
                          <h2
                            className="font-arabic text-xl sm:text-2xl font-bold text-[#183627] leading-relaxed text-right"
                            dir="rtl"
                          >
                            {page.tajuk}
                          </h2>
                        )}
                        {displayMode !== 'arab-sahaja' && headingMalay && (
                          <p className="text-sm sm:text-base font-bold text-[#285940] mt-1">
                            {headingMalay}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Continuous Page Content Flow (No card borders, no boxes) */}
                    {displayMode === 'arab-sahaja' && (
                      <div className="space-y-4">
                        <div
                          className="space-y-4 font-arabic text-[21px] sm:text-[23px] leading-[2.2] text-[#183627] text-right"
                          dir="rtl"
                        >
                          {arabicParagraphs.map((para, pIdx) => (
                            <p key={pIdx} className="leading-[2.2]">
                              {para}
                            </p>
                          ))}
                        </div>

                        {page.nota_kaki && (
                          <div
                            className="pt-3 mt-4 border-t border-[#D8EAE0] text-right font-arabic text-base text-[#4B6B5A] leading-relaxed"
                            dir="rtl"
                          >
                            <p>{page.nota_kaki}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {displayMode === 'melayu-sahaja' && (
                      <div className="space-y-4">
                        {translationRecord ? (
                          <>
                            <div className="space-y-3.5 text-[15px] sm:text-base leading-[1.85] text-[#183627]">
                              {malayParagraphs.map((para, mIdx) => (
                                <p key={mIdx} className="leading-[1.85]">
                                  {para}
                                </p>
                              ))}
                            </div>
                            {translationRecord.nota_kaki_melayu && (
                              <div className="pt-3 mt-3 border-t border-[#D8EAE0] text-sm text-[#4B6B5A] leading-relaxed">
                                <p>{translationRecord.nota_kaki_melayu}</p>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="py-4 flex flex-wrap items-center justify-between gap-3 border-y border-dashed border-[#CFE4D8] text-sm text-[#4B6B5A]">
                            <span>
                              Halaman {page.jilid} / {page.muka_surat} belum diterjemahkan ke Bahasa Melayu.
                            </span>
                            <button
                              type="button"
                              disabled={isTranslating}
                              onClick={() => void onTranslatePage(page, false)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2F6E4D] hover:bg-[#285940] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                            >
                              {isTranslating ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>Menterjemah...</span>
                                </>
                              ) : (
                                <>
                                  <Languages className="w-3.5 h-3.5" />
                                  <span>Terjemah Halaman Ini</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}

                        {translationError && (
                          <p className="text-sm text-red-600">{translationError}</p>
                        )}
                      </div>
                    )}

                    {displayMode === 'dwi-bahasa' && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
                        {/* Original Arabic Stream (Right/First Column) */}
                        <div className="space-y-4 lg:order-2">
                          <div
                            className="space-y-4 font-arabic text-[21px] sm:text-[22px] leading-[2.2] text-[#183627] text-right"
                            dir="rtl"
                          >
                            {arabicParagraphs.map((para, pIdx) => (
                              <p key={pIdx} className="leading-[2.2]">
                                {para}
                              </p>
                            ))}
                          </div>

                          {page.nota_kaki && (
                            <div
                              className="pt-2.5 mt-3 border-t border-[#D8EAE0] text-right font-arabic text-base text-[#4B6B5A] leading-relaxed"
                              dir="rtl"
                            >
                              <p>{page.nota_kaki}</p>
                            </div>
                          )}
                        </div>

                        {/* Malay Translation Stream (Left/Second Column) */}
                        <div className="space-y-3.5 lg:order-1 lg:border-r lg:border-[#D8EAE0] lg:pr-8">
                          {translationRecord ? (
                            <>
                              <div className="space-y-3.5 text-[15px] sm:text-base leading-[1.85] text-[#183627]">
                                {malayParagraphs.map((para, mIdx) => (
                                  <p key={mIdx} className="leading-[1.85]">
                                    {para}
                                  </p>
                                ))}
                              </div>

                              {translationRecord.nota_kaki_melayu && (
                                <div className="pt-2.5 mt-3 border-t border-[#D8EAE0] text-sm text-[#4B6B5A] leading-relaxed">
                                  <p>{translationRecord.nota_kaki_melayu}</p>
                                </div>
                              )}

                              <div className="pt-1 flex items-center justify-between text-[13px] text-[#4B6B5A]">
                                <span className="inline-flex items-center gap-1">
                                  {translationRecord.status_sumber === 'cache' ? (
                                    <>
                                      <Database className="w-3 h-3 text-[#2F6E4D]" />
                                      <span>Cache IndexedDB</span>
                                    </>
                                  ) : (
                                    <>
                                      <Sparkles className="w-3 h-3 text-[#2F6E4D]" />
                                      <span>Baru Dijana (Kaedah Mustakim)</span>
                                    </>
                                  )}
                                </span>

                                <button
                                  type="button"
                                  disabled={isTranslating}
                                  onClick={() => void onTranslatePage(page, true)}
                                  className="inline-flex items-center gap-1 text-[#285940] hover:underline font-medium disabled:opacity-50"
                                >
                                  <RefreshCw className="w-3 h-3" />
                                  <span>Terjemah Semula</span>
                                </button>
                              </div>
                            </>
                          ) : (
                            <div className="py-3 space-y-2 text-sm text-[#4B6B5A]">
                              <p className="leading-relaxed">
                                Terjemahan Bahasa Melayu (Kaedah Mustakim) bagi halaman{' '}
                                <span className="font-semibold text-[#183627] tabular-nums">
                                  {page.jilid} / {page.muka_surat}
                                </span>{' '}
                                boleh dijana secara On-Demand dan disimpan ke IndexedDB.
                              </p>
                              <button
                                type="button"
                                disabled={isTranslating}
                                onClick={() => void onTranslatePage(page, false)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E4F2EA] hover:bg-[#D5E9DE] text-[#183627] font-semibold transition-colors disabled:opacity-60"
                              >
                                {isTranslating ? (
                                  <>
                                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#285940]" />
                                    <span>Menterjemah...</span>
                                  </>
                                ) : (
                                  <>
                                    <Languages className="w-3.5 h-3.5 text-[#285940]" />
                                    <span>Terjemah Halaman Ini</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}

                          {translationError && (
                            <p className="text-sm text-red-600">{translationError}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {renderPageFooterAction && (
                      <div className="mt-4 pt-2">{renderPageFooterAction(page, idx)}</div>
                    )}
                  </section>
                );
              })}

              {visiblePages.length > WINDOW_BATCH && renderWindow.end < visiblePages.length ? (
                <div className="mt-8 pt-4 flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRenderWindow((prev) => ({
                        start: prev.start,
                        end: Math.min(visiblePages.length, prev.end + WINDOW_BATCH),
                      }))
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#285940] hover:bg-[#183627] text-white text-sm font-semibold transition-colors"
                  >
                    <span>
                      Muat Halaman Seterusnya (Paparan {renderWindow.start + 1}–{renderWindow.end} daripada {visiblePages.length} halaman)
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3 mt-10 pt-4 select-none">
                  <div className="flex-1 h-px bg-[#CFE4D8]" />
                  <span className="text-sm text-[#4B6B5A]">
                    Tamat Paparan ({visiblePages.length} Halaman · {totalCachedCount} Tersimpan dalam IndexedDB)
                  </span>
                  <div className="flex-1 h-px bg-[#CFE4D8]" />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Collapsible Right Side TOC Drawer */}
        <MazhabTocDrawer
          isOpen={isTocOpen}
          onClose={() => setIsTocOpen(false)}
          bookTitleMs={bookMeta.nama_melayu}
          bookTitleAr={bookMeta.nama_arab}
          tocItems={tocItems}
          pages={pages}
          activeSectionId={activeSectionId}
          translatedSectionsMap={translatedSectionsMap}
          onSelectSection={handleJumpToSection}
        />
      </div>

      {/* =====================================================================
          3. FLOATING / FIXED BOTTOM READER BAR (Turath.io style)
         ===================================================================== */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-[#F1F8F4]/95 backdrop-blur-md border-t border-[#CFE4D8] px-3 sm:px-6 py-2 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          {/* Left: Page Scrubber (Slider Kemajuan Halaman) & Prev/Next Step */}
          <div className="flex items-center gap-2 flex-1 min-w-[200px] max-w-md">
            <button
              type="button"
              disabled={activePageIndex <= 0}
              onClick={() => {
                const prev = visiblePages[activePageIndex - 1];
                if (prev) handleJumpToSection(prev.id);
              }}
              className="p-1 rounded hover:bg-[#E2F1E8] text-[#183627] disabled:opacity-35 transition-colors"
              title="Halaman Sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <input
              type="range"
              min={0}
              max={Math.max(0, visiblePages.length - 1)}
              value={activePageIndex}
              onChange={handleScrubberChange}
              disabled={visiblePages.length <= 1}
              aria-label="Slider kemajuan halaman"
              className="w-full h-1.5 bg-[#CFE4D8] rounded-lg appearance-none cursor-pointer accent-[#285940]"
            />

            <button
              type="button"
              disabled={activePageIndex >= visiblePages.length - 1}
              onClick={() => {
                const next = visiblePages[activePageIndex + 1];
                if (next) handleJumpToSection(next.id);
              }}
              className="p-1 rounded hover:bg-[#E2F1E8] text-[#183627] disabled:opacity-35 transition-colors"
              title="Halaman Seterusnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="text-sm font-semibold text-[#183627] tabular-nums whitespace-nowrap shrink-0">
              {activePage
                ? `${activePage.jilid === 0 ? 'Muq.' : activePage.jilid} / ${activePage.muka_surat}`
                : '0 / 0'}
              <span className="text-[#4B6B5A] font-normal ml-1">
                ({visiblePages.length > 0 ? activePageIndex + 1 : 0}/{visiblePages.length})
              </span>
            </span>
          </div>

          {/* Center: Display Mode Segmented Toggle [Arab Sahaja] | [Melayu Sahaja] | [Dwi-bahasa] */}
          <div className="inline-flex items-center rounded-lg bg-[#E2F1E8] p-0.5 border border-[#CFE4D8]">
            <button
              type="button"
              onClick={() => setDisplayMode('arab-sahaja')}
              className={`px-2.5 py-1 rounded-md text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                displayMode === 'arab-sahaja'
                  ? 'bg-[#285940] text-white'
                  : 'text-[#183627] hover:bg-[#D5E9DE]'
              }`}
            >
              Arab Sahaja
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('melayu-sahaja')}
              className={`px-2.5 py-1 rounded-md text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                displayMode === 'melayu-sahaja'
                  ? 'bg-[#285940] text-white'
                  : 'text-[#183627] hover:bg-[#D5E9DE]'
              }`}
            >
              Melayu Sahaja
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('dwi-bahasa')}
              className={`px-2.5 py-1 rounded-md text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                displayMode === 'dwi-bahasa'
                  ? 'bg-[#285940] text-white'
                  : 'text-[#183627] hover:bg-[#D5E9DE]'
              }`}
            >
              Dwi-bahasa
            </button>
          </div>

          {/* Right: "Terjemah Halaman Semasa" + TOC & Search buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            {activePage && (
              <button
                type="button"
                disabled={isActivePageTranslating}
                onClick={() => handleTranslateActivePage(Boolean(activeTranslationRecord))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2F6E4D] hover:bg-[#285940] disabled:opacity-60 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                title={
                  activeTranslationRecord
                    ? 'Halaman semasa sudah diterjemah (Klik untuk Terjemah Semula)'
                    : 'Terjemah halaman yang sedang aktif menggunakan Kaedah Mustakim'
                }
              >
                {isActivePageTranslating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Menterjemah...</span>
                  </>
                ) : activeTranslationRecord ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Terjemah Halaman Semasa</span>
                  </>
                ) : (
                  <>
                    <Languages className="w-3.5 h-3.5" />
                    <span>Terjemah Halaman Semasa</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setIsSearchOpen((prev) => {
                  const next = !prev;
                  if (next) {
                    setTimeout(() => searchInputRef.current?.focus(), 50);
                  }
                  return next;
                });
              }}
              className={`p-1.5 rounded-lg border text-sm font-semibold transition-colors ${
                isSearchOpen
                  ? 'bg-[#285940] text-white border-[#285940]'
                  : 'bg-[#E4F2EA] text-[#183627] border-[#CFE4D8] hover:bg-[#D5E9DE]'
              }`}
              title="Carian dalam kitab"
              aria-label="Carian dalam kitab"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsTocOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isTocOpen
                  ? 'bg-[#183627] text-white border-[#183627]'
                  : 'bg-[#E4F2EA] text-[#183627] border-[#CFE4D8] hover:bg-[#D5E9DE]'
              }`}
              title="Buka atau tutup Panel Daftar Isi (TOC)"
            >
              <ListTree className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">TOC ({tocItems.length})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
