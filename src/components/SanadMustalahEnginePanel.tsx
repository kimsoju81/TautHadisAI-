import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Edit3,
  GitBranch,
  Layers,
  RefreshCw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserRound,
  XCircle,
} from 'lucide-react';
import type { SanadNode } from '../types/hadith';
import type { HadithGradeKey } from '../data/hadithGradingRefData';
import {
  evaluateHadithSanadEngine,
  type HadithSanadEvaluationResult,
  type MustalahAlternativeBookRef,
  type NarratorIdentityStatus,
  type SanadManhaj,
} from '../utils/hadithSanadEngine';

export interface SanadMustalahEnginePanelProps {
  mode?: 'compact' | 'workbench';
  contextLabel?: string;
  hadithId?: string;
  sanadArab?: string;
  sanadMelayu?: string;
  sanadChain?: SanadNode[];
  matanArab?: string;
  matanMelayu?: string;
  syarahText?: string;
  statusHint?: string;
  narrationCount?: number;
  defaultExpanded?: boolean;
  onOpenPerawi?: (rijalId: string) => void;
  onOpenDarjat?: (gradeKey: HadithGradeKey) => void;
  onOpenMustalahBook?: (bookId: MustalahAlternativeBookRef['bookId']) => void;
}

interface WorkbenchPreset {
  id: string;
  label: string;
  summary: string;
  sanadArab: string;
  sanadMelayu: string;
  matanArab: string;
  matanMelayu: string;
  syarahText: string;
  manhaj: SanadManhaj;
  adaQarinahSima: boolean;
  mutabaatCount: number;
  syawahidCount: number;
  narrationCount: number;
}

const WORKBENCH_PRESETS: WorkbenchPreset[] = [
  {
    id: 'waki-disambiguation',
    label: "1. Disambiguasi Waki' bin al-Jarrah vs Waki' bin Hudus",
    summary:
      "Menguji nama tunggal 'Waki'' dalam konteks Ahmad bin Hanbal ← Waki' ← Al-A'masy ← Abu Salih ← Abu Hurairah.",
    sanadArab:
      'حَدَّثَنَا أَحْمَدُ بْنُ حَنْبَلٍ حَدَّثَنَا وَكِيعٌ عَنِ الأَعْمَشِ عَنْ أَبِي صَالِحٍ عَنْ أَبِي هُرَيْرَةَ',
    sanadMelayu:
      "Telah menceritakan kepada kami Ahmad bin Hanbal, telah menceritakan kepada kami Waki', daripada Al-A'masy, daripada Abu Salih, daripada Abu Hurairah r.a.",
    matanArab: 'قَالَ رَسُولُ اللَّهِ ﷺ: مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ',
    matanMelayu:
      'Sabda Rasulullah ﷺ: Sesiapa yang menempuh jalan untuk menuntut ilmu, nescaya Allah memudahkan baginya jalan ke syurga.',
    syarahText:
      'Hadis sahih yang selari dengan prinsip Fiqah Mazhab dan Tauhid tentang keutamaan menuntut ilmu syarak.',
    manhaj: 'LIQA_WAJIB',
    adaQarinahSima: true,
    mutabaatCount: 2,
    syawahidCount: 2,
    narrationCount: 5,
  },
  {
    id: 'kunyah-anti-dup',
    label: '2. Anti-Duplikasi Kunyah (Abu Sufyan · Abu al-Nadr · Abu Hurairah)',
    summary:
      'Menggabungkan kunyah Abu Sufyan (Waki’ bin al-Jarrah), Abu al-Nadr (Salim bin Abi Umayyah), dan Abu Hurairah (Abd al-Rahman bin Sakhr) ke satu entiti kanonik.',
    sanadArab:
      'حَدَّثَنَا ابْنُ أَبِي شَيْبَةَ حَدَّثَنَا أَبُو سُفْيَانَ الرُّؤَاسِيُّ حَدَّثَنَا مَالِكٌ عَنْ أَبِي النَّضْرِ عَنْ عَبْدِ الرَّحْمَنِ بْنِ صَخْرٍ',
    sanadMelayu:
      'Telah menceritakan kepada kami Ibnu Abi Syaibah, telah menceritakan kepada kami Abu Sufyan al-Ru’asi, telah menceritakan kepada kami Imam Malik, daripada Abu al-Nadr, daripada Abd al-Rahman bin Sakhr.',
    matanArab: 'قَالَ رَسُولُ اللَّهِ ﷺ: إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا',
    matanMelayu:
      'Sabda Rasulullah ﷺ: Sesungguhnya Allah itu Maha Baik dan tidak menerima melainkan yang baik.',
    syarahText:
      'Selaras dengan fatwa halal Malaysia, kaedah kitab Jawi pondok, dan fiqah muamalat empat mazhab.',
    manhaj: 'LIQA_WAJIB',
    adaQarinahSima: true,
    mutabaatCount: 1,
    syawahidCount: 1,
    narrationCount: 3,
  },
  {
    id: 'tadlis-manhaj-upgrade',
    label: "3. Ujian Tadlis + Liqa' vs Mu'asarah + Naik Taraf Mutaba'at",
    summary:
      "Menguji 'an daripada Qatadah (mudallis) tanpa qarinah sima' lalu mengaktifkan qarinah/mutaba'at untuk melihat perubahan Daif → Hasan li-Ghairihi.",
    sanadArab: 'حَدَّثَنَا سُفْيَانُ الثَّوْرِيُّ عَنْ قَتَادَةَ عَنْ أَنَسِ بْنِ مَالِكٍ',
    sanadMelayu:
      'Telah menceritakan kepada kami Sufyan al-Thawri, daripada Qatadah, daripada Anas bin Malik r.a.',
    matanArab: 'قَالَ رَسُولُ اللَّهِ ﷺ: يُسِّرُوا وَلَا تُعَسِّرُوا وَبَشِّرُوا وَلَا تُنَفِّرُوا',
    matanMelayu:
      'Sabda Rasulullah ﷺ: Permudahkanlah dan jangan menyusahkan, berilah berita gembira dan jangan menjauhkan.',
    syarahText:
      'Gunakan suis "Ada Tasrih Sima\'" atau tambah Mutaba’at/Syawahid di bawah untuk melihat kesan rumus kepada hukum utama.',
    manhaj: 'LIQA_WAJIB',
    adaQarinahSima: false,
    mutabaatCount: 0,
    syawahidCount: 0,
    narrationCount: 1,
  },
  {
    id: 'malay-only-mudraj',
    label: '4. Semakan Bahasa Melayu Sahaja + Pengesanan Mudraj Syarah',
    summary:
      'Menguji sanad Bahasa Melayu Malaysia sahaja (tanpa teks Arab) serta mengesan sisipan penjelasan perawi (Mudraj) yang tercampur dalam matan.',
    sanadArab: '',
    sanadMelayu:
      'Telah menceritakan kepada kami Imam Al-Bukhari, daripada Imam Ahmad, daripada Waki’ bin al-Jarrah, daripada Hisham bin Urwah, daripada Aisyah r.a.',
    matanArab: '',
    matanMelayu:
      'Sabda Rasulullah ﷺ mengenai penyempurnaan wuduk dan solat fardu — terdapat sisipan penjelasan kata perawi dalam matan mengenai kadar basuhan.',
    syarahText:
      'Peringatan syarah: bahagian hujung lafaz merupakan idraj (sisipan penjelasan perawi yang tercampur dalam matan) dan mesti diasingkan daripada dalil hukum fiqah mazhab.',
    manhaj: 'MUASARAH_DENGAN_IMKAN_LIQA',
    adaQarinahSima: true,
    mutabaatCount: 1,
    syawahidCount: 0,
    narrationCount: 2,
  },
  {
    id: 'kinship-abihi-jaddihi',
    label: "5. Resolusi Kekeluargaan (Abihi · Jaddihi · Langkah A & B)",
    summary:
      "Menguji rujukan kekeluargaan Arab/Melayu ('an abihi 'Ali bin al-Husain & rantaian tanpa nama 'Amr bin Syu'aib 'an abihi 'an jaddihi).",
    sanadArab:
      'حَدَّثَنَا أَبُو خَالِدٍ الْوَاسِطِيُّ عَنْ زَيْدِ بْنِ عَلِيٍّ عَنْ أَبِيهِ عَلِيِّ بْنِ الْحُسَيْنِ زَيْنِ الْعَابِدِينَ عَنْ جَدِّهِ الْحُسَيْنِ بْنِ عَلِيٍّ',
    sanadMelayu:
      "Telah menceritakan kepada kami Abu Khalid al-Wasiti, daripada Zaid bin 'Ali, daripada bapanya 'Ali bin al-Husain Zayn al-'Abidin, daripada datuknya al-Husain bin 'Ali r.a.",
    matanArab: 'قَالَ رَسُولُ اللَّهِ ﷺ: الْأَمْرُ بِالْمَعْرُوفِ وَالنَّهْيُ عَنِ الْمُنْكَرِ قِوَامُ الدِّينِ',
    matanMelayu:
      'Sabda Rasulullah ﷺ: Menyuruh kepada yang makruf dan mencegah daripada yang mungkar adalah tiang seri agama.',
    syarahText:
      'Rantaian keluarga Ahlul Bait diselesaikan mengikut Langkah A & B tanpa sebarang status needs_review yang tidak perlu.',
    manhaj: 'LIQA_WAJIB',
    adaQarinahSima: true,
    mutabaatCount: 1,
    syawahidCount: 1,
    narrationCount: 3,
  },
  {
    id: 'kilahuma-jurayj-asla-story',
    label: "6. Kilahuma · Ibn Jurayj · Abihi (Tawus) · Al-Asla' · Pemisahan Kisah",
    summary:
      "Menguji pemisahan dwi-perawi 'كِلَاهُمَا', tadlis Ibn Jurayj (w. 150 H), 'an abihi (Tawus), pembersihan 'رجل يقال له الأسلع فقال', dan pengasingan watak kisah 'أن رجلا سأل النبي ﷺ'.",
    sanadArab:
      'حَدَّثَنَا يَحْيَى بْنُ يَحْيَى وَقُتَيْبَةُ بْنُ سَعِيدٍ كِلَاهُمَا عَنِ ابْنِ جُرَيْجٍ عَنْ عَبْدِ اللَّهِ بْنِ طَاوُسٍ عَنْ أَبِيهِ عَنْ رَجُلٍ يُقَالُ لَهُ الأَسْلَعُ فَقَالَ وَإِنِّي لَجَالِسٌ بَيْنَهُمَا عَنِ ابْنِ عُمَرَ أَنَّ رَجُلًا سَأَلَ النَّبِيَّ ﷺ',
    sanadMelayu:
      "Telah menceritakan kepada kami Yahya bin Yahya dan Qutaibah bin Sa'id kedua-duanya daripada Ibn Jurayj, daripada Abdullah bin Tawus, daripada bapanya, daripada seorang lelaki dipanggil Al-Asla' lalu berkata sedang aku duduk di antara keduanya, daripada Ibnu Umar bahawa seorang lelaki bertanya kepada Nabi ﷺ.",
    matanArab: 'أَيُّ الْإِسْلَامِ خَيْرٌ؟ قَالَ رَسُولُ اللَّهِ ﷺ: تُطْعِمُ الطَّعَامَ وَتَقْرَأُ السَّلَامَ',
    matanMelayu:
      'Amalan Islam manakah yang paling baik? Sabda Rasulullah ﷺ: Engkau memberi makan dan mengucapkan salam.',
    syarahText:
      'Menguji pemisahan kisah/frasa keadaan daripada perawi sanad, pembetulan token Al-Asla’ bin Syarik, dwi-perawi Kilahuma, serta semakan 5 Kitab Al-Kuna dan 7 Kitab Sirah.',
    manhaj: 'LIQA_WAJIB',
    adaQarinahSima: true,
    mutabaatCount: 2,
    syawahidCount: 1,
    narrationCount: 4,
  },
];

function mapHukumToGradeKey(hukum: HadithSanadEvaluationResult['classification']['hukumUtama']): HadithGradeKey {
  if (hukum === 'Sahih li-Dhatihi' || hukum === 'Sahih li-Ghairihi') return 'Sahih';
  if (hukum === 'Hasan li-Dhatihi' || hukum === 'Hasan li-Ghairihi') return 'Hasan';
  if (hukum === "Maudu'") return 'Maudu';
  return 'Daif';
}

function getHukumBadgeClass(hukum: HadithSanadEvaluationResult['classification']['hukumUtama']): string {
  if (hukum === 'Sahih li-Dhatihi' || hukum === 'Sahih li-Ghairihi') {
    return 'border-[#68A684] bg-[#D8EDE1] text-[#14472C]';
  }
  if (hukum === 'Hasan li-Dhatihi' || hukum === 'Hasan li-Ghairihi') {
    return 'border-[#9DC8B0] bg-[#E8F5EE] text-[#1F563A]';
  }
  if (hukum === "Maudu'" || hukum === "Mardu'") {
    return 'border-[#DFACA4] bg-[#FCECE9] text-[#7A2218]';
  }
  return 'border-[#DFC690] bg-[#FFF6DF] text-[#6E5118]';
}

function getIdentityStatusBadge(
  status: NarratorIdentityStatus,
  canonicalId?: string
): {
  label: string;
  classes: string;
} {
  if (canonicalId === 'rasulullah') {
    return {
      label: 'Rujukan Utama Hadis (Rasulullah ﷺ)',
      classes: 'border-[#68A684] bg-[#D8EDE1] text-[#14472C]',
    };
  }
  if (canonicalId?.startsWith('honorific-')) {
    return {
      label: 'Gelaran Kehormatan · Konteks Sanad',
      classes: 'border-[#89B7D4] bg-[#E8F4FB] text-[#1A4B69]',
    };
  }
  if (status === 'verified') {
    return {
      label: 'Disahkan (verified)',
      classes: 'border-[#7DB596] bg-[#E2F3EA] text-[#14472C]',
    };
  }
  if (status === 'disambiguated') {
    return {
      label: 'Disambiguasi Senama (disambiguated)',
      classes: 'border-[#89B7D4] bg-[#E8F4FB] text-[#1A4B69]',
    };
  }
  if (status === 'partial_record') {
    return {
      label: 'Rekod Separa · Kronologi Tidak Direkodkan (partial_record)',
      classes: 'border-[#A5D3B8] bg-[#EEF7F2] text-[#244B37]',
    };
  }
  return {
    label: 'Perlu Semakan Sebenar (needs_review)',
    classes: 'border-[#DFC690] bg-[#FFF6DF] text-[#6E5118]',
  };
}

export function SanadMustalahEnginePanel({
  mode = 'compact',
  contextLabel,
  hadithId,
  sanadArab = '',
  sanadMelayu = '',
  sanadChain,
  matanArab = '',
  matanMelayu = '',
  syarahText = '',
  statusHint,
  narrationCount = 2,
  defaultExpanded = false,
  onOpenPerawi,
  onOpenDarjat,
  onOpenMustalahBook,
}: SanadMustalahEnginePanelProps) {
  const isWorkbench = mode === 'workbench';
  const [expanded, setExpanded] = useState(isWorkbench || defaultExpanded);
  const [showLiveEditor, setShowLiveEditor] = useState(isWorkbench);
  const [activePresetId, setActivePresetId] = useState<string>(WORKBENCH_PRESETS[0].id);

  // Dynamic editable inputs (initialised from props in compact mode, or preset 1 in workbench mode)
  const [manhaj, setManhaj] = useState<SanadManhaj>(
    isWorkbench ? WORKBENCH_PRESETS[0].manhaj : 'LIQA_WAJIB'
  );
  const [adaQarinahSima, setAdaQarinahSima] = useState<boolean>(
    isWorkbench ? WORKBENCH_PRESETS[0].adaQarinahSima : true
  );
  const [mutabaatCount, setMutabaatCount] = useState<number>(
    isWorkbench ? WORKBENCH_PRESETS[0].mutabaatCount : 0
  );
  const [syawahidCount, setSyawahidCount] = useState<number>(
    isWorkbench ? WORKBENCH_PRESETS[0].syawahidCount : 0
  );
  const [draftNarrationCount, setDraftNarrationCount] = useState<number>(
    isWorkbench ? WORKBENCH_PRESETS[0].narrationCount : narrationCount
  );

  // Optional live text overrides for dynamic re-evaluation (Bahagian 4)
  const [editedSanadArab, setEditedSanadArab] = useState<string | null>(
    isWorkbench ? WORKBENCH_PRESETS[0].sanadArab : null
  );
  const [editedSanadMelayu, setEditedSanadMelayu] = useState<string | null>(
    isWorkbench ? WORKBENCH_PRESETS[0].sanadMelayu : null
  );
  const [editedMatanArab, setEditedMatanArab] = useState<string | null>(
    isWorkbench ? WORKBENCH_PRESETS[0].matanArab : null
  );
  const [editedMatanMelayu, setEditedMatanMelayu] = useState<string | null>(
    isWorkbench ? WORKBENCH_PRESETS[0].matanMelayu : null
  );
  const [editedSyarahText, setEditedSyarahText] = useState<string | null>(
    isWorkbench ? WORKBENCH_PRESETS[0].syarahText : null
  );

  const effectiveSanadArab = editedSanadArab !== null ? editedSanadArab : sanadArab;
  const effectiveSanadMelayu = editedSanadMelayu !== null ? editedSanadMelayu : sanadMelayu;
  const effectiveMatanArab = editedMatanArab !== null ? editedMatanArab : matanArab;
  const effectiveMatanMelayu = editedMatanMelayu !== null ? editedMatanMelayu : matanMelayu;
  const effectiveSyarahText = editedSyarahText !== null ? editedSyarahText : syarahText;

  const hasCustomTextEdits =
    !isWorkbench &&
    (editedSanadArab !== null ||
      editedSanadMelayu !== null ||
      editedMatanArab !== null ||
      editedMatanMelayu !== null ||
      editedSyarahText !== null);

  const shouldEvaluate = isWorkbench || expanded;

  const evaluation = useMemo(() => {
    if (!shouldEvaluate) return null;
    return evaluateHadithSanadEngine({
      id: hadithId,
      sanadArab: effectiveSanadArab,
      sanadMelayu: effectiveSanadMelayu,
      // Use structured sanadChain only when user has NOT manually rewritten sanad text
      sanadChain:
        !isWorkbench && editedSanadArab === null && editedSanadMelayu === null
          ? sanadChain
          : undefined,
      matanArab: effectiveMatanArab,
      matanMelayu: effectiveMatanMelayu,
      syarahText: effectiveSyarahText,
      statusHint: isWorkbench ? undefined : statusHint,
      narrationCount: draftNarrationCount,
      mutabaatCount,
      syawahidCount,
      manhaj,
      adaQarinahSima,
    });
  }, [
    shouldEvaluate,
    hadithId,
    effectiveSanadArab,
    effectiveSanadMelayu,
    isWorkbench,
    editedSanadArab,
    editedSanadMelayu,
    sanadChain,
    effectiveMatanArab,
    effectiveMatanMelayu,
    effectiveSyarahText,
    statusHint,
    draftNarrationCount,
    mutabaatCount,
    syawahidCount,
    manhaj,
    adaQarinahSima,
  ]);

  const applyPreset = (preset: WorkbenchPreset) => {
    setActivePresetId(preset.id);
    setEditedSanadArab(preset.sanadArab);
    setEditedSanadMelayu(preset.sanadMelayu);
    setEditedMatanArab(preset.matanArab);
    setEditedMatanMelayu(preset.matanMelayu);
    setEditedSyarahText(preset.syarahText);
    setManhaj(preset.manhaj);
    setAdaQarinahSima(preset.adaQarinahSima);
    setMutabaatCount(preset.mutabaatCount);
    setSyawahidCount(preset.syawahidCount);
    setDraftNarrationCount(preset.narrationCount);
  };

  const handleResetEdits = () => {
    setEditedSanadArab(null);
    setEditedSanadMelayu(null);
    setEditedMatanArab(null);
    setEditedMatanMelayu(null);
    setEditedSyarahText(null);
    setManhaj('LIQA_WAJIB');
    setAdaQarinahSima(true);
    setMutabaatCount(0);
    setSyawahidCount(0);
    setDraftNarrationCount(narrationCount);
  };

  const classification = evaluation?.classification ?? null;
  const quickStatusGrade = useMemo(() => {
    const raw = (statusHint ?? '').trim();
    if (!raw) return 'Klasifikasi 7 Dimensi';
    return raw;
  }, [statusHint]);

  return (
    <div
      className={`rounded-xl border ${
        isWorkbench
          ? 'border-[#9CCBB0] bg-[#FAFDFB] p-4 shadow-[0_6px_22px_-16px_rgba(24,54,39,0.22)] sm:p-5'
          : 'mt-2.5 border-[#C6E4D2] bg-[#F4FAF7]/90 p-2.5'
      } text-[13px]`}
    >
      {/* Header / Compact 7-Dimension Standard Classification Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-[#183627] px-2 py-0.5 text-xs font-bold text-white">
            <GitBranch className="h-3 w-3 text-[#9CE0B9]" />
            {isWorkbench
              ? 'Enjin Pakar Sanad, Rijal & Mustalah (7 Dimensi)'
              : contextLabel ?? 'Enjin Sanad & 7 Dimensi'}
          </span>

          {classification && evaluation ? (
            <>
              {/* Dimensi 1: Hukum Utama */}
              <button
                type="button"
                onClick={() => onOpenDarjat?.(mapHukumToGradeKey(classification.hukumUtama))}
                className={`rounded-md border px-2 py-0.5 text-xs font-bold transition-colors ${getHukumBadgeClass(
                  classification.hukumUtama
                )}`}
                title="Hukum Utama berdasarkan rumus penilaian sanad & perawi"
              >
                {classification.hukumUtama}
              </button>

              {/* Dimensi 2: Kategori Penerimaan */}
              <span
                className={`rounded-md border px-1.5 py-0.5 text-xs font-bold ${
                  classification.kategoriPenerimaan === 'Maqbul'
                    ? 'border-[#7DB596] bg-[#E2F3EA] text-[#14472C]'
                    : 'border-[#DFACA4] bg-[#FCECE9] text-[#7A2218]'
                }`}
              >
                {classification.kategoriPenerimaan}
              </span>

              {/* Dimensi 3 & 4: Bilangan Jalur & Cabang Ahad */}
              <span className="rounded-md border border-[#C8E6D5] bg-white px-1.5 py-0.5 text-xs font-semibold text-[#244B37]">
                {classification.bilanganJalur}
                {classification.cabangAhad ? ` · ${classification.cabangAhad}` : ''}
              </span>

              {/* Dimensi 5: Sandaran */}
              <span className="rounded-md border border-[#C8E6D5] bg-white px-1.5 py-0.5 text-xs font-semibold text-[#244B37]">
                {classification.sandaran}
              </span>

              {/* Dimensi 6: Ketersambungan Sanad */}
              <span
                className={`rounded-md border px-1.5 py-0.5 text-xs font-bold ${
                  classification.ketersambunganSanad === 'Muttasil'
                    ? 'border-[#8CC3A4] bg-[#EEF7F2] text-[#1F563A]'
                    : 'border-[#DFC690] bg-[#FFF6DF] text-[#6E5118]'
                }`}
              >
                {classification.ketersambunganSanad}
              </span>

              {/* Dimensi 7: Sifat atau 'Illat */}
              {classification.sifatAtauIllat.map((illat) => (
                <span
                  key={illat}
                  className="rounded-md border border-[#DFACA4] bg-[#FCECE9] px-1.5 py-0.5 text-xs font-bold text-[#7A2218]"
                >
                  {illat}
                </span>
              ))}

              {/* Anti-duplikasi Kunyah / Disambiguasi indicators */}
              {evaluation.deduplicatedKunyahCount > 0 && (
                <span className="rounded-md border border-[#89B7D4] bg-[#E8F4FB] px-1.5 py-0.5 text-xs font-semibold text-[#1A4B69]">
                  Anti-Duplikasi Kunyah ({evaluation.deduplicatedKunyahCount})
                </span>
              )}
              {evaluation.disambiguatedCount > 0 && (
                <span className="rounded-md border border-[#89B7D4] bg-[#E8F4FB] px-1.5 py-0.5 text-xs font-semibold text-[#1A4B69]">
                  Disambiguasi Senama ({evaluation.disambiguatedCount})
                </span>
              )}
              {evaluation.partialRecordCount > 0 && (
                <span className="rounded-md border border-[#A5D3B8] bg-[#EEF7F2] px-1.5 py-0.5 text-xs font-semibold text-[#244B37]">
                  Rekod Separa ({evaluation.partialRecordCount})
                </span>
              )}
              {evaluation.needsReviewCount > 0 && (
                <span className="rounded-md border border-[#DFC690] bg-[#FFF6DF] px-1.5 py-0.5 text-xs font-semibold text-[#6E5118]">
                  Semakan Sebenar ({evaluation.needsReviewCount})
                </span>
              )}

              {/* Bilingual Sanad Indicator (Bahagian 5) */}
              <span className="rounded-md border border-[#D8EDE1] bg-[#EEF7F2] px-1.5 py-0.5 text-xs font-medium text-[#355A47]">
                Semakan: {evaluation.bahasaSemakanSanad}
              </span>
            </>
          ) : (
            <>
              <span className="rounded-md border border-[#C8E6D5] bg-white px-2 py-0.5 text-xs font-bold text-[#244B37]">
                {quickStatusGrade}
              </span>
              {sanadChain && sanadChain.length > 0 && (
                <span className="rounded-md border border-[#D8EDE1] bg-[#EEF7F2] px-1.5 py-0.5 text-xs font-medium text-[#355A47]">
                  {sanadChain.length} Tabaqat Sanad
                </span>
              )}
            </>
          )}
        </div>

        {!isWorkbench && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#A5D3B8] bg-white px-2.5 py-1 text-xs font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
          >
            <Scale className="h-3 w-3 text-[#4E8F6C]" />
            <span>{expanded ? 'Tutup Enjin Sanad' : 'Bedah Sanad & Mustalah'}</span>
            {expanded ? (
              <ChevronUp className="h-3 w-3 text-[#4E8F6C]" />
            ) : (
              <ChevronDown className="h-3 w-3 text-[#4E8F6C]" />
            )}
          </button>
        )}
      </div>

      {/* Expanded Full Algorithmic Engine View */}
      {expanded && evaluation && classification && (
        <div className="mt-3 space-y-3 border-t border-[#D8EDE1] pt-3">
          {/* Workbench Presets (Only in Workbench Mode) */}
          {isWorkbench && (
            <div className="space-y-2 rounded-xl border border-[#C6E4D2] bg-[#EEF7F2]/80 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#183627]">
                  Senario Ujian Pantas Enjin Ilmu Hadith (Resolusi Perawi, Sanad, Tadlis &amp; Mudraj):
                </p>
                <span className="text-xs font-semibold text-[#315D47]">
                  Klik mana-mana senario atau sunting teks Arab/BM secara langsung
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2">
                {WORKBENCH_PRESETS.map((preset) => {
                  const isSelected = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`rounded-lg border px-2.5 py-2 text-left transition-colors ${
                        isSelected
                          ? 'border-[#387556] bg-[#4E8F6C] text-white'
                          : 'border-[#C6E4D2] bg-white text-[#183627] hover:bg-[#D8EDE1]/60'
                      }`}
                    >
                      <p className="text-[13px] font-bold">{preset.label}</p>
                      <p
                        className={`mt-0.5 text-xs leading-snug ${
                          isSelected ? 'text-[#EBF7F0]' : 'text-[#4B6B5A]'
                        }`}
                      >
                        {preset.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Control Bar: Manhaj Switch (Al-Bukhari vs Muslim) + Sima' Qarinah + Mutaba'at/Syawahid + Dynamic Editor Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D8EDE1] bg-white p-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#183627]">Manhaj Sanad:</span>
              <div className="inline-flex rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] p-0.5">
                <button
                  type="button"
                  onClick={() => setManhaj('LIQA_WAJIB')}
                  className={`rounded-md px-2 py-0.5 text-xs font-bold transition-colors ${
                    manhaj === 'LIQA_WAJIB'
                      ? 'bg-[#4E8F6C] text-white'
                      : 'text-[#244B37] hover:bg-[#D8EDE1]'
                  }`}
                >
                  Liqa’ Wajib (Al-Bukhari)
                </button>
                <button
                  type="button"
                  onClick={() => setManhaj('MUASARAH_DENGAN_IMKAN_LIQA')}
                  className={`rounded-md px-2 py-0.5 text-xs font-bold transition-colors ${
                    manhaj === 'MUASARAH_DENGAN_IMKAN_LIQA'
                      ? 'bg-[#4E8F6C] text-white'
                      : 'text-[#244B37] hover:bg-[#D8EDE1]'
                  }`}
                >
                  Mu’asarah + Imkan Liqa’ (Muslim)
                </button>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D8EDE1] bg-[#FAFDFB] px-2 py-1 text-xs font-semibold text-[#183627]">
                <input
                  type="checkbox"
                  checked={adaQarinahSima}
                  onChange={(e) => setAdaQarinahSima(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#4E8F6C]"
                />
                Ada Tasrih Sima’ / Qarinah Sahih
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1 text-xs font-semibold text-[#244B37]">
                Mutaba’at:
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={mutabaatCount}
                  onChange={(e) => setMutabaatCount(Math.max(0, Number(e.target.value) || 0))}
                  className="w-12 rounded-md border border-[#B8DEC8] bg-[#FAFDFB] px-1.5 py-0.5 text-center text-xs font-bold text-[#183627]"
                />
              </label>
              <label className="inline-flex items-center gap-1 text-xs font-semibold text-[#244B37]">
                Syawahid:
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={syawahidCount}
                  onChange={(e) => setSyawahidCount(Math.max(0, Number(e.target.value) || 0))}
                  className="w-12 rounded-md border border-[#B8DEC8] bg-[#FAFDFB] px-1.5 py-0.5 text-center text-xs font-bold text-[#183627]"
                />
              </label>

              {!isWorkbench && (
                <button
                  type="button"
                  onClick={() => setShowLiveEditor((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#A5D3B8] bg-[#EEF7F2] px-2 py-1 text-xs font-bold text-[#183627] hover:bg-[#D8EDE1]"
                >
                  <Edit3 className="h-3 w-3 text-[#4E8F6C]" />
                  {showLiveEditor ? 'Tutup Suntingan Dinamik' : 'Sunting Sanad / Matan / Syarah'}
                </button>
              )}

              {hasCustomTextEdits && (
                <button
                  type="button"
                  onClick={handleResetEdits}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DFC690] bg-[#FFF8E7] px-2 py-1 text-xs font-bold text-[#6E5118] hover:bg-[#F9ECCB]"
                >
                  <RefreshCw className="h-3 w-3" />
                  Set Semula
                </button>
              )}
            </div>
          </div>

          {/* Dynamic Live Editor (Bahagian 4 & 5: supports Arabic-only, Malay-only, or Bilingual) */}
          {showLiveEditor && (
            <div className="space-y-2.5 rounded-xl border border-[#9CCBB0] bg-white p-3">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <p className="text-[13px] font-bold text-[#183627]">
                  Suntingan Dinamik Sanad, Matan &amp; Syarah (Penilaian Semula Automatik Dwibahasa Arab / Bahasa Melayu Malaysia)
                </p>
                <span className="text-xs font-semibold text-[#4E8F6C]">
                  Boleh isi Bahasa Arab sahaja, Bahasa Melayu sahaja, atau kedua-duanya
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#244B37]">
                    Sanad Bahasa Arab (Pilihan jika belum ada terjemahan BM)
                  </label>
                  <textarea
                    rows={2}
                    dir="rtl"
                    value={effectiveSanadArab}
                    onChange={(e) => setEditedSanadArab(e.target.value)}
                    placeholder="Contoh: حَدَّثَنَا أَحْمَدُ بْنُ حَنْبَلٍ حَدَّثَنَا وَكِيعٌ عَنِ الأَعْمَشِ..."
                    className="font-arabic w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] p-2 text-right text-base text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#244B37]">
                    Sanad Bahasa Melayu Malaysia (Pilihan jika tiada teks Arab)
                  </label>
                  <textarea
                    rows={2}
                    value={effectiveSanadMelayu}
                    onChange={(e) => setEditedSanadMelayu(e.target.value)}
                    placeholder="Contoh: Telah menceritakan kepada kami Ahmad bin Hanbal, daripada Waki', daripada Al-A'masy..."
                    className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] p-2 text-[13px] text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#244B37]">
                    Matan Hadis (Arab / Bahasa Melayu)
                  </label>
                  <textarea
                    rows={2}
                    value={effectiveMatanMelayu || effectiveMatanArab}
                    onChange={(e) => setEditedMatanMelayu(e.target.value)}
                    placeholder="Masukkan matan hadis untuk semakan sandaran (Marfu'/Mauquf/Maqtu'/Qudsi) & Mudraj..."
                    className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] p-2 text-[13px] text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#244B37]">
                    Syarah / Nota Rujukan (Semak Penyelarasan &amp; Sisipan Mudraj)
                  </label>
                  <textarea
                    rows={2}
                    value={effectiveSyarahText}
                    onChange={(e) => setEditedSyarahText(e.target.value)}
                    placeholder="Tambah huraian Fiqah, Tauhid, Al-Quran, Kitab Jawi, atau catatan idraj/mudraj..."
                    className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] p-2 text-[13px] text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* BAHAGIAN 1: Resolusi Identiti Kanonik Perawi & Anti-Duplikasi Kunyah */}
          <div className="space-y-2 rounded-xl border border-[#D8EDE1] bg-white p-3">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#183627]">
                <UserCheck className="h-3.5 w-3.5 text-[#4E8F6C]" />
                Bahagian 1 · Resolusi Identiti Kanonik Perawi &amp; Anti-Duplikasi Kunyah ({evaluation.resolvedNarrators.length} Perawi)
              </p>
              <span className="text-xs font-medium text-[#4B6B5A]">
                Klik nama perawi untuk profil Jarh wa Ta’dil &amp; Rijal
              </span>
            </div>

            {evaluation.resolvedNarrators.length === 0 ? (
              <p className="rounded-lg border border-[#E7DEC7] bg-[#FFF8E7] px-2.5 py-2 text-[12.5px] text-[#6F5B2D]">
                Tiada rantaian sanad eksplisit ditemui dalam petikan ini; hukum dinilai daripada petunjuk status &amp; matan (rujuk editor dinamik di atas untuk menguji rantaian sanad Arab/BM).
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                {evaluation.resolvedNarrators.map((nar, idx) => {
                  const idBadge = getIdentityStatusBadge(
                    nar.identity_status,
                    nar.canonical_narrator_id
                  );
                  const isNonClickableHonorific =
                    nar.canonical_narrator_id === 'honorific-doa-non-narrator';
                  return (
                    <div
                      key={`${nar.canonical_narrator_id}-${idx}`}
                      className="rounded-lg border border-[#D8EDE1] bg-[#FAFDFB] p-2.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-1.5">
                        <div>
                          {isNonClickableHonorific ? (
                            <span className="inline-flex items-center gap-1 text-left text-[13px] font-bold text-[#183627]">
                              <UserRound className="h-3 w-3 text-[#4E8F6C]" />
                              {idx + 1}. {nar.profile.nasab}
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                onOpenPerawi?.(nar.profile.rijalModuleId ?? nar.canonical_narrator_id)
                              }
                              className="inline-flex items-center gap-1 text-left text-[13px] font-bold text-[#183627] hover:text-[#246644] hover:underline"
                            >
                              <UserRound className="h-3 w-3 text-[#4E8F6C]" />
                              {idx + 1}. {nar.profile.nasab}
                            </button>
                          )}
                          <p className="font-arabic text-base font-semibold text-[#2F684B]" dir="rtl">
                            {nar.profile.namaArab}
                          </p>
                        </div>
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[9.5px] font-bold ${idBadge.classes}`}
                        >
                          {idBadge.label}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap gap-1 text-xs text-[#355A47]">
                        <span className="rounded bg-[#EEF7F2] px-1.5 py-0.5 font-semibold">
                          ID: {nar.canonical_narrator_id}
                        </span>
                        <span className="rounded bg-[#EEF7F2] px-1.5 py-0.5">
                          Kunyah: <strong>{nar.profile.kunyah}</strong>
                        </span>
                        <span className="rounded bg-[#EEF7F2] px-1.5 py-0.5">
                          {nar.canonical_narrator_id === 'rasulullah'
                            ? '53 SH – 11 H (Rujukan Utama)'
                            : nar.profile.statusKelengkapanMedan
                            ? `Lahir: ${
                                nar.profile.tahunLahirRecorded !== null &&
                                nar.profile.tahunLahirRecorded !== undefined
                                  ? nar.profile.tahunLahirRecorded
                                  : 'tidak_direkodkan'
                              } · Wafat: ${
                                nar.profile.tahunWafatRecorded !== null &&
                                nar.profile.tahunWafatRecorded !== undefined
                                  ? nar.profile.tahunWafatRecorded
                                  : 'tidak_direkodkan'
                              }`
                            : nar.profile.birth_year_hijri > 0
                            ? `${nar.profile.birth_year_hijri}–${nar.profile.death_year_hijri} H`
                            : `Wafat ${nar.profile.death_year_hijri} H`}
                        </span>
                        <span className="rounded bg-[#EEF7F2] px-1.5 py-0.5">
                          {nar.profile.tabaqahLabel}
                        </span>
                        <span className="rounded bg-white px-1.5 py-0.5 font-semibold text-[#246644]">
                          Sighah: {nar.sighah_ada}
                        </span>
                        {nar.profile.is_mudallis && (
                          <span className="rounded bg-[#FFF6DF] px-1.5 py-0.5 font-bold text-[#6E5118]">
                            Mudallis ({nar.profile.tadlis_level})
                          </span>
                        )}
                        {nar.kinshipRelation && (
                          <span className="rounded border border-[#89B7D4] bg-[#E8F4FB] px-1.5 py-0.5 font-bold text-[#1A4B69]">
                            Nasab: {nar.kinshipRelation} ({nar.kinshipResolvedVia === 'explicit_name' ? 'Langkah A' : 'Langkah B'})
                          </span>
                        )}
                        {nar.splitFromDual && (
                          <span className="rounded border border-[#96C7AC] bg-[#E2F3EA] px-1.5 py-0.5 font-bold text-[#14472C]">
                            Pecahan {nar.splitFromDual === 'kilahuma' ? 'كِلَاهُمَا (Kilahuma)' : 'Dwi-Perawi'}
                          </span>
                        )}
                        {nar.tahun_wafat_status && (
                          <span
                            className={`rounded border px-1.5 py-0.5 font-semibold ${
                              nar.tahun_wafat_status === 'dianggar_ikut_kaedah_rijal_dan_darjat_hadis'
                                ? 'border-[#E6D4A7] bg-[#FFF8E7] text-[#6E5118]'
                                : 'border-[#B8DEC8] bg-[#EEF7F2] text-[#184830]'
                            }`}
                          >
                            Wafat: {nar.tahun_wafat_status === 'direkodkan_4_kitab_rijal'
                              ? '4 Kitab Rijal'
                              : nar.tahun_wafat_status === 'direkodkan_5_kitab_kuna'
                              ? '5 Kitab Kuna'
                              : 'Anggaran Rijal + Darjat Hadis'}
                          </span>
                        )}
                      </div>

                      {nar.kunaSyncBooks && nar.kunaSyncBooks.length > 0 && (
                        <p className="mt-1 text-[9.5px] text-[#2C5A43]">
                          <strong>Sync 5 Kitab Kuna:</strong> {nar.kunaSyncBooks.slice(0, 3).join(' · ')}
                        </p>
                      )}
                      {nar.sumber_tahun_wafat && (
                        <p className="mt-0.5 text-[9.5px] text-[#4B6B5A]">
                          <strong>Sumber Wafat (9 Kitab):</strong> {nar.sumber_tahun_wafat}
                        </p>
                      )}

                      <p className="mt-1.5 text-xs leading-relaxed text-[#4B6B5A]">
                        {nar.disambiguationNote}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pemisahan Frasa Cerita / Watak Kisah & Pembetulan Token Salah Segmentasi */}
            {evaluation.separatedNarrativeClauses.length > 0 && (
              <div className="mt-2 space-y-1.5 rounded-lg border border-[#C6E4D2] bg-[#F4FAF7] p-2.5">
                <p className="text-[12.5px] font-bold text-[#183627]">
                  Pemisahan Cerita / Frasa Keadaan &amp; Pembetulan Segmentasi Sanad ({evaluation.separatedNarrativeClauses.length}):
                </p>
                <div className="space-y-1">
                  {evaluation.separatedNarrativeClauses.map((clause, cIdx) => (
                    <div
                      key={`sep-clause-${cIdx}`}
                      className="rounded-md border border-[#D8EDE1] bg-white px-2 py-1.5 text-xs"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${
                            clause.isStoryParticipant
                              ? 'bg-[#E8F4FB] text-[#1A4B69]'
                              : 'bg-[#EEF7F2] text-[#184830]'
                          }`}
                        >
                          {clause.isStoryParticipant ? 'Watak Kisah Matan (Bukan Perawi)' : 'Frasa Naratif / Awalan Diasingkan'}
                        </span>
                        <span className="font-semibold text-[#183627]">“{clause.rawClause}”</span>
                        {clause.cleanedNarrator && (
                          <span className="font-bold text-[#246644]">
                            → Perawi Bersih: {clause.cleanedNarrator}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[#4B6B5A]">{clause.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* BAHAGIAN 2: Penilaian Pasangan (Murid ← Guru) & Rumus Status Hadis */}
          {evaluation.pairs.length > 0 && (
            <div className="space-y-2 rounded-xl border border-[#D8EDE1] bg-white p-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#183627]">
                  <Layers className="h-3.5 w-3.5 text-[#4E8F6C]" />
                  Bahagian 2 · Penilaian Pasangan Sanad (Murid ← Guru) ·{' '}
                  <span
                    className={
                      evaluation.sanad_bersambung ? 'text-[#1E6B42]' : 'text-[#8C3B1F]'
                    }
                  >
                    sanad_bersambung = {evaluation.sanad_bersambung ? 'TRUE' : 'FALSE'}
                  </span>
                </p>
                <span className="text-xs font-semibold text-[#4B6B5A]">
                  Manhaj aktif: {evaluation.manhaj}
                </span>
              </div>

              <div className="space-y-1.5">
                {evaluation.pairs.map((pair) => (
                  <div
                    key={`pair-${pair.index}`}
                    className={`rounded-lg border p-2 ${
                      pair.bersambung_pasangan
                        ? 'border-[#C8E6D5] bg-[#F4FAF7]'
                        : 'border-[#E6C5BF] bg-[#FEF4F3]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5 font-bold text-[#183627]">
                        <span>{pair.murid.profile.nasab}</span>
                        <ArrowRight className="h-3 w-3 text-[#4E8F6C]" />
                        <span className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-[#246644]">
                          {pair.sighah_ada}
                        </span>
                        <ArrowRight className="h-3 w-3 text-[#4E8F6C]" />
                        <span>{pair.guru.profile.nasab}</span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${
                          pair.bersambung_pasangan
                            ? 'bg-[#D8EDE1] text-[#14472C]'
                            : 'bg-[#FCE4DF] text-[#7A2218]'
                        }`}
                      >
                        {pair.bersambung_pasangan ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <XCircle className="h-3 w-3" />
                        )}
                        {pair.bersambung_pasangan ? 'BERSAMBUNG (TRUE)' : 'TERPUTUS (FALSE)'}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-2 text-xs text-[#355A47]">
                      <span>
                        Umur murid ketika guru wafat: <strong>{pair.umurMuridKetikaGuruWafat} thn</strong> (had ≥{' '}
                        {pair.hadUmurTahsih} thn)
                      </span>
                      <span>·</span>
                      <span>Mu’asarah: {pair.sezaman_muasarah ? 'Ya' : 'Tidak'}</span>
                      <span>·</span>
                      <span>Liqa’ Terbukti: {pair.ada_bukti_liqa ? 'Ya' : 'Tidak'}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#244B37]">
                      {pair.sebabKeputusan}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BAHAGIAN 3 & 4: Klasifikasi 7 Dimensi Piawai + Penyelarasan Syarah & Mudraj */}
          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
            <div className="space-y-2 rounded-xl border border-[#D8EDE1] bg-white p-3">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#183627]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#4E8F6C]" />
                Bahagian 3 · Ringkasan 7 Dimensi Klasifikasi Piawai
              </p>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <div className="rounded-lg border border-[#E2F1E8] bg-[#FAFDFB] p-1.5">
                  <span className="text-[#527462]">1. Hukum Utama:</span>
                  <p className="font-bold text-[#183627]">{classification.hukumUtama}</p>
                </div>
                <div className="rounded-lg border border-[#E2F1E8] bg-[#FAFDFB] p-1.5">
                  <span className="text-[#527462]">2. Penerimaan:</span>
                  <p className="font-bold text-[#183627]">{classification.kategoriPenerimaan}</p>
                </div>
                <div className="rounded-lg border border-[#E2F1E8] bg-[#FAFDFB] p-1.5">
                  <span className="text-[#527462]">3–4. Jalur &amp; Ahad:</span>
                  <p className="font-bold text-[#183627]">
                    {classification.bilanganJalur}
                    {classification.cabangAhad ? ` (${classification.cabangAhad})` : ''}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E2F1E8] bg-[#FAFDFB] p-1.5">
                  <span className="text-[#527462]">5. Sandaran:</span>
                  <p className="font-bold text-[#183627]">{classification.sandaran}</p>
                </div>
                <div className="rounded-lg border border-[#E2F1E8] bg-[#FAFDFB] p-1.5">
                  <span className="text-[#527462]">6. Ketersambungan:</span>
                  <p className="font-bold text-[#183627]">{classification.ketersambunganSanad}</p>
                </div>
                <div className="rounded-lg border border-[#E2F1E8] bg-[#FAFDFB] p-1.5">
                  <span className="text-[#527462]">7. Sifat / ‘Illat:</span>
                  <p className="font-bold text-[#183627]">
                    {classification.sifatAtauIllat.length > 0
                      ? classification.sifatAtauIllat.join(', ')
                      : 'Tiada kecacatan dikesan'}
                  </p>
                </div>
              </div>
              <p className="rounded-lg border border-[#D8EDE1] bg-[#EEF7F2]/80 p-2 text-[12.5px] leading-relaxed text-[#183627]">
                <strong>Rumus Keputusan: </strong>
                {evaluation.sebabHukumRingkas}
              </p>
            </div>

            {/* Bahagian 4: Penyelarasan Syarah & Pengesanan Mudraj */}
            <div className="space-y-2 rounded-xl border border-[#D8EDE1] bg-white p-3">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#183627]">
                {evaluation.syarahSync.mudrajDetected ? (
                  <ShieldAlert className="h-3.5 w-3.5 text-[#9B352A]" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 text-[#4E8F6C]" />
                )}
                Bahagian 4 · Penyelarasan Syarah, Dalil &amp; Semakan Mudraj
              </p>

              {evaluation.syarahSync.mudrajDetected && (
                <div className="flex items-start gap-1.5 rounded-lg border border-[#E6C5BF] bg-[#FEF4F3] p-2 text-[12.5px] text-[#7A2218]">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <strong>Pengesanan Mudraj Aktif:</strong> Unsur sisipan penjelasan perawi atau syarah dikesan dalam matan — sila asingkan lafaz syarah daripada sabda asal Nabi ﷺ.
                  </span>
                </div>
              )}

              <p className="text-[12.5px] leading-relaxed text-[#244B37]">
                {evaluation.syarahSync.ringkasanPenyelarasan}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {evaluation.syarahSync.bidangDisegerakkan.map((b) => (
                  <span
                    key={b}
                    className="rounded-md border border-[#C6E4D2] bg-[#F4FAF7] px-2 py-0.5 text-xs font-semibold text-[#244B37]"
                  >
                    ✓ {b}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* BAHAGIAN 1B: Penyelarasan 7 Kitab Sirah, Tabaqat & Tarikh */}
          {evaluation.sirahTabaqatRefs.length > 0 && (
            <div className="space-y-2 rounded-xl border border-[#D8EDE1] bg-white p-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#183627]">
                  <BookOpen className="h-3.5 w-3.5 text-[#4E8F6C]" />
                  Bahagian 1B · Penyelarasan 7 Kitab Sirah, Tabaqat &amp; Tarikh
                </p>
                <span className="text-xs font-semibold text-[#315D47]">
                  Sync 5 Kitab Kuna ({evaluation.kunaSyncedCount}) · Pecahan Kilahuma ({evaluation.kilahumaSplitCount})
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                {evaluation.sirahTabaqatRefs.map((sRef) => (
                  <div
                    key={sRef.bookId}
                    className="rounded-lg border border-[#E2F1E8] bg-[#FAFDFB] p-2 text-xs"
                  >
                    <p className="font-bold text-[#183627]">
                      {sRef.judulRingkas}{' '}
                      <span className="font-medium text-[#4E8F6C]">({sRef.pengarangWafat})</span>
                    </p>
                    <p className="mt-0.5 leading-snug text-[#4B6B5A]">{sRef.kaitanKonteks}</p>
                  </div>
                ))}
              </div>
              <p className="rounded-lg border border-[#E7DEC7] bg-[#FFF8E7]/75 px-2.5 py-1.5 text-xs text-[#6F5B2D]">
                <strong>Sempadan Metodologi: </strong>
                {evaluation.sirahMethodNote}
              </p>
            </div>
          )}

          {/* BAHAGIAN 5: Rujukan 5 Kitab Mustalah al-Hadith sebagai Jalur Alternatif */}
          <div className="space-y-2 rounded-xl border border-[#C6E4D2] bg-[#EEF7F2]/75 p-3">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#183627]">
                <BookOpen className="h-3.5 w-3.5 text-[#4E8F6C]" />
                Bahagian 5 · Rujukan Alternatif 5 Kitab Induk Mustalah al-Hadith (Modul Darjat Hadis)
              </p>
              <span className="text-xs font-semibold text-[#315D47]">
                Bahasa Melayu Malaysia · Dwibahasa Arab/BM
              </span>
            </div>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 xl:grid-cols-5">
              {evaluation.kitabMustalahAlternatif.map((bookRef) => (
                <button
                  key={bookRef.bookId}
                  type="button"
                  onClick={() => {
                    if (onOpenMustalahBook) {
                      onOpenMustalahBook(bookRef.bookId);
                    } else if (onOpenDarjat) {
                      onOpenDarjat(mapHukumToGradeKey(classification.hukumUtama));
                    }
                  }}
                  className="flex flex-col justify-between rounded-lg border border-[#B8DEC8] bg-white p-2 text-left transition-colors hover:border-[#4E8F6C] hover:bg-[#D8EDE1]/50"
                >
                  <div>
                    <p className="text-[12.5px] font-bold text-[#183627]">{bookRef.judulRingkas}</p>
                    <p className="mt-0.5 text-[9.5px] font-medium text-[#4E8F6C]">{bookRef.edisi}</p>
                  </div>
                  <p className="mt-1.5 text-[9.5px] leading-snug text-[#355A47]">
                    {bookRef.kaitanHukum}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
