import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Database,
  ExternalLink,
  Filter,
  Hash,
  Loader2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  buildStructuredDaifEntryHadith,
  DAIF_MAUDU_CORPUS_META,
  getCachedDaifBookCorpus,
  loadDaifBookCorpus,
  normalizeArabicSearch,
  type DaifBookCorpusPayload,
  type DaifBookHadithEntry,
} from '../data/daifMauduCorpusLoader';
import {
  getGradeBadgeMeta,
  type HadithGradeKey,
  type MustalahReferenceBook,
} from '../data/hadithGradingRefData';
import type { Hadith, Kitab, PinpointTarget } from '../types/hadith';
import { ModuleHadithCard } from './ModuleHadithCard';
import { HadithIntegrityAuditPanel } from './HadithIntegrityAuditPanel';
import { KaedahMustakimButtonPanel } from './KaedahMustakimButtonPanel';

interface DaifCorpusReaderProps {
  book: MustalahReferenceBook;
  narratorIds: string[];
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  defaultExpanded?: boolean;
  onOpenPerawi?: (rijalId: string) => void;
  onOpenPinpoint?: (target: PinpointTarget) => void;
  onJumpToHadith?: (kitabId: string, hadithId: string) => void;
  onOpenKitab?: (kitabId: string) => void;
  onOpenQuranRef?: (surahNum: number, ayahNum?: number) => void;
  onOpenAsbab?: (kitabId?: string) => void;
  onOpenTauhid?: () => void;
  onOpenMazhab?: (mazhabId?: string) => void;
  onOpenDarjat?: (gradeKey: HadithGradeKey) => void;
  onOpenBahasa?: () => void;
  onOpenTafsir?: (bookId?: string) => void;
  onOpenHadisDaif?: (bookId?: string) => void;
}

const PAGE_SIZE = 15;

export function DaifCorpusReader({
  book,
  narratorIds,
  hadithList,
  kitabMap,
  defaultExpanded = false,
  onOpenPerawi,
  onOpenPinpoint,
  onJumpToHadith,
  onOpenKitab,
  onOpenQuranRef,
  onOpenAsbab,
  onOpenTauhid,
  onOpenMazhab,
  onOpenDarjat,
  onOpenBahasa,
  onOpenTafsir,
  onOpenHadisDaif,
}: DaifCorpusReaderProps) {
  const meta = DAIF_MAUDU_CORPUS_META[book.id];
  const [isOpen, setIsOpen] = useState<boolean>(defaultExpanded);
  const [corpus, setCorpus] = useState<DaifBookCorpusPayload | null>(
    () => getCachedDaifBookCorpus(book.id) ?? null
  );
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [jumpNo, setJumpNo] = useState('');
  const [selectedBab, setSelectedBab] = useState<string>('semua');
  const [selectedGrade, setSelectedGrade] = useState<string>('semua');
  const [onlyTranslated, setOnlyTranslated] = useState(false);
  const [page, setPage] = useState(1);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [expandedDeepIds, setExpandedDeepIds] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (defaultExpanded) {
      setIsOpen(true);
    }
  }, [defaultExpanded]);

  useEffect(() => {
    if (!isOpen || !meta) return;
    const cached = getCachedDaifBookCorpus(book.id);
    if (cached) {
      setCorpus(cached);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);
    loadDaifBookCorpus(book.id)
      .then((data) => {
        if (!cancelled) {
          setCorpus(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'Gagal memuatkan korpus kitab.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, book.id, meta]);

  // Distinct babs & grades for dropdown filters
  const babOptions = useMemo(() => {
    if (!corpus) return [];
    const counts = new Map<string, number>();
    for (const h of corpus.hadiths) {
      counts.set(h.bab, (counts.get(h.bab) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, [corpus]);

  const gradeOptions = useMemo(() => {
    if (!corpus) return [];
    const counts = new Map<string, number>();
    for (const h of corpus.hadiths) {
      counts.set(h.grade, (counts.get(h.grade) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [corpus]);

  const filteredHadiths = useMemo(() => {
    if (!corpus) return [];
    const qRaw = query.trim();
    if (!qRaw && selectedBab === 'semua' && selectedGrade === 'semua' && !onlyTranslated) {
      return corpus.hadiths;
    }
    const qNorm = qRaw ? normalizeArabicSearch(qRaw) : '';
    const qLower = qRaw.toLowerCase();

    return corpus.hadiths.filter((h) => {
      if (selectedBab !== 'semua' && h.bab !== selectedBab) return false;
      if (selectedGrade !== 'semua' && h.grade !== selectedGrade) return false;
      if (onlyTranslated && !h.terjemahanMelayu) return false;
      if (!qRaw) return true;

      if (String(h.n) === qRaw || h.noAsal === qRaw) return true;
      if (h.terjemahanMelayu && h.terjemahanMelayu.toLowerCase().includes(qLower)) return true;
      if (h.grade.toLowerCase().includes(qLower)) return true;
      if (normalizeArabicSearch(h.matanArab).includes(qNorm)) return true;
      if (normalizeArabicSearch(h.hukumArab).includes(qNorm)) return true;
      if (normalizeArabicSearch(h.takhrijArab).includes(qNorm)) return true;
      if (normalizeArabicSearch(h.bab).includes(qNorm)) return true;
      return false;
    });
  }, [corpus, query, selectedBab, selectedGrade, onlyTranslated]);

  const totalPages = Math.max(1, Math.ceil(filteredHadiths.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const visibleHadiths = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredHadiths.slice(start, start + PAGE_SIZE);
  }, [filteredHadiths, safePage]);

  const auditRecords = useMemo(
    () =>
      (corpus?.hadiths ?? []).map((h) => ({
        id: `${book.id}-${h.n}`,
        noHadith: String(h.n),
        matanArab: h.matanArab,
        sanadArab: h.takhrijArab || h.hukumArab,
        terjemahan: h.terjemahanMelayu,
        faedah: h.takhrijArab,
      })),
    [corpus, book.id]
  );

  if (!meta) return null;

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpus) return;
    const cleaned = jumpNo.trim();
    if (!cleaned) return;
    // Reset filters so user always lands on the requested hadith number
    setQuery('');
    setSelectedBab('semua');
    setSelectedGrade('semua');
    setOnlyTranslated(false);

    const idx = corpus.hadiths.findIndex(
      (h) => String(h.n) === cleaned || h.noAsal === cleaned
    );
    if (idx >= 0) {
      setPage(Math.floor(idx / PAGE_SIZE) + 1);
    } else {
      const numeric = parseInt(cleaned, 10);
      if (!Number.isNaN(numeric) && numeric >= 1) {
        const clampedIdx = Math.min(corpus.hadiths.length - 1, Math.max(0, numeric - 1));
        setPage(Math.floor(clampedIdx / PAGE_SIZE) + 1);
      }
    }
  };

  const handleCopy = async (entry: DaifBookHadithEntry, mode: 'arab' | 'full') => {
    const key = `${entry.n}-${mode}`;
    const textToCopy =
      mode === 'arab'
        ? `${entry.matanArab}\n\n[الحكم: ${entry.hukumArab}]`
        : `${book.judul} (${book.judulArab})\nHadis #${entry.n} (No. Asal: ${entry.noAsal}) · ${entry.bab} · ${entry.vol ?? ''}\nDarjat: ${entry.grade}\n\n${entry.matanArab}\n\nحكم المؤلف: ${entry.hukumArab}\n\nالتخريج:\n${entry.takhrijArab}${
            entry.terjemahanMelayu ? `\n\nTerjemahan BM:\n${entry.terjemahanMelayu}` : ''
          }\n\nSumber Rujukan: ${meta.shamelaUrl}${entry.shamelaPage ? `/${entry.shamelaPage}` : ''}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Fallback copy via temporary textarea
      const ta = document.createElement('textarea');
      ta.value = textToCopy;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    }
  };

  const toggleDeepAnalysis = (n: number) => {
    setExpandedDeepIds((prev) => ({ ...prev, [n]: !prev[n] }));
  };

  return (
    <div className="border-t border-[#B8DEC8] bg-[#F4FAF7]/70 p-4 sm:p-5">
      {/* Banner Header & Open/Close Toggle */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-2xs sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-2.5 py-0.5 text-[13px] font-bold text-white tabular-nums">
              <Database className="h-3.5 w-3.5" />
              {meta.targetLabel}
            </span>
            <span className="rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2 py-0.5 text-[13px] font-semibold text-[#244B37]">
              Teks Arab Asal Maktabah Shamela (#{meta.shamelaId})
            </span>
          </div>
          <h5 className="text-[15px] font-bold text-[#183627]">
            Korpus Lengkap {book.judulRingkas} ({meta.totalCount.toLocaleString('ms-MY')} Riwayat Bersiri)
          </h5>
          <p className="text-[13px] leading-relaxed text-[#4B6B5A]">
            {meta.malayPdfNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={meta.shamelaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] font-semibold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
          >
            Shamela.ws
            <ExternalLink className="h-3 w-3 text-[#4E8F6C]" />
          </a>
          <a
            href={meta.alMaktabaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] font-semibold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
          >
            Al-Maktaba
            <ExternalLink className="h-3 w-3 text-[#4E8F6C]" />
          </a>
          <a
            href={meta.islamwebUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] font-semibold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
          >
            Islamweb
            <ExternalLink className="h-3 w-3 text-[#4E8F6C]" />
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E8F6C] px-3.5 py-2 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#3B7657]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {isOpen
              ? 'Sembunyikan Senarai Hadis'
              : `Buka Semua ${meta.totalCount.toLocaleString('ms-MY')} Hadis`}
            {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Expanded Full Corpus Explorer */}
      {isOpen && (
        <div className="mt-4 space-y-4">
          {loading && (
            <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#B8DEC8] bg-white py-10 text-sm font-semibold text-[#244B37]">
              <Loader2 className="h-4 w-4 animate-spin text-[#4E8F6C]" />
              <span>
                Memuatkan {meta.totalCount.toLocaleString('ms-MY')} riwayat asal {book.judulRingkas} daripada Maktabah Shamela…
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-800">
              {errorMsg}
            </div>
          )}

          {corpus && !loading && (
            <>
              {/* Bahagian 6: Double Check (Matan + Sanad) & Kawalan Nombor bagi Kitab Hadis Da'if & Maudu' */}
              <HadithIntegrityAuditPanel
                scope="darjatDaif5"
                bookId={book.id}
                kitabName={book.judul}
                records={auditRecords}
              />

              {/* Search, Jump, Bab & Grade Filter Controls */}
              <div className="space-y-2.5 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-3.5 shadow-2xs">
                <div className="flex flex-col gap-2 lg:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#4E8F6C]" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setPage(1);
                      }}
                      placeholder={`Cari matan Arab (tanpa baris pun boleh), hukum, perawi, atau BM dalam ${corpus.totalCount.toLocaleString('ms-MY')} hadis…`}
                      className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] py-2 pr-8 pl-9 text-sm text-[#183627] placeholder-[#678877] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => {
                          setQuery('');
                          setPage(1);
                        }}
                        aria-label="Kosongkan carian"
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#527462] hover:text-[#183627]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Jump to specific Hadith number */}
                  <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
                    <div className="relative w-36">
                      <Hash className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#4E8F6C]" />
                      <input
                        type="text"
                        inputMode="numeric"
                        value={jumpNo}
                        onChange={(e) => setJumpNo(e.target.value)}
                        placeholder={`No. 1–${corpus.totalCount}`}
                        aria-label="Lompat ke nombor hadis"
                        className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] py-2 pr-2.5 pl-7 text-sm font-semibold text-[#183627] tabular-nums focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-2 text-sm font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
                    >
                      Lompat
                    </button>
                  </form>
                </div>

                {/* Dropdown Filters Row */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#315D47]">
                    <Filter className="h-3.5 w-3.5 text-[#4E8F6C]" />
                    Tapis:
                  </div>

                  <select
                    value={selectedBab}
                    onChange={(e) => {
                      setSelectedBab(e.target.value);
                      setPage(1);
                    }}
                    aria-label="Tapis mengikut Bab atau Jilid"
                    className="max-w-xs rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
                  >
                    <option value="semua">
                      Semua Bab / Jilid ({babOptions.length} bahagian)
                    </option>
                    {babOptions.map(([bab, count]) => (
                      <option key={bab} value={bab}>
                        {bab.slice(0, 62)} ({count})
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedGrade}
                    onChange={(e) => {
                      setSelectedGrade(e.target.value);
                      setPage(1);
                    }}
                    aria-label="Tapis mengikut Darjat Hadis"
                    className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
                  >
                    <option value="semua">
                      Semua Darjat ({corpus.totalCount.toLocaleString('ms-MY')})
                    </option>
                    {gradeOptions.map(([gr, count]) => (
                      <option key={gr} value={gr}>
                        {gr} ({count.toLocaleString('ms-MY')})
                      </option>
                    ))}
                  </select>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B8DEC8] bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37]">
                    <input
                      type="checkbox"
                      checked={onlyTranslated}
                      onChange={(e) => {
                        setOnlyTranslated(e.target.checked);
                        setPage(1);
                      }}
                      className="rounded border-[#4E8F6C] text-[#4E8F6C] focus:ring-[#4E8F6C]"
                    />
                    Ada Terjemahan BM Sahaja
                  </label>

                  {(query || selectedBab !== 'semua' || selectedGrade !== 'semua' || onlyTranslated) && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setSelectedBab('semua');
                        setSelectedGrade('semua');
                        setOnlyTranslated(false);
                        setPage(1);
                      }}
                      className="rounded-xl bg-[#D8EDE1] px-2.5 py-1.5 text-[13px] font-bold text-[#183627] hover:bg-[#B8DEC8]"
                    >
                      Set Semula Tapisan
                    </button>
                  )}
                </div>
              </div>

              {/* Pagination Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D8EDE1] bg-white px-4 py-2.5 text-sm text-[#244B37]">
                <span className="tabular-nums">
                  Memaparkan{' '}
                  <strong>
                    {filteredHadiths.length === 0
                      ? 0
                      : (safePage - 1) * PAGE_SIZE + 1}
                    –{Math.min(safePage * PAGE_SIZE, filteredHadiths.length)}
                  </strong>{' '}
                  daripada{' '}
                  <strong>{filteredHadiths.length.toLocaleString('ms-MY')}</strong> hadis{' '}
                  (Halaman {safePage.toLocaleString('ms-MY')} / {totalPages.toLocaleString('ms-MY')})
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 font-semibold text-[#244B37] hover:bg-[#D8EDE1] disabled:opacity-45"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Sebelum
                  </button>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 font-semibold text-[#244B37] hover:bg-[#D8EDE1] disabled:opacity-45"
                  >
                    Seterusnya
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Hadith Entries List */}
              {visibleHadiths.length === 0 ? (
                <div className="rounded-2xl border border-[#D8EDE1] bg-white p-8 text-center text-sm text-[#527462]">
                  Tiada riwayat sepadan dengan kata kunci atau tapisan semasa.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {visibleHadiths.map((entry) => {
                    const gradeMeta = getGradeBadgeMeta(entry.grade);
                    const isDeepOpen = Boolean(expandedDeepIds[entry.n]);
                    const isArabCopied = copiedKey === `${entry.n}-arab`;
                    const isFullCopied = copiedKey === `${entry.n}-full`;

                    return (
                      <div
                        key={`${book.id}-entry-${entry.n}`}
                        className="overflow-hidden rounded-2xl border border-[#C6E5D4] bg-white shadow-2xs transition-colors hover:border-[#8BC2A3]"
                      >
                        {/* Entry Top Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] bg-[#EEF7F2]/85 px-4 py-2.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center rounded-lg bg-[#4E8F6C] px-2 py-0.5 text-[13px] font-bold text-white tabular-nums">
                              #{entry.n}
                            </span>
                            {entry.noAsal !== String(entry.n) && (
                              <span className="rounded-lg border border-[#B8DEC8] bg-white px-2 py-0.5 text-[12.5px] font-semibold text-[#244B37] tabular-nums">
                                No. Kitab: {entry.noAsal}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                if (onOpenPinpoint) {
                                  onOpenPinpoint({
                                    type: 'grade',
                                    gradeKey: gradeMeta.gradeKey,
                                    mustalahKey: gradeMeta.mustalahKey,
                                  });
                                } else {
                                  onOpenDarjat?.(gradeMeta.gradeKey);
                                }
                              }}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[13px] font-bold transition-opacity hover:opacity-85 ${gradeMeta.badgeClasses}`}
                            >
                              <span>{entry.grade}</span>
                              {gradeMeta.namaArab && (
                                <span className="font-arabic text-[13px] font-normal">
                                  ({gradeMeta.namaArab})
                                </span>
                              )}
                            </button>
                            {(entry.secondaryGrades ?? []).slice(0, 2).map((sg) => {
                              const sgMeta = getGradeBadgeMeta(sg);
                              return (
                                <span
                                  key={`${entry.n}-sg-${sg}`}
                                  className={`rounded-md border px-1.5 py-0.5 text-xs font-semibold ${sgMeta.badgeClasses}`}
                                >
                                  {sg}
                                </span>
                              );
                            })}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {entry.vol && (
                              <span className="font-arabic text-[13px] font-semibold text-[#315D47]">
                                {entry.vol}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => void handleCopy(entry, 'arab')}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2 py-1 text-[12.5px] font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
                              title="Salin teks Arab asal untuk rujukan"
                            >
                              {isArabCopied ? (
                                <Check className="h-3 w-3 text-[#246644]" />
                              ) : (
                                <Copy className="h-3 w-3 text-[#4E8F6C]" />
                              )}
                              {isArabCopied ? 'Disalin ✓' : 'Salin Arab'}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleCopy(entry, 'full')}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2 py-1 text-[12.5px] font-semibold text-[#244B37] transition-colors hover:bg-[#D8EDE1]"
                              title="Salin teks Arab, takhrij dan sumber Maktabah Shamela"
                            >
                              {isFullCopied ? (
                                <Check className="h-3 w-3 text-[#246644]" />
                              ) : (
                                <Copy className="h-3 w-3 text-[#4E8F6C]" />
                              )}
                              {isFullCopied ? 'Disalin ✓' : 'Salin + Rujukan'}
                            </button>
                          </div>
                        </div>

                        {/* Entry Body */}
                        <div className="space-y-3 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#4B6B5A]">
                            <span className="font-arabic font-bold text-[#2F684B]" dir="rtl">
                              {entry.bab}
                            </span>
                            {entry.shamelaPage && (
                              <a
                                href={`${meta.shamelaUrl}/${entry.shamelaPage}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#4E8F6C] hover:underline"
                              >
                                Shamela hlm. {entry.shamelaPage}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>

                          {/* Original Authentic Arabic Matan */}
                          <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3.5">
                            <p
                              className="font-arabic text-right text-base leading-[2.15] font-bold text-[#143022] select-text sm:text-lg"
                              dir="rtl"
                            >
                              {entry.matanArab}
                            </p>
                          </div>

                          {/* Author Ruling in Arabic */}
                          <div className="flex flex-wrap items-start justify-between gap-2 rounded-xl border border-[#E7DEC7] bg-[#FFF8E7]/80 px-3 py-2 text-sm">
                            <span className="font-bold text-[#6F5B2D]">
                              Hukum Pengarang ({book.judulRingkas}):
                            </span>
                            <span
                              className="font-arabic text-right text-base font-bold text-[#5A3F13]"
                              dir="rtl"
                            >
                              {entry.hukumArab}
                            </span>
                          </div>

                          {/* Malay Translation if available, else explicit Arabic preservation note + Kaedah Mustakim button */}
                          {entry.terjemahanMelayu ? (
                            <div className="rounded-xl border border-[#D8EDE1] bg-[#EEF7F2]/60 px-3.5 py-2.5 text-sm leading-relaxed text-[#183627]">
                              <span className="font-bold text-[#246644]">
                                Terjemahan Bahasa Melayu:{' '}
                              </span>
                              {entry.terjemahanMelayu}
                            </div>
                          ) : (
                            <KaedahMustakimButtonPanel
                              entryId={`${book.id}-d-${entry.n}`}
                              bookId={book.id}
                              bookTitle={book.judulRingkas}
                              shamelaId={meta.shamelaId}
                              noAsal={entry.noAsal}
                              bab={entry.bab}
                              matanArab={entry.matanArab}
                              takhrijArab={entry.takhrijArab}
                              hukumArab={entry.hukumArab}
                              grade={entry.grade}
                              hadithList={hadithList}
                              kitabMap={kitabMap}
                            />
                          )}

                          {/* Authentic Arabic Takhrij / Commentary */}
                          {entry.takhrijArab && entry.takhrijArab !== entry.matanArab && (
                            <details className="rounded-xl border border-[#E2F1E8] bg-[#F8FCFA] px-3.5 py-2">
                              <summary className="cursor-pointer text-[13px] font-bold text-[#244B37]">
                                التَّخْرِيجُ وَكَلاَمُ الْمُؤَلِّفِ وَالنُّقَّادِ (Takhrij &amp; Kritikan Sanad Asal Arab)
                              </summary>
                              <p
                                className="font-arabic mt-2 border-t border-[#E2F1E8] pt-2 text-right text-base leading-[2.05] text-[#244B37] select-text"
                                dir="rtl"
                              >
                                {entry.takhrijArab}
                              </p>
                            </details>
                          )}

                          {/* Lazy Expandable Deep Structured Analysis (Pinpoint Sanad/Matan, Protokol BM, matanSuperiority, Afdaliyyah & 8 Cross-Refs) */}
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => toggleDeepAnalysis(entry.n)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 text-[13px] font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
                            >
                              <Sparkles className="h-3.5 w-3.5 text-[#4E8F6C]" />
                              {isDeepOpen
                                ? 'Tutup Analisis Sanad, Kritikan Matan, Afdaliyyah & 8 Pautan Silang'
                                : 'Buka Analisis Sanad, Kritikan Matan, Afdaliyyah & 8 Pautan Silang'}
                              {isDeepOpen ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>

                            {isDeepOpen && (
                              <div className="mt-2">
                                <ModuleHadithCard
                                  data={buildStructuredDaifEntryHadith(
                                    book,
                                    entry,
                                    narratorIds,
                                    hadithList,
                                    kitabMap
                                  )}
                                  onOpenPerawi={onOpenPerawi}
                                  onOpenPinpoint={onOpenPinpoint}
                                  onJumpToHadith={onJumpToHadith}
                                  onOpenKitab={onOpenKitab}
                                  onOpenQuranRef={onOpenQuranRef}
                                  onOpenAsbab={onOpenAsbab}
                                  onOpenTauhid={onOpenTauhid}
                                  onOpenMazhab={onOpenMazhab}
                                  onOpenDarjat={onOpenDarjat}
                                  onOpenBahasa={onOpenBahasa}
                                  onOpenTafsir={onOpenTafsir}
                                  onOpenHadisDaif={onOpenHadisDaif}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Bottom Pagination Bar */}
              {totalPages > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D8EDE1] bg-white px-4 py-2.5 text-sm text-[#244B37]">
                  <span className="tabular-nums">
                    Halaman <strong>{safePage.toLocaleString('ms-MY')}</strong> daripada{' '}
                    <strong>{totalPages.toLocaleString('ms-MY')}</strong> ({filteredHadiths.length.toLocaleString('ms-MY')} hadis)
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage(1)}
                      className="rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 font-semibold text-[#244B37] hover:bg-[#D8EDE1] disabled:opacity-45"
                    >
                      Pertama
                    </button>
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 font-semibold text-[#244B37] hover:bg-[#D8EDE1] disabled:opacity-45"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Sebelum
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 font-semibold text-[#244B37] hover:bg-[#D8EDE1] disabled:opacity-45"
                    >
                      Seterusnya
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage(totalPages)}
                      className="rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 font-semibold text-[#244B37] hover:bg-[#D8EDE1] disabled:opacity-45"
                    >
                      Akhir
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
