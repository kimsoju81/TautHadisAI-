import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Scale, Search } from 'lucide-react';
import type { AsbabEntry, AsbabKitab } from '../../data/asbabNuzulData';
import type { HadithGradeKey } from '../../data/hadithGradingRefData';
import {
  ASBAB_ARABIC_CORPUS,
  buildFullArabicAsbabText,
} from '../../data/turathArabicTextsData';
import {
  buildAsbabTranslationCacheKey,
  getAllCachedAsbabTranslationsForBook,
  type AsbabTranslationStateItem,
  translateAsbabPageWithMustakim,
} from '../../utils/asbabTranslationDb';
import { MODULE_TRANSLATIONS_UPDATED_EVENT } from '../../utils/crossModuleTranslationSync';
import { registerAndScanModuleBookPages } from '../../utils/translationQueueEngine';
import { fetchShardedBookJson } from '../../utils/shardedJsonLoader';
import {
  ReferenceBookShelfGrid,
  type ReferenceBookCardItem,
} from '../ReferenceBookCard3D';
import { SanadMustalahEnginePanel } from '../SanadMustalahEnginePanel';
import {
  TurathContinuousBookReader,
  type TurathReaderBookMeta,
  type TurathReaderPageSection,
  type TurathReaderTocItem,
} from '../turath/TurathContinuousBookReader';

export interface AsbabNuzulModuleProps {
  asbabList: AsbabKitab[];
  selectedKitabId: string | null;
  hideHarakat: boolean;
  onSelectKitab: (id: string | null) => void;
  onOpenQuranRef: (surahNum: number, ayahNum?: number) => void;
  onOpenPerawi?: (rijalId: string) => void;
  onOpenKitabHadith?: (kitabId: string) => void;
  onOpenDarjat?: (gradeKey: HadithGradeKey) => void;
  onOpenTauhid?: (bookId?: string) => void;
  onOpenMazhab?: (mazhabId?: string) => void;
}

interface AsbabSanadPopupMeta {
  hadithId: string;
  sanadArab: string;
  matanArab: string;
  matanMelayu: string;
  syarahText: string;
  statusHint?: string;
}

interface NormalizedAsbabBookPayload {
  bookMeta: TurathReaderBookMeta;
  pages: TurathReaderPageSection[];
  tocItems: TurathReaderTocItem[];
  sanadMetaBySectionId: Record<string, AsbabSanadPopupMeta>;
  initialTranslations: Record<string, AsbabTranslationStateItem>;
}

const SHAMELA_ID_BY_ASBAB_BOOK: Record<string, number> = {
  'al-wahidi': 11314,
  'al-suyuti': 2247,
  'ibnu-hajar': 2102,
  'al-nisaburi': 23613,
  'al-ikk': 95559,
  'al-wadii': 11547,
  'al-hilali': 14582,
};

function parseSafeAsbabJilid(val: unknown): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  const str = String(val ?? '').trim();
  if (str !== '' && Number.isFinite(Number(str))) return Number(str);
  return 1;
}

function normalizeAsbabJsonPayload(
  kitab: AsbabKitab,
  rawJson: Record<string, unknown>
): NormalizedAsbabBookPayload | null {
  const rawHalaman = Array.isArray(rawJson.halaman) ? rawJson.halaman : [];
  if (rawHalaman.length === 0) return null;

  const baseMeta = buildAsbabReaderMeta(kitab);
  const turathId =
    typeof rawJson.turath_id === 'number' && rawJson.turath_id > 0
      ? rawJson.turath_id
      : SHAMELA_ID_BY_ASBAB_BOOK[kitab.id] || 0;

  const bookMeta: TurathReaderBookMeta = {
    ...baseMeta,
    nama_arab: String(rawJson.nama_arab || baseMeta.nama_arab),
    nama_melayu: String(rawJson.nama_melayu || baseMeta.nama_melayu),
    pengarang: String(rawJson.pengarang || baseMeta.pengarang),
    tahun_wafat: String(rawJson.tahun_wafat || baseMeta.tahun_wafat),
    sumber_utama: String(rawJson.sumber_utama || baseMeta.sumber_utama),
    pautan_sumber: {
      ...baseMeta.pautan_sumber,
      turath: turathId > 0 ? `https://app.turath.io/book/${turathId}` : baseMeta.pautan_sumber.turath,
      shamela: turathId > 0 ? `https://shamela.ws/book/${turathId}` : baseMeta.pautan_sumber.shamela,
    },
  };

  const sanadMetaBySectionId: Record<string, AsbabSanadPopupMeta> = {};
  const initialTranslations: Record<string, AsbabTranslationStateItem> = {};

  const pages: TurathReaderPageSection[] = rawHalaman.map((raw, idx) => {
    const item = (raw ?? {}) as Record<string, unknown>;
    const inlineMalay =
      typeof item.terjemahan_melayu === 'string' ? item.terjemahan_melayu.trim() : '';
    const page: TurathReaderPageSection = {
      id: String(item.id || `${kitab.id}-sec-${idx + 1}`),
      jilid: parseSafeAsbabJilid(item.jilid),
      muka_surat: Number(item.muka_surat) || idx + 1,
      bab_id: String(item.bab_id || `${kitab.id}-bab-${idx + 1}`),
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

    sanadMetaBySectionId[page.id] = {
      hadithId: `asbab-${kitab.id}-${page.id}`,
      sanadArab: page.teks_arab,
      matanArab: page.teks_arab,
      matanMelayu: inlineMalay || page.tajuk_melayu || page.tajuk,
      syarahText: page.nota_kaki || bookMeta.sumber_utama,
      statusHint: 'Tahqiq Ulama',
    };

    if (inlineMalay.length > 0) {
      const key = buildAsbabTranslationCacheKey(kitab.id, page.jilid, page.muka_surat);
      if (!initialTranslations[key]) {
        initialTranslations[key] = {
          cacheKey: key,
          bookId: kitab.id,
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
      id: String(t.id || `${kitab.id}-toc-${idx + 1}`),
      tajuk: String(t.tajuk || bookMeta.nama_arab),
      tajuk_melayu: t.tajuk_melayu ? String(t.tajuk_melayu) : undefined,
      level,
      jilid: parseSafeAsbabJilid(t.jilid),
      muka_surat: Number(t.muka_surat) || idx + 1,
      section_id: String(t.section_id || pages[idx]?.id || pages[0]?.id || `${kitab.id}-sec-1`),
    };
  });

  return {
    bookMeta,
    pages,
    tocItems,
    sanadMetaBySectionId,
    initialTranslations,
  };
}

function buildAsbabReaderMeta(kitab: AsbabKitab): TurathReaderBookMeta {
  const shamelaId = SHAMELA_ID_BY_ASBAB_BOOK[kitab.id] || 0;
  return {
    id: kitab.id,
    nama_arab: kitab.namaArab,
    nama_melayu: kitab.nama,
    pengarang: kitab.pengarang,
    tahun_wafat: kitab.tahunWafat,
    kategori: kitab.cakupan || 'Asbab Al-Nuzul',
    sumber_json: `/data/asbab/${kitab.id}.json`,
    sumber_utama:
      shamelaId > 0
        ? `Turath.io / Shamela #${shamelaId}`
        : 'Turath.io / Maktabah Shamela',
    pautan_sumber: {
      turath:
        shamelaId > 0
          ? `https://app.turath.io/book/${shamelaId}`
          : 'https://app.turath.io/',
      shamela:
        shamelaId > 0
          ? `https://shamela.ws/book/${shamelaId}`
          : 'https://shamela.ws/',
      archive: 'https://archive.org/',
      islamweb: 'https://www.islamweb.net/en/ebooks',
    },
  };
}

function normalizeAsbabBookPayload(kitab: AsbabKitab): NormalizedAsbabBookPayload {
  const bookMeta = buildAsbabReaderMeta(kitab);
  const arabicCorpus = ASBAB_ARABIC_CORPUS[kitab.id];

  const pages: TurathReaderPageSection[] = [];
  const tocItems: TurathReaderTocItem[] = [];
  const sanadMetaBySectionId: Record<string, AsbabSanadPopupMeta> = {};
  const initialTranslations: Record<string, AsbabTranslationStateItem> = {};

  let pageNumber = 1;

  // 1. Muqaddimah & Fasal Turath Arab (if present)
  if (arabicCorpus) {
    const muqaddimahSectionId = `${kitab.id}-sec-muqaddimah`;
    const muqaddimahHeadingAr = 'مُقَدِّمَةُ الْكِتَابِ وَمَنْهَجُ الْمُصَنِّفِ';
    const muqaddimahHeadingMs = `Muqaddimah & Metodologi Kitab ${kitab.nama}`;
    const muqaddimahArabText = [
      arabicCorpus.muqaddimahArab,
      arabicCorpus.isnadKitabArab,
    ]
      .map((s) => (s || '').trim())
      .filter(Boolean)
      .join('\n\n');

    pages.push({
      id: muqaddimahSectionId,
      jilid: 1,
      muka_surat: pageNumber,
      bab_id: `${kitab.id}-bab-muqaddimah`,
      tajuk: muqaddimahHeadingAr,
      tajuk_melayu: muqaddimahHeadingMs,
      teks_arab: muqaddimahArabText,
      nota_kaki: kitab.metodologi,
      sumber_halaman: bookMeta.pautan_sumber.turath,
    });

    tocItems.push({
      id: `${kitab.id}-toc-muqaddimah`,
      tajuk: muqaddimahHeadingAr,
      tajuk_melayu: muqaddimahHeadingMs,
      level: 1,
      jilid: 1,
      muka_surat: pageNumber,
      section_id: muqaddimahSectionId,
    });

    sanadMetaBySectionId[muqaddimahSectionId] = {
      hadithId: `asbab-${kitab.id}-muqaddimah`,
      sanadArab: arabicCorpus.isnadKitabArab || arabicCorpus.muqaddimahArab,
      matanArab: arabicCorpus.muqaddimahArab,
      matanMelayu: `${kitab.metodologi}\n\n${kitab.keistimewaan}`,
      syarahText: kitab.keistimewaan,
      statusHint: 'Sahih',
    };

    const muqaddimahKey = buildAsbabTranslationCacheKey(kitab.id, 1, pageNumber);
    initialTranslations[muqaddimahKey] = {
      cacheKey: muqaddimahKey,
      bookId: kitab.id,
      jilid: 1,
      muka_surat: pageNumber,
      tajuk_arab: muqaddimahHeadingAr,
      tajuk_melayu: muqaddimahHeadingMs,
      terjemahan_melayu: `${kitab.metodologi}\n\n${kitab.keistimewaan}`,
      nota_kaki_melayu: `Pengarang: ${kitab.pengarang} (${kitab.tahunWafat})`,
      kaedah: 'Kaedah Mustakim',
      updatedAt: Date.now(),
      status_sumber: 'cache',
    };

    pageNumber += 1;

    arabicCorpus.fasalTurathArab.forEach((fasal) => {
      const fasalSectionId = `${kitab.id}-sec-fasal-${fasal.noFasal}`;
      pages.push({
        id: fasalSectionId,
        jilid: 1,
        muka_surat: pageNumber,
        bab_id: `${kitab.id}-bab-fasal-${fasal.noFasal}`,
        tajuk: fasal.tajukArab,
        tajuk_melayu: fasal.subTajukRingkas,
        teks_arab: fasal.matanArabPenuh,
        nota_kaki: `${fasal.rujukanJilidHalaman} · الكلمات المفتاحية: ${fasal.kataKunciSilang.join(' · ')}`,
        sumber_halaman: bookMeta.pautan_sumber.turath,
      });

      tocItems.push({
        id: `${kitab.id}-toc-fasal-${fasal.noFasal}`,
        tajuk: fasal.tajukArab,
        tajuk_melayu: fasal.subTajukRingkas,
        level: 2,
        jilid: 1,
        muka_surat: pageNumber,
        section_id: fasalSectionId,
      });

      sanadMetaBySectionId[fasalSectionId] = {
        hadithId: `asbab-${kitab.id}-fasal-${fasal.noFasal}`,
        sanadArab: fasal.matanArabPenuh,
        matanArab: fasal.matanArabPenuh,
        matanMelayu: fasal.subTajukRingkas,
        syarahText: fasal.rujukanJilidHalaman,
        statusHint: 'Sahih',
      };

      pageNumber += 1;
    });
  }

  // 2. All Asbab Al-Nuzul Riwayat Entries grouped by Surah in TOC
  const seenSurahToc = new Set<string>();

  kitab.entri.forEach((entry: AsbabEntry, idx: number) => {
    const sectionId = `${kitab.id}-sec-entri-${entry.id || idx + 1}`;
    const fullArabicRiwayat = buildFullArabicAsbabText(kitab.id, entry);
    const chapterTitleAr = `سُورَةُ ${entry.surah} — الآيَةُ (${entry.noAyat})`;
    const chapterTitleMs = `Surah ${entry.surah} (${entry.noAyat})${
      entry.tema ? ` · ${entry.tema}` : ''
    }`;

    const arabicText = [
      `﴿${entry.ayatArab.trim()}﴾`,
      fullArabicRiwayat.trim(),
    ]
      .filter(Boolean)
      .join('\n\n');

    const footnoteText = [
      entry.sumberRiwayat ? `Sumber Riwayat: ${entry.sumberRiwayat}` : '',
      entry.statusRiwayat ? `Darjat Riwayat: ${entry.statusRiwayat}` : '',
    ]
      .filter(Boolean)
      .join(' · ');

    pages.push({
      id: sectionId,
      jilid: 1,
      muka_surat: pageNumber,
      bab_id: `${kitab.id}-surah-${entry.surah}`,
      tajuk: chapterTitleAr,
      tajuk_melayu: chapterTitleMs,
      teks_arab: arabicText,
      nota_kaki: footnoteText || undefined,
      sumber_halaman: bookMeta.pautan_sumber.turath,
    });

    if (!seenSurahToc.has(entry.surah)) {
      seenSurahToc.add(entry.surah);
      tocItems.push({
        id: `${kitab.id}-toc-surah-${entry.surah}`,
        tajuk: `سُورَةُ ${entry.surah}`,
        tajuk_melayu: `Surah ${entry.surah}`,
        level: 1,
        jilid: 1,
        muka_surat: pageNumber,
        section_id: sectionId,
      });
    }

    tocItems.push({
      id: `${kitab.id}-toc-ayat-${entry.id || idx + 1}`,
      tajuk: `الآيَةُ ${entry.noAyat}${entry.tema ? ` — ${entry.tema}` : ''}`,
      tajuk_melayu: `Ayat ${entry.noAyat}${entry.tema ? ` (${entry.tema})` : ''}`,
      level: 2,
      jilid: 1,
      muka_surat: pageNumber,
      section_id: sectionId,
    });

    sanadMetaBySectionId[sectionId] = {
      hadithId: `asbab-${kitab.id}-${entry.id}`,
      sanadArab: fullArabicRiwayat,
      matanArab: fullArabicRiwayat,
      matanMelayu: entry.ringkasanAsbab,
      syarahText: entry.sumberRiwayat,
      statusHint: entry.statusRiwayat,
    };

    const cacheKey = buildAsbabTranslationCacheKey(kitab.id, 1, pageNumber);
    initialTranslations[cacheKey] = {
      cacheKey,
      bookId: kitab.id,
      jilid: 1,
      muka_surat: pageNumber,
      tajuk_arab: chapterTitleAr,
      tajuk_melayu: chapterTitleMs,
      terjemahan_melayu: `Terjemahan Ayat (${entry.noAyat}):\n“${entry.terjemahanAyat}”\n\nSebab Turun Ayat (Asbab Al-Nuzul):\n${entry.ringkasanAsbab}`,
      nota_kaki_melayu: footnoteText,
      kaedah: 'Kaedah Mustakim',
      updatedAt: Date.now(),
      status_sumber: 'cache',
    };

    pageNumber += 1;
  });

  return {
    bookMeta,
    pages,
    tocItems,
    sanadMetaBySectionId,
    initialTranslations,
  };
}

export function AsbabNuzulModule({
  asbabList,
  selectedKitabId,
  onSelectKitab,
  onOpenPerawi,
  onOpenDarjat,
}: AsbabNuzulModuleProps) {
  const [shelfSearchQuery, setShelfSearchQuery] = useState('');

  // Pop-out modal state for "Bedah Sanad & Mustalah"
  const [activeBedahSanadPopup, setActiveBedahSanadPopup] = useState<{
    page: TurathReaderPageSection;
    sanadMeta: AsbabSanadPopupMeta;
  } | null>(null);

  // Close pop-out on Escape key
  useEffect(() => {
    if (!activeBedahSanadPopup) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveBedahSanadPopup(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeBedahSanadPopup]);

  const selectedKitab = useMemo(
    () => (selectedKitabId ? asbabList.find((k) => k.id === selectedKitabId) || null : null),
    [asbabList, selectedKitabId]
  );

  const filteredBooks = useMemo(() => {
    const q = shelfSearchQuery.trim().toLowerCase();
    if (!q) return asbabList;
    return asbabList.filter(
      (k) =>
        k.nama.toLowerCase().includes(q) ||
        k.namaArab.toLowerCase().includes(q) ||
        k.pengarang.toLowerCase().includes(q) ||
        (k.cakupan || '').toLowerCase().includes(q)
    );
  }, [asbabList, shelfSearchQuery]);

  const shelfItems = useMemo<ReferenceBookCardItem[]>(
    () =>
      filteredBooks.map((k, idx) => ({
        id: k.id,
        urutan: k.urutan,
        title: k.nama,
        titleArab: k.namaArab,
        subtitle: `${k.pengarang} (${k.tahunWafat})`,
        metaText: `${k.entri.length} riwayat · ${k.cakupan ?? 'Mushaf'}`,
        themeIndex: idx,
      })),
    [filteredBooks]
  );

  const fallbackPayload = useMemo(
    () => (selectedKitab ? normalizeAsbabBookPayload(selectedKitab) : null),
    [selectedKitab]
  );

  const [loadedJsonPayload, setLoadedJsonPayload] = useState<NormalizedAsbabBookPayload | null>(
    null
  );
  const [isLoadingBook, setIsLoadingBook] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const loadedBooksMemoryCacheRef = useRef<Record<string, NormalizedAsbabBookPayload>>({});
  const loadRequestSeqRef = useRef(0);

  const loadAsbabBookJson = useCallback(async (kitab: AsbabKitab) => {
    const requestSeq = ++loadRequestSeqRef.current;
    setIsLoadingBook(true);
    setLoadError(null);
    try {
      let payload = loadedBooksMemoryCacheRef.current[kitab.id];
      if (!payload) {
        const rawJson = await fetchShardedBookJson<Record<string, unknown>>(
          `/data/asbab/${kitab.id}.json`
        );
        const normalized = normalizeAsbabJsonPayload(kitab, rawJson);
        if (normalized) {
          payload = normalized;
          loadedBooksMemoryCacheRef.current[kitab.id] = normalized;
        }
      }
      if (loadRequestSeqRef.current !== requestSeq) return;
      setLoadedJsonPayload(payload || null);
    } catch {
      if (loadRequestSeqRef.current !== requestSeq) return;
      setLoadedJsonPayload(null);
    } finally {
      if (loadRequestSeqRef.current === requestSeq) {
        setIsLoadingBook(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!selectedKitab) {
      loadRequestSeqRef.current += 1;
      setLoadedJsonPayload(null);
      setLoadError(null);
      setIsLoadingBook(false);
      return;
    }
    void loadAsbabBookJson(selectedKitab);
  }, [selectedKitab, loadAsbabBookJson]);

  const normalizedPayload = loadedJsonPayload || fallbackPayload;

  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, AsbabTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    setActiveBedahSanadPopup(null);

    if (!selectedKitab || !normalizedPayload) {
      setTranslationsByKey({});
      return;
    }

    const loadTranslations = async () => {
      const cached = await getAllCachedAsbabTranslationsForBook(selectedKitab.id);
      if (!cancelled) {
        const merged = {
          ...normalizedPayload.initialTranslations,
          ...cached,
        };
        setTranslationsByKey(merged);
        void registerAndScanModuleBookPages({
          moduleId: 'asbab',
          bookId: selectedKitab.id,
          kitabNama: selectedKitab.nama,
          pages: normalizedPayload.pages,
          translationsByKey: merged,
        });
      }
    };

    void loadTranslations();

    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ moduleId?: string; bookId?: string }>).detail;
      if (detail?.moduleId && detail.moduleId !== 'asbab') return;
      if (detail?.bookId && detail.bookId !== selectedKitab.id) return;
      void getAllCachedAsbabTranslationsForBook(selectedKitab.id).then((cached) => {
        if (!cancelled) {
          setTranslationsByKey({
            ...normalizedPayload.initialTranslations,
            ...cached,
          });
        }
      });
    };
    window.addEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);

    return () => {
      cancelled = true;
      window.removeEventListener(MODULE_TRANSLATIONS_UPDATED_EVENT, handler);
    };
  }, [selectedKitab, normalizedPayload]);

  const handleTranslatePage = useCallback(
    async (page: TurathReaderPageSection, forceRefresh = false) => {
      if (!normalizedPayload) return;
      const cacheKey = buildAsbabTranslationCacheKey(
        normalizedPayload.bookMeta.id,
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
        const item = await translateAsbabPageWithMustakim({
          bookId: normalizedPayload.bookMeta.id,
          bookTitleMs: normalizedPayload.bookMeta.nama_melayu,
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
    [normalizedPayload]
  );

  // ============================================================================
  // VIEW 1: 7-BOOK ASBAB AL-NUZUL SHELF (when no book is selected)
  // ============================================================================
  if (!selectedKitab || !normalizedPayload) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-[#EEF7F2] border border-[#CFE4D8] rounded-2xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#183627]">
                Koleksi 7 Kitab Induk Asbab Al-Nuzul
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
                placeholder="Cari daripada 7 kitab Asbab Al-Nuzul..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-[#CFE4D8] text-[#183627] placeholder-[#6B8A7A] focus:outline-none focus:border-[#2F6E4D]"
              />
            </div>
          </div>
        </div>

        <ReferenceBookShelfGrid
          books={shelfItems}
          activeBookId={selectedKitabId}
          onSelectBook={(id: string) => onSelectKitab(id)}
          columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7"
        />
      </div>
    );
  }

  // ============================================================================
  // VIEW 2: TURATH.IO CONTINUOUS FULL-BLEED BOOK READER + POP-OUT BEDAH SANAD MODAL
  // ============================================================================
  return (
    <>
      <TurathContinuousBookReader
        backButtonLabel="Rak 7 Kitab Asbab Al-Nuzul"
        onBackToShelf={() => onSelectKitab(null)}
        bookMeta={normalizedPayload.bookMeta}
        pages={normalizedPayload.pages}
        tocItems={normalizedPayload.tocItems}
        isLoading={isLoadingBook}
        loadError={loadError}
        onRetryLoad={() => {
          if (selectedKitab) {
            delete loadedBooksMemoryCacheRef.current[selectedKitab.id];
            void loadAsbabBookJson(selectedKitab);
          }
        }}
        buildCacheKey={buildAsbabTranslationCacheKey}
        translationsByKey={translationsByKey}
        translatingKeys={translatingKeys}
        translationErrors={translationErrors}
        onTranslatePage={handleTranslatePage}
        renderPageFooterAction={(page) => {
          const sanadMeta = normalizedPayload.sanadMetaBySectionId[page.id];
          if (!sanadMeta) return null;
          return (
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => setActiveBedahSanadPopup({ page, sanadMeta })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#A5D3B8] bg-[#EEF7F2] px-3.5 py-2 text-sm font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
              >
                <Scale className="h-3.5 w-3.5 text-[#4E8F6C] shrink-0" />
                <span>Bedah Sanad &amp; Mustalah</span>
              </button>
            </div>
          );
        }}
      />

      {/* Pop-Out Modal for "Bedah Sanad & Mustalah" with ❌ Close Button */}
      {activeBedahSanadPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183627]/55 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setActiveBedahSanadPopup(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Bedah Sanad dan Mustalah Asbab Al-Nuzul"
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#F7FBF8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with ❌ Close Button */}
            <div className="flex items-center justify-between gap-3 border-b border-[#CFE4D8] bg-[#EEF7F2] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#285940]">
                  Bedah Sanad &amp; Mustalah (Enjin Sanad &amp; 7 Dimensi — Asbab Al-Nuzul)
                </p>
                <h3 className="truncate text-[15px] sm:text-[15px] font-bold text-[#183627]">
                  {normalizedPayload.bookMeta.nama_melayu} · Halaman{' '}
                  {activeBedahSanadPopup.page.jilid} / {activeBedahSanadPopup.page.muka_surat}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveBedahSanadPopup(null)}
                aria-label="Tutup pop-out Bedah Sanad & Mustalah"
                title="Tutup pop-out"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#CFE4D8] bg-white text-sm font-bold text-[#183627] transition-colors hover:bg-[#FDECEC] hover:border-red-300"
              >
                <span aria-hidden="true">❌</span>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <SanadMustalahEnginePanel
                mode="compact"
                defaultExpanded={true}
                contextLabel="Enjin Sanad & 7 Dimensi (Asbab Al-Nuzul)"
                hadithId={activeBedahSanadPopup.sanadMeta.hadithId}
                sanadArab={activeBedahSanadPopup.sanadMeta.sanadArab}
                matanArab={activeBedahSanadPopup.sanadMeta.matanArab}
                matanMelayu={activeBedahSanadPopup.sanadMeta.matanMelayu}
                syarahText={activeBedahSanadPopup.sanadMeta.syarahText}
                statusHint={activeBedahSanadPopup.sanadMeta.statusHint}
                onOpenPerawi={(rId) => {
                  setActiveBedahSanadPopup(null);
                  onOpenPerawi?.(rId);
                }}
                onOpenDarjat={(gk) => {
                  setActiveBedahSanadPopup(null);
                  onOpenDarjat?.(gk);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AsbabNuzulModule;
