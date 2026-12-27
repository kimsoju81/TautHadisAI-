import type { Hadith } from '../types/hadith';
import { getMustalahTerm } from './mustalahTermsCatalogData';
export {
  MUSTALAH_BOOKS_FULL_DATA,
  type MustalahBookChapter,
  type MustalahBookGroup,
  type MustalahReferenceBook,
} from './mustalahBooksFullData';
export {
  MUSTALAH_TERMS_CATALOG,
  MUSTALAH_TERMS_BY_KEY,
  type MustalahCategory,
  type MustalahTermItem,
  getMustalahTerm,
  getMustalahTermsForHadith,
  getRandomMustalahTermForHadith,
} from './mustalahTermsCatalogData';

export type HadithGradeKey = 'Maqbul' | 'Sahih' | 'Hasan' | 'Daif' | 'Maudu';

export interface HadithGradingRefItem {
  key: HadithGradeKey;
  label: string;
  shortLabel: string;
  acceptanceGroup: string;
  definition: string;
  rulingInIstidlal: string;
  referenceBooks: string[];
  badgeClasses: string;
  panelBgClass: string;
}

export const hadithGradingRefData: Record<HadithGradeKey, HadithGradingRefItem> = {
  Maqbul: {
    key: 'Maqbul',
    label: 'Maqbul (مقبول)',
    shortLabel: 'Maqbul',
    acceptanceGroup: 'Diterima Sebagai Hujah (Sahih & Hasan)',
    definition:
      'Riwayat yang telah jelas kekuatan perawi dan sanadnya sehingga diterima oleh ulama hadis sebagai hujah (merangkumi hadis Sahih li Dzatihi, Sahih li Ghairihi, Hasan li Dzatihi, dan Hasan li Ghairihi).',
    rulingInIstidlal:
      'Wajib diterima sebagai dalil dan hujah syarak dalam bidang akidah (terutamanya hadis Sahih/Mutawatir), hukum fikah halal-haram, muamalat, serta akhlak apabila tidak mansukh dan tidak bertentangan dengan dalil lebih kuat.',
    referenceBooks: [
      "Ma'rifah 'Ulum al-Hadith — Al-Hakim al-Naisaburi (w. 405 H)",
      "Muqaddimah Ibn al-Salah ('Ulum al-Hadith) — Ibn al-Salah (w. 643 H)",
      "Nukhbah al-Fikar & syarahnya Nuzhah al-Nazar — Al-Hafiz Ibn Hajar al-'Asqalani (w. 852 H)",
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti (w. 911 H)',
      "Al-Ba'ith al-Hathith — Ahmad Muhammad Syakir (w. 1377 H)",
    ],
    badgeClasses:
      'border-[#7DB596] bg-[#E2F3EA] text-[#14472C] hover:bg-[#D2EBDD]',
    panelBgClass: 'bg-[#EEF7F2]',
  },
  Sahih: {
    key: 'Sahih',
    label: 'Sahih (صحيح)',
    shortLabel: 'Sahih',
    acceptanceGroup: 'Maqbul (Darjah Tertinggi)',
    definition:
      "Hadis yang bersambung sanadnya hingga kepada Nabi ﷺ melalui perawi yang adil dan dabit (kuat hafalan/catatan), serta bebas daripada syaz dan 'illah yang mencacatkan.",
    rulingInIstidlal:
      'Darjat penerimaan tertinggi yang menjadi hujah muktamad dalam seluruh cabang agama: akidah, ibadah, muamalat, jinayat, dan adab. Kesepakatan Al-Bukhari dan Muslim (Muttafaqun ‘Alaih) menduduki tangga paling tinggi dalam martabat Sahih.',
    referenceBooks: [
      "Ma'rifah 'Ulum al-Hadith — Al-Hakim al-Naisaburi",
      "Muqaddimah Ibn al-Salah ('Ulum al-Hadith) — Ibn al-Salah",
      "Talkhis al-Habir — Al-Hafiz Ibn Hajar al-'Asqalani (takhrij hadis-hadis fiqh Syafi'i)",
      "Nasb al-Rayah — Al-Zayla'i (takhrij hadis-hadis fiqh Hanafi)",
    ],
    badgeClasses:
      'border-[#4E8F6C] bg-[#D8EDE1] text-[#113D26] hover:bg-[#C7E4D4]',
    panelBgClass: 'bg-[#E5F4EC]',
  },
  Hasan: {
    key: 'Hasan',
    label: 'Hasan (حسن)',
    shortLabel: 'Hasan',
    acceptanceGroup: 'Maqbul',
    definition:
      "Hadis yang bersambung sanadnya dan diriwayatkan oleh perawi yang adil, tetapi darjah ke-dabit-annya lebih ringan berbanding hadis Sahih serta bebas daripada syaz dan 'illah.",
    rulingInIstidlal:
      'Diterima sebagai hujah dalam hukum fikah dan amalan sebagaimana hadis Sahih menurut jumhur fuqaha dan ahli hadis. Apabila terdapat jalur penguat (mutaba’at/syawahid) yang setaraf atau lebih kuat, ia naik kepada darjat Sahih li Ghairihi.',
    referenceBooks: [
      "Nukhbah al-Fikar & syarahnya Nuzhah al-Nazar — Al-Hafiz Ibn Hajar al-'Asqalani",
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Majma' al-Zawa'id wa Manba' al-Fawa'id — Nur al-Din al-Haythami",
      'Al-Targhib wa al-Tarhib — Al-Mundhiri',
    ],
    badgeClasses:
      'border-[#94C0DD] bg-[#E3F2FD] text-[#184361] hover:bg-[#D2E8F8]',
    panelBgClass: 'bg-[#EDF6FD]',
  },
  Daif: {
    key: 'Daif',
    label: 'Daif (ضعيف)',
    shortLabel: 'Daif',
    acceptanceGroup: 'Mardud (Tidak Mencukupi Syarat Maqbul)',
    definition:
      'Hadis yang gugur atau tidak mencukupi salah satu atau lebih syarat hadis Sahih atau Hasan, dengan tahap kelemahan yang berbeza mengikut punca pada sanad (seperti terputus sanad atau perawi lemah hafalan) atau matan.',
    rulingInIstidlal:
      'Tidak boleh dijadikan hujah dalam perkara akidah dan penetapan hukum halal-haram. Sebahagian besar ulama (termasuk Imam An-Nawawi dan Ibnu Hajar) membenarkan penukilannya dalam fadilat amal dengan 3 syarat ketat: (1) kelemahannya tidak terlalu berat, (2) bernaung di bawah dalil syarak umum yang sahih, dan (3) tidak meyakini tsabitnya secara pasti daripada Nabi ﷺ ketika beramal.',
    referenceBooks: [
      "Al-Manar al-Munif fi al-Sahih wa al-Da'if — Ibn Qayyim al-Jawziyyah",
      "Silsilah al-Ahadith al-Da'ifah wa al-Maudu'ah — Muhammad Nasiruddin al-Albani",
      "Majma' al-Zawa'id wa Manba' al-Fawa'id — Nur al-Din al-Haythami",
      'Al-Targhib wa al-Tarhib — Al-Mundhiri (isyarat sigah tamrid "Ruwiya")',
    ],
    badgeClasses:
      'border-[#DCC086] bg-[#FFF8E7] text-[#6B531F] hover:bg-[#F7EBCB]',
    panelBgClass: 'bg-[#FFFBF0]',
  },
  Maudu: {
    key: 'Maudu',
    label: "Maudu' (موضوع)",
    shortLabel: "Maudu'",
    acceptanceGroup: 'Mardud Berat (Palsu / Rekaan)',
    definition:
      'Riwayat rekaan atau dusta yang direka dan dinisbahkan secara palsu kepada Nabi ﷺ; tidak boleh dijadikan dalil atau disebarkan sebagai hadis Nabi ﷺ.',
    rulingInIstidlal:
      'Haram secara ijmak ulama untuk dijadikan hujah, diamalkan, atau disebarkan sebagai sabda Nabi ﷺ dalam apa jua bidang termasuk fadilat amal. Ia hanya dibolehkan disebut untuk tujuan menjelaskan kepalsuannya agar masyarakat berwaspada.',
    referenceBooks: [
      "Al-Maudu'at — Ibn al-Jawzi (himpunan hadis-hadis palsu)",
      "Al-La'ali' al-Masnu'ah fi al-Ahadith al-Maudu'ah — Imam Jalal al-Din al-Suyuti",
      "Al-Manar al-Munif fi al-Sahih wa al-Da'if — Ibn Qayyim al-Jawziyyah",
      "Silsilah al-Ahadith al-Da'ifah wa al-Maudu'ah — Muhammad Nasiruddin al-Albani",
      "Al-Fawa'id al-Majmu'ah fi al-Ahadith al-Maudu'ah — Imam al-Syawkani",
    ],
    badgeClasses:
      'border-[#E1ADA9] bg-[#FDECEB] text-[#7A2D28] hover:bg-[#F9DDD9]',
    panelBgClass: 'bg-[#FEF4F3]',
  },
};

export const GRADE_ORDER: HadithGradeKey[] = ['Maqbul', 'Sahih', 'Hasan', 'Daif', 'Maudu'];

export const ALL_HADITH_GRADES: Hadith['status'][] = [
  'Sahih',
  'Hasan',
  'Maqbul',
  'Daif',
  "Maudu'",
  'Mutawatir',
  'Ahad',
  'Masyhur',
  'Aziz',
  'Gharib',
  "Marfu'",
  'Mauquf',
  "Maqtu'",
  'Muttasil',
  "Munqati'",
  'Mursal',
  "Mu'dal",
  "Mu'allaq",
  'Mudallas',
  'Munkar',
  'Syaz',
  'Matruk',
  "Mu'allal",
  'Mudraj',
  'Maqlub',
  'Mudhtarib',
  'Musalsal',
  'Qudsi',
  "Mardu'",
  'Sahih li-Dhatihi',
  'Sahih li-Ghairihi',
  'Hasan li-Dhatihi',
  'Hasan li-Ghairihi',
];

const WEAK_OR_MARDUD_STATUSES = new Set<string>([
  'Daif',
  "Maudu'",
  "Munqati'",
  'Mursal',
  "Mu'dal",
  "Mu'allaq",
  'Mudallas',
  'Munkar',
  'Syaz',
  'Matruk',
  "Mu'allal",
  'Mudraj',
  'Maqlub',
  'Mudhtarib',
  "Mardu'",
]);

const SAHIH_TIER_STATUSES = new Set<string>([
  'Sahih',
  'Sahih Li Ghairihi',
  'Sahih li-Dhatihi',
  'Sahih li-Ghairihi',
  'Mutawatir',
  'Qudsi',
  'Masyhur',
  'Aziz',
  "Marfu'",
  'Muttasil',
  'Musalsal',
]);

export function isCriticalWeakGrade(status: Hadith['status'] | string): boolean {
  return WEAK_OR_MARDUD_STATUSES.has(status);
}

export function resolveHadithGradeKey(status: Hadith['status']): HadithGradeKey {
  if (status === "Maudu'" || status === 'Matruk') return 'Maudu';
  if (WEAK_OR_MARDUD_STATUSES.has(status)) return 'Daif';
  if (status === 'Maqbul') return 'Maqbul';
  if (SAHIH_TIER_STATUSES.has(status)) return 'Sahih';
  return 'Hasan';
}

export function isMaqbulStatus(status: Hadith['status']): boolean {
  return !WEAK_OR_MARDUD_STATUSES.has(status);
}

export interface GradeBadgeMeta {
  label: string;
  namaArab: string;
  gradeKey: HadithGradeKey;
  mustalahKey?: string;
  badgeClasses: string;
  isCriticalWeak: boolean;
}

export function getGradeBadgeMeta(status: Hadith['status']): GradeBadgeMeta {
  const mustalahTerm = getMustalahTerm(status);
  const gradeKey = resolveHadithGradeKey(status);
  const baseRef = hadithGradingRefData[gradeKey];

  if (mustalahTerm) {
    return {
      label: mustalahTerm.label,
      namaArab: mustalahTerm.namaArab,
      gradeKey,
      mustalahKey: mustalahTerm.key,
      badgeClasses: mustalahTerm.badgeClasses,
      isCriticalWeak: isCriticalWeakGrade(status),
    };
  }

  return {
    label: status,
    namaArab: baseRef.label.match(/\(([^)]+)\)/)?.[1] ?? '',
    gradeKey,
    badgeClasses: baseRef.badgeClasses,
    isCriticalWeak: isCriticalWeakGrade(status),
  };
}

// Educational Mustalah specimens for Daif & Maudu' awareness when users inspect or filter those grades
export interface MustalahSpecimen {
  id: string;
  gradeKey: 'Daif' | 'Maudu';
  lafazArab: string;
  terjemahan: string;
  sebabPenilaian: string;
  sumberKitabMustalah: string;
  panduanAmalan: string;
}

export const MUSTALAH_SPECIMENS: MustalahSpecimen[] = [
  {
    id: 'specimen-daif-1',
    gradeKey: 'Daif',
    lafazArab: 'تَوَسَّلُوا بِجَاهِي فَإِنَّ جَاهِي عِنْدَ اللَّهِ عَظِيمٌ',
    terjemahan: 'Contoh kajian sanad Daif / tidak sabit (sering dibincangkan dalam kitab Mustalah & takhrij).',
    sebabPenilaian:
      'Para huffaz hadis menegaskan ungkapan ini tidak mempunyai sanad yang sahih atau hasan daripada mana-mana kitab hadis induk yang 17; kedudukan Nabi ﷺ memang agung di sisi Allah berdasarkan dalil sahih lain, tetapi lafaz ini tidak sabit sebagai hadis.',
    sumberKitabMustalah: "Silsilah al-Ahadith al-Da'ifah & catatan ulama takhrij berdasarkan kaedah Nuzhah al-Nazhar.",
    panduanAmalan:
      'Dalam kajian Mustalah, riwayat Daif dibezakan antara daif ringan (yang boleh disebut dalam fadilat amal dengan 3 syarat Ibnu Hajar) dan daif berat (yang tidak boleh dijadikan sokongan).',
  },
  {
    id: 'specimen-daif-2',
    gradeKey: 'Daif',
    lafazArab: 'اخْتِلَافُ أُمَّتِي رَحْمَةٌ',
    terjemahan: '"Perbezaan pendapat dalam kalangan umatku adalah rahmat." (Dikenali sebagai kata-kata ulama, bukan hadis sahih daripada Nabi ﷺ).',
    sebabPenilaian:
      'Imam As-Subki dan para pengkaji takhrij menyatakan mereka tidak menemui sanad sahih, hasan, mahupun daif yang bersambung kepada Rasulullah ﷺ bagi lafaz ini.',
    sumberKitabMustalah: "Al-Kamil fi Du'afa' al-Rijal (metodologi semakan perawi), Tadrib al-Rawi & Silsilah al-Ahadith al-Da'ifah.",
    panduanAmalan:
      'Elakkan menisbahkan ungkapan ini sebagai sabda Nabi ﷺ; ia boleh disebut sekadar ungkapan hikmah fuqaha mengenai keluasan mazhab dalam perkara furu’.',
  },
  {
    id: 'specimen-maudu-1',
    gradeKey: 'Maudu',
    lafazArab: 'اطْلُبُوا الْعِلْمَ وَلَوْ بِالصِّينِ',
    terjemahan: '"Tuntutlah ilmu walaupun sampai ke negeri China." (Dinilai Maudu’ / sangat batil oleh Ibnu Al-Jawzi & Ibnu Hibban).',
    sebabPenilaian:
      'Dalam sanadnya terdapat perawi Abu ‘Atikah Tarif bin Sulaiman yang dinilai sangat lemah dan matruk oleh para imam Jarh wa Ta’dil. Ibnu Al-Jawzi memasukkannya dalam kitab Al-Mawdu’at.',
    sumberKitabMustalah: "Al-Mawdu'at (Ibnu al-Jawzi), Al-La'ali' al-Masnu'ah (Al-Suyuti), dan Al-Fawa'id al-Majmu'ah (Al-Syaukani).",
    panduanAmalan:
      'HARAM menyandarkannya sebagai sabda Nabi ﷺ. Gunakan hadis sahih yang jauh lebih kukuh dalam koleksi 17 Kitab seperti Sunan Abu Daud No. 3641 dan Sunan Ibnu Majah No. 224 tentang kewajipan dan kelebihan menuntut ilmu.',
  },
  {
    id: 'specimen-maudu-2',
    gradeKey: 'Maudu',
    lafazArab: 'مَنْ عَرَفَ نَفْسَهُ فَقَدْ عَرَفَ رَبَّهُ',
    terjemahan: '"Sesiapa mengenal dirinya maka sungguh dia mengenal Tuhannya." (Bukan hadis Nabi ﷺ; dinisbahkan kepada kata-kata hikmah Yahya bin Mu’adz).',
    sebabPenilaian:
      'Imam An-Nawawi, Al-Suyuti, dan Ibnu ‘Iraq menegaskan ungkapan ini tidak tsabit daripada Nabi ﷺ dan termasuk riwayat yang disaring dalam kitab-kitab Maudu’at agar tidak terkeliru sebagai hadis.',
    sumberKitabMustalah: "Tanzih al-Syari'ah al-Marfu'ah (Ibnu 'Iraq al-Kinani) & Al-Fawa'id al-Majmu'ah (Al-Syaukani).",
    panduanAmalan:
      'Tidak boleh disebarkan atas nama hadis Nabi ﷺ; cukup disebut sebagai kalam hikmah ulama salaf apabila menghuraikan muhasabah diri.',
  },
];
