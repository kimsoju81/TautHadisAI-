import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import {
  TAUHID_BOOKS_FULL_DATA,
  type TauhidBookGroup,
  type TauhidReferenceBook,
} from '../../data/tauhidData';
import type { Hadith, Kitab } from '../../types/hadith';
import type { AsbabKitab } from '../../data/asbabNuzulData';
import type { MazhabItem } from '../../data/fiqahMazhabData';
import type { HadithGradeKey } from '../../data/hadithGradingRefData';
import {
  buildStructuredMustalahEntryHadith,
  TAUHID_CORPUS_META,
  type MustalahBookCorpusPayload,
  type MustalahBookPointEntry,
} from '../../data/mustalahCorpusLoader';
import {
  buildTauhidTranslationCacheKey,
  getAllCachedTauhidTranslationsForBook,
  syncBundledTauhidTranslationsToDb,
  type TauhidTranslationStateItem,
  translateTauhidPageWithMustakim,
} from '../../utils/tauhidTranslationDb';
import { MODULE_TRANSLATIONS_UPDATED_EVENT } from '../../utils/crossModuleTranslationSync';
import { fetchShardedBookJson } from '../../utils/shardedJsonLoader';
import { registerAndScanModuleBookPages } from '../../utils/translationQueueEngine';
import {
  ReferenceBookShelfGrid,
  type ReferenceBookCardItem,
} from '../ReferenceBookCard3D';
import { ModuleHadithCard } from '../ModuleHadithCard';
import {
  TurathContinuousBookReader,
  type TurathReaderBookMeta,
  type TurathReaderPageSection,
  type TurathReaderTocItem,
} from '../turath/TurathContinuousBookReader';

export interface TauhidModuleProps {
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  asbabList: AsbabKitab[];
  mazhabList: MazhabItem[];
  selectedBookId?: string;
  onSelectBook?: (bookId: string) => void;
  onOpenQuranRef: (surahNum: number, ayahNum?: number) => void;
  onJumpToHadith: (kitabId: string, hadithId: string) => void;
  onOpenAsbab: (kitabId?: string) => void;
  onOpenMazhab: (mazhabId?: string) => void;
  onOpenPerawi?: (rijalId: string) => void;
  onOpenKitabHadith?: (kitabId: string) => void;
  onOpenDarjat?: (gradeKey: HadithGradeKey) => void;
}

const TAUHID_BOOK_NARRATOR_IDS: Record<string, string[]> = {
  'tauhid-ibn-khuzaimah': ['imam-ibnu-khuzaimah', 'abu-hurairah', 'jabir-abdullah'],
  'tauhid-ibn-abdul-wahhab': ['muadz-jabal', 'abu-hurairah', 'ibnu-abbas'],
  'qawaid-muthla-uthaymin': ['abu-hurairah', 'aisyah', 'ibnu-umar'],
  'aqidah-wasitiyyah-ibn-taymiyyah': ['abu-hurairah', 'ibnu-abbas', 'anas-malik'],
  'fiqh-asma-husna-abbad': ['abu-hurairah', 'ibnu-abbas', 'aisyah'],
  'tauhid-al-maturidi': ['abu-hurairah', 'ibnu-abbas'],
  'tabsirah-adillah-nasafi': ['abu-hurairah', 'ibnu-abbas'],
  'aqidah-nasafiyyah': ['abu-hurairah', 'ibnu-abbas'],
  'al-bidayah-sabuni': ['abu-hurairah', 'ibnu-abbas'],
  'al-ibanah-asyari': ['abu-hurairah', 'ibnu-abbas'],
  'maqalat-islamiyyin-asyari': ['abu-hurairah', 'ibnu-abbas'],
  'al-iqtisad-ghazali': ['abu-hurairah', 'ibnu-abbas'],
  'umm-barahin-sanusi': ['abu-hurairah', 'ibnu-abbas'],
  'jawharah-tauhid-laqqani': ['abu-hurairah', 'ibnu-abbas'],
};

const KATEGORI_FILTER_TAUHID: Array<{
  id: 'all' | TauhidBookGroup;
  label: string;
}> = [
  { id: 'all', label: 'Semua 14 Kitab Tauhid' },
  {
    id: 'tiga-paksi',
    label: '1. Rububiyyah, Uluhiyyah & Asma’ wa Sifat (5 Kitab)',
  },
  {
    id: 'maturidiyyah',
    label: '2. Manhaj Al-Maturidiyyah (4 Kitab)',
  },
  {
    id: 'asyariyyah',
    label: '3. Manhaj Al-Asy’ariyyah (5 Kitab)',
  },
];

interface NormalizedTauhidBookPayload {
  bookMeta: TurathReaderBookMeta;
  pages: TurathReaderPageSection[];
  tocItems: TurathReaderTocItem[];
  entryBySectionId: Record<string, MustalahBookPointEntry>;
  initialTranslations: Record<string, TauhidTranslationStateItem>;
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

function buildTauhidReaderMeta(
  book: TauhidReferenceBook,
  rawJson?: MustalahBookCorpusPayload
): TurathReaderBookMeta {
  const corpusMeta = TAUHID_CORPUS_META[book.id];
  const shortTitle = book.judul.split('—')[0].trim();
  const shamelaId = rawJson?.shamelaId || corpusMeta?.shamelaId || 0;
  const turathUrl =
    rawJson?.turathUrl ||
    corpusMeta?.turathUrl ||
    (shamelaId > 0 ? `https://app.turath.io/book/${shamelaId}` : 'https://app.turath.io/');
  const sumberUtama =
    rawJson?.sumber_utama ||
    (rawJson?.turathUrl || corpusMeta?.turathUrl
      ? shamelaId > 0
        ? `Turath.io #${shamelaId}`
        : 'Turath.io'
      : rawJson?.ketabonlineUrl || corpusMeta?.ketabonlineUrl
        ? 'KetabOnline'
        : rawJson?.archiveUrl || corpusMeta?.archiveUrl
          ? 'Archive.org'
          : 'Turath.io / Maktabah Shamela');

  return {
    id: book.id,
    nama_arab: rawJson?.nama_arab || rawJson?.titleArab || book.judulArab,
    nama_melayu: shortTitle,
    pengarang: rawJson?.pengarang || book.pengarang,
    tahun_wafat: book.tahunWafat,
    kategori: book.groupLabel,
    sumber_json: corpusMeta?.jsonPath || `/data/tauhid/${book.id}.json`,
    sumber_utama: sumberUtama,
    pautan_sumber: {
      turath: turathUrl,
      shamela: rawJson?.shamelaUrl || corpusMeta?.shamelaUrl || 'https://shamela.ws/',
      archive: rawJson?.archiveUrl || corpusMeta?.archiveUrl || 'https://archive.org/',
      islamweb: rawJson?.islamwebUrl || corpusMeta?.islamwebUrl || 'https://www.islamweb.net/en/ebooks',
    },
  };
}

function normalizeTauhidBookPayload(
  book: TauhidReferenceBook,
  rawJson: MustalahBookCorpusPayload
): NormalizedTauhidBookPayload {
  const bookMeta = buildTauhidReaderMeta(book, rawJson);
  const rawHalaman = Array.isArray(rawJson.halaman) ? rawJson.halaman : [];
  const rawSenaraiTajuk = Array.isArray(rawJson.senarai_tajuk) ? rawJson.senarai_tajuk : [];
  const rawEntries = Array.isArray(rawJson.entries) ? rawJson.entries : [];
  const rawToc = Array.isArray(rawJson.indeksBab) ? rawJson.indeksBab : [];

  const pages: TurathReaderPageSection[] = [];
  const entryBySectionId: Record<string, MustalahBookPointEntry> = {};
  const initialTranslations: Record<string, TauhidTranslationStateItem> = {};

  if (rawHalaman.length > 0) {
    const entriesByPage = new Map<string, MustalahBookPointEntry>();
    rawEntries.forEach((entry) => {
      const j = parseSafeJilid(entry.vol);
      const p = Number(entry.shamelaPage) || entry.n || 0;
      if (p > 0) {
        entriesByPage.set(`${j}:${p}`, entry);
      }
    });

    rawHalaman.forEach((item, idx) => {
      const jilid = parseSafeJilid(item.jilid);
      const mukaSurat =
        typeof item.muka_surat === 'number' && Number.isFinite(item.muka_surat)
          ? item.muka_surat
          : Number(item.muka_surat) || idx + 1;
      const sectionId = String(item.id || `${book.id}-sec-${idx + 1}`);
      const tajuk = String(item.tajuk || book.judulArab);
      const tajukMelayu = item.tajuk_melayu ? String(item.tajuk_melayu) : undefined;
      const teksArab = String(item.teks_arab || '');
      const notaKaki = item.nota_kaki ? String(item.nota_kaki) : undefined;

      const matchedEntry = entriesByPage.get(`${jilid}:${mukaSurat}`) || rawEntries[idx];
      if (matchedEntry) {
        entryBySectionId[sectionId] = {
          ...matchedEntry,
          shamelaPage: mukaSurat,
        };
      }

      const terjByPageMap =
        (rawJson as unknown as Record<string, unknown>).terjemahan_by_page &&
        typeof (rawJson as unknown as Record<string, unknown>).terjemahan_by_page === 'object'
          ? ((rawJson as unknown as Record<string, unknown>).terjemahan_by_page as Record<string, string>)
          : null;
      const itemTurathPage = Number((item as unknown as Record<string, unknown>).turath_page) || idx + 1;
      const preTranslated =
        (typeof item.terjemahan_melayu === 'string' && item.terjemahan_melayu.trim()) ||
        (terjByPageMap && typeof terjByPageMap[String(itemTurathPage)] === 'string' && terjByPageMap[String(itemTurathPage)].trim()) ||
        (matchedEntry?.terjemahanMelayu && matchedEntry.terjemahanMelayu.trim()) ||
        '';

      pages.push({
        id: sectionId,
        jilid,
        muka_surat: mukaSurat,
        turath_page: itemTurathPage,
        bab_id: String(item.bab_id || `${book.id}-bab-${idx + 1}`),
        tajuk,
        sub_tajuk: item.sub_tajuk ? String(item.sub_tajuk) : undefined,
        tajuk_melayu: tajukMelayu,
        teks_arab: teksArab,
        terjemahan_melayu: preTranslated || undefined,
        nota_kaki: notaKaki,
        sumber_halaman: item.sumber_halaman
          ? String(item.sumber_halaman)
          : bookMeta.pautan_sumber.turath,
      });

      if (preTranslated) {
        const cacheKey = buildTauhidTranslationCacheKey(book.id, jilid, mukaSurat);
        if (!initialTranslations[cacheKey]) {
          initialTranslations[cacheKey] = {
            cacheKey,
            bookId: book.id,
            jilid,
            muka_surat: mukaSurat,
            tajuk_arab: tajuk,
            tajuk_melayu: tajukMelayu || matchedEntry?.tajukSub || tajuk,
            terjemahan_melayu: preTranslated,
            nota_kaki_melayu: matchedEntry?.komentarUlamaArab
              ? matchedEntry.komentarUlamaArab.trim()
              : '',
            kaedah: 'Terjemahan Kitab (BM)',
            updatedAt: 0,
            status_sumber: 'cache',
          };
        }
      }
    });

    const pageById = new Map(pages.map((p) => [p.id, p]));
    const tocItems: TurathReaderTocItem[] =
      rawSenaraiTajuk.length > 0
        ? rawSenaraiTajuk.map((t, idx) => {
            const rawLevel = Number(t.level) || 1;
            const level: 1 | 2 | 3 = rawLevel === 2 ? 2 : rawLevel >= 3 ? 3 : 1;
            const linkedPage =
              (t.section_id ? pageById.get(String(t.section_id)) : undefined) ||
              pages[idx] ||
              pages[0];
            return {
              id: String(t.id || `${book.id}-toc-${idx + 1}`),
              tajuk: String(t.tajuk || linkedPage?.tajuk || book.judulArab),
              tajuk_melayu: t.tajuk_melayu ? String(t.tajuk_melayu) : linkedPage?.tajuk_melayu,
              level,
              jilid:
                t.jilid !== undefined && t.jilid !== null
                  ? parseSafeJilid(t.jilid)
                  : (linkedPage?.jilid ?? 1),
              muka_surat:
                typeof t.muka_surat === 'number' && Number.isFinite(t.muka_surat)
                  ? t.muka_surat
                  : Number(t.muka_surat) || linkedPage?.muka_surat || idx + 1,
              section_id: String(
                t.section_id || linkedPage?.id || pages[0]?.id || `${book.id}-sec-1`
              ),
            };
          })
        : pages.map((p, idx) => ({
            id: `${book.id}-toc-${idx + 1}`,
            tajuk: p.tajuk,
            tajuk_melayu: p.tajuk_melayu,
            level: 1,
            jilid: p.jilid,
            muka_surat: p.muka_surat,
            section_id: p.id,
          }));

    return {
      bookMeta,
      pages,
      tocItems,
      entryBySectionId,
      initialTranslations,
    };
  }

  const usedPageNumbersByJilid: Record<number, Set<number>> = {};

  rawEntries.forEach((entry, idx) => {
    const jilid = parseSafeJilid(entry.vol);
    if (!usedPageNumbersByJilid[jilid]) {
      usedPageNumbersByJilid[jilid] = new Set<number>();
    }
    let mukaSurat = Number(entry.shamelaPage) || entry.n || idx + 1;
    while (usedPageNumbersByJilid[jilid].has(mukaSurat)) {
      mukaSurat += 1;
    }
    usedPageNumbersByJilid[jilid].add(mukaSurat);

    const sectionId = `${book.id}-sec-${entry.n || idx + 1}`;
    const arabicParts = [entry.matanArab, entry.syarahArab]
      .map((s) => (s || '').trim())
      .filter(Boolean);
    const footnoteParts = [
      entry.notaKakiArab,
      entry.takhrijArab,
      entry.komentarUlamaArab,
    ]
      .map((s) => (s || '').trim())
      .filter(Boolean);

    const page: TurathReaderPageSection = {
      id: sectionId,
      jilid,
      muka_surat: mukaSurat,
      bab_id: `${book.id}-bab-${idx + 1}`,
      tajuk: entry.bab || book.judulArab,
      sub_tajuk: entry.tajukSub,
      tajuk_melayu: entry.tajukSub || undefined,
      teks_arab: arabicParts.join('\n\n'),
      terjemahan_melayu: entry.terjemahanMelayu?.trim() || undefined,
      nota_kaki: footnoteParts.length > 0 ? footnoteParts.join('\n') : undefined,
      sumber_halaman: bookMeta.pautan_sumber.turath,
    };

    pages.push(page);
    entryBySectionId[sectionId] = {
      ...entry,
      shamelaPage: mukaSurat,
    };

    if (entry.terjemahanMelayu && entry.terjemahanMelayu.trim()) {
      const cacheKey = buildTauhidTranslationCacheKey(book.id, jilid, mukaSurat);
      if (!initialTranslations[cacheKey]) {
        initialTranslations[cacheKey] = {
          cacheKey,
          bookId: book.id,
          jilid,
          muka_surat: mukaSurat,
          tajuk_arab: page.tajuk,
          tajuk_melayu: entry.tajukSub || page.tajuk,
          terjemahan_melayu: entry.terjemahanMelayu.trim(),
          nota_kaki_melayu: entry.komentarUlamaArab ? entry.komentarUlamaArab.trim() : '',
          kaedah: 'Terjemahan Kitab (BM)',
          updatedAt: 0,
          status_sumber: 'cache',
        };
      }
    }
  });

  // Fallback to senaraiBab in tauhidData if JSON entries are empty
  if (pages.length === 0 && book.senaraiBab.length > 0) {
    book.senaraiBab.forEach((bab, idx) => {
      const sectionId = `${book.id}-sec-${bab.noBab || idx + 1}`;
      const mukaSurat = bab.noBab || idx + 1;
      const syntheticEntry: MustalahBookPointEntry = {
        n: bab.noBab || idx + 1,
        noAsal: `Bab ${bab.noBab || idx + 1}`,
        bab: bab.tajukArab,
        tajukSub: bab.tajukBab,
        matanArab: bab.petikanArab,
        syarahArab: '',
        notaKakiArab: bab.kaedahUtama,
        komentarUlamaArab: bab.huraianBab,
        terjemahanMelayu: `${bab.terjemahanPetikan}\n\n${bab.huraianBab}`,
        grade: 'Sahih',
        secondaryGrades: ['Maqbul'],
        vol: 'Jilid 1',
        shamelaPage: mukaSurat,
      };
      pages.push({
        id: sectionId,
        jilid: 1,
        muka_surat: mukaSurat,
        bab_id: `${book.id}-bab-${bab.noBab || idx + 1}`,
        tajuk: bab.tajukArab,
        tajuk_melayu: bab.tajukBab,
        teks_arab: bab.petikanArab,
        nota_kaki: bab.kaedahUtama,
        sumber_halaman: bookMeta.pautan_sumber.turath,
      });
      entryBySectionId[sectionId] = syntheticEntry;
    });
  }

  const tocItems: TurathReaderTocItem[] =
    rawToc.length > 0
      ? rawToc.map((t, idx) => {
          const targetIdx = Math.max(0, (Number(t.startEntry) || idx + 1) - 1);
          const targetPage = pages[targetIdx] || pages[idx] || pages[0];
          const rawLevel = Number(t.level) || 1;
          const level: 1 | 2 | 3 = rawLevel === 2 ? 2 : rawLevel >= 3 ? 3 : 1;
          return {
            id: `${book.id}-toc-${t.id || idx + 1}`,
            tajuk: String(t.title || targetPage?.tajuk || book.judulArab),
            tajuk_melayu: targetPage?.tajuk_melayu,
            level,
            jilid: targetPage?.jilid ?? 1,
            muka_surat: targetPage?.muka_surat || Number(t.shamelaPage) || idx + 1,
            section_id: targetPage?.id || `${book.id}-sec-1`,
          };
        })
      : pages.map((p, idx) => ({
          id: `${book.id}-toc-${idx + 1}`,
          tajuk: p.tajuk,
          tajuk_melayu: p.tajuk_melayu,
          level: 1,
          jilid: p.jilid,
          muka_surat: p.muka_surat,
          section_id: p.id,
        }));

  return {
    bookMeta,
    pages,
    tocItems,
    entryBySectionId,
    initialTranslations,
  };
}

export function TauhidModule({
  hadithList,
  kitabMap,
  selectedBookId: externalBookId,
  onSelectBook: onExternalSelectBook,
  onOpenQuranRef,
  onJumpToHadith,
  onOpenAsbab,
  onOpenMazhab,
  onOpenPerawi,
  onOpenKitabHadith,
  onOpenDarjat,
}: TauhidModuleProps) {
  // Shelf filtering state
  const [selectedCategory, setSelectedCategory] = useState<'all' | TauhidBookGroup>('all');
  const [shelfSearchQuery, setShelfSearchQuery] = useState('');

  // Active selected book ID (null when on the 14-book shelf)
  const [selectedBookId, setSelectedBookId] = useState<string | null>(
    externalBookId && externalBookId !== 'semua-kitab' ? externalBookId : null
  );

  // Pop-out modal state for "Buka Analisis Sanad, Kritikan Matan, Afdaliyyah & 8 Pautan Silang"
  const [activeAnalysisPopup, setActiveAnalysisPopup] = useState<{
    page: TurathReaderPageSection;
    entry: MustalahBookPointEntry;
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

  // Close pop-out when Escape key is pressed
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

  // Lazy-loaded JSON payload state
  const [bookPayload, setBookPayload] = useState<NormalizedTauhidBookPayload | null>(null);
  const [isLoadingBook, setIsLoadingBook] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Translation cache state (IndexedDB + live Kaedah Mustakim)
  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, TauhidTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  // Session memory cache for lazy-loaded book JSONs
  const loadedBooksMemoryCacheRef = useRef<Record<string, NormalizedTauhidBookPayload>>({});

  const selectedTauhidBook = useMemo(
    () => TAUHID_BOOKS_FULL_DATA.find((b) => b.id === selectedBookId) || null,
    [selectedBookId]
  );

  // Filter 14 Tauhid books on the shelf
  const filteredBooks = useMemo(() => {
    const q = shelfSearchQuery.trim().toLowerCase();
    return TAUHID_BOOKS_FULL_DATA.filter((b) => {
      if (selectedCategory !== 'all' && b.group !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        b.judul.toLowerCase().includes(q) ||
        b.judulArab.toLowerCase().includes(q) ||
        b.pengarang.toLowerCase().includes(q) ||
        b.groupLabel.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, shelfSearchQuery]);

  const shelfItems = useMemo<ReferenceBookCardItem[]>(
    () =>
      filteredBooks.map((b) => {
        const corpusMeta = TAUHID_CORPUS_META[b.id];
        return {
          id: b.id,
          urutan: b.urutan,
          title: b.judul.split('—')[0].trim(),
          titleArab: b.judulArab,
          subtitle: `${b.pengarang} (${b.tahunWafat})`,
          metaText: corpusMeta
            ? `${corpusMeta.totalCount.toLocaleString('ms-MY')} halaman · ${b.groupLabel}`
            : `${b.senaraiBab.length} bab · ${b.groupLabel}`,
          themeIndex: b.urutan - 1,
        };
      }),
    [filteredBooks]
  );

  // Lazy load JSON only when a Tauhid book is selected by the user
  const lazyLoadBookData = useCallback(async (book: TauhidReferenceBook) => {
    setIsLoadingBook(true);
    setLoadError(null);

    try {
      const cachedMapPromise = getAllCachedTauhidTranslationsForBook(book.id);

      let payload = loadedBooksMemoryCacheRef.current[book.id];
      if (!payload) {
        const jsonPath = TAUHID_CORPUS_META[book.id]?.jsonPath || `/data/tauhid/${book.id}.json`;
        const rawJson = await fetchShardedBookJson<MustalahBookCorpusPayload>(jsonPath);
        payload = normalizeTauhidBookPayload(book, rawJson);
        loadedBooksMemoryCacheRef.current[book.id] = payload;
      }

      const cachedTranslations = await cachedMapPromise;
      const bundledList = Object.values(payload.initialTranslations);
      if (bundledList.length > 0) {
        void syncBundledTauhidTranslationsToDb(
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
        moduleId: 'tauhid',
        bookId: book.id,
        kitabNama: book.judul,
        pages: payload.pages,
        translationsByKey: mergedTranslations,
      });
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Ralat tidak dijangka semasa memuatkan data JSON kitab Tauhid.'
      );
      setBookPayload(null);
    } finally {
      setIsLoadingBook(false);
    }
  }, []);

  useEffect(() => {
    if (!selectedTauhidBook) {
      setBookPayload(null);
      setLoadError(null);
      setActiveAnalysisPopup(null);
      return;
    }
    void lazyLoadBookData(selectedTauhidBook);
  }, [selectedTauhidBook, lazyLoadBookData]);

  useEffect(() => {
    if (!selectedTauhidBook || !bookPayload) return;
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ moduleId?: string; bookId?: string }>).detail;
      if (detail?.moduleId && detail.moduleId !== 'tauhid') return;
      if (detail?.bookId && detail.bookId !== selectedTauhidBook.id) return;
      void getAllCachedTauhidTranslationsForBook(selectedTauhidBook.id).then((cached) => {
        setTranslationsByKey({
          ...bookPayload.initialTranslations,
          ...cached,
        });
      });
    };
    window.addEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
    return () => window.removeEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
  }, [selectedTauhidBook, bookPayload]);

  // Trigger Kaedah Mustakim translation (or load from IndexedDB) for a specific page/section
  const handleTranslatePage = useCallback(
    async (page: TurathReaderPageSection, forceRefresh = false) => {
      if (!bookPayload) return;
      const cacheKey = buildTauhidTranslationCacheKey(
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
        const item = await translateTauhidPageWithMustakim({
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

  // ============================================================================
  // VIEW 1: 14-BOOK TAUHID SHELF (when no book is selected)
  // ============================================================================
  if (!selectedBookId || !selectedTauhidBook) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-[#EEF7F2] border border-[#CFE4D8] rounded-2xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#183627]">
                Koleksi 14 Kitab Induk Tauhid &amp; Akidah Ahli Sunnah Wal Jamaah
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
                placeholder="Cari daripada 14 kitab tauhid..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {KATEGORI_FILTER_TAUHID.map((kat) => {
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
          onSelectBook={(id: string) => handleSelectBookId(id)}
          columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7"
        />
      </div>
    );
  }

  const readerMeta = bookPayload?.bookMeta || buildTauhidReaderMeta(selectedTauhidBook);
  const narratorIds = TAUHID_BOOK_NARRATOR_IDS[selectedTauhidBook.id] ?? ['abu-hurairah'];

  // ============================================================================
  // VIEW 2: TURATH.IO CONTINUOUS FULL-BLEED BOOK READER + POP-OUT ANALYSIS MODAL
  // ============================================================================
  return (
    <>
      <TurathContinuousBookReader
        backButtonLabel="Rak 14 Kitab Tauhid"
        onBackToShelf={() => handleSelectBookId(null)}
        bookMeta={readerMeta}
        pages={bookPayload?.pages || []}
        tocItems={bookPayload?.tocItems || []}
        isLoading={isLoadingBook}
        loadError={loadError}
        onRetryLoad={() => void lazyLoadBookData(selectedTauhidBook)}
        buildCacheKey={buildTauhidTranslationCacheKey}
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
                data={buildStructuredMustalahEntryHadith(
                  selectedTauhidBook,
                  activeAnalysisPopup.entry,
                  narratorIds,
                  hadithList,
                  kitabMap
                )}
                onOpenPerawi={(rijalId) => {
                  setActiveAnalysisPopup(null);
                  onOpenPerawi?.(rijalId);
                }}
                onJumpToHadith={(kId, hId) => {
                  setActiveAnalysisPopup(null);
                  onJumpToHadith(kId, hId);
                }}
                onOpenKitab={(kId) => {
                  setActiveAnalysisPopup(null);
                  onOpenKitabHadith?.(kId);
                }}
                onOpenQuranRef={(sNum, aNum) => {
                  setActiveAnalysisPopup(null);
                  onOpenQuranRef(sNum, aNum);
                }}
                onOpenAsbab={(aId) => {
                  setActiveAnalysisPopup(null);
                  onOpenAsbab(aId);
                }}
                onOpenTauhid={() => {
                  setActiveAnalysisPopup(null);
                }}
                onOpenMazhab={(mId) => {
                  setActiveAnalysisPopup(null);
                  onOpenMazhab(mId);
                }}
                onOpenDarjat={(gKey) => {
                  setActiveAnalysisPopup(null);
                  onOpenDarjat?.(gKey);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TauhidModule;
