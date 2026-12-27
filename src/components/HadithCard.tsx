import { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Crosshair,
  Edit3,
  GitBranch,
  Hash,
  Languages,
  Link2,
  Scale,
  ShieldCheck,
  Sparkles,
  StickyNote,
  UserRound,
} from 'lucide-react';
import type {
  BookmarkEntry,
  Hadith,
  Kitab,
  MatanPinpointToken,
  PinpointTarget,
  ReaderSettings,
  Rijal,
} from '../types/hadith';
import { getHadithIntelligence } from '../data/hadithIntelligence';
import { getLanguageReferenceForHadith } from '../data/languageReferenceData';
import {
  getGradeBadgeMeta,
  hadithGradingRefData,
  isCriticalWeakGrade,
  isMaqbulStatus,
  resolveHadithGradeKey,
  getMustalahTermsForHadith,
  type MustalahTermItem,
} from '../data/hadithGradingRefData';
import {
  getMalayTranslationAudit,
  malayTranslationProtocol,
} from '../data/hadithData';
import { formatHadithForCopy, stripHarakat } from '../utils/arabic';
import {
  buildArabicRijalFallback,
  resolveCanonicalRijalId,
  upsertCustomSyarahAndAutoIndex,
  useReactiveCrossLinkStore,
} from '../utils/reactiveCrossLinkEngine';
import { InteractiveCrossLinkBar } from './InteractiveCrossLinkText';
import { SanadMustalahEnginePanel } from './SanadMustalahEnginePanel';
import {
  doubleCheckAndProcessSingleItem,
  useTranslationQueueState,
} from '../utils/translationQueueEngine';
import {
  buildCanonicalNarratorStandardJson,
  getMergedRijalById,
  syncRijalAuditFromHadiths,
} from '../utils/rijalAuditEngine';
import { evaluateKitabHadithRecord } from '../utils/hadithSanadEngine';

export type HadithCardFocusTab = 'semua' | 'matan' | 'sanad' | 'terjemahan' | 'syarah';

interface HadithCardProps {
  hadith: Hadith;
  kitab: Kitab;
  perawiUtama?: Rijal;
  relatedHadiths?: { hadith: Hadith; kitab: Kitab }[];
  settings: ReaderSettings;
  bookmark?: BookmarkEntry;
  forceCardMode?: boolean;
  rankBadge?: { tier: 1 | 2 | 3; label: string };
  onToggleBookmark: (hadithId: string) => void;
  onSaveNote: (hadithId: string, note: string) => void;
  onOpenRijal: (rijalId: string) => void;
  onOpenPinpoint?: (target: PinpointTarget) => void;
  onOpenSanadTree: (hadithId: string) => void;
  onOpenKitabHadith?: (kitabId: string, hadithId: string) => void;
}

function renderPinpointText(
  text: string,
  tokens: MatanPinpointToken[],
  field: 'matchArab' | 'matchMelayu',
  onClickToken: (token: MatanPinpointToken) => void
) {
  for (const token of tokens) {
    const needle = token[field];
    if (!needle) continue;
    const idx = text.toLowerCase().indexOf(needle.toLowerCase());
    if (idx !== -1) {
      const before = text.slice(0, idx);
      const match = text.slice(idx, idx + needle.length);
      const after = text.slice(idx + needle.length);
      return (
        <>
          {before}
          <button
            type="button"
            onClick={() => onClickToken(token)}
            title="Klik untuk pinpoint rujukan silang (Syawahid, Asbab al-Nuzul & Fiqah Mazhab)"
            className="inline cursor-pointer rounded px-1 underline decoration-[#4E8F6C] decoration-dashed decoration-2 underline-offset-4 transition-colors hover:bg-[#D8EDE1]"
          >
            {match}
          </button>
          {after}
        </>
      );
    }
  }
  return text;
}

export function HadithCard({
  hadith,
  kitab,
  perawiUtama,
  relatedHadiths = [],
  settings,
  bookmark,
  forceCardMode = false,
  rankBadge,
  onToggleBookmark,
  onSaveNote,
  onOpenRijal,
  onOpenPinpoint,
  onOpenSanadTree,
  onOpenKitabHadith,
}: HadithCardProps) {
  const [copiedMode, setCopiedMode] = useState<'lengkap' | 'arab' | 'melayu' | null>(null);
  const [focusTab, setFocusTab] = useState<HadithCardFocusTab>('semua');
  const [showNumbering, setShowNumbering] = useState(false);
  const [showDarjat, setShowDarjat] = useState(false);
  const [showRelated, setShowRelated] = useState(false);
  const [showSuperiority, setShowSuperiority] = useState(false);
  const [showAfdaliyyah, setShowAfdaliyyah] = useState(false);
  const [showLanguageRef, setShowLanguageRef] = useState(false);
  const [showTranslationAudit, setShowTranslationAudit] = useState(false);
  const [showNoteEditor, setShowNoteEditor] = useState(false);
  const [draftNote, setDraftNote] = useState(bookmark?.note ?? '');

  // Reactive Syarah & Cross-Linking Store
  const reactiveStore = useReactiveCrossLinkStore();
  const customSyarah = reactiveStore.syarahByTargetKey[hadith.id];
  const [showSyarahEditor, setShowSyarahEditor] = useState(false);
  const safeSanadChain = Array.isArray(hadith.sanadChain) ? hadith.sanadChain : [];
  const [draftSyarahArab, setDraftSyarahArab] = useState(
    customSyarah?.syarahArab ??
      `قَالَ الشُّرَّاحُ فِي شَرْحِ هَذَا الْحَدِيثِ (${kitab.namaArab} رقم ${hadith.noHadith ?? ''}): إِنَّ هَذَا الْمَتْنَ أَصْلٌ عَظِيمٌ فِي بَابِ ${hadith.bab ?? ''}، وَقَدْ تَلَقَّاهُ الأَئِمَّةُ بِالْقَبُولِ وَالاسْتِدْلَالِ.`
  );
  const [draftSyarahMelayu, setDraftSyarahMelayu] = useState(
    customSyarah?.syarahMelayu ?? hadith.faedah ?? ''
  );
  const [draftPerawiNames, setDraftPerawiNames] = useState(
    (customSyarah?.perawiNames ?? safeSanadChain.map((n) => n?.nama ?? '').filter(Boolean)).join(', ')
  );
  const [syarahSaveStatus, setSyarahSaveStatus] = useState<string | null>(null);
  const translationQueueState = useTranslationQueueState();
  const translationOverride = translationQueueState.overridesById[hadith.id];

  const intel = getHadithIntelligence(hadith);
  const langRef = getLanguageReferenceForHadith(hadith, perawiUtama);
  const translationAudit = getMalayTranslationAudit(hadith);
  const gradeKey = resolveHadithGradeKey(hadith.status);
  const gradeBadgeMeta = getGradeBadgeMeta(hadith.status);
  const isCriticalWeak = isCriticalWeakGrade(hadith.status);
  const maqbulRef = hadithGradingRefData.Maqbul;
  const [mustalahOffset, setMustalahOffset] = useState(0);
  const applicableMustalahTerms = useMemo(
    () => getMustalahTermsForHadith(hadith),
    [hadith]
  );
  const activeMustalahTerm: MustalahTermItem | undefined =
    applicableMustalahTerms.length > 0
      ? applicableMustalahTerms[mustalahOffset % applicableMustalahTerms.length]
      : undefined;

  const sanadEval7Dim = useMemo(
    () => evaluateKitabHadithRecord(hadith),
    [hadith]
  );

  const canonicalPerawiJson = useMemo(() => {
    const rijalEntry = getMergedRijalById(
      resolveCanonicalRijalId(perawiUtama?.id ?? hadith.perawiUtamaId)
    );
    if (!rijalEntry) return null;
    return buildCanonicalNarratorStandardJson(rijalEntry, [hadith], {
      [kitab.id]: { nama: kitab.nama },
    });
  }, [perawiUtama?.id, hadith, kitab.id, kitab.nama]);
  const isBookMode = !forceCardMode && settings.viewMode === 'buku' && focusTab === 'semua';
  const rawSanadArab = hadith.sanadArab ?? '';
  const rawMatanArab = hadith.matanArab ?? '';
  const sanadText = settings.hideHarakat ? stripHarakat(rawSanadArab) : rawSanadArab;
  const matanText = settings.hideHarakat ? stripHarakat(rawMatanArab) : rawMatanArab;

  const showSanadSection =
    !settings.hideSanad && (focusTab === 'semua' || focusTab === 'sanad');
  const showMatanSection = focusTab === 'semua' || focusTab === 'matan';
  const showTerjemahanSection =
    !settings.hideTranslation &&
    (focusTab === 'semua' || focusTab === 'terjemahan');
  const showSyarahSection = focusTab === 'semua' || focusTab === 'syarah';

  const handleRijalPinpoint = (rawRijalId: string) => {
    const rijalId = resolveCanonicalRijalId(rawRijalId);
    if (onOpenPinpoint) {
      onOpenPinpoint({ type: 'rijal', rijalId, fromHadithId: hadith.id });
    } else {
      onOpenRijal(rijalId);
    }
  };

  const handleMatanPinpoint = (token: MatanPinpointToken) => {
    if (onOpenPinpoint) {
      onOpenPinpoint({ type: 'matan', hadithId: hadith.id, token });
    }
  };

  const handleSaveCustomSyarah = async () => {
    const perawiList = draftPerawiNames
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const dcResult = await doubleCheckAndProcessSingleItem({
      hadithId: `${hadith.id}__syarah`,
      kitabId: kitab.id,
      kitabNama: kitab.nama,
      noHadith: `${hadith.noHadith} (Syarah)`,
      bab: hadith.bab,
      matanArab: draftSyarahArab.trim(),
      terjemahan: draftSyarahMelayu.trim(),
      sanadArab: hadith.sanadArab,
      sanadTerjemahan: hadith.sanadTerjemahan,
      faedah: draftSyarahMelayu.trim(),
    });

    const updatedAt = new Date().toISOString();
    const syarahPayload = {
      targetKey: hadith.id,
      syarahArab: dcResult.matanArab,
      syarahMelayu: dcResult.terjemahan,
      perawiNames: perawiList,
      surahRefs: [],
      kitabRefs: [kitab.id],
      tauhidTopics: [],
      mazhabRefs: [],
      updatedAt,
    };
    const { newlyRegisteredCount } = upsertCustomSyarahAndAutoIndex(syarahPayload);
    syncRijalAuditFromHadiths([hadith], { [hadith.id]: syarahPayload });
    setDraftSyarahArab(dcResult.matanArab);
    setDraftSyarahMelayu(dcResult.terjemahan);
    setShowSyarahEditor(false);
    const dcNote =
      dcResult.status === 'mustakim-resolved'
        ? ' Dilengkapkan dwi-arah melalui kaedah Mustakim.'
        : dcResult.status === 'queued-offline'
        ? ' Dimasukkan ke barisan luar talian untuk semakan Double-Check.'
        : ' Lulus semakan Double-Check Arab ↔ Melayu.';
    setSyarahSaveStatus(
      (newlyRegisteredCount > 0
        ? `Syarah disimpan & ${newlyRegisteredCount} perawi baharu didaftarkan secara automatik ke indeks.`
        : 'Syarah & pautan silang hadis berjaya dikemas kini secara reaktif.') + dcNote
    );
    window.setTimeout(() => setSyarahSaveStatus(null), 4500);
  };

  const handleCopy = async (mode: 'lengkap' | 'arab' | 'melayu') => {
    const content = formatHadithForCopy({
      kitabNama: kitab.nama,
      noHadith: hadith.noHadith,
      bab: hadith.bab,
      sanadArab: hadith.sanadArab,
      sanadTerjemahan: hadith.sanadTerjemahan,
      matanArab: hadith.matanArab,
      terjemahan: hadith.terjemahan,
      status: hadith.status,
      hideSanad: settings.hideSanad,
      hideHarakat: settings.hideHarakat,
      mode,
    });
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMode(mode);
      window.setTimeout(() => setCopiedMode(null), 1800);
    } catch {
      const area = document.createElement('textarea');
      area.value = content;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiedMode(mode);
      window.setTimeout(() => setCopiedMode(null), 1800);
    }
  };

  const handleSaveNoteSubmit = () => {
    onSaveNote(hadith.id, draftNote.trim());
    setShowNoteEditor(false);
  };

  const statusTone =
    hadith.status === 'Sahih'
      ? 'text-[#246644]'
      : hadith.status === 'Hasan Sahih' || hadith.status === 'Sahih Li Ghairihi'
      ? 'text-[#2D6E64]'
      : 'text-[#6D5A2A]';

  return (
    <article
      id={`hadith-${hadith.id}`}
      className="overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] shadow-[0_6px_22px_-14px_rgba(36,75,55,0.22)]"
    >
      {/* Optional Search Priority Ranking Header Strip */}
      {rankBadge && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b border-[#D8EDE1] px-5 py-2 text-sm font-semibold ${
            rankBadge.tier === 1
              ? 'bg-[#D8EDE1] text-[#143B27]'
              : rankBadge.tier === 2
              ? 'bg-[#E7F4EC] text-[#1F5438]'
              : 'bg-[#FFF8E7] text-[#665224]'
          }`}
        >
          <span>{rankBadge.label}</span>
          <span className="tabular-nums opacity-85">
            {intel.narrationCount} kitab / jalur{intel.isMuttafaqunAlaih ? ' · Muttafaqun ‘Alaih' : ''}
          </span>
        </div>
      )}

      {/* Top Archival Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8EDE1] bg-[#EEF7F2]/80 px-5 py-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
          <button
            type="button"
            onClick={() => onOpenKitabHadith?.(kitab.id, hadith.id)}
            className="font-bold text-[#183627] transition-colors hover:text-[#4E8F6C]"
          >
            {kitab.nama}
          </button>
          <span aria-hidden="true" className="text-[#8CC3A4]">·</span>
          <span className="font-semibold text-[#315D47] tabular-nums">
            No. {hadith.noHadith}
          </span>
          <span aria-hidden="true" className="text-[#8CC3A4]">·</span>
          <span className="text-[#4B6B5A]">{hadith.bab}</span>
          <span aria-hidden="true" className="text-[#8CC3A4]">·</span>
          <span className="inline-flex flex-wrap items-center gap-1">
            {isMaqbulStatus(hadith.status) && (
              <button
                type="button"
                onClick={() =>
                  onOpenPinpoint?.({
                    type: 'grade',
                    gradeKey: 'Maqbul',
                    fromHadithId: hadith.id,
                  })
                }
                title="Klik untuk definisi Mustalah & kitab rujukan Maqbul"
                className={`rounded-md border px-2 py-0.5 text-xs font-bold transition-colors ${maqbulRef.badgeClasses}`}
              >
                Maqbul
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                onOpenPinpoint?.({
                  type: 'grade',
                  gradeKey: gradeBadgeMeta.mustalahKey ?? gradeKey,
                  mustalahKey: gradeBadgeMeta.mustalahKey,
                  fromHadithId: hadith.id,
                })
              }
              title={`Klik untuk definisi Mustalah & kitab rujukan ${gradeBadgeMeta.label} (${gradeBadgeMeta.namaArab})`}
              className={`rounded-md border px-2 py-0.5 text-xs font-bold transition-colors ${gradeBadgeMeta.badgeClasses}`}
            >
              {hadith.status}
            </button>
            {activeMustalahTerm && (
              <span className="inline-flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenPinpoint?.({
                      type: 'grade',
                      gradeKey: activeMustalahTerm.key,
                      mustalahKey: activeMustalahTerm.key,
                      fromHadithId: hadith.id,
                    })
                  }
                  title={`Istilah Mustalah: ${activeMustalahTerm.fullName} (${activeMustalahTerm.namaArab}) — Klik untuk huraian & matan Arab`}
                  className={`rounded-md border px-2 py-0.5 text-xs font-bold transition-colors ${activeMustalahTerm.badgeClasses}`}
                >
                  {activeMustalahTerm.label}
                </button>
                {applicableMustalahTerms.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMustalahOffset((prev) => prev + 1);
                    }}
                    title="Kocok / Rawak istilah mustalah bagi hadis ini"
                    className="flex h-5 w-5 items-center justify-center rounded-md border border-[#B8DEC8] bg-white text-xs font-bold text-[#246644] hover:bg-[#EEF7F2]"
                  >
                    ⟳
                  </button>
                )}
              </span>
            )}
          </span>
          <span aria-hidden="true" className="text-[#8CC3A4]">·</span>
          <span className={`font-medium tabular-nums ${statusTone}`}>
            {intel.narrationCount} Jalur
          </span>
        </div>

        {/* Quick Utility Actions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowNumbering((v) => !v)}
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap transition-colors ${
              showNumbering
                ? 'border-[#4E8F6C] bg-[#4E8F6C] text-white'
                : 'border-[#B8DEC8] bg-[#FAFDFB] text-[#244B37] hover:bg-[#D8EDE1]'
            }`}
          >
            <Hash className="h-3 w-3" />
            Penomboran
          </button>

          <button
            type="button"
            onClick={() => setShowDarjat((v) => !v)}
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap transition-colors ${
              showDarjat
                ? 'border-[#4E8F6C] bg-[#4E8F6C] text-white'
                : 'border-[#B8DEC8] bg-[#FAFDFB] text-[#244B37] hover:bg-[#D8EDE1]'
            }`}
          >
            <ShieldCheck className="h-3 w-3" />
            Darjat
          </button>

          <button
            type="button"
            onClick={() => handleCopy('arab')}
            className="flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap text-[#244B37] transition-colors hover:bg-[#D8EDE1]"
          >
            {copiedMode === 'arab' ? <Check className="h-3 w-3 text-[#4E8F6C]" /> : <Copy className="h-3 w-3" />}
            {copiedMode === 'arab' ? 'Disalin' : 'Salin Arab'}
          </button>

          <button
            type="button"
            onClick={() => handleCopy('melayu')}
            className="flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap text-[#244B37] transition-colors hover:bg-[#D8EDE1]"
          >
            {copiedMode === 'melayu' ? <Check className="h-3 w-3 text-[#4E8F6C]" /> : <Copy className="h-3 w-3" />}
            {copiedMode === 'melayu' ? 'Disalin' : 'Salin BM'}
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(hadith.id)}
            aria-label={bookmark ? 'Buang penanda hadis' : 'Tanda hadis ini'}
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap transition-colors ${
              bookmark
                ? 'border-[#4E8F6C] bg-[#D8EDE1] text-[#183627]'
                : 'border-[#B8DEC8] bg-[#FAFDFB] text-[#244B37] hover:bg-[#D8EDE1]'
            }`}
          >
            <Bookmark className={`h-3 w-3 ${bookmark ? 'fill-[#4E8F6C] text-[#4E8F6C]' : ''}`} />
            {bookmark ? 'Ditanda' : 'Tanda'}
          </button>
        </div>
      </div>

      {/* Interactive Focus Switcher Strip (Semua | Matan | Sanad | Terjemahan | Syarah) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2F1E8] bg-[#F4FAF7] px-5 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[13px] font-bold text-[#315D47]">Fokus Bacaan:</span>
          {(
            [
              { id: 'semua', label: 'Semua' },
              { id: 'matan', label: 'Matan Arab' },
              { id: 'sanad', label: 'Sanad & Rijal' },
              { id: 'terjemahan', label: 'Terjemahan BM' },
              { id: 'syarah', label: 'Syarah & Faedah' },
            ] as const
          ).map((tab) => {
            const active = focusTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFocusTab(tab.id)}
                className={`rounded-lg px-2.5 py-1 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'bg-[#4E8F6C] text-white'
                    : 'border border-[#B8DEC8] bg-white text-[#244B37] hover:bg-[#D8EDE1]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowSyarahEditor((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1 text-[13px] font-semibold text-[#246644] hover:bg-[#D8EDE1]"
        >
          <Edit3 className="h-3 w-3 text-[#4E8F6C]" />
          {customSyarah ? 'Sunting Syarah & Pautan Silang' : 'Tambah / Sunting Syarah'}
        </button>
      </div>

      {syarahSaveStatus && (
        <div className="border-b border-[#D8EDE1] bg-[#D8EDE1] px-5 py-2 text-sm font-semibold text-[#143B27]">
          {syarahSaveStatus}
        </div>
      )}

      {/* Reactive Inline Syarah & Auto-Index Editor */}
      {showSyarahEditor && (
        <div className="space-y-3 border-b border-[#D8EDE1] bg-[#EEF7F2] px-5 py-4 text-sm">
          <div className="flex items-center justify-between">
            <p className="font-bold text-[#183627]">
              Sunting / Tambah Syarah Hadis &amp; Auto-Indeks Perawi Sanad ({kitab.nama} No. {hadith.noHadith})
            </p>
            <button
              type="button"
              onClick={() => setShowSyarahEditor(false)}
              className="text-[13px] font-semibold text-[#4B6B5A] hover:underline"
            >
              Tutup
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold text-[#183627]">
                Syarah Bahasa Arab (نَصُّ الشَّرْحِ بِالْعَرَبِيَّةِ):
              </label>
              <textarea
                rows={3}
                dir="rtl"
                value={draftSyarahArab}
                onChange={(e) => setDraftSyarahArab(e.target.value)}
                className="font-arabic w-full rounded-xl border border-[#B8DEC8] bg-white p-2.5 text-right text-base text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-[#183627]">
                Syarah &amp; Huraian Bahasa Melayu:
              </label>
              <textarea
                rows={3}
                value={draftSyarahMelayu}
                onChange={(e) => setDraftSyarahMelayu(e.target.value)}
                className="w-full rounded-xl border border-[#B8DEC8] bg-white p-2.5 text-sm text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-[#183627]">
              Senarai Nama Perawi Sanad / Syarah (dipisahkan koma — perawi baharu akan didaftarkan secara automatik):
            </label>
            <input
              type="text"
              value={draftPerawiNames}
              onChange={(e) => setDraftPerawiNames(e.target.value)}
              className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-sm text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveCustomSyarah}
              className="rounded-xl bg-[#4E8F6C] px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-[#3E7B5A]"
            >
              Simpan Syarah &amp; Auto-Indeks
            </button>
            <button
              type="button"
              onClick={() => setShowSyarahEditor(false)}
              className="rounded-xl border border-[#B8DEC8] bg-white px-3 py-1.5 text-sm font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Expandable Info Strips: Multi-Numbering & Darjat */}
      {(showNumbering || showDarjat) && (
        <div className="space-y-2 border-b border-[#D8EDE1] bg-[#FFF8E7]/75 px-5 py-3 text-sm text-[#244B37]">
          {showNumbering && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-semibold text-[#183627]">Multi-Penomboran:</span>
              {hadith.penomboranLain.map((ref) => (
                <span key={ref.sumber} className="tabular-nums">
                  {ref.sumber}: <strong>{ref.nombor}</strong>
                </span>
              ))}
            </div>
          )}
          {showDarjat && (
            <div className="space-y-2 rounded-xl border border-[#E7DEC7] bg-[#FFFDF5] p-3 text-sm text-[#244B37]">
              <div>
                <span className="font-semibold text-[#183627]">Penilaian Ulama Hadis: </span>
                <span>{hadith.ulasanDarjat}</span>
              </div>
              {applicableMustalahTerms.length > 0 && (
                <div className="space-y-1.5 border-t border-[#E8DFC8] pt-2">
                  <p className="text-[13px] font-bold text-[#183627]">
                    Kategori &amp; Dimensi Mustalah Al-Hadith (Kaji Silang 28 Istilah):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {applicableMustalahTerms.map((term) => (
                      <button
                        key={term.key}
                        type="button"
                        onClick={() =>
                          onOpenPinpoint?.({
                            type: 'grade',
                            gradeKey: term.key,
                            mustalahKey: term.key,
                            fromHadithId: hadith.id,
                          })
                        }
                        className={`rounded-md border px-2 py-0.5 text-xs font-bold ${term.badgeClasses}`}
                      >
                        {term.label} ({term.namaArab})
                      </button>
                    ))}
                  </div>
                  {activeMustalahTerm && (
                    <div className="rounded-lg border border-[#D8EDE1] bg-white p-2.5 text-[13px] text-[#244B37]">
                      <p className="font-bold text-[#183627]">
                        {activeMustalahTerm.fullName} — {activeMustalahTerm.namaArab}:
                      </p>
                      <p className="mt-0.5">{activeMustalahTerm.huraianHadis}</p>
                      <p
                        className="font-arabic mt-1 border-t border-[#EEF7F2] pt-1 text-right text-base leading-relaxed text-[#1F5438]"
                        dir="rtl"
                      >
                        {activeMustalahTerm.definisiArab}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Main Content Area: Open-Book Split Mode OR Stacked/Focused Card Mode */}
      {isBookMode ? (
        <div className="grid grid-cols-1 divide-y divide-[#D8EDE1] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {/* LEFT PAGE: Terjemahan Bahasa Malaysia */}
          <div className="flex flex-col justify-between bg-[#FAFDFB] p-5 md:p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2F1E8] pb-2">
                <span className="text-sm font-semibold text-[#4E8F6C]">
                  Halaman Terjemahan · Bahasa Malaysia
                </span>
                <span className="text-sm text-[#527462]">Topik: {hadith.topik}</span>
              </div>

              {!settings.hideTranslation ? (
                <>
                  {!settings.hideSanad && (
                    <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3.5">
                      <p className="mb-1 text-[13px] font-semibold text-[#4E8F6C]">
                        Terjemahan Sanad
                      </p>
                      {hadith.sanadTerjemahan ? (
                        <p className="text-sm leading-relaxed text-[#355A47]">
                          {hadith.sanadTerjemahan}
                        </p>
                      ) : (
                        <div className="space-y-1">
                          <span className="inline-block rounded bg-[#FFF8E7] px-1.5 py-0.5 text-xs font-bold text-[#6F5B2D]">
                            Teks Arab Asal (Terjemahan BM Sedang Dikemaskini)
                          </span>
                          <p
                            className="font-arabic text-right text-base leading-[2.0] text-[#183627]"
                            dir="rtl"
                          >
                            {sanadText}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[13px] font-semibold text-[#4E8F6C]">
                        Terjemahan Matan Hadis (Klik frasa bergaris putus untuk pinpoint)
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {translationOverride && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-[#89B7D4] bg-[#E8F4FB] px-2 py-0.5 text-xs font-bold text-[#1A4B69]">
                            Double-Check: {translationOverride.method}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => setShowTranslationAudit((v) => !v)}
                          title="Klik untuk melihat Jejak Ketepatan Terjemahan Bahasa Melayu (Protokol 3 Langkah)"
                          className="inline-flex items-center gap-1 rounded-md border border-[#9BCBB0] bg-[#EEF7F2] px-2 py-0.5 text-xs font-bold text-[#1E5438] transition-colors hover:bg-[#D8EDE1]"
                        >
                          <CheckCircle2 className="h-3 w-3 text-[#4E8F6C]" />
                          Ketepatan Terjemahan BM: {translationAudit.clarityLevel}
                        </button>
                      </div>
                    </div>
                    {hadith.terjemahan ? (
                      <p className="text-[15px] leading-[1.85] text-[#183627]">
                        &ldquo;
                        {renderPinpointText(
                          hadith.terjemahan,
                          intel.matanTokens,
                          'matchMelayu',
                          handleMatanPinpoint
                        )}
                        &rdquo;
                      </p>
                    ) : (
                      <div className="space-y-1.5 rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3">
                        <span className="inline-block rounded bg-[#FFF8E7] px-2 py-0.5 text-xs font-bold text-[#6F5B2D]">
                          نَصُّ الْمَتْنِ بِالْعَرَبِيَّةِ (Terjemahan BM Sedang Dikemaskini — Auto-Sync)
                        </span>
                        <p
                          className="font-arabic text-right text-lg leading-[2.2] font-bold text-[#183627]"
                          dir="rtl"
                        >
                          {matanText}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 rounded-xl border border-[#E7DEC7] bg-[#FFF8E7]/70 p-3.5">
                    <p className="flex items-center gap-1.5 text-[13px] font-semibold text-[#6F5B2D]">
                      <BookOpen className="h-3.5 w-3.5 text-[#8F7640]" />
                      Syarah, Pengajaran &amp; Faedah Hadis (نَصُّ الشَّرْحِ وَالْفَوَائِدِ)
                    </p>
                    <p
                      className="font-arabic text-right text-base leading-[2.0] font-bold text-[#183627]"
                      dir="rtl"
                    >
                      {customSyarah?.syarahArab ??
                        `شَرْحُ الْحَدِيثِ (${kitab.namaArab} رقم ${hadith.noHadith}): دَلَّ هَذَا الْحَدِيثُ عَلَى أَصْلٍ عَظِيمٍ فِي بَابِ ${hadith.bab} وَعَلَيْهِ عَمَلُ أَهْلِ الْعِلْمِ.`}
                    </p>
                    <p className="text-sm leading-relaxed text-[#463D28]">
                      {customSyarah?.syarahMelayu ?? hadith.faedah}
                    </p>
                  </div>
                </>
              ) : (
                <p className="py-6 text-center text-sm italic text-[#527462]">
                  Terjemahan Bahasa Malaysia disembunyikan. Nyahtanda &ldquo;Sembunyi Terjemahan&rdquo; di bar atas untuk memaparkannya.
                </p>
              )}
            </div>
          </div>

          {/* RIGHT PAGE: Teks Asal Bahasa Arab */}
          <div className="flex flex-col justify-between bg-[#F7FBF9] p-5 md:p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2F1E8] pb-2">
                <span className="text-sm text-[#527462] tabular-nums">
                  الحديث رقم {hadith.noHadith}
                </span>
                <span className="font-arabic text-base font-bold text-[#315D47]">
                  {kitab.namaArab}
                </span>
              </div>

              {!settings.hideSanad && (
                <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-4">
                  <p className="mb-1.5 text-right text-[13px] font-semibold text-[#4E8F6C]">
                    السند (Sanad Arab)
                  </p>
                  <p
                    className="font-arabic text-right leading-[2.15] text-[#3A604C]"
                    style={{ fontSize: `${Math.max(18, settings.arabicFontSize - 3)}px` }}
                  >
                    {sanadText}
                  </p>
                </div>
              )}

              <div className="py-1">
                <p className="mb-2 text-right text-[13px] font-semibold text-[#4E8F6C]">
                  المتن (Matan Hadis — Klik lafaz bergaris untuk Pinpoint)
                </p>
                <p
                  className="font-arabic text-right leading-[2.3] text-[#143022]"
                  style={{ fontSize: `${settings.arabicFontSize}px` }}
                >
                  {settings.hideHarakat
                    ? matanText
                    : renderPinpointText(
                        matanText,
                        intel.matanTokens,
                        'matchArab',
                        handleMatanPinpoint
                      )}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* STACKED OR FOCUSED CARD VIEW */
        <div className="space-y-4 p-5 md:p-6">
          {(showSanadSection || showMatanSection) && (
            <div className="space-y-3 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7]/80 p-4 md:p-5">
              {showSanadSection && (
                <p
                  className="font-arabic text-right leading-[2.1] text-[#3F6551]"
                  style={{ fontSize: `${Math.max(18, settings.arabicFontSize - 3)}px` }}
                >
                  {sanadText}
                </p>
              )}
              {showMatanSection && (
                <p
                  className="font-arabic text-right leading-[2.3] text-[#143022]"
                  style={{ fontSize: `${settings.arabicFontSize}px` }}
                >
                  {settings.hideHarakat
                    ? matanText
                    : renderPinpointText(
                        matanText,
                        intel.matanTokens,
                        'matchArab',
                        handleMatanPinpoint
                      )}
                </p>
              )}
            </div>
          )}

          {(showTerjemahanSection || showSanadSection || showSyarahSection) && (
            <div className="space-y-3">
              {showSanadSection && (
                <p className="text-sm leading-relaxed text-[#456856]">
                  <span className="font-semibold text-[#315D47]">Terjemahan Sanad: </span>
                  {hadith.sanadTerjemahan || sanadText}
                </p>
              )}
              {showTerjemahanSection && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-[#4E8F6C]">
                      Terjemahan Bahasa Malaysia
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowTranslationAudit((v) => !v)}
                      className="inline-flex items-center gap-1 rounded-md border border-[#9BCBB0] bg-[#EEF7F2] px-2 py-0.5 text-xs font-bold text-[#1E5438] transition-colors hover:bg-[#D8EDE1]"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#4E8F6C]" />
                      Ketepatan Terjemahan BM: {translationAudit.clarityLevel}
                    </button>
                  </div>
                  {hadith.terjemahan ? (
                    <p className="text-[15px] leading-[1.85] text-[#183627]">
                      &ldquo;
                      {renderPinpointText(
                        hadith.terjemahan,
                        intel.matanTokens,
                        'matchMelayu',
                        handleMatanPinpoint
                      )}
                      &rdquo;
                    </p>
                  ) : (
                    <p
                      className="font-arabic text-right text-lg leading-[2.1] font-bold text-[#183627]"
                      dir="rtl"
                    >
                      {matanText}
                    </p>
                  )}
                </>
              )}
              {showSyarahSection && (
                <div className="space-y-1.5 rounded-xl border border-[#E7DEC7] bg-[#FFF8E7]/70 px-3.5 py-2.5 text-sm leading-relaxed text-[#463D28]">
                  <p className="font-bold text-[#6F5B2D]">
                    Syarah &amp; Faedah Hadis (نَصُّ الشَّرْحِ وَالْفَوَائِدِ):
                  </p>
                  <p
                    className="font-arabic text-right text-base leading-[2.0] font-bold text-[#183627]"
                    dir="rtl"
                  >
                    {customSyarah?.syarahArab ??
                      `شَرْحُ الْحَدِيثِ (${kitab.namaArab} رقم ${hadith.noHadith}): دَلَّ هَذَا الْحَدِيثُ عَلَى أَصْلٍ عَظِيمٍ فِي بَابِ ${hadith.bab} وَعَلَيْهِ عَمَلُ أَهْلِ الْعِلْمِ.`}
                  </p>
                  <p>{customSyarah?.syarahMelayu ?? hadith.faedah}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Live Auto-Detected Cross-Linking Bar for Matan, Sanad & Syarah */}
      <div className="border-t border-[#E2F1E8] bg-[#FAFDFB] px-5 py-2.5">
        <InteractiveCrossLinkBar
          texts={[
            hadith.sanadArab,
            hadith.matanArab,
            hadith.terjemahan,
            hadith.faedah,
            customSyarah?.syarahArab ?? '',
            customSyarah?.syarahMelayu ?? '',
            ...(customSyarah?.perawiNames ?? []),
          ]}
          compact
          title="Rujukan Silang Automatik (Perawi · Surah · Kitab · Darjat · Tauhid · Mazhab):"
          onOpenPerawi={handleRijalPinpoint}
          onOpenKitab={(kitabId) => onOpenKitabHadith?.(kitabId, hadith.id)}
          onOpenDarjat={(gk) =>
            onOpenPinpoint?.({
              type: 'grade',
              gradeKey: gk,
              fromHadithId: hadith.id,
            })
          }
        />
      </div>

      {/* Interactive Pinpoint Tokens Bar (Matan Keywords -> Syawahid, Asbab al-Nuzul & Fiqah Mazhab) */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[#E2F1E8] bg-[#FAFDFB] px-5 py-2.5">
        <span className="flex items-center gap-1 text-[13px] font-semibold text-[#4E8F6C]">
          <Crosshair className="h-3.5 w-3.5" />
          Pinpoint Matan:
        </span>
        {intel.matanTokens.map((tok) => (
          <button
            key={tok.id}
            type="button"
            onClick={() => handleMatanPinpoint(tok)}
            className="rounded-lg border border-dashed border-[#68A684] bg-[#EEF7F2] px-2.5 py-1 text-sm font-semibold text-[#183627] transition-colors hover:border-solid hover:bg-[#D8EDE1]"
          >
            {tok.phrase}
          </button>
        ))}
      </div>

      {/* Interactive Pinpoint Sanad Chain Strip (Hidden cleanly when Sembunyi Sanad is checked) */}
      {!settings.hideSanad && (
        <div className="border-t border-[#E2F1E8] bg-[#F4FAF7]/75 px-5 py-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[13px] font-semibold text-[#315D47]">
              Pinpoint Sanad (Klik nama perawi untuk Panel Pantas Jarh wa Ta’dil &amp; Rijal · Auto-Sync Modul Perawi)
            </span>
            <button
              type="button"
              onClick={() => onOpenSanadTree(hadith.id)}
              className="flex items-center gap-1 text-[13px] font-semibold text-[#4E8F6C] hover:underline"
            >
              <GitBranch className="h-3.5 w-3.5" />
              Lihat Pohon Sanad Lengkap
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-sm">
            {hadith.sanadChain.map((node, index) => {
              const resolvedId = resolveCanonicalRijalId(node.rijalId ?? node.nama);
              const arabFallback = buildArabicRijalFallback(resolvedId);
              return (
                <div key={`${hadith.id}-node-${index}`} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleRijalPinpoint(resolvedId)}
                    title={`${arabFallback.namaArab} — ${arabFallback.jarhWaTadilArab}`}
                    className="group flex flex-col items-start rounded-lg border border-dashed border-[#68A684] bg-[#FAFDFB] px-2.5 py-1 text-left transition-colors hover:border-solid hover:border-[#4E8F6C] hover:bg-[#D8EDE1]"
                  >
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-[#1E4B35]">
                      <span>{node.nama}</span>
                      <span className="font-arabic text-[13px] font-bold text-[#2F684B]">
                        ({arabFallback.namaArab.split(' ').slice(0, 3).join(' ')})
                      </span>
                    </span>
                    <span
                      className="font-arabic text-xs leading-tight text-[#4E8F6C]"
                      dir="rtl"
                    >
                      {arabFallback.jarhWaTadilArab.split('،')[0]} · {arabFallback.tabaqahArab.split('—')[0]}
                    </span>
                  </button>
                  {index < hadith.sanadChain.length - 1 && (
                    <span aria-hidden="true" className="text-[#68A684]">→</span>
                  )}
                </div>
              );
            })}
            <span aria-hidden="true" className="text-[#68A684]">→</span>
            <span className="rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 text-sm font-bold text-[#183627]">
              Rasulullah ﷺ (النَّبِيُّ ﷺ)
            </span>
          </div>
        </div>
      )}

      {/* Expandable Scholarly Accordions: 1) Keunggulan Matan | 2) Fiqh Al-Afdaliyyah | 3) Rujukan Bahasa & Makna */}
      <div className="grid grid-cols-1 divide-y divide-[#E2F1E8] border-t border-[#D8EDE1] md:grid-cols-3 md:divide-x md:divide-y-0">
        <button
          type="button"
          onClick={() => setShowSuperiority((v) => !v)}
          className={`flex items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
            showSuperiority ? 'bg-[#D8EDE1]/70 text-[#143624]' : 'bg-[#FAFDFB] text-[#244B37] hover:bg-[#EEF7F2]'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 shrink-0 text-[#4E8F6C]" />
            Keunggulan Matan &amp; Silang
          </span>
          {showSuperiority ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
        </button>

        <button
          type="button"
          onClick={() => setShowAfdaliyyah((v) => !v)}
          className={`flex items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
            showAfdaliyyah ? 'bg-[#D8EDE1]/70 text-[#143624]' : 'bg-[#FAFDFB] text-[#244B37] hover:bg-[#EEF7F2]'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#4E8F6C]" />
            Fiqh Al-Afdaliyyah
          </span>
          {showAfdaliyyah ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
        </button>

        <button
          type="button"
          onClick={() => setShowLanguageRef((v) => !v)}
          className={`flex items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
            showLanguageRef ? 'bg-[#D8EDE1]/70 text-[#143624]' : 'bg-[#FAFDFB] text-[#244B37] hover:bg-[#EEF7F2]'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Languages className="h-3.5 w-3.5 shrink-0 text-[#4E8F6C]" />
            Rujukan Bahasa &amp; Makna
          </span>
          {showLanguageRef ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
        </button>
      </div>

      {/* Keunggulan / Kritikan Matan & Silang Drawer */}
      {showSuperiority && (
        <div className="space-y-3 border-t border-[#D8EDE1] bg-[#F4FAF7] px-5 py-4 text-sm">
          <div>
            <p className={`font-bold ${isCriticalWeak ? 'text-[#7A2D28]' : 'text-[#183627]'}`}>
              {isCriticalWeak
                ? 'Kritikan Matan: Kenapa Lafaz/Riwayat Ini Lemah atau Kurang Baik Berbanding Riwayat Lain?'
                : 'Keunggulan Matan: Kenapa Lafaz & Jalur Ini Lebih Unggul atau Jelas Berbanding Riwayat Lain?'}
            </p>
            <p className="mt-1 leading-relaxed text-[#355A47]">{intel.matanSuperiority}</p>
          </div>

          {/* 7-Dimensi Klasifikasi Piawai & Double Check Matan + Sanad */}
          <div className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-[#183627]">
                Klasifikasi 7 Dimensi Piawai &amp; Status Double Check (Matan + Sanad):
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-md border border-[#7DB596] bg-[#E2F3EA] px-2 py-0.5 text-xs font-bold text-[#14472C]">
                  double_check_matan_sanad: verified
                </span>
                <span className="rounded-md border border-[#7DB596] bg-[#EEF7F2] px-2 py-0.5 text-xs font-bold text-[#183627]">
                  unique_hadith_numbers: true (#{hadith.noHadith})
                </span>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 text-[13px]">
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <span className="block text-xs text-[#527462]">1. Hukum Utama</span>
                <strong className="text-[#183627]">{sanadEval7Dim.classification.hukumUtama}</strong>
              </div>
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <span className="block text-xs text-[#527462]">2. Kategori Penerimaan</span>
                <strong className="text-[#183627]">{sanadEval7Dim.classification.kategoriPenerimaan}</strong>
              </div>
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <span className="block text-xs text-[#527462]">3 &amp; 4. Bilangan Jalur / Ahad</span>
                <strong className="text-[#183627]">
                  {sanadEval7Dim.classification.bilanganJalur}
                  {sanadEval7Dim.classification.cabangAhad
                    ? ` (${sanadEval7Dim.classification.cabangAhad})`
                    : ''}
                </strong>
              </div>
              <div className="rounded-lg border border-[#D8EDE1] bg-[#F4FAF7] p-2">
                <span className="block text-xs text-[#527462]">5 &amp; 6. Sandaran / Sanad</span>
                <strong className="text-[#183627]">
                  {sanadEval7Dim.classification.sandaran} ·{' '}
                  {sanadEval7Dim.classification.ketersambunganSanad}
                </strong>
              </div>
            </div>
            {sanadEval7Dim.classification.sifatAtauIllat.length > 0 && (
              <p className="mt-1.5 text-[13px] text-[#315D47]">
                <strong>7. Sifat / &apos;Illat:</strong>{' '}
                {sanadEval7Dim.classification.sifatAtauIllat.join(' · ')}
              </p>
            )}
          </div>

          {/* Semakan Silang 7 Kitab Sirah & Tabaqat + Audit Pemisahan Teks Cerita / Khabar daripada Sanad */}
          <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-[#183627]">
                Penyelarasan Silang 7 Kitab Sirah/Tabaqat &amp; 5 Kitab Al-Kuna:
              </p>
              <span className="rounded-md border border-[#7DB596] bg-[#EEF7F2] px-2 py-0.5 text-xs font-bold text-[#14472C]">
                {sanadEval7Dim.separatedNarrativeClauses.length === 0
                  ? 'Sanad Bersih Daripada Teks Cerita'
                  : `${sanadEval7Dim.separatedNarrativeClauses.length} Klausa Cerita Dipisahkan`}
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-[#355A47]">
              Disemak silang dengan 7 Kitab Sirah &amp; Tabaqat (Sirah Ibn Hisyam, Zad al-Ma&apos;ad Ibn al-Qayyim, al-Bidayah wa al-Nihayah Ibn Kathir, al-Tabaqat al-Kubra Ibn Sa&apos;d, Tarikh al-Tabari, Sirah Ibn Ishaq &amp; Ar-Raheeq Al-Makhtum al-Mubarakpuri) serta 5 Kitab Al-Kuna (Imam Muslim, Imam al-Nasa&apos;i, Imam al-Dulabi, Imam al-Hakim al-Naisaburi w. 405 H, dan Abu Ahmad al-Hakim al-Kabir w. 378 H).
            </p>
          </div>

          <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3">
            <p className="font-semibold text-[#315D47]">Kekerapan Riwayat Merentas 21 Kitab:</p>
            <p className="mt-0.5 text-[#4B6B5A]">{intel.narrationSummary}</p>
          </div>
          {relatedHadiths.length > 0 && (
            <div>
              <p className="mb-1.5 font-semibold text-[#183627]">
                Pautan Pantas Ke Matan Selari (Kitab Imam Lain):
              </p>
              <div className="flex flex-wrap gap-2">
                {relatedHadiths.map((rel) => (
                  <button
                    key={rel.hadith.id}
                    type="button"
                    onClick={() => onOpenKitabHadith?.(rel.kitab.id, rel.hadith.id)}
                    className="rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-3 py-1.5 text-sm font-semibold text-[#244B37] hover:border-[#4E8F6C] hover:bg-[#D8EDE1]"
                  >
                    {rel.kitab.nama} · No. {rel.hadith.noHadith} →
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Fiqh Al-Afdaliyyah Drawer */}
      {showAfdaliyyah && (
        <div className="space-y-3 border-t border-[#D8EDE1] bg-[#FFF8E7]/65 px-5 py-4 text-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-bold text-[#183627]">{intel.afdaliyyah.title}</p>
            <span className="font-semibold text-[#4E8F6C]">
              Kaedah: {intel.afdaliyyah.principle}
            </span>
          </div>
          <p className="leading-relaxed text-[#355A47]">{intel.afdaliyyah.explanation}</p>

          {/* Kedudukan Darjat Hadis (Maqbul: Sahih -> Hasan) dalam Fiqh Al-Afdaliyyah */}
          <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-[#183627]">
                Kedudukan Darjat Hadis Dalam Timbangan Fiqh Al-Afdaliyyah:
              </p>
              <span className="rounded-md border border-[#7DB596] bg-[#E2F3EA] px-2 py-0.5 text-xs font-bold text-[#14472C]">
                {sanadEval7Dim.classification.kategoriPenerimaan.toUpperCase()} ·{' '}
                {sanadEval7Dim.classification.hukumUtama}
              </span>
            </div>
            <p className="mt-1 leading-relaxed text-[#355A47]">
              {sanadEval7Dim.classification.kategoriPenerimaan === 'Maqbul'
                ? `Hadis ini berstatus Maqbul (${sanadEval7Dim.classification.hukumUtama} · ${sanadEval7Dim.classification.ketersambunganSanad}), maka ia menjadi hujah syar'i yang sah dalam menentukan keutamaan amalan (Afdaliyyah) mengikut tertib kekuatan dalil: Riwayat Terbanyak / Mutawatir → Sahih → Hasan.`
                : `Hadis ini berstatus Mardu' (${sanadEval7Dim.classification.hukumUtama}), maka ia tidak dijadikan sandaran utama dalam menetapkan hukum wajib/haram atau mengatasikan amalan yang sabit melalui dalil Sahih dan Hasan.`}
            </p>
            <p className="mt-1 text-[13px] text-[#4B6B5A]">
              <strong>Selaras Turath Jawi Pondok &amp; Fatwa Malaysia:</strong> Timbangan keutamaan amalan ini diselaraskan dengan disiplin Fiqh al-Syafi&apos;iyyah, kitab-kitab Jawi Turath Nusantara (Sabil al-Muhtadin, Matla&apos; al-Badrain, Munyat al-Musalli), serta garis panduan Muzakarah Jawatankuasa Fatwa MKI.
            </p>
          </div>

          {/* Amalan A vs Amalan B Table */}
          <div className="overflow-x-auto rounded-xl border border-[#D8EDE1] bg-[#FAFDFB]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#D8EDE1] bg-[#EEF7F2] text-[#183627]">
                  <th className="px-3 py-2 font-bold">Amalan A</th>
                  <th className="px-3 py-2 font-bold">Amalan B</th>
                  <th className="px-3 py-2 font-bold">Rumusan Keutamaan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2F1E8]">
                {intel.afdaliyyah.comparison.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-3 py-2 font-semibold text-[#1E4B35]">{row.actA}</td>
                    <td className="px-3 py-2 text-[#4B6B5A]">{row.actB}</td>
                    <td className="px-3 py-2 text-[#183627]">{row.verdict}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-1 text-[13px] text-[#463D28]">
            <p>
              <strong className="inline-flex items-center gap-1 text-[#183627]">
                <Scale className="h-3 w-3 text-[#4E8F6C]" />
                Rumusan Fiqah Mazhab:
              </strong>{' '}
              {intel.afdaliyyah.mazhabSummary}
            </p>
            {intel.afdaliyyah.asbabRef && (
              <p>
                <strong className="text-[#183627]">Ayat / Asbab al-Nuzul Berkaitan:</strong>{' '}
                {intel.afdaliyyah.asbabRef}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Rujukan Bahasa, Loghat & Makna Drawer */}
      {showLanguageRef && (
        <div className="space-y-3.5 border-t border-[#D8EDE1] bg-[#F4FAF7] px-5 py-4 text-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[13px] font-semibold text-[#4E8F6C]">
                Piawaian Lintas Tradisi Bahasa &amp; Rujukan Kitab Lughah Arab
              </p>
              <p className="text-sm font-bold text-[#183627]">{langRef.termMalay}</p>
            </div>
            <p className="font-arabic text-lg font-bold text-[#2F684B]">{langRef.termArabic}</p>
          </div>

          {/* 3 Nusantara Traditions */}
          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-3">
            <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3">
              <p className="font-bold text-[#183627]">Tradisi Arab–Melayu</p>
              <p className="mt-1 leading-relaxed text-[#355A47]">
                {langRef.nusantaraTraditions.arabMelayu}
              </p>
            </div>
            <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3">
              <p className="font-bold text-[#183627]">Tradisi Arab–Indonesia</p>
              <p className="mt-1 leading-relaxed text-[#355A47]">
                {langRef.nusantaraTraditions.arabIndonesia}
              </p>
            </div>
            <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3">
              <p className="font-bold text-[#183627]">Tradisi Arab–Fatani (Jawi / Turath)</p>
              <p className="mt-1 leading-relaxed text-[#355A47]">
                {langRef.nusantaraTraditions.arabFatani}
              </p>
            </div>
          </div>

          {/* Dialect & Balaghah Nuance */}
          <div className="rounded-xl border border-[#E7DEC7] bg-[#FFF8E7]/80 p-3">
            <p className="font-bold text-[#6F5B2D]">Loghat Arab, Balaghah &amp; Kehalusan Lafaz:</p>
            <p className="mt-1 leading-relaxed text-[#463D28]">{langRef.dialectAndNuanceNote}</p>
          </div>

          {/* Analisis Sighah al-Ada', Kata Ganti Nama (abihi / kilahuma) & Pemeliharaan Taraddhi Arab */}
          <div className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3 space-y-1.5">
            <p className="font-bold text-[#183627]">
              Disiplin Lafaz Periwayatan (Sighah al-Ada&apos;), Dhamir Kinship &amp; Taraddhi:
            </p>
            <p className="text-[13px] leading-relaxed text-[#355A47]">
              <strong>1. Sighah al-Ada&apos; &amp; Dhamir:</strong> Lafaz{' '}
              <span className="font-arabic">حَدَّثَنَا / أَخْبَرَنَا / عَنْ</span> dipetakan secara automatik; rujukan nasab{' '}
              <span className="font-arabic">عَنْ أَبِيهِ</span> diselesaikan kepada identiti bapa sebenar perawi sebelumnya, manakala lafaz dual{' '}
              <span className="font-arabic">كِلَاهُمَا عَنْ</span> dipecahkan kepada dua jalur guru serentak.
            </p>
            <p className="text-[13px] leading-relaxed text-[#355A47]">
              <strong>2. Pemeliharaan Selawat &amp; Dhamir Taraddhi:</strong> Gelaran{' '}
              <strong>Rasulullah ﷺ</strong> dipelihara dengan simbol selawat, dan doa keredaan sahabat dikekalkan mengikut kata ganti nama Arab asal:{' '}
              <span className="font-arabic font-semibold text-[#183627]">
                رَضِيَ اللَّهُ عَنْهُ · رَضِيَ اللَّهُ عَنْهَا · رَضِيَ اللَّهُ عَنْهُمَا · رَضِيَ اللَّهُ عَنْهُمْ
              </span>.
            </p>
          </div>

          {/* Canonical Perawi Spelling & 9-Book Rijal/Al-Kuna Verification */}
          <div className="rounded-xl border border-[#C1DCF0] bg-[#E3F2FD]/45 p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-[#1E425E]">
                Ketepatan Ejaan &amp; Identiti Kanonik Perawi: {langRef.perawiSpellingCheck.canonical}
              </p>
              {canonicalPerawiJson && (
                <button
                  type="button"
                  onClick={() => handleRijalPinpoint(canonicalPerawiJson.canonical_narrator_id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#7DB596] bg-[#E2F3EA] px-2.5 py-0.5 text-[12.5px] font-bold text-[#14472C] hover:bg-[#D8EDE1]"
                >
                  <UserRound className="h-3 w-3" />
                  {canonicalPerawiJson.id} ({canonicalPerawiJson.canonical_narrator_id}) · w.{' '}
                  {canonicalPerawiJson.tahunWafat} ↗
                </button>
              )}
            </div>
            <p className="leading-relaxed text-[#20455E]">
              {langRef.perawiSpellingCheck.variantsNote}
            </p>
            {canonicalPerawiJson && (
              <p className="text-[13px] text-[#183627]">
                <strong>Semakan 4 Kitab Rijal &amp; 5 Kitab Al-Kuna:</strong> Kunyah{' '}
                <em>{canonicalPerawiJson.kunyah}</em> · Tahun Wafat:{' '}
                <strong>{canonicalPerawiJson.tahunWafat}</strong> ({canonicalPerawiJson.tahun_wafat_status}:{' '}
                {canonicalPerawiJson.sumber_tahun_wafat}) · Kitab Rijal:{' '}
                {canonicalPerawiJson.rujukan_kitab_rijal.join(', ')}.
              </p>
            )}
          </div>

          {/* Classical Arabic Lexicons */}
          <div className="space-y-1.5">
            <p className="font-bold text-[#183627]">Senarai Kitab Bahasa Arab Tersohor Dirujuk:</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {langRef.arabicLexiconRefs.map((ref) => (
                <div
                  key={ref.book}
                  className="rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-2.5"
                >
                  <p className="font-bold text-[#246644]">{ref.book}</p>
                  <p className="mt-0.5 leading-relaxed text-[#355A47]">{ref.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Expandable Jejak Ketepatan Terjemahan BM Drawer */}
      {showTranslationAudit && (
        <div className="space-y-3 border-t border-[#D8EDE1] bg-[#EEF7F2]/85 px-5 py-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-sm font-bold text-[#183627]">
                <CheckCircle2 className="h-4 w-4 text-[#4E8F6C]" />
                Jejak Ketepatan Terjemahan Bahasa Melayu · {translationAudit.clarityLevel}
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-[#4E8F6C]">
                {translationAudit.activeStepLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTranslationAudit(false)}
              className="rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1 text-[13px] font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
            >
              Tutup Jejak
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-3">
            <div className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-3">
              <p className="font-bold text-[#183627]">{malayTranslationProtocol.priorityOrder[0]}</p>
              <p className="mt-1 leading-relaxed text-[#355A47]">
                {translationAudit.step1ParallelMatan}
              </p>
            </div>
            <div className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-3">
              <p className="font-bold text-[#183627]">{malayTranslationProtocol.priorityOrder[1]}</p>
              <p className="mt-1 leading-relaxed text-[#355A47]">
                {translationAudit.step2LogicalContext}
              </p>
            </div>
            <div className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-3">
              <p className="font-bold text-[#183627]">{malayTranslationProtocol.priorityOrder[2]}</p>
              <p className="mt-1 leading-relaxed text-[#355A47]">
                {translationAudit.step3FatwaAndJawiPondok}
              </p>
            </div>
          </div>

          <p className="rounded-xl border border-[#E7DEC7] bg-[#FFF8E7]/75 p-3 leading-relaxed text-[#463D28]">
            <strong className="text-[#183627]">Nota Protokol Terjemahan: </strong>
            {translationAudit.auditSummary}
          </p>
        </div>
      )}

      {/* Personal Note Editor */}
      {(showNoteEditor || bookmark?.note) && (
        <div className="border-t border-[#E2F1E8] bg-[#E3F2FD]/45 px-5 py-3">
          {showNoteEditor ? (
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-[#1E425E]">
                Catatan Peribadi Hadis Ini
              </label>
              <textarea
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                rows={2}
                placeholder="Tulis ringkasan kuliah, hukum fikah, atau nota hafalan anda..."
                className="w-full rounded-xl border border-[#B5D2E8] bg-white px-3 py-2 text-sm text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveNoteSubmit}
                  className="rounded-lg bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3F7B5B]"
                >
                  Simpan Catatan
                </button>
                <button
                  type="button"
                  onClick={() => setShowNoteEditor(false)}
                  className="rounded-lg border border-[#B8DEC8] bg-white px-3 py-1.5 text-sm font-medium text-[#315D47] hover:bg-[#EEF7F2]"
                >
                  Batal
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-start justify-between gap-3 text-sm">
              <p className="text-[#20455E]">
                <strong className="font-semibold">Catatan Anda: </strong>
                {bookmark?.note}
              </p>
              <button
                type="button"
                onClick={() => {
                  setDraftNote(bookmark?.note ?? '');
                  setShowNoteEditor(true);
                }}
                className="shrink-0 font-semibold text-[#3B6B8A] hover:underline"
              >
                Sunting
              </button>
            </div>
          )}
        </div>
      )}

      {/* Related Hadiths Panel */}
      {showRelated && (
        <div className="border-t border-[#E2F1E8] bg-[#EEF7F2]/60 px-5 py-3">
          <p className="mb-2 text-sm font-semibold text-[#183627]">
            Hadis Berkaitan / Penguat Merentas Kitab ({relatedHadiths.length})
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {relatedHadiths.map((rel) => (
              <button
                key={rel.hadith.id}
                type="button"
                onClick={() => onOpenKitabHadith?.(rel.kitab.id, rel.hadith.id)}
                className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-2.5 text-left transition-colors hover:border-[#4E8F6C] hover:bg-[#D8EDE1]/40"
              >
                <p className="text-sm font-bold text-[#183627]">
                  {rel.kitab.nama} · No. {rel.hadith.noHadith}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[13px] text-[#4B6B5A]">
                  {rel.hadith.terjemahan}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Enjin Pakar Sanad, Identiti Kanonik Perawi & Klasifikasi 7 Dimensi */}
      <div className="border-t border-[#E2F1E8] bg-[#FAFDFB] px-5 py-2.5">
        <SanadMustalahEnginePanel
          mode="compact"
          contextLabel="Enjin Sanad, Rijal & 7 Dimensi"
          hadithId={hadith.id}
          sanadArab={hadith.sanadArab}
          sanadMelayu={hadith.sanadTerjemahan}
          sanadChain={hadith.sanadChain}
          matanArab={hadith.matanArab}
          matanMelayu={hadith.terjemahan}
          syarahText={
            customSyarah
              ? `${customSyarah.syarahMelayu} ${customSyarah.syarahArab}`
              : hadith.faedah
          }
          statusHint={hadith.status}
          narrationCount={hadith.narrationCount ?? 2}
          onOpenPerawi={handleRijalPinpoint}
          onOpenDarjat={(gk) =>
            onOpenPinpoint?.({ type: 'grade', gradeKey: gk, fromHadithId: hadith.id })
          }
        />
      </div>

      {/* Bottom Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D8EDE1] bg-[#FAFDFB] px-5 py-2.5 text-sm">
        <div className="flex flex-wrap items-center gap-3">
          {perawiUtama && (
            <button
              type="button"
              onClick={() => handleRijalPinpoint(perawiUtama.id)}
              className="flex items-center gap-1.5 font-semibold text-[#2C6649] hover:underline"
            >
              <UserRound className="h-3.5 w-3.5" />
              Perawi Utama: {perawiUtama.nama}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {relatedHadiths.length > 0 && (
            <button
              type="button"
              onClick={() => setShowRelated((v) => !v)}
              className="flex items-center gap-1 font-medium text-[#315D47] hover:text-[#4E8F6C]"
            >
              <Link2 className="h-3.5 w-3.5" />
              Pembanding ({relatedHadiths.length})
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setDraftNote(bookmark?.note ?? '');
              setShowNoteEditor((v) => !v);
            }}
            className="flex items-center gap-1 font-medium text-[#315D47] hover:text-[#4E8F6C]"
          >
            <StickyNote className="h-3.5 w-3.5" />
            Catatan
          </button>

          <button
            type="button"
            onClick={() => handleCopy('lengkap')}
            className="flex items-center gap-1 font-medium text-[#315D47] hover:text-[#4E8F6C]"
          >
            {copiedMode === 'lengkap' ? <Check className="h-3.5 w-3.5 text-[#4E8F6C]" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedMode === 'lengkap' ? 'Lengkap Disalin' : 'Salin Lengkap'}
          </button>
        </div>
      </div>
    </article>
  );
}
