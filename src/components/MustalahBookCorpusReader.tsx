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
  FileText,
  Filter,
  Hash,
  Info,
  ListTree,
  Loader2,
  MessageSquareQuote,
  ScrollText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { normalizeArabicSearch } from '../data/daifMauduCorpusLoader';
import {
  buildStructuredMustalahEntryHadith,
  getCachedMustalahBookCorpus,
  loadMustalahBookCorpus,
  MUSTALAH_CORPUS_META,
  subscribeMazhabCorpusStore,
  subscribeTafsirCorpusStore,
  type CorpusReferenceBook,
  type MustalahBookCorpusPayload,
  type MustalahBookPointEntry,
} from '../data/mustalahCorpusLoader';
import {
  getGradeBadgeMeta,
  type HadithGradeKey,
} from '../data/hadithGradingRefData';
import {
  MAZHAB_CATEGORY_MAP,
  MAZHAB_CONTENT_CATEGORIES,
  MAZHAB_DIGITAL_SOURCE_PORTALS,
  inferMazhabEntryCategory,
  type MazhabContentCategory,
} from '../data/kitabAlUmmAndMazhabOfflineCorpus';
import type { Hadith, Kitab, PinpointTarget } from '../types/hadith';
import { ModuleHadithCard } from './ModuleHadithCard';
import { KaedahMustakimButtonPanel } from './KaedahMustakimButtonPanel';
import { KitabCategoryDropdown } from './KitabCategoryDropdown';

interface MustalahBookCorpusReaderProps {
  book: CorpusReferenceBook;
  narratorIds: string[];
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  defaultExpanded?: boolean;
  isMazhabModule?: boolean;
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
  externalCategoryFilter?: MazhabContentCategory | 'semua';
  onExternalCategoryChange?: (cat: MazhabContentCategory | 'semua') => void;
}

const PAGE_SIZE = 12;

export function MustalahBookCorpusReader({
  book,
  narratorIds,
  hadithList,
  kitabMap,
  defaultExpanded = false,
  isMazhabModule = false,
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
  externalCategoryFilter,
  onExternalCategoryChange,
}: MustalahBookCorpusReaderProps) {
  const meta = MUSTALAH_CORPUS_META[book.id];
  const isMazhabBook =
    Boolean(isMazhabModule) ||
    Boolean(meta?.jsonPath?.includes('/mazhab/')) ||
    Boolean('mazhabId' in book && (book as { mazhabId?: unknown }).mazhabId);
  const isTafsirBook = Boolean(meta?.jsonPath.includes('/tafsir/'));
  const isDarjatBook = Boolean(meta?.jsonPath.includes('/darjat/'));
  const shortTitle =
    'judulRingkas' in book && book.judulRingkas
      ? book.judulRingkas
      : book.judul.split('—')[0].trim();
  const [isOpen, setIsOpen] = useState<boolean>(defaultExpanded);
  const [showToc, setShowToc] = useState<boolean>(false);
  const [tocSearch, setTocSearch] = useState('');

  const [corpus, setCorpus] = useState<MustalahBookCorpusPayload | null>(
    () => getCachedMustalahBookCorpus(book.id) ?? null
  );
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [jumpNo, setJumpNo] = useState('');
  const [selectedBab, setSelectedBab] = useState<string>('semua');
  const [selectedGrade, setSelectedGrade] = useState<string>('semua');
  const [selectedCategory, setSelectedCategory] = useState<MazhabContentCategory | 'semua'>(
    externalCategoryFilter ?? 'semua'
  );
  const [onlyWithFootnotes, setOnlyWithFootnotes] = useState(false);
  const [onlyWithTakhrij, setOnlyWithTakhrij] = useState(false);
  const [onlyWithCommentary, setOnlyWithCommentary] = useState(false);
  const [page, setPage] = useState(1);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [expandedDeepIds, setExpandedDeepIds] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (externalCategoryFilter !== undefined && externalCategoryFilter !== selectedCategory) {
      setSelectedCategory(externalCategoryFilter);
      setPage(1);
    }
  }, [externalCategoryFilter, selectedCategory]);

  const handleCategoryUpdate = (nextVal: MazhabContentCategory | 'semua') => {
    setSelectedCategory(nextVal);
    setPage(1);
    onExternalCategoryChange?.(nextVal);
  };

  useEffect(() => {
    if (defaultExpanded) {
      setIsOpen(true);
    }
  }, [defaultExpanded]);

  useEffect(() => {
    if (!isOpen || !meta) return;
    const cached = getCachedMustalahBookCorpus(book.id);
    if (cached) {
      setCorpus(cached);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);
    loadMustalahBookCorpus(book.id)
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

  useEffect(() => {
    if (!isMazhabBook && !isTafsirBook) return;
    const unsub = isMazhabBook
      ? subscribeMazhabCorpusStore((updatedBookId) => {
          if (!updatedBookId || updatedBookId === book.id) {
            const fresh = getCachedMustalahBookCorpus(book.id);
            if (fresh) {
              setCorpus(fresh);
            }
          }
        })
      : subscribeTafsirCorpusStore((updatedBookId) => {
          if (!updatedBookId || updatedBookId === book.id) {
            const fresh = getCachedMustalahBookCorpus(book.id);
            if (fresh) {
              setCorpus(fresh);
            }
          }
        });
    return unsub;
  }, [isMazhabBook, isTafsirBook, book.id]);

  const babOptions = useMemo(() => {
    if (!corpus) return [];
    return corpus.indeksBab.map((item) => [item.title, item.entryCount] as [string, number]);
  }, [corpus]);

  const filteredToc = useMemo(() => {
    if (!corpus) return [];
    const q = tocSearch.trim();
    if (!q) return corpus.indeksBab;
    const qNorm = normalizeArabicSearch(q);
    return corpus.indeksBab.filter(
      (item) =>
        normalizeArabicSearch(item.title).includes(qNorm) ||
        String(item.id) === q ||
        String(item.startEntry) === q
    );
  }, [corpus, tocSearch]);

  const gradeOptions = useMemo(() => {
    if (!corpus) return [];
    const counts = new Map<string, number>();
    for (const e of corpus.entries) {
      counts.set(e.grade, (counts.get(e.grade) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [corpus]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<MazhabContentCategory, number>();
    if (!corpus || !isMazhabBook) return counts;
    for (const e of corpus.entries) {
      const cat =
        e.kategoriKandungan ??
        inferMazhabEntryCategory({
          tajukBab: e.tajukSub,
          tajukArab: e.bab,
          matanArab: e.matanArab,
          syarahArab: e.syarahArab,
          terjemahanMelayu: e.terjemahanMelayu,
        });
      counts.set(cat, (counts.get(cat) ?? 0) + 1);
      for (const sec of e.kategoriSekunder ?? []) {
        if (sec !== cat) {
          counts.set(sec, (counts.get(sec) ?? 0) + 1);
        }
      }
    }
    return counts;
  }, [corpus, isMazhabBook]);

  const filteredEntries = useMemo(() => {
    if (!corpus) return [];
    const qRaw = query.trim();
    const qNorm = qRaw ? normalizeArabicSearch(qRaw) : '';
    const qLower = qRaw.toLowerCase();
    const selectedTocItem =
      selectedBab !== 'semua'
        ? corpus.indeksBab.find((item) => item.title === selectedBab) ?? null
        : null;

    return corpus.entries.filter((e) => {
      if (selectedBab !== 'semua') {
        const matchesExactBab = e.bab === selectedBab;
        const matchesTocRange =
          selectedTocItem !== null &&
          e.n >= selectedTocItem.startEntry &&
          e.n < selectedTocItem.startEntry + selectedTocItem.entryCount;
        if (!matchesExactBab && !matchesTocRange) return false;
      }
      if (selectedGrade !== 'semua' && e.grade !== selectedGrade) return false;
      if (selectedCategory !== 'semua') {
        const entryCat =
          e.kategoriKandungan ??
          inferMazhabEntryCategory({
            tajukBab: e.tajukSub,
            tajukArab: e.bab,
            matanArab: e.matanArab,
            syarahArab: e.syarahArab,
            terjemahanMelayu: e.terjemahanMelayu,
          });
        const matchesSecondary = (e.kategoriSekunder ?? []).includes(selectedCategory);
        if (entryCat !== selectedCategory && !matchesSecondary) return false;
      }
      if (onlyWithFootnotes && !e.notaKakiArab) return false;
      if (onlyWithTakhrij && !e.takhrijArab) return false;
      if (onlyWithCommentary && !e.komentarUlamaArab) return false;
      if (!qRaw) return true;

      if (String(e.n) === qRaw || e.noAsal.includes(qRaw)) return true;
      if (e.terjemahanMelayu && e.terjemahanMelayu.toLowerCase().includes(qLower)) return true;
      if (e.ringkasan && e.ringkasan.toLowerCase().includes(qLower)) return true;
      if (e.teksBacaanBerangkai && e.teksBacaanBerangkai.toLowerCase().includes(qLower)) return true;
      if (e.key_points && e.key_points.some((kp) => kp.toLowerCase().includes(qLower))) return true;
      if (e.grade.toLowerCase().includes(qLower)) return true;
      if (normalizeArabicSearch(e.matanArab).includes(qNorm)) return true;
      if (e.syarahArab && normalizeArabicSearch(e.syarahArab).includes(qNorm)) return true;
      if (e.notaKakiArab && normalizeArabicSearch(e.notaKakiArab).includes(qNorm)) return true;
      if (e.komentarUlamaArab && normalizeArabicSearch(e.komentarUlamaArab).includes(qNorm)) {
        return true;
      }
      if (e.takhrijArab && normalizeArabicSearch(e.takhrijArab).includes(qNorm)) return true;
      if (normalizeArabicSearch(e.bab).includes(qNorm)) return true;
      if (e.tajukSub && normalizeArabicSearch(e.tajukSub).includes(qNorm)) return true;
      return false;
    });
  }, [
    corpus,
    query,
    selectedBab,
    selectedGrade,
    selectedCategory,
    onlyWithFootnotes,
    onlyWithTakhrij,
    onlyWithCommentary,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const visibleEntries = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredEntries.slice(start, start + PAGE_SIZE);
  }, [filteredEntries, safePage]);

  if (!meta) return null;

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpus) return;
    const cleaned = jumpNo.trim();
    if (!cleaned) return;
    setQuery('');
    setSelectedBab('semua');
    setSelectedGrade('semua');
    setOnlyWithFootnotes(false);
    setOnlyWithTakhrij(false);
    setOnlyWithCommentary(false);

    const idx = corpus.entries.findIndex(
      (item) => String(item.n) === cleaned || item.noAsal === cleaned
    );
    if (idx >= 0) {
      setPage(Math.floor(idx / PAGE_SIZE) + 1);
    } else {
      const numeric = parseInt(cleaned, 10);
      if (!Number.isNaN(numeric) && numeric >= 1) {
        const clampedIdx = Math.min(corpus.entries.length - 1, Math.max(0, numeric - 1));
        setPage(Math.floor(clampedIdx / PAGE_SIZE) + 1);
      }
    }
  };

  const handleSelectTocBab = (babTitle: string) => {
    setQuery('');
    setSelectedGrade('semua');
    setOnlyWithFootnotes(false);
    setOnlyWithTakhrij(false);
    setOnlyWithCommentary(false);
    setSelectedBab(babTitle);
    setPage(1);
    setShowToc(false);
  };

  const handleCopy = async (entry: MustalahBookPointEntry, mode: 'arab' | 'full') => {
    const key = `${entry.n}-${mode}`;
    const textToCopy =
      mode === 'arab'
        ? `${entry.matanArab}${entry.syarahArab ? `\n\n${entry.syarahArab}` : ''}`
        : [
            `${book.judul} (${book.judulArab})`,
            `Poin #${entry.n} (${entry.noAsal}) · ${entry.bab}${entry.tajukSub ? ` — ${entry.tajukSub}` : ''}`,
            `Darjat Mustalah: ${entry.grade}${entry.vol ? ` · ${entry.vol}` : ''}`,
            '',
            entry.matanArab,
            entry.syarahArab ? `\n--- Syarah ---\n${entry.syarahArab}` : '',
            entry.notaKakiArab ? `\n--- الحاشية والهامش (Nota Kaki) ---\n${entry.notaKakiArab}` : '',
            entry.komentarUlamaArab
              ? `\n--- تعليقات العلماء والمحقق (Komentar Ulama) ---\n${entry.komentarUlamaArab}`
              : '',
            entry.takhrijArab ? `\n--- التخريج (Takhrij Hadis) ---\n${entry.takhrijArab}` : '',
            entry.terjemahanMelayu ? `\n--- Terjemahan BM ---\n${entry.terjemahanMelayu}` : '',
            isDarjatBook
              ? `\nSumber Rujukan: ${book.judul}${entry.shamelaPage ? ` (Hlm. ${entry.shamelaPage})` : ''}`
              : `\nSumber Rujukan: ${meta.shamelaId > 0 && entry.shamelaPage ? `${meta.shamelaUrl}/${entry.shamelaPage}` : meta.shamelaUrl}${meta.shamelaId === 0 && entry.shamelaPage ? ` (Hlm. Cetakan ${entry.shamelaPage})` : ''}`,
          ]
            .filter((part) => part !== '')
            .join('\n');

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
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

  const displayTotal = corpus?.totalCount ?? meta.totalCount;
  const displayFootnotes = corpus?.footnoteCount ?? meta.footnoteCount;
  const displayToc = corpus?.indeksBab.length ?? meta.tocCount;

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
              {meta.editionBadge}
            </span>
          </div>
          <h5 className="text-[15px] font-bold text-[#183627]">
            Teks Lengkap, Nota Kaki, Komentar Ulama, Takhrij &amp; Indeks — {shortTitle}
          </h5>
          <p className="text-[13px] leading-relaxed text-[#4B6B5A]">
            {corpus?.editionNote ?? meta.sourceNote}
          </p>
          {!isMazhabBook && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[12.5px] font-semibold text-[#2F684B] tabular-nums">
              <span className="rounded-md bg-[#EEF7F2] px-2 py-0.5">
                {displayTotal.toLocaleString('ms-MY')} Poin/Halaman Penuh
              </span>
              <span className="rounded-md bg-[#EEF7F2] px-2 py-0.5">
                {displayToc.toLocaleString('ms-MY')} Tajuk Indeks (Fihris)
              </span>
              {displayFootnotes > 0 && (
                <span className="rounded-md bg-[#FFF8E7] px-2 py-0.5 text-[#6F5B2D]">
                  {displayFootnotes.toLocaleString('ms-MY')} Entri Nota Kaki &amp; Tahqiq
                </span>
              )}
              {corpus && corpus.takhrijCount > 0 && (
                <span className="rounded-md bg-[#EEF7F2] px-2 py-0.5">
                  {corpus.takhrijCount.toLocaleString('ms-MY')} Entri Takhrij Hadis
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {!isDarjatBook &&
            !isMazhabBook &&
            MAZHAB_DIGITAL_SOURCE_PORTALS.map((portal) => {
              const href =
                portal.id === 'shamela' && meta.shamelaId > 0
                  ? meta.shamelaUrl
                  : portal.id === 'al-maktaba' && meta.shamelaId > 0
                    ? meta.alMaktabaUrl
                    : portal.id === 'turath' && (corpus?.turathUrl || meta.turathUrl)
                      ? (corpus?.turathUrl ?? meta.turathUrl!)
                      : portal.id === 'ketabonline' && (corpus?.ketabonlineUrl || meta.ketabonlineUrl)
                        ? (corpus?.ketabonlineUrl ?? meta.ketabonlineUrl!)
                        : portal.id === 'archive' && (corpus?.archiveUrl || meta.archiveUrl)
                          ? (corpus?.archiveUrl ?? meta.archiveUrl!)
                          : portal.url;
              return (
                <a
                  key={`portal-${portal.id}`}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={portal.note}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-2 py-1 text-[12.5px] font-semibold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
                >
                  {portal.label}
                  <ExternalLink className="h-2.5 w-2.5 text-[#4E8F6C]" />
                </a>
              );
            })}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E8F6C] px-3.5 py-2 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#3B7657]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {isOpen
              ? 'Sembunyikan Teks Lengkap Kitab'
              : `Buka Kitab Penuh (${displayTotal.toLocaleString('ms-MY')} Poin)`}
            {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Expanded Full Mustalah Book Explorer */}
      {isOpen && (
        <div className="mt-4 space-y-4">
          {loading && (
            <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#B8DEC8] bg-white py-10 text-sm font-semibold text-[#244B37]">
              <Loader2 className="h-4 w-4 animate-spin text-[#4E8F6C]" />
              <span>
                Memuatkan teks asal penuh, nota kaki, takhrij &amp; indeks {shortTitle}
                {isDarjatBook ? '' : ' daripada Maktabah Shamela'}…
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
              {/* Dropdown Klasifikasi 35 Kategori Kandungan Kitab (Responsif + Carian Pantas) */}
              {isMazhabBook && (
                <div className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-3.5 shadow-2xs">
                  <KitabCategoryDropdown
                    value={selectedCategory}
                    onChange={(nextVal) => handleCategoryUpdate(nextVal)}
                    countsByCategory={categoryCounts}
                    totalCount={corpus.totalCount}
                    label="Klasifikasi Kategori Kandungan Kitab (35 Kategori Teras & Turath)"
                    helperText="35 Kategori (18 Teras + 17 Fiqh & Turath Lanjutan) · 30–100 nota signifikan per kitab · 0 jujur jika luar skop kitab."
                    disciplineNotes={corpus.categoryDisciplineNotes}
                  />
                  {selectedCategory !== 'semua' &&
                    corpus.categoryDisciplineNotes?.[selectedCategory] && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-[#E7DEC7] bg-[#FFFDF5] p-3 text-sm leading-relaxed text-[#4E4226]">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6F2E]" />
                        <div className="space-y-0.5">
                          <p className="font-bold text-[#5C491E]">
                            Nota Disiplin Kitab — {MAZHAB_CATEGORY_MAP[selectedCategory]?.labelMelayu} (
                            {categoryCounts.get(selectedCategory) ?? 0} entri sahih)
                          </p>
                          <p>{corpus.categoryDisciplineNotes[selectedCategory]}</p>
                        </div>
                      </div>
                    )}
                </div>
              )}

              {/* Interactive Indeks / Fihris Kitab (Table of Contents) */}
              <div className="overflow-hidden rounded-2xl border border-[#B8DEC8] bg-white shadow-2xs">
                <button
                  type="button"
                  onClick={() => setShowToc((v) => !v)}
                  className="flex w-full items-center justify-between gap-2 bg-[#EEF7F2] px-4 py-2.5 text-left transition-colors hover:bg-[#E2F1E8]"
                >
                  <span className="flex items-center gap-2 text-sm font-bold text-[#183627]">
                    <ListTree className="h-4 w-4 text-[#4E8F6C]" />
                    فِهْرِسُ الْكِتَابِ — Indeks Bab &amp; Tajuk Penuh ({corpus.indeksBab.length} Bahagian)
                  </span>
                  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#2F684B]">
                    {showToc ? 'Tutup Indeks' : 'Buka Indeks Kitab'}
                    {showToc ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                {showToc && (
                  <div className="space-y-2.5 border-t border-[#D8EDE1] p-3.5">
                    <div className="relative">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#4E8F6C]" />
                      <input
                        type="text"
                        value={tocSearch}
                        onChange={(e) => setTocSearch(e.target.value)}
                        placeholder="Cari tajuk bab/nau’ dalam indeks kitab (Arab tanpa baris pun boleh)…"
                        className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] py-1.5 pr-8 pl-9 text-sm text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                      />
                      {tocSearch && (
                        <button
                          type="button"
                          onClick={() => setTocSearch('')}
                          aria-label="Kosongkan carian indeks"
                          className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#527462]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="grid max-h-72 grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                      {filteredToc.map((item) => {
                        const active = selectedBab === item.title;
                        return (
                          <button
                            key={`toc-${item.id}`}
                            type="button"
                            onClick={() => handleSelectTocBab(item.title)}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-right transition-colors ${
                              active
                                ? 'border-[#387556] bg-[#4E8F6C] text-white'
                                : 'border-[#D8EDE1] bg-[#FAFDFB] text-[#183627] hover:border-[#8BC2A3] hover:bg-[#EEF7F2]'
                            }`}
                          >
                            <span
                              className={`shrink-0 rounded-md px-1.5 py-0.5 text-xs font-bold tabular-nums ${
                                active
                                  ? 'bg-white/20 text-white'
                                  : 'bg-[#EEF7F2] text-[#2F684B]'
                              }`}
                            >
                              #{item.startEntry} · {item.entryCount}
                            </span>
                            <span
                              className="font-arabic line-clamp-1 flex-1 text-base font-bold"
                              dir="rtl"
                            >
                              {item.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Search, Jump, Bab, Grade & Feature Filter Controls */}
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
                      placeholder={`Cari matan Arab, syarah, nasihat, fatwa, perbandingan, hadis, Isra'iliyyat, fadail, zikir, atau BM dalam ${corpus.totalCount.toLocaleString('ms-MY')} poin…`}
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

                  {/* Jump to specific point number */}
                  <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
                    <div className="relative w-36">
                      <Hash className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#4E8F6C]" />
                      <input
                        type="text"
                        inputMode="numeric"
                        value={jumpNo}
                        onChange={(e) => setJumpNo(e.target.value)}
                        placeholder={`Poin 1–${corpus.totalCount}`}
                        aria-label="Lompat ke nombor poin"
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

                {/* Dropdown & Checkbox Filters Row */}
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
                    aria-label="Tapis mengikut Nau atau Bab"
                    className="max-w-xs rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
                  >
                    <option value="semua">
                      Semua Nau’ / Bab ({babOptions.length} bahagian)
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
                    aria-label="Tapis mengikut Darjat Mustalah"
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

                  {corpus.footnoteCount > 0 && (
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B8DEC8] bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37]">
                      <input
                        type="checkbox"
                        checked={onlyWithFootnotes}
                        onChange={(e) => {
                          setOnlyWithFootnotes(e.target.checked);
                          setPage(1);
                        }}
                        className="rounded border-[#4E8F6C] text-[#4E8F6C] focus:ring-[#4E8F6C]"
                      />
                      Ada Nota Kaki ({corpus.footnoteCount})
                    </label>
                  )}

                  {corpus.takhrijCount > 0 && (
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B8DEC8] bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37]">
                      <input
                        type="checkbox"
                        checked={onlyWithTakhrij}
                        onChange={(e) => {
                          setOnlyWithTakhrij(e.target.checked);
                          setPage(1);
                        }}
                        className="rounded border-[#4E8F6C] text-[#4E8F6C] focus:ring-[#4E8F6C]"
                      />
                      Ada Takhrij ({corpus.takhrijCount})
                    </label>
                  )}

                  {corpus.commentaryCount > 0 && (
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B8DEC8] bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37]">
                      <input
                        type="checkbox"
                        checked={onlyWithCommentary}
                        onChange={(e) => {
                          setOnlyWithCommentary(e.target.checked);
                          setPage(1);
                        }}
                        className="rounded border-[#4E8F6C] text-[#4E8F6C] focus:ring-[#4E8F6C]"
                      />
                      Ada Komentar Ulama ({corpus.commentaryCount})
                    </label>
                  )}

                  {(query ||
                    selectedBab !== 'semua' ||
                    selectedGrade !== 'semua' ||
                    selectedCategory !== 'semua' ||
                    onlyWithFootnotes ||
                    onlyWithTakhrij ||
                    onlyWithCommentary) && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setSelectedBab('semua');
                        setSelectedGrade('semua');
                        handleCategoryUpdate('semua');
                        setOnlyWithFootnotes(false);
                        setOnlyWithTakhrij(false);
                        setOnlyWithCommentary(false);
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
                    {filteredEntries.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
                    {Math.min(safePage * PAGE_SIZE, filteredEntries.length)}
                  </strong>{' '}
                  daripada <strong>{filteredEntries.length.toLocaleString('ms-MY')}</strong> poin{' '}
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

              {/* Entries List */}
              {visibleEntries.length === 0 ? (
                selectedCategory !== 'semua' &&
                corpus.categoryDisciplineNotes?.[selectedCategory] &&
                !query.trim() &&
                selectedBab === 'semua' &&
                selectedGrade === 'semua' ? (
                  <div className="rounded-2xl border border-[#E7DEC7] bg-[#FFFDF5] p-6 text-left text-sm leading-relaxed text-[#4E4226]">
                    <div className="flex items-start gap-3">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6F2E]" />
                      <div className="space-y-1.5">
                        <p className="font-bold text-[#5C491E]">
                          Skop Disiplin Kitab: Kategori {MAZHAB_CATEGORY_MAP[selectedCategory]?.labelMelayu} Tidak Dibahaskan Secara Khusus
                        </p>
                        <p>{corpus.categoryDisciplineNotes[selectedCategory]}</p>
                        <button
                          type="button"
                          onClick={() => {
                            handleCategoryUpdate('semua');
                          }}
                          className="mt-1 inline-flex items-center rounded-lg border border-[#B8DEC8] bg-white px-3 py-1.5 text-[13px] font-bold text-[#183627] hover:bg-[#EEF7F2]"
                        >
                          Paparkan Semua Kategori Kitab ({corpus.totalCount} Fasal)
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#D8EDE1] bg-white p-8 text-center text-sm text-[#527462]">
                    Tiada poin atau halaman sepadan dengan kata kunci atau tapisan semasa.
                  </div>
                )
              ) : (
                <div className="space-y-3.5">
                  {visibleEntries.map((entry) => {
                    const gradeMeta = getGradeBadgeMeta(entry.grade);
                    const entryCatKey = isMazhabBook
                      ? entry.kategoriKandungan ??
                        inferMazhabEntryCategory({
                          tajukBab: entry.tajukSub,
                          tajukArab: entry.bab,
                          matanArab: entry.matanArab,
                          syarahArab: entry.syarahArab,
                          terjemahanMelayu: entry.terjemahanMelayu,
                        })
                      : null;
                    const entryCatMeta = entryCatKey ? MAZHAB_CATEGORY_MAP[entryCatKey] : null;
                    const isDeepOpen = Boolean(expandedDeepIds[entry.n]);
                    const isArabCopied = copiedKey === `${entry.n}-arab`;
                    const isFullCopied = copiedKey === `${entry.n}-full`;

                    return (
                      <div
                        key={`${book.id}-point-${entry.n}`}
                        className="overflow-hidden rounded-2xl border border-[#C6E5D4] bg-white shadow-2xs transition-colors hover:border-[#8BC2A3]"
                      >
                        {/* Entry Top Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] bg-[#EEF7F2]/85 px-4 py-2.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center rounded-lg bg-[#4E8F6C] px-2 py-0.5 text-[13px] font-bold text-white tabular-nums">
                              #{entry.n}
                            </span>
                            <span className="rounded-lg border border-[#B8DEC8] bg-white px-2 py-0.5 text-[12.5px] font-semibold text-[#244B37]">
                              {entry.noAsal}
                            </span>
                            {isMazhabBook && entryCatMeta && (
                              <span
                                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[12.5px] font-bold ${entryCatMeta.badgeClass}`}
                              >
                                <span>{entryCatMeta.labelMelayu}</span>
                                <span className="font-arabic text-xs font-normal">
                                  ({entryCatMeta.labelArab})
                                </span>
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
                            {isMazhabBook && (
                              <span className="rounded-md border border-[#D8EDE1] bg-white px-2 py-0.5 text-xs font-semibold text-[#4B6B5A] tabular-nums">
                                {entry.tahunHijrah || entry.tahunMasihi
                                  ? `Tarikh Sumber: ${entry.tahunHijrah ? `${entry.tahunHijrah}H` : '—'}${entry.tahunMasihi ? ` / ${entry.tahunMasihi}M` : ''}`
                                  : 'Tarikh: tidak disebut dalam sumber (null)'}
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
                              title={
                                isDarjatBook
                                  ? 'Salin teks Arab, nota kaki, komentar ulama & takhrij'
                                  : 'Salin teks Arab, nota kaki, komentar ulama, takhrij & pautan Shamela'
                              }
                            >
                              {isFullCopied ? (
                                <Check className="h-3 w-3 text-[#246644]" />
                              ) : (
                                <Copy className="h-3 w-3 text-[#4E8F6C]" />
                              )}
                              {isFullCopied ? 'Disalin ✓' : 'Salin Lengkap + Nota'}
                            </button>
                          </div>
                        </div>

                        {/* Entry Body */}
                        <div className="space-y-3 p-4">
                          {/* Bab & Sub-bab heading + Shamela deep link */}
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#4B6B5A]">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-arabic font-bold text-[#2F684B]" dir="rtl">
                                {entry.bab}
                              </span>
                              {entry.tajukSub && (
                                <span
                                  className="font-arabic rounded-md bg-[#EEF7F2] px-2 py-0.5 text-[13px] font-semibold text-[#183627]"
                                  dir="rtl"
                                >
                                  {entry.tajukSub}
                                </span>
                              )}
                              {entry.quranRef && onOpenQuranRef && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenQuranRef(
                                      entry.quranRef!.surahNum,
                                      entry.quranRef!.ayahNum
                                    )
                                  }
                                  className="inline-flex items-center gap-1 rounded-md border border-[#9ACFB2] bg-[#EEF7F2] px-2 py-0.5 text-[12.5px] font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
                                >
                                  <BookOpen className="h-3 w-3 text-[#246644]" />
                                  {entry.quranRef.label}
                                </button>
                              )}
                            </div>
                            {entry.shamelaPage &&
                              (isDarjatBook ? (
                                <span className="inline-flex items-center gap-1 font-semibold text-[#4E8F6C]">
                                  Hlm. {entry.shamelaPage}
                                </span>
                              ) : (
                                <a
                                  href={
                                    meta.shamelaId > 0
                                      ? `${meta.shamelaUrl}/${entry.shamelaPage}`
                                      : meta.shamelaUrl
                                  }
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-[#4E8F6C] hover:underline"
                                >
                                  {meta.shamelaId > 0
                                    ? `Shamela hlm. ${entry.shamelaPage}`
                                    : `Hlm. Cetakan ${entry.shamelaPage}`}
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              ))}
                          </div>

                          {/* Primary Original Authentic Arabic Text (Matan) */}
                          <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3.5">
                            <p
                              className="font-arabic whitespace-pre-line text-right text-base leading-[2.15] font-bold text-[#143022] select-text sm:text-lg"
                              dir="rtl"
                            >
                              {entry.matanArab}
                            </p>
                          </div>

                          {/* Separated Syarah Block (e.g. Tadrib al-Rawi / Syarah Ahmad Syakir / Mahasin al-Istilah) */}
                          {entry.syarahArab && (
                            <div className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2]/60 p-3.5">
                              <p className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-[#246644]">
                                <ScrollText className="h-3.5 w-3.5 text-[#4E8F6C]" />
                                {meta.syarahLabel ?? 'الشَّرْحُ وَالتَّوْضِيحُ (Syarah Kitab)'}
                              </p>
                              <p
                                className="font-arabic whitespace-pre-line text-right text-base leading-[2.1] text-[#183627] select-text sm:text-base"
                                dir="rtl"
                              >
                                {entry.syarahArab}
                              </p>
                            </div>
                          )}

                          {/* Struktur Bacaan Berangkai: Ringkasan, Poin Utama & Teks Bacaan */}
                          {(entry.ringkasan || (entry.key_points && entry.key_points.length > 0) || entry.teksBacaanBerangkai) ? (
                            <div className="space-y-2.5 rounded-xl border border-[#C6E5D4] bg-[#F4FAF7] px-3.5 py-3 text-sm leading-relaxed text-[#183627]">
                              {entry.ringkasan && (
                                <p>
                                  <span className="font-bold text-[#246644]">Ringkasan Fasal: </span>
                                  {entry.ringkasan}
                                </p>
                              )}
                              {entry.key_points && entry.key_points.length > 0 && (
                                <div className="space-y-1 border-t border-[#D8EDE1] pt-2">
                                  <p className="text-[13px] font-bold text-[#246644]">
                                    Poin Utama (Fatwa, Hukum &amp; Syarat):
                                  </p>
                                  <ul className="list-disc space-y-1 pl-4 text-[11.5px] text-[#244B37]">
                                    {entry.key_points.map((kp, kpIdx) => (
                                      <li key={`${entry.n}-kp-${kpIdx}`}>{kp}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {entry.teksBacaanBerangkai && entry.teksBacaanBerangkai !== entry.ringkasan && (
                                <p className="border-t border-[#D8EDE1] pt-2 text-[11.5px] text-[#2B4E3C]">
                                  <span className="font-bold text-[#246644]">Teks Bacaan Berangkai: </span>
                                  {entry.teksBacaanBerangkai}
                                </p>
                              )}
                            </div>
                          ) : entry.terjemahanMelayu ? (
                            <div className="rounded-xl border border-[#D8EDE1] bg-[#EEF7F2]/60 px-3.5 py-2.5 text-sm leading-relaxed text-[#183627]">
                              <span className="font-bold text-[#246644]">
                                Ringkasan &amp; Terjemahan Bahasa Melayu:{' '}
                              </span>
                              {entry.terjemahanMelayu}
                            </div>
                          ) : (
                            <KaedahMustakimButtonPanel
                              entryId={`${book.id}-p-${entry.n}`}
                              bookId={book.id}
                              bookTitle={shortTitle}
                              shamelaId={meta.shamelaId}
                              noAsal={entry.noAsal}
                              bab={entry.bab}
                              tajukSub={entry.tajukSub}
                              matanArab={entry.matanArab}
                              syarahArab={entry.syarahArab}
                              notaKakiArab={entry.notaKakiArab}
                              komentarUlamaArab={entry.komentarUlamaArab}
                              takhrijArab={entry.takhrijArab}
                              grade={entry.grade}
                              hadithList={hadithList}
                              kitabMap={kitabMap}
                            />
                          )}

                          {/* Nota Kaki / Hasyiyah (Footnotes) */}
                          {entry.notaKakiArab && (
                            <details
                              open
                              className="rounded-xl border border-[#E7DEC7] bg-[#FFFDF5] px-3.5 py-2.5"
                            >
                              <summary className="flex cursor-pointer items-center gap-1.5 text-[13px] font-bold text-[#6F5B2D]">
                                <FileText className="h-3.5 w-3.5 text-[#8F7640]" />
                                الْحَاشِيَةُ وَالْهَامِشُ وَالتَّحْقِيقُ (Nota Kaki &amp; Tahqiq Asal)
                              </summary>
                              <p
                                className="font-arabic mt-2 whitespace-pre-line border-t border-[#EFE7D2] pt-2 text-right text-base leading-[2.0] text-[#4A3B1B] select-text"
                                dir="rtl"
                              >
                                {entry.notaKakiArab}
                              </p>
                            </details>
                          )}

                          {/* Komentar Ulama / Ta'liqat */}
                          {entry.komentarUlamaArab && (
                            <details className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] px-3.5 py-2">
                              <summary className="flex cursor-pointer items-center gap-1.5 text-[13px] font-bold text-[#244B37]">
                                <MessageSquareQuote className="h-3.5 w-3.5 text-[#4E8F6C]" />
                                تَعْلِيقَاتُ الْعُلَمَاءِ وَالْمُحَقِّقِ (Komentar Ulama &amp; Pengarang)
                              </summary>
                              <p
                                className="font-arabic mt-2 whitespace-pre-line border-t border-[#DCEEE3] pt-2 text-right text-base leading-[2.0] text-[#1F4431] select-text"
                                dir="rtl"
                              >
                                {entry.komentarUlamaArab}
                              </p>
                            </details>
                          )}

                          {/* Takhrij Hadis */}
                          {entry.takhrijArab && (
                            <details className="rounded-xl border border-[#C6E5D4] bg-[#F8FCFA] px-3.5 py-2">
                              <summary className="cursor-pointer text-[13px] font-bold text-[#246644]">
                                التَّخْرِيجُ وَمَصَادِرُ الْحَدِيثِ (Takhrij Hadis &amp; Sumber Riwayat)
                              </summary>
                              <p
                                className="font-arabic mt-2 whitespace-pre-line border-t border-[#E2F1E8] pt-2 text-right text-base leading-[2.0] text-[#244B37] select-text"
                                dir="rtl"
                              >
                                {entry.takhrijArab}
                              </p>
                            </details>
                          )}

                          {/* Lazy Expandable Deep Structured Analysis */}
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
                                  data={buildStructuredMustalahEntryHadith(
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
                    <strong>{totalPages.toLocaleString('ms-MY')}</strong> (
                    {filteredEntries.length.toLocaleString('ms-MY')} poin)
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
