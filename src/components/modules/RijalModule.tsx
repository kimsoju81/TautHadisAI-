import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  BookText,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Download,
  Edit3,
  ExternalLink,
  Hash,
  Languages,
  Layers,
  LayoutGrid,
  Library,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import type {
  ChronologyFieldStatus,
  Hadith,
  Kitab,
  Rijal,
  RijalAuditStatus,
  RijalKategori,
} from '../../types/hadith';
import { RIJAL_BOOKS_DATA } from '../../data/rijalData';
import { AL_KUNA_SOURCE_LINKS } from '../../data/alKunaBooksData';
import {
  MASTER_RIJAL_TOTAL,
  RIJAL_BAB_SECTIONS,
  type RijalBookId,
  type RijalDirectoryEntry,
} from '../../data/rijalFullCatalogGenerator';
import {
  PASTEL_BOOK_THEMES,
  ReferenceBookShelfGrid,
  type ReferenceBookCardItem,
} from '../ReferenceBookCard3D';
import { getPerawiSpellingInfo } from '../../data/languageReferenceData';
import { normalizeSearch } from '../../utils/arabic';
import {
  buildArabicRijalFallback,
  resolveCanonicalRijalId,
} from '../../utils/reactiveCrossLinkEngine';
import {
  getAllCanonicalNarrators,
  getHomonymConflictGroups,
  resolveNarratorIdentity,
} from '../../utils/hadithSanadEngine';
import {
  runDoubleCheckAndKaedahMustakim,
  type DoubleCheckMustakimOutput,
} from '../../utils/kaedahMustakimEngine';
import {
  analyzeCrossModuleRijalImpact,
  applyKunaCrossFillForNarrator,
  batchAutoFillNarratorsFromKuna,
  buildCanonicalNarratorStandardJson,
  computeFourBookAuditReport,
  exportRijalAuditJson,
  getKunyahGapStats,
  getMergedBookCatalog,
  getMergedRijalById,
  getMergedRijalDirectory,
  importRijalAuditJson,
  matchesKunyahGapFilter,
  resolveMandatoryTahunWafatFourBooksAndDarjat,
  upsertRijalNarratorProfile,
  useRijalAuditStore,
  type KunyahGapFilterKey,
} from '../../utils/rijalAuditEngine';
import {
  buildRijalTranslationCacheKey,
  getAllCachedRijalTranslationsForBook,
  type RijalTranslationStateItem,
  translateRijalPageWithMustakim,
} from '../../utils/rijalTranslationDb';
import { MODULE_TRANSLATIONS_UPDATED_EVENT } from '../../utils/crossModuleTranslationSync';
import { registerAndScanModuleBookPages } from '../../utils/translationQueueEngine';
import { fetchShardedBookJson } from '../../utils/shardedJsonLoader';
import {
  TurathContinuousBookReader,
  type TurathReaderBookMeta,
  type TurathReaderPageSection,
  type TurathReaderTocItem,
} from '../turath/TurathContinuousBookReader';

type RijalBookCatalogEntry = ReturnType<typeof getMergedBookCatalog>[number];

interface RijalModuleProps {
  rijalList: Rijal[];
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  selectedRijalId: string | null;
  selectedRijalBookId?: RijalBookId | 'direktori-perawi' | null;
  onSelectRijalBook?: (id: RijalBookId | 'direktori-perawi' | null) => void;
  onSelectRijal: (id: string | null) => void;
  onJumpToHadith: (kitabId: string, hadithId: string) => void;
  onOpenKitabHadith?: (kitabId: string) => void;
  onOpenHadisDaif?: (bookId?: string) => void;
  onOpenDarjat?: (bookId?: string) => void;
  onOpenSirah?: (bookId?: string) => void;
}

const CATEGORIES: { value: 'Semua' | RijalKategori; label: string }[] = [
  { value: 'Semua', label: 'Semua Kategori' },
  { value: 'Sahabat', label: 'Sahabat Nabi ﷺ' },
  { value: "Tabi'in", label: "Tabi'in & Atba'" },
  { value: 'Imam Perawi', label: 'Imam & Syuyukh Kutub Sittah' },
];

const RUMUZ_FILTERS: {
  value: 'semua' | 'jamaah' | 'sahihain' | 'bukhari' | 'muslim' | 'sunan' | 'lampiran';
  label: string;
}[] = [
  { value: 'semua', label: 'Semua Rumuz (ع / خ / م / د / ت / س / ق)' },
  { value: 'jamaah', label: 'ع — Jama’ah 6 Kitab Induk' },
  { value: 'sahihain', label: 'خ م — Muttafaq ‘Alaih (Sahihain)' },
  { value: 'bukhari', label: 'خ — Sahih Al-Bukhari' },
  { value: 'muslim', label: 'م — Sahih Muslim' },
  { value: 'sunan', label: 'د ت س ق — Ashab As-Sunan Al-Arba’ah' },
  { value: 'lampiran', label: 'بخ / مد — Karya Lampiran Imam Enam' },
];

const BOOK_SHORT_NAMES: Record<RijalBookId, string> = {
  'al-kamal': 'Al-Kamal',
  'tahdhib-al-kamal': 'Tahdhib al-Kamal',
  'tahdhib-al-tahdhib': 'Tahdhib al-Tahdhib',
  'taqrib-al-tahdhib': 'Taqrib al-Tahdhib',
  'al-kuna-muslim': 'Al-Kuna Muslim',
  'al-kuna-nasai': "Al-Kuna al-Nasa'i",
  'al-kuna-dulabi': 'Al-Kuna al-Dulabi',
  'al-kuna-hakim-naisaburi': 'Al-Kuna al-Hakim (Naisaburi)',
  'al-kuna-hakim-kabir': 'Al-Kuna al-Hakim al-Kabir',
};

const AUDIT_STATUS_BADGE: Record<
  RijalAuditStatus,
  { label: string; shortLabel: string; classes: string }
> = {
  verified: {
    label: 'Disahkan (verified)',
    shortLabel: 'Disahkan',
    classes: 'border-[#7DB596] bg-[#E2F3EA] text-[#14472C]',
  },
  partial_record: {
    label: 'Rekod Separa · Tidak Direkodkan (partial_record)',
    shortLabel: 'Rekod Separa',
    classes: 'border-[#A5D3B8] bg-[#EEF7F2] text-[#244B37]',
  },
  needs_review: {
    label: 'Semakan Identiti Sebenar (needs_review)',
    shortLabel: 'Semakan Sebenar',
    classes: 'border-[#DFC690] bg-[#FFF6DF] text-[#6E5118]',
  },
};

function getFieldStatusPill(status: ChronologyFieldStatus): { label: string; classes: string } {
  if (status === 'direkodkan') {
    return { label: 'direkodkan', classes: 'bg-[#E2F3EA] text-[#14472C]' };
  }
  if (status === 'anggaran_tabaqah') {
    return { label: 'anggaran_tabaqah', classes: 'bg-[#E8F4FB] text-[#1A4B69]' };
  }
  return { label: 'tidak_direkodkan', classes: 'bg-[#EEF3F0] text-[#527462]' };
}

type RijalSubView = 'rak-kitab' | 'semua' | 'perawi' | 'kitab';

const DIRECTORY_PAGE_SIZE = 36;
const BOOK_ENTRIES_PAGE_SIZE = 30;

export function RijalModule({
  hadithList,
  kitabMap,
  selectedRijalId,
  selectedRijalBookId,
  onSelectRijalBook,
  onSelectRijal,
  onJumpToHadith,
  onOpenKitabHadith,
  onOpenHadisDaif,
  onOpenDarjat,
  onOpenSirah,
}: RijalModuleProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Semua' | RijalKategori>('Semua');
  const [selectedBabKey, setSelectedBabKey] = useState<string>('semua');
  const [selectedRumuzGroup, setSelectedRumuzGroup] = useState<
    'semua' | 'jamaah' | 'sahihain' | 'bukhari' | 'muslim' | 'sunan' | 'lampiran'
  >('semua');
  const [auditStatusFilter, setAuditStatusFilter] = useState<'semua' | RijalAuditStatus>('semua');
  const [sortMode, setSortMode] = useState<'riwayat-sahih-hasan' | 'no-induk'>(
    'riwayat-sahih-hasan'
  );
  const [showStandardJsonSchema, setShowStandardJsonSchema] = useState(false);
  const [kunyahGapFilter, setKunyahGapFilter] = useState<KunyahGapFilterKey>('semua');
  const [showKunyahCrossFillPanel, setShowKunyahCrossFillPanel] = useState(false);
  const [mustakimByEntryId, setMustakimByEntryId] = useState<
    Record<string, DoubleCheckMustakimOutput>
  >({});
  const [subView, setSubView] = useState<RijalSubView>('rak-kitab');
  const [selectedBookId, setSelectedBookId] = useState<RijalBookId | null>(null);
  const [booksCollapsed, setBooksCollapsed] = useState(true);
  const [showAuditReport, setShowAuditReport] = useState(false);
  const [rijalShelfLayout, setRijalShelfLayout] = useState<'rak3d' | 'tulang'>('rak3d');
  const [showAddModal, setShowAddModal] = useState(false);
  const [auditFeedback, setAuditFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null
  );
  const importJsonInputRef = useRef<HTMLInputElement | null>(null);

  // Add New Narrator form state
  const [newNama, setNewNama] = useState('');
  const [newNamaArab, setNewNamaArab] = useState('');
  const [newKunyah, setNewKunyah] = useState('');
  const [newKategori, setNewKategori] = useState<RijalKategori>("Tabi'in");
  const [newNegeri, setNewNegeri] = useState('Madinah Al-Munawwarah');
  const [newTahunLahir, setNewTahunLahir] = useState('');
  const [newTahunWafat, setNewTahunWafat] = useState('');
  const [newTahunLiqa, setNewTahunLiqa] = useState('');
  const [newTahunJadiMurid, setNewTahunJadiMurid] = useState('');
  const [newJarh, setNewJarh] = useState('Thiqah (Saduq)');

  // Inline Profile Chronology Editor state
  const [editingProfile, setEditingProfile] = useState(false);
  const [editKunyah, setEditKunyah] = useState('');
  const [editTahunLahir, setEditTahunLahir] = useState('');
  const [editTahunWafat, setEditTahunWafat] = useState('');
  const [editTahunLiqa, setEditTahunLiqa] = useState('');
  const [editTahunJadiMurid, setEditTahunJadiMurid] = useState('');
  const [editGuru, setEditGuru] = useState('');
  const [editMurid, setEditMurid] = useState('');
  const [editJarh, setEditJarh] = useState('');
  const [editResolveAmbiguity, setEditResolveAmbiguity] = useState(false);

  const [dirPage, setDirPage] = useState(1);
  const [bookPage, setBookPage] = useState(1);
  const [jumpNumberInput, setJumpNumberInput] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(20);
  const [showIdentityResolver, setShowIdentityResolver] = useState(false);
  const [disambigNameInput, setDisambigNameInput] = useState("Waki'");
  const [disambigContextInput, setDisambigContextInput] = useState(
    "Ahmad bin Hanbal, Al-A'masy"
  );

  const auditStore = useRijalAuditStore();

  const homonymGroups = useMemo(
    () => (showIdentityResolver ? getHomonymConflictGroups() : []),
    [showIdentityResolver]
  );
  const canonicalCount = useMemo(() => getAllCanonicalNarrators().length, []);
  const liveResolution = useMemo(
    () =>
      showIdentityResolver
        ? resolveNarratorIdentity(
            disambigNameInput,
            "'an",
            'عَنْ',
            disambigContextInput
              .split(/[,،]+/)
              .map((s) => s.trim())
              .filter(Boolean)
          )
        : null,
    [showIdentityResolver, disambigNameInput, disambigContextInput]
  );

  // Full 11,040+ distinct narrators master directory merged with reactive store & chronology audit
  const masterDirectory = useMemo(
    () => getMergedRijalDirectory(auditStore),
    [auditStore]
  );

  const auditReport = useMemo(
    () => (showAuditReport ? computeFourBookAuditReport(masterDirectory) : null),
    [showAuditReport, masterDirectory]
  );

  const kunyahGapStats = useMemo(
    () => (showKunyahCrossFillPanel ? getKunyahGapStats(masterDirectory) : null),
    [showKunyahCrossFillPanel, masterDirectory]
  );

  useEffect(() => {
    setVisibleLimit(20);
    setEditingProfile(false);
  }, [selectedRijalId]);

  useEffect(() => {
    if (selectedRijalBookId === undefined) return;
    if (selectedRijalBookId === null) {
      setSelectedBookId(null);
      setSubView('rak-kitab');
      setBooksCollapsed(true);
    } else if (selectedRijalBookId === 'direktori-perawi') {
      setSelectedBookId(null);
      setSubView('perawi');
      setBooksCollapsed(true);
    } else {
      setSelectedBookId(selectedRijalBookId);
      setSubView('kitab');
      setBooksCollapsed(false);
    }
  }, [selectedRijalBookId]);

  useEffect(() => {
    setDirPage(1);
    setBookPage(1);
  }, [
    query,
    category,
    selectedBabKey,
    selectedRumuzGroup,
    auditStatusFilter,
    sortMode,
    kunyahGapFilter,
    selectedBookId,
    subView,
  ]);

  const handleSelectRijalBook = (bookId: RijalBookId) => {
    setBooksCollapsed(false);
    setBookPage(1);
    if (selectedBookId === bookId && subView === 'kitab') {
      setSelectedBookId(null);
      setSubView('semua');
      onSelectRijalBook?.(null);
    } else {
      setSelectedBookId(bookId);
      setSubView('kitab');
      onSelectRijalBook?.(bookId);
    }
  };

  const needsHadithMap =
    Boolean(selectedRijalId) ||
    Boolean(selectedBookId) ||
    (subView === 'semua' && !selectedBookId);

  // Map core rijalId & sanadChain nodes -> related hadiths in the 18 Kitab database
  const rijalHadithsMap = useMemo(() => {
    const map: Record<string, Hadith[]> = {};
    if (!needsHadithMap) return map;
    for (const h of hadithList) {
      const linkedIds = new Set<string>([
        h.perawiUtamaId,
        resolveCanonicalRijalId(h.perawiUtamaId),
      ]);
      for (const node of h.sanadChain) {
        if (node.rijalId) {
          linkedIds.add(node.rijalId);
          linkedIds.add(resolveCanonicalRijalId(node.rijalId));
        }
        if (node.nama) {
          linkedIds.add(resolveCanonicalRijalId(node.nama));
        }
      }
      linkedIds.forEach((id) => {
        if (!id) return;
        if (!map[id]) map[id] = [];
        map[id].push(h);
      });
    }
    return map;
  }, [hadithList, needsHadithMap]);

  // Statistik Riwayat (Bilangan Riwayat Terbanyak -> Sahih -> Hasan) bagi setiap perawi
  const rijalNarrationStatsMap = useMemo(() => {
    const stats: Record<
      string,
      { totalRiwayat: number; sahihCount: number; hasanCount: number; daifCount: number }
    > = {};
    if (!needsHadithMap) return stats;
    for (const [id, list] of Object.entries(rijalHadithsMap)) {
      let sahihCount = 0;
      let hasanCount = 0;
      let daifCount = 0;
      for (const h of list) {
        if (h.status === 'Sahih') sahihCount += 1;
        else if (h.status === 'Hasan') hasanCount += 1;
        else daifCount += 1;
      }
      stats[id] = {
        totalRiwayat: list.length,
        sahihCount,
        hasanCount,
        daifCount,
      };
    }
    return stats;
  }, [rijalHadithsMap, needsHadithMap]);

  // Filter & Sort master 11,040+ distinct narrators for "Direktori Perawi" & "Semua"
  const filteredMasterRijal = useMemo(() => {
    if (selectedBookId || subView !== 'semua') {
      return [];
    }
    const q = normalizeSearch(query);
    const numQuery = Number(query.trim().replace(/^#/, ''));
    const isExactNum = !Number.isNaN(numQuery) && numQuery >= 1;

    const matched = masterDirectory.filter((r) => {
      if (category !== 'Semua' && r.kategori !== category) return false;
      if (selectedBabKey !== 'semua' && r.babKey !== selectedBabKey) return false;
      if (selectedRumuzGroup !== 'semua' && r.rumuzGroup !== selectedRumuzGroup) return false;
      if (auditStatusFilter !== 'semua' && r.auditStatus !== auditStatusFilter) return false;
      if (!matchesKunyahGapFilter(r, kunyahGapFilter)) return false;
      if (!q) return true;
      if (isExactNum && r.noInduk === numQuery) return true;

      const haystack = normalizeSearch(
        `${r.noInduk} ${r.nama} ${r.namaArab} ${r.kunyah} ${r.negeri} ${r.jarhWaTadil} ${r.tabaqah} ${r.rumuzCode}`
      );
      return haystack.includes(q);
    });

    if (sortMode === 'no-induk') {
      return [...matched].sort((a, b) => a.noInduk - b.noInduk);
    }

    // Keutamaan ranking mengikut bilangan riwayat terbanyak diikuti Sahih kemudian Hasan
    const rumuzWeight: Record<string, number> = {
      jamaah: 6,
      sahihain: 5,
      bukhari: 4,
      muslim: 4,
      sunan: 3,
      lampiran: 2,
    };

    return [...matched].sort((a, b) => {
      const stA = rijalNarrationStatsMap[a.id];
      const stB = rijalNarrationStatsMap[b.id];
      const totalA = stA?.totalRiwayat ?? 0;
      const totalB = stB?.totalRiwayat ?? 0;
      if (totalB !== totalA) return totalB - totalA;

      const sahihA = stA?.sahihCount ?? 0;
      const sahihB = stB?.sahihCount ?? 0;
      if (sahihB !== sahihA) return sahihB - sahihA;

      const hasanA = stA?.hasanCount ?? 0;
      const hasanB = stB?.hasanCount ?? 0;
      if (hasanB !== hasanA) return hasanB - hasanA;

      const rwA = rumuzWeight[a.rumuzGroup] ?? 1;
      const rwB = rumuzWeight[b.rumuzGroup] ?? 1;
      if (rwB !== rwA) return rwB - rwA;

      return a.noInduk - b.noInduk;
    });
  }, [
    selectedBookId,
    subView,
    masterDirectory,
    query,
    category,
    selectedBabKey,
    selectedRumuzGroup,
    auditStatusFilter,
    sortMode,
    kunyahGapFilter,
    rijalNarrationStatsMap,
  ]);

  // Active book's full narrator catalog (Silsilah 4 Kitab + 5 Kitab Al-Kuna + reactive updates)
  const activeBookCatalog = useMemo(() => {
    if (!selectedBookId) return [];
    return getMergedBookCatalog(selectedBookId, auditStore);
  }, [selectedBookId, auditStore]);

  const filteredBookEntries = useMemo(() => {
    if (activeBookCatalog.length === 0) return activeBookCatalog;
    const q = normalizeSearch(query);
    if (
      !q &&
      category === 'Semua' &&
      selectedBabKey === 'semua' &&
      selectedRumuzGroup === 'semua' &&
      auditStatusFilter === 'semua' &&
      kunyahGapFilter === 'semua'
    ) {
      return activeBookCatalog;
    }
    const numQuery = Number(query.trim().replace(/^#/, ''));
    const isExactNum = !Number.isNaN(numQuery) && numQuery >= 1;

    return activeBookCatalog.filter((e) => {
      if (category !== 'Semua' && e.kategori !== category) return false;
      if (selectedBabKey !== 'semua' && e.babKey !== selectedBabKey) return false;
      if (selectedRumuzGroup !== 'semua' && e.rumuzGroup !== selectedRumuzGroup) return false;
      if (auditStatusFilter !== 'semua' && e.auditStatus !== auditStatusFilter) return false;
      if (!matchesKunyahGapFilter(e, kunyahGapFilter)) return false;
      if (!q) return true;
      if (isExactNum && (e.noEntri === numQuery || e.noIndukPerawi === numQuery)) return true;

      const haystack = normalizeSearch(
        `${e.noEntri} ${e.namaPerawi} ${e.namaArab} ${e.kunyah} ${e.negeri} ${e.martabatJarhTadil} ${e.tabaqah} ${e.rumuzCode} ${e.petikanArab}`
      );
      return haystack.includes(q);
    });
  }, [
    activeBookCatalog,
    query,
    category,
    selectedBabKey,
    selectedRumuzGroup,
    auditStatusFilter,
    kunyahGapFilter,
  ]);

  const filteredBooksMeta = useMemo(() => {
    if (selectedBookId) {
      return RIJAL_BOOKS_DATA.filter((b) => b.id === selectedBookId);
    }
    return RIJAL_BOOKS_DATA;
  }, [selectedBookId]);

  const activeBook = useMemo(
    () => RIJAL_BOOKS_DATA.find((b) => b.id === selectedBookId) ?? null,
    [selectedBookId]
  );

  const selectedRijal = useMemo(
    () => getMergedRijalById(selectedRijalId, auditStore),
    [selectedRijalId, auditStore]
  );

  // Translation cache state (IndexedDB + live Kaedah Mustakim) for continuous book reader
  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, RijalTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  // Full Turath.io JSON payload lazy-loaded for the selected Rijal book (supports sharded multi-volume books)
  const [loadedRijalJsonPayload, setLoadedRijalJsonPayload] = useState<{
    bookMeta: TurathReaderBookMeta;
    pages: TurathReaderPageSection[];
    tocItems: TurathReaderTocItem[];
    entryBySectionId: Record<string, RijalBookCatalogEntry>;
    initialTranslations: Record<string, RijalTranslationStateItem>;
  } | null>(null);
  const [isLoadingRijalBook, setIsLoadingRijalBook] = useState(false);
  const [rijalLoadError, setRijalLoadError] = useState<string | null>(null);
  const loadedRijalBooksCacheRef = useRef<
    Record<
      string,
      {
        bookMeta: TurathReaderBookMeta;
        pages: TurathReaderPageSection[];
        tocItems: TurathReaderTocItem[];
        entryBySectionId: Record<string, RijalBookCatalogEntry>;
        initialTranslations: Record<string, RijalTranslationStateItem>;
      }
    >
  >({});
  const rijalLoadSeqRef = useRef(0);

  const loadRijalBookJson = useCallback(
    async (book: (typeof RIJAL_BOOKS_DATA)[number]) => {
      const reqSeq = ++rijalLoadSeqRef.current;
      setIsLoadingRijalBook(true);
      setRijalLoadError(null);
      try {
        let cached = loadedRijalBooksCacheRef.current[book.id];
        if (!cached) {
          const rawJson = await fetchShardedBookJson<Record<string, unknown>>(
            `/data/rijal/${book.id}.json`
          );
          const rawHalaman = Array.isArray(rawJson.halaman) ? rawJson.halaman : [];
          if (rawHalaman.length > 0) {
            const parseSafeJilid = (v: unknown): number => {
              if (typeof v === 'number' && Number.isFinite(v)) return v;
              const s = String(v ?? '').trim();
              return s !== '' && Number.isFinite(Number(s)) ? Number(s) : 1;
            };
            const turathId =
              typeof rawJson.turath_id === 'number' && rawJson.turath_id > 0
                ? rawJson.turath_id
                : null;
            const bookMeta: TurathReaderBookMeta = {
              id: book.id,
              nama_arab: String(rawJson.nama_arab || book.judulArab),
              nama_melayu: String(rawJson.nama_melayu || `${book.judul} (${book.judulRingkas})`),
              pengarang: String(rawJson.pengarang || book.pengarang),
              tahun_wafat: String(rawJson.tahun_wafat || book.tahunWafat),
              kategori:
                book.bookCategory === 'al-kuna'
                  ? "Ilmu Rijal · Al-Kuna wa al-Asma'"
                  : 'Ilmu Rijal · Silsilah Al-Kamal – Taqrib',
              sumber_json: `/data/rijal/${book.id}.json`,
              sumber_utama: String(
                rawJson.sumber_utama ||
                  (book.penerbit
                    ? `${book.penerbit} (${book.anggaranJilidRingkas})`
                    : book.anggaranJilidRingkas)
              ),
              pautan_sumber: {
                turath: turathId ? `https://app.turath.io/book/${turathId}` : 'https://app.turath.io',
                shamela: turathId
                  ? `https://shamela.ws/book/${turathId}`
                  : book.shamelaUrl || 'https://shamela.ws',
                archive: 'https://archive.org',
                islamweb: 'https://www.islamweb.net',
              },
            };

            const initialTranslations: Record<string, RijalTranslationStateItem> = {};
            const pages: TurathReaderPageSection[] = rawHalaman.map((raw, idx) => {
              const item = (raw ?? {}) as Record<string, unknown>;
              const inlineMalay =
                typeof item.terjemahan_melayu === 'string' ? item.terjemahan_melayu.trim() : '';
              const page: TurathReaderPageSection = {
                id: String(item.id || `${book.id}-sec-${idx + 1}`),
                jilid: parseSafeJilid(item.jilid),
                muka_surat: Number(item.muka_surat) || idx + 1,
                bab_id: String(item.bab_id || `${book.id}-bab-${idx + 1}`),
                tajuk: String(item.tajuk || bookMeta.nama_arab),
                sub_tajuk: item.sub_tajuk ? String(item.sub_tajuk) : undefined,
                tajuk_melayu: item.tajuk_melayu ? String(item.tajuk_melayu) : undefined,
                teks_arab: String(item.teks_arab || ''),
                terjemahan_melayu: inlineMalay || undefined,
                nota_kaki: item.nota_kaki ? String(item.nota_kaki) : undefined,
                sumber_halaman: item.sumber_halaman
                  ? String(item.sumber_halaman)
                  : bookMeta.pautan_sumber.turath,
              };
              if (inlineMalay.length > 0) {
                const key = buildRijalTranslationCacheKey(book.id, page.jilid, page.muka_surat);
                if (!initialTranslations[key]) {
                  initialTranslations[key] = {
                    cacheKey: key,
                    bookId: book.id,
                    jilid: page.jilid,
                    muka_surat: page.muka_surat,
                    tajuk_arab: page.tajuk,
                    tajuk_melayu: page.tajuk_melayu || page.tajuk,
                    terjemahan_melayu: inlineMalay,
                    nota_kaki_melayu: page.nota_kaki || '',
                    kaedah: 'Kaedah Mustakim',
                    updatedAt: 0,
                    status_sumber: 'cache',
                  };
                }
              }
              return page;
            });

            const rawToc = Array.isArray(rawJson.senarai_tajuk) ? rawJson.senarai_tajuk : [];
            const tocItems: TurathReaderTocItem[] = rawToc.map((raw, idx) => {
              const t = (raw ?? {}) as Record<string, unknown>;
              const rawLevel = Number(t.level) || 1;
              const level: 1 | 2 | 3 = rawLevel === 2 ? 2 : rawLevel >= 3 ? 3 : 1;
              return {
                id: String(t.id || `${book.id}-toc-${idx + 1}`),
                tajuk: String(t.tajuk || bookMeta.nama_arab),
                tajuk_melayu: t.tajuk_melayu ? String(t.tajuk_melayu) : undefined,
                level,
                jilid: parseSafeJilid(t.jilid),
                muka_surat: Number(t.muka_surat) || idx + 1,
                section_id: String(
                  t.section_id || pages[idx]?.id || pages[0]?.id || `${book.id}-sec-1`
                ),
              };
            });

            cached = {
              bookMeta,
              pages,
              tocItems,
              entryBySectionId: {},
              initialTranslations,
            };
            loadedRijalBooksCacheRef.current[book.id] = cached;
          }
        }
        if (rijalLoadSeqRef.current !== reqSeq) return;
        setLoadedRijalJsonPayload(cached || null);
      } catch {
        if (rijalLoadSeqRef.current !== reqSeq) return;
        setLoadedRijalJsonPayload(null);
      } finally {
        if (rijalLoadSeqRef.current === reqSeq) {
          setIsLoadingRijalBook(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    if (!activeBook) {
      rijalLoadSeqRef.current += 1;
      setLoadedRijalJsonPayload(null);
      setRijalLoadError(null);
      setIsLoadingRijalBook(false);
      return;
    }
    void loadRijalBookJson(activeBook);
  }, [activeBook, loadRijalBookJson]);

  // Build fallback continuous reader payload from activeBookCatalog when full JSON is unavailable
  const fallbackRijalTurathPayload = useMemo(() => {
    if (!activeBook || activeBookCatalog.length === 0) return null;

    const bookMeta: TurathReaderBookMeta = {
      id: activeBook.id,
      nama_arab: activeBook.judulArab,
      nama_melayu: `${activeBook.judul} (${activeBook.judulRingkas})`,
      pengarang: activeBook.pengarang,
      tahun_wafat: activeBook.tahunWafat,
      kategori:
        activeBook.bookCategory === 'al-kuna'
          ? "Ilmu Rijal · Al-Kuna wa al-Asma'"
          : 'Ilmu Rijal · Silsilah Al-Kamal – Taqrib',
      sumber_json: `data/rijal/${activeBook.id}.json`,
      sumber_utama: activeBook.penerbit
        ? `${activeBook.penerbit} (${activeBook.anggaranJilidRingkas})`
        : activeBook.anggaranJilidRingkas,
      pautan_sumber: {
        turath: 'https://turath.io',
        shamela: activeBook.shamelaUrl || 'https://shamela.ws',
        archive: 'https://archive.org',
        islamweb: 'https://www.islamweb.net',
      },
    };

    const entryBySectionId: Record<string, RijalBookCatalogEntry> = {};
    const pages: TurathReaderPageSection[] = [];
    const entriesByBabKey = new Map<
      string,
      { babAbjad: string; babArab: string; entries: RijalBookCatalogEntry[] }
    >();

    for (const entry of activeBookCatalog) {
      entryBySectionId[entry.id] = entry;
      const babSection = RIJAL_BAB_SECTIONS.find((b) => b.key === entry.babKey);
      const babArabLabel = babSection?.labelArab || entry.babAbjad;

      pages.push({
        id: entry.id,
        jilid: entry.jilid || 1,
        muka_surat: entry.noEntri,
        bab_id: entry.babKey,
        tajuk: `${entry.noEntri}. ${entry.namaArab} (${entry.rumuzCode})`,
        sub_tajuk: `${entry.namaPerawi} · ${entry.kunyah} · ${entry.negeri} · ${entry.tahunWafat}`,
        tajuk_melayu: `${entry.namaPerawi} (${entry.kunyah}) — ${entry.babAbjad}`,
        teks_arab: entry.petikanArab,
        sumber_halaman: `Jilid ${entry.jilid} · m/s ${entry.mukaSurat.toLocaleString('ms-MY')} · Entri #${entry.noEntri.toLocaleString('ms-MY')} · Induk #${entry.noIndukPerawi.toLocaleString('ms-MY')}`,
      });

      let group = entriesByBabKey.get(entry.babKey);
      if (!group) {
        group = {
          babAbjad: entry.babAbjad,
          babArab: babArabLabel,
          entries: [],
        };
        entriesByBabKey.set(entry.babKey, group);
      }
      group.entries.push(entry);
    }

    // Build hierarchical TOC items (Level 1 = Alphabetical Bab, Level 2 = Narrator entries inside that Bab)
    const tocItems: TurathReaderTocItem[] = [];
    for (const [babKey, group] of entriesByBabKey.entries()) {
      const firstEntry = group.entries[0];
      if (!firstEntry) continue;

      tocItems.push({
        id: `toc-bab-${babKey}`,
        tajuk: `${group.babArab} — ${group.babAbjad} (${group.entries.length.toLocaleString('ms-MY')} Perawi)`,
        tajuk_melayu: `${group.babAbjad} (${group.entries.length.toLocaleString('ms-MY')} Perawi)`,
        level: 1,
        jilid: firstEntry.jilid || 1,
        muka_surat: firstEntry.noEntri,
        section_id: firstEntry.id,
      });

      // Sample up to 35 narrator entries per alphabetical chapter so accordion expand in TOC is instant
      const totalInBab = group.entries.length;
      const step = totalInBab <= 35 ? 1 : Math.max(1, Math.floor(totalInBab / 30));
      for (let i = 0; i < totalInBab; i += step) {
        const e = group.entries[i];
        tocItems.push({
          id: `toc-entry-${e.id}`,
          tajuk: `#${e.noEntri} ${e.namaArab} (${e.rumuzCode})`,
          tajuk_melayu: `${e.namaPerawi} · ${e.kunyah} (${e.tahunWafat})`,
          level: 2,
          jilid: e.jilid || 1,
          muka_surat: e.noEntri,
          section_id: e.id,
        });
      }
    }

    return {
      bookMeta,
      pages,
      tocItems,
      entryBySectionId,
      initialTranslations: {} as Record<string, RijalTranslationStateItem>,
    };
  }, [activeBook, activeBookCatalog]);

  const rijalTurathPayload = loadedRijalJsonPayload || fallbackRijalTurathPayload;

  // Load cached translations from IndexedDB when active Rijal book changes
  useEffect(() => {
    if (!activeBook) {
      setTranslationsByKey({});
      setTranslatingKeys({});
      setTranslationErrors({});
      return;
    }

    let cancelled = false;
    const bundled = rijalTurathPayload?.initialTranslations ?? {};
    void getAllCachedRijalTranslationsForBook(activeBook.id).then((cached) => {
      if (!cancelled) {
        const merged = { ...bundled, ...cached };
        setTranslationsByKey(merged);
        if (rijalTurathPayload?.pages) {
          void registerAndScanModuleBookPages({
            moduleId: 'perawi',
            bookId: activeBook.id,
            kitabNama: activeBook.judul,
            pages: rijalTurathPayload.pages,
            translationsByKey: merged,
          });
        }
      }
    });

    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ moduleId?: string; bookId?: string }>).detail;
      if (detail?.moduleId && detail.moduleId !== 'perawi') return;
      if (detail?.bookId && detail.bookId !== activeBook.id) return;
      void getAllCachedRijalTranslationsForBook(activeBook.id).then((cached) => {
        if (!cancelled) {
          setTranslationsByKey({ ...bundled, ...cached });
        }
      });
    };
    window.addEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);

    return () => {
      cancelled = true;
      window.removeEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
    };
  }, [activeBook, rijalTurathPayload]);

  // Trigger On-Demand Kaedah Mustakim translation + IndexedDB save for a specific Rijal entry page
  const handleTranslateRijalPage = useCallback(
    async (page: TurathReaderPageSection, forceRefresh = false) => {
      if (!rijalTurathPayload) return;
      const cacheKey = buildRijalTranslationCacheKey(
        rijalTurathPayload.bookMeta.id,
        page.jilid,
        page.muka_surat
      );
      const entry = rijalTurathPayload.entryBySectionId[page.id];

      setTranslatingKeys((prev) => ({ ...prev, [cacheKey]: true }));
      setTranslationErrors((prev) => {
        const next = { ...prev };
        delete next[cacheKey];
        return next;
      });

      try {
        const item = await translateRijalPageWithMustakim({
          bookId: rijalTurathPayload.bookMeta.id,
          bookTitleMs: rijalTurathPayload.bookMeta.nama_melayu,
          jilid: page.jilid,
          muka_surat: page.muka_surat,
          tajuk_arab: page.tajuk,
          tajuk_melayu_hint: page.tajuk_melayu,
          teks_arab: page.teks_arab,
          nota_kaki: page.nota_kaki,
          fallbackTranslationMs: entry?.terjemahanMelayu || '',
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
    [rijalTurathPayload]
  );

  const handleOpenEditProfile = (r: RijalDirectoryEntry) => {
    setEditKunyah(r.kunyah);
    setEditTahunLahir(r.tahunLahir !== null ? String(r.tahunLahir) : '');
    setEditTahunWafat(r.tahunWafatDetail !== null ? String(r.tahunWafatDetail) : '');
    setEditTahunLiqa(r.tahunLiqa ?? '');
    setEditTahunJadiMurid(r.tahunJadiMurid ?? '');
    setEditGuru(r.guruUtama.join(', '));
    setEditMurid(r.muridUtama.join(', '));
    setEditJarh(r.jarhWaTadil);
    setEditResolveAmbiguity(r.auditStatus === 'needs_review');
    setEditingProfile(true);
  };

  const handleSaveProfileEdit = (r: RijalDirectoryEntry) => {
    const saved = upsertRijalNarratorProfile({
      id: r.id,
      nama: r.nama,
      namaArab: r.namaArab,
      kunyah: editKunyah.trim() || 'Tidak direkodkan dalam teks',
      tahunLahir: editTahunLahir.trim() || null,
      tahunWafatDetail: editTahunWafat.trim() || null,
      tahunLiqa: editTahunLiqa.trim() || null,
      tahunJadiMurid: editTahunJadiMurid.trim() || null,
      guruUtama: editGuru
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      muridUtama: editMurid
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      jarhWaTadil: editJarh.trim() || r.jarhWaTadil,
      resolveAmbiguity: editResolveAmbiguity,
    });
    setEditingProfile(false);
    setAuditFeedback({
      kind: 'ok',
      text: `Rekod kronologi & audit "${saved.nama}" disimpan ke IndexedDB/localStorage (Status: ${saved.auditStatus}).`,
    });
  };

  const handleAddNewNarrator = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNama.trim()) return;
    const created = upsertRijalNarratorProfile({
      nama: newNama.trim(),
      namaArab: newNamaArab.trim() || newNama.trim(),
      kunyah: newKunyah.trim() || 'Tidak direkodkan dalam teks',
      kategori: newKategori,
      negeri: newNegeri.trim() || 'Madinah Al-Munawwarah',
      tahunLahir: newTahunLahir.trim() || null,
      tahunWafatDetail: newTahunWafat.trim() || null,
      tahunLiqa: newTahunLiqa.trim() || null,
      tahunJadiMurid: newTahunJadiMurid.trim() || null,
      jarhWaTadil: newJarh.trim() || 'Thiqah',
    });
    setShowAddModal(false);
    setNewNama('');
    setNewNamaArab('');
    setNewKunyah('');
    setNewTahunLahir('');
    setNewTahunWafat('');
    setNewTahunLiqa('');
    setNewTahunJadiMurid('');
    setAuditFeedback({
      kind: 'ok',
      text: `Perawi baharu "${created.nama}" berjaya didaftarkan ke storan lokal (${created.auditStatus}).`,
    });
    onSelectRijal(created.id);
  };

  const handleExportRijalJson = () => {
    const jsonText = exportRijalAuditJson(masterDirectory);
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kitab18-rijal-audit-9kitab-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setAuditFeedback({
      kind: 'ok',
      text: `Fail sandaran .JSON Perawi & Audit 9 Kitab Rijal & Al-Kuna (${masterDirectory.length.toLocaleString('ms-MY')} rekod) berjaya dieksport.`,
    });
  };

  const handleImportRijalJsonFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = importRijalAuditJson(text);
      setAuditFeedback({
        kind: 'ok',
        text: `Import "${file.name}" selesai: ${res.importedCount} rekod dikemas kini (${res.partialCount} rekod separa tanpa needs_review berlebihan, ${res.preservedVerifiedCount} rekod verified sedia ada dilindungi).`,
      });
    } catch (err) {
      setAuditFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Gagal membaca fail JSON Rijal.',
      });
    }
  };

  const handleJumpToEntryNumber = () => {
    const num = Number(jumpNumberInput.trim().replace(/^#/, ''));
    if (Number.isNaN(num) || num < 1) return;

    if (selectedBookId) {
      const idx = filteredBookEntries.findIndex((e) => e.noEntri >= num);
      if (idx !== -1) {
        setBookPage(Math.floor(idx / BOOK_ENTRIES_PAGE_SIZE) + 1);
      }
    } else {
      const idx = filteredMasterRijal.findIndex((r) => r.noInduk >= num);
      if (idx !== -1) {
        setDirPage(Math.floor(idx / DIRECTORY_PAGE_SIZE) + 1);
      }
    }
  };

  // Full Profile View when any of the 11,040 Rijal narrators is selected
  if (selectedRijal) {
    const relatedHadiths =
      rijalHadithsMap[selectedRijal.id] ??
      rijalHadithsMap[resolveCanonicalRijalId(selectedRijal.id)] ??
      [];
    const spellingInfo = getPerawiSpellingInfo(selectedRijal);
    const arabicProfile = buildArabicRijalFallback(selectedRijal.id, selectedRijal);
    const wafatResolution = resolveMandatoryTahunWafatFourBooksAndDarjat(selectedRijal);
    const canonicalStandardJson = buildCanonicalNarratorStandardJson(
      selectedRijal,
      relatedHadiths,
      kitabMap
    );
    const rStats = rijalNarrationStatsMap[selectedRijal.id] ?? {
      totalRiwayat: relatedHadiths.length,
      sahihCount: relatedHadiths.filter((h) => h.status === 'Sahih').length,
      hasanCount: relatedHadiths.filter((h) => h.status === 'Hasan').length,
      daifCount: relatedHadiths.filter((h) => h.status !== 'Sahih' && h.status !== 'Hasan').length,
    };

    const kitabCounts: { kitab: Kitab; count: number }[] = [];
    const countRecord: Record<string, number> = {};
    for (const h of relatedHadiths) {
      countRecord[h.kitabId] = (countRecord[h.kitabId] ?? 0) + 1;
    }
    Object.entries(countRecord).forEach(([kId, count]) => {
      const kitab = kitabMap[kId];
      if (kitab) kitabCounts.push({ kitab, count });
    });
    kitabCounts.sort((a, b) => b.count - a.count);
    const maxCount = Math.max(1, ...kitabCounts.map((k) => k.count));

    return (
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectRijal(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3.5 py-2 text-sm font-semibold text-[#244B37] transition-colors hover:bg-[#D8EDE1]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Direktori {MASTER_RIJAL_TOTAL.toLocaleString('ms-MY')} Perawi &amp; 9 Kitab Rijal
          </button>

          <div className="flex flex-wrap items-center gap-1.5 text-sm">
            <span className="rounded-lg border border-[#4E8F6C] bg-[#183627] px-2.5 py-1 font-bold text-white">
              ID Piawai: {canonicalStandardJson.id} ({canonicalStandardJson.canonical_narrator_id})
            </span>
            <span className="rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 font-bold text-[#183627]">
              No. Induk #{selectedRijal.noInduk.toLocaleString('ms-MY')} / {MASTER_RIJAL_TOTAL.toLocaleString('ms-MY')}
            </span>
            <span className="rounded-lg border border-[#7DB596] bg-[#E2F3EA] px-2.5 py-1 font-bold text-[#14472C]">
              {rStats.totalRiwayat} Riwayat ({rStats.sahihCount} Sahih · {rStats.hasanCount} Hasan)
            </span>
            <span className="rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1 font-bold text-[#2F684B]">
              Rumuz: {selectedRijal.rumuzKutub}
            </span>
          </div>
        </div>

        {/* Main Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] shadow-xs">
          <div className="border-b border-[#D8EDE1] bg-[#EEF7F2]/80 px-6 py-5">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#4E8F6C]">
                  {selectedRijal.kategori === 'Sahabat'
                    ? 'Sahabat Nabi ﷺ'
                    : selectedRijal.kategori === 'Imam Perawi'
                    ? 'Imam Mukharrij / Syuyukh Kutub al-Sittah'
                    : "Tabi'in & Atba' At-Tabi'in"}{' '}
                  · {selectedRijal.tahunWafat} · {selectedRijal.babAbjad}
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-[#183627]">
                  {selectedRijal.nama}
                </h2>
                <p className="text-sm text-[#4B6B5A]">
                  Kunyah / Gelaran: <strong className="text-[#244B37]">{selectedRijal.kunyah}</strong>
                </p>
              </div>

              <p className="font-arabic text-right text-2xl font-bold text-[#2F684B] md:text-3xl">
                {selectedRijal.namaArab}
              </p>
            </div>
          </div>

          <div className="space-y-6 p-6">
            {/* Key Archival Attributes */}
            <dl className="grid grid-cols-1 gap-4 border-b border-[#E2F1E8] pb-6 sm:grid-cols-3">
              <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3.5">
                <dt className="text-[13px] font-semibold text-[#527462]">Tabaqah / Generasi</dt>
                <dd className="mt-1 text-sm font-semibold leading-relaxed text-[#183627]">
                  {selectedRijal.tabaqah}
                </dd>
              </div>
              <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3.5">
                <dt className="flex items-center gap-1 text-[13px] font-semibold text-[#527462]">
                  <MapPin className="h-3.5 w-3.5 text-[#4E8F6C]" />
                  Pusat Keilmuan / Negeri
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#183627]">{selectedRijal.negeri}</dd>
              </div>
              <div className="rounded-xl border border-[#D8EDE1] bg-[#FFF8E7]/75 p-3.5">
                <dt className="flex items-center gap-1 text-[13px] font-semibold text-[#6F5B2D]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#6F5B2D]" />
                  Penilaian Jarh wa Ta’dil
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#183627]">
                  {selectedRijal.jarhWaTadil} ({canonicalStandardJson.status_kredibiliti.toUpperCase()})
                </dd>
              </div>
            </dl>

            {/* 4 Medan Kronologi & Status Audit Kelengkapan + Semakan Wajib Tahun Wafat 4 Kitab Rijal */}
            <div className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#F4FAF7] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Clock className="h-4 w-4 text-[#4E8F6C]" />
                  <h3 className="text-[15px] font-bold text-[#183627]">
                    Kronologi Perawi, Semakan Wajib Tahun Wafat (4 Kitab Rijal) &amp; Audit Kelengkapan
                  </h3>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-bold ${
                      AUDIT_STATUS_BADGE[selectedRijal.auditStatus].classes
                    }`}
                  >
                    {AUDIT_STATUS_BADGE[selectedRijal.auditStatus].label}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowStandardJsonSchema((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#4E8F6C] bg-[#EEF7F2] px-2.5 py-1 text-[13px] font-bold text-[#183627] hover:bg-[#D8EDE1]"
                  >
                    <BookText className="h-3 w-3 text-[#4E8F6C]" />
                    {showStandardJsonSchema
                      ? 'Tutup Skema JSON Induk'
                      : `Skema JSON Piawai (${canonicalStandardJson.id})`}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      editingProfile
                        ? setEditingProfile(false)
                        : handleOpenEditProfile(selectedRijal)
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-[#4E8F6C] bg-white px-2.5 py-1 text-[13px] font-bold text-[#183627] hover:bg-[#D8EDE1]"
                  >
                    <Edit3 className="h-3 w-3 text-[#4E8F6C]" />
                    {editingProfile ? 'Tutup Suntingan' : 'Sunting Kronologi / Sahkan'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {(
                  [
                    {
                      label: 'Tahun Lahir (tahunLahir)',
                      val: selectedRijal.tahunLahir,
                      status: selectedRijal.statusKelengkapanMedan.tahunLahir,
                    },
                    {
                      label: 'Tahun Wafat (tahunWafat - WAJIB)',
                      val: wafatResolution.tahunWafatResolved,
                      status: selectedRijal.statusKelengkapanMedan.tahunWafat,
                    },
                    {
                      label: "Tahun Liqa' (tahunLiqa)",
                      val: selectedRijal.tahunLiqa,
                      status: selectedRijal.statusKelengkapanMedan.tahunLiqa,
                    },
                    {
                      label: 'Tahun Jadi Murid (tahunJadiMurid)',
                      val: selectedRijal.tahunJadiMurid,
                      status: selectedRijal.statusKelengkapanMedan.tahunJadiMurid,
                    },
                  ] as const
                ).map((item) => {
                  const badge = getFieldStatusPill(item.status);
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#D8EDE1] bg-white p-3 text-sm"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-[#527462]">
                          {item.label}
                        </span>
                        <span className={`rounded px-1.5 py-0.5 text-[9.5px] font-bold ${badge.classes}`}>
                          {badge.label}
                        </span>
                      </div>
                      <p className="mt-1 font-semibold text-[#183627]">
                        {item.val !== null && String(item.val).trim() !== ''
                          ? String(item.val)
                          : 'Tidak direkodkan dalam teks (null)'}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Semakan Wajib Tahun Wafat 4 Kitab Rijal -> Modul Darjat Hadis */}
              <div className="rounded-xl border border-[#C6E4D2] bg-white p-3 text-[13px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-[#183627]">
                    Status Semakan Wajib Tahun Wafat (4 Kitab Rijal Utama → Kaedah Darjat Hadis):
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-bold ${
                      wafatResolution.tahun_wafat_status === 'direkodkan_4_kitab_rijal'
                        ? 'border-[#7DB596] bg-[#E2F3EA] text-[#14472C]'
                        : 'border-[#89B7D4] bg-[#E8F4FB] text-[#1A4B69]'
                    }`}
                  >
                    {wafatResolution.tahun_wafat_status}
                  </span>
                </div>
                <p className="mt-1 text-[#355A47]">
                  <strong>Sumber Tahun Wafat:</strong> {wafatResolution.sumber_tahun_wafat}
                </p>
                <p className="mt-0.5 text-xs text-[#527462]">
                  <strong>Urutan Semakan 4 Kitab Rijal:</strong>{' '}
                  {wafatResolution.checkedBooksOrder.join(' → ')}
                </p>
              </div>

              {/* Skema Data Induk JSON Perawi & 5 Kitab Rijal Kunyah */}
              {showStandardJsonSchema && (
                <div className="space-y-2 rounded-xl border border-[#9BCBB0] bg-[#142A1E] p-3.5 text-sm text-[#E4F5EC]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-[#A5E3C2]">
                        Skema Data Induk JSON Perawi &amp; 5 Kitab Rijal Kunyah ({canonicalStandardJson.id})
                      </p>
                      <p className="text-[12.5px] text-[#B8DEC8]">
                        Mematuhi struktur piawai `canonical_narrator_id`, `kunyah_aliases`, `unresolved_kunyah`, `sumber_tahun_wafat`, `tahun_wafat_status`, `rujukan_kitab_rijal` &amp; `rujukan_kitab_kuna`.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (typeof navigator !== 'undefined' && navigator.clipboard) {
                            void navigator.clipboard.writeText(
                              JSON.stringify(canonicalStandardJson, null, 2)
                            );
                            setAuditFeedback({
                              kind: 'ok',
                              text: `Skema JSON Piawai ${canonicalStandardJson.id} (${canonicalStandardJson.nama_utama}) disalin ke papan keratan.`,
                            });
                          }
                        }}
                        className="rounded-lg bg-[#4E8F6C] px-2.5 py-1 text-[12.5px] font-bold text-white hover:bg-[#3A7455]"
                      >
                        Salin JSON Piawai
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const blob = new Blob(
                            [JSON.stringify(canonicalStandardJson, null, 2)],
                            { type: 'application/json' }
                          );
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `${canonicalStandardJson.id}-${canonicalStandardJson.canonical_narrator_id}.json`;
                          document.body.appendChild(a);
                          a.click();
                          document.body.removeChild(a);
                          URL.revokeObjectURL(url);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#7DB596] bg-[#1E3F2D] px-2.5 py-1 text-[12.5px] font-bold text-[#E4F5EC] hover:bg-[#29543D]"
                      >
                        <Download className="h-3 w-3" />
                        Muat Turun .JSON
                      </button>
                    </div>
                  </div>
                  <pre className="max-h-72 overflow-auto rounded-lg bg-[#0D1D14] p-3 font-mono text-[12.5px] leading-relaxed text-[#D0F0DF]">
                    {JSON.stringify(canonicalStandardJson, null, 2)}
                  </pre>
                </div>
              )}

              <p className="text-[13px] text-[#355A47]">
                <strong>Catatan Audit:</strong> {selectedRijal.auditNote}
              </p>

              {auditFeedback && (
                <div
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-sm font-semibold ${
                    auditFeedback.kind === 'ok'
                      ? 'border-[#9BCBB0] bg-[#E5F4EC] text-[#14472C]'
                      : 'border-[#E1ADA9] bg-[#FDECEB] text-[#7A2D28]'
                  }`}
                >
                  <span>{auditFeedback.text}</span>
                  <button type="button" onClick={() => setAuditFeedback(null)}>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {editingProfile && (
                <div className="space-y-3 rounded-xl border border-[#9CCBB0] bg-white p-3.5 text-sm">
                  <p className="font-bold text-[#183627]">
                    Kemaskini Medan Kronologi &amp; Identiti Perawi (Disimpan ke IndexedDB / localStorage)
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#315D47]">
                        Tahun Lahir (biar kosong = null)
                      </label>
                      <input
                        type="text"
                        value={editTahunLahir}
                        onChange={(e) => setEditTahunLahir(e.target.value)}
                        placeholder="cth: 129 H"
                        className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#315D47]">
                        Tahun Wafat (biar kosong = null)
                      </label>
                      <input
                        type="text"
                        value={editTahunWafat}
                        onChange={(e) => setEditTahunWafat(e.target.value)}
                        placeholder="cth: 197 H"
                        className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#315D47]">
                        Tahun Liqa&apos; (biar kosong = null)
                      </label>
                      <input
                        type="text"
                        value={editTahunLiqa}
                        onChange={(e) => setEditTahunLiqa(e.target.value)}
                        placeholder="cth: Pertemuan di Kufah ~145 H"
                        className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#315D47]">
                        Tahun Jadi Murid (biar kosong = null)
                      </label>
                      <input
                        type="text"
                        value={editTahunJadiMurid}
                        onChange={(e) => setEditTahunJadiMurid(e.target.value)}
                        placeholder="cth: Sekitar 143 H"
                        className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#315D47]">
                        Kunyah
                      </label>
                      <input
                        type="text"
                        value={editKunyah}
                        onChange={(e) => setEditKunyah(e.target.value)}
                        className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#315D47]">
                        Jarh wa Ta&apos;dil
                      </label>
                      <input
                        type="text"
                        value={editJarh}
                        onChange={(e) => setEditJarh(e.target.value)}
                        className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#315D47]">
                        Guru Utama (dipisahkan koma)
                      </label>
                      <input
                        type="text"
                        value={editGuru}
                        onChange={(e) => setEditGuru(e.target.value)}
                        className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#315D47]">
                        Murid Utama (dipisahkan koma)
                      </label>
                      <input
                        type="text"
                        value={editMurid}
                        onChange={(e) => setEditMurid(e.target.value)}
                        className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#183627]">
                      <input
                        type="checkbox"
                        checked={editResolveAmbiguity}
                        onChange={(e) => setEditResolveAmbiguity(e.target.checked)}
                        className="h-3.5 w-3.5 accent-[#4E8F6C]"
                      />
                      Sahkan identiti &amp; tutup bendera kekaburan (needs_review)
                    </label>
                    <button
                      type="button"
                      onClick={() => handleSaveProfileEdit(selectedRijal)}
                      className="rounded-xl bg-[#4E8F6C] px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-[#3E7B5A]"
                    >
                      Simpan Rekod Perawi
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Kad Kunyah, Pengesahan Sanad & Pengisian Silang 5 Kitab Al-Kuna */}
            <div className="space-y-3 rounded-2xl border border-[#A5D3B8] bg-[#EEF7F2]/80 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <UserCheck className="h-4 w-4 text-[#246644]" />
                  <h3 className="text-[15px] font-bold text-[#183627]">
                    Pengesahan Kunyah, Liqa&apos;, Mu&apos;assarah &amp; Pautan 5 Kitab Al-Kuna
                  </h3>
                  {selectedRijal.namaTidakDisahkan ? (
                    <span className="rounded-md border border-[#DFC690] bg-[#FFF6DF] px-2 py-0.5 text-xs font-bold text-[#6E5118]">
                      Nama Asal Belum Disahkan (Perlu Al-Kuna)
                    </span>
                  ) : (
                    <span className="rounded-md border border-[#7DB596] bg-[#E2F3EA] px-2 py-0.5 text-xs font-bold text-[#14472C]">
                      {selectedRijal.statusPengesahanNama ?? 'Identiti Kunyah Diselaraskan'}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const updated = applyKunaCrossFillForNarrator(selectedRijal.id);
                    if (updated) {
                      setAuditFeedback({
                        kind: 'ok',
                        text: `Profil "${updated.nama}" dilengkapkan melalui semakan silang 5 Kitab Al-Kuna (Kunyah, Umur Murid, Tahun Wafat Guru, Liqa' & Mu'assarah).`,
                      });
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-2.5 py-1 text-[13px] font-bold text-white hover:bg-[#3D7758]"
                >
                  <Sparkles className="h-3 w-3" />
                  Semak &amp; Lengkapkan Daripada 5 Kitab Al-Kuna
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-sm">
                <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
                  <span className="text-xs font-semibold text-[#527462]">Umur Murid</span>
                  <p className="mt-1 font-semibold text-[#183627]">
                    {selectedRijal.umurMurid ?? 'Belum direkodkan (isi silang via Al-Kuna)'}
                  </p>
                </div>
                <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
                  <span className="text-xs font-semibold text-[#527462]">Tahun Wafat Guru</span>
                  <p className="mt-1 font-semibold text-[#183627]">
                    {selectedRijal.tahunWafatGuru ?? 'Belum direkodkan (isi silang via Al-Kuna)'}
                  </p>
                </div>
                <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
                  <span className="text-xs font-semibold text-[#527462]">Liqa&apos; Terbukti</span>
                  <p className="mt-1 font-semibold text-[#183627]">
                    {selectedRijal.liqaTerbukti
                      ? `Ya — ${selectedRijal.liqaBuktiNote ?? 'Pertemuan terbukti'}`
                      : 'Belum disahkan dalam profil semasa'}
                  </p>
                </div>
                <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
                  <span className="text-xs font-semibold text-[#527462]">Mu&apos;assarah (Sezaman)</span>
                  <p className="mt-1 font-semibold text-[#183627]">
                    {selectedRijal.muassarahTerbukti
                      ? `Ya — ${selectedRijal.muassarahNote ?? 'Sezaman terbukti'}`
                      : 'Belum disahkan dalam profil semasa'}
                  </p>
                </div>
              </div>

              {/* Semakan Silang, Rujukan Silang & Analisis Silang (Perawi · Kitab Hadis · Hadis Daif · Darjat Hadis · Sirah) */}
              {(() => {
                const crossImpact = analyzeCrossModuleRijalImpact(
                  selectedRijal,
                  rijalNarrationStatsMap[selectedRijal.id]
                );
                return (
                  <div className="space-y-2 rounded-xl border border-[#B8DEC8] bg-white p-3.5 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#183627]">
                        Analisis Silang 5 Modul (Perawi · Kitab Hadis · Hadis Da’if · Darjat Hadis · Sirah):
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                        <span
                          className={`rounded px-2 py-0.5 ${
                            crossImpact.tanpaBinBinti
                              ? 'bg-[#FFF6DF] text-[#6E5118]'
                              : 'bg-[#E2F3EA] text-[#14472C]'
                          }`}
                        >
                          tanpaBinBinti: {crossImpact.tanpaBinBinti ? 'Ya (Perlu Al-Kuna)' : 'Tidak (Nasab Lengkap)'}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 ${
                            crossImpact.gelaranSahaja
                              ? 'bg-[#FFF6DF] text-[#6E5118]'
                              : 'bg-[#E2F3EA] text-[#14472C]'
                          }`}
                        >
                          gelaranSahaja: {crossImpact.gelaranSahaja ? 'Ya (Kunyah/Laqab)' : 'Tidak (Nama Sebenar)'}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5 text-[13px]">
                      <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
                        <p className="font-bold text-[#246644]">1. Modul Perawi &amp; Al-Kuna</p>
                        <p className="mt-0.5 text-[#355A47]">{crossImpact.perawiVerdict}</p>
                      </div>
                      <div className="flex flex-col justify-between rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
                        <div>
                          <p className="font-bold text-[#246644]">2. Modul Kitab Hadis (21 Kitab)</p>
                          <p className="mt-0.5 text-[#355A47]">{crossImpact.kitabHadisImpact}</p>
                        </div>
                        {(relatedHadiths.length > 0 || onOpenKitabHadith) && (
                          <button
                            type="button"
                            onClick={() => {
                              if (relatedHadiths.length > 0) {
                                onJumpToHadith(relatedHadiths[0].kitabId, relatedHadiths[0].id);
                              } else {
                                onOpenKitabHadith?.('bukhari');
                              }
                            }}
                            className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4E8F6C] hover:underline"
                          >
                            Buka Modul Kitab Hadis →
                          </button>
                        )}
                      </div>
                      <div className="flex flex-col justify-between rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
                        <div>
                          <p className="font-bold text-[#246644]">3. Modul Hadis Da’if &amp; Maudu’</p>
                          <p className="mt-0.5 text-[#355A47]">{crossImpact.hadisDaifImpact}</p>
                        </div>
                        {onOpenHadisDaif && (
                          <button
                            type="button"
                            onClick={() => onOpenHadisDaif()}
                            className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4E8F6C] hover:underline"
                          >
                            Buka Modul Hadis Da’if →
                          </button>
                        )}
                      </div>
                      <div className="flex flex-col justify-between rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
                        <div>
                          <p className="font-bold text-[#246644]">4. Modul Darjat Hadis</p>
                          <p className="mt-0.5 text-[#355A47]">{crossImpact.darjatHadisImpact}</p>
                        </div>
                        {onOpenDarjat && (
                          <button
                            type="button"
                            onClick={() => onOpenDarjat()}
                            className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4E8F6C] hover:underline"
                          >
                            Buka Modul Darjat Hadis →
                          </button>
                        )}
                      </div>
                      <div className="flex flex-col justify-between rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
                        <div>
                          <p className="font-bold text-[#246644]">5. Modul Sirah (7 Kitab)</p>
                          <p className="mt-0.5 text-[#355A47]">{crossImpact.sirahImpact}</p>
                        </div>
                        {onOpenSirah && (
                          <button
                            type="button"
                            onClick={() => onOpenSirah()}
                            className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4E8F6C] hover:underline"
                          >
                            Buka Modul Sirah →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Primary Classical Arabic Rijal & Jarh wa Ta'dil Block (Mastermind Arabic-First Source) */}
            <div className="space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#EEF7F2] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#246644]">
                  النَّصُّ الْعَرَبِيُّ الأَصْلِيُّ لِلرَّاوِي وَالْجَرْحِ وَالتَّعْدِيلِ (Teks Asal Bahasa Arab Jarh wa Ta’dil &amp; Thabaqat)
                </p>
                <span className="rounded-lg border border-[#9BCBB0] bg-[#D8EDE1] px-2.5 py-0.5 text-xs font-bold text-[#183627]">
                  Disahkan Dalam 9 Kitab Induk Rijal &amp; Al-Kuna
                </span>
              </div>
              <p className="font-arabic text-right text-lg leading-loose font-bold text-[#143022]" dir="rtl">
                {arabicProfile.jarhWaTadilArab}
              </p>
              <p className="font-arabic border-t border-[#D8EDE1] pt-2 text-right text-base leading-loose text-[#2F684B]" dir="rtl">
                {arabicProfile.اقوال_الأئمة_بالعربية}
              </p>
              <p className="text-[13px] text-[#4B6B5A]">
                {arabicProfile.malayStatusNote}
              </p>
            </div>

            {/* Cross-Reference Across All 9 Rijal & Al-Kuna Books */}
            <div className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#F4FAF7] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[15px] font-bold text-[#183627]">
                  Rekod Perawi Ini Dalam {RIJAL_BOOKS_DATA.length} Kitab Induk Ilmu Rijal &amp; Al-Kuna ({selectedRijal.booksIncluded.length} / {RIJAL_BOOKS_DATA.length} Kitab)
                </h3>
                <span className="text-sm font-semibold text-[#4E8F6C]">
                  Silsilah Al-Kamal – Taqrib (01–04) &amp; 5 Kitab Al-Kuna wa al-Asma&apos; (05–09)
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {RIJAL_BOOKS_DATA.map((book) => {
                  const entryNum = selectedRijal.bookEntryNumbers[book.id];
                  const isIncluded = Boolean(entryNum);
                  return (
                    <div
                      key={book.id}
                      className={`rounded-xl border p-3.5 text-sm ${
                        isIncluded
                          ? 'border-[#B8DEC8] bg-[#FAFDFB]'
                          : 'border-[#E2F1E8] bg-[#EEF7F2]/40 opacity-75'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                        <div>
                          <p className="font-bold text-[#183627]">
                            {String(book.urutan).padStart(2, '0')}. {book.judul}
                          </p>
                          <p className="text-[13px] text-[#4B6B5A]">{book.pengarang}</p>
                        </div>
                        {isIncluded ? (
                          <span className="rounded-lg bg-[#4E8F6C] px-2.5 py-0.5 text-[13px] font-bold text-white tabular-nums">
                            Entri #{entryNum?.toLocaleString('ms-MY')}
                          </span>
                        ) : (
                          <span className="rounded-lg border border-[#D8EDE1] bg-[#EEF7F2] px-2 py-0.5 text-xs font-semibold text-[#527462]">
                            {book.bookCategory === 'al-kuna' ? 'Kunyah Berasingan' : 'Zawa’id Kitab Lain'}
                          </span>
                        )}
                      </div>

                      {isIncluded ? (
                        <div className="mt-2 space-y-1.5">
                          <p className="font-arabic rounded-lg bg-[#F4FAF7] p-2 text-right text-base text-[#183627]" dir="rtl">
                            {book.bookCategory === 'al-kuna'
                              ? `كُنْيَتُهُ: ${selectedRijal.kunyah} — وَاسْمُهُ: ${selectedRijal.namaArab} (${selectedRijal.tahunWafat}).`
                              : book.id === 'taqrib-al-tahdhib'
                              ? `${selectedRijal.rumuzCode} : ${selectedRijal.namaArab} : ${selectedRijal.jarhWaTadil}، ${selectedRijal.tahunWafat}.`
                              : book.id === 'tahdhib-al-tahdhib'
                              ? `${selectedRijal.rumuzCode} : ${selectedRijal.namaArab}. قُلْتُ (ابْنُ حَجَرٍ): ${selectedRijal.jarhWaTadil}.`
                              : `${selectedRijal.rumuzCode} : ${selectedRijal.namaArab}، رَوَى عَنْ ${selectedRijal.guruUtama.slice(0, 2).join(' وَ')}، وَعَنْهُ ${selectedRijal.muridUtama.slice(0, 2).join(' وَ')}.`}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectRijal(null);
                              setSelectedBookId(book.id);
                              setSubView('kitab');
                              onSelectRijalBook?.(book.id);
                            }}
                            className="inline-flex items-center gap-1 text-[13px] font-bold text-[#4E8F6C] hover:text-[#183627]"
                          >
                            Buka Senarai Penuh {book.judulRingkas} ({book.totalLoadedEntries.toLocaleString('ms-MY')} Perawi) →
                          </button>
                        </div>
                      ) : (
                        <p className="mt-2 text-[13px] text-[#527462]">
                          {book.bookCategory === 'al-kuna'
                            ? 'Boleh dipautkan secara interaktif melalui pengisian silang Al-Kuna di atas.'
                            : 'Perawi ini ditambah dalam semakan kitab berikutnya (Zawa’id al-Mizzi / Ibn Hajar).'}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Biography & Scholarly Comments */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="space-y-2">
                <h3 className="text-[15px] font-bold text-[#183627]">Biografi Ringkas</h3>
                <p className="text-sm leading-relaxed text-[#355A47]">
                  {selectedRijal.biografiRingkas}
                </p>
              </div>

              <div className="space-y-2 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-4">
                <h3 className="text-[15px] font-bold text-[#183627]">
                  Ringkasan Pandangan Ulama Hadis
                </h3>
                <p className="text-sm leading-relaxed text-[#355A47]">
                  {selectedRijal.pandanganUlama}
                </p>
              </div>
            </div>

            {/* Canonical Spelling Check across Arab-Melayu, Arab-Indonesia & Arab-Fatani */}
            <div className="rounded-xl border border-[#C1DCF0] bg-[#E3F2FD]/45 p-4 text-sm">
              <p className="flex items-center gap-1.5 font-bold text-[#1E425E]">
                <Languages className="h-4 w-4" />
                Piawaian Ejaan Nama Perawi (Arab–Melayu · Arab–Indonesia · Arab–Fatani)
              </p>
              <p className="mt-1 font-bold text-[#183627]">{spellingInfo.canonical}</p>
              <p className="mt-1 leading-relaxed text-[#20455E]">{spellingInfo.variantsNote}</p>
              {spellingInfo.variants.length > 0 && (
                <p className="mt-1.5 text-[13px] text-[#355A47]">
                  <strong>Padanan carian disokong:</strong> {spellingInfo.variants.join(' · ')}
                </p>
              )}
            </div>

            {/* Teachers & Students */}
            <div className="grid grid-cols-1 gap-5 border-t border-[#E2F1E8] pt-5 sm:grid-cols-2">
              <div>
                <h3 className="mb-2 text-[15px] font-bold text-[#183627]">Guru-Guru Utama</h3>
                <ul className="space-y-1.5 text-sm text-[#355A47]">
                  {selectedRijal.guruUtama.map((guru) => (
                    <li key={guru} className="flex items-center gap-2">
                      <span className="text-[#68A684]" aria-hidden="true">•</span>
                      <span>{guru}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 text-[15px] font-bold text-[#183627]">Murid-Murid Utama</h3>
                <ul className="space-y-1.5 text-sm text-[#355A47]">
                  {selectedRijal.muridUtama.map((murid) => (
                    <li key={murid} className="flex items-center gap-2">
                      <span className="text-[#68A684]" aria-hidden="true">•</span>
                      <span>{murid}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Lidwa-Style Narrator Statistics Chart Across 21 Kitab */}
            {kitabCounts.length > 0 && (
              <div className="border-t border-[#E2F1E8] pt-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15px] font-bold text-[#183627]">
                    Statistik Riwayat dalam Koleksi 21 Kitab Hadis
                  </h3>
                  <span className="text-sm font-semibold text-[#4E8F6C] tabular-nums">
                    {relatedHadiths.length} hadis · {kitabCounts.length} kitab
                  </span>
                </div>
                <div className="space-y-2.5 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7]/70 p-4">
                  {kitabCounts.map(({ kitab, count }) => (
                    <div key={kitab.id} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-[#183627]">{kitab.nama}</span>
                        <span className="font-semibold text-[#315D47] tabular-nums">
                          {count} riwayat
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#DCECE2]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.max(14, (count / maxCount) * 100)}%`,
                            backgroundColor: kitab.theme.spine,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Hadiths List */}
            <div className="border-t border-[#E2F1E8] pt-5">
              <h3 className="mb-3 text-[15px] font-bold text-[#183627]">
                Hadis Berkaitan dalam Pangkalan Data ({relatedHadiths.length})
              </h3>
              {relatedHadiths.length === 0 ? (
                <p className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-4 text-sm text-[#527462]">
                  Perawi ini direkodkan dalam pangkalan data 9 Kitab Rijal Kutub al-Sittah &amp; Al-Kuna (Rumuz: {selectedRijal.rumuzKutub}).
                </p>
              ) : (
                <div className="space-y-3">
                  {relatedHadiths.slice(0, visibleLimit).map((hadith) => {
                    const kitab = kitabMap[hadith.kitabId];
                    if (!kitab) return null;
                    return (
                      <div
                        key={hadith.id}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-[#B8DEC8] bg-[#F4FAF7]/60 p-4 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0 space-y-1">
                          <p className="text-sm font-bold text-[#183627]">
                            {kitab.nama} · No. {hadith.noHadith} · {hadith.bab}
                          </p>
                          <p className="font-arabic line-clamp-1 text-right text-base text-[#244B37]">
                            {hadith.matanArab}
                          </p>
                          <p className="line-clamp-2 text-sm text-[#456856]">
                            &ldquo;{hadith.terjemahan}&rdquo;
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onJumpToHadith(kitab.id, hadith.id)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#4E8F6C] px-3.5 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3D7758]"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Buka Kitab Asal
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}

                  {relatedHadiths.length > visibleLimit && (
                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={() => setVisibleLimit((v) => v + 20)}
                        className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-5 py-2 text-sm font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
                      >
                        Papar 20 Riwayat Lagi ({visibleLimit} / {relatedHadiths.length.toLocaleString('ms-MY')})
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ============================================================================
  // VIEW 2: TURATH.IO CONTINUOUS FULL-BLEED BOOK READER WHEN ANY OF THE 9 RIJAL BOOKS IS SELECTED
  // ============================================================================
  if (selectedBookId && activeBook && rijalTurathPayload) {
    return (
      <TurathContinuousBookReader
        backButtonLabel="Rak 9 Kitab Rijal & Al-Kuna"
        onBackToShelf={() => {
          setSelectedBookId(null);
          setSubView('rak-kitab');
          setBooksCollapsed(true);
          onSelectRijalBook?.(null);
        }}
        bookMeta={rijalTurathPayload.bookMeta}
        pages={rijalTurathPayload.pages}
        tocItems={rijalTurathPayload.tocItems}
        isLoading={isLoadingRijalBook}
        loadError={rijalLoadError}
        onRetryLoad={() => {
          if (activeBook) {
            delete loadedRijalBooksCacheRef.current[activeBook.id];
            void loadRijalBookJson(activeBook);
          }
        }}
        buildCacheKey={buildRijalTranslationCacheKey}
        translationsByKey={translationsByKey}
        translatingKeys={translatingKeys}
        translationErrors={translationErrors}
        onTranslatePage={handleTranslateRijalPage}
        renderPageFooterAction={(page) => {
          const entry = rijalTurathPayload.entryBySectionId[page.id];
          if (!entry) return null;
          const narratorHadiths =
            rijalHadithsMap[entry.rijalId] ??
            rijalHadithsMap[resolveCanonicalRijalId(entry.rijalId)] ??
            [];

          return (
            <div className="space-y-2.5 rounded-xl border border-[#CFE4D8] bg-[#F4FAF7]/90 p-3 text-sm">
              {/* Row 1: Mandatory Chronology & Sanad Verification Fields */}
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="rounded-md border border-[#B8DEC8] bg-white px-2 py-0.5 font-semibold text-[#183627]">
                  <strong>Lahir:</strong>{' '}
                  {entry.tahunLahir !== null ? String(entry.tahunLahir) : 'Tidak direkodkan'}
                </span>
                <span className="rounded-md border border-[#B8DEC8] bg-white px-2 py-0.5 font-semibold text-[#183627]">
                  <strong>Wafat:</strong> {entry.tahunWafat}
                </span>
                <span className="rounded-md border border-[#D8EDE1] bg-white px-2 py-0.5 font-semibold text-[#244B37]">
                  <strong>Umur Murid:</strong>{' '}
                  {entry.umurMurid ?? 'Belum direkodkan (isi silang via Al-Kuna)'}
                </span>
                <span className="rounded-md border border-[#D8EDE1] bg-white px-2 py-0.5 font-semibold text-[#244B37]">
                  <strong>Wafat Guru:</strong>{' '}
                  {entry.tahunWafatGuru ?? 'Belum direkodkan (isi silang via Al-Kuna)'}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-bold ${
                    entry.liqaTerbukti || entry.tahunLiqa
                      ? 'border-[#7DB596] bg-[#E2F3EA] text-[#14472C]'
                      : 'border-[#D8EDE1] bg-[#EEF7F2] text-[#355A47]'
                  }`}
                >
                  Liqa&apos; Terbukti:{' '}
                  {entry.tahunLiqa
                    ? entry.tahunLiqa
                    : entry.liqaTerbukti
                    ? 'Ya (Pertemuan Terbukti)'
                    : 'Belum disahkan'}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-bold ${
                    entry.muassarahTerbukti
                      ? 'border-[#89B7D4] bg-[#E8F4FB] text-[#1A4B69]'
                      : 'border-[#D8EDE1] bg-[#EEF7F2] text-[#355A47]'
                  }`}
                >
                  Mu&apos;assarah:{' '}
                  {entry.muassarahTerbukti ? 'Ya (Sezaman Terbukti)' : 'Belum disahkan'}
                </span>
                {entry.namaTidakDisahkan && (
                  <span className="rounded-md border border-[#DFC690] bg-[#FFF6DF] px-2 py-0.5 font-semibold text-[#6E5118]">
                    Khilaf Nama Asal
                  </span>
                )}
              </div>

              {/* Row 2: "Turut direkodkan dalam: ..." across the 9 Rijal & Al-Kuna books */}
              <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
                <span className="font-bold text-[#315D47]">Turut direkodkan dalam:</span>
                {entry.booksIncluded.map((bId: RijalBookId) => (
                  <button
                    key={bId}
                    type="button"
                    onClick={() => {
                      if (bId !== selectedBookId) {
                        setSelectedBookId(bId);
                        setSubView('kitab');
                        onSelectRijalBook?.(bId);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className={`rounded-md px-2 py-0.5 font-semibold transition-colors ${
                      bId === selectedBookId
                        ? 'bg-[#4E8F6C] text-white'
                        : 'border border-[#B8DEC8] bg-white text-[#244B37] hover:bg-[#D8EDE1]'
                    }`}
                  >
                    {BOOK_SHORT_NAMES[bId]}
                  </button>
                ))}
                <span className="ml-auto rounded-md border border-[#B8DEC8] bg-[#EEF7F2] px-2 py-0.5 font-bold text-[#183627]">
                  {entry.martabatJarhTadil} · Rumuz: {entry.rumuzCode}
                </span>
              </div>

              {/* Row 3: Interactive Cross-Links to Perawi Profile, Kitab Hadis, Hadis Da'if, Darjat Hadis & Sirah */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D8EDE1] pt-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      applyKunaCrossFillForNarrator(entry.rijalId, entry.bookId);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#A5D3B8] bg-white px-2.5 py-1 text-[13px] font-bold text-[#246644] transition-colors hover:bg-[#D8EDE1]"
                  >
                    <UserCheck className="h-3.5 w-3.5" />
                    Isi Silang Al-Kuna
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectRijal(entry.rijalId)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-3 py-1 text-[13px] font-bold text-white transition-colors hover:bg-[#3D7758]"
                  >
                    Profil Penuh &amp; Perbandingan {RIJAL_BOOKS_DATA.length} Kitab
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
                  <button
                    type="button"
                    onClick={() => {
                      if (narratorHadiths.length > 0) {
                        onJumpToHadith(narratorHadiths[0].kitabId, narratorHadiths[0].id);
                      } else {
                        onOpenKitabHadith?.('bukhari');
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1 font-semibold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
                  >
                    <BookOpen className="h-3 w-3 text-[#4E8F6C]" />
                    Kitab Hadis ({narratorHadiths.length} Riwayat) →
                  </button>

                  {onOpenHadisDaif && (
                    <button
                      type="button"
                      onClick={() => onOpenHadisDaif()}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1 font-semibold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
                    >
                      Hadis Da’if →
                    </button>
                  )}

                  {onOpenDarjat && (
                    <button
                      type="button"
                      onClick={() => onOpenDarjat()}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1 font-semibold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
                    >
                      Darjat Hadis →
                    </button>
                  )}

                  {onOpenSirah && (
                    <button
                      type="button"
                      onClick={() => onOpenSirah()}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1 font-semibold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
                    >
                      Sirah →
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        }}
      />
    );
  }

  // Pagination calculations
  const totalDirPages = Math.max(1, Math.ceil(filteredMasterRijal.length / DIRECTORY_PAGE_SIZE));
  const safeDirPage = Math.min(dirPage, totalDirPages);
  const paginatedMasterRijal = filteredMasterRijal.slice(
    (safeDirPage - 1) * DIRECTORY_PAGE_SIZE,
    safeDirPage * DIRECTORY_PAGE_SIZE
  );

  const totalBookPages = Math.max(
    1,
    Math.ceil(filteredBookEntries.length / BOOK_ENTRIES_PAGE_SIZE)
  );
  const safeBookPage = Math.min(bookPage, totalBookPages);
  const paginatedBookEntries = filteredBookEntries.slice(
    (safeBookPage - 1) * BOOK_ENTRIES_PAGE_SIZE,
    safeBookPage * BOOK_ENTRIES_PAGE_SIZE
  );

  return (
    <section className="space-y-5">
      <input
        ref={importJsonInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleImportRijalJsonFile}
        className="hidden"
      />

      {/* Top Controls: Rak Kitab Rijal, Semua Perawi & Kitab, Tambah Perawi, Eksport .json, Import .json */}
      <div className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSubView('rak-kitab');
                setSelectedBookId(null);
                setBooksCollapsed(true);
                onSelectRijalBook?.(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                subView === 'rak-kitab' && !selectedBookId
                  ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white'
                  : 'border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              <Library className="h-3.5 w-3.5" />
              Rak Kitab Rijal
            </button>

            <button
              type="button"
              onClick={() => {
                setSubView('semua');
                setSelectedBookId(null);
                setBooksCollapsed(true);
                onSelectRijalBook?.(null);
              }}
              className={`rounded-xl border px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                subView === 'semua' && !selectedBookId
                  ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white'
                  : 'border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              Semua {masterDirectory.length.toLocaleString('ms-MY')} Perawi &amp; {RIJAL_BOOKS_DATA.length} Kitab
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-2.5 py-1.5 text-[13px] font-semibold text-white hover:bg-[#3E7B5A]"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah Perawi
            </button>
            <button
              type="button"
              onClick={handleExportRijalJson}
              className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] font-semibold text-[#183627] hover:bg-[#D8EDE1]"
            >
              <Download className="h-3.5 w-3.5 text-[#4E8F6C]" />
              Eksport .json
            </button>
            <button
              type="button"
              onClick={() => importJsonInputRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#183627] hover:bg-[#EEF7F2]"
            >
              <Upload className="h-3.5 w-3.5 text-[#4E8F6C]" />
              Import .json
            </button>
          </div>
        </div>

        {auditFeedback && (
          <div
            className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold ${
              auditFeedback.kind === 'ok'
                ? 'border-[#9BCBB0] bg-[#E5F4EC] text-[#14472C]'
                : 'border-[#E1ADA9] bg-[#FDECEB] text-[#7A2D28]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {auditFeedback.text}
            </span>
            <button type="button" onClick={() => setAuditFeedback(null)}>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Rak Kitab Rijal (Papar apabila tab Rak Kitab dipilih) */}
        {subView === 'rak-kitab' && (
          <div className="space-y-3 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookText className="h-4 w-4 text-[#4E8F6C]" />
              <div>
                <p className="text-sm font-bold text-[#183627]">
                  Rak Kitab Rijal · {RIJAL_BOOKS_DATA.length} Kitab Induk Ilmu Rijal &amp; Al-Kuna (Gabungan {MASTER_RIJAL_TOTAL.toLocaleString('ms-MY')} Nama Perawi)
                </p>
                <p className="text-[13px] text-[#4B6B5A]">
                  4 Kitab Silsilah Al-Kamal – Taqrib (01–04) &amp; 5 Kitab Al-Kuna wa al-Asma&apos; (05–09) untuk mengenali gelaran kunyah perawi hadis kata demi kata.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedBookId && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBookId(null);
                    setSubView('semua');
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 text-sm font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Papar Semua {MASTER_RIJAL_TOTAL.toLocaleString('ms-MY')} Perawi &amp; {RIJAL_BOOKS_DATA.length} Kitab
                </button>
              )}

              <div className="flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-1">
                <button
                  type="button"
                  onClick={() => setRijalShelfLayout('rak3d')}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-medium whitespace-nowrap transition-colors ${
                    rijalShelfLayout === 'rak3d'
                      ? 'bg-[#4E8F6C] text-white shadow-xs'
                      : 'text-[#315D47] hover:bg-[#E2F1E8]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Rak 3D
                </button>
                <button
                  type="button"
                  onClick={() => setRijalShelfLayout('tulang')}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-medium whitespace-nowrap transition-colors ${
                    rijalShelfLayout === 'tulang'
                      ? 'bg-[#4E8F6C] text-white shadow-xs'
                      : 'text-[#315D47] hover:bg-[#E2F1E8]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Tulang Buku
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t border-[#D8EDE1] pt-3">
            {(() => {
              const silsilahBooks: ReferenceBookCardItem[] = RIJAL_BOOKS_DATA.filter(
                (b) => b.bookCategory !== 'al-kuna'
              ).map((book, idx) => ({
                id: book.id,
                urutan: book.urutan,
                title: book.judul,
                titleArab: book.judulArab,
                subtitle: `${book.pengarangRingkas} (${book.tahunWafat})`,
                metaText: `${book.anggaranJilidRingkas} · ${book.totalLoadedEntries.toLocaleString('ms-MY')} Perawi`,
                themeIndex: idx % PASTEL_BOOK_THEMES.length,
              }));

              const kunaBooks: ReferenceBookCardItem[] = RIJAL_BOOKS_DATA.filter(
                (b) => b.bookCategory === 'al-kuna'
              ).map((book, idx) => ({
                id: book.id,
                urutan: book.urutan,
                title: book.judul,
                titleArab: book.judulArab,
                subtitle: `${book.pengarangRingkas} (${book.tahunWafat})`,
                metaText: `${book.anggaranJilidRingkas} · ${book.totalLoadedEntries.toLocaleString('ms-MY')} Perawi`,
                themeIndex: (idx + 4) % PASTEL_BOOK_THEMES.length,
              }));

              const allNineBooks = [...silsilahBooks, ...kunaBooks];

              return rijalShelfLayout === 'rak3d' ? (
                <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-3.5 shadow-2xs">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[13px] font-bold text-[#244B37]">
                      Rak Kitab Rijal · 9 Kitab Induk Silsilah &amp; Al-Kuna (01–09)
                    </p>
                  </div>
                  <ReferenceBookShelfGrid
                    books={allNineBooks}
                    activeBookId={selectedBookId}
                    onSelectBook={(bId) => handleSelectRijalBook(bId as RijalBookId)}
                    columnsClass="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                  />
                </div>
              ) : (
                <div className="mx-auto max-w-3xl space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-3.5 shadow-xs">
                  {allNineBooks.map((card) => {
                    const isActive = card.id === selectedBookId;
                    const theme =
                      PASTEL_BOOK_THEMES[
                        (card.themeIndex ?? Math.max(0, card.urutan - 1)) %
                          PASTEL_BOOK_THEMES.length
                      ];
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => handleSelectRijalBook(card.id as RijalBookId)}
                        className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#4E8F6C] ${
                          isActive ? 'ring-2 ring-[#4E8F6C]' : ''
                        }`}
                        style={{
                          backgroundColor: theme.bg,
                          borderColor: theme.border,
                          boxShadow:
                            'inset 0 2px 0 rgba(255,255,255,0.55), inset 0 -2px 0 rgba(36,75,55,0.08)',
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                            style={{ backgroundColor: theme.spine, color: '#FAFDFB' }}
                          >
                            <span className="text-sm font-bold tabular-nums">
                              {String(card.urutan).padStart(2, '0')}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-2">
                              <span
                                className="truncate text-sm font-bold"
                                style={{ color: theme.text }}
                              >
                                {card.title}
                              </span>
                              <span
                                className="font-arabic text-base"
                                style={{ color: theme.accent }}
                                dir="rtl"
                              >
                                {card.titleArab}
                              </span>
                            </div>
                            <p className="truncate text-sm" style={{ color: theme.subtext }}>
                              {card.subtitle}
                              {card.metaText ? ` · ${card.metaText}` : ''}
                            </p>
                          </div>
                        </div>

                        <span
                          className="flex shrink-0 items-center gap-1 text-sm font-semibold opacity-80 transition-opacity group-hover:opacity-100"
                          style={{ color: theme.accent }}
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Buka
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        </div>
        )}

        {/* Search, Bab Abjad Filter, Rumuz Filter, Category & Jump to Number */}
        {subView === 'semua' && (
          <div className="space-y-2.5">
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#68A684]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeBook
                    ? `Cari daripada ${activeBook.totalLoadedEntries.toLocaleString('ms-MY')} nama perawi, no. entri, kunyah, negeri, atau Jarh wa Ta’dil dalam ${activeBook.judulRingkas}...`
                    : `Cari daripada ${MASTER_RIJAL_TOTAL.toLocaleString('ms-MY')} nama perawi berbeza, no. induk (#1–#${MASTER_RIJAL_TOTAL}), kunyah, negeri, atau Jarh wa Ta’dil...`
                }
                aria-label="Cari direktori 11,040 Rijal Al-Hadith dan 9 kitab rijal serta Al-Kuna"
                className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] py-2.5 pr-9 pl-10 text-sm text-[#183627] placeholder-[#6B8B7A] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#6B8B7A] hover:text-[#183627]"
                  aria-label="Kosongkan carian perawi"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Jump to Specific Entry / Induk Number */}
            <div className="flex items-center gap-1.5">
              <div className="relative w-44 sm:w-48">
                <Hash className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#68A684]" />
                <input
                  type="number"
                  min={1}
                  max={activeBook ? activeBook.totalLoadedEntries : MASTER_RIJAL_TOTAL}
                  value={jumpNumberInput}
                  onChange={(e) => setJumpNumberInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleJumpToEntryNumber();
                  }}
                  placeholder={`No. 1–${(activeBook ? activeBook.totalLoadedEntries : MASTER_RIJAL_TOTAL).toLocaleString('ms-MY')}`}
                  aria-label="Lompat ke nombor perawi"
                  className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] py-2 pr-2.5 pl-8 text-sm text-[#183627] placeholder-[#6B8B7A] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleJumpToEntryNumber}
                className="shrink-0 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-2 text-sm font-semibold text-[#183627] hover:bg-[#D8EDE1]"
              >
                Lompat No.
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {/* Bab Huruf Hijaiyyah Filter */}
              <select
                value={selectedBabKey}
                onChange={(e) => setSelectedBabKey(e.target.value)}
                aria-label="Tapis mengikut Bab Huruf Hijaiyyah"
                className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
              >
                <option value="semua">Semua Bab Huruf Abjad (Alif – Ya’, Kuna &amp; Nisa’)</option>
                {RIJAL_BAB_SECTIONS.map((bab) => (
                  <option key={bab.key} value={bab.key}>
                    {bab.label}
                  </option>
                ))}
              </select>

              {/* Rumuz Kutub al-Sittah Filter */}
              <select
                value={selectedRumuzGroup}
                onChange={(e) =>
                  setSelectedRumuzGroup(
                    e.target.value as
                      | 'semua'
                      | 'jamaah'
                      | 'sahihain'
                      | 'bukhari'
                      | 'muslim'
                      | 'sunan'
                      | 'lampiran'
                  )
                }
                aria-label="Tapis mengikut Rumuz Kutub al-Sittah"
                className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
              >
                {RUMUZ_FILTERS.map((rf) => (
                  <option key={rf.value} value={rf.value}>
                    {rf.label}
                  </option>
                ))}
              </select>

              {/* Audit Status Filter */}
              <select
                value={auditStatusFilter}
                onChange={(e) =>
                  setAuditStatusFilter(e.target.value as 'semua' | RijalAuditStatus)
                }
                aria-label="Tapis mengikut Status Audit Kelengkapan"
                className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
              >
                <option value="semua">Semua Status Audit</option>
                <option value="verified">Disahkan (verified)</option>
                <option value="partial_record">Rekod Separa (partial_record)</option>
                <option value="needs_review">Semakan Sebenar (needs_review)</option>
              </select>

              {/* Priority Ranking Selector: Most Narrations -> Sahih -> Hasan */}
              <select
                value={sortMode}
                onChange={(e) =>
                  setSortMode(e.target.value as 'riwayat-sahih-hasan' | 'no-induk')
                }
                aria-label="Keutamaan Ranking Carian Perawi"
                className="rounded-xl border border-[#4E8F6C] bg-[#E2F3EA] px-3 py-1.5 text-sm font-bold text-[#14472C] focus:border-[#246644] focus:bg-white focus:outline-none"
              >
                <option value="riwayat-sahih-hasan">
                  Ranking: Riwayat Terbanyak → Sahih → Hasan
                </option>
                <option value="no-induk">
                  Urutan No. Induk (#1 – #{MASTER_RIJAL_TOTAL.toLocaleString('ms-MY')})
                </option>
              </select>

              {(query ||
                category !== 'Semua' ||
                selectedBabKey !== 'semua' ||
                selectedRumuzGroup !== 'semua' ||
                auditStatusFilter !== 'semua') && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('Semua');
                    setSelectedBabKey('semua');
                    setSelectedRumuzGroup('semua');
                    setAuditStatusFilter('semua');
                  }}
                  className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm font-semibold text-[#315D47] hover:bg-[#D8EDE1]"
                >
                  Reset Tapisan
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] p-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={`rounded-lg px-2.5 py-1 text-sm font-semibold whitespace-nowrap transition-colors ${
                    category === cat.value
                      ? 'bg-[#4E8F6C] text-white'
                      : 'text-[#315D47] hover:bg-[#D8EDE1]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        )}

        {/* Summary Status Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#4B6B5A]">
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#4E8F6C]" />
            {selectedBookId && activeBook ? (
              <>
                Kitab 0{activeBook.urutan} (<strong className="text-[#183627]">{activeBook.judul}</strong>): Menampilkan{' '}
                <strong className="text-[#183627] tabular-nums">
                  {filteredBookEntries.length.toLocaleString('ms-MY')}
                </strong>{' '}
                / {activeBook.totalLoadedEntries.toLocaleString('ms-MY')} entri perawi ({activeBook.anggaranJilidRingkas})
              </>
            ) : (
              <>
                Direktori Induk: Menampilkan{' '}
                <strong className="text-[#183627] tabular-nums">
                  {(subView === 'semua' ? filteredMasterRijal.length : masterDirectory.length).toLocaleString('ms-MY')}
                </strong>{' '}
                / {MASTER_RIJAL_TOTAL.toLocaleString('ms-MY')} nama perawi berbeza (hasil gabungan &amp; nyah-duplikasi 9 Kitab Rijal &amp; Al-Kuna)
              </>
            )}
          </span>
          <span className="text-[13px] font-medium text-[#315D47]">
            Silsilah Al-Kamal – Taqrib (01–04) · 5 Kitab Al-Kuna wa al-Asma&apos; (05–09)
          </span>
        </div>
      </div>

      {/* 9 Kitab Induk Ilmu Rijal Al-Hadith & Al-Kuna Info & Full Book Register */}
      {subView !== 'perawi' && (
        <div className="overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8EDE1] bg-[#EEF7F2] px-5 py-3.5">
            <div className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D8EDE1] text-[#246644]">
                <BookText className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2 className="text-[15px] font-bold text-[#183627]">
                  {activeBook
                    ? `Kitab ${String(activeBook.urutan).padStart(2, '0')}: ${activeBook.judul} — ${activeBook.pengarang} (${activeBook.totalLoadedEntries.toLocaleString('ms-MY')} Entri Perawi)`
                    : 'Kitab Rujukan Rijal & Al-Kuna'}
                </h2>
                <p className="text-[13px] text-[#4B6B5A]">
                  {activeBook
                    ? `${activeBook.tahapSilsilah} · ${activeBook.anggaranJilidRingkas} · Senarai penuh ${activeBook.totalLoadedEntries.toLocaleString('ms-MY')} perawi di bawah.`
                    : 'Pengurusan maklumat sanad, kunyah dan perawi.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {selectedBookId && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBookId(null);
                    setSubView('semua');
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 text-sm font-semibold text-[#244B37] transition-colors hover:bg-[#D8EDE1]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Kembali ke Semua {RIJAL_BOOKS_DATA.length} Kitab
                </button>
              )}

              {subView === 'semua' && !selectedBookId && (
                <button
                  type="button"
                  onClick={() => setBooksCollapsed((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 text-sm font-semibold text-[#244B37] transition-colors hover:bg-[#D8EDE1]"
                >
                  {booksCollapsed ? (
                    <>
                      <ChevronDown className="h-3.5 w-3.5" />
                      Buka Huraian {RIJAL_BOOKS_DATA.length} Kitab
                    </>
                  ) : (
                    <>
                      <ChevronUp className="h-3.5 w-3.5" />
                      Ringkaskan Huraian Kitab
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {(!booksCollapsed || subView === 'kitab') && (
            <div className="space-y-6 p-4 sm:p-5">
              {/* Book Overview Cards */}
              <div
                className={
                  filteredBooksMeta.length === 1
                    ? 'space-y-5'
                    : 'grid grid-cols-1 gap-4 lg:grid-cols-2'
                }
              >
                {filteredBooksMeta.map((book) => {
                  const isSingleBookOpen = selectedBookId === book.id;
                  return (
                    <article
                      key={book.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#B8DEC8] bg-[#F4FAF7]/65 p-4 sm:p-5"
                    >
                      <div className="space-y-4">
                        <div className="flex flex-col justify-between gap-2 border-b border-[#DCECE2] pb-3.5 sm:flex-row sm:items-start">
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-lg bg-[#4E8F6C] px-2 py-0.5 text-[13px] font-bold text-white">
                                Kitab 0{book.urutan}
                              </span>
                              <span className="text-[13px] font-bold text-[#4E8F6C]">
                                {book.tahapSilsilah}
                              </span>
                              {book.shamelaId && (
                                <a
                                  href={book.shamelaUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-lg border border-[#7DB596] bg-[#E2F3EA] px-2 py-0.5 text-[12.5px] font-bold text-[#14472C] hover:bg-[#D8EDE1]"
                                >
                                  Disemak Silang Shamela #{book.shamelaId} <ExternalLink className="h-2.5 w-2.5" />
                                </a>
                              )}
                            </div>
                            <h3 className="text-base font-bold text-[#183627] sm:text-lg">
                              {book.judul}
                            </h3>
                            <p className="text-sm font-semibold text-[#355A47]">
                              Pengarang: {book.pengarang} ({book.tahunWafat})
                            </p>
                            {book.muhaqqiq && (
                              <p className="text-[13px] text-[#4B6B5A]">
                                <strong>Tahqiq:</strong> {book.muhaqqiq} · <strong>Penerbit:</strong> {book.penerbit} ({book.tahunTerbit})
                              </p>
                            )}
                          </div>
                          <p className="font-arabic shrink-0 text-right text-xl font-bold text-[#244B37]">
                            {book.judulArab}
                          </p>
                        </div>

                        <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                          <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3.5">
                            <dt className="font-bold text-[#183627]">Jumlah muka surat:</dt>
                            <dd className="mt-1 leading-relaxed text-[#355A47]">
                              {book.jumlahMukaSurat}
                            </dd>
                          </div>

                          <div className="rounded-xl border border-[#D8EDE1] bg-[#EEF7F2]/80 p-3.5">
                            <dt className="font-bold text-[#183627]">Jumlah daftar perawi:</dt>
                            <dd className="mt-1 leading-relaxed text-[#244B37]">
                              {book.jumlahDaftarPerawi}
                            </dd>
                          </div>
                        </dl>

                        {book.shamelaVerifiedStatus && (
                          <div className="rounded-xl border border-[#7DB596] bg-[#E2F3EA]/75 p-3 text-sm text-[#14472C]">
                            <p className="font-bold">Status Semakan Silang Maktabah Shamela:</p>
                            <p className="mt-0.5 leading-relaxed">{book.shamelaVerifiedStatus}</p>
                          </div>
                        )}

                        {book.volumePageRanges && book.volumePageRanges.length > 0 && (
                          <div className="space-y-2.5 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-3.5 text-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="font-bold text-[#183627]">
                                Jadual Semua Muka Surat &amp; Jilid ({book.shamelaUrl} · m/s 1–{book.totalPages?.toLocaleString('ms-MY')}{book.printedEditionTotalPages ? ` / ${book.printedEditionTotalPages.toLocaleString('ms-MY')} cetakan` : ''}):
                              </p>
                              {book.shamelaUrl && (
                                <a
                                  href={`${book.shamelaUrl}/1`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-md border border-[#7DB596] bg-[#E2F3EA] px-2 py-0.5 text-xs font-bold text-[#14472C] hover:bg-[#D8EDE1]"
                                >
                                  Buka Muka Surat 1 <ExternalLink className="h-2.5 w-2.5" />
                                </a>
                              )}
                            </div>

                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                              {book.volumePageRanges.map((vol) => (
                                <div
                                  key={vol.jilid}
                                  className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2.5"
                                >
                                  <div className="flex items-center justify-between gap-1">
                                    <span className="font-bold text-[#183627]">
                                      Jilid {vol.jilid}: m/s {vol.startPage.toLocaleString('ms-MY')}–{vol.endPage.toLocaleString('ms-MY')}
                                    </span>
                                    <a
                                      href={vol.shamelaStartUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-0.5 rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 text-xs font-semibold text-[#246644] hover:bg-[#EEF7F2]"
                                    >
                                      m/s {vol.startPage} <ExternalLink className="h-2 w-2" />
                                    </a>
                                  </div>
                                  <p className="font-arabic mt-1 text-right text-base font-bold text-[#2F684B]" dir="rtl">
                                    {vol.babRangeArab}
                                  </p>
                                  <p className="mt-0.5 text-[12.5px] leading-snug text-[#355A47]">
                                    {vol.babRangeMelayu}
                                  </p>
                                </div>
                              ))}
                            </div>

                            {book.shamelaBabPageIndex && book.shamelaBabPageIndex.length > 0 && (
                              <details className="rounded-lg border border-[#D8EDE1] bg-[#EEF7F2]/60 p-2.5">
                                <summary className="cursor-pointer font-bold text-[#183627]">
                                  Lihat Indeks Penuh Semua Bab &amp; Muka Surat Shamela ({book.shamelaBabPageIndex.length} Bab · m/s 1–{book.totalPages?.toLocaleString('ms-MY')})
                                </summary>
                                <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                                  {book.shamelaBabPageIndex.map((bab, idx) => (
                                    <div
                                      key={`${bab.babMelayu}-${idx}`}
                                      className="flex items-center justify-between gap-2 rounded-md border border-[#D8EDE1] bg-white px-2.5 py-1.5 text-[13px]"
                                    >
                                      <div className="min-w-0">
                                        <p className="truncate font-semibold text-[#183627]">
                                          Jilid {bab.jilid} · {bab.babMelayu}
                                        </p>
                                        <p className="font-arabic text-[13px] text-[#2F684B]">
                                          {bab.babArab}
                                        </p>
                                      </div>
                                      <a
                                        href={bab.shamelaPageUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="shrink-0 inline-flex items-center gap-0.5 rounded border border-[#B8DEC8] bg-[#F4FAF7] px-2 py-0.5 text-xs font-bold text-[#244B37] tabular-nums hover:bg-[#D8EDE1]"
                                      >
                                        m/s {bab.startPage}–{bab.endPage} <ExternalLink className="h-2.5 w-2.5" />
                                      </a>
                                    </div>
                                  ))}
                                </div>
                              </details>
                            )}
                          </div>
                        )}

                        <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                          <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3.5">
                            <p className="font-bold text-[#183627]">Metodologi Penyusunan:</p>
                            <p className="mt-1 leading-relaxed text-[#355A47]">
                              {book.metodologiRingkas}
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3.5">
                            <p className="font-bold text-[#183627]">Peranan dalam Kajian Sanad:</p>
                            <p className="mt-1 leading-relaxed text-[#355A47]">
                              {book.perananKajian}
                            </p>
                          </div>
                        </div>

                        {isSingleBookOpen && (
                          <div className="grid grid-cols-1 gap-3 border-t border-[#DCECE2] pt-3.5 text-sm lg:grid-cols-2">
                            <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3.5">
                              <h4 className="mb-2 text-[15px] font-bold text-[#183627]">
                                Struktur &amp; Kandungan Kitab
                              </h4>
                              <ul className="space-y-1.5 text-[#355A47]">
                                {book.strukturKandungan.map((item) => (
                                  <li key={item} className="flex items-start gap-2">
                                    <span className="mt-0.5 font-bold text-[#4E8F6C]">•</span>
                                    <span className="leading-relaxed">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3.5">
                              <h4 className="mb-2 text-[15px] font-bold text-[#183627]">
                                Keistimewaan &amp; Sumbangan Utama
                              </h4>
                              <ul className="space-y-1.5 text-[#355A47]">
                                {book.keistimewaanUtama.map((item) => (
                                  <li key={item} className="flex items-start gap-2">
                                    <span className="mt-0.5 font-bold text-[#4E8F6C]">•</span>
                                    <span className="leading-relaxed">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCECE2] pt-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-[#244B37] tabular-nums">
                            {book.totalLoadedEntries.toLocaleString('ms-MY')} Senarai Nama Perawi Lengkap
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSelectRijalBook(book.id)}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                            selectedBookId === book.id
                              ? 'border border-[#B8DEC8] bg-[#FAFDFB] text-[#244B37] hover:bg-[#D8EDE1]'
                              : 'bg-[#4E8F6C] text-white hover:bg-[#3D7758]'
                          }`}
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {selectedBookId === book.id
                            ? 'Tutup Fokus Kitab Ini'
                            : `Buka Senarai ${book.totalLoadedEntries.toLocaleString('ms-MY')} Perawi ${book.judulRingkas}`}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* FULL NARRATOR LIST FOR THE SELECTED RIJAL BOOK (6,540 / 11,000 / 10,650 / 8,826 entries) */}
              {selectedBookId && activeBook && (
                <div className="space-y-4 border-t border-[#B8DEC8] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8DEC8] bg-[#EEF7F2] px-4 py-3.5">
                    <div>
                      <h3 className="text-[15px] font-bold text-[#183627]">
                        Senarai Penuh Nama Perawi Dalam {activeBook.judul} ({filteredBookEntries.length.toLocaleString('ms-MY')} / {activeBook.totalLoadedEntries.toLocaleString('ms-MY')} Entri)
                      </h3>
                      <p className="text-[13px] text-[#4B6B5A]">
                        Setiap entri memaparkan nombor daftar kitab (#1–#{activeBook.totalLoadedEntries.toLocaleString('ms-MY')}), nombor induk perawi, jilid &amp; muka surat tepat Shamela, teks Arab mengikut format {activeBook.pengarangRingkas}, serta pautan ke profil penuh.
                      </p>
                    </div>

                    {/* Top Pagination Controls for Book Entries */}
                    <div className="flex items-center gap-1.5 text-sm">
                      <button
                        type="button"
                        disabled={safeBookPage <= 1}
                        onClick={() => setBookPage((p) => Math.max(1, p - 1))}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 font-semibold text-[#244B37] disabled:opacity-40 hover:bg-[#D8EDE1]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        Sebelum
                      </button>
                      <span className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 font-bold text-[#183627] tabular-nums">
                        Halaman {safeBookPage.toLocaleString('ms-MY')} / {totalBookPages.toLocaleString('ms-MY')}
                      </span>
                      <button
                        type="button"
                        disabled={safeBookPage >= totalBookPages}
                        onClick={() => setBookPage((p) => Math.min(totalBookPages, p + 1))}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 font-semibold text-[#244B37] disabled:opacity-40 hover:bg-[#D8EDE1]"
                      >
                        Seterusnya
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {paginatedBookEntries.length === 0 ? (
                    <div className="rounded-2xl border border-[#B8DEC8] bg-[#F4FAF7] p-8 text-center text-sm text-[#527462]">
                      Tiada entri perawi dalam {activeBook.judul} sepadan dengan tapisan semasa.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                      {paginatedBookEntries.map((entry) => (
                        <article
                          key={entry.id}
                          className="flex flex-col justify-between rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-2xs transition-colors hover:border-[#4E8F6C]"
                        >
                          <div className="space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[#E2F1E8] pb-2 text-[13px]">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded-md bg-[#4E8F6C] px-2 py-0.5 font-bold text-white tabular-nums">
                                  Entri #{entry.noEntri.toLocaleString('ms-MY')}
                                </span>
                                {entry.sourceRefUrl ? (
                                  <a
                                    href={entry.sourceRefUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 rounded-md border border-[#7DB596] bg-[#EEF7F2] px-2 py-0.5 font-semibold text-[#14472C] tabular-nums hover:bg-[#D8EDE1]"
                                    title={`Buka muka surat ${entry.mukaSurat} di Maktabah Shamela`}
                                  >
                                    Jilid {entry.jilid} · m/s {entry.mukaSurat.toLocaleString('ms-MY')} <ExternalLink className="h-2.5 w-2.5" />
                                  </a>
                                ) : (
                                  <span className="rounded-md border border-[#B8DEC8] bg-[#EEF7F2] px-2 py-0.5 font-semibold text-[#244B37] tabular-nums">
                                    Jilid {entry.jilid} · m/s {entry.mukaSurat.toLocaleString('ms-MY')}
                                  </span>
                                )}
                                <span className="rounded-md border border-[#D8EDE1] bg-[#F4FAF7] px-2 py-0.5 font-medium text-[#527462] tabular-nums">
                                  Induk #{entry.noIndukPerawi.toLocaleString('ms-MY')}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-1">
                                <span
                                  className={`rounded-md border px-2 py-0.5 text-xs font-bold ${
                                    AUDIT_STATUS_BADGE[entry.auditStatus].classes
                                  }`}
                                >
                                  {AUDIT_STATUS_BADGE[entry.auditStatus].shortLabel}
                                </span>
                                <span className="rounded-md border border-[#B8DEC8] bg-[#EEF7F2] px-2 py-0.5 font-bold text-[#183627]">
                                  Rumuz: {entry.rumuzCode}
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                              <div>
                                <h4 className="text-[15px] font-bold text-[#183627]">
                                  {entry.namaPerawi}
                                </h4>
                                <p className="text-[13px] font-medium text-[#4E8F6C]">
                                  {entry.kunyah} · {entry.negeri} · {entry.tahunWafat}
                                </p>
                                <p className="mt-0.5 text-xs text-[#527462]">
                                  Lahir:{' '}
                                  {entry.tahunLahir !== null
                                    ? String(entry.tahunLahir)
                                    : 'Tidak direkodkan'}{' '}
                                  · Liqa&apos;:{' '}
                                  {entry.tahunLiqa ? entry.tahunLiqa : 'Tidak direkodkan'}
                                </p>
                              </div>
                              <p className="font-arabic text-right text-base font-bold text-[#2F684B]">
                                {entry.namaArab}
                              </p>
                            </div>

                            <p className="font-arabic rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3 text-right text-base leading-loose text-[#183627]" dir="rtl">
                              {entry.petikanArab}
                            </p>

                            {entry.terjemahanMelayu && entry.terjemahanMelayu.trim().length > 0 ? (
                              <p className="text-sm leading-relaxed text-[#244B37]">
                                <strong>Terjemahan &amp; Ringkasan:</strong> {entry.terjemahanMelayu}
                              </p>
                            ) : (
                              <div className="space-y-2 rounded-xl border border-[#C6E4D2] bg-[#EEF7F2]/80 p-3 text-sm">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-semibold text-[#244B37]">
                                    Teks Asal Bahasa Arab dipelihara (tiada terjemahan Melayu pra-isi).
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const dc = runDoubleCheckAndKaedahMustakim({
                                        entryId: entry.id,
                                        bookId: entry.bookId,
                                        bookTitle: activeBook.judul,
                                        noAsal: `#${entry.noEntri}`,
                                        bab: entry.babAbjad,
                                        matanArab: entry.petikanArab,
                                        terjemahanAsal: '',
                                        grade: 'Maqbul',
                                      });
                                      setMustakimByEntryId((prev) => ({
                                        ...prev,
                                        [entry.id]: dc,
                                      }));
                                    }}
                                    className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-2.5 py-1 text-[12.5px] font-bold text-white hover:bg-[#3D7758]"
                                  >
                                    <Languages className="h-3 w-3" />
                                    Double-Check &amp; Kaedah Mustakim
                                  </button>
                                </div>
                                {mustakimByEntryId[entry.id] && (
                                  <div className="space-y-1 border-t border-[#C6E4D2] pt-2 text-[13px] text-[#183627]">
                                    <p className="font-bold text-[#246644]">
                                      {mustakimByEntryId[entry.id].auditLogNote}
                                    </p>
                                    <p className="leading-relaxed">
                                      <strong>Terjemahan Kaedah Mustakim:</strong>{' '}
                                      {mustakimByEntryId[entry.id].terjemahanMatanMustakim}
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}

                            {(entry.umurMurid ||
                              entry.tahunWafatGuru ||
                              entry.liqaTerbukti ||
                              entry.muassarahTerbukti ||
                              entry.namaTidakDisahkan) && (
                              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                                {entry.namaTidakDisahkan && (
                                  <span className="rounded-md border border-[#DFC690] bg-[#FFF6DF] px-1.5 py-0.5 font-semibold text-[#6E5118]">
                                    Khilaf Nama Asal
                                  </span>
                                )}
                                {entry.umurMurid && (
                                  <span className="rounded-md border border-[#D8EDE1] bg-[#F4FAF7] px-1.5 py-0.5 font-medium text-[#244B37]">
                                    Umur Murid: {entry.umurMurid}
                                  </span>
                                )}
                                {entry.tahunWafatGuru && (
                                  <span className="rounded-md border border-[#D8EDE1] bg-[#F4FAF7] px-1.5 py-0.5 font-medium text-[#244B37]">
                                    Wafat Guru: {entry.tahunWafatGuru}
                                  </span>
                                )}
                                {entry.liqaTerbukti && (
                                  <span className="rounded-md border border-[#7DB596] bg-[#E2F3EA] px-1.5 py-0.5 font-semibold text-[#14472C]">
                                    Liqa&apos; Terbukti
                                  </span>
                                )}
                                {entry.muassarahTerbukti && (
                                  <span className="rounded-md border border-[#89B7D4] bg-[#E8F4FB] px-1.5 py-0.5 font-semibold text-[#1A4B69]">
                                    Mu&apos;assarah
                                  </span>
                                )}
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
                              <span className="font-semibold text-[#527462]">Turut direkodkan dalam:</span>
                              {entry.booksIncluded.map((bId) => (
                                <span
                                  key={bId}
                                  className={`rounded-md px-1.5 py-0.5 font-semibold ${
                                    bId === selectedBookId
                                      ? 'bg-[#4E8F6C] text-white'
                                      : 'border border-[#D8EDE1] bg-[#EEF7F2] text-[#244B37]'
                                  }`}
                                >
                                  {BOOK_SHORT_NAMES[bId]}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2F1E8] pt-2.5">
                            <span className="text-[13px] font-semibold text-[#315D47]">
                              {entry.martabatJarhTadil}
                            </span>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = applyKunaCrossFillForNarrator(
                                    entry.rijalId,
                                    entry.bookId
                                  );
                                  if (updated) {
                                    setAuditFeedback({
                                      kind: 'ok',
                                      text: `Medan Kunyah, umur murid, wafat guru, liqa' & mu'assarah bagi "${updated.nama}" diisi silang daripada ${activeBook.judulRingkas}.`,
                                    });
                                  }
                                }}
                                className="inline-flex items-center gap-1 rounded-xl border border-[#A5D3B8] bg-[#F4FAF7] px-2.5 py-1.5 text-[13px] font-bold text-[#246644] transition-colors hover:bg-[#D8EDE1]"
                              >
                                <UserCheck className="h-3.5 w-3.5" />
                                Isi Silang ke Perawi
                              </button>
                              <button
                                type="button"
                                onClick={() => onSelectRijal(entry.rijalId)}
                                className="inline-flex items-center gap-1 rounded-xl bg-[#EEF7F2] px-3 py-1.5 text-[13px] font-bold text-[#183627] transition-colors hover:bg-[#4E8F6C] hover:text-white"
                              >
                                Profil &amp; Perbandingan {RIJAL_BOOKS_DATA.length} Kitab
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}

                  {/* Bottom Pagination for Book Entries */}
                  {totalBookPages > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#B8DEC8] bg-[#EEF7F2] px-4 py-3 text-sm">
                      <span className="font-semibold text-[#244B37] tabular-nums">
                        Menampilkan entri #{((safeBookPage - 1) * BOOK_ENTRIES_PAGE_SIZE + 1).toLocaleString('ms-MY')} hingga #
                        {Math.min(
                          filteredBookEntries.length,
                          safeBookPage * BOOK_ENTRIES_PAGE_SIZE
                        ).toLocaleString('ms-MY')}{' '}
                        daripada {filteredBookEntries.length.toLocaleString('ms-MY')} perawi dalam {activeBook.judulRingkas}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={safeBookPage <= 1}
                          onClick={() => {
                            setBookPage((p) => Math.max(1, p - 1));
                            window.scrollTo({ top: 260, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 font-semibold text-[#244B37] disabled:opacity-40 hover:bg-[#D8EDE1]"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                          Sebelum
                        </button>
                        <span className="px-2 font-bold text-[#183627] tabular-nums">
                          {safeBookPage.toLocaleString('ms-MY')} / {totalBookPages.toLocaleString('ms-MY')}
                        </span>
                        <button
                          type="button"
                          disabled={safeBookPage >= totalBookPages}
                          onClick={() => {
                            setBookPage((p) => Math.min(totalBookPages, p + 1));
                            window.scrollTo({ top: 260, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 font-semibold text-[#244B37] disabled:opacity-40 hover:bg-[#D8EDE1]"
                        >
                          Seterusnya
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Master Narrator Directory (11,040 Distinct Narrators across the 4 Rijal Books) */}
      {subView === 'semua' && !selectedBookId && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8DEC8] bg-[#EEF7F2] px-4 py-3.5">
            <div>
              <h3 className="text-[15px] font-bold text-[#183627]">
                Direktori Induk Perawi Rijal Al-Hadith ({filteredMasterRijal.length.toLocaleString('ms-MY')} / {MASTER_RIJAL_TOTAL.toLocaleString('ms-MY')} Nama Perawi Berbeza)
              </h3>
              <p className="text-[13px] text-[#4B6B5A]">
                Senarai penuh {MASTER_RIJAL_TOTAL.toLocaleString('ms-MY')} perawi unik hasil gabungan &amp; nyah-duplikasi daripada 4 Kitab Silsilah Al-Kamal – Taqrib serta 5 Kitab Al-Kuna wa al-Asma&apos; (Imam Muslim, al-Nasa&apos;i, al-Dulabi, al-Hakim al-Naisaburi &amp; al-Hakim al-Kabir).
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-sm">
              <button
                type="button"
                disabled={safeDirPage <= 1}
                onClick={() => setDirPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 font-semibold text-[#244B37] disabled:opacity-40 hover:bg-[#D8EDE1]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Sebelum
              </button>
              <span className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 font-bold text-[#183627] tabular-nums">
                Halaman {safeDirPage.toLocaleString('ms-MY')} / {totalDirPages.toLocaleString('ms-MY')}
              </span>
              <button
                type="button"
                disabled={safeDirPage >= totalDirPages}
                onClick={() => setDirPage((p) => Math.min(totalDirPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 font-semibold text-[#244B37] disabled:opacity-40 hover:bg-[#D8EDE1]"
              >
                Seterusnya
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {paginatedMasterRijal.length === 0 ? (
            <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-10 text-center">
              <p className="text-sm font-semibold text-[#183627]">Tiada perawi ditemui</p>
              <p className="mt-1 text-sm text-[#527462]">
                Cuba kata kunci lain seperti &ldquo;Bukhari&rdquo;, &ldquo;Abu Hurairah&rdquo;, &ldquo;Madinah&rdquo;, atau &ldquo;Thiqah&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {paginatedMasterRijal.map((r) => {
                const st = rijalNarrationStatsMap[r.id];
                const count = st?.totalRiwayat ?? 0;
                const sahihCount = st?.sahihCount ?? 0;
                const hasanCount = st?.hasanCount ?? 0;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onSelectRijal(r.id)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#4E8F6C] hover:shadow-[0_10px_24px_-16px_rgba(36,75,55,0.32)] focus-visible:outline-2 focus-visible:outline-[#4E8F6C]"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-md bg-[#D8EDE1] px-2 py-0.5 text-xs font-bold text-[#183627] tabular-nums">
                            #{r.noInduk.toLocaleString('ms-MY')}
                          </span>
                          <span className="text-[13px] font-semibold text-[#4E8F6C]">
                            {r.kategori === 'Sahabat'
                              ? 'Sahabat Nabi ﷺ'
                              : r.kategori === 'Imam Perawi'
                              ? 'Imam / Syuyukh'
                              : "Tabi'in & Atba'"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span
                            className={`rounded-md border px-1.5 py-0.5 text-xs font-bold ${
                              AUDIT_STATUS_BADGE[r.auditStatus].classes
                            }`}
                          >
                            {AUDIT_STATUS_BADGE[r.auditStatus].shortLabel}
                          </span>
                          <span className="rounded-md border border-[#B8DEC8] bg-[#EEF7F2] px-2 py-0.5 text-xs font-bold text-[#244B37]">
                            Rumuz: {r.rumuzCode}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-[#183627] transition-colors group-hover:text-[#4E8F6C]">
                          {r.nama}
                        </h3>
                        <p className="font-arabic mt-0.5 text-right text-base text-[#3A604C]">
                          {r.namaArab}
                        </p>
                      </div>

                      <p className="text-sm text-[#4B6B5A]">
                        <span className="font-semibold text-[#244B37]">Jarh wa Ta’dil:</span>{' '}
                        {r.jarhWaTadil}
                      </p>

                      <p className="text-[12.5px] text-[#527462]">
                        Lahir: {r.tahunLahir !== null ? String(r.tahunLahir) : 'Tidak direkodkan'} · Wafat:{' '}
                        <strong>{r.tahunWafat}</strong> · Liqa&apos;:{' '}
                        {r.tahunLiqa ? 'Direkodkan' : 'Tidak direkodkan'}
                      </p>

                      <div className="flex flex-wrap items-center gap-1 pt-0.5">
                        {r.booksIncluded.map((bId) => (
                          <span
                            key={bId}
                            className="rounded-md border border-[#D8EDE1] bg-[#F4FAF7] px-1.5 py-0.5 text-xs font-semibold text-[#315D47] tabular-nums"
                          >
                            {BOOK_SHORT_NAMES[bId]} #{r.bookEntryNumbers[bId]?.toLocaleString('ms-MY')}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E2F1E8] pt-3 text-[13px] text-[#4B6B5A]">
                      <span className="truncate">
                        {r.negeri} · {r.tahunWafat}
                      </span>
                      <span className="shrink-0 font-semibold text-[#14472C] tabular-nums">
                        {count > 0
                          ? `${count} Riwayat (${sahihCount} Sahih · ${hasanCount} Hasan) →`
                          : 'Buka Profil Rijal →'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Bottom Pagination Controls for Master Directory */}
          {totalDirPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] px-4 py-3 text-sm shadow-2xs">
              <span className="font-semibold text-[#244B37] tabular-nums">
                Menampilkan perawi #{((safeDirPage - 1) * DIRECTORY_PAGE_SIZE + 1).toLocaleString('ms-MY')} hingga #
                {Math.min(
                  filteredMasterRijal.length,
                  safeDirPage * DIRECTORY_PAGE_SIZE
                ).toLocaleString('ms-MY')}{' '}
                daripada {filteredMasterRijal.length.toLocaleString('ms-MY')} nama perawi berbeza
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safeDirPage <= 1}
                  onClick={() => {
                    setDirPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 260, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 font-semibold text-[#244B37] disabled:opacity-40 hover:bg-[#D8EDE1]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Sebelum
                </button>
                <span className="px-2 font-bold text-[#183627] tabular-nums">
                  Halaman {safeDirPage.toLocaleString('ms-MY')} / {totalDirPages.toLocaleString('ms-MY')}
                </span>
                <button
                  type="button"
                  disabled={safeDirPage >= totalDirPages}
                  onClick={() => {
                    setDirPage((p) => Math.min(totalDirPages, p + 1));
                    window.scrollTo({ top: 260, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 font-semibold text-[#244B37] disabled:opacity-40 hover:bg-[#D8EDE1]"
                >
                  Seterusnya
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Add New Narrator Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183627]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowAddModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D8EDE1] pb-3">
              <div>
                <h3 className="text-base font-bold text-[#183627]">Tambah Perawi Baharu</h3>
                <p className="text-[13px] text-[#4B6B5A]">
                  Medan kronologi yang dibiarkan kosong akan ditandakan null (tidak_direkodkan · partial_record).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddNewNarrator} className="mt-4 space-y-3 text-sm">
              <div>
                <label className="mb-1 block font-bold text-[#183627]">Nama Perawi *</label>
                <input
                  type="text"
                  required
                  value={newNama}
                  onChange={(e) => setNewNama(e.target.value)}
                  placeholder="cth: Abdullah bin al-Mubarak al-Marwazi"
                  className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                />
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-bold text-[#183627]">Nama Arab</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={newNamaArab}
                    onChange={(e) => setNewNamaArab(e.target.value)}
                    placeholder="عَبْدُ اللَّهِ بْنُ الْمُبَارَكِ"
                    className="font-arabic w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-right text-base text-[#183627]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#183627]">Kunyah</label>
                  <input
                    type="text"
                    value={newKunyah}
                    onChange={(e) => setNewKunyah(e.target.value)}
                    placeholder="Abu Abdurrahman"
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-bold text-[#183627]">Kategori</label>
                  <select
                    value={newKategori}
                    onChange={(e) => setNewKategori(e.target.value as RijalKategori)}
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-2.5 py-2 text-[#183627]"
                  >
                    <option value="Sahabat">Sahabat</option>
                    <option value="Tabi'in">Tabi&apos;in</option>
                    <option value="Imam Perawi">Imam Perawi</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#183627]">Negeri</label>
                  <input
                    type="text"
                    value={newNegeri}
                    onChange={(e) => setNewNegeri(e.target.value)}
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-2.5 py-2 text-[#183627]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#183627]">Jarh wa Ta&apos;dil</label>
                  <input
                    type="text"
                    value={newJarh}
                    onChange={(e) => setNewJarh(e.target.value)}
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-2.5 py-2 text-[#183627]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-bold text-[#183627]">Tahun Lahir (Pilihan)</label>
                  <input
                    type="text"
                    value={newTahunLahir}
                    onChange={(e) => setNewTahunLahir(e.target.value)}
                    placeholder="cth: 118 H"
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#183627]">Tahun Wafat (Pilihan)</label>
                  <input
                    type="text"
                    value={newTahunWafat}
                    onChange={(e) => setNewTahunWafat(e.target.value)}
                    placeholder="cth: 181 H"
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#183627]">Tahun Liqa&apos; (Pilihan)</label>
                  <input
                    type="text"
                    value={newTahunLiqa}
                    onChange={(e) => setNewTahunLiqa(e.target.value)}
                    placeholder="cth: Pertemuan ~140 H"
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#183627]">Tahun Jadi Murid (Pilihan)</label>
                  <input
                    type="text"
                    value={newTahunJadiMurid}
                    onChange={(e) => setNewTahunJadiMurid(e.target.value)}
                    placeholder="cth: Sekitar 138 H"
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-[#D8EDE1] pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-4 py-2 font-semibold text-[#244B37]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#4E8F6C] px-4 py-2 font-semibold text-white hover:bg-[#3D7758]"
                >
                  Simpan Perawi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
