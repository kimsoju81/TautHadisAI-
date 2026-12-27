import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  BookText,
  CheckCircle2,
  Languages,
  Scale,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import type { Hadith, Kitab, PinpointTarget, Rijal } from '../types/hadith';
import type { AsbabKitab } from '../data/asbabNuzulData';
import type { MazhabItem } from '../data/fiqahMazhabData';
import { getHadithIntelligence } from '../data/hadithIntelligence';
import {
  getLanguageReferenceForToken,
  getPerawiSpellingInfo,
} from '../data/languageReferenceData';
import {
  GRADE_ORDER,
  hadithGradingRefData,
  getMustalahTerm,
  MUSTALAH_TERMS_CATALOG,
  type HadithGradeKey,
} from '../data/hadithGradingRefData';
import {
  getMalayTranslationAudit,
  malayTranslationProtocol,
} from '../data/hadithData';
import {
  buildArabicRijalFallback,
  resolveCanonicalRijalId,
} from '../utils/reactiveCrossLinkEngine';

interface PinpointPanelProps {
  target: PinpointTarget | null;
  onClose: () => void;
  rijalMap: Record<string, Rijal>;
  kitabMap: Record<string, Kitab>;
  hadithList: Hadith[];
  asbabList: AsbabKitab[];
  mazhabList: MazhabItem[];
  onOpenFullRijal: (rijalId: string) => void;
  onJumpToHadith: (kitabId: string, hadithId: string) => void;
  onOpenAsbab: (kitabId?: string) => void;
  onOpenMazhab: (mazhabId?: string) => void;
}

export function PinpointPanel({
  target,
  onClose,
  rijalMap,
  kitabMap,
  hadithList,
  asbabList,
  mazhabList,
  onOpenFullRijal,
  onJumpToHadith,
  onOpenAsbab,
  onOpenMazhab,
}: PinpointPanelProps) {
  const [selectedGrade, setSelectedGrade] = useState<HadithGradeKey>('Sahih');
  const [activeMustalahKey, setActiveMustalahKey] = useState<string | null>(null);

  useEffect(() => {
    if (target?.type === 'grade') {
      const targetKey = target.mustalahKey || target.gradeKey;
      const found = getMustalahTerm(targetKey);
      if (found) {
        setActiveMustalahKey(found.key);
      } else {
        setActiveMustalahKey(null);
      }
      if (['Maqbul', 'Sahih', 'Hasan', 'Daif', 'Maudu'].includes(target.gradeKey)) {
        setSelectedGrade(target.gradeKey as HadithGradeKey);
      }
    }
  }, [target]);

  const activeMustalahTerm = activeMustalahKey ? getMustalahTerm(activeMustalahKey) : null;

  if (!target) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#183627]/30 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Panel Pinpoint Rujukan Silang"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[#B8DEC8] bg-[#FAFDFB] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D8EDE1] bg-[#EEF7F2] px-5 py-4">
          <div>
            <p className="text-[13px] font-semibold text-[#4E8F6C]">
              {target.type === 'rijal'
                ? 'Pinpoint Sanad · Profil Pantas Perawi & Jarh wa Ta’dil'
                : target.type === 'grade'
                ? activeMustalahTerm
                  ? `Istilah Mustalah al-Hadith · ${activeMustalahTerm.kategoriLabel}`
                  : 'Rujukan Darjat Hadis & Kitab Mustalah'
                : 'Pinpoint Matan · Rujukan Silang Pantas'}
            </p>
            <h3 className="text-base font-bold text-[#183627]">
              {target.type === 'rijal'
                ? rijalMap[resolveCanonicalRijalId(target.rijalId)]?.nama ??
                  rijalMap[target.rijalId]?.nama ??
                  buildArabicRijalFallback(target.rijalId).nama
                : target.type === 'grade'
                ? activeMustalahTerm
                  ? `${activeMustalahTerm.fullName} (${activeMustalahTerm.namaArab})`
                  : hadithGradingRefData[selectedGrade]?.label ?? selectedGrade
                : target.token.phrase}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel pinpoint"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] text-[#244B37] hover:bg-[#D8EDE1]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {target.type === 'grade' ? (() => {
            if (activeMustalahTerm) {
              return (
                <div className="space-y-4">
                  {/* Category & Status */}
                  <div className={`space-y-2 rounded-2xl border border-[#D8EDE1] p-4 ${activeMustalahTerm.panelBgClass}`}>
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-[#4E8F6C] px-2 py-0.5 text-xs font-bold text-white">
                        {activeMustalahTerm.kategoriLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveMustalahKey(null)}
                        className="text-[13px] font-semibold text-[#246644] hover:underline"
                      >
                        ← Kembali ke 5 Darjat Induk
                      </button>
                    </div>
                    <p className="text-sm font-bold text-[#183627]">{activeMustalahTerm.acceptanceGroup}</p>
                    <p className="text-sm leading-relaxed text-[#244B37]">{activeMustalahTerm.huraianHadis}</p>
                  </div>

                  {/* Classical Arabic Turath Text */}
                  <div className="space-y-2 rounded-2xl border border-[#B8DEC8] bg-white p-4">
                    <p className="text-[13px] font-bold text-[#183627]">
                      النَّصُّ الْعَرَبِيُّ الأَصْلِيُّ لِلْمُصْطَلَحِ:
                    </p>
                    <p
                      className="font-arabic text-right text-base leading-[2.15] font-bold text-[#143022]"
                      dir="rtl"
                    >
                      {activeMustalahTerm.definisiArab}
                    </p>
                    <p className="border-t border-[#EEF7F2] pt-1.5 text-[13px] font-semibold text-[#4E8F6C]">
                      {activeMustalahTerm.sumberKitabArab}
                    </p>
                  </div>

                  {/* Ruling in Istidlal */}
                  <div className="space-y-1.5 rounded-2xl border border-[#E7DEC7] bg-[#FFF8E7]/80 p-4">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#6F5B2D]">
                      <Scale className="h-4 w-4" />
                      Kedudukan Hukum Dalam Istidlal &amp; Beramal
                    </p>
                    <p className="text-sm leading-relaxed text-[#463D28]">
                      {activeMustalahTerm.hukumIstidlal}
                    </p>
                  </div>

                  {/* Contoh Lafaz Hadis & Terjemahan */}
                  <div className="space-y-2 rounded-2xl border border-[#D8EDE1] bg-[#F4FAF7] p-4">
                    <p className="text-[13px] font-bold text-[#183627]">Contoh Hadis &amp; Teks Arab:</p>
                    <p className="font-arabic text-right text-base leading-loose font-bold text-[#183627]" dir="rtl">
                      {activeMustalahTerm.contohLafazArab}
                    </p>
                    <p className="text-sm italic leading-relaxed text-[#355A47]">
                      {activeMustalahTerm.contohTerjemahan}
                    </p>
                  </div>

                  {/* Reference Books */}
                  <div className="space-y-2 rounded-2xl border border-[#D8EDE1] bg-[#FAFDFB] p-4">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
                      <BookOpen className="h-4 w-4 text-[#4E8F6C]" />
                      Kitab Rujukan Mustalah ({activeMustalahTerm.referenceBooks.length})
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#244B37]">
                      {activeMustalahTerm.referenceBooks.map((b) => (
                        <li key={b} className="rounded-xl border border-[#D8EDE1] bg-white px-3 py-1.5 font-medium">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            }

            const info = hadithGradingRefData[selectedGrade];
            return (
              <>
                {/* 5-Grade Switcher */}
                <div className="flex flex-wrap gap-1.5">
                  {GRADE_ORDER.map((gk) => {
                    const item = hadithGradingRefData[gk];
                    const active = selectedGrade === gk;
                    return (
                      <button
                        key={gk}
                        type="button"
                        onClick={() => setSelectedGrade(gk)}
                        className={`rounded-lg border px-2.5 py-1 text-sm font-bold transition-colors ${
                          active
                            ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white'
                            : item.badgeClasses
                        }`}
                      >
                        {item.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className={`space-y-2 rounded-2xl border border-[#D8EDE1] p-4 ${info.panelBgClass}`}>
                  <p className="text-[13px] font-bold text-[#4E8F6C]">Status Penerimaan Mustalah</p>
                  <p className="text-sm font-bold text-[#183627]">{info.acceptanceGroup}</p>
                  <p className="text-sm leading-relaxed text-[#244B37]">{info.definition}</p>
                </div>

                <div className="space-y-1.5 rounded-2xl border border-[#E7DEC7] bg-[#FFF8E7]/80 p-4">
                  <p className="flex items-center gap-1.5 text-sm font-bold text-[#6F5B2D]">
                    <Scale className="h-4 w-4" />
                    Kedudukan Hukum Dalam Istidlal &amp; Amalan
                  </p>
                  <p className="text-sm leading-relaxed text-[#463D28]">
                    {info.rulingInIstidlal}
                  </p>
                </div>

                {/* 28 Mustalah Terms Quick Grid */}
                <div className="space-y-2 rounded-2xl border border-[#D8EDE1] bg-white p-4">
                  <p className="text-[13px] font-bold text-[#183627]">
                    Jelajah 28 Istilah Mustalah al-Hadith (Klik untuk teks Arab &amp; huraian):
                  </p>
                  <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto">
                    {MUSTALAH_TERMS_CATALOG.map((term) => (
                      <button
                        key={term.key}
                        type="button"
                        onClick={() => setActiveMustalahKey(term.key)}
                        className={`rounded-md border px-2 py-0.5 text-xs font-bold transition-colors ${term.badgeClasses}`}
                      >
                        {term.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 rounded-2xl border border-[#D8EDE1] bg-[#F4FAF7] p-4">
                  <p className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
                    <BookOpen className="h-4 w-4 text-[#4E8F6C]" />
                    Senarai Kitab Rujukan Utama ({info.referenceBooks.length})
                  </p>
                  <ul className="space-y-2 text-sm text-[#244B37]">
                    {info.referenceBooks.map((book) => (
                      <li
                        key={book}
                        className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] px-3 py-2 font-semibold"
                      >
                        {book}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            );
          })() : target.type === 'rijal' ? (() => {
            const canonicalId = resolveCanonicalRijalId(target.rijalId);
            const rijal = rijalMap[canonicalId] ?? rijalMap[target.rijalId];
            const arabicProfile = buildArabicRijalFallback(canonicalId || target.rijalId, rijal);
            const spellingInfo = rijal ? getPerawiSpellingInfo(rijal) : null;
            const narrated = hadithList.filter(
              (h) =>
                h.perawiUtamaId === canonicalId ||
                h.perawiUtamaId === target.rijalId ||
                h.sanadChain.some(
                  (n) =>
                    n.rijalId === canonicalId ||
                    n.rijalId === target.rijalId ||
                    resolveCanonicalRijalId(n.rijalId ?? n.nama) === canonicalId
                )
            );

            return (
              <>
                {/* 1. Primary Arabic Rijal & Jarh wa Ta'dil Card (Always shown first so cross-referencing works even when BM translation is pending) */}
                <div className="space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#EEF7F2] p-4">
                  <p className="text-[13px] font-bold text-[#246644]">
                    بِطَاقَةُ الرَّاوِي وَالْجَرْحِ وَالتَّعْدِيلِ بِالْعَرَبِيَّةِ (Teks Asal Rijal Bahasa Arab)
                  </p>
                  <p
                    className="font-arabic text-right text-xl leading-loose font-bold text-[#183627]"
                    dir="rtl"
                  >
                    {arabicProfile.namaArab}
                  </p>
                  <p className="font-arabic text-right text-base font-semibold text-[#2F684B]" dir="rtl">
                    {arabicProfile.kunyahArab} · {arabicProfile.wafatArab}
                  </p>
                  <p className="font-arabic text-right text-base text-[#315D47]" dir="rtl">
                    {arabicProfile.tabaqahArab}
                  </p>
                  <div className="mt-2 rounded-xl border border-[#D8EDE1] bg-white p-3">
                    <p
                      className="font-arabic text-right text-base leading-[2.0] font-bold text-[#143022]"
                      dir="rtl"
                    >
                      {arabicProfile.jarhWaTadilArab}
                    </p>
                    <p
                      className="font-arabic mt-1.5 border-t border-[#E2F1E8] pt-1.5 text-right text-base leading-relaxed text-[#355A47]"
                      dir="rtl"
                    >
                      {arabicProfile.اقوال_الأئمة_بالعربية}
                    </p>
                  </div>
                  <p className="font-arabic text-right text-[13px] font-semibold text-[#4E8F6C]" dir="rtl">
                    المصادر الأربعة: {arabicProfile.kitabRijalSumberArab}
                  </p>
                </div>

                {/* 2. Malay Profile or Pending Malay Translation Banner */}
                {rijal ? (
                  <>
                    <div className="rounded-2xl border border-[#E7DEC7] bg-[#FFF8E7]/85 p-4">
                      <p className="flex items-center gap-1.5 text-sm font-bold text-[#6F5B2D]">
                        <ShieldCheck className="h-4 w-4" />
                        Penilaian Jarh wa Ta’dil (Bahasa Melayu)
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#183627]">{rijal.jarhWaTadil}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#463D28]">
                        {rijal.pandanganUlama}
                      </p>
                    </div>

                    {spellingInfo && (
                      <div className="rounded-2xl border border-[#C1DCF0] bg-[#E3F2FD]/45 p-4 text-sm">
                        <p className="flex items-center gap-1.5 font-bold text-[#1E425E]">
                          <Languages className="h-4 w-4" />
                          Ketepatan Ejaan &amp; Padanan Nusantara
                        </p>
                        <p className="mt-1 font-semibold text-[#183627]">{spellingInfo.canonical}</p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#20455E]">
                          {spellingInfo.variantsNote}
                        </p>
                        {spellingInfo.variants.length > 0 && (
                          <p className="mt-1.5 text-[13px] text-[#355A47]">
                            <strong>Variasi ejaan dikenali:</strong> {spellingInfo.variants.join(' · ')}
                          </p>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="rounded-2xl border border-[#E7DEC7] bg-[#FFF8E7]/85 p-4 text-sm text-[#463D28]">
                    <p className="font-bold text-[#6F5B2D]">
                      Nota Terjemahan Bahasa Melayu (Rujukan Silang):
                    </p>
                    <p className="mt-1 leading-relaxed">{arabicProfile.malayStatusNote}</p>
                  </div>
                )}

                {/* Narrated Hadiths across 21 Kitab */}
                <div className="space-y-2.5">
                  <p className="text-sm font-bold text-[#183627]">
                    Hadis Diriwayatkan Merentas 21 Kitab ({narrated.length})
                  </p>
                  <div className="space-y-2">
                    {narrated.map((h) => {
                      const k = kitabMap[h.kitabId];
                      if (!k) return null;
                      return (
                        <button
                          key={h.id}
                          type="button"
                          onClick={() => {
                            onJumpToHadith(k.id, h.id);
                            onClose();
                          }}
                          className="w-full rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-3 text-left transition-colors hover:border-[#4E8F6C] hover:bg-[#EEF7F2]"
                        >
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-bold text-[#183627]">
                              {k.nama} · No. {h.noHadith}
                            </span>
                            <span className="font-semibold text-[#246644]">{h.status}</span>
                          </div>
                          {h.matanArab && (
                            <p className="font-arabic mt-1 line-clamp-2 text-right text-base leading-loose text-[#143022]" dir="rtl">
                              {h.matanArab}
                            </p>
                          )}
                          <p className="mt-1 line-clamp-2 text-[13px] text-[#4B6B5A]">
                            &ldquo;{h.terjemahan}&rdquo;
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onOpenFullRijal(rijal?.id ?? arabicProfile.id);
                    onClose();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4E8F6C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3D7758]"
                >
                  <UserRound className="h-4 w-4" />
                  Buka Direktori 11,040 Perawi &amp; 9 Kitab Induk Rijal &amp; Al-Kuna
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </>
            );
          })() : (() => {
            const hadith = hadithList.find((h) => h.id === target.hadithId);
            if (!hadith) return null;
            const intel = getHadithIntelligence(hadith);
            const langRef = getLanguageReferenceForToken(
              hadith,
              target.token,
              rijalMap[hadith.perawiUtamaId]
            );
            const translationAudit = getMalayTranslationAudit(hadith);

            const relatedHadiths = (hadith.hadisBerkaitanIds ?? [])
              .map((id) => hadithList.find((h) => h.id === id))
              .filter((h): h is Hadith => Boolean(h));

            const linkedAsbabKitab = target.token.asbabKitabId
              ? asbabList.find((a) => a.id === target.token.asbabKitabId)
              : undefined;
            const linkedAsbabEntry =
              linkedAsbabKitab?.entri.find((e) => e.id === target.token.asbabEntryId) ??
              linkedAsbabKitab?.entri[0];

            const linkedMazhabs = target.token.mazhabIds
              .map((id) => mazhabList.find((m) => m.id === id))
              .filter((m): m is MazhabItem => Boolean(m));

            return (
              <>
                {/* Meaning / Legal Context */}
                <div className="rounded-2xl border border-[#D8EDE1] bg-[#F4FAF7] p-4">
                  <p className="text-[13px] font-semibold text-[#4E8F6C]">Huraian Istilah &amp; Hukum</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#183627]">
                    {target.token.note}
                  </p>
                </div>

                {/* 1. Hadis Selari (Syawahid & Mutaba'at) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
                      <BookOpen className="h-4 w-4 text-[#4E8F6C]" />
                      1. Hadis Selari (Syawahid &amp; Mutaba’at)
                    </p>
                    <span className="text-[13px] font-semibold text-[#4E8F6C] tabular-nums">
                      {intel.narrationCount} jalur/kitab
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#4B6B5A]">
                    {intel.narrationSummary}
                  </p>
                  {relatedHadiths.length > 0 && (
                    <div className="space-y-2 pt-1">
                      {relatedHadiths.map((rel) => {
                        const k = kitabMap[rel.kitabId];
                        if (!k) return null;
                        return (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => {
                              onJumpToHadith(k.id, rel.id);
                              onClose();
                            }}
                            className="w-full rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-3 text-left transition-colors hover:border-[#4E8F6C] hover:bg-[#EEF7F2]"
                          >
                            <p className="text-sm font-bold text-[#183627]">
                              {k.nama} · No. {rel.noHadith} ({rel.status})
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-[13px] text-[#4B6B5A]">
                              &ldquo;{rel.terjemahan}&rdquo;
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 2. Asbab al-Nuzul Berkaitan */}
                {linkedAsbabKitab && linkedAsbabEntry && (
                  <div className="space-y-2 rounded-2xl border border-[#D8EDE1] bg-[#FFF8E7]/80 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="flex items-center gap-1.5 text-sm font-bold text-[#6F5B2D]">
                        <BookText className="h-4 w-4" />
                        2. Asbab al-Nuzul Berkaitan
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenAsbab(linkedAsbabKitab.id);
                          onClose();
                        }}
                        className="text-[13px] font-semibold text-[#4E8F6C] hover:underline"
                      >
                        Buka Kitab →
                      </button>
                    </div>
                    <p className="text-sm font-bold text-[#183627]">
                      Surah {linkedAsbabEntry.surah} ({linkedAsbabEntry.noAyat}) · {linkedAsbabKitab.nama}
                    </p>
                    <p className="font-arabic text-right text-base leading-loose text-[#183627]">
                      {linkedAsbabEntry.ayatArab}
                    </p>
                    <p className="text-[13px] leading-relaxed text-[#463D28]">
                      {linkedAsbabEntry.ringkasanAsbab}
                    </p>
                  </div>
                )}

                {/* 3. Pandangan Fiqah Mazhab */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
                      <Scale className="h-4 w-4 text-[#4E8F6C]" />
                      3. Pandangan Fiqah Mazhab ({linkedMazhabs.length})
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenMazhab();
                        onClose();
                      }}
                      className="text-[13px] font-semibold text-[#4E8F6C] hover:underline"
                    >
                      Lihat Semua →
                    </button>
                  </div>
                  <div className="space-y-2">
                    {linkedMazhabs.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          onOpenMazhab(m.id);
                          onClose();
                        }}
                        className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] p-3 text-left transition-colors hover:border-[#4E8F6C] hover:bg-[#D8EDE1]/50"
                      >
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-bold text-[#183627]">{m.nama}</span>
                          <span className="text-[13px] font-medium text-[#4E8F6C]">
                            {m.kategori === 'utama'
                              ? '4 Mazhab Utama'
                              : m.kategori === 'lain'
                              ? 'Mazhab Lain / Zaidiyyah'
                              : 'Mazhab Pupus'}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-[13px] text-[#355A47]">
                          {m.metodologiUsul}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Rujukan Bahasa, Loghat & Kitab Lughah Arab */}
                <div className="space-y-2.5 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 text-sm">
                  <p className="flex items-center gap-1.5 font-bold text-[#183627]">
                    <Languages className="h-4 w-4 text-[#4E8F6C]" />
                    4. Rujukan Bahasa, Loghat &amp; Kitab Arab
                  </p>
                  <div className="space-y-1.5 text-[13px] leading-relaxed text-[#355A47]">
                    <p>
                      <strong className="text-[#183627]">Arab–Melayu:</strong>{' '}
                      {langRef.nusantaraTraditions.arabMelayu}
                    </p>
                    <p>
                      <strong className="text-[#183627]">Arab–Indonesia:</strong>{' '}
                      {langRef.nusantaraTraditions.arabIndonesia}
                    </p>
                    <p>
                      <strong className="text-[#183627]">Arab–Fatani (Jawi):</strong>{' '}
                      {langRef.nusantaraTraditions.arabFatani}
                    </p>
                    <p className="rounded-lg bg-[#FFF8E7] p-2 text-[#463D28]">
                      <strong>Loghat &amp; Balaghah:</strong> {langRef.dialectAndNuanceNote}
                    </p>
                  </div>
                  <div className="space-y-1 pt-1">
                    {langRef.arabicLexiconRefs.slice(0, 3).map((ref) => (
                      <p key={ref.book} className="text-[13px] text-[#244B37]">
                        • <strong>{ref.book}:</strong> {ref.note}
                      </p>
                    ))}
                  </div>
                </div>

                {/* 5. Jejak Ketepatan Terjemahan BM (Protokol 3 Langkah) */}
                <div className="space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#F4FAF7] p-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <p className="flex items-center gap-1.5 font-bold text-[#183627]">
                      <CheckCircle2 className="h-4 w-4 text-[#4E8F6C]" />
                      5. Ketepatan Terjemahan BM
                    </p>
                    <span className="rounded-md border border-[#9BCBB0] bg-[#D8EDE1] px-2 py-0.5 text-xs font-bold text-[#143B27]">
                      {translationAudit.clarityLevel}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-[13px] leading-relaxed text-[#355A47]">
                    <p>
                      <strong className="text-[#183627]">{malayTranslationProtocol.priorityOrder[0]}:</strong>{' '}
                      {translationAudit.step1ParallelMatan}
                    </p>
                    <p>
                      <strong className="text-[#183627]">{malayTranslationProtocol.priorityOrder[1]}:</strong>{' '}
                      {translationAudit.step2LogicalContext}
                    </p>
                    <p>
                      <strong className="text-[#183627]">{malayTranslationProtocol.priorityOrder[2]}:</strong>{' '}
                      {translationAudit.step3FatwaAndJawiPondok}
                    </p>
                  </div>
                </div>

                {/* 7. Ringkasan Fiqh Al-Afdaliyyah */}
                {intel.afdaliyyah.isApplicable && (
                  <div className="space-y-1.5 rounded-2xl border border-[#B8DEC8] bg-[#E3F2FD]/50 p-4">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#1E425E]">
                      <Sparkles className="h-4 w-4" />
                      7. Fiqh Al-Afdaliyyah · {intel.afdaliyyah.principle}
                    </p>
                    <p className="text-sm font-bold text-[#183627]">{intel.afdaliyyah.title}</p>
                    <p className="text-[13px] leading-relaxed text-[#20455E]">
                      {intel.afdaliyyah.explanation}
                    </p>
                  </div>
                )}
              </>
            );
          })()}
        </div>
      </aside>
    </div>
  );
}
