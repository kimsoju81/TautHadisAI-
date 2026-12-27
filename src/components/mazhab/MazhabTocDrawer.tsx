import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Layers,
  ListTree,
  Search,
  X,
} from 'lucide-react';
import { MazhabTocItem } from '../../data/mazhabBookCatalog';
import { translateArabicHeadingMustakim } from '../../utils/kaedahMustakimEngine';

export interface TocDrawerPageSummary {
  id: string;
  jilid: number;
  muka_surat: number;
  tajuk?: string;
}

export interface MazhabTocDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookTitleMs: string;
  bookTitleAr: string;
  tocItems: MazhabTocItem[];
  pages?: TocDrawerPageSummary[];
  activeSectionId: string;
  translatedSectionsMap: Record<string, boolean>;
  onSelectSection: (sectionId: string) => void;
}

interface TocGroupNode {
  chapter: MazhabTocItem;
  children: MazhabTocItem[];
}

interface VolumeSummaryItem {
  jilid: number;
  firstSectionId: string;
  minPage: number;
  maxPage: number;
  chapterCount: number;
  firstTitleAr?: string;
}

export const MazhabTocDrawer: React.FC<MazhabTocDrawerProps> = ({
  isOpen,
  onClose,
  bookTitleMs,
  tocItems,
  pages = [],
  activeSectionId,
  onSelectSection,
}) => {
  const [activeTab, setActiveTab] = useState<'bab' | 'jilid'>('bab');
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedOverrides, setCollapsedOverrides] = useState<Record<string, boolean>>({});
  const defaultCollapseLargeToc = tocItems.length > 150;

  // Build hierarchical groups (level 1 chapters with level 2/3 sub-headings)
  const groupedToc = useMemo<TocGroupNode[]>(() => {
    const groups: TocGroupNode[] = [];
    for (const item of tocItems) {
      if (item.level === 1 || groups.length === 0) {
        groups.push({
          chapter: item,
          children: [],
        });
      } else {
        groups[groups.length - 1].children.push(item);
      }
    }
    return groups;
  }, [tocItems]);

  // Filter TOC groups by search query
  const filteredGroups = useMemo<TocGroupNode[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return groupedToc;

    const matched: TocGroupNode[] = [];
    for (const group of groupedToc) {
      const chMs =
        group.chapter.tajuk_melayu ||
        translateArabicHeadingMustakim(group.chapter.tajuk, bookTitleMs);
      const chapterMatches =
        group.chapter.tajuk.toLowerCase().includes(q) ||
        chMs.toLowerCase().includes(q) ||
        String(group.chapter.muka_surat).includes(q) ||
        `jilid ${group.chapter.jilid}`.includes(q);

      const matchingChildren = group.children.filter((child) => {
        const childMs =
          child.tajuk_melayu || translateArabicHeadingMustakim(child.tajuk, bookTitleMs);
        return (
          child.tajuk.toLowerCase().includes(q) ||
          childMs.toLowerCase().includes(q) ||
          String(child.muka_surat).includes(q)
        );
      });

      if (chapterMatches) {
        matched.push(group);
      } else if (matchingChildren.length > 0) {
        matched.push({
          chapter: group.chapter,
          children: matchingChildren,
        });
      }
    }
    return matched;
  }, [groupedToc, searchQuery, bookTitleMs]);

  // Compute Jilid (Volume) list with page range and starting section_id
  const volumeList = useMemo<VolumeSummaryItem[]>(() => {
    const volMap = new Map<
      number,
      {
        jilid: number;
        firstSectionId: string;
        minPage: number;
        maxPage: number;
        chapterCount: number;
        firstTitleAr?: string;
      }
    >();

    // First populate from full pages list if available
    for (const p of pages) {
      const existing = volMap.get(p.jilid);
      if (!existing) {
        volMap.set(p.jilid, {
          jilid: p.jilid,
          firstSectionId: p.id,
          minPage: p.muka_surat,
          maxPage: p.muka_surat,
          chapterCount: 0,
          firstTitleAr: p.tajuk,
        });
      } else {
        if (p.muka_surat < existing.minPage) {
          existing.minPage = p.muka_surat;
          existing.firstSectionId = p.id;
          if (p.tajuk) existing.firstTitleAr = p.tajuk;
        }
        if (p.muka_surat > existing.maxPage) {
          existing.maxPage = p.muka_surat;
        }
      }
    }

    // Enrich / fallback with tocItems
    for (const item of tocItems) {
      const existing = volMap.get(item.jilid);
      if (!existing) {
        volMap.set(item.jilid, {
          jilid: item.jilid,
          firstSectionId: item.section_id,
          minPage: item.muka_surat,
          maxPage: item.muka_surat,
          chapterCount: 1,
          firstTitleAr: item.tajuk,
        });
      } else {
        existing.chapterCount += 1;
        if (item.muka_surat < existing.minPage) {
          existing.minPage = item.muka_surat;
          existing.firstSectionId = item.section_id;
        }
        if (item.muka_surat > existing.maxPage) {
          existing.maxPage = item.muka_surat;
        }
        if (!existing.firstTitleAr) {
          existing.firstTitleAr = item.tajuk;
        }
      }
    }

    return Array.from(volMap.values()).sort((a, b) => a.jilid - b.jilid);
  }, [pages, tocItems]);

  const filteredVolumes = useMemo<VolumeSummaryItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return volumeList;
    return volumeList.filter(
      (v) =>
        `jilid ${v.jilid}`.includes(q) ||
        String(v.jilid) === q ||
        (v.firstTitleAr || '').toLowerCase().includes(q)
    );
  }, [volumeList, searchQuery]);

  // Determine which volume is currently active based on activeSectionId
  const activeJilid = useMemo<number | null>(() => {
    const pageMatch = pages.find((p) => p.id === activeSectionId);
    if (pageMatch) return pageMatch.jilid;
    const tocMatch = tocItems.find((t) => t.section_id === activeSectionId);
    if (tocMatch) return tocMatch.jilid;
    return volumeList[0]?.jilid ?? null;
  }, [pages, tocItems, activeSectionId, volumeList]);

  const toggleChapterCollapse = (chapterId: string, currentlyCollapsed: boolean, e: React.MouseEvent) => {
    e.stopPropagation();
    setCollapsedOverrides((prev) => ({
      ...prev,
      [chapterId]: !currentlyCollapsed,
    }));
  };

  const handleJumpToSection = (sectionId: string) => {
    onSelectSection(sectionId);
    // Auto-close sidebar on small screens (< 1024px)
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop on mobile & tablet */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-[#183627]/20 backdrop-blur-[1px] lg:hidden transition-opacity"
        aria-hidden="true"
      />

      {/* Minimalist Collapsible TOC Sidebar Drawer */}
      <aside
        aria-label="Panel Sisi Daftar Isi"
        className="fixed inset-y-0 right-0 z-50 w-[86vw] max-w-xs sm:max-w-sm lg:sticky lg:top-[84px] lg:z-20 lg:w-80 xl:w-88 shrink-0 bg-[#F4FAF6] border-l border-[#D5E8DD] flex flex-col max-h-screen lg:h-[calc(100vh-136px)] overflow-hidden select-none"
      >
        {/* =================================================================
            1. TOP SEARCH HEADER ("Cari tajuk..." + Clear X + Close Drawer)
           ================================================================= */}
        <div className="px-3 py-2.5 bg-[#EEF7F2] border-b border-[#D5E8DD] flex items-center gap-2 shrink-0">
          <div className="relative flex-1 min-w-0">
            <Search className="w-3.5 h-3.5 text-[#527462] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari tajuk..."
              aria-label="Cari tajuk"
              className="w-full pl-8 pr-7 py-1.5 text-sm rounded-lg bg-[#FAFDFB] border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-[#527462] hover:text-[#183627] rounded transition-colors"
                title="Kosongkan carian"
                aria-label="Kosongkan carian"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#4B6B5A] hover:text-[#183627] hover:bg-[#E2F1E8] transition-colors shrink-0"
            title="Tutup panel sisi"
            aria-label="Tutup panel sisi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* =================================================================
            2 & 3. SCROLLABLE CONTENT AREA (TAB "BAB" OR TAB "JILID")
           ================================================================= */}
        <div className="flex-1 overflow-y-auto py-1.5">
          {activeTab === 'bab' ? (
            /* TAB "BAB": Hierarchical Flat Minimalist TOC List */
            filteredGroups.length === 0 ? (
              <div className="py-12 px-4 text-center">
                <BookOpen className="w-6 h-6 text-[#6B8A7A] mx-auto mb-2 opacity-60" />
                <p className="text-sm font-medium text-[#183627]">
                  Tiada tajuk ditemui
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#E4F0E8]/60">
                {filteredGroups.map((group) => {
                  const { chapter, children } = group;
                  const isChapterActive = activeSectionId === chapter.section_id;
                  const hasActiveChild = children.some(
                    (c) => c.section_id === activeSectionId
                  );
                  const defaultCollapsed =
                    defaultCollapseLargeToc && !isChapterActive && !hasActiveChild;
                  const isCollapsed =
                    !searchQuery.trim() &&
                    (collapsedOverrides[chapter.id] !== undefined
                      ? collapsedOverrides[chapter.id]
                      : defaultCollapsed);
                  const chapterMalay =
                    chapter.tajuk_melayu ||
                    translateArabicHeadingMustakim(chapter.tajuk, '');

                  return (
                    <li key={chapter.id} className="text-sm">
                      {/* Level 1 Chapter Row */}
                      <div
                        className={`flex items-center justify-between gap-2 px-3 py-2 transition-colors ${
                          isChapterActive
                            ? 'bg-[#DFF0E6] text-[#183627] font-semibold'
                            : hasActiveChild
                              ? 'bg-[#EAF5EE] text-[#183627]'
                              : 'hover:bg-[#EAF5EE]/70 text-[#183627]'
                        }`}
                      >
                        {/* Accordion Chevron if chapter has sub-headings */}
                        {children.length > 0 ? (
                          <button
                            type="button"
                            onClick={(e) => toggleChapterCollapse(chapter.id, isCollapsed, e)}
                            className="p-1 -ml-1 rounded text-[#4B6B5A] hover:text-[#183627] hover:bg-[#D5E9DE] transition-colors shrink-0"
                            title={isCollapsed ? 'Kembangkan sub-tajuk' : 'Kuncupkan sub-tajuk'}
                            aria-label={isCollapsed ? 'Kembangkan sub-tajuk' : 'Kuncupkan sub-tajuk'}
                          >
                            {isCollapsed ? (
                              <ChevronRight className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        ) : (
                          <span className="w-4.5 shrink-0" aria-hidden="true" />
                        )}

                        {/* Main Chapter Click Target */}
                        <button
                          type="button"
                          onClick={() => handleJumpToSection(chapter.section_id)}
                          className="flex-1 min-w-0 text-left flex items-baseline justify-between gap-2.5"
                        >
                          <div className="min-w-0 flex-1">
                            <p
                              className="font-arabic text-base font-bold text-[#183627] leading-snug truncate"
                              dir="rtl"
                            >
                              {chapter.tajuk}
                            </p>
                            {chapterMalay && (
                              <p className="text-[13px] text-[#315442] truncate mt-0.5">
                                {chapterMalay}
                              </p>
                            )}
                          </div>

                          {/* Soft-contrast page number on the side */}
                          <span className="text-[13px] text-[#527462] tabular-nums shrink-0">
                            {volumeList.length > 1
                              ? `${chapter.jilid === 0 ? 'Muq.' : chapter.jilid}/${chapter.muka_surat}`
                              : chapter.muka_surat}
                          </span>
                        </button>
                      </div>

                      {/* Level 2 & 3 Sub-Headings (Accordion Children) */}
                      {children.length > 0 && !isCollapsed && (
                        <ul className="bg-[#F8FCF9] border-t border-[#E4F0E8]/60">
                          {children.map((sub) => {
                            const isSubActive = activeSectionId === sub.section_id;
                            const subMalay =
                              sub.tajuk_melayu ||
                              translateArabicHeadingMustakim(sub.tajuk, '');

                            return (
                              <li key={sub.id}>
                                <button
                                  type="button"
                                  onClick={() => handleJumpToSection(sub.section_id)}
                                  className={`w-full text-left py-1.5 pr-3 flex items-baseline justify-between gap-2.5 transition-colors ${
                                    sub.level === 3 ? 'pl-10' : 'pl-7'
                                  } ${
                                    isSubActive
                                      ? 'bg-[#DFF0E6] text-[#183627] font-semibold'
                                      : 'hover:bg-[#EAF5EE]/70 text-[#234735]'
                                  }`}
                                >
                                  <div className="min-w-0 flex-1">
                                    <p
                                      className="font-arabic text-[15px] font-semibold text-[#183627] leading-snug truncate"
                                      dir="rtl"
                                    >
                                      {sub.tajuk}
                                    </p>
                                    {subMalay && (
                                      <p className="text-[13px] text-[#4B6B5A] truncate">
                                        {subMalay}
                                      </p>
                                    )}
                                  </div>

                                  <span className="text-[13px] text-[#527462] tabular-nums shrink-0">
                                    {volumeList.length > 1
                                      ? `${sub.jilid === 0 ? 'Muq.' : sub.jilid}/${sub.muka_surat}`
                                      : sub.muka_surat}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            )
          ) : (
            /* TAB "JILID": Minimalist Volume List */
            filteredVolumes.length === 0 ? (
              <div className="py-12 px-4 text-center">
                <Layers className="w-6 h-6 text-[#6B8A7A] mx-auto mb-2 opacity-60" />
                <p className="text-sm font-medium text-[#183627]">
                  Tiada jilid ditemui
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#E4F0E8]/60">
                {filteredVolumes.map((vol) => {
                  const isVolActive = activeJilid === vol.jilid;
                  const pageRangeText =
                    vol.minPage === vol.maxPage
                      ? `Hlm. ${vol.minPage}`
                      : `Hlm. ${vol.minPage} – ${vol.maxPage}`;

                  return (
                    <li key={vol.jilid}>
                      <button
                        type="button"
                        onClick={() => handleJumpToSection(vol.firstSectionId)}
                        className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors ${
                          isVolActive
                            ? 'bg-[#DFF0E6] text-[#183627] font-semibold'
                            : 'hover:bg-[#EAF5EE]/70 text-[#183627]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#183627]">
                              {vol.jilid === 0 ? 'Muqaddimah' : `Jilid ${vol.jilid}`}
                            </span>
                            <span
                              className="font-arabic text-base text-[#4B6B5A]"
                              dir="rtl"
                            >
                              {vol.jilid === 0 ? '(المقدمة)' : `(الجزء ${vol.jilid})`}
                            </span>
                          </div>
                          {vol.firstTitleAr && (
                            <p
                              className="font-arabic text-base text-[#315442] truncate mt-0.5"
                              dir="rtl"
                            >
                              {vol.firstTitleAr}
                            </p>
                          )}
                        </div>

                        <span className="text-[13px] text-[#527462] tabular-nums shrink-0">
                          {pageRangeText}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )
          )}
        </div>

        {/* =================================================================
            4. MINIMALIST BOTTOM TAB BAR (STRICTLY 2 TABS: "Bab" & "Jilid")
           ================================================================= */}
        <div className="bg-[#EEF7F2] border-t border-[#D5E8DD] p-1.5 grid grid-cols-2 gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('bab')}
            className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'bab'
                ? 'bg-[#285940] text-white'
                : 'text-[#183627] hover:bg-[#E2F1E8]'
            }`}
          >
            <ListTree className="w-3.5 h-3.5" />
            <span>Bab</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('jilid')}
            className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'jilid'
                ? 'bg-[#285940] text-white'
                : 'text-[#183627] hover:bg-[#E2F1E8]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Jilid</span>
          </button>
        </div>
      </aside>
    </>
  );
};
