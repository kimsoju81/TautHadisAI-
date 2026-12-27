import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { GitBranch, Scale, UserRound } from 'lucide-react';
import type { Hadith, Kitab, PinpointTarget, Rijal } from '../../types/hadith';
import type { HadithGradeKey } from '../../data/hadithGradingRefData';
import {
  buildArabicRijalFallback,
  resolveCanonicalRijalId,
} from '../../utils/reactiveCrossLinkEngine';
import {
  buildKitabHadisTranslationCacheKey,
  getAllCachedKitabHadisTranslationsForBook,
  type KitabHadisTranslationStateItem,
  syncBundledKitabHadisTranslationsToDb,
  translateKitabHadisPageWithMustakim,
} from '../../utils/kitabHadisTranslationDb';
import { MODULE_TRANSLATIONS_UPDATED_EVENT } from '../../utils/crossModuleTranslationSync';
import { loadKitabHadithsOnDemand } from '../../utils/hadithDb';
import { SanadMustalahEnginePanel } from '../SanadMustalahEnginePanel';
import {
  TurathContinuousBookReader,
  type TurathReaderBookMeta,
  type TurathReaderPageSection,
  type TurathReaderTocItem,
} from '../turath/TurathContinuousBookReader';

export interface KitabHadisTurathReaderProps {
  kitab: Kitab;
  hadiths: Hadith[];
  rijalMap: Record<string, Rijal>;
  isLoading?: boolean;
  loadError?: string | null;
  onRetryLoad?: () => void;
  onBackToShelf: () => void;
  onOpenRijal: (rijalId: string) => void;
  onOpenPinpoint?: (target: PinpointTarget) => void;
  onOpenSanadTree: (hadithId: string) => void;
  onFilterGradeInSearch?: (gradeKey: HadithGradeKey) => void;
}

interface NormalizedKitabHadisPayload {
  bookMeta: TurathReaderBookMeta;
  pages: TurathReaderPageSection[];
  tocItems: TurathReaderTocItem[];
  hadithBySectionId: Record<string, Hadith>;
  initialTranslations: Record<string, KitabHadisTranslationStateItem>;
}

const SHAMELA_ID_BY_KITAB: Record<string, number> = {
  bukhari: 1681,
  'sahih-bukhari': 1681,
  muslim: 1727,
  'sahih-muslim': 1727,
  'abu-daud': 1726,
  'sunan-abu-daud': 1726,
  tirmidzi: 1435,
  'jami-tirmidzi': 1435,
  nasai: 1711,
  'sunan-nasai': 1711,
  'ibnu-majah': 1198,
  'sunan-ibnu-majah': 1198,
  malik: 1699,
  'muwatta-malik': 1699,
  ahmad: 25794,
  'musnad-ahmad': 25794,
  darimi: 21751,
  'sunan-darimi': 21751,
  'ibnu-khuzaimah': 848,
  'sahih-ibnu-khuzaimah': 848,
  'ibnu-hibban': 1700,
  'sahih-ibnu-hibban': 1700,
  'al-hakim': 2266,
  'mustadrak-hakim': 2266,
  daraquthni: 8545,
  'sunan-daraquthni': 8545,
  baihaqi: 7861,
  'sunan-kubra-baihaqi': 7861,
  'ibnu-abi-syaibah': 9944,
  'musannaf-ibnu-abi-syaibah': 9944,
  syafii: 22668,
  'musannaf-abdur-razzaq': 13174,
  thabrani: 1733,
  'mujam-kabir-thabrani': 1733,
  zaid: 12319,
  'musnad-bazzar': 12312,
  'al-shamail-al-muhammadiyyah': 23647,
  'arbain-nawawi': 12836,
  'al-arbain-an-nawawiyyah': 12836,
  'adab-mufrad': 12991,
  'al-adab-al-mufrad': 12991,
};

function buildKitabHadisReaderMeta(kitab: Kitab): TurathReaderBookMeta {
  const shamelaId = SHAMELA_ID_BY_KITAB[kitab.id] || 0;
  return {
    id: kitab.id,
    nama_arab: kitab.namaArab,
    nama_melayu: kitab.nama,
    pengarang: kitab.imam,
    tahun_wafat: kitab.tahunWafat,
    kategori: kitab.kategoriKitab,
    sumber_json: `/data/hadith/${kitab.id}.json`,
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

function normalizeKitabHadisPayload(
  kitab: Kitab,
  hadiths: Hadith[]
): NormalizedKitabHadisPayload {
  const bookMeta = buildKitabHadisReaderMeta(kitab);
  const pages: TurathReaderPageSection[] = [];
  const hadithBySectionId: Record<string, Hadith> = {};
  const initialTranslations: Record<string, KitabHadisTranslationStateItem> = {};
  const usedPageNumbersByJilid: Record<number, Set<number>> = {};

  const tocItems: TurathReaderTocItem[] = [];
  const seenChapters = new Set<string>();

  hadiths.forEach((h, idx) => {
    const jilid =
      typeof h.jilid === 'number' && h.jilid > 0
        ? h.jilid
        : Math.max(1, Math.ceil((idx + 1) / 200));
    if (!usedPageNumbersByJilid[jilid]) {
      usedPageNumbersByJilid[jilid] = new Set<number>();
    }
    const rawNum =
      typeof h.mukaSurat === 'number' && h.mukaSurat > 0
        ? h.mukaSurat
        : Number(String(h.noHadith || '').replace(/\D+/g, ''));
    let mukaSurat = rawNum > 0 ? rawNum : idx + 1;
    while (usedPageNumbersByJilid[jilid].has(mukaSurat)) {
      mukaSurat += 1;
    }
    usedPageNumbersByJilid[jilid].add(mukaSurat);

    const sectionId = `${kitab.id}-sec-${h.id || idx + 1}`;
    const chapterTitle = (h.bab || kitab.namaArab).trim();

    const arabicParts = [
      h.sanadArab ? `السَّنَدُ: ${h.sanadArab.trim()}` : '',
      h.matanArab ? `الْمَتْنُ: ${h.matanArab.trim()}` : '',
    ].filter(Boolean);

    const footnoteParts = [
      `Darjat: ${h.status}${h.ulasanDarjat ? ` — ${h.ulasanDarjat}` : ''}`,
      h.faedah ? `Faedah & Syarah: ${h.faedah}` : '',
    ].filter(Boolean);

    const malayParts = [
      h.sanadTerjemahan ? `Terjemahan Sanad: ${h.sanadTerjemahan.trim()}` : '',
      h.terjemahan ? `Terjemahan Matan: “${h.terjemahan.trim()}”` : '',
    ].filter(Boolean);
    const bundledMalay = malayParts.join('\n\n');

    const page: TurathReaderPageSection = {
      id: sectionId,
      jilid,
      muka_surat: mukaSurat,
      bab_id: `${kitab.id}-bab-${idx + 1}`,
      tajuk: chapterTitle,
      tajuk_melayu: h.topik ? `${chapterTitle} (${h.topik})` : chapterTitle,
      teks_arab: arabicParts.join('\n\n'),
      terjemahan_melayu: bundledMalay || undefined,
      nota_kaki: footnoteParts.join('\n'),
      sumber_halaman: bookMeta.pautan_sumber.turath,
    };

    pages.push(page);
    hadithBySectionId[sectionId] = h;

    if (!seenChapters.has(chapterTitle)) {
      seenChapters.add(chapterTitle);
      tocItems.push({
        id: `${kitab.id}-toc-${tocItems.length + 1}`,
        tajuk: chapterTitle,
        tajuk_melayu: h.topik || undefined,
        level: 1,
        jilid,
        muka_surat: mukaSurat,
        section_id: sectionId,
      });
    }

    if (bundledMalay) {
      const cacheKey = buildKitabHadisTranslationCacheKey(kitab.id, jilid, mukaSurat);
      if (!initialTranslations[cacheKey]) {
        initialTranslations[cacheKey] = {
          cacheKey,
          bookId: kitab.id,
          jilid,
          muka_surat: mukaSurat,
          tajuk_arab: chapterTitle,
          tajuk_melayu: h.topik ? `${chapterTitle} (${h.topik})` : chapterTitle,
          terjemahan_melayu: bundledMalay,
          nota_kaki_melayu: footnoteParts.join('\n'),
          kaedah: 'Terjemahan Kitab (BM)',
          updatedAt: 0,
          status_sumber: 'cache',
        };
      }
    }
  });

  return {
    bookMeta,
    pages,
    tocItems,
    hadithBySectionId,
    initialTranslations,
  };
}

export const KitabHadisTurathReader: React.FC<KitabHadisTurathReaderProps> = ({
  kitab,
  hadiths,
  rijalMap,
  isLoading: externalIsLoading = false,
  loadError: externalLoadError = null,
  onRetryLoad,
  onBackToShelf,
  onOpenRijal,
  onOpenPinpoint,
  onOpenSanadTree,
  onFilterGradeInSearch,
}) => {
  const [onDemandHadiths, setOnDemandHadiths] = useState<Hadith[] | null>(null);
  const [internalLoading, setInternalLoading] = useState(false);
  const [internalError, setInternalError] = useState<string | null>(null);

  const translatedHadithCount = useMemo(
    () => hadiths.filter((h) => Boolean(h.terjemahan && h.terjemahan.trim().length > 0)).length,
    [hadiths]
  );

  const loadFullBookIfNeeded = useCallback(async () => {
    const hasHealthyTranslations =
      hadiths.length >= 50 && translatedHadithCount >= Math.min(20, Math.floor(hadiths.length * 0.25));
    if (hasHealthyTranslations) {
      setOnDemandHadiths(null);
      setInternalLoading(false);
      setInternalError(null);
      return;
    }
    setInternalLoading(true);
    setInternalError(null);
    try {
      const fullList = await loadKitabHadithsOnDemand(kitab.id);
      const freshTranslatedCount = fullList.filter(
        (h) => Boolean(h.terjemahan && h.terjemahan.trim().length > 0)
      ).length;
      if (fullList.length > hadiths.length || freshTranslatedCount > translatedHadithCount) {
        setOnDemandHadiths(fullList);
      } else {
        setOnDemandHadiths(null);
      }
    } catch (err) {
      setInternalError(
        err instanceof Error ? err.message : 'Gagal memuatkan fail penuh kitab hadis.'
      );
    } finally {
      setInternalLoading(false);
    }
  }, [kitab.id, hadiths.length, translatedHadithCount]);

  useEffect(() => {
    void loadFullBookIfNeeded();
  }, [loadFullBookIfNeeded]);

  const effectiveHadiths = useMemo(() => {
    if (!onDemandHadiths || onDemandHadiths.length === 0) return hadiths;
    const onDemandTranslated = onDemandHadiths.filter(
      (h) => Boolean(h.terjemahan && h.terjemahan.trim().length > 0)
    ).length;
    if (onDemandHadiths.length > hadiths.length || onDemandTranslated > translatedHadithCount) {
      return onDemandHadiths;
    }
    return hadiths;
  }, [onDemandHadiths, hadiths, translatedHadithCount]);

  // Pop-out modal states for the 2 requested buttons:
  // 1. "Bedah Sanad & Mustolah"
  // 2. "Pinpoint Sanad (Klik nama perawi untuk Panel Pantas Jarh wa Ta’dil & Rijal · Auto-Sync Modul Perawi)"
  const [activeBedahSanadPopup, setActiveBedahSanadPopup] = useState<{
    page: TurathReaderPageSection;
    hadith: Hadith;
  } | null>(null);

  const [activePinpointSanadPopup, setActivePinpointSanadPopup] = useState<{
    page: TurathReaderPageSection;
    hadith: Hadith;
    selectedNarratorId?: string;
  } | null>(null);

  // Close pop-out modals on Escape key
  useEffect(() => {
    if (!activeBedahSanadPopup && !activePinpointSanadPopup) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveBedahSanadPopup(null);
        setActivePinpointSanadPopup(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeBedahSanadPopup, activePinpointSanadPopup]);

  const normalizedPayload = useMemo(
    () => normalizeKitabHadisPayload(kitab, effectiveHadiths),
    [kitab, effectiveHadiths]
  );

  const [translationsByKey, setTranslationsByKey] = useState<
    Record<string, KitabHadisTranslationStateItem>
  >({});
  const [translatingKeys, setTranslatingKeys] = useState<Record<string, boolean>>({});
  const [translationErrors, setTranslationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    setActiveBedahSanadPopup(null);
    setActivePinpointSanadPopup(null);

    void (async () => {
      const cached = await getAllCachedKitabHadisTranslationsForBook(kitab.id);
      if (cancelled) return;
      const bundledList = Object.values(normalizedPayload.initialTranslations);
      if (bundledList.length > 0) {
        void syncBundledKitabHadisTranslationsToDb(
          bundledList,
          new Set(Object.keys(cached))
        );
      }
      setTranslationsByKey({
        ...normalizedPayload.initialTranslations,
        ...cached,
      });
    })();

    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ moduleId?: string; bookId?: string }>).detail;
      if (detail?.moduleId && detail.moduleId !== 'kitab') return;
      if (detail?.bookId && detail.bookId !== kitab.id) return;
      void getAllCachedKitabHadisTranslationsForBook(kitab.id).then((cached) => {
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
  }, [kitab.id, normalizedPayload.initialTranslations]);

  const handleTranslatePage = useCallback(
    async (page: TurathReaderPageSection, forceRefresh = false) => {
      const cacheKey = buildKitabHadisTranslationCacheKey(
        kitab.id,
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
        const item = await translateKitabHadisPageWithMustakim({
          bookId: kitab.id,
          bookTitleMs: kitab.nama,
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
    [kitab.id, kitab.nama]
  );

  const handleRijalPinpoint = useCallback(
    (rawRijalId: string, fromHadithId: string) => {
      const rijalId = resolveCanonicalRijalId(rawRijalId);
      if (onOpenPinpoint) {
        onOpenPinpoint({ type: 'rijal', rijalId, fromHadithId });
      } else {
        onOpenRijal(rijalId);
      }
    },
    [onOpenPinpoint, onOpenRijal]
  );

  return (
    <>
      <TurathContinuousBookReader
        backButtonLabel="Rak 21 Kitab Hadis"
        onBackToShelf={onBackToShelf}
        bookMeta={normalizedPayload.bookMeta}
        pages={normalizedPayload.pages}
        tocItems={normalizedPayload.tocItems}
        isLoading={externalIsLoading || internalLoading}
        loadError={externalLoadError || internalError}
        onRetryLoad={() => {
          if (onRetryLoad) onRetryLoad();
          void loadFullBookIfNeeded();
        }}
        buildCacheKey={buildKitabHadisTranslationCacheKey}
        translationsByKey={translationsByKey}
        translatingKeys={translatingKeys}
        translationErrors={translationErrors}
        onTranslatePage={handleTranslatePage}
        renderPageFooterAction={(page) => {
          const hadith = normalizedPayload.hadithBySectionId[page.id];
          if (!hadith) return null;
          return (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveBedahSanadPopup({ page, hadith })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#A5D3B8] bg-[#EEF7F2] px-3.5 py-2 text-sm font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
              >
                <Scale className="h-3.5 w-3.5 text-[#4E8F6C] shrink-0" />
                <span>Bedah Sanad &amp; Mustolah</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setActivePinpointSanadPopup({
                    page,
                    hadith,
                    selectedNarratorId:
                      hadith.sanadChain[0]?.rijalId ||
                      hadith.sanadChain[0]?.nama ||
                      hadith.perawiUtamaId,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] px-3.5 py-2 text-sm font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1] text-left"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#4E8F6C] shrink-0" />
                <span>
                  Pinpoint Sanad (Klik nama perawi untuk Panel Pantas Jarh wa Ta’dil &amp; Rijal · Auto-Sync Modul Perawi)
                </span>
              </button>
            </div>
          );
        }}
      />

      {/* =====================================================================
          POP-OUT MODAL 1: "Bedah Sanad & Mustolah" with ❌ Close Button
         ===================================================================== */}
      {activeBedahSanadPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183627]/55 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setActiveBedahSanadPopup(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Bedah Sanad dan Mustolah"
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#F7FBF8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with ❌ button */}
            <div className="flex items-center justify-between gap-3 border-b border-[#CFE4D8] bg-[#EEF7F2] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#285940]">
                  Bedah Sanad &amp; Mustolah (Enjin Sanad, Rijal &amp; 7 Dimensi)
                </p>
                <h3 className="truncate text-[15px] sm:text-[15px] font-bold text-[#183627]">
                  {kitab.nama} · Hadis No. {activeBedahSanadPopup.hadith.noHadith} (
                  {activeBedahSanadPopup.page.jilid} / {activeBedahSanadPopup.page.muka_surat})
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveBedahSanadPopup(null)}
                aria-label="Tutup pop-out Bedah Sanad & Mustolah"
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
                contextLabel="Bedah Sanad & Mustolah (Enjin Sanad, Rijal & 7 Dimensi)"
                hadithId={activeBedahSanadPopup.hadith.id}
                sanadArab={activeBedahSanadPopup.hadith.sanadArab}
                sanadMelayu={activeBedahSanadPopup.hadith.sanadTerjemahan}
                sanadChain={activeBedahSanadPopup.hadith.sanadChain}
                matanArab={activeBedahSanadPopup.hadith.matanArab}
                matanMelayu={activeBedahSanadPopup.hadith.terjemahan}
                syarahText={activeBedahSanadPopup.hadith.faedah}
                statusHint={activeBedahSanadPopup.hadith.status}
                narrationCount={activeBedahSanadPopup.hadith.narrationCount ?? 2}
                onOpenPerawi={(rId) => {
                  setActiveBedahSanadPopup(null);
                  handleRijalPinpoint(rId, activeBedahSanadPopup.hadith.id);
                }}
                onOpenDarjat={(gk) => {
                  setActiveBedahSanadPopup(null);
                  if (onOpenPinpoint) {
                    onOpenPinpoint({
                      type: 'grade',
                      gradeKey: gk,
                      fromHadithId: activeBedahSanadPopup.hadith.id,
                    });
                  } else {
                    onFilterGradeInSearch?.(gk);
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          POP-OUT MODAL 2: "Pinpoint Sanad (Klik nama perawi untuk Panel Pantas Jarh wa Ta’dil & Rijal · Auto-Sync Modul Perawi)" with ❌ Close Button
         ===================================================================== */}
      {activePinpointSanadPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183627]/55 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setActivePinpointSanadPopup(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Pinpoint Sanad dan Jarh wa Ta'dil"
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#F7FBF8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with ❌ button */}
            <div className="flex items-center justify-between gap-3 border-b border-[#CFE4D8] bg-[#EEF7F2] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#285940]">
                  Pinpoint Sanad (Klik nama perawi untuk Panel Pantas Jarh wa Ta’dil &amp; Rijal · Auto-Sync Modul Perawi)
                </p>
                <h3 className="truncate text-[15px] sm:text-[15px] font-bold text-[#183627]">
                  {kitab.nama} · Hadis No. {activePinpointSanadPopup.hadith.noHadith} (
                  {activePinpointSanadPopup.page.jilid} / {activePinpointSanadPopup.page.muka_surat})
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePinpointSanadPopup(null)}
                aria-label="Tutup pop-out Pinpoint Sanad"
                title="Tutup pop-out"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#CFE4D8] bg-white text-sm font-bold text-[#183627] transition-colors hover:bg-[#FDECEC] hover:border-red-300"
              >
                <span aria-hidden="true">❌</span>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* Arabic & Malay Sanad Text */}
              <div className="rounded-xl border border-[#D8EDE1] bg-white p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#285940]">
                    السَّنَدُ الْعَرَبِيُّ وَالتَّرْجَمَةُ (Lafaz Rantaian Sanad):
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const hId = activePinpointSanadPopup.hadith.id;
                      setActivePinpointSanadPopup(null);
                      onOpenSanadTree(hId);
                    }}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#285940] hover:underline"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>Lihat Pohon Sanad Lengkap</span>
                  </button>
                </div>
                <p
                  className="font-arabic text-right text-lg leading-[2.1] text-[#183627]"
                  dir="rtl"
                >
                  {activePinpointSanadPopup.hadith.sanadArab}
                </p>
                {activePinpointSanadPopup.hadith.sanadTerjemahan && (
                  <p className="text-sm leading-relaxed text-[#355A47] border-t border-[#E2F1E8] pt-2">
                    {activePinpointSanadPopup.hadith.sanadTerjemahan}
                  </p>
                )}
              </div>

              {/* Interactive Narrator Chain Cards */}
              <div className="rounded-xl border border-[#CFE4D8] bg-[#EEF7F2]/70 p-4 space-y-3">
                <p className="text-sm font-bold text-[#183627]">
                  Rantaian Perawi Sanad (Klik mana-mana nama perawi untuk membuka Panel Pantas Jarh wa Ta’dil &amp; Rijal):
                </p>

                <div className="flex flex-wrap items-center gap-2 text-sm">
                  {activePinpointSanadPopup.hadith.sanadChain.map((node, index) => {
                    const resolvedId = resolveCanonicalRijalId(node.rijalId ?? node.nama);
                    const arabFallback = buildArabicRijalFallback(resolvedId);
                    const isSelected =
                      resolveCanonicalRijalId(
                        activePinpointSanadPopup.selectedNarratorId || ''
                      ) === resolvedId;

                    return (
                      <div
                        key={`${activePinpointSanadPopup.hadith.id}-node-${index}`}
                        className="flex items-center gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActivePinpointSanadPopup((prev) =>
                              prev ? { ...prev, selectedNarratorId: resolvedId } : null
                            );
                            if (onOpenPinpoint) {
                              onOpenPinpoint({
                                type: 'rijal',
                                rijalId: resolvedId,
                                fromHadithId: activePinpointSanadPopup.hadith.id,
                              });
                            }
                          }}
                          title={`${arabFallback.namaArab} — ${arabFallback.jarhWaTadilArab}`}
                          className={`group flex flex-col items-start rounded-xl border px-3 py-2 text-left transition-colors ${
                            isSelected
                              ? 'border-[#285940] bg-[#D8EDE1] shadow-xs'
                              : 'border-dashed border-[#68A684] bg-white hover:border-solid hover:border-[#4E8F6C] hover:bg-[#E7F4EC]'
                          }`}
                        >
                          <span className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
                            <span>{node.nama}</span>
                            <span className="font-arabic text-base font-bold text-[#2F684B]">
                              ({arabFallback.namaArab.split(' ').slice(0, 3).join(' ')})
                            </span>
                          </span>
                          <span
                            className="font-arabic text-[13px] leading-tight text-[#285940] mt-0.5"
                            dir="rtl"
                          >
                            {arabFallback.jarhWaTadilArab.split('،')[0]} ·{' '}
                            {arabFallback.tabaqahArab.split('—')[0]}
                          </span>
                        </button>
                        {index < activePinpointSanadPopup.hadith.sanadChain.length - 1 && (
                          <span aria-hidden="true" className="text-[#4E8F6C] font-bold">
                            →
                          </span>
                        )}
                      </div>
                    );
                  })}
                  <span aria-hidden="true" className="text-[#4E8F6C] font-bold">
                    →
                  </span>
                  <span className="rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-sm font-bold text-[#183627]">
                    Rasulullah ﷺ (النَّبِيُّ ﷺ)
                  </span>
                </div>
              </div>

              {/* Inline Jarh wa Ta'dil & Rijal Inspector for Selected Narrator */}
              {(() => {
                const activeNarratorRaw =
                  activePinpointSanadPopup.selectedNarratorId ||
                  activePinpointSanadPopup.hadith.sanadChain[0]?.rijalId ||
                  activePinpointSanadPopup.hadith.sanadChain[0]?.nama ||
                  activePinpointSanadPopup.hadith.perawiUtamaId;
                const resolvedId = resolveCanonicalRijalId(activeNarratorRaw);
                const arabFallback = buildArabicRijalFallback(resolvedId);
                const rijalRecord = rijalMap[resolvedId];

                return (
                  <div className="rounded-xl border border-[#B8DEC8] bg-white p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-2.5">
                      <div>
                        <p className="text-[13px] font-bold text-[#4E8F6C]">
                          Panel Pantas Jarh wa Ta’dil &amp; Rijal (Auto-Sync Modul Perawi)
                        </p>
                        <h4 className="text-[15px] font-bold text-[#183627]">
                          {rijalRecord?.nama || resolvedId}
                        </h4>
                      </div>
                      <p className="font-arabic text-lg font-bold text-[#285940]" dir="rtl">
                        {rijalRecord?.namaArab || arabFallback.namaArab}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-3">
                        <span className="block text-[13px] font-bold text-[#285940]">
                          Kedudukan Jarh wa Ta’dil:
                        </span>
                        <p
                          className="font-arabic text-base font-bold text-[#183627] mt-1 text-right"
                          dir="rtl"
                        >
                          {arabFallback.jarhWaTadilArab}
                        </p>
                        {rijalRecord?.jarhWaTadil && (
                          <p className="mt-1 text-sm font-semibold text-[#244B37]">
                            Status: {rijalRecord.jarhWaTadil}
                          </p>
                        )}
                      </div>

                      <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-3">
                        <span className="block text-[13px] font-bold text-[#285940]">
                          Tabaqah &amp; Tahun Wafat:
                        </span>
                        <p
                          className="font-arabic text-base font-bold text-[#183627] mt-1 text-right"
                          dir="rtl"
                        >
                          {arabFallback.tabaqahArab}
                        </p>
                        {rijalRecord && (
                          <p className="mt-1 text-sm text-[#244B37]">
                            {rijalRecord.tabaqah} · {rijalRecord.tahunWafat}
                          </p>
                        )}
                      </div>
                    </div>

                    {rijalRecord?.biografiRingkas && (
                      <p className="text-sm leading-relaxed text-[#355A47]">
                        {rijalRecord.biografiRingkas}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActivePinpointSanadPopup(null);
                          onOpenRijal(resolvedId);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#285940] px-3.5 py-2 text-sm font-bold text-white transition-colors hover:bg-[#183627]"
                      >
                        <UserRound className="h-3.5 w-3.5" />
                        <span>Buka Profil Penuh di Modul Perawi</span>
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default KitabHadisTurathReader;
