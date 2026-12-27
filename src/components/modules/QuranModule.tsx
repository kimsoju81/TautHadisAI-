import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  BookText,
  Compass,
  Crosshair,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import {
  JUZUK_LIST,
  OFFLINE_SURAHS,
  SURAH_LIST,
  getQuranAyahCrossRef,
  type QuranAyah,
  type SurahMeta,
} from '../../data/quranData';
import { TAUHID_DATA } from '../../data/tauhidData';
import { MUSTALAH_BOOKS_FULL_DATA } from '../../data/mustalahBooksFullData';
import { getHadithIntelligence } from '../../data/hadithIntelligence';
import type { HadithGradeKey } from '../../data/hadithGradingRefData';
import { stripHarakat } from '../../utils/arabic';
import {
  buildArabicRijalFallback,
  resolveCanonicalRijalId,
  useReactiveCrossLinkStore,
} from '../../utils/reactiveCrossLinkEngine';
import {
  buildQuranTranslationCacheKey,
  getAllCachedQuranTranslationsForBook,
  type QuranTranslationStateItem,
  translateQuranPageWithMustakim,
} from '../../utils/quranTranslationDb';
import { MODULE_TRANSLATIONS_UPDATED_EVENT } from '../../utils/crossModuleTranslationSync';
import { InteractiveCrossLinkBar } from '../InteractiveCrossLinkText';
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
import type { Hadith, Kitab, PinpointTarget, ReaderSettings } from '../../types/hadith';
import type { AsbabKitab } from '../../data/asbabNuzulData';
import type { MazhabItem } from '../../data/fiqahMazhabData';

export interface QuranModuleProps {
  initialTarget: { surahNum: number; ayahNum?: number } | null;
  selectedBookId?: string | null;
  onSelectBook?: (bookId: string | null) => void;
  settings: ReaderSettings;
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  asbabList: AsbabKitab[];
  mazhabList: MazhabItem[];
  onSettingsChange: (next: ReaderSettings) => void;
  onJumpToHadith: (kitabId: string, hadithId: string) => void;
  onOpenAsbab: (kitabId?: string) => void;
  onOpenMazhab: (mazhabId?: string) => void;
  onOpenTauhid: (bookId?: string) => void;
  onOpenDarjat?: (mustalahBookId?: string) => void;
  onOpenPinpoint?: (target: PinpointTarget) => void;
  onOpenFullRijal?: (rijalId: string) => void;
  onOpenKitabHadith?: (kitabId: string) => void;
  onSurahChange?: (surahNum: number) => void;
}

type QuranShelfFilterCategory = 'all' | 'makkiyyah' | 'madaniyyah' | 'tiwal' | 'juzuk-amma';

const KATEGORI_FILTER_QURAN: { id: QuranShelfFilterCategory; label: string }[] = [
  { id: 'all', label: 'Semua (114 Surah)' },
  { id: 'makkiyyah', label: 'Surah Makkiyyah' },
  { id: 'madaniyyah', label: 'Surah Madaniyyah' },
  { id: 'tiwal', label: '7 Surah Panjang (Al-Tiwal)' },
  { id: 'juzuk-amma', label: 'Juzuk ‘Amma (Juzuk 30)' },
];

function buildSurahReaderMeta(surah: SurahMeta): TurathReaderBookMeta {
  const juzukLabel =
    surah.juzukStart === surah.juzukEnd
      ? `Juzuk ${surah.juzukStart}`
      : `Juzuk ${surah.juzukStart}–${surah.juzukEnd}`;
  return {
    id: `quran-surah-${surah.number}`,
    nama_arab: `سُورَةُ ${surah.nameArab}`,
    nama_melayu: `Surah ${surah.nameMelayu} (${surah.meaningMelayu})`,
    pengarang: `Mushaf Al-Quran Rasm Uthmani (${surah.revelationType})`,
    tahun_wafat: juzukLabel,
    kategori: `${surah.revelationType} · ${surah.ayahCount} Ayat`,
    sumber_json: `https://api.alquran.cloud/v1/surah/${surah.number}`,
    sumber_utama: 'Mushaf Rasm Uthmani & Tafsir Pimpinan Ar-Rahman',
    pautan_sumber: {
      turath: 'https://turath.io',
      shamela: 'https://shamela.ws',
      archive: 'https://archive.org',
      islamweb: 'https://www.islamweb.net',
    },
  };
}

function resolveAyahJuzuk(surah: SurahMeta, ayahNumber: number, totalAyahs: number): number {
  if (surah.juzukStart === surah.juzukEnd || totalAyahs <= 1) {
    return surah.juzukStart;
  }
  const span = surah.juzukEnd - surah.juzukStart + 1;
  const ratio = Math.min(0.999, Math.max(0, (ayahNumber - 1) / totalAyahs));
  return surah.juzukStart + Math.floor(ratio * span);
}

export function QuranModule({
  initialTarget,
  selectedBookId: externalBookId,
  onSelectBook: onExternalSelectBook,
  settings,
  hadithList,
  kitabMap,
  asbabList,
  mazhabList,
  onJumpToHadith,
  onOpenAsbab,
  onOpenMazhab,
  onOpenTauhid,
  onOpenDarjat,
  onOpenPinpoint,
  onOpenFullRijal,
  onOpenKitabHadith,
  onSurahChange,
}: QuranModuleProps) {
  // Shelf filtering state (same structure as SirahModule)
  const [selectedCategory, setSelectedCategory] = useState<QuranShelfFilterCategory>('all');
  const [selectedJuzuk, setSelectedJuzuk] = useState<number | 'semua'>('semua');
  const [shelfSearchQuery, setShelfSearchQuery] = useState('');

  // Active selected surah number (null when viewing the 114-surah shelf)
  const [selectedSurahNum, setSelectedSurahNum] = useState<number | null>(() => {
    if (externalBookId && externalBookId.startsWith('surah-')) {
      const parsed = Number(externalBookId.replace('surah-', ''));
      if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 114) return parsed;
    }
    if (initialTarget?.surahNum) {
      return initialTarget.surahNum;
    }
    return null;
  });

  const [ayahs, setAyahs] = useState<QuranAyah[]>(
    initialTarget?.surahNum ? (OFFLINE_SURAHS[initialTarget.surahNum] ?? []) : []
  );
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activePinpointAyah, setActivePinpointAyah] = useState<QuranAyah | null>(null);

  // Translation cache state (IndexedDB + Kaedah Mustakim)
  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, QuranTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  const cacheRef = useRef<Record<number, QuranAyah[]>>({});

  // Subscribe to reactive cross-link store
  const reactiveStore = useReactiveCrossLinkStore();

  const handleSelectSurahNum = useCallback(
    (surahNum: number | null) => {
      setSelectedSurahNum(surahNum);
      setActivePinpointAyah(null);
      if (surahNum !== null) {
        onSurahChange?.(surahNum);
        onExternalSelectBook?.(`surah-${surahNum}`);
      } else {
        onExternalSelectBook?.(null);
      }
    },
    [onSurahChange, onExternalSelectBook]
  );

  // Sync external bookId prop from App.tsx
  useEffect(() => {
    if (externalBookId === undefined) return;
    if (externalBookId === null || externalBookId === 'semua-kitab') {
      setSelectedSurahNum(null);
      setActivePinpointAyah(null);
    } else if (externalBookId.startsWith('surah-')) {
      const parsed = Number(externalBookId.replace('surah-', ''));
      if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 114) {
        setSelectedSurahNum(parsed);
      }
    }
  }, [externalBookId]);

  // Sync external cross-reference navigation (onOpenQuranRef)
  useEffect(() => {
    if (initialTarget?.surahNum) {
      setSelectedSurahNum(initialTarget.surahNum);
      onExternalSelectBook?.(`surah-${initialTarget.surahNum}`);
      if (!initialTarget.ayahNum) {
        setActivePinpointAyah(null);
      }
    }
  }, [initialTarget, onExternalSelectBook]);

  const activeSurahMeta = useMemo(
    () =>
      selectedSurahNum
        ? (SURAH_LIST.find((s) => s.number === selectedSurahNum) ?? null)
        : null,
    [selectedSurahNum]
  );

  const loadSurahData = useCallback(async (surahNum: number) => {
    const surahMeta = SURAH_LIST.find((s) => s.number === surahNum) ?? SURAH_LIST[0];
    const bookId = `quran-surah-${surahNum}`;
    setLoadError(null);

    const hydrateTranslations = async (ayahList: QuranAyah[]) => {
      const cached = await getAllCachedQuranTranslationsForBook(bookId);
      const mergedTranslations: Record<string, QuranTranslationStateItem> = { ...cached };
      const totalCount = Math.max(ayahList.length, surahMeta.ayahCount);

      for (const a of ayahList) {
        if (!a.malay || !a.malay.trim()) continue;
        const jilid = resolveAyahJuzuk(surahMeta, a.ayahNumber, totalCount);
        const key = buildQuranTranslationCacheKey(bookId, jilid, a.ayahNumber);
        if (!mergedTranslations[key]) {
          mergedTranslations[key] = {
            cacheKey: key,
            bookId,
            jilid,
            muka_surat: a.ayahNumber,
            tajuk_arab: `سُورَةُ ${surahMeta.nameArab} — الآيَةُ ${a.ayahNumber}`,
            tajuk_melayu: `Surah ${surahMeta.nameMelayu} · Ayat ${a.ayahNumber}`,
            terjemahan_melayu: a.malay,
            nota_kaki_melayu: '',
            kaedah: 'Kaedah Mustakim',
            updatedAt: Date.now(),
            status_sumber: 'cache',
          };
        }
      }
      setTranslationsByKey(mergedTranslations);
    };

    if (typeof window !== 'undefined') {
      // Segerakkan jika cache Al-Quran dikemas kini secara reaktif
      const activeBookId = bookId;
      window.addEventListener(
        MODULE_TRANSLATIONS_UPDATED_EVENT,
        (ev: Event) => {
          const detail = (ev as CustomEvent<{ moduleId?: string; bookId?: string }>).detail;
          if (detail?.moduleId && detail.moduleId !== 'quran') return;
          if (detail?.bookId && detail.bookId !== activeBookId) return;
          void getAllCachedQuranTranslationsForBook(activeBookId).then((cached) => {
            setTranslationsByKey((prev) => ({ ...prev, ...cached }));
          });
        },
        { once: true }
      );
    }

    if (cacheRef.current[surahNum]) {
      const cachedAyahs = cacheRef.current[surahNum];
      setAyahs(cachedAyahs);
      await hydrateTranslations(cachedAyahs);
      return;
    }

    if (OFFLINE_SURAHS[surahNum]) {
      const offlineList = OFFLINE_SURAHS[surahNum];
      setAyahs(offlineList);
      await hydrateTranslations(offlineList);
    }

    setLoading(true);
    try {
      const res = await fetch(
        `https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,ms.basmeih`
      );
      if (!res.ok) throw new Error('API tidak tersedia');
      const json = await res.json();
      const arabList = json?.data?.[0]?.ayahs;
      const malayList = json?.data?.[1]?.ayahs;

      if (Array.isArray(arabList) && Array.isArray(malayList)) {
        const merged: QuranAyah[] = arabList.map(
          (a: { numberInSurah: number; text: string }, idx: number) => ({
            surahNumber: surahNum,
            ayahNumber: a.numberInSurah,
            arabic: a.text,
            malay: malayList[idx]?.text ?? '',
          })
        );
        cacheRef.current[surahNum] = merged;
        setAyahs(merged);
        await hydrateTranslations(merged);
      }
    } catch {
      const fallback = OFFLINE_SURAHS[surahNum] ?? [];
      setAyahs(fallback);
      await hydrateTranslations(fallback);
      if (fallback.length === 0) {
        setLoadError(
          `Sambungan internet diperlukan untuk memuatkan penuh Surah ${surahMeta.nameMelayu}.`
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch surah when selectedSurahNum changes
  useEffect(() => {
    if (!selectedSurahNum) {
      setAyahs([]);
      setLoadError(null);
      return;
    }
    void loadSurahData(selectedSurahNum);
  }, [selectedSurahNum, loadSurahData]);

  // Auto-open pinpoint modal if navigated to a specific ayah
  useEffect(() => {
    if (
      initialTarget?.ayahNum &&
      initialTarget.surahNum === selectedSurahNum &&
      ayahs.length > 0
    ) {
      const targetAyah = ayahs.find((a) => a.ayahNumber === initialTarget.ayahNum);
      if (targetAyah) {
        setActivePinpointAyah(targetAyah);
      }
    }
  }, [initialTarget, selectedSurahNum, ayahs]);

  // Filter 114 surahs on the shelf
  const filteredSurahs = useMemo(() => {
    const q = shelfSearchQuery.trim().toLowerCase();
    return SURAH_LIST.filter((s) => {
      if (selectedCategory === 'makkiyyah' && s.revelationType !== 'Makkiyyah') return false;
      if (selectedCategory === 'madaniyyah' && s.revelationType !== 'Madaniyyah') return false;
      if (selectedCategory === 'tiwal' && s.number > 9) return false;
      if (selectedCategory === 'juzuk-amma' && s.juzukStart < 30 && s.juzukEnd < 30) return false;

      if (selectedJuzuk !== 'semua') {
        if (selectedJuzuk < s.juzukStart || selectedJuzuk > s.juzukEnd) return false;
      }
      if (!q) return true;
      return (
        s.nameMelayu.toLowerCase().includes(q) ||
        s.meaningMelayu.toLowerCase().includes(q) ||
        s.nameArab.includes(q) ||
        String(s.number) === q
      );
    });
  }, [selectedCategory, selectedJuzuk, shelfSearchQuery]);

  const shelfItems = useMemo<ReferenceBookCardItem[]>(
    () =>
      filteredSurahs.map((s) => ({
        id: `surah-${s.number}`,
        urutan: s.number,
        title: `Surah ${s.nameMelayu}`,
        titleArab: `سورة ${s.nameArab}`,
        subtitle: `${s.meaningMelayu} (${s.revelationType})`,
        metaText: `Juzuk ${
          s.juzukStart === s.juzukEnd ? s.juzukStart : `${s.juzukStart}–${s.juzukEnd}`
        } · ${s.ayahCount} Ayat`,
      })),
    [filteredSurahs]
  );

  // Build continuous reader pages & hierarchical TOC items for the active surah
  const readerPayload = useMemo(() => {
    if (!activeSurahMeta) return null;
    const bookMeta = buildSurahReaderMeta(activeSurahMeta);
    const totalCount = Math.max(ayahs.length, activeSurahMeta.ayahCount);
    const ayahBySectionId: Record<string, QuranAyah> = {};

    const pages: TurathReaderPageSection[] = ayahs.map((ayah) => {
      const sectionId = `surah-${ayah.surahNumber}-ayah-${ayah.ayahNumber}`;
      const jilid = resolveAyahJuzuk(activeSurahMeta, ayah.ayahNumber, totalCount);
      const groupIdx = Math.floor((ayah.ayahNumber - 1) / 10);
      const groupStart = groupIdx * 10 + 1;
      const groupEnd = Math.min(ayahs.length, (groupIdx + 1) * 10);
      const displayArab = settings.hideHarakat ? stripHarakat(ayah.arabic) : ayah.arabic;

      ayahBySectionId[sectionId] = ayah;

      return {
        id: sectionId,
        jilid,
        muka_surat: ayah.ayahNumber,
        bab_id: `rukuk-${groupStart}-${groupEnd}`,
        tajuk: `سُورَةُ ${activeSurahMeta.nameArab} — الآيَةُ ${ayah.ayahNumber}`,
        sub_tajuk: `Surah ${activeSurahMeta.nameMelayu} (${activeSurahMeta.meaningMelayu}) · Ayat ${ayah.ayahNumber}`,
        tajuk_melayu: `Surah ${activeSurahMeta.nameMelayu} · Ayat ${ayah.ayahNumber}`,
        teks_arab: displayArab,
        sumber_halaman: `Surah ${activeSurahMeta.nameMelayu} (${ayah.surahNumber}:${ayah.ayahNumber}) · Juzuk ${jilid}`,
      };
    });

    // Hierarchical TOC (Level 1 = Rukuk/Hizb 10-ayah groupings, Level 2 = individual Ayahs)
    const tocItems: TurathReaderTocItem[] = [];
    const totalGroups = Math.ceil(pages.length / 10);

    for (let g = 0; g < totalGroups; g++) {
      const slice = pages.slice(g * 10, (g + 1) * 10);
      if (slice.length === 0) continue;
      const first = slice[0];
      const last = slice[slice.length - 1];

      tocItems.push({
        id: `toc-group-${first.muka_surat}-${last.muka_surat}`,
        tajuk: `سُورَةُ ${activeSurahMeta.nameArab} : الآيَاتُ ${first.muka_surat}–${last.muka_surat}`,
        tajuk_melayu: `Surah ${activeSurahMeta.nameMelayu} · Ayat ${first.muka_surat} hingga ${last.muka_surat}`,
        level: 1,
        jilid: first.jilid,
        muka_surat: first.muka_surat,
        section_id: first.id,
      });

      for (const p of slice) {
        tocItems.push({
          id: `toc-ayah-${p.muka_surat}`,
          tajuk: `الآيَةُ ${p.muka_surat} — ${p.teks_arab.slice(0, 48)}${p.teks_arab.length > 48 ? '…' : ''}`,
          tajuk_melayu: `Ayat ${p.muka_surat}`,
          level: 2,
          jilid: p.jilid,
          muka_surat: p.muka_surat,
          section_id: p.id,
        });
      }
    }

    return {
      bookMeta,
      pages,
      tocItems,
      ayahBySectionId,
    };
  }, [activeSurahMeta, ayahs, settings.hideHarakat]);

  // Trigger On-Demand Kaedah Mustakim translation + IndexedDB save for a specific Ayah page
  const handleTranslatePage = useCallback(
    async (page: TurathReaderPageSection, forceRefresh = false) => {
      if (!readerPayload) return;
      const cacheKey = buildQuranTranslationCacheKey(
        readerPayload.bookMeta.id,
        page.jilid,
        page.muka_surat
      );
      const ayah = readerPayload.ayahBySectionId[page.id];

      setTranslatingKeys((prev) => ({ ...prev, [cacheKey]: true }));
      setTranslationErrors((prev) => {
        const next = { ...prev };
        delete next[cacheKey];
        return next;
      });

      try {
        const item = await translateQuranPageWithMustakim({
          bookId: readerPayload.bookMeta.id,
          bookTitleMs: readerPayload.bookMeta.nama_melayu,
          jilid: page.jilid,
          muka_surat: page.muka_surat,
          tajuk_arab: page.tajuk,
          tajuk_melayu_hint: page.tajuk_melayu,
          teks_arab: page.teks_arab,
          nota_kaki: page.nota_kaki,
          fallbackTranslationMs: ayah?.malay || '',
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
    [readerPayload]
  );

  // Compute Pinpoint Kaji Silang Ayat data for activePinpointAyah
  const pinpointCrossRef = useMemo(() => {
    if (!activePinpointAyah || !activeSurahMeta) return null;
    const raw = getQuranAyahCrossRef(
      activePinpointAyah.surahNumber,
      activePinpointAyah.ayahNumber
    );

    const dynamicSyarahEntries = Object.values(reactiveStore.syarahByTargetKey).filter((entry) =>
      entry.surahRefs.some(
        (refStr) =>
          refStr === String(activePinpointAyah.surahNumber) ||
          refStr === `${activePinpointAyah.surahNumber}:${activePinpointAyah.ayahNumber}` ||
          refStr.toLowerCase().includes(activeSurahMeta.nameMelayu.toLowerCase())
      )
    );

    const combinedHadithIds = Array.from(
      new Set([
        ...raw.hadithIds,
        ...dynamicSyarahEntries
          .map((e) => e.targetKey)
          .filter((key) => hadithList.some((h) => h.id === key)),
      ])
    );

    const linkedHadiths = combinedHadithIds
      .map((id) => hadithList.find((h) => h.id === id))
      .filter((h): h is Hadith => Boolean(h))
      .sort((a, b) => {
        const intelA = getHadithIntelligence(a);
        const intelB = getHadithIntelligence(b);
        if (intelB.narrationCount !== intelA.narrationCount) {
          return intelB.narrationCount - intelA.narrationCount;
        }
        return (b.status === 'Sahih' ? 1 : 0) - (a.status === 'Sahih' ? 1 : 0);
      });

    const linkedAsbab = raw.asbabKitabId
      ? asbabList.find((k) => k.id === raw.asbabKitabId)
      : asbabList[0];
    const linkedAsbabEntry = linkedAsbab?.entri[0];

    const linkedTauhid = raw.tauhidIds
      .map((id) => TAUHID_DATA.find((t) => t.id === id))
      .filter((t): t is (typeof TAUHID_DATA)[number] => Boolean(t));

    const linkedMazhabs = raw.mazhabIds
      .map((id) => mazhabList.find((m) => m.id === id))
      .filter((m): m is MazhabItem => Boolean(m));

    const linkedMustalahBook =
      MUSTALAH_BOOKS_FULL_DATA.find(
        (b) => b.id === raw.mustalahBookId || b.id.includes(raw.mustalahBookId)
      ) ?? MUSTALAH_BOOKS_FULL_DATA[0];

    const linkedPerawiIds = Array.from(
      new Set([
        ...raw.perawiIds,
        ...linkedHadiths.flatMap((h) =>
          h.sanadChain.map((n) => resolveCanonicalRijalId(n.rijalId ?? n.nama))
        ),
      ])
    );

    return {
      raw,
      linkedHadiths,
      linkedAsbab,
      linkedAsbabEntry,
      linkedTauhid,
      linkedMazhabs,
      linkedMustalahBook,
      linkedPerawiIds,
      dynamicSyarahEntries,
    };
  }, [
    activePinpointAyah,
    activeSurahMeta,
    hadithList,
    asbabList,
    mazhabList,
    reactiveStore.syarahByTargetKey,
  ]);

  // ============================================================================
  // VIEW 1: 114-SURAH AL-QURAN SHELF (same layout as SirahModule when no book is selected)
  // ============================================================================
  if (!selectedSurahNum || !activeSurahMeta || !readerPayload) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-[#EEF7F2] border border-[#CFE4D8] rounded-2xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#183627]">
                Koleksi Mushaf Al-Quran Al-Karim (30 Juzuk · 114 Surah Lengkap)
              </h2>
              <p className="text-sm text-[#4B6B5A]">
                Pilih mana-mana surah pada rak untuk membuka pembaca kitab berterusan ala turath.io dengan terjemahan On-Demand Kaedah Mustakim &amp; cache IndexedDB.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#4B6B5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={shelfSearchQuery}
                onChange={(e) => setShelfSearchQuery(e.target.value)}
                placeholder="Cari daripada 114 surah Al-Quran..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D]"
              />
            </div>
          </div>

          {/* Category filter pills (like SirahModule) */}
          <div className="flex flex-wrap gap-2">
            {KATEGORI_FILTER_QURAN.map((kat) => {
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

          {/* 30 Juzuk quick filter strip */}
          <div className="border-t border-[#D8EDE1] pt-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-bold text-[#244B37]">
                Tapis Mengikut 30 Juzuk Al-Quran:
              </span>
              {selectedJuzuk !== 'semua' && (
                <button
                  type="button"
                  onClick={() => setSelectedJuzuk('semua')}
                  className="text-sm font-semibold text-[#4E8F6C] hover:underline"
                >
                  Papar Semua 30 Juzuk
                </button>
              )}
            </div>
            <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-10 xl:grid-cols-15">
              {JUZUK_LIST.map((j) => {
                const active = selectedJuzuk === j.juzuk;
                return (
                  <button
                    key={j.juzuk}
                    type="button"
                    onClick={() =>
                      setSelectedJuzuk((prev) => (prev === j.juzuk ? 'semua' : j.juzuk))
                    }
                    title={`Juzuk ${j.juzuk} — Bermula ${j.labelMula}`}
                    className={`rounded-xl border px-2 py-1 text-center text-sm font-semibold tabular-nums transition-colors ${
                      active
                        ? 'border-[#285940] bg-[#285940] text-white'
                        : 'border-[#CFE4D8] bg-white text-[#183627] hover:bg-[#E2F1E8]'
                    }`}
                  >
                    J{j.juzuk}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ReferenceBookShelfGrid
          books={shelfItems}
          activeBookId={selectedSurahNum ? `surah-${selectedSurahNum}` : null}
          onSelectBook={(id: string) => {
            const parsed = Number(id.replace('surah-', ''));
            if (!Number.isNaN(parsed)) {
              handleSelectSurahNum(parsed);
            }
          }}
          columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6"
        />
      </div>
    );
  }

  // ============================================================================
  // VIEW 2: TURATH.IO CONTINUOUS FULL-BLEED BOOK READER + POP-OUT PINPOINT MODAL
  // ============================================================================
  return (
    <>
      <TurathContinuousBookReader
        backButtonLabel="Rak 114 Surah Al-Quran"
        onBackToShelf={() => handleSelectSurahNum(null)}
        bookMeta={readerPayload.bookMeta}
        pages={readerPayload.pages}
        tocItems={readerPayload.tocItems}
        isLoading={loading && readerPayload.pages.length === 0}
        loadError={loadError}
        onRetryLoad={() => void loadSurahData(selectedSurahNum)}
        buildCacheKey={buildQuranTranslationCacheKey}
        translationsByKey={translationsByKey}
        translatingKeys={translatingKeys}
        translationErrors={translationErrors}
        onTranslatePage={handleTranslatePage}
        renderPageFooterAction={(page) => {
          const ayah = readerPayload.ayahBySectionId[page.id];
          if (!ayah) return null;
          return (
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => setActivePinpointAyah(ayah)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#A5D3B8] bg-[#EEF7F2] px-3.5 py-2 text-sm font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
              >
                <Crosshair className="h-3.5 w-3.5 text-[#4E8F6C] shrink-0" />
                <span>
                  Pinpoint Kaji Silang Ayat ({ayah.surahNumber}:{ayah.ayahNumber}) · 21 Kitab, Asbab, Tauhid, Mazhab, Darjat &amp; Perawi
                </span>
              </button>
            </div>
          );
        }}
      />

      {/* Pop-Out Modal for "Pinpoint Kaji Silang Ayat" with ❌ Close Button */}
      {activePinpointAyah && pinpointCrossRef && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-5 backdrop-blur-xs"
          onClick={() => setActivePinpointAyah(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-[#4E8F6C] bg-[#FAFDFB] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header with ❌ Close Button */}
            <div className="flex items-start justify-between gap-3 border-b border-[#CFE4D8] bg-[#EEF7F2] px-4 py-3.5 sm:px-5">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-[#9BCBB0] bg-white px-2 py-0.5 text-[13px] font-bold text-[#183627]">
                    <Crosshair className="h-3.5 w-3.5 text-[#4E8F6C]" />
                    Pinpoint Kaji Silang Ayat · Surah {activeSurahMeta.nameMelayu} ({activePinpointAyah.surahNumber}:{activePinpointAyah.ayahNumber})
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-[#9BCBB0] bg-[#E2F1E8] px-2 py-0.5 text-xs font-bold text-[#1E5438]">
                    <Sparkles className="h-3 w-3 text-[#4E8F6C]" />
                    Auto-Sync Matan Arab &amp; BM (21 Kitab · Perawi · Asbab · Tauhid · Mazhab · Darjat)
                  </span>
                </div>
                <p
                  className="font-arabic text-right text-base font-bold text-[#183627]"
                  dir="rtl"
                >
                  {pinpointCrossRef.raw.hukumArab}
                </p>
                <p className="text-sm font-semibold text-[#244B37]">
                  Rumusan Kaji Silang (BM): {pinpointCrossRef.raw.hukumRingkas}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePinpointAyah(null)}
                aria-label="Tutup tetingkap Pinpoint Kaji Silang Ayat"
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#CFE4D8] bg-white px-2.5 py-1.5 text-sm font-bold text-[#183627] transition-colors hover:bg-[#FDE8E8] hover:border-[#E5A4A4]"
              >
                ❌
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {/* 1. Hadis 21 Kitab */}
                <div className="space-y-2.5 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
                      <BookOpen className="h-3.5 w-3.5 text-[#4E8F6C]" />
                      1. Kitab Hadis 21 Kitab (نَصُّ الْمَتْنِ وَالسَّنَدِ بِالْعَرَبِيَّةِ)
                    </p>
                    <span className="text-xs font-semibold text-[#4E8F6C]">
                      {pinpointCrossRef.linkedHadiths.length} Hadis Berkaitan
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {pinpointCrossRef.linkedHadiths.map((h) => {
                      const k = kitabMap[h.kitabId];
                      if (!k) return null;
                      const intel = getHadithIntelligence(h);
                      const customSyarah = reactiveStore.syarahByTargetKey[h.id];
                      return (
                        <div
                          key={h.id}
                          className="space-y-2 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1 text-[13px]">
                            <button
                              type="button"
                              onClick={() => {
                                setActivePinpointAyah(null);
                                onJumpToHadith(k.id, h.id);
                              }}
                              className="font-bold text-[#183627] hover:text-[#4E8F6C] hover:underline"
                            >
                              {k.nama} ({k.namaArab}) · No. {h.noHadith} →
                            </button>
                            <span className="font-semibold text-[#246644] tabular-nums">
                              {intel.narrationCount} jalur · {h.status}
                            </span>
                          </div>

                          <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
                            <p
                              className="font-arabic text-right text-base leading-[1.95] text-[#3A604C]"
                              dir="rtl"
                            >
                              {settings.hideHarakat ? stripHarakat(h.sanadArab) : h.sanadArab}
                            </p>
                            <p
                              className="font-arabic mt-1.5 border-t border-[#E2F1E8] pt-1.5 text-right text-base leading-[2.1] font-bold text-[#143022]"
                              dir="rtl"
                            >
                              {settings.hideHarakat ? stripHarakat(h.matanArab) : h.matanArab}
                            </p>
                          </div>

                          {h.terjemahan && (
                            <p className="text-[13px] leading-relaxed text-[#355A47]">
                              &ldquo;{h.terjemahan}&rdquo;
                            </p>
                          )}

                          {customSyarah?.syarahArab && (
                            <p
                              className="font-arabic rounded-lg border border-[#E7DEC7] bg-[#FFF8E7]/70 p-2 text-right text-base leading-[1.9] font-bold text-[#183627]"
                              dir="rtl"
                            >
                              {customSyarah.syarahArab}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-1 border-t border-[#E2F1E8] pt-1.5">
                            <span className="text-xs font-bold text-[#4E8F6C]">
                              Pinpoint Sanad:
                            </span>
                            {h.sanadChain.map((node, idx) => {
                              const resolvedId = resolveCanonicalRijalId(
                                node.rijalId ?? node.nama
                              );
                              const arabRijal = buildArabicRijalFallback(resolvedId);
                              return (
                                <button
                                  key={`${h.id}-q-node-${idx}`}
                                  type="button"
                                  onClick={() => {
                                    setActivePinpointAyah(null);
                                    if (onOpenPinpoint) {
                                      onOpenPinpoint({
                                        type: 'rijal',
                                        rijalId: resolvedId,
                                        fromHadithId: h.id,
                                      });
                                    } else {
                                      onOpenFullRijal?.(resolvedId);
                                    }
                                  }}
                                  className="inline-flex items-center gap-1 rounded-md border border-dashed border-[#68A684] bg-[#EEF7F2] px-1.5 py-0.5 text-xs font-semibold text-[#183627] hover:border-solid hover:bg-[#D8EDE1]"
                                >
                                  <span>{node.nama}</span>
                                  <span className="font-arabic text-xs text-[#2F684B]">
                                    ({arabRijal.jarhWaTadilArab.split('،')[0]})
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Asbab Al-Nuzul, Tauhid, Fiqah Mazhab & Darjat Hadis */}
                <div className="space-y-3">
                  {/* Asbab Al-Nuzul */}
                  <div className="space-y-1.5 rounded-xl border border-[#E7DEC7] bg-[#FFF8E7]/85 p-3.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <p className="flex items-center gap-1 font-bold text-[#6F5B2D]">
                        <BookText className="h-3.5 w-3.5" />
                        2. Asbab Al-Nuzul · {pinpointCrossRef.linkedAsbab?.nama ?? 'Lubab an-Nuqul'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setActivePinpointAyah(null);
                          onOpenAsbab(pinpointCrossRef.linkedAsbab?.id);
                        }}
                        className="font-semibold text-[#4E8F6C] hover:underline"
                      >
                        Buka Kitab Asbab →
                      </button>
                    </div>
                    <p
                      className="font-arabic rounded-lg border border-[#E7DEC7] bg-[#FAFDFB] p-2.5 text-right text-base leading-[2.0] font-bold text-[#183627]"
                      dir="rtl"
                    >
                      {pinpointCrossRef.raw.asbabArab}
                    </p>
                    {pinpointCrossRef.linkedAsbabEntry?.ringkasanAsbab && (
                      <p className="leading-relaxed text-[#463D28]">
                        {pinpointCrossRef.linkedAsbabEntry.ringkasanAsbab}
                      </p>
                    )}
                  </div>

                  {/* Tauhid & Akidah (14 Kitab) */}
                  <div className="space-y-2 rounded-xl border border-[#D8EDE1] bg-[#EEF7F2]/80 p-3.5 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1 font-bold text-[#183627]">
                        <Compass className="h-3.5 w-3.5 text-[#4E8F6C]" />
                        3. Tauhid &amp; Akidah (نَصُّ التَّوْحِيدِ وَالْعَقِيدَةِ):
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActivePinpointAyah(null);
                          onOpenTauhid(pinpointCrossRef.raw.tauhidBookId);
                        }}
                        className="font-semibold text-[#4E8F6C] hover:underline"
                      >
                        Buka Kitab Tauhid →
                      </button>
                    </div>
                    <p
                      className="font-arabic rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] p-2.5 text-right text-base leading-[2.0] font-bold text-[#183627]"
                      dir="rtl"
                    >
                      {pinpointCrossRef.raw.tauhidArab}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {pinpointCrossRef.linkedTauhid.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setActivePinpointAyah(null);
                            onOpenTauhid(pinpointCrossRef.raw.tauhidBookId);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2 py-0.5 font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
                        >
                          {t.title}
                          <ArrowUpRight className="h-3 w-3 text-[#4E8F6C]" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Fiqah Mazhab */}
                  <div className="space-y-2 rounded-xl border border-[#C1DCF0] bg-[#E3F2FD]/45 p-3.5 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1 font-bold text-[#1E425E]">
                        <Scale className="h-3.5 w-3.5 text-[#2D6E8E]" />
                        4. Fiqah Mazhab (نَصُّ الْفِقْهِ وَالأُصُولِ بِالْعَرَبِيَّةِ):
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActivePinpointAyah(null);
                          onOpenMazhab(pinpointCrossRef.linkedMazhabs[0]?.id);
                        }}
                        className="font-semibold text-[#1E425E] hover:underline"
                      >
                        Buka Modul Mazhab →
                      </button>
                    </div>
                    <p
                      className="font-arabic rounded-lg border border-[#C1DCF0] bg-[#FAFDFB] p-2.5 text-right text-base leading-[2.0] font-bold text-[#183627]"
                      dir="rtl"
                    >
                      {pinpointCrossRef.raw.mazhabArab}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {pinpointCrossRef.linkedMazhabs.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setActivePinpointAyah(null);
                            onOpenMazhab(m.id);
                          }}
                          className="rounded-lg border border-[#C1DCF0] bg-[#FAFDFB] px-2 py-0.5 font-semibold text-[#1E425E] hover:bg-[#D2E8F8]"
                        >
                          {m.nama} ({m.namaArab})
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Darjat Hadis & Takhrij */}
                  <div className="space-y-2 rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] p-3.5 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1 font-bold text-[#183627]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#4E8F6C]" />
                        5. Darjat Hadis &amp; Takhrij (مُصْطَلَحُ الْحَدِيثِ وَالتَّخْرِيجُ):
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenPinpoint?.({
                              type: 'grade',
                              gradeKey: pinpointCrossRef.raw.darjatKey as HadithGradeKey,
                            })
                          }
                          className="rounded-md border border-[#9BCBB0] bg-[#D8EDE1] px-2 py-0.5 text-[13px] font-bold text-[#183627] hover:bg-[#B8DEC8]"
                        >
                          Martabat: {pinpointCrossRef.raw.darjatKey}
                        </button>
                        {onOpenDarjat && (
                          <button
                            type="button"
                            onClick={() => {
                              setActivePinpointAyah(null);
                              onOpenDarjat(pinpointCrossRef.linkedMustalahBook.id);
                            }}
                            className="font-semibold text-[#4E8F6C] hover:underline"
                          >
                            {pinpointCrossRef.linkedMustalahBook.judulRingkas} →
                          </button>
                        )}
                      </div>
                    </div>
                    <p
                      className="font-arabic rounded-lg border border-[#D8EDE1] bg-[#FAFDFB] p-2.5 text-right text-base leading-[2.0] font-bold text-[#183627]"
                      dir="rtl"
                    >
                      {pinpointCrossRef.raw.darjatArab}
                    </p>
                  </div>
                </div>
              </div>

              {/* 6. Pinpoint Sanad & Perawi Berkaitan */}
              <div className="space-y-2.5 rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
                    <UserRound className="h-3.5 w-3.5 text-[#4E8F6C]" />
                    6. Pinpoint Sanad &amp; Perawi Berkaitan (Teks Arab Jarh wa Ta’dil · Auto-Sync Modul Perawi)
                  </p>
                  <span className="text-[13px] font-semibold text-[#4E8F6C]">
                    Klik perawi untuk Panel Pantas atau Profil Penuh Modul Perawi
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {pinpointCrossRef.linkedPerawiIds.map((perawiId) => {
                    const resolvedId = resolveCanonicalRijalId(perawiId);
                    const arabFallback = buildArabicRijalFallback(resolvedId);
                    return (
                      <div
                        key={resolvedId}
                        className="flex items-center gap-1.5 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            onOpenPinpoint
                              ? onOpenPinpoint({
                                  type: 'rijal',
                                  rijalId: resolvedId,
                                  fromHadithId:
                                    pinpointCrossRef.linkedHadiths[0]?.id ?? 'bukhari-1',
                                })
                              : onOpenFullRijal?.(resolvedId)
                          }
                          className="text-left hover:underline"
                        >
                          <span className="block font-bold text-[#183627]">
                            {arabFallback.nama}
                          </span>
                          <span
                            className="font-arabic block text-[13px] font-bold text-[#2F684B]"
                            dir="rtl"
                          >
                            {arabFallback.namaArab} ·{' '}
                            {arabFallback.jarhWaTadilArab.split('،')[0]}
                          </span>
                        </button>
                        {onOpenFullRijal && (
                          <button
                            type="button"
                            onClick={() => {
                              setActivePinpointAyah(null);
                              onOpenFullRijal(resolvedId);
                            }}
                            title="Buka Profil Lengkap dalam Modul Perawi"
                            className="rounded-md border border-[#9BCBB0] bg-[#EEF7F2] px-1.5 py-0.5 text-xs font-bold text-[#1E5438] hover:bg-[#D8EDE1]"
                          >
                            Modul Perawi →
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                <InteractiveCrossLinkBar
                  texts={[
                    activePinpointAyah.arabic,
                    activePinpointAyah.malay,
                    pinpointCrossRef.raw.hukumArab,
                    pinpointCrossRef.raw.asbabArab,
                    pinpointCrossRef.raw.tauhidArab,
                    pinpointCrossRef.raw.mazhabArab,
                    pinpointCrossRef.raw.darjatArab,
                  ]}
                  compact
                  title="Jejak Entiti Automatik Ayat & Kaji Silang:"
                  onOpenPerawi={(rijalId) =>
                    onOpenPinpoint
                      ? onOpenPinpoint({
                          type: 'rijal',
                          rijalId: resolveCanonicalRijalId(rijalId),
                          fromHadithId: pinpointCrossRef.linkedHadiths[0]?.id ?? 'bukhari-1',
                        })
                      : onOpenFullRijal?.(resolveCanonicalRijalId(rijalId))
                  }
                  onOpenKitab={(kitabId) => {
                    setActivePinpointAyah(null);
                    if (onOpenKitabHadith) {
                      onOpenKitabHadith(kitabId);
                    } else {
                      onJumpToHadith(
                        kitabId,
                        pinpointCrossRef.linkedHadiths[0]?.id ?? 'bukhari-1'
                      );
                    }
                  }}
                  onOpenDarjat={(gk) =>
                    onOpenPinpoint?.({
                      type: 'grade',
                      gradeKey: gk,
                    })
                  }
                  onOpenTauhid={(bookId) => {
                    setActivePinpointAyah(null);
                    onOpenTauhid(bookId);
                  }}
                  onOpenMazhab={(mazhabId) => {
                    setActivePinpointAyah(null);
                    onOpenMazhab(mazhabId);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
