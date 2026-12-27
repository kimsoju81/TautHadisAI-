import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  BookOpenText,
  BookText,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Crosshair,
  Languages,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import type {
  MatanPinpointToken,
  PinpointTarget,
  StructuredModuleHadith,
} from '../types/hadith';
import {
  getGradeBadgeMeta,
  type HadithGradeKey,
} from '../data/hadithGradingRefData';
import { SanadMustalahEnginePanel } from './SanadMustalahEnginePanel';

interface ModuleHadithCardProps {
  data: StructuredModuleHadith;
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
  onOpenSirah?: (bookId?: string) => void;
}

type DetailTab = 'matanSuperiority' | 'protokol' | 'afdaliyyah' | 'crossRefs';

export function ModuleHadithCard({
  data,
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
  onOpenSirah,
}: ModuleHadithCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>('matanSuperiority');

  const primaryMeta = getGradeBadgeMeta(data.grade);

  const handleOpenGrade = (gradeLabel: StructuredModuleHadith['grade']) => {
    const meta = getGradeBadgeMeta(gradeLabel);
    if (onOpenPinpoint) {
      onOpenPinpoint({
        type: 'grade',
        gradeKey: meta.mustalahKey ?? meta.gradeKey,
        mustalahKey: meta.mustalahKey,
        fromHadithId: data.linked18ImamHadithId,
      });
    } else if (onOpenDarjat) {
      onOpenDarjat(meta.gradeKey);
    }
  };

  const handleOpenMatanToken = (token: MatanPinpointToken) => {
    if (onOpenPinpoint) {
      onOpenPinpoint({
        type: 'matan',
        hadithId: data.linked18ImamHadithId ?? 'bukhari-1',
        token,
      });
    } else if (token.mazhabIds[0] && onOpenMazhab) {
      onOpenMazhab(token.mazhabIds[0]);
    }
  };

  return (
    <div className="mt-2.5 space-y-2 rounded-xl border border-[#C6E4D2] bg-[#FAFDFB] p-3 text-[13px]">
      {/* Row 1: Structured ID, Book Number, Hadith No, Grade & Narration Count */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[#E2F1E8] pb-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="rounded-md bg-[#183627] px-1.5 py-0.5 text-xs font-bold text-white tabular-nums"
            title={`ID: ${data.id} · Book ID: ${data.bookId}`}
          >
            #{data.bookNumber}
          </span>
          <span className="font-bold text-[#183627]">{data.hadithNo}</span>
          <span className="text-[#8CC3A4]">·</span>
          <span className="font-semibold text-[#315D47] tabular-nums">
            {data.narrationCount} Jalur
          </span>
          <span className="text-[#8CC3A4]">·</span>

          {/* Primary Grade Badge */}
          <button
            type="button"
            onClick={() => handleOpenGrade(data.grade)}
            title={`Klik untuk huraian Mustalah: ${primaryMeta.label} (${primaryMeta.namaArab})`}
            className={`rounded-md border px-2 py-0.5 text-xs font-bold transition-colors ${primaryMeta.badgeClasses}`}
          >
            {data.grade}
          </button>

          {/* Secondary Mustalah Grades */}
          {data.secondaryGrades.map((sg) => {
            const sgMeta = getGradeBadgeMeta(sg);
            return (
              <button
                key={sg}
                type="button"
                onClick={() => handleOpenGrade(sg)}
                title={`Istilah Mustalah: ${sgMeta.label} (${sgMeta.namaArab})`}
                className={`rounded-md border px-1.5 py-0.5 text-xs font-semibold transition-colors ${sgMeta.badgeClasses}`}
              >
                {sg}
              </button>
            );
          })}
        </div>

        {/* 18 Imam Cross-Check Status */}
        {data.isCrossLinkedTo18Imam && data.linked18ImamKitabId && data.linked18ImamHadithId ? (
          <button
            type="button"
            onClick={() =>
              onJumpToHadith
                ? onJumpToHadith(data.linked18ImamKitabId!, data.linked18ImamHadithId!)
                : onOpenKitab?.(data.linked18ImamKitabId!)
            }
            className="inline-flex items-center gap-1 rounded-md border border-[#7DB596] bg-[#E2F3EA] px-2 py-0.5 text-xs font-bold text-[#14472C] hover:bg-[#D2EBDD]"
          >
            <CheckCircle2 className="h-3 w-3 text-[#4E8F6C]" />
            Semak Silang Kitab Hadis (#{data.bookNumber})
            <ArrowUpRight className="h-3 w-3" />
          </button>
        ) : (
          <span
            className="inline-flex items-center gap-1 rounded-md border border-[#E7DEC7] bg-[#FFF8E7] px-2 py-0.5 text-xs font-bold text-[#6F5B2D]"
            title="Semak silang mendapati riwayat ini tiada secara verbatim dalam 21 Kitab Hadis; darjat Mustalah telah diberikan secara khusus."
          >
            <ShieldCheck className="h-3 w-3 text-[#8F7640]" />
            Darjat Khusus (Tiada Dalam 21 Kitab)
          </span>
        )}
      </div>

      {/* Row 2: Pinpoint Sanad Tokens (Rijal Al-Hadith) & Pinpoint Matan Tokens */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#315D47]">
          <UserRound className="h-3 w-3 text-[#4E8F6C]" />
          Sanad:
        </span>
        {data.sanadTokens.map((node) => (
          <button
            key={`${data.id}-sanad-${node.rijalId}`}
            type="button"
            onClick={() => onOpenPerawi?.(node.rijalId)}
            title={`Pinpoint Rijal Al-Hadith: ${node.nama} (${node.namaArab})`}
            className="rounded-md border border-dashed border-[#68A684] bg-[#EEF7F2] px-1.5 py-0.5 text-xs font-semibold text-[#183627] transition-colors hover:border-solid hover:bg-[#D8EDE1]"
          >
            {node.nama}
          </button>
        ))}

        {data.matanTokens.length > 0 && (
          <>
            <span className="text-[#8CC3A4]">|</span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#315D47]">
              <Crosshair className="h-3 w-3 text-[#4E8F6C]" />
              Matan:
            </span>
            {data.matanTokens.map((tok) => (
              <button
                key={tok.id}
                type="button"
                onClick={() => handleOpenMatanToken(tok)}
                className="rounded-md border border-dashed border-[#4E8F6C] bg-white px-1.5 py-0.5 text-xs font-semibold text-[#246644] transition-colors hover:border-solid hover:bg-[#EEF7F2]"
              >
                {tok.phrase}
              </button>
            ))}
          </>
        )}
      </div>

      {/* Row 3: Inline Summary of matanSuperiority + Toggle Button for Full 4-Tab Analysis */}
      <div
        className={`rounded-lg border px-2.5 py-2 ${
          data.isMatanCritical
            ? 'border-[#E6C5BF] bg-[#FEF4F3] text-[#6B2419]'
            : 'border-[#D8EDE1] bg-[#F4FAF7] text-[#244B37]'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-1.5">
            {data.isMatanCritical ? (
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9B352A]" />
            ) : (
              <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4E8F6C]" />
            )}
            <p className="line-clamp-2 text-[13px] leading-relaxed">
              {data.matanSuperiority}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2 py-1 text-xs font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
          >
            <span>{expanded ? 'Tutup' : 'Bedah Hadis'}</span>
            {expanded ? (
              <ChevronUp className="h-3 w-3 text-[#4E8F6C]" />
            ) : (
              <ChevronDown className="h-3 w-3 text-[#4E8F6C]" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable 4-Tab Deep Analysis Drawer */}
      {expanded && (
        <div className="space-y-3 rounded-xl border border-[#B8DEC8] bg-white p-3">
          {/* Sub-Tab Selector */}
          <div className="flex flex-wrap gap-1 rounded-lg border border-[#D8EDE1] bg-[#EEF7F2] p-1">
            {(
              [
                {
                  id: 'matanSuperiority',
                  label: data.isMatanCritical ? 'Kritikan Matan' : 'Keunggulan Matan',
                  icon: Award,
                },
                { id: 'protokol', label: 'Protokol BM (3 Langkah)', icon: Languages },
                { id: 'afdaliyyah', label: 'Fiqh Al-Afdaliyyah', icon: Sparkles },
                { id: 'crossRefs', label: '8 Pautan Silang', icon: Compass },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isAct = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-bold transition-colors ${
                    isAct
                      ? 'bg-[#4E8F6C] text-white'
                      : 'text-[#244B37] hover:bg-[#D8EDE1]'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB A: matanSuperiority */}
          {activeTab === 'matanSuperiority' && (
            <div className="space-y-2 text-[13px] text-[#244B37]">
              <p className="font-bold text-[#183627]">
                {data.isMatanCritical
                  ? 'Analisis Kritikan & Kelemahan Lafaz/Matan Berbanding Riwayat Sahih:'
                  : 'Analisis Keunggulan & Kejelasan Lafaz/Matan Berbanding Riwayat Lain:'}
              </p>
              <p className="leading-relaxed">{data.matanSuperiority}</p>
              {data.matanGuilty && (
                <div
                  className={`rounded-lg border p-2 leading-relaxed ${
                    data.isMatanCritical
                      ? 'border-[#E6C5BF] bg-[#FEF4F3] text-[#6B2419]'
                      : 'border-[#D8EDE1] bg-[#EEF7F2] text-[#244B37]'
                  }`}
                >
                  <strong>Semakan Kecacatan (matanGuilty):</strong> {data.matanGuilty}
                </div>
              )}
              <div className="flex flex-wrap gap-2 rounded-lg border border-[#E2F1E8] bg-[#F4FAF7] p-2 text-xs">
                <span>
                  <strong>ID Rekod:</strong> {data.id}
                </span>
                <span>·</span>
                <span>
                  <strong>Kod Kitab:</strong> {data.bookId} (#{data.bookNumber})
                </span>
                <span>·</span>
                <span>
                  <strong>Bab:</strong> {data.chapterTitle}
                </span>
              </div>
            </div>
          )}

          {/* TAB B: 3-Step Malay Translation Protocol */}
          {activeTab === 'protokol' && (
            <div className="space-y-2 text-[13px]">
              <p className="font-bold text-[#183627]">
                Protokol Terjemahan Bahasa Melayu (3 Peringkat Verifikasi):
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                  <p className="font-bold text-[#183627]">1. Matan Hadis Selari</p>
                  <p className="mt-0.5 leading-relaxed text-[#355A47]">
                    {data.translationProtocol.step1ParallelMatan}
                  </p>
                </div>
                <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                  <p className="font-bold text-[#183627]">2. Logik Konteks</p>
                  <p className="mt-0.5 leading-relaxed text-[#355A47]">
                    {data.translationProtocol.step2LogicalContext}
                  </p>
                </div>
                <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                  <p className="font-bold text-[#183627]">3. Fatwa BM &amp; Kitab Jawi Pondok</p>
                  <p className="mt-0.5 leading-relaxed text-[#355A47]">
                    {data.translationProtocol.step3FatwaAndJawiPondok}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB C: Fiqh Al-Afdaliyyah */}
          {activeTab === 'afdaliyyah' && (
            <div className="space-y-2 text-[13px]">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <p className="font-bold text-[#183627]">{data.afdaliyyah.title}</p>
                <span className="rounded bg-[#FFF8E7] px-1.5 py-0.5 text-xs font-bold text-[#6F5B2D]">
                  Kaedah: {data.afdaliyyah.principle}
                </span>
              </div>
              <p className="leading-relaxed text-[#355A47]">{data.afdaliyyah.explanation}</p>
              <div className="overflow-x-auto rounded-lg border border-[#D8EDE1]">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="border-b border-[#D8EDE1] bg-[#EEF7F2] text-[#183627]">
                      <th className="px-2 py-1.5 font-bold">Amalan Afdal (A)</th>
                      <th className="px-2 py-1.5 font-bold">Perbandingan (B)</th>
                      <th className="px-2 py-1.5 font-bold">Hujah Ulama &amp; Rumusan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2F1E8]">
                    {data.afdaliyyah.comparison.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-2 py-1.5 font-semibold text-[#1E4B35]">{row.actA}</td>
                        <td className="px-2 py-1.5 text-[#4B6B5A]">{row.actB}</td>
                        <td className="px-2 py-1.5 text-[#183627]">{row.verdict}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="rounded-lg border border-[#E7DEC7] bg-[#FFF8E7]/75 p-2 text-[#463D28]">
                <strong>Hujah Mazhab: </strong>
                {data.afdaliyyah.mazhabSummary}
              </p>
            </div>
          )}

          {/* TAB D: Complete 8-Module Cross-References */}
          {activeTab === 'crossRefs' && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-[12.5px]">
              {/* 1. Rijal */}
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <p className="mb-1 flex items-center gap-1 font-bold text-[#183627]">
                  <UserRound className="h-3 w-3 text-[#4E8F6C]" />
                  1. Rijal Al-Hadith
                </p>
                <div className="flex flex-wrap gap-1">
                  {data.crossRefs.rijal.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onOpenPerawi?.(r.id)}
                      className="rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 font-semibold text-[#246644] hover:bg-[#D8EDE1]"
                    >
                      {r.label} ↗
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Al-Quran 30 Juzuk */}
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <p className="mb-1 flex items-center gap-1 font-bold text-[#183627]">
                  <BookOpenText className="h-3 w-3 text-[#4E8F6C]" />
                  2. Al-Quran 30 Juzuk
                </p>
                <div className="flex flex-wrap gap-1">
                  {data.crossRefs.quran.map((q) => (
                    <button
                      key={q.label}
                      type="button"
                      onClick={() => onOpenQuranRef?.(q.surahNum, q.ayahNum)}
                      className="rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 font-semibold text-[#246644] hover:bg-[#D8EDE1]"
                    >
                      {q.label} ↗
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Asbab al-Nuzul */}
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <p className="mb-1 flex items-center gap-1 font-bold text-[#183627]">
                  <BookText className="h-3 w-3 text-[#4E8F6C]" />
                  3. Asbab al-Nuzul
                </p>
                <div className="flex flex-wrap gap-1">
                  {data.crossRefs.asbab.map((a) => (
                    <button
                      key={a.kitabId}
                      type="button"
                      onClick={() => onOpenAsbab?.(a.kitabId)}
                      className="rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 font-semibold text-[#246644] hover:bg-[#D8EDE1]"
                    >
                      {a.label} ↗
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Tauhid */}
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <p className="mb-1 flex items-center gap-1 font-bold text-[#183627]">
                  <Compass className="h-3 w-3 text-[#4E8F6C]" />
                  4. Tauhid &amp; Akidah
                </p>
                <div className="flex flex-wrap gap-1">
                  {data.crossRefs.tauhid.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onOpenTauhid?.()}
                      className="rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 font-semibold text-[#246644] hover:bg-[#D8EDE1]"
                    >
                      {t.label} ↗
                    </button>
                  ))}
                </div>
              </div>

              {/* 5. Fiqah Mazhab */}
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <p className="mb-1 flex items-center gap-1 font-bold text-[#183627]">
                  <Scale className="h-3 w-3 text-[#4E8F6C]" />
                  5. Fiqah Mazhab
                </p>
                <div className="flex flex-wrap gap-1">
                  {data.crossRefs.mazhab.map((mz) => (
                    <button
                      key={mz.id}
                      type="button"
                      onClick={() => onOpenMazhab?.(mz.id)}
                      className="rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 font-semibold text-[#246644] hover:bg-[#D8EDE1]"
                    >
                      {mz.label} ↗
                    </button>
                  ))}
                </div>
              </div>

              {/* 6. Rujukan Bahasa Arab–Melayu/Indonesia/Fatani & Kamus Arab */}
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <div className="mb-1 flex items-center justify-between">
                  <p className="flex items-center gap-1 font-bold text-[#183627]">
                    <Languages className="h-3 w-3 text-[#4E8F6C]" />
                    6. Bahasa Arab–Melayu/Indo/Fatani &amp; Kamus
                  </p>
                  {onOpenBahasa && (
                    <button
                      type="button"
                      onClick={onOpenBahasa}
                      className="font-bold text-[#246644] hover:underline"
                    >
                      Buka ↗
                    </button>
                  )}
                </div>
                <p className="text-[#355A47]">{data.crossRefs.bahasa.nusantaraNote}</p>
                <p className="mt-0.5 text-xs font-semibold text-[#4E8F6C]">
                  {data.crossRefs.bahasa.kamusArab}
                </p>
              </div>

              {/* 7. Kitab Mustalah */}
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <p className="mb-1 flex items-center gap-1 font-bold text-[#183627]">
                  <BookOpen className="h-3 w-3 text-[#4E8F6C]" />
                  7. Kitab Mustalah
                </p>
                <div className="flex flex-wrap gap-1">
                  {data.crossRefs.mustalah.map((ms) => (
                    <button
                      key={ms.label}
                      type="button"
                      onClick={() => handleOpenGrade(data.grade)}
                      className="rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 font-semibold text-[#246644] hover:bg-[#D8EDE1]"
                    >
                      {ms.label} · {ms.kitab} ↗
                    </button>
                  ))}
                </div>
              </div>

              {/* 8. Kitab Hadis (21 Kitab) */}
              {data.crossRefs.kitabHadis && data.crossRefs.kitabHadis.length > 0 && (
                <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                  <p className="mb-1 flex items-center gap-1 font-bold text-[#183627]">
                    <BookOpen className="h-3 w-3 text-[#4E8F6C]" />
                    8. Modul Kitab Hadis (21 Kitab)
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {data.crossRefs.kitabHadis.map((kh) => (
                      <button
                        key={kh.id}
                        type="button"
                        onClick={() => onOpenKitab?.(kh.id)}
                        className="rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 font-semibold text-[#246644] hover:bg-[#D8EDE1]"
                      >
                        {kh.label} ↗
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 10. Tafsir Al-Quran & Hadis Daif / Palsu */}
              {((data.crossRefs.tafsir && data.crossRefs.tafsir.length > 0) ||
                (data.crossRefs.hadisDaif && data.crossRefs.hadisDaif.length > 0)) && (
                <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                  <p className="mb-1 flex items-center gap-1 font-bold text-[#183627]">
                    <BookOpenText className="h-3 w-3 text-[#4E8F6C]" />
                    10. Tafsir Al-Quran &amp; Saringan Hadis Daif/Palsu
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {data.crossRefs.tafsir?.map((tf) => (
                      <button
                        key={tf.id}
                        type="button"
                        onClick={() => onOpenTafsir?.(tf.id)}
                        className="rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 font-semibold text-[#246644] hover:bg-[#D8EDE1]"
                      >
                        {tf.label} ↗
                      </button>
                    ))}
                    {data.crossRefs.hadisDaif?.map((hd) => (
                      <button
                        key={hd.id}
                        type="button"
                        onClick={() => onOpenHadisDaif?.(hd.id)}
                        className="rounded border border-[#E7DEC7] bg-[#FFF8E7] px-1.5 py-0.5 font-semibold text-[#6F5B2D] hover:bg-[#F7EBCB]"
                      >
                        {hd.label} ↗
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 11. 7 Kitab Sirah Nabawiyyah */}
              {data.crossRefs.sirah && data.crossRefs.sirah.length > 0 && (
                <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                  <p className="mb-1 flex items-center gap-1 font-bold text-[#183627]">
                    <BookText className="h-3 w-3 text-[#4E8F6C]" />
                    11. 7 Kitab Sirah Nabawiyyah &amp; Maghazi
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {data.crossRefs.sirah.map((sr) => (
                      <button
                        key={sr.id}
                        type="button"
                        onClick={() => onOpenSirah?.(sr.id)}
                        className="rounded border border-[#B8DEC8] bg-white px-1.5 py-0.5 font-semibold text-[#246644] hover:bg-[#D8EDE1]"
                      >
                        {sr.label} ↗
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Algorithmic Sanad, Identity Disambiguation & 7-Dimension Mustalah Engine */}
      <SanadMustalahEnginePanel
        mode="compact"
        contextLabel="Enjin Sanad & 7 Dimensi"
        hadithId={data.id}
        sanadChain={data.sanadTokens}
        matanArab={data.arabicMatan}
        matanMelayu={data.malayMatan}
        syarahText={data.matanSuperiority}
        statusHint={data.grade}
        narrationCount={data.narrationCount}
        onOpenPerawi={onOpenPerawi}
        onOpenDarjat={onOpenDarjat}
      />
    </div>
  );
}
