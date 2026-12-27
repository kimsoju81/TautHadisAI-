import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Layers, Sparkles } from 'lucide-react';
import {
  type HadithGradeKey,
  type MustalahReferenceBook,
} from '../data/hadithGradingRefData';
import { MUSTALAH_EXTRA_ARABIC_FASALS } from '../data/turathArabicTextsData';
import { buildStructuredMustalahChapterHadith } from '../data/moduleHadithEnricher';
import { DAIF_MAUDU_CORPUS_META } from '../data/daifMauduCorpusLoader';
import { MUSTALAH_CORPUS_META } from '../data/mustalahCorpusLoader';
import type { Hadith, Kitab, PinpointTarget } from '../types/hadith';
import { InteractiveCrossLinkBar } from './InteractiveCrossLinkText';
import { DaifCorpusReader } from './DaifCorpusReader';
import { MustalahBookCorpusReader } from './MustalahBookCorpusReader';
import { ModuleHadithCard } from './ModuleHadithCard';
import type { ReferenceBookCardItem } from './ReferenceBookCard3D';

export const MUSTALAH_BOOK_SANAD_NARRATORS: Record<
  string,
  { id: string; label: string; labelArab: string }[]
> = {
  'marifah-ulum-al-hadith-al-hakim': [
    { id: 'imam-hakim', label: 'Imam Al-Hakim al-Naisaburi', labelArab: 'الحاكم النيسابوري' },
    { id: 'al-zuhri', label: 'Ibn Syihab al-Zuhri', labelArab: 'ابن شهاب الزهري' },
    { id: 'imam-bukhari', label: 'Imam Al-Bukhari', labelArab: 'الإمام البخاري' },
  ],
  'muqaddimah-ibn-al-salah': [
    { id: 'al-nawawi', label: 'Imam Al-Nawawi', labelArab: 'الإمام النووي' },
    { id: 'imam-muslim', label: 'Imam Muslim', labelArab: 'الإمام مسلم' },
    { id: 'imam-tirmidzi', label: 'Imam At-Tirmidzi', labelArab: 'الإمام الترمذي' },
  ],
  'nukhbah-al-fikar-ibn-hajar': [
    { id: 'ibn-hajar', label: "Al-Hafiz Ibn Hajar al-'Asqalani", labelArab: 'الحافظ ابن حجر' },
    { id: 'imam-bukhari', label: 'Imam Al-Bukhari', labelArab: 'الإمام البخاري' },
    { id: 'imam-syafii', label: "Imam Asy-Syafi'i", labelArab: 'الإمام الشافعي' },
  ],
  'tadrib-al-rawi-al-suyuti': [
    { id: 'al-suyuti', label: 'Imam Jalal al-Din al-Suyuti', labelArab: 'الإمام السيوطي' },
    { id: 'al-nawawi', label: 'Imam Al-Nawawi', labelArab: 'الإمام النووي' },
    { id: 'ibn-hajar', label: 'Al-Hafiz Ibn Hajar', labelArab: 'الحافظ ابن حجر' },
  ],
  'al-baith-al-hathith-ahmad-syakir': [
    { id: 'imam-ahmad', label: 'Imam Ahmad bin Hanbal', labelArab: 'الإمام أحمد بن حنبل' },
    { id: 'ibn-abbas', label: 'Ibnu Abbas r.a.', labelArab: 'عبد الله بن عباس' },
  ],
  'al-mauduat-ibn-al-jawzi': [
    { id: 'imam-daraquthni', label: 'Imam Ad-Daraquthni', labelArab: 'الإمام الدارقطني' },
    { id: 'imam-ibnu-hibban', label: 'Imam Ibnu Hibban', labelArab: 'الإمام ابن حبان' },
  ],
  'al-laali-al-masnuah-al-suyuti': [
    { id: 'al-suyuti', label: 'Imam Jalal al-Din al-Suyuti', labelArab: 'الإمام السيوطي' },
    { id: 'imam-baihaqi', label: 'Imam Al-Baihaqi', labelArab: 'الإمام البيهقي' },
  ],
  'al-manar-al-munif-ibn-qayyim': [
    { id: 'imam-ahmad', label: 'Imam Ahmad bin Hanbal', labelArab: 'الإمام أحمد بن حنبل' },
    { id: 'imam-bukhari', label: 'Imam Al-Bukhari', labelArab: 'الإمام البخاري' },
  ],
  'silsilah-al-daifah-al-albani': [
    { id: 'abu-hurairah', label: 'Abu Hurairah r.a.', labelArab: 'أبو هريرة' },
    { id: 'imam-abu-daud', label: 'Imam Abu Daud', labelArab: 'الإمام أبو داود' },
  ],
  'al-fawaid-al-majmuah-al-syawkani': [
    { id: 'ibn-hajar', label: 'Al-Hafiz Ibn Hajar', labelArab: 'الحافظ ابن حجر' },
    { id: 'imam-zaid', label: 'Imam Zaid bin Ali', labelArab: 'الإمام زيد بن علي' },
  ],
  'talkhis-al-habir-ibn-hajar': [
    { id: 'ibn-hajar', label: "Al-Hafiz Ibn Hajar al-'Asqalani", labelArab: 'الحافظ ابن حجر' },
    { id: 'imam-syafii', label: "Imam Asy-Syafi'i", labelArab: 'الإمام الشافعي' },
    { id: 'imam-baihaqi', label: 'Imam Al-Baihaqi', labelArab: 'الإمام البيهقي' },
  ],
  'nasb-al-rayah-al-zaylai': [
    { id: 'ibn-masud', label: "'Abdullah bin Mas'ud r.a.", labelArab: 'عبد الله بن مسعود' },
    { id: 'imam-ibnu-abi-syaibah', label: 'Imam Ibnu Abi Syaibah', labelArab: 'ابن أبي شيبة' },
    { id: 'imam-abu-hanifah', label: 'Imam Abu Hanifah', labelArab: 'الإمام أبو حنيفة' },
  ],
  'majma-al-zawaid-al-haythami': [
    { id: 'imam-ahmad', label: 'Imam Ahmad bin Hanbal', labelArab: 'الإمام أحمد' },
    { id: 'imam-thabrani', label: 'Imam At-Thabrani', labelArab: 'الإمام الطبراني' },
    { id: 'ibn-lahiah', label: "Ibn Lahi'ah", labelArab: 'ابن لهيعة' },
  ],
  'al-targhib-wa-al-tarhib-al-mundhiri': [
    { id: 'abu-hurairah', label: 'Abu Hurairah r.a.', labelArab: 'أبو هريرة' },
    { id: 'anas-bin-malik', label: 'Anas bin Malik r.a.', labelArab: 'أنس بن مالك' },
    { id: 'umar-bin-al-khattab', label: "'Umar bin al-Khattab r.a.", labelArab: 'عمر بن الخطاب' },
  ],
};

export function toMustalahCardItems(books: MustalahReferenceBook[]): ReferenceBookCardItem[] {
  return books.map((b) => {
    const daifMeta = DAIF_MAUDU_CORPUS_META[b.id];
    const mustalahMeta = MUSTALAH_CORPUS_META[b.id];
    return {
      id: b.id,
      urutan: b.urutan,
      title: b.judul.split('—')[0].trim(),
      titleArab: b.judulArab,
      subtitle: `${b.pengarang} (${b.tahunWafat})`,
      metaText: daifMeta
        ? `${daifMeta.totalCount.toLocaleString('ms-MY')} hadis · Saringan Da’if/Maudu’`
        : mustalahMeta
          ? `${mustalahMeta.totalCount.toLocaleString('ms-MY')} poin · Nota & Indeks`
          : `${b.senaraiBab.length} bab · Matan Arab`,
      themeIndex: b.urutan - 1,
    };
  });
}

interface MustalahBookDetailCardProps {
  book: MustalahReferenceBook;
  searchQuery: string;
  selectedBookId: string;
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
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
  onOpenTafsir?: (bookId?: string) => void;
  onOpenHadisDaif?: (bookId?: string) => void;
}

export function MustalahBookDetailCard({
  book,
  searchQuery,
  selectedBookId,
  hadithList,
  kitabMap,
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
  onOpenHadisDaif,
}: MustalahBookDetailCardProps) {
  const [showAllChapters, setShowAllChapters] = useState(false);
  const q = searchQuery.trim().toLowerCase();
  const extraArabicFasals = MUSTALAH_EXTRA_ARABIC_FASALS[book.id] ?? [];

  const narratorIds = useMemo(
    () => (MUSTALAH_BOOK_SANAD_NARRATORS[book.id] ?? []).map((n) => n.id),
    [book.id]
  );

  const filteredChapters = useMemo(() => {
    if (!q) return book.senaraiBab;
    return book.senaraiBab.filter(
      (bab) =>
        bab.tajukBab.toLowerCase().includes(q) ||
        bab.tajukArab.includes(q) ||
        bab.petikanArab.includes(q) ||
        bab.terjemahanPetikan.toLowerCase().includes(q) ||
        bab.huraianBab.toLowerCase().includes(q) ||
        bab.kaedahPenilaian.toLowerCase().includes(q) ||
        bab.contohDarjatAtauHukum.toLowerCase().includes(q) ||
        book.judul.toLowerCase().includes(q) ||
        book.pengarang.toLowerCase().includes(q) ||
        book.anggaranJilidAtauBab.toLowerCase().includes(q) ||
        book.fokusRingkas.toLowerCase().includes(q) ||
        book.metodologiKitab.toLowerCase().includes(q)
    );
  }, [book, q]);

  const isAllChaptersExpanded =
    showAllChapters || selectedBookId === book.id || Boolean(q);

  const visibleChapters = useMemo(
    () => (isAllChaptersExpanded ? filteredChapters : filteredChapters.slice(0, 2)),
    [filteredChapters, isAllChaptersExpanded]
  );

  const structuredChapterMap = useMemo(() => {
    const map = new Map<number, ReturnType<typeof buildStructuredMustalahChapterHadith>>();
    for (const bab of visibleChapters) {
      map.set(
        bab.noBab,
        buildStructuredMustalahChapterHadith(book, bab, narratorIds, hadithList, kitabMap)
      );
    }
    return map;
  }, [book, visibleChapters, narratorIds, hadithList, kitabMap]);

  if (q && filteredChapters.length === 0) {
    return null;
  }

  return (
    <article
      key={book.id}
      className="overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] shadow-[0_8px_24px_-16px_rgba(36,75,55,0.22)]"
    >
      {/* Book Header */}
      <div className="border-b border-[#D8EDE1] bg-[#EEF7F2] px-5 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#4E8F6C] px-2.5 py-0.5 text-[13px] font-bold text-white">
                Kitab #{book.urutan} · {book.groupLabel}
              </span>
              <span className="rounded-md border border-[#B8DEC8] bg-white px-2.5 py-0.5 text-[13px] font-semibold text-[#246644]">
                {book.anggaranJilidAtauBab}
              </span>
              <span className="rounded-md border border-[#E7DEC7] bg-[#FFF8E7] px-2.5 py-0.5 text-[13px] font-semibold text-[#6F5B2D]">
                {book.senaraiBab.length} Bab &amp; Matan Arab Lengkap
              </span>
            </div>
            <h4 className="text-lg font-bold text-[#183627]">{book.judul}</h4>
            <p className="text-sm font-semibold text-[#315D47]">
              Pengarang: <span className="text-[#183627]">{book.pengarang}</span> ({book.tahunWafat})
            </p>
          </div>
          <p className="font-arabic text-xl font-bold text-[#2F684B]" dir="rtl">
            {book.judulArab}
          </p>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#244B37]">{book.fokusRingkas}</p>

        <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          <div className="rounded-xl border border-[#D8EDE1] bg-white/90 p-3">
            <p className="text-[13px] font-bold text-[#183627]">Metodologi &amp; Susunan Kitab</p>
            <p className="mt-1 text-sm leading-relaxed text-[#355A47]">{book.metodologiKitab}</p>
          </div>
          <div className="rounded-xl border border-[#D8EDE1] bg-white/90 p-3">
            <p className="text-[13px] font-bold text-[#183627]">Kedudukan Ilmiah Dalam Pengajian Hadis</p>
            <p className="mt-1 text-sm leading-relaxed text-[#355A47]">{book.kedudukanIlmiah}</p>
          </div>
        </div>

        {/* Primary Original Arabic Turath Text Block for Cross-Referencing */}
        {extraArabicFasals.length > 0 && (
          <div className="mt-3 space-y-2.5 rounded-xl border border-[#B8DEC8] bg-white p-3.5">
            <p className="text-sm font-bold text-[#183627]">
              النَّصُّ الْعَرَبِيُّ الأَصْلِيُّ الْكَامِلُ لِلْكِتَابِ (Teks Asal Bahasa Arab Rujukan Silang):
            </p>
            {extraArabicFasals.map((fasal) => (
              <div
                key={`${book.id}-turath-${fasal.noFasal}`}
                className="space-y-2 rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] pb-1.5">
                  <span className="text-[13px] font-bold text-[#315D47]">
                    {fasal.subTajukRingkas}
                  </span>
                  <span className="font-arabic text-base font-bold text-[#2F684B]" dir="rtl">
                    {fasal.tajukArab}
                  </span>
                </div>
                <p
                  className="font-arabic text-right text-base leading-[2.15] font-bold text-[#143022]"
                  dir="rtl"
                >
                  {fasal.matanArabPenuh}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#527462]">
                  <span className="font-arabic font-semibold text-[#2F684B]" dir="rtl">
                    المصدر: {fasal.rujukanJilidHalaman}
                  </span>
                  <span className="font-arabic" dir="rtl">
                    الكلمات المفتاحية: {fasal.kataKunciSilang.join(' · ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pinpoint Sanad & Rujukan Silang Interaktif */}
        <div className="mt-3">
          <InteractiveCrossLinkBar
            texts={[
              book.judul,
              book.judulArab,
              book.pengarang,
              book.fokusRingkas,
            ]}
            extraPerawiChips={MUSTALAH_BOOK_SANAD_NARRATORS[book.id] ?? []}
            title="Pinpoint Sanad & Rijal (Klik nama perawi untuk Panel Pantas Jarh wa Ta’dil & Modul Perawi):"
            onOpenPerawi={onOpenPerawi}
            onOpenKitab={onOpenKitabHadith}
            onOpenQuranRef={onOpenQuranRef}
            onOpenDarjat={onFilterGradeInSearch}
            onOpenTauhid={onOpenTauhid}
            onOpenMazhab={onOpenMazhab}
          />
        </div>
      </div>

      {/* Full Authentic Shamela Corpus Reader for Mustalah & Takhrij Books */}
      {(book.group === 'mustalah-al-hadith' || book.group === 'kitab-takhrij-penilaian') && (
        <MustalahBookCorpusReader
          book={book}
          narratorIds={narratorIds}
          hadithList={hadithList}
          kitabMap={kitabMap}
          defaultExpanded={selectedBookId === book.id}
          onOpenPerawi={onOpenPerawi}
          onOpenPinpoint={onOpenPinpoint}
          onJumpToHadith={onJumpToHadith}
          onOpenKitab={onOpenKitabHadith}
          onOpenQuranRef={onOpenQuranRef}
          onOpenAsbab={onOpenAsbab}
          onOpenTauhid={() => onOpenTauhid?.()}
          onOpenMazhab={onOpenMazhab}
          onOpenDarjat={onFilterGradeInSearch}
          onOpenBahasa={onOpenBahasa}
          onOpenTafsir={onOpenTafsir}
          onOpenHadisDaif={onOpenHadisDaif}
        />
      )}

      {/* Full Authentic Shamela Corpus Reader for the 5 Hadis Da'if & Maudu' Books (12,521 Hadiths) */}
      {book.group === 'hadis-daif-maudu' && (
        <DaifCorpusReader
          book={book}
          narratorIds={narratorIds}
          hadithList={hadithList}
          kitabMap={kitabMap}
          defaultExpanded={selectedBookId === book.id}
          onOpenPerawi={onOpenPerawi}
          onOpenPinpoint={onOpenPinpoint}
          onJumpToHadith={onJumpToHadith}
          onOpenKitab={onOpenKitabHadith}
          onOpenQuranRef={onOpenQuranRef}
          onOpenAsbab={onOpenAsbab}
          onOpenTauhid={() => onOpenTauhid?.()}
          onOpenMazhab={onOpenMazhab}
          onOpenDarjat={onFilterGradeInSearch}
          onOpenBahasa={onOpenBahasa}
          onOpenTafsir={onOpenTafsir}
          onOpenHadisDaif={onOpenHadisDaif}
        />
      )}

      {/* Chapters Grid */}
      <div className="p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h5 className="flex items-center gap-1.5 text-[15px] font-bold text-[#183627]">
            <Layers className="h-4 w-4 text-[#4E8F6C]" />
            Senarai Bab, Matan Bahasa Arab &amp; Penilaian Darjat ({filteredChapters.length} Bab)
          </h5>
          {filteredChapters.length > 2 && selectedBookId !== book.id && !q && (
            <button
              type="button"
              onClick={() => setShowAllChapters((v) => !v)}
              className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1 text-[13px] font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
            >
              <span>
                {showAllChapters
                  ? 'Ringkaskan Paparan (2 Bab Utama)'
                  : `Papar Semua ${filteredChapters.length} Bab Kitab Ini`}
              </span>
              {showAllChapters ? (
                <ChevronUp className="h-3.5 w-3.5 text-[#4E8F6C]" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-[#4E8F6C]" />
              )}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {visibleChapters.map((bab) => {
            const structuredData = structuredChapterMap.get(bab.noBab);
            return (
              <div
                key={`${book.id}-bab-${bab.noBab}`}
                className="flex flex-col justify-between rounded-xl border border-[#D8EDE1] bg-[#F4FAF7]/85 p-4 transition-colors hover:border-[#B8DEC8]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2 border-b border-[#E2F1E8] pb-2">
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#4E8F6C] text-sm font-bold text-white tabular-nums">
                        {bab.noBab}
                      </span>
                      <div>
                        <p className="font-arabic text-base font-bold text-[#183627]" dir="rtl">
                          {bab.tajukArab}
                        </p>
                        <h6 className="mt-0.5 text-sm font-semibold text-[#2F684B]">
                          {bab.tajukBab}
                        </h6>
                      </div>
                    </div>
                  </div>

                  {/* Arabic Excerpt First */}
                  <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
                    <p
                      className="font-arabic text-right text-base leading-loose font-bold text-[#183627]"
                      dir="rtl"
                    >
                      {bab.petikanArab}
                    </p>
                    <p className="mt-1.5 border-t border-[#E2F1E8] pt-1.5 text-sm italic leading-relaxed text-[#355A47]">
                      “{bab.terjemahanPetikan}”
                    </p>
                  </div>

                  {/* Explanation */}
                  <p className="text-sm leading-relaxed text-[#244B37]">{bab.huraianBab}</p>
                </div>

                {/* Principle & Ruling Footer */}
                <div className="mt-3 space-y-2 border-t border-[#E2F1E8] pt-2.5">
                  <div className="flex items-start gap-1.5 rounded-lg bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] text-[#183627]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4E8F6C]" />
                    <span>
                      <strong>Kaedah Penilaian:</strong> {bab.kaedahPenilaian}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#E7DEC7] bg-[#FFF8E7] px-2.5 py-1 text-[13px] font-semibold text-[#5A4820]">
                    <span className="flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-[#8F7640]" />
                      Rumusan Darjat / Hukum:
                    </span>
                    <span className="font-bold text-[#183627]">{bab.contohDarjatAtauHukum}</span>
                  </div>
                </div>

                {/* Full Structured Hadith Card */}
                {structuredData && (
                  <ModuleHadithCard
                    data={structuredData}
                    onOpenPerawi={onOpenPerawi}
                    onOpenPinpoint={onOpenPinpoint}
                    onJumpToHadith={onJumpToHadith}
                    onOpenKitab={onOpenKitabHadith}
                    onOpenQuranRef={onOpenQuranRef}
                    onOpenAsbab={onOpenAsbab}
                    onOpenTauhid={() => onOpenTauhid?.()}
                    onOpenMazhab={onOpenMazhab}
                    onOpenDarjat={onFilterGradeInSearch}
                    onOpenBahasa={onOpenBahasa}
                    onOpenTafsir={onOpenTafsir}
                    onOpenHadisDaif={onOpenHadisDaif}
                  />
                )}
              </div>
            );
          })}
        </div>

        {filteredChapters.length > 2 && !isAllChaptersExpanded && (
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllChapters(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#4E8F6C] bg-[#EEF7F2] px-4 py-2 text-sm font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
            >
              <span>
                Buka Lagi {filteredChapters.length - 2} Bab Dalam {book.judulRingkas}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#4E8F6C]" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
