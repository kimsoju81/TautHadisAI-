import { CORE_RIJAL_CHRONOLOGY, RIJAL_DATA } from '../data/rijalData';
import {
  AL_KUNA_BOOKS_SPECS,
  AL_KUNA_CURATED_ENTRIES,
} from '../data/alKunaBooksData';
import {
  getMasterRijalDirectory,
  type RijalDirectoryEntry,
} from '../data/rijalFullCatalogGenerator';
import type {
  Hadith,
  RijalAmbiguityReason,
  RijalFieldCompletenessMap,
  SanadNode,
} from '../types/hadith';
import {
  ARABIC_RIJAL_FALLBACK_DICT,
  resolveCanonicalRijalId,
} from './reactiveCrossLinkEngine';

export type TahunWafatAuditStatus =
  | 'direkodkan_4_kitab_rijal'
  | 'direkodkan_5_kitab_kuna'
  | 'dianggar_ikut_kaedah_rijal_dan_darjat_hadis';

export const FIVE_KUNA_BOOKS_REGISTRY: ReadonlyArray<{
  id: string;
  judul: string;
  pengarang: string;
  wafat: string;
}> = [
  {
    id: 'al-kuna-muslim',
    judul: "Al-Kuna wa al-Asma'",
    pengarang: 'Imam Muslim bin al-Hajjaj',
    wafat: 'w. 261 H',
  },
  {
    id: 'al-kuna-nasai',
    judul: "Al-Kuna wa al-Asma'",
    pengarang: "Imam Ahmad bin Syu'aib al-Nasa'i",
    wafat: 'w. 303 H',
  },
  {
    id: 'al-kuna-dulabi',
    judul: "Al-Kuna wa al-Asma'",
    pengarang: 'Imam Abu Bisyr al-Dulabi',
    wafat: 'w. 310 H',
  },
  {
    id: 'al-kuna-hakim-naisaburi',
    judul: 'Al-Kuna',
    pengarang: 'Imam al-Hakim al-Naisaburi (Abu ‘Abdillah)',
    wafat: 'w. 405 H',
  },
  {
    id: 'al-kuna-hakim-kabir',
    judul: "Al-Kuna wa al-Asma'",
    pengarang: 'Abu Ahmad al-Hakim al-Kabir',
    wafat: 'w. 378 H',
  },
];

export interface SeparatedNarrativeClause {
  rawClause: string;
  cleanedNarrator?: string;
  speakerId?: string;
  isStoryParticipant: boolean;
  reason: string;
}

export interface SirahTabaqatCrossRef {
  bookId:
    | 'sirah-ibn-hisham'
    | 'zad-al-maad'
    | 'al-bidayah-wa-al-nihayah'
    | 'al-tabaqat-al-kubra'
    | 'tarikh-al-tabari'
    | 'sirah-ibn-ishaq'
    | 'al-raheeq-al-makhtum';
  judulRingkas: string;
  pengarangWafat: string;
  kaitanKonteks: string;
}

// ============================================================================
// BAHAGIAN 1: STRUKTUR IDENTITI KANONIK PERAWI & ANTI-DUPLIKASI KUNYAH
// ============================================================================

export type NarratorIdentityStatus =
  | 'verified'
  | 'disambiguated'
  | 'partial_record'
  | 'needs_review';
export type TadlisLevel = 'none' | 'light' | 'heavy';
export type AdalahLevel = 'adil' | 'mastur' | 'majruh' | 'kadzdzab';
export type DabtLevel = 'tamm' | 'khafif' | 'daif' | 'matruk';

export interface CanonicalNarratorProfile {
  canonical_narrator_id: string;
  ism: string;
  nasab: string;
  namaArab: string;
  kunyah: string;
  laqab: string;
  nisbah: string;
  tabaqah: number;
  tabaqahLabel: string;
  birth_year_hijri: number;
  death_year_hijri: number;
  tahunLahirRecorded?: number | string | null;
  tahunWafatRecorded?: number | string | null;
  tahunLiqa?: string | null;
  tahunJadiMurid?: string | null;
  statusKelengkapanMedan?: RijalFieldCompletenessMap;
  ambiguityReasons?: RijalAmbiguityReason[];
  locations: string[];
  teachers: string[];
  students: string[];
  aliases: string[];
  is_mudallis: boolean;
  tadlis_level: TadlisLevel;
  adalah: AdalahLevel;
  dabt: DabtLevel;
  homonym_group?: string;
  rijalModuleId?: string;
  fatherId?: string;
  grandfatherId?: string;
  motherId?: string;
  uncleId?: string;
  brotherId?: string;
  kunyah_aliases?: string[];
  title_aliases?: string[];
  kunaSyncSources?: string[];
  sumber_tahun_wafat?: string;
  tahun_wafat_status?: TahunWafatAuditStatus;
}

export type KinshipRelationType =
  | 'abihi'
  | 'jaddihi'
  | 'ummihi'
  | 'ammihi'
  | 'khalihi'
  | 'akhihi';

export interface ResolvedNarratorToken {
  rawText: string;
  canonical_narrator_id: string;
  profile: CanonicalNarratorProfile;
  identity_status: NarratorIdentityStatus;
  deduplicatedKunyah: boolean;
  matchedAlias?: string;
  disambiguationNote: string;
  sighah_ada: SighahAda;
  sighahRaw: string;
  kinshipRelation?: KinshipRelationType;
  kinshipResolvedVia?: 'explicit_name' | 'adjacent_lineage';
  splitFromDual?: 'kilahuma' | 'paired';
  dualPartnerId?: string;
  kunaSyncBooks?: string[];
  unresolved_kunyah?: boolean;
  sumber_tahun_wafat?: string;
  tahun_wafat_status?: TahunWafatAuditStatus;
}

// ============================================================================
// BAHAGIAN 2 & 3: LOGIK SANAD & KLASIFIKASI 7 DIMENSI HADIS (LABEL PIAWAI)
// ============================================================================

export type SanadManhaj = 'LIQA_WAJIB' | 'MUASARAH_DENGAN_IMKAN_LIQA';

export type SighahAda =
  | 'haddathana'
  | 'akhbarana'
  | "sami'tu"
  | "'an"
  | 'anna'
  | 'qala';

export type HukumUtamaLabel =
  | 'Sahih li-Dhatihi'
  | 'Sahih li-Ghairihi'
  | 'Hasan li-Dhatihi'
  | 'Hasan li-Ghairihi'
  | 'Daif'
  | "Maudu'"
  | "Mardu'";

export type KategoriPenerimaanLabel = 'Maqbul' | "Mardu'";
export type BilanganJalurLabel = 'Mutawatir' | 'Ahad';
export type CabangAhadLabel = 'Masyhur' | 'Aziz' | 'Gharib' | null;
export type SandaranLabel = "Marfu'" | 'Mauquf' | "Maqtu'" | 'Qudsi';
export type KetersambunganSanadLabel =
  | 'Muttasil'
  | "Munqati'"
  | 'Mursal'
  | "Mu'dal"
  | "Mu'allaq"
  | 'Mudallas';

export type SifatAtauIllatLabel =
  | 'Munkar'
  | 'Syaz'
  | 'Matruk'
  | "Mu'allal"
  | 'Mudraj'
  | 'Maqlub'
  | 'Mudhtarib'
  | 'Musalsal';

export interface HadithDimensionClassification {
  hukumUtama: HukumUtamaLabel;
  kategoriPenerimaan: KategoriPenerimaanLabel;
  bilanganJalur: BilanganJalurLabel;
  cabangAhad: CabangAhadLabel;
  sandaran: SandaranLabel;
  ketersambunganSanad: KetersambunganSanadLabel;
  sifatAtauIllat: SifatAtauIllatLabel[];
}

export interface SanadPairEvaluation {
  index: number;
  murid: ResolvedNarratorToken;
  guru: ResolvedNarratorToken;
  sighah_ada: SighahAda;
  umurMuridKetikaGuruWafat: number;
  hadUmurTahsih: number;
  masaUmurSah: boolean;
  sezaman_muasarah: boolean;
  lokasi_selari: boolean;
  ada_bukti_liqa: boolean;
  kemungkinan_bertemu: boolean;
  ada_tasrih_sima_atau_qarinah_sahih: boolean;
  bersambung_pasangan: boolean;
  sebabKeputusan: string;
}

export interface SyarahSyncAudit {
  selariDenganHukum: boolean;
  mudrajDetected: boolean;
  ringkasanPenyelarasan: string;
  bidangDisegerakkan: string[];
}

export interface MustalahAlternativeBookRef {
  bookId:
    | 'marifah-ulum-al-hadith-al-hakim'
    | 'muqaddimah-ibn-al-salah'
    | 'nukhbah-al-fikar-ibn-hajar'
    | 'tadrib-al-rawi-al-suyuti'
    | 'al-baith-al-hathith-ahmad-syakir';
  judulRingkas: string;
  edisi: string;
  kaitanHukum: string;
}

export interface HadithEngineInput {
  id?: string;
  sanadArab?: string;
  sanadMelayu?: string;
  sanadChain?: SanadNode[];
  matanArab?: string;
  matanMelayu?: string;
  syarahText?: string;
  statusHint?: string;
  narrationCount?: number;
  mutabaatCount?: number;
  syawahidCount?: number;
  manhaj?: SanadManhaj;
  adaQarinahSima?: boolean;
  hadUmurTahsih?: number;
}

export interface HadithSanadEvaluationResult {
  manhaj: SanadManhaj;
  bahasaSemakanSanad: 'Arab & Bahasa Melayu' | 'Bahasa Arab Sahaja' | 'Bahasa Melayu Sahaja';
  resolvedNarrators: ResolvedNarratorToken[];
  deduplicatedKunyahCount: number;
  disambiguatedCount: number;
  partialRecordCount: number;
  needsReviewCount: number;
  pairs: SanadPairEvaluation[];
  sanad_bersambung: boolean;
  semua_perawi_adil: boolean;
  semua_perawi_dhabit_tamm: boolean;
  dhabit_sederhana_khafif: boolean;
  tiada_syudzudz: boolean;
  tiada_illat: boolean;
  classification: HadithDimensionClassification;
  upgradedByCorroboration: boolean;
  sebabHukumRingkas: string;
  syarahSync: SyarahSyncAudit;
  kitabMustalahAlternatif: MustalahAlternativeBookRef[];
  separatedNarrativeClauses: SeparatedNarrativeClause[];
  kilahumaSplitCount: number;
  kunaSyncedCount: number;
  sirahTabaqatRefs: SirahTabaqatCrossRef[];
  sirahMethodNote: string;
}

// ============================================================================
// PANGKALAN DATA KANONIK PERAWI (ANTI-DUPLIKASI KUNYAH & DISAMBIGUASI SENAMA)
// ============================================================================

const HAD_UMUR_TAHSIH_DEFAULT = 5;

export const CANONICAL_NARRATORS_CORE: CanonicalNarratorProfile[] = [
  // --- Homonym Group: Waki' (Explicitly required disambiguation!) ---
  {
    canonical_narrator_id: 'waki-bin-al-jarrah',
    ism: "Waki'",
    nasab: "Waki' bin al-Jarrah bin Mulayh",
    namaArab: 'وَكِيعُ بْنُ الْجَرَّاحِ بْنِ مَلِيحٍ الرُّؤَاسِيُّ الْكُوفِيُّ',
    kunyah: 'Abu Sufyan',
    laqab: 'Al-Hafiz Al-Thabt · Muhaddith al-Iraq',
    nisbah: 'Al-Ru’asi Al-Kufi',
    tabaqah: 9,
    tabaqahLabel: 'Tabaqah 8/9 — Kibar Atba’ al-Tabi’in',
    birth_year_hijri: 129,
    death_year_hijri: 197,
    locations: ['Kufah', 'Makkah', 'Madinah', 'Baghdad'],
    teachers: ['al-amasy', 'hisham-bin-urwah', 'sufyan-al-thawri', 'syubah-bin-al-hajjaj', 'imam-malik'],
    students: ['imam-ahmad', 'imam-ibnu-abi-syaibah', 'yahya-bin-main', 'ishaq-bin-rahawaih', 'ali-bin-al-madini'],
    aliases: [
      "waki' bin al-jarrah",
      'waki bin al-jarrah',
      'wakie bin al-jarrah',
      'abu sufyan al-kufi',
      'abu sufyan al-ruasi',
      'abu sufyan waki',
      'وكيع بن الجراح',
      'أبو سفيان الكوفي',
      'أبو سفيان الرؤاسي',
      'وكيع الرؤاسي',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    homonym_group: 'waki',
    rijalModuleId: 'waki-bin-al-jarrah',
  },
  {
    canonical_narrator_id: 'waki-bin-hudus',
    ism: "Waki'",
    nasab: "Waki' bin Hudus ('Udus)",
    namaArab: 'وَكِيعُ بْنُ حُدُسٍ (عُدُسٍ) الْعُقَيْلِيُّ الطَّائِفِيُّ',
    kunyah: 'Abu al-Mughirah',
    laqab: 'Tabi’i Maqbul',
    nisbah: 'Al-‘Uqayli Al-Ta’ifi',
    tabaqah: 4,
    tabaqahLabel: 'Tabaqah 4 — Ausat al-Tabi’in',
    birth_year_hijri: 55,
    death_year_hijri: 129,
    locations: ['Taif', 'Hijaz'],
    teachers: ['abu-razin-al-uqayli'],
    students: ['yala-bin-ata'],
    aliases: [
      "waki' bin hudus",
      'waki bin hudus',
      "waki' bin udus",
      'waki bin udus',
      'وكيع بن حدس',
      'وكيع بن عدس',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'khafif',
    homonym_group: 'waki',
    rijalModuleId: 'waki-bin-hudus',
  },
  // --- Homonym Group: Sufyan ---
  {
    canonical_narrator_id: 'sufyan-al-thawri',
    ism: 'Sufyan',
    nasab: 'Sufyan bin Sa’id bin Masruq',
    namaArab: 'سُفْيَانُ بْنُ سَعِيدِ بْنِ مَسْرُوقٍ الثَّوْرِيُّ الْكُوفِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Amir al-Mu’minin fi al-Hadith',
    nisbah: 'Al-Thawri Al-Kufi',
    tabaqah: 7,
    tabaqahLabel: 'Tabaqah 7 — Kibar Atba’ al-Tabi’in',
    birth_year_hijri: 97,
    death_year_hijri: 161,
    locations: ['Kufah', 'Basrah', 'Makkah', 'Madinah'],
    teachers: ['al-amasy', 'az-zuhri', 'mansur-bin-al-mutamir', 'hisham-bin-urwah', 'amr-bin-dinar'],
    students: ['waki-bin-al-jarrah', 'yahya-al-qattan', 'abdurrahman-bin-mahdi', 'abdullah-bin-al-mubarak'],
    aliases: [
      'sufyan al-thawri',
      'sufyan ath-tsauri',
      'ats-tsauri',
      'al-thawri',
      'سفيان الثوري',
      'الثوري',
    ],
    is_mudallis: true,
    tadlis_level: 'light',
    adalah: 'adil',
    dabt: 'tamm',
    homonym_group: 'sufyan',
    rijalModuleId: 'sufyan-al-thawri',
  },
  {
    canonical_narrator_id: 'sufyan-uyainah',
    ism: 'Sufyan',
    nasab: 'Sufyan bin ‘Uyainah bin Abi ‘Imran',
    namaArab: 'سُفْيَانُ بْنُ عُيَيْنَةَ بْنِ أَبِي عِمْرَانَ الْهِلَالِيُّ الْمَكِّيُّ',
    kunyah: 'Abu Muhammad',
    laqab: 'Muhaddith al-Haram',
    nisbah: 'Al-Hilali Al-Kufi Al-Makki',
    tabaqah: 8,
    tabaqahLabel: 'Tabaqah 8 — Atba’ al-Tabi’in',
    birth_year_hijri: 107,
    death_year_hijri: 198,
    locations: ['Kufah', 'Makkah', 'Madinah'],
    teachers: ['az-zuhri', 'amr-bin-dinar', 'yahya-bin-said-al-ansari', 'hisham-bin-urwah'],
    students: ['al-humaidi', 'imam-syafii', 'imam-ahmad', 'imam-ibnu-abi-syaibah', 'ali-bin-al-madini'],
    aliases: [
      'sufyan bin uyainah',
      'ibn uyainah',
      'ibnu uyainah',
      'سفيان بن عيينة',
      'ابن عيينة',
    ],
    is_mudallis: true,
    tadlis_level: 'light',
    adalah: 'adil',
    dabt: 'tamm',
    homonym_group: 'sufyan',
    rijalModuleId: 'sufyan-uyainah',
  },
  // --- Kunyah Anti-Duplication Key Cases ---
  {
    canonical_narrator_id: 'salim-abi-al-nadr',
    ism: 'Salim',
    nasab: 'Salim bin Abi Umayyah',
    namaArab: 'سَالِمُ بْنُ أَبِي أُمَيَّةَ أَبُو النَّضْرِ الْمَدَنِيُّ',
    kunyah: 'Abu al-Nadr',
    laqab: 'Katib ‘Umar bin ‘Ubaydillah',
    nisbah: 'Al-Taymi Al-Madani',
    tabaqah: 5,
    tabaqahLabel: 'Tabaqah 5 — Sighar al-Tabi’in',
    birth_year_hijri: 50,
    death_year_hijri: 129,
    locations: ['Madinah'],
    teachers: ['anas-malik', 'abu-salamah', 'busr-bin-said'],
    students: ['imam-malik', 'al-layth-bin-sad', 'sufyan-al-thawri'],
    aliases: [
      'abu al-nadr',
      'abu an-nadhr',
      'abu al-nadhr',
      'salim abu al-nadr',
      'أبو النضر',
      'أبي النضر',
      'سالم أبو النضر',
      'سالم بن أبي أمية',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'salim-abi-al-nadr',
  },
  {
    canonical_narrator_id: 'abu-hurairah',
    ism: '‘Abd al-Rahman',
    nasab: '‘Abd al-Rahman bin Sakhr',
    namaArab: 'أَبُو هُرَيْرَةَ عَبْدُ الرَّحْمَٰنِ بْنُ صَخْرٍ الدَّوْسِيُّ',
    kunyah: 'Abu Hurairah',
    laqab: 'Hafiz al-Sahabah',
    nisbah: 'Al-Dawsi Al-Yamani Al-Madani',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Nabi ﷺ',
    birth_year_hijri: -19,
    death_year_hijri: 58,
    locations: ['Yaman', 'Madinah', 'Makkah'],
    teachers: ['rasulullah'],
    students: ['said-al-musayyib', 'abu-salih-samman', 'abu-salamah', 'al-araj', 'hammam-bin-munabbih', 'ibnu-sirin'],
    aliases: [
      'abu hurairah',
      'abi hurairah',
      'abdurrahman bin sakhr',
      'abd al-rahman bin sakhr',
      'أبو هريرة',
      'أبي هريرة',
      'عبد الرحمن بن صخر',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'abu-hurairah',
  },
  {
    canonical_narrator_id: 'umar-khattab',
    ism: '‘Umar',
    nasab: '‘Umar bin al-Khattab bin Nufayl',
    namaArab: 'عُمَرُ بْنُ الْخَطَّابِ الْقُرَشِيُّ الْعَدَوِيُّ',
    kunyah: 'Abu Hafs',
    laqab: 'Al-Faruq · Amir al-Mu’minin',
    nisbah: 'Al-Qurasyi Al-‘Adawi Al-Madani',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Kibar (Khulafa’ al-Rasyidin)',
    birth_year_hijri: -40,
    death_year_hijri: 23,
    locations: ['Makkah', 'Madinah', 'Syam'],
    teachers: ['rasulullah'],
    students: ['alqamah-bin-waqqas', 'ibnu-umar', 'ibnu-abbas', 'said-al-musayyib'],
    aliases: [
      'umar bin al-khattab',
      'umar al-khattab',
      'abu hafs al-faruq',
      'عمر بن الخطاب',
      'أبو حفص',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'umar-khattab',
  },
  {
    canonical_narrator_id: 'aisyah',
    ism: '‘A’ishah',
    nasab: '‘A’ishah binti Abi Bakr al-Siddiq',
    namaArab: 'عَائِشَةُ بِنْتُ أَبِي بَكْرٍ الصِّدِّيقِ رَضِيَ اللَّهُ عَنْهَا',
    kunyah: 'Ummu ‘Abdillah',
    laqab: 'Ummul Mukminin · Al-Siddiqah',
    nisbah: 'Al-Taymiyyah Al-Madaniyyah',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat & Fuqaha Wanita Utama',
    birth_year_hijri: -9,
    death_year_hijri: 58,
    locations: ['Makkah', 'Madinah'],
    teachers: ['rasulullah'],
    students: ['urwah-bin-al-zubair', 'al-qasim-bin-muhammad', 'abu-salamah', 'masruq'],
    aliases: ['aisyah', 'aishah', 'ummu abdillah', 'عائشة', 'أم المؤمنين'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'aisyah',
  },
  {
    canonical_narrator_id: 'ibnu-umar',
    ism: '‘Abdullah',
    nasab: '‘Abdullah bin ‘Umar bin al-Khattab',
    namaArab: 'عَبْدُ اللَّهِ بْنُ عُمَرَ بْنِ الْخَطَّابِ الْعَدَوِيُّ',
    kunyah: 'Abu ‘Abd al-Rahman',
    laqab: 'Salah seorang Al-‘Abadilah',
    nisbah: 'Al-‘Adawi Al-Madani',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Nabi ﷺ',
    birth_year_hijri: -10,
    death_year_hijri: 73,
    locations: ['Makkah', 'Madinah'],
    teachers: ['rasulullah', 'umar-khattab'],
    students: ['nafi-maula', 'salim-abdullah', 'said-bin-jubair', 'mujahid'],
    aliases: ['ibnu umar', 'ibn umar', 'abdullah bin umar', 'ابن عمر', 'عبد الله بن عمر'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'ibnu-umar',
  },
  {
    canonical_narrator_id: 'ibnu-abbas',
    ism: '‘Abdullah',
    nasab: '‘Abdullah bin ‘Abbas bin ‘Abd al-Muttalib',
    namaArab: 'عَبْدُ اللَّهِ بْنُ عَبَّاسٍ الْهَاشِمِيُّ',
    kunyah: 'Abu al-‘Abbas',
    laqab: 'Hibr al-Ummah · Tarjuman al-Quran',
    nisbah: 'Al-Hasyimi Al-Makki',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Nabi ﷺ',
    birth_year_hijri: -3,
    death_year_hijri: 68,
    locations: ['Makkah', 'Madinah', 'Taif'],
    teachers: ['rasulullah', 'umar-khattab'],
    students: ['said-bin-jubair', 'ikrimah', 'mujahid', 'ata-bin-abi-rabah'],
    aliases: ['ibnu abbas', 'ibn abbas', 'abdullah bin abbas', 'ابن عباس', 'عبد الله بن عباس'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'ibnu-abbas',
  },
  {
    canonical_narrator_id: 'ibnu-masud',
    ism: '‘Abdullah',
    nasab: '‘Abdullah bin Mas‘ud bin Ghafil',
    namaArab: 'عَبْدُ اللَّهِ بْنُ مَسْعُودٍ الْهُذَلِيُّ',
    kunyah: 'Abu ‘Abd al-Rahman',
    laqab: 'Sahib al-Siwak wa al-Na’layn',
    nisbah: 'Al-Hudhali Al-Kufi',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Kibar',
    birth_year_hijri: -25,
    death_year_hijri: 32,
    locations: ['Makkah', 'Madinah', 'Kufah'],
    teachers: ['rasulullah'],
    students: ['alqamah-bin-qais', 'al-aswad-bin-yazid', 'masruq', 'abu-wail'],
    aliases: ['ibnu masud', "ibnu mas'ud", 'ibn masud', 'abdullah bin masud', 'ابن مسعود', 'عبد الله بن مسعود'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'ibnu-masud',
  },
  {
    canonical_narrator_id: 'anas-malik',
    ism: 'Anas',
    nasab: 'Anas bin Malik bin al-Nadr',
    namaArab: 'أَنَسُ بْنُ مَالِكٍ الْأَنْصَارِيُّ',
    kunyah: 'Abu Hamzah',
    laqab: 'Khadim Rasulullah ﷺ',
    nisbah: 'Al-Ansari Al-Khazraji Al-Basri',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Nabi ﷺ',
    birth_year_hijri: -10,
    death_year_hijri: 93,
    locations: ['Madinah', 'Basrah'],
    teachers: ['rasulullah'],
    students: ['qatadah', 'thabit-al-bunani', 'az-zuhri', 'humaid-al-tawil', 'salim-abi-al-nadr'],
    aliases: ['anas bin malik', 'abu hamzah al-ansari', 'أنس بن مالك', 'أنس'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'anas-malik',
  },
  {
    canonical_narrator_id: 'nafi-maula',
    ism: "Nafi'",
    nasab: "Nafi' Mawla Ibn ‘Umar",
    namaArab: 'نَافِعٌ مَوْلَى ابْنِ عُمَرَ الْمَدَنِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Imam Tabi’in Madinah',
    nisbah: 'Al-‘Adawi Al-Madani',
    tabaqah: 3,
    tabaqahLabel: 'Tabaqah 3 — Ausat al-Tabi’in',
    birth_year_hijri: 30,
    death_year_hijri: 117,
    locations: ['Madinah', 'Mesir'],
    teachers: ['ibnu-umar', 'abu-hurairah', 'aisyah'],
    students: ['imam-malik', 'ubaydullah-bin-umar', 'ayyub-al-sakhtiyani', 'az-zuhri'],
    aliases: ['nafi', "nafi'", 'nafi maula ibnu umar', 'نافع', 'نافع مولى ابن عمر'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'nafi-maula',
  },
  {
    canonical_narrator_id: 'az-zuhri',
    ism: 'Muhammad',
    nasab: 'Muhammad bin Muslim bin ‘Ubaydillah bin Syihab',
    namaArab: 'مُحَمَّدُ بْنُ مُسْلِمٍ ابْنُ شِهَابٍ الزُّهْرِيُّ',
    kunyah: 'Abu Bakr',
    laqab: 'Ibn Syihab · Mudawwin al-Sunnah',
    nisbah: 'Al-Qurasyi Al-Zuhri Al-Madani',
    tabaqah: 4,
    tabaqahLabel: 'Tabaqah 4 — Tabi’in Utama',
    birth_year_hijri: 51,
    death_year_hijri: 124,
    locations: ['Madinah', 'Makkah', 'Syam'],
    teachers: ['anas-malik', 'said-al-musayyib', 'urwah-bin-al-zubair', 'salim-abdullah', 'abu-salamah'],
    students: ['imam-malik', 'sufyan-uyainah', 'sufyan-al-thawri', 'mamar-bin-rasyid', 'yunus-bin-yazid'],
    aliases: ['az-zuhri', 'al-zuhri', 'ibn syihab', 'ibnu syihab', 'الزهري', 'ابن شهاب', 'ابن شهاب الزهري'],
    is_mudallis: true,
    tadlis_level: 'light',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'az-zuhri',
  },
  {
    canonical_narrator_id: 'al-amasy',
    ism: 'Sulaiman',
    nasab: 'Sulaiman bin Mihran',
    namaArab: 'سُلَيْمَانُ بْنُ مِهْرَانَ الأَسَدِيُّ الْكُوفِيُّ الأَعْمَشُ',
    kunyah: 'Abu Muhammad',
    laqab: "Al-A'masy · ‘Alamah al-Islam",
    nisbah: 'Al-Asadi Al-Kahili Al-Kufi',
    tabaqah: 5,
    tabaqahLabel: 'Tabaqah 5 — Sighar al-Tabi’in',
    birth_year_hijri: 61,
    death_year_hijri: 148,
    locations: ['Kufah'],
    teachers: ['anas-malik', 'abu-salih-samman', 'abu-wail', 'ibrahim-al-nakhai'],
    students: ['waki-bin-al-jarrah', 'sufyan-al-thawri', 'syubah-bin-al-hajjaj', 'abu-muawiyah', 'jarir-bin-abdulhamid'],
    aliases: ["al-a'masy", "al-a'mash", 'al-amasy', 'sulaiman bin mihran', 'الأعمش', 'سليمان بن مهران'],
    is_mudallis: true,
    tadlis_level: 'light',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'al-amasy',
  },
  {
    canonical_narrator_id: 'hisham-bin-urwah',
    ism: 'Hisyam',
    nasab: 'Hisyam bin ‘Urwah bin al-Zubair',
    namaArab: 'هِشَامُ بْنُ عُرْوَةَ بْنِ الزُّبَيْرِ الْأَسَدِيُّ الْمَدَنِيُّ',
    kunyah: 'Abu al-Mundhir',
    laqab: 'Thiqah Faqih',
    nisbah: 'Al-Qurasyi Al-Asadi Al-Madani',
    tabaqah: 5,
    tabaqahLabel: 'Tabaqah 5 — Sighar al-Tabi’in',
    birth_year_hijri: 61,
    death_year_hijri: 146,
    locations: ['Madinah', 'Kufah', 'Baghdad'],
    teachers: ['urwah-bin-al-zubair', 'ibnu-umar'],
    students: ['imam-malik', 'waki-bin-al-jarrah', 'sufyan-al-thawri', 'sufyan-uyainah', 'yahya-al-qattan'],
    aliases: ['hisyam bin urwah', 'hisham bin urwah', "hisham bin 'urwah", 'هشام بن عروة'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'hisham-bin-urwah',
    fatherId: 'urwah-bin-al-zubair',
  },
  {
    canonical_narrator_id: 'qatadah',
    ism: 'Qatadah',
    nasab: 'Qatadah bin Di‘amah bin Qatadah',
    namaArab: 'قَتَادَةُ بْنُ دِعَامَةَ السَّدُوسِيُّ الْبَصْرِيُّ',
    kunyah: 'Abu al-Khattab',
    laqab: 'Al-Hafiz Al-Mufassir',
    nisbah: 'Al-Sadusi Al-Basri',
    tabaqah: 4,
    tabaqahLabel: 'Tabaqah 4 — Tabi’in Basrah',
    birth_year_hijri: 61,
    death_year_hijri: 118,
    locations: ['Basrah', 'Kufah', 'Madinah'],
    teachers: ['anas-malik', 'said-al-musayyib', 'hasan-al-basri'],
    students: ['syubah-bin-al-hajjaj', 'said-bin-abi-arubah', 'hammam-bin-yahya', 'mamar-bin-rasyid'],
    aliases: ['qatadah', 'qatadah bin diamah', 'abu al-khattab al-basri', 'قتادة', 'قتادة بن دعامة'],
    is_mudallis: true,
    tadlis_level: 'heavy',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'qatadah',
  },
  {
    canonical_narrator_id: 'hasan-al-basri',
    ism: 'Al-Hasan',
    nasab: 'Al-Hasan bin Abi al-Hasan Yasar',
    namaArab: 'الْحَسَنُ بْنُ أَبِي الْحَسَنِ يَسَارٍ الْبَصْرِيُّ',
    kunyah: 'Abu Sa‘id',
    laqab: 'Imam Ahl al-Basrah',
    nisbah: 'Al-Basri',
    tabaqah: 3,
    tabaqahLabel: 'Tabaqah 3 — Ausat al-Tabi’in',
    birth_year_hijri: 21,
    death_year_hijri: 110,
    locations: ['Madinah', 'Basrah'],
    teachers: ['anas-malik', 'imran-bin-husain', 'samurah-bin-jundub'],
    students: ['qatadah', 'ayyub-al-sakhtiyani', 'yunus-bin-ubaid', 'humaid-al-tawil'],
    aliases: ['hasan al-basri', 'al-hasan al-basri', 'abu said al-basri', 'الحسن البصري'],
    is_mudallis: true,
    tadlis_level: 'heavy',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'hasan-al-basri',
  },
  {
    canonical_narrator_id: 'imam-malik',
    ism: 'Malik',
    nasab: 'Malik bin Anas bin Malik bin Abi ‘Amir',
    namaArab: 'مَالِكُ بْنُ أَنَسٍ الْأَصْبَحِيُّ الْمَدَنِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Imam Dar al-Hijrah',
    nisbah: 'Al-Asbahi Al-Madani',
    tabaqah: 7,
    tabaqahLabel: 'Tabaqah 7 — Imam Mujtahid & Muhaddith',
    birth_year_hijri: 93,
    death_year_hijri: 179,
    locations: ['Madinah', 'Makkah'],
    teachers: ['nafi-maula', 'az-zuhri', 'hisham-bin-urwah', 'salim-abi-al-nadr', 'yahya-bin-said-al-ansari'],
    students: ['imam-syafii', 'yahya-al-laithi', 'abdullah-bin-wahb', 'al-qanabi', 'abdullah-bin-yusuf'],
    aliases: ['imam malik', 'malik bin anas', 'imam dar al-hijrah', 'مالك بن أنس', 'مالك'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    homonym_group: 'malik',
    rijalModuleId: 'imam-malik',
  },
  {
    canonical_narrator_id: 'imam-syafii',
    ism: 'Muhammad',
    nasab: 'Muhammad bin Idris bin al-‘Abbas',
    namaArab: 'مُحَمَّدُ بْنُ إِدْرِيسَ الشَّافِعِيُّ الْمُطَّلِبِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Nasir al-Sunnah · Imam al-Syafi’iyyah',
    nisbah: 'Al-Qurasyi Al-Muttalibi Al-Syafi’i',
    tabaqah: 9,
    tabaqahLabel: 'Tabaqah 9 — Imam Mujtahid',
    birth_year_hijri: 150,
    death_year_hijri: 204,
    locations: ['Ghazzah', 'Makkah', 'Madinah', 'Baghdad', 'Mesir'],
    teachers: ['imam-malik', 'sufyan-uyainah', 'muslim-bin-khalid'],
    students: ['imam-ahmad', 'al-humaidi', 'al-rabi-al-muradi', 'al-muzani'],
    aliases: ["imam asy-syafi'i", 'imam syafii', 'muhammad bin idris', 'الشافعي', 'الإمام الشافعي'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'imam-syafii',
  },
  {
    canonical_narrator_id: 'imam-ahmad',
    ism: 'Ahmad',
    nasab: 'Ahmad bin Muhammad bin Hanbal',
    namaArab: 'أَحْمَدُ بْنُ مُحَمَّدِ بْنِ حَنْبَلٍ الشَّيْبَانِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Imam Ahl al-Sunnah · Sahib al-Musnad',
    nisbah: 'Al-Syaibani Al-Baghdadi',
    tabaqah: 10,
    tabaqahLabel: 'Tabaqah 10 — Imam al-Huffaz',
    birth_year_hijri: 164,
    death_year_hijri: 241,
    locations: ['Baghdad', 'Kufah', 'Basrah', 'Makkah', 'Madinah', 'Yaman'],
    teachers: ['waki-bin-al-jarrah', 'sufyan-uyainah', 'imam-syafii', 'yahya-al-qattan', 'abdurrahman-bin-mahdi'],
    students: ['imam-bukhari', 'imam-muslim', 'imam-abu-daud', 'abdullah-bin-ahmad'],
    aliases: ['imam ahmad', 'ahmad bin hanbal', 'أحمد بن حنبل', 'الإمام أحمد'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'imam-ahmad',
  },
  {
    canonical_narrator_id: 'imam-ibnu-abi-syaibah',
    ism: '‘Abdullah',
    nasab: '‘Abdullah bin Muhammad bin Abi Syaibah',
    namaArab: 'أَبُو بَكْرٍ عَبْدُ اللَّهِ بْنُ مُحَمَّدِ بْنِ أَبِي شَيْبَةَ الْكُوفِيُّ',
    kunyah: 'Abu Bakr',
    laqab: 'Sahib al-Musannaf',
    nisbah: 'Al-‘Absi Al-Kufi',
    tabaqah: 10,
    tabaqahLabel: 'Tabaqah 10 — Kibar Syuyukh al-Bukhari & Muslim',
    birth_year_hijri: 159,
    death_year_hijri: 235,
    locations: ['Kufah', 'Baghdad'],
    teachers: ['waki-bin-al-jarrah', 'sufyan-uyainah', 'abu-muawiyah', 'jarir-bin-abdulhamid'],
    students: ['imam-bukhari', 'imam-muslim', 'imam-abu-daud', 'imam-ibnu-majah'],
    aliases: ['ibnu abi syaibah', 'ibn abi shaybah', 'abu bakr bin abi syaibah', 'ابن أبي شيبة', 'أبو بكر بن أبي شيبة'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'imam-ibnu-abi-syaibah',
  },
  {
    canonical_narrator_id: 'imam-bukhari',
    ism: 'Muhammad',
    nasab: 'Muhammad bin Isma‘il bin Ibrahim bin al-Mughirah',
    namaArab: 'مُحَمَّدُ بْنُ إِسْمَاعِيلَ الْبُخَارِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Amir al-Mu’minin fi al-Hadith',
    nisbah: 'Al-Ju‘fi Al-Bukhari',
    tabaqah: 11,
    tabaqahLabel: 'Tabaqah 11 — Imam Kutub Sittah',
    birth_year_hijri: 194,
    death_year_hijri: 256,
    locations: ['Bukhara', 'Makkah', 'Madinah', 'Baghdad', 'Kufah', 'Basrah', 'Syam', 'Mesir'],
    teachers: ['al-humaidi', 'imam-ahmad', 'imam-ibnu-abi-syaibah', 'ali-bin-al-madini', 'qutaibah-bin-said'],
    students: ['imam-muslim', 'imam-tirmidzi', 'imam-nasai', 'imam-ibnu-khuzaimah'],
    aliases: ['imam al-bukhari', 'al-bukhari', 'bukhari', 'البخاري', 'الإمام البخاري'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'imam-bukhari',
  },
  {
    canonical_narrator_id: 'imam-muslim',
    ism: 'Muslim',
    nasab: 'Muslim bin al-Hajjaj bin Muslim',
    namaArab: 'مُسْلِمُ بْنُ الْحَجَّاجِ الْقُشَيْرِيُّ النَّيْسَابُورِيُّ',
    kunyah: 'Abu al-Husain',
    laqab: 'Sahib al-Sahih',
    nisbah: 'Al-Qusyairi Al-Naisaburi',
    tabaqah: 11,
    tabaqahLabel: 'Tabaqah 11 — Imam Kutub Sittah',
    birth_year_hijri: 204,
    death_year_hijri: 261,
    locations: ['Naisabur', 'Baghdad', 'Kufah', 'Basrah', 'Makkah', 'Madinah', 'Mesir'],
    teachers: ['imam-bukhari', 'imam-ahmad', 'imam-ibnu-abi-syaibah', 'qutaibah-bin-said', 'yahya-bin-yahya'],
    students: ['imam-tirmidzi', 'imam-ibnu-khuzaimah', 'abu-awanah'],
    aliases: ['imam muslim', 'muslim bin al-hajjaj', 'مسلم', 'الإمام مسلم'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'imam-muslim',
  },
  {
    canonical_narrator_id: 'al-humaidi',
    ism: '‘Abdullah',
    nasab: '‘Abdullah bin al-Zubair bin ‘Isa',
    namaArab: 'عَبْدُ اللَّهِ بْنُ الزُّبَيْرِ الْحُمَيْدِيُّ الْمَكِّيُّ',
    kunyah: 'Abu Bakr',
    laqab: 'Syaikh al-Bukhari · Sahib al-Musnad',
    nisbah: 'Al-Qurasyi Al-Asadi Al-Humaidi Al-Makki',
    tabaqah: 10,
    tabaqahLabel: 'Tabaqah 10 — Kibar Syuyukh al-Bukhari',
    birth_year_hijri: 155,
    death_year_hijri: 219,
    locations: ['Makkah', 'Mesir'],
    teachers: ['sufyan-uyainah', 'imam-syafii', 'fudail-bin-iyad'],
    students: ['imam-bukhari', 'abu-zurah', 'abu-hatim'],
    aliases: ['al-humaidi', 'humaidi', 'abu bakr al-humaidi', 'الحميدي', 'عبد الله بن الزبير الحميدي'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'al-humaidi',
  },
  {
    canonical_narrator_id: 'abu-salih-samman',
    ism: 'Dzakwan',
    nasab: 'Dzakwan al-Samman al-Zayyat',
    namaArab: 'ذَكْوَانُ أَبُو صَالِحٍ السَّمَّانُ الْمَدَنِيُّ',
    kunyah: 'Abu Salih',
    laqab: 'Al-Samman · Al-Zayyat',
    nisbah: 'Al-Madani',
    tabaqah: 3,
    tabaqahLabel: 'Tabaqah 3 — Ausat al-Tabi’in',
    birth_year_hijri: 25,
    death_year_hijri: 101,
    locations: ['Madinah', 'Kufah'],
    teachers: ['abu-hurairah', 'aisyah', 'abu-said-al-khudri', 'ibnu-abbas'],
    students: ['al-amasy', 'suhail-bin-abi-salih', 'az-zuhri'],
    aliases: ['abu salih', 'abu salih as-samman', 'dzakwan as-samman', 'أبو صالح', 'أبي صالح', 'ذكوان السمان'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'abu-salih-samman',
  },
  {
    canonical_narrator_id: 'yahya-bin-said-al-ansari',
    ism: 'Yahya',
    nasab: 'Yahya bin Sa‘id bin Qais',
    namaArab: 'يَحْيَى بْنُ سَعِيدٍ الأَنْصَارِيُّ الْمَدَنِيُّ',
    kunyah: 'Abu Sa‘id',
    laqab: 'Qadi al-Madinah',
    nisbah: 'Al-Ansari Al-Madani',
    tabaqah: 5,
    tabaqahLabel: 'Tabaqah 5 — Sighar al-Tabi’in',
    birth_year_hijri: 68,
    death_year_hijri: 143,
    locations: ['Madinah', 'Iraq'],
    teachers: ['muhammad-bin-ibrahim-al-taimi', 'anas-malik', 'said-al-musayyib'],
    students: ['imam-malik', 'sufyan-uyainah', 'sufyan-al-thawri', 'syubah-bin-al-hajjaj'],
    aliases: ['yahya bin said al-ansari', 'yahya bin sa’id', 'يحيى بن سعيد الأنصاري'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'yahya-bin-said-al-ansari',
  },
  {
    canonical_narrator_id: 'muhammad-bin-ibrahim-al-taimi',
    ism: 'Muhammad',
    nasab: 'Muhammad bin Ibrahim bin al-Harith',
    namaArab: 'مُحَمَّدُ بْنُ إِبْرَاهِيمَ التَّيْمِيُّ الْمَدَنِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Thiqah Tabi’i',
    nisbah: 'Al-Taymi Al-Madani',
    tabaqah: 4,
    tabaqahLabel: 'Tabaqah 4 — Ausat al-Tabi’in',
    birth_year_hijri: 42,
    death_year_hijri: 120,
    locations: ['Madinah'],
    teachers: ['alqamah-bin-waqqas', 'abu-salamah', 'anas-malik'],
    students: ['yahya-bin-said-al-ansari', 'al-auzai'],
    aliases: ['muhammad bin ibrahim at-taimi', 'muhammad bin ibrahim', 'محمد بن إبراهيم التيمي'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'muhammad-bin-ibrahim-al-taimi',
  },
  {
    canonical_narrator_id: 'alqamah-bin-waqqas',
    ism: '‘Alqamah',
    nasab: '‘Alqamah bin Waqqas al-Laithi',
    namaArab: 'عَلْقَمَةُ بْنُ وَقَّاصٍ اللَّيْثِيُّ الْمَدَنِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Thiqah Tabi’i Kibar',
    nisbah: 'Al-Laithi Al-Madani',
    tabaqah: 2,
    tabaqahLabel: 'Tabaqah 2 — Kibar al-Tabi’in',
    birth_year_hijri: 5,
    death_year_hijri: 85,
    locations: ['Madinah'],
    teachers: ['umar-khattab', 'aisyah', 'bilal-bin-rabah'],
    students: ['muhammad-bin-ibrahim-al-taimi', 'az-zuhri'],
    aliases: ['alqamah bin waqqas', 'alqamah bin waqqash', 'علقمة بن وقاص'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'alqamah-bin-waqqas',
  },
  {
    canonical_narrator_id: 'said-al-musayyib',
    ism: 'Sa‘id',
    nasab: 'Sa‘id bin al-Musayyib bin Hazn',
    namaArab: 'سَعِيدُ بْنُ الْمُسَيِّبِ الْمَخْزُومِيُّ الْمَدَنِيُّ',
    kunyah: 'Abu Muhammad',
    laqab: 'Sayyid al-Tabi’in',
    nisbah: 'Al-Makhzumi Al-Madani',
    tabaqah: 2,
    tabaqahLabel: 'Tabaqah 2 — Kibar al-Tabi’in',
    birth_year_hijri: 15,
    death_year_hijri: 94,
    locations: ['Madinah'],
    teachers: ['abu-hurairah', 'umar-khattab', 'aisyah', 'ibnu-umar'],
    students: ['az-zuhri', 'qatadah', 'yahya-bin-said-al-ansari'],
    aliases: ['said bin al-musayyib', "sa'id bin al-musayyib", 'سعيد بن المسيب'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'said-al-musayyib',
  },
  {
    canonical_narrator_id: 'imam-abu-daud',
    ism: 'Sulaiman',
    nasab: 'Sulaiman bin al-Asy‘ath al-Azdi',
    namaArab: 'أَبُو دَاوُدَ سُلَيْمَانُ بْنُ الْأَشْعَثِ السِّجِسْتَانِيُّ',
    kunyah: 'Abu Daud',
    laqab: 'Sahib al-Sunan',
    nisbah: 'Al-Sijistani Al-Basri',
    tabaqah: 11,
    tabaqahLabel: 'Tabaqah 11 — Imam Kutub Sittah',
    birth_year_hijri: 202,
    death_year_hijri: 275,
    locations: ['Sijistan', 'Basrah', 'Baghdad', 'Kufah', 'Makkah', 'Syam', 'Mesir'],
    teachers: ['imam-ahmad', 'imam-ibnu-abi-syaibah', 'al-qanabi', 'qutaibah-bin-said'],
    students: ['imam-tirmidzi', 'imam-nasai', 'abu-awanah'],
    aliases: ['imam abu daud', 'abu daud', 'sulaiman bin al-asyath', 'أبو داود', 'سليمان بن الأشعث'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'imam-abu-daud',
  },
  {
    canonical_narrator_id: 'imam-tirmidzi',
    ism: 'Muhammad',
    nasab: 'Muhammad bin ‘Isa bin Saurah',
    namaArab: 'مُحَمَّدُ بْنُ عِيسَى التِّرْمِذِيُّ',
    kunyah: 'Abu ‘Isa',
    laqab: 'Sahib al-Jami‘',
    nisbah: 'Al-Sulami Al-Tirmidzi',
    tabaqah: 12,
    tabaqahLabel: 'Tabaqah 12 — Imam Kutub Sittah',
    birth_year_hijri: 209,
    death_year_hijri: 279,
    locations: ['Tirmidz', 'Khurasan', 'Iraq', 'Hijaz'],
    teachers: ['imam-bukhari', 'imam-muslim', 'imam-abu-daud', 'qutaibah-bin-said'],
    students: ['al-mahbubi', 'al-haisam-bin-kulaib'],
    aliases: ['imam at-tirmidzi', 'imam tirmidzi', 'abu isa at-tirmidzi', 'الترمذي', 'أبو عيسى الترمذي'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'imam-tirmidzi',
  },
  {
    canonical_narrator_id: 'muhammad-bin-ishaq',
    ism: 'Muhammad',
    nasab: 'Muhammad bin Ishaq bin Yasar',
    namaArab: 'مُحَمَّدُ بْنُ إِسْحَاقَ بْنِ يَسَارٍ الْمَدَنِيُّ',
    kunyah: 'Abu Bakr',
    laqab: 'Sahib al-Sirah wa al-Maghazi',
    nisbah: 'Al-Muttalibi Al-Madani',
    tabaqah: 5,
    tabaqahLabel: 'Tabaqah 5 — Sighar al-Tabi’in',
    birth_year_hijri: 85,
    death_year_hijri: 151,
    locations: ['Madinah', 'Iraq', 'Baghdad'],
    teachers: ['az-zuhri', 'nafi-maula', 'hisham-bin-urwah', 'asim-bin-umar'],
    students: ['sufyan-al-thawri', 'syubah-bin-al-hajjaj', 'ziyad-al-bakkai', 'ibrahim-bin-sad'],
    aliases: ['ibn ishaq', 'ibnu ishaq', 'muhammad bin ishaq', 'محمد بن إسحاق', 'ابن إسحاق'],
    is_mudallis: true,
    tadlis_level: 'heavy',
    adalah: 'adil',
    dabt: 'khafif',
    rijalModuleId: 'muhammad-bin-ishaq',
  },
  // --- Rantai Kekeluargaan Ahlul Bait & Keluarga Tabi'in (abihi / jaddihi / ummihi) ---
  {
    canonical_narrator_id: 'ali-abi-talib',
    ism: '‘Ali',
    nasab: '‘Ali bin Abi Talib bin ‘Abd al-Muttalib',
    namaArab: 'عَلِيُّ بْنُ أَبِي طَالِبٍ رَضِيَ اللَّهُ عَنْهُ',
    kunyah: 'Abu al-Hasan · Abu Turab',
    laqab: 'Amir al-Mu’minin · Khalifah ke-4',
    nisbah: 'Al-Hasyimi Al-Qurasyi Al-Madani Al-Kufi',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Kibar (Khulafa’ al-Rasyidin)',
    birth_year_hijri: -23,
    death_year_hijri: 40,
    locations: ['Makkah', 'Madinah', 'Kufah'],
    teachers: ['rasulullah'],
    students: ['al-husain-ali', 'al-hasan-ali', 'ibnu-abbas', 'muhammad-ibn-al-hanafiyyah'],
    aliases: ['ali bin abi talib', 'ali bin abi thalib', 'ali r.a.', 'علي بن أبي طالب', 'علي'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'ali-abi-talib',
  },
  {
    canonical_narrator_id: 'al-husain-ali',
    ism: 'Al-Husain',
    nasab: 'Al-Husain bin ‘Ali bin Abi Talib',
    namaArab: 'الْحُسَيْنُ بْنُ عَلِيِّ بْنِ أَبِي طَالِبٍ رَضِيَ اللَّهُ عَنْهُمَا',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Sibt Rasulullah ﷺ · Sayyid Syabab Ahl al-Jannah',
    nisbah: 'Al-Hasyimi Al-Madani',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Nabi ﷺ (Ahlul Bait)',
    birth_year_hijri: 4,
    death_year_hijri: 61,
    locations: ['Madinah', 'Kufah'],
    teachers: ['rasulullah', 'ali-abi-talib', 'fatimah-al-zahra'],
    students: ['ali-zainal-abidin'],
    aliases: ['al-husain bin ali', 'husain bin ali', 'husain', 'الحسين بن علي', 'الحسين'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'al-husain-ali',
    fatherId: 'ali-abi-talib',
  },
  {
    canonical_narrator_id: 'ali-zainal-abidin',
    ism: '‘Ali',
    nasab: '‘Ali bin al-Husain bin ‘Ali (Zayn al-‘Abidin)',
    namaArab: 'عَلِيُّ بْنُ الْحُسَيْنِ زَيْنُ الْعَابِدِينَ',
    kunyah: 'Abu al-Hasan',
    laqab: 'Zayn al-‘Abidin · Sayyid al-‘Abidin',
    nisbah: 'Al-Hasyimi Al-Madani',
    tabaqah: 3,
    tabaqahLabel: 'Tabaqah 3 — Ausat al-Tabi’in (Ahlul Bait)',
    birth_year_hijri: 38,
    death_year_hijri: 94,
    locations: ['Madinah'],
    teachers: ['al-husain-ali', 'ibnu-abbas', 'aisyah', 'abu-hurairah'],
    students: ['imam-zaid', 'muhammad-al-baqir', 'az-zuhri'],
    aliases: [
      'ali bin al-husain',
      'ali bin husain',
      'ali zainal abidin',
      'zayn al-abidin',
      'علي بن الحسين',
      'علي بن الحسين زين العابدين',
      'زين العابدين',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'ali-zainal-abidin',
    fatherId: 'al-husain-ali',
    grandfatherId: 'ali-abi-talib',
  },
  {
    canonical_narrator_id: 'imam-zaid',
    ism: 'Zaid',
    nasab: 'Zaid bin ‘Ali bin al-Husain (Imam Zaid)',
    namaArab: 'الإِمَامُ زَيْدُ بْنُ عَلِيِّ بْنِ الْحُسَيْنِ',
    kunyah: 'Abu al-Husain',
    laqab: 'Imam Zaid · Halif al-Qur’an',
    nisbah: 'Al-Hasyimi Al-Madani Al-Kufi',
    tabaqah: 5,
    tabaqahLabel: 'Tabaqah 5 — Sighar al-Tabi’in (Imam Mazhab Zaidiyyah)',
    birth_year_hijri: 79,
    death_year_hijri: 122,
    locations: ['Madinah', 'Kufah'],
    teachers: ['ali-zainal-abidin', 'muhammad-al-baqir'],
    students: ['abu-khalid-al-wasiti', 'imam-abu-hanifah', 'sufyan-al-thawri'],
    aliases: ['zaid bin ali', 'imam zaid', 'imam zaid bin ali', 'زيد بن علي', 'الإمام زيد بن علي'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'imam-zaid',
    fatherId: 'ali-zainal-abidin',
    grandfatherId: 'al-husain-ali',
    brotherId: 'muhammad-al-baqir',
  },
  {
    canonical_narrator_id: 'muhammad-al-baqir',
    ism: 'Muhammad',
    nasab: 'Muhammad bin ‘Ali bin al-Husain (Al-Baqir)',
    namaArab: 'مُحَمَّدُ بْنُ عَلِيٍّ الْبَاقِرُ',
    kunyah: 'Abu Ja‘far',
    laqab: 'Al-Baqir',
    nisbah: 'Al-Hasyimi Al-Madani',
    tabaqah: 4,
    tabaqahLabel: 'Tabaqah 4 — Tabi’in (Ahlul Bait)',
    birth_year_hijri: 57,
    death_year_hijri: 114,
    locations: ['Madinah'],
    teachers: ['ali-zainal-abidin', 'jabir-bin-abdillah'],
    students: ['jafar-al-sadiq', 'imam-zaid'],
    aliases: ['muhammad al-baqir', 'abu jafar al-baqir', 'محمد الباقر', 'محمد بن علي الباقر'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    fatherId: 'ali-zainal-abidin',
    grandfatherId: 'al-husain-ali',
    brotherId: 'imam-zaid',
  },
  {
    canonical_narrator_id: 'urwah-bin-al-zubair',
    ism: '‘Urwah',
    nasab: '‘Urwah bin al-Zubair bin al-‘Awwam',
    namaArab: 'عُرْوَةُ بْنُ الزُّبَيْرِ بْنِ الْعَوَّامِ الأَسَدِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Salah seorang Fuqaha’ al-Sab‘ah Madinah',
    nisbah: 'Al-Qurasyi Al-Asadi Al-Madani',
    tabaqah: 3,
    tabaqahLabel: 'Tabaqah 3 — Kibar/Ausat al-Tabi’in',
    birth_year_hijri: 23,
    death_year_hijri: 94,
    locations: ['Madinah', 'Mesir'],
    teachers: ['aisyah', 'ibnu-umar', 'abu-hurairah'],
    students: ['hisham-bin-urwah', 'az-zuhri'],
    aliases: ['urwah bin az-zubair', 'urwah bin al-zubair', 'عروة بن الزبير', 'عروة'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    rijalModuleId: 'urwah-bin-al-zubair',
    uncleId: 'aisyah',
  },
  {
    canonical_narrator_id: 'salim-abdullah',
    ism: 'Salim',
    nasab: 'Salim bin ‘Abdullah bin ‘Umar al-Khattab',
    namaArab: 'سَالِمُ بْنُ عَبْدِ اللَّهِ بْنِ عُمَرَ الْمَدَنِيُّ',
    kunyah: 'Abu ‘Umar',
    laqab: 'Fuqaha’ al-Sab‘ah Madinah',
    nisbah: 'Al-‘Adawi Al-Madani',
    tabaqah: 3,
    tabaqahLabel: 'Tabaqah 3 — Tabi’in Madinah',
    birth_year_hijri: 27,
    death_year_hijri: 106,
    locations: ['Madinah'],
    teachers: ['ibnu-umar', 'abu-hurairah'],
    students: ['az-zuhri', 'musa-bin-uqbah'],
    aliases: ['salim bin abdullah', 'salim bin abdillah', 'سالم بن عبد الله'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    fatherId: 'ibnu-umar',
    grandfatherId: 'umar-khattab',
  },
  {
    canonical_narrator_id: 'abdullah-bin-amr',
    ism: '‘Abdullah',
    nasab: '‘Abdullah bin ‘Amr bin al-‘As',
    namaArab: 'عَبْدُ اللَّهِ بْنُ عَمْرِو بْنِ الْعَاصِ رَضِيَ اللَّهُ عَنْهُمَا',
    kunyah: 'Abu Muhammad',
    laqab: 'Sahib al-Sahifah al-Sadiqah',
    nisbah: 'Al-Qurasyi Al-Sahmi',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Nabi ﷺ',
    birth_year_hijri: -7,
    death_year_hijri: 65,
    locations: ['Makkah', 'Madinah', 'Syam', 'Mesir', 'Taif'],
    teachers: ['rasulullah'],
    students: ['syuaib-bin-muhammad', 'said-al-musayyib'],
    aliases: ['abdullah bin amr', 'abdullah bin amr bin al-as', 'عبد الله بن عمرو', 'عبد الله بن عمرو بن العاص'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'syuaib-bin-muhammad',
    ism: 'Syu‘aib',
    nasab: 'Syu‘aib bin Muhammad bin ‘Abdillah bin ‘Amr',
    namaArab: 'شُعَيْبُ بْنُ مُحَمَّدِ بْنِ عَبْدِ اللَّهِ بْنِ عَمْرٍو',
    kunyah: 'Abu ‘Amr',
    laqab: 'Saduq Tabi’i',
    nisbah: 'Al-Sahmi Al-Hijazi',
    tabaqah: 4,
    tabaqahLabel: 'Tabaqah 4 — Ausat al-Tabi’in',
    birth_year_hijri: 38,
    death_year_hijri: 100,
    locations: ['Hijaz', 'Taif', 'Madinah'],
    teachers: ['abdullah-bin-amr'],
    students: ['amr-bin-syuaib'],
    aliases: ['syuaib bin muhammad', 'shuaib bin muhammad', 'شعيب بن محمد'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'khafif',
    grandfatherId: 'abdullah-bin-amr',
  },
  {
    canonical_narrator_id: 'amr-bin-syuaib',
    ism: '‘Amr',
    nasab: '‘Amr bin Syu‘aib bin Muhammad bin ‘Abdillah bin ‘Amr',
    namaArab: 'عَمْرُو بْنُ شُعَيْبِ بْنِ مُحَمَّدِ بْنِ عَبْدِ اللَّهِ بْنِ عَمْرٍو',
    kunyah: 'Abu Ibrahim',
    laqab: 'Saduq Faqih (Rantaian Emas Kekeluargaan)',
    nisbah: 'Al-Sahmi Al-Ta’ifi',
    tabaqah: 5,
    tabaqahLabel: 'Tabaqah 5 — Sighar al-Tabi’in',
    birth_year_hijri: 62,
    death_year_hijri: 118,
    locations: ['Taif', 'Hijaz', 'Makkah'],
    teachers: ['syuaib-bin-muhammad', 'said-al-musayyib'],
    students: ['hisham-bin-urwah', 'imam-malik', 'az-zuhri'],
    aliases: ['amr bin syuaib', 'amr bin shuaib', 'عمرو بن شعيب'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'khafif',
    fatherId: 'syuaib-bin-muhammad',
    grandfatherId: 'abdullah-bin-amr',
  },
  {
    canonical_narrator_id: 'abu-khalid-al-wasiti',
    ism: '‘Amr',
    nasab: 'Abu Khalid al-Wasiti (‘Amr bin Khalid al-Qurasyi)',
    namaArab: 'أَبُو خَالِدٍ الْوَاسِطِيُّ عَمْرُو بْنُ خَالِدٍ',
    kunyah: 'Abu Khalid',
    laqab: 'Rawi Musnad al-Imam Zaid',
    nisbah: 'Al-Wasiti Al-Kufi',
    tabaqah: 6,
    tabaqahLabel: 'Tabaqah 6 — Rawi Musnad Imam Zaid',
    birth_year_hijri: 85,
    death_year_hijri: 150,
    locations: ['Wasit', 'Kufah', 'Madinah'],
    teachers: ['imam-zaid'],
    students: ['ibrahim-bin-al-zibriqan'],
    aliases: ['abu khalid al-wasiti', 'abu khalid', 'أبو خالد', 'أبو خالد الواسطي'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'khafif',
  },
  // --- Muhaddithin & Huffaz Utama (Rujukan Kitab Rijal & Syarah) ---
  {
    canonical_narrator_id: 'ibnu-hajar',
    ism: 'Ahmad',
    nasab: "Al-Hafiz Ahmad bin 'Ali bin Hajar al-'Asqalani",
    namaArab: 'الْحَافِظُ أَحْمَدُ بْنُ عَلِيِّ بْنِ حَجَرٍ الْعَسْقَلَانِيُّ',
    kunyah: 'Abu al-Fadl',
    laqab: 'Amir al-Mu’minin fi al-Hadith · Al-Hafiz',
    nisbah: 'Al-‘Asqalani Al-Misri Al-Syafi’i',
    tabaqah: 13,
    tabaqahLabel: 'Imam Huffaz & Pengarang Tahdhib / Taqrib al-Tahdhib',
    birth_year_hijri: 773,
    death_year_hijri: 852,
    locations: ['Kaherah', 'Makkah', 'Madinah', 'Syam', 'Yaman'],
    teachers: ['al-mizzi', 'al-dhahabi'],
    students: ['al-suyuti'],
    aliases: [
      'ibn hajar',
      'ibnu hajar',
      "ibn hajar al-'asqalani",
      'al-hafiz ibn hajar',
      'hafiz ibn hajar',
      'ابن حجر',
      'الحافظ ابن حجر',
      'ابن حجر العسقلاني',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'imam-al-nawawi',
    ism: 'Yahya',
    nasab: 'Imam Muhyi al-Din Yahya bin Syaraf al-Nawawi',
    namaArab: 'الإِمَامُ مُحْيِي الدِّينِ يَحْيَى بْنُ شَرَفٍ النَّوَوِيُّ',
    kunyah: 'Abu Zakariyya',
    laqab: 'Al-Imam Al-Hafiz · Muhyi al-Din',
    nisbah: 'Al-Nawawi Al-Dimasyqi Al-Syafi’i',
    tabaqah: 12,
    tabaqahLabel: 'Imam Muhaddith & Pensyarah Sahih Muslim',
    birth_year_hijri: 631,
    death_year_hijri: 676,
    locations: ['Nawa', 'Damsyik'],
    teachers: ['imam-muslim'],
    students: ['al-mizzi'],
    aliases: [
      'imam al-nawawi',
      'imam nawawi',
      'al-nawawi',
      'nawawi',
      'النووي',
      'الإمام النووي',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'al-mizzi',
    ism: 'Yusuf',
    nasab: 'Al-Hafiz Jamal al-Din Yusuf bin al-Zaki al-Mizzi',
    namaArab: 'الْحَافِظُ جَمَالُ الدِّينِ يُوسُفُ بْنُ الزَّكِيِّ الْمِزِّيُّ',
    kunyah: 'Abu al-Hajjaj',
    laqab: 'Al-Hafiz Al-Kabir · Sahib Tahdhib al-Kamal',
    nisbah: 'Al-Mizzi Al-Dimasyqi',
    tabaqah: 12,
    tabaqahLabel: 'Imam Rijal · Pengarang Tahdhib al-Kamal',
    birth_year_hijri: 654,
    death_year_hijri: 742,
    locations: ['Halab', 'Damsyik', 'Kaherah', 'Makkah', 'Madinah'],
    teachers: ['imam-al-nawawi'],
    students: ['al-dhahabi', 'ibnu-hajar'],
    aliases: ['al-mizzi', 'imam al-mizzi', 'al-hafiz al-mizzi', 'المزي', 'الحافظ المزي'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'al-dhahabi',
    ism: 'Muhammad',
    nasab: 'Al-Hafiz Syams al-Din Muhammad bin Ahmad al-Dhahabi',
    namaArab: 'الْحَافِظُ شَمْسُ الدِّينِ مُحَمَّدُ بْنُ أَحْمَدَ الذَّهَبِيُّ',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Mu’arrikh al-Islam · Al-Hafiz',
    nisbah: 'Al-Dhahabi Al-Dimasyqi',
    tabaqah: 12,
    tabaqahLabel: 'Imam Rijal & Sejarawan Hadis',
    birth_year_hijri: 673,
    death_year_hijri: 748,
    locations: ['Damsyik', 'Kaherah', 'Makkah'],
    teachers: ['al-mizzi'],
    students: ['ibnu-hajar'],
    aliases: ['al-dhahabi', 'adz-dzahabi', 'imam al-dhahabi', 'الذهبي', 'الحافظ الذهبي'],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  // --- Homonym Group: Al-Hakim al-Naisaburi (w. 405H) vs Abu Ahmad al-Hakim al-Kabir (w. 378H) ---
  {
    canonical_narrator_id: 'al-hakim-al-naisaburi',
    ism: 'Muhammad',
    nasab: 'Muhammad bin ‘Abdillah bin Muhammad al-Hakim al-Naisaburi (Ibn al-Bayyi‘)',
    namaArab: 'أَبُو عَبْدِ اللَّهِ مُحَمَّدُ بْنُ عَبْدِ اللَّهِ الْحَاكِمُ النَّيْسَابُورِيُّ (ابْنُ الْبَيِّعِ)',
    kunyah: 'Abu ‘Abdillah',
    laqab: 'Al-Hakim · Imam al-Muhaddithin · Pengarang Al-Mustadrak & Al-Kuna',
    nisbah: 'Al-Naisaburi Al-Syafi‘i',
    tabaqah: 11,
    tabaqahLabel: 'Tabaqah 11 — Huffaz Pengarang Kitab Induk (w. 405 H)',
    birth_year_hijri: 321,
    death_year_hijri: 405,
    locations: ['Naisabur', 'Khurasan', 'Baghdad', 'Hijaz'],
    teachers: ['abu-ahmad-al-hakim-al-kabir', 'al-daraquthni', 'ibnu-hibban'],
    students: ['imam-baihaqi', 'abu-dharr-al-harawi'],
    aliases: [
      'al-hakim al-naisaburi',
      'abu abdillah al-hakim',
      'ibn al-bayyi',
      'imam al-hakim',
      'الحاكم النيسابوري',
      'أبو عبد الله الحاكم',
      'ابن البيع',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    homonym_group: 'al-hakim',
    rijalModuleId: 'imam-hakim',
  },
  {
    canonical_narrator_id: 'abu-ahmad-al-hakim-al-kabir',
    ism: 'Muhammad',
    nasab: 'Abu Ahmad Muhammad bin Muhammad bin Ahmad bin Ishaq al-Naisaburi al-Hakim al-Kabir',
    namaArab: 'أَبُو أَحْمَدَ مُحَمَّدُ بْنُ مُحَمَّدِ بْنِ أَحْمَدَ النَّيْسَابُورِيُّ الْحَاكِمُ الْكَبِيرُ',
    kunyah: 'Abu Ahmad',
    laqab: 'Al-Hakim al-Kabir · Pengarang Al-Kuna wa al-Asma’ (Guru kepada Al-Hakim Abu ‘Abdillah)',
    nisbah: 'Al-Karabisi Al-Naisaburi',
    tabaqah: 10,
    tabaqahLabel: 'Tabaqah 10 — Huffaz Kibar Naisabur (w. 378 H)',
    birth_year_hijri: 285,
    death_year_hijri: 378,
    locations: ['Naisabur', 'Khurasan', 'Makkah', 'Syam', 'Iraq'],
    teachers: ['ibnu-khuzaimah', 'abu-al-abbas-al-sarraj'],
    students: ['al-hakim-al-naisaburi', 'abu-nuaym-al-asbahani'],
    aliases: [
      'abu ahmad al-hakim',
      'al-hakim al-kabir',
      'abu ahmad al-hakim al-kabir',
      'أبو أحمد الحاكم',
      'الحاكم الكبير',
      'أبو أحمد الحاكم الكبير',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    homonym_group: 'al-hakim',
    rijalModuleId: 'abu-ahmad-al-hakim-al-kabir',
  },
  // --- Tambahan Kanonik Kritis: Al-Asla', Tawus, Abdullah bin Tawus, Ibn Jurayj, Yahya bin Yahya, Qutaibah, Maimunah ---
  {
    canonical_narrator_id: 'al-asla-bin-syarik',
    ism: "Al-Asla'",
    nasab: "Al-Asla' bin Syarik bin 'Awf al-A'raji al-Tamimi",
    namaArab: 'الْأَسْلَعُ بْنُ شَرِيكِ بْنِ عَوْفٍ الْأَعْرَجِيُّ التَّمِيمِيُّ رَضِيَ اللَّهُ عَنْهُ',
    kunyah: 'Abu al-Asla‘ (Sahabat & Khadim Rahilah Rasulullah ﷺ)',
    laqab: 'Sahabat Nabi ﷺ · Sahib Rahilah Rasulullah ﷺ',
    nisbah: 'Al-Tamimi Al-Basri',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat Nabi ﷺ',
    birth_year_hijri: -18,
    death_year_hijri: 55,
    tahunWafatRecorded: '~55 H (Tabaqah Sahabat Basrah — rujuk Al-Isabah, Al-Tabaqat & Tahdhib al-Kamal)',
    sumber_tahun_wafat: 'Tahdhib al-Kamal (Al-Mizzi), Taqrib al-Tahdhib (Ibn Hajar) & Al-Tabaqat al-Kubra (Ibn Sa‘d) — anggaran era Sahabat',
    tahun_wafat_status: 'dianggar_ikut_kaedah_rijal_dan_darjat_hadis',
    locations: ['Madinah', 'Basrah', 'Hijaz'],
    teachers: ['rasulullah'],
    students: ['raja-bin-haiwah', 'hizam-bin-hizam'],
    aliases: [
      "al-asla'",
      'al-asla',
      "al-asla' bin syarik",
      'al-asla bin syarik',
      'al-asla bin sharik',
      'الأسلع',
      'الاسلع',
      'الأسلع بن شريك',
      'الاسلع بن شريك',
      'الأسلع بن شريك بن عوف',
    ],
    kunyah_aliases: ['Abu al-Asla‘', 'Sahib Rahilah Rasulullah ﷺ'],
    title_aliases: ['Sahabat Nabi ﷺ', 'Khadim Rasulullah ﷺ'],
    kunaSyncSources: [
      "Al-Kuna wa al-Asma' — Imam al-Dulabi (w. 310 H)",
      "Al-Kuna wa al-Asma' — Abu Ahmad al-Hakim al-Kabir (w. 378 H)",
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'tawus-bin-kaysan',
    ism: 'Tawus',
    nasab: 'Tawus bin Kaysan al-Yamani al-Himyari',
    namaArab: 'طَاوُسُ بْنُ كَيْسَانَ الْيَمَانِيُّ الْحِمْيَرِيُّ',
    kunyah: 'Abu ‘Abd al-Rahman',
    laqab: 'Imam Ahl al-Yaman · Thiqah Faqih Fadil',
    nisbah: 'Al-Yamani Al-Janadi Al-Makki',
    tabaqah: 3,
    tabaqahLabel: 'Tabaqah 3 — Ausat al-Tabi’in (Yaman & Makkah)',
    birth_year_hijri: 33,
    death_year_hijri: 106,
    tahunLahirRecorded: '33 H',
    tahunWafatRecorded: '106 H',
    sumber_tahun_wafat: 'Al-Kamal, Tahdhib al-Kamal (Al-Mizzi) & Taqrib al-Tahdhib (Ibn Hajar)',
    tahun_wafat_status: 'direkodkan_4_kitab_rijal',
    locations: ['Yaman', 'Makkah', 'Hijaz', 'Madinah'],
    teachers: ['ibnu-abbas', 'ibnu-umar', 'abu-hurairah', 'aisyah'],
    students: ['abdullah-bin-tawus', 'ibn-jurayj', 'az-zuhri', 'amr-bin-dinar'],
    aliases: [
      'tawus',
      'thawus',
      'tawus bin kaysan',
      'thawus bin kaisan',
      'طاوس',
      'طاووس',
      'طاوس بن كيسان',
      'أبو عبد الرحمن طاوس',
    ],
    kunyah_aliases: ['Abu ‘Abd al-Rahman al-Yamani'],
    kunaSyncSources: [
      "Al-Kuna wa al-Asma' — Imam Muslim (w. 261 H)",
      "Al-Kuna wa al-Asma' — Imam al-Nasa'i (w. 303 H)",
      "Al-Kuna wa al-Asma' — Imam al-Dulabi (w. 310 H)",
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'abdullah-bin-tawus',
    ism: '‘Abdullah',
    nasab: '‘Abdullah bin Tawus bin Kaysan al-Yamani',
    namaArab: 'عَبْدُ اللَّهِ بْنُ طَاوُسِ بْنِ كَيْسَانَ الْيَمَانِيُّ',
    kunyah: 'Abu Muhammad',
    laqab: 'Thiqah Fadil ‘Abid',
    nisbah: 'Al-Yamani',
    tabaqah: 6,
    tabaqahLabel: 'Tabaqah 6 — Sighar al-Tabi’in / Kibar Atba’',
    birth_year_hijri: 72,
    death_year_hijri: 132,
    tahunLahirRecorded: '~72 H',
    tahunWafatRecorded: '132 H',
    sumber_tahun_wafat: 'Tahdhib al-Kamal (Al-Mizzi), Tahdhib al-Tahdhib & Taqrib al-Tahdhib (Ibn Hajar)',
    tahun_wafat_status: 'direkodkan_4_kitab_rijal',
    locations: ['Yaman', 'Makkah', 'Hijaz'],
    teachers: ['tawus-bin-kaysan'],
    students: ['ibn-jurayj', 'mamar-bin-rasyid', 'imam-malik', 'sufyan-bin-uyainah', 'abdurrazzaq-al-sanani'],
    aliases: [
      'abdullah bin tawus',
      'abdullah bin thawus',
      'ibn tawus',
      'عبد الله بن طاوس',
      'عبد الله بن طاووس',
      'ابن طاوس',
    ],
    kunyah_aliases: ['Abu Muhammad al-Yamani'],
    kunaSyncSources: [
      "Al-Kuna wa al-Asma' — Imam Muslim (w. 261 H)",
      "Al-Kuna wa al-Asma' — Imam al-Dulabi (w. 310 H)",
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
    fatherId: 'tawus-bin-kaysan',
  },
  {
    canonical_narrator_id: 'ibn-jurayj',
    ism: '‘Abd al-Malik',
    nasab: '‘Abd al-Malik bin ‘Abd al-‘Aziz bin Jurayj al-Makki',
    namaArab: 'عَبْدُ الْمَلِكِ بْنُ عَبْدِ الْعَزِيزِ بْنِ جُرَيْجٍ الْمَكِّيُّ',
    kunyah: 'Abu al-Walid / Abu Khalid',
    laqab: 'Imam Ahl al-Hijaz · Thiqah Faqih Fadil (Mudallis Martabat 3)',
    nisbah: 'Al-Umawi Al-Makki',
    tabaqah: 6,
    tabaqahLabel: 'Tabaqah 6 — Kibar Atba’ al-Tabi’in Makkah (w. 150 H)',
    birth_year_hijri: 80,
    death_year_hijri: 150,
    tahunLahirRecorded: '80 H',
    tahunWafatRecorded: '150 H',
    sumber_tahun_wafat: 'Al-Kamal, Tahdhib al-Kamal (Al-Mizzi) & Taqrib al-Tahdhib (Ibn Hajar)',
    tahun_wafat_status: 'direkodkan_4_kitab_rijal',
    locations: ['Makkah', 'Hijaz', 'Yaman', 'Baghdad'],
    teachers: ['ata-bin-abi-rabah', 'abdullah-bin-tawus', 'tawus-bin-kaysan', 'az-zuhri', 'nafi'],
    students: ['abdurrazzaq-al-sanani', 'yahya-al-qattan', 'sufyan-bin-uyainah', 'waki-bin-al-jarrah', 'yahya-bin-yahya-al-tamimi', 'qutaibah-bin-said'],
    aliases: [
      'ibn jurayj',
      'ibnu juraij',
      'ibn juraij',
      'abd al-malik bin abd al-aziz bin jurayj',
      'abdul malik bin jurayj',
      'ابن جريج',
      'عبد الملك بن عبد العزيز بن جريج',
      'أبو الوليد ابن جريج',
      'أبو خالد ابن جريج',
    ],
    kunyah_aliases: ['Abu al-Walid al-Makki', 'Abu Khalid al-Makki'],
    kunaSyncSources: [
      "Al-Kuna wa al-Asma' — Imam Muslim (w. 261 H)",
      "Al-Kuna wa al-Asma' — Imam al-Nasa'i (w. 303 H)",
      "Al-Kuna wa al-Asma' — Imam al-Dulabi (w. 310 H)",
      'Al-Kuna — Imam al-Hakim al-Naisaburi (w. 405 H)',
      "Al-Kuna wa al-Asma' — Abu Ahmad al-Hakim al-Kabir (w. 378 H)",
    ],
    is_mudallis: true,
    tadlis_level: 'heavy',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'ata-bin-abi-rabah',
    ism: '‘Ata’',
    nasab: '‘Ata’ bin Abi Rabah (Aslam) al-Makki',
    namaArab: 'عَطَاءُ بْنُ أَبِي رَبَاحٍ الْمَكِّيُّ',
    kunyah: 'Abu Muhammad',
    laqab: 'Mufti Makkah · Thiqah Faqih Fadil',
    nisbah: 'Al-Qurasyi Al-Makki',
    tabaqah: 3,
    tabaqahLabel: 'Tabaqah 3 — Ausat al-Tabi’in Makkah',
    birth_year_hijri: 27,
    death_year_hijri: 114,
    tahunLahirRecorded: '27 H',
    tahunWafatRecorded: '114 H',
    sumber_tahun_wafat: 'Tahdhib al-Kamal (Al-Mizzi) & Taqrib al-Tahdhib (Ibn Hajar)',
    tahun_wafat_status: 'direkodkan_4_kitab_rijal',
    locations: ['Makkah', 'Hijaz', 'Madinah'],
    teachers: ['ibnu-abbas', 'aisyah', 'abu-hurairah', 'ibnu-umar'],
    students: ['ibn-jurayj', 'az-zuhri', 'amr-bin-dinar'],
    aliases: ['ata bin abi rabah', 'atha bin abi rabah', 'عطاء بن أبي رباح', 'عطاء'],
    kunyah_aliases: ['Abu Muhammad al-Makki'],
    kunaSyncSources: ["Al-Kuna wa al-Asma' — Imam Muslim (w. 261 H)"],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'mamar-bin-rasyid',
    ism: 'Ma‘mar',
    nasab: 'Ma‘mar bin Rasyid al-Azdi al-Basri al-Yamani',
    namaArab: 'مَعْمَرُ بْنُ رَاشِدٍ الْأَزْدِيُّ الْبَصْرِيُّ',
    kunyah: 'Abu ‘Urwah',
    laqab: 'Thiqah Thabt Fadil',
    nisbah: 'Al-Azdi Al-Basri Al-San‘ani',
    tabaqah: 7,
    tabaqahLabel: 'Tabaqah 7 — Kibar Atba’ al-Tabi’in',
    birth_year_hijri: 95,
    death_year_hijri: 153,
    tahunLahirRecorded: '95 H',
    tahunWafatRecorded: '153 H',
    sumber_tahun_wafat: 'Tahdhib al-Kamal (Al-Mizzi) & Taqrib al-Tahdhib (Ibn Hajar)',
    tahun_wafat_status: 'direkodkan_4_kitab_rijal',
    locations: ['Basrah', 'Yaman', 'Madinah', 'Hijaz'],
    teachers: ['az-zuhri', 'qatadah', 'abdullah-bin-tawus'],
    students: ['abdurrazzaq-al-sanani', 'sufyan-al-thawri', 'sufyan-bin-uyainah'],
    aliases: ['mamar', "ma'mar", 'mamar bin rasyid', "ma'mar bin rashid", 'معمر', 'معمر بن راشد'],
    kunyah_aliases: ['Abu ‘Urwah al-Basri'],
    kunaSyncSources: ["Al-Kuna wa al-Asma' — Imam al-Nasa'i (w. 303 H)"],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'abdurrazzaq-al-sanani',
    ism: '‘Abd al-Razzaq',
    nasab: '‘Abd al-Razzaq bin Hammam al-Himyari al-San‘ani',
    namaArab: 'عَبْدُ الرَّزَّاقِ بْنُ هَمَّامٍ الصَّنْعَانِيُّ',
    kunyah: 'Abu Bakr',
    laqab: 'Al-Hafiz · Sahib al-Musannaf',
    nisbah: 'Al-San‘ani Al-Yamani',
    tabaqah: 9,
    tabaqahLabel: 'Tabaqah 9 — Sighar Atba’ al-Tabi’in',
    birth_year_hijri: 126,
    death_year_hijri: 211,
    tahunLahirRecorded: '126 H',
    tahunWafatRecorded: '211 H',
    sumber_tahun_wafat: 'Tahdhib al-Kamal (Al-Mizzi) & Taqrib al-Tahdhib (Ibn Hajar)',
    tahun_wafat_status: 'direkodkan_4_kitab_rijal',
    locations: ['Yaman', 'Makkah', 'Hijaz'],
    teachers: ['ibn-jurayj', 'mamar-bin-rasyid', 'sufyan-al-thawri', 'imam-malik', 'abdullah-bin-tawus'],
    students: ['imam-ahmad', 'yahya-bin-main', 'ishaq-bin-rahawaih'],
    aliases: ['abdurrazzaq', 'abd al-razzaq', 'abdurrazzaq al-sanani', 'عبد الرزاق', 'عبد الرزاق بن همام'],
    kunyah_aliases: ['Abu Bakr al-San‘ani'],
    kunaSyncSources: ["Al-Kuna wa al-Asma' — Imam al-Dulabi (w. 310 H)"],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'yahya-bin-yahya-al-tamimi',
    ism: 'Yahya',
    nasab: 'Yahya bin Yahya bin Bakr al-Tamimi al-Naisaburi',
    namaArab: 'يَحْيَى بْنُ يَحْيَى بْنِ بَكْرٍ التَّمِيمِيُّ النَّيْسَابُورِيُّ',
    kunyah: 'Abu Zakariyya',
    laqab: 'Imam Ahl Khurasan · Thiqah Thabt',
    nisbah: 'Al-Tamimi Al-Naisaburi',
    tabaqah: 10,
    tabaqahLabel: 'Tabaqah 10 — Kibar Syuyukh Al-Bukhari & Muslim',
    birth_year_hijri: 142,
    death_year_hijri: 226,
    tahunLahirRecorded: '142 H',
    tahunWafatRecorded: '226 H',
    sumber_tahun_wafat: 'Tahdhib al-Kamal (Al-Mizzi) & Taqrib al-Tahdhib (Ibn Hajar)',
    tahun_wafat_status: 'direkodkan_4_kitab_rijal',
    locations: ['Naisabur', 'Hijaz', 'Madinah', 'Makkah', 'Iraq'],
    teachers: ['imam-malik', 'sufyan-bin-uyainah', 'ibn-jurayj', 'al-laith-bin-sad', 'hushaim'],
    students: ['imam-bukhari', 'imam-muslim'],
    aliases: ['yahya bin yahya', 'yahya bin yahya al-tamimi', 'يحيى بن يحيى', 'يحيى بن يحيى التميمي', 'يحيى بن يحيى النيسابوري'],
    kunyah_aliases: ['Abu Zakariyya al-Naisaburi'],
    kunaSyncSources: [
      "Al-Kuna wa al-Asma' — Imam Muslim (w. 261 H)",
      'Al-Kuna — Imam al-Hakim al-Naisaburi (w. 405 H)',
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'qutaibah-bin-said',
    ism: 'Qutaibah',
    nasab: 'Qutaibah bin Sa‘id bin Jamil al-Thaqafi al-Baghlani',
    namaArab: 'قُتَيْبَةُ بْنُ سَعِيدِ بْنِ جَمِيلٍ الثَّقَفِيُّ الْبَغْلَانِيُّ',
    kunyah: 'Abu Raja’',
    laqab: 'Thiqah Thabt · Syaikh al-A’immah',
    nisbah: 'Al-Thaqafi Al-Balkhi',
    tabaqah: 10,
    tabaqahLabel: 'Tabaqah 10 — Kibar Syuyukh Kutub al-Sittah',
    birth_year_hijri: 149,
    death_year_hijri: 240,
    tahunLahirRecorded: '149 H',
    tahunWafatRecorded: '240 H',
    sumber_tahun_wafat: 'Al-Kamal, Tahdhib al-Kamal (Al-Mizzi) & Taqrib al-Tahdhib (Ibn Hajar)',
    tahun_wafat_status: 'direkodkan_4_kitab_rijal',
    locations: ['Balkh', 'Hijaz', 'Madinah', 'Makkah', 'Iraq', 'Mesir'],
    teachers: ['imam-malik', 'al-laith-bin-sad', 'sufyan-bin-uyainah', 'ibn-jurayj', 'waki-bin-al-jarrah'],
    students: ['imam-bukhari', 'imam-muslim', 'imam-abu-daud', 'imam-tirmidzi', 'imam-nasai'],
    aliases: ['qutaibah', 'qutaibah bin said', 'qutaybah bin said', 'قتيبة', 'قتيبة بن سعيد'],
    kunyah_aliases: ['Abu Raja’ al-Baghlani'],
    kunaSyncSources: [
      "Al-Kuna wa al-Asma' — Imam al-Nasa'i (w. 303 H)",
      "Al-Kuna wa al-Asma' — Abu Ahmad al-Hakim al-Kabir (w. 378 H)",
    ],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
  {
    canonical_narrator_id: 'maimunah-bint-al-harith',
    ism: 'Maimunah',
    nasab: 'Ummul Mukminin Maimunah binti al-Harith al-Hilaliyyah',
    namaArab: 'أُمُّ الْمُؤْمِنِينَ مَيْمُونَةُ بِنْتُ الْحَارِثِ الْهِلَالِيَّةُ رَضِيَ اللَّهُ عَنْهَا',
    kunyah: 'Ummul Mukminin (Khalah kepada Ibnu ‘Abbas r.a.)',
    laqab: 'Ummul Mukminin · Sahabiyyah Nabi ﷺ',
    nisbah: 'Al-Hilaliyyah Al-Madaniyyah',
    tabaqah: 1,
    tabaqahLabel: 'Tabaqah 1 — Sahabat / Ummahat al-Mukminin',
    birth_year_hijri: -29,
    death_year_hijri: 51,
    tahunWafatRecorded: '51 H',
    sumber_tahun_wafat: 'Tahdhib al-Kamal (Al-Mizzi), Taqrib al-Tahdhib & Al-Tabaqat al-Kubra (Ibn Sa‘d)',
    tahun_wafat_status: 'direkodkan_4_kitab_rijal',
    locations: ['Makkah', 'Madinah', 'Sarif'],
    teachers: ['rasulullah'],
    students: ['ibnu-abbas', 'kuraib-maula-ibn-abbas', 'yazid-bin-al-asamm'],
    aliases: ['maimunah', 'maymunah', 'maimunah binti al-harith', 'ميمونة', 'ميمونة بنت الحارث', 'خالتي ميمونة'],
    kunyah_aliases: ['Ummul Mukminin Maimunah'],
    kunaSyncSources: ["Al-Kuna wa al-Asma' — Imam Muslim (w. 261 H)"],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'tamm',
  },
];

const ARABIC_ONES_MAP: Record<string, number> = {
  احد: 1,
  احدى: 1,
  احدي: 1,
  واحد: 1,
  واحده: 1,
  اثنين: 2,
  اثنان: 2,
  اثنتين: 2,
  ثنتين: 2,
  ثلاث: 3,
  ثلاثه: 3,
  اربع: 4,
  اربعه: 4,
  خمس: 5,
  خمسه: 5,
  ست: 6,
  سته: 6,
  سبع: 7,
  سبعه: 7,
  ثمان: 8,
  ثماني: 8,
  ثمانيه: 8,
  تسع: 9,
  تسعه: 9,
  عشر: 10,
  عشره: 10,
};

const ARABIC_TENS_MAP: Record<string, number> = {
  عشرين: 20,
  عشرون: 20,
  ثلاثين: 30,
  ثلاثون: 30,
  اربعين: 40,
  اربعون: 40,
  خمسين: 50,
  خمسون: 50,
  ستين: 60,
  ستون: 60,
  سبعين: 70,
  سبعون: 70,
  ثمانين: 80,
  ثمانون: 80,
  تسعين: 90,
  تسعون: 90,
};

/**
 * Parses Arabic word-form death years (e.g., "سنة ثمانين", "سنة ثلاث وعشرين ومائة", "بعد المائة", "قريبا من مائتين")
 * as well as Arabic-Indic and Western digits into a normalized Hijri year string and integer.
 */
export function parseArabicWordDeathYear(
  rawText: string | null | undefined
): { yearInt: number | null; formattedYear: string | null } {
  if (!rawText) return { yearInt: null, formattedYear: null };

  // Convert Arabic-Indic digits (٠-٩) to Western digits (0-9)
  const westernized = rawText.replace(/[٠-٩]/g, (d) =>
    String(d.charCodeAt(0) - 0x0660)
  );

  // 1. Direct numeric match
  const numMatch = westernized.match(/(?:w\.|wafat|توفي|مات|سنة|عام)?\s*(\d{2,4})\s*(?:h|هـ|ه)?/i);
  if (numMatch) {
    const yr = parseInt(numMatch[1], 10);
    if (yr >= 1 && yr <= 1500) {
      return { yearInt: yr, formattedYear: `w. ${yr} H` };
    }
  }

  // 2. Arabic word-form parsing
  const norm = westernized
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[إأآٱا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .toLowerCase();

  if (norm.includes('بعد المايه') || norm.includes('بعد المائه')) {
    return { yearInt: 105, formattedYear: 'w. ~105 H (بعد المائة)' };
  }
  if (norm.includes('قريبا من مايتين') || norm.includes('قريبا من مائتين')) {
    return { yearInt: 198, formattedYear: 'w. ~198 H (قريبا من مائتين)' };
  }
  if (norm.includes('بعد المايتين') || norm.includes('بعد المائتين')) {
    return { yearInt: 205, formattedYear: 'w. ~205 H (بعد المائتين)' };
  }

  let total = 0;
  let foundWordNumber = false;

  if (norm.includes('ثلاثمايه') || norm.includes('ثلاث مايه') || norm.includes('ثلاثمائه')) {
    total += 300;
    foundWordNumber = true;
  } else if (norm.includes('اربعمايه') || norm.includes('اربع مايه') || norm.includes('اربعمائه')) {
    total += 400;
    foundWordNumber = true;
  } else if (norm.includes('مايتين') || norm.includes('مائتين') || norm.includes('ميتين')) {
    total += 200;
    foundWordNumber = true;
  } else if (norm.includes('مايه') || norm.includes('مائه') || norm.includes('ميه')) {
    total += 100;
    foundWordNumber = true;
  }

  const tokens = norm.split(/[\s،,.()]+/).map((t) => t.replace(/^و/, ''));
  for (const tok of tokens) {
    if (ARABIC_TENS_MAP[tok] !== undefined) {
      total += ARABIC_TENS_MAP[tok];
      foundWordNumber = true;
    } else if (ARABIC_ONES_MAP[tok] !== undefined) {
      total += ARABIC_ONES_MAP[tok];
      foundWordNumber = true;
    }
  }

  if (foundWordNumber && total >= 10 && total <= 1000) {
    return { yearInt: total, formattedYear: `w. ${total} H` };
  }

  return { yearInt: null, formattedYear: null };
}

// Parse hijri year from text like "w. 197 H", "w. 57 H / 58 H", or Arabic word-form "سنة ثمانين"
function parseHijriYear(str: string | undefined, fallback: number): number {
  if (!str) return fallback;
  const parsed = parseArabicWordDeathYear(str);
  if (parsed.yearInt !== null) return parsed.yearInt;
  const m = str.match(/(\d{2,4})/);
  return m ? parseInt(m[1], 10) : fallback;
}

// Merge RIJAL_DATA, CORE_RIJAL_CHRONOLOGY & ARABIC_RIJAL_FALLBACK_DICT into unified deduplicated canonical registry
const CANONICAL_REGISTRY_MAP: Map<string, CanonicalNarratorProfile> = (() => {
  const map = new Map<string, CanonicalNarratorProfile>();
  for (const prof of CANONICAL_NARRATORS_CORE) {
    const chrono = CORE_RIJAL_CHRONOLOGY[prof.canonical_narrator_id];
    map.set(prof.canonical_narrator_id, {
      ...prof,
      tahunLahirRecorded: chrono ? chrono.tahunLahir : `${prof.birth_year_hijri} H`,
      tahunWafatRecorded: chrono ? chrono.tahunWafatDetail : `${prof.death_year_hijri} H`,
      tahunLiqa: chrono ? chrono.tahunLiqa : null,
      tahunJadiMurid: chrono ? chrono.tahunJadiMurid : null,
      statusKelengkapanMedan: chrono
        ? chrono.statusKelengkapanMedan
        : {
            tahunLahir: 'direkodkan',
            tahunWafat: 'direkodkan',
            tahunLiqa: 'tidak_direkodkan',
            tahunJadiMurid: 'tidak_direkodkan',
          },
      ambiguityReasons: [],
    });
  }
  for (const r of RIJAL_DATA) {
    if (map.has(r.id)) continue;
    const chrono = CORE_RIJAL_CHRONOLOGY[r.id];
    const death = parseHijriYear(
      r.tahunWafat,
      r.kategori === 'Sahabat' ? 65 : r.kategori === "Tabi'in" ? 120 : 250
    );
    const birth = Math.max(-45, death - 68);
    const tabNum = r.kategori === 'Sahabat' ? 1 : r.kategori === "Tabi'in" ? 4 : 10;
    const kunyahPrimary = (r.kunyah || '').split('·')[0].trim();
    const isKhafif = /saduq|hasan|khafif/i.test(r.jarhWaTadil);
    const isDaif = /daif|da'if|layyin/i.test(r.jarhWaTadil);
    const isKadzdzab = /kadzdzab|wadda|maudu|matruk/i.test(r.jarhWaTadil);
    const isMudallis = /mudallis|tadlis/i.test(`${r.jarhWaTadil} ${r.pandanganUlama}`);

    map.set(r.id, {
      canonical_narrator_id: r.id,
      ism: r.nama.split(' ')[0] ?? r.nama,
      nasab: r.nama,
      namaArab: r.namaArab,
      kunyah: kunyahPrimary || 'Tidak direkodkan dalam teks',
      laqab: (r.kunyah || '').split('·').slice(1).join(' · ').trim() || r.kategori,
      nisbah: r.negeri,
      tabaqah: tabNum,
      tabaqahLabel: r.tabaqah,
      birth_year_hijri: birth,
      death_year_hijri: death,
      tahunLahirRecorded: chrono ? chrono.tahunLahir : null,
      tahunWafatRecorded: chrono ? chrono.tahunWafatDetail : r.tahunWafat,
      tahunLiqa: chrono ? chrono.tahunLiqa : null,
      tahunJadiMurid: chrono ? chrono.tahunJadiMurid : null,
      statusKelengkapanMedan: chrono
        ? chrono.statusKelengkapanMedan
        : {
            tahunLahir: 'tidak_direkodkan',
            tahunWafat: r.tahunWafat ? 'direkodkan' : 'tidak_direkodkan',
            tahunLiqa: 'tidak_direkodkan',
            tahunJadiMurid: 'tidak_direkodkan',
          },
      ambiguityReasons: [],
      locations: r.negeri
        .split(/[,&/]/)
        .map((s) => s.trim())
        .filter(Boolean),
      teachers: r.guruUtama.map((g) => g.toLowerCase()),
      students: r.muridUtama.map((s) => s.toLowerCase()),
      aliases: [
        r.nama.toLowerCase(),
        r.nama.replace(/\s+r\.a\.$/i, '').toLowerCase(),
        r.namaArab,
        ...(kunyahPrimary && kunyahPrimary.length >= 5 ? [kunyahPrimary.toLowerCase()] : []),
      ],
      is_mudallis: isMudallis,
      tadlis_level: isMudallis ? 'light' : 'none',
      adalah: isKadzdzab ? 'kadzdzab' : isDaif ? 'mastur' : 'adil',
      dabt: isKadzdzab ? 'matruk' : isDaif ? 'daif' : isKhafif ? 'khafif' : 'tamm',
      rijalModuleId: r.id,
    });
  }
  for (const [aliasKey, fb] of Object.entries(ARABIC_RIJAL_FALLBACK_DICT)) {
    const canonicalId = resolveCanonicalRijalId(fb.id || aliasKey);
    const existing = map.get(canonicalId);
    if (existing) {
      if (!existing.aliases.includes(fb.nama.toLowerCase())) {
        existing.aliases.push(fb.nama.toLowerCase());
      }
      if (fb.namaArab && !existing.aliases.includes(fb.namaArab)) {
        existing.aliases.push(fb.namaArab);
      }
      continue;
    }
    const death = parseHijriYear(fb.wafatArab, 150);
    const birth = Math.max(-45, death - 68);
    map.set(canonicalId, {
      canonical_narrator_id: canonicalId,
      ism: fb.nama.split(' ')[0] ?? fb.nama,
      nasab: fb.nama,
      namaArab: fb.namaArab,
      kunyah: fb.kunyahArab.split('—')[0].trim() || 'Tidak direkodkan dalam teks',
      laqab: fb.kunyahArab,
      nisbah: fb.tabaqahArab,
      tabaqah: /الأُولَى/.test(fb.tabaqahArab) ? 1 : /التَّابِعِينَ/.test(fb.tabaqahArab) ? 4 : 9,
      tabaqahLabel: fb.tabaqahArab,
      birth_year_hijri: birth,
      death_year_hijri: death,
      tahunLahirRecorded: null,
      tahunWafatRecorded: fb.wafatArab || null,
      tahunLiqa: null,
      tahunJadiMurid: null,
      statusKelengkapanMedan: {
        tahunLahir: 'tidak_direkodkan',
        tahunWafat: fb.wafatArab ? 'direkodkan' : 'tidak_direkodkan',
        tahunLiqa: 'tidak_direkodkan',
        tahunJadiMurid: 'tidak_direkodkan',
      },
      ambiguityReasons: [],
      locations: ['Hijaz', 'Iraq'],
      teachers: [],
      students: [],
      aliases: [
        aliasKey.toLowerCase(),
        fb.nama.toLowerCase(),
        fb.nama.replace(/\s+r\.a\.$/i, '').toLowerCase(),
        fb.namaArab,
      ],
      is_mudallis: false,
      tadlis_level: 'none',
      adalah: 'adil',
      dabt: 'tamm',
      rijalModuleId: canonicalId,
    });
  }
  return map;
})();

interface MasterRijalLookupIndex {
  byExactName: Map<string, RijalDirectoryEntry[]>;
  byKunyah: Map<string, RijalDirectoryEntry[]>;
}

let masterRijalLookupCache: MasterRijalLookupIndex | null = null;

function getMasterRijalLookupIndex(): MasterRijalLookupIndex {
  if (masterRijalLookupCache) return masterRijalLookupCache;
  const byExactName = new Map<string, RijalDirectoryEntry[]>();
  const byKunyah = new Map<string, RijalDirectoryEntry[]>();
  const master = getMasterRijalDirectory();

  for (const entry of master) {
    const normName = stripArabicMarks(entry.nama).toLowerCase();
    const normArab = stripArabicMarks(entry.namaArab).toLowerCase();
    const kunyahClean = stripArabicMarks(entry.kunyah.split('(')[0] ?? entry.kunyah).toLowerCase();

    for (const key of [normName, normArab]) {
      if (!key) continue;
      const arr = byExactName.get(key) ?? [];
      arr.push(entry);
      byExactName.set(key, arr);
    }
    if (kunyahClean && kunyahClean.length >= 5) {
      const arr = byKunyah.get(kunyahClean) ?? [];
      arr.push(entry);
      byKunyah.set(kunyahClean, arr);
    }
  }

  masterRijalLookupCache = { byExactName, byKunyah };
  return masterRijalLookupCache;
}

const COMMON_BARE_HOMONYMS = new Set([
  'waki',
  "waki'",
  'sufyan',
  'al-hakim',
  'hakim',
  'malik',
  'hammad',
  'yazid',
  'said',
  "sa'id",
  'salih',
  'ibrahim',
  'ismail',
  'ishaq',
  'yahya',
  'yusuf',
  'abdullah',
  'abdurrahman',
  'muhammad',
  'ali',
  'umar',
  'uthman',
  'utsman',
  'salim',
  'hisham',
  'hisyam',
  'jabir',
  'وكيع',
  'سفيان',
  'الحاكم',
  'مالك',
  'حماد',
  'يزيد',
  'سعيد',
  'محمد',
  'عبد الله',
  'علي',
  'يحيى',
]);

export function getAllCanonicalNarrators(): CanonicalNarratorProfile[] {
  return Array.from(CANONICAL_REGISTRY_MAP.values());
}

export function getHomonymConflictGroups(): {
  groupKey: string;
  label: string;
  members: CanonicalNarratorProfile[];
}[] {
  const groups = new Map<string, CanonicalNarratorProfile[]>();
  for (const prof of CANONICAL_REGISTRY_MAP.values()) {
    if (!prof.homonym_group) continue;
    if (!groups.has(prof.homonym_group)) groups.set(prof.homonym_group, []);
    groups.get(prof.homonym_group)!.push(prof);
  }
  const labelMap: Record<string, string> = {
    waki: "Perawi Senama: Waki' bin al-Jarrah (w. 197H) vs Waki' bin Hudus (w. 129H)",
    sufyan: "Perawi Senama: Sufyan al-Thawri (w. 161H) vs Sufyan bin 'Uyaynah (w. 198H)",
    'al-hakim': 'Perawi Senama: Al-Hakim al-Naisaburi (w. 405H) vs Abu Ahmad al-Hakim al-Kabir (w. 378H)',
    malik: 'Perawi Senama: Malik (مَالِك)',
  };
  return Array.from(groups.entries())
    .filter(([, members]) => members.length >= 2)
    .map(([groupKey, members]) => ({
      groupKey,
      label: labelMap[groupKey] ?? `Senama: ${groupKey}`,
      members,
    }));
}

// ============================================================================
// UTILITI NORMALISASI ARAB & BAHASA MELAYU MALAYSIA (BAHAGIAN 5)
// ============================================================================

export function stripArabicMarks(text: string): string {
  return (text || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[ﷺ\uFDFA\uFDFBﷻؓؒؑ]/g, ' ')
    .replace(/[إأآٱا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[’‘`']/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripHonorificPrayerPhrases(text: string): string {
  const norm = stripArabicMarks(text)
    .replace(/[«»":،,.()\[\]!?؛]/g, ' ')
    .replace(
      /(?:^|\s)(?:صلي الله عليه واله وسلم|صلي الله عليه وسلم|صلى الله عليه واله وسلم|صلى الله عليه وسلم|عليه الصلاه والسلام|عليهما السلام|عليهم السلام|عليهن السلام|عليها السلام|عليه السلام|رضي الله عنهم اجمعين|رضي الله عنهما|رضي الله عنهم|رضي الله عنهن|رضي الله عنها|رضي الله عنه|رحمه الله تعالي|رحمه الله تعالى|رحمهم الله تعالي|رحمهم الله تعالى|رحمهما الله|رحمهن الله|رحمهم الله|رحمها الله|رحمه الله|عز وجل|سبحانه وتعالي|سبحانه وتعالى|تعالي|تعالى)(?=\s|$)/gi,
      ' '
    )
    .replace(
      /(?:^|\s)(?:sallallahu\s+'?alaihi\s+(?:wa\s+alihi\s+)?wa\s+sallam|radiyallahu\s+'?anh(?:um\s+ajma'?in|uma|um|unna|ha|hu)|rahimah(?:um|a)?ullah|s\s*a\s*w|r\s*a|a\s*s)(?=\s|$)/gi,
      ' '
    )
    .replace(/\s+/g, ' ')
    .trim();
  return norm;
}

function buildDiacriticFlexibleArabicPattern(phrase: string): string {
  const DIAC = '[\\u064B-\\u065F\\u0670\\u06D6-\\u06ED\\u0640]*';
  return phrase
    .trim()
    .split(/\s+/)
    .map((word) =>
      Array.from(word)
        .map((ch) => {
          if (ch === 'ا' || ch === 'أ' || ch === 'إ' || ch === 'آ' || ch === 'ٱ') {
            return `[اأإآٱ]${DIAC}`;
          }
          if (ch === 'ي' || ch === 'ى') {
            return `[يى]${DIAC}`;
          }
          if (ch === 'ة' || ch === 'ه') {
            return `[ةه]${DIAC}`;
          }
          return `${ch}${DIAC}`;
        })
        .join('')
    )
    .join('\\s+');
}

const SANAD_DOA_PRECLEAN_ARABIC_PHRASES = [
  'رضي الله عنهم اجمعين',
  'رضي الله عنهما',
  'رضي الله عنهم',
  'رضي الله عنهن',
  'رضي الله عنها',
  'رضي الله عنه',
  'صلى الله عليه واله وسلم',
  'صلى الله عليه وسلم',
  'عليه الصلاة والسلام',
  'عليهما السلام',
  'عليهم السلام',
  'عليهن السلام',
  'عليها السلام',
  'عليه السلام',
  'رحمه الله تعالى',
  'رحمهم الله تعالى',
  'رحمهما الله',
  'رحمهم الله',
  'رحمهن الله',
  'رحمها الله',
  'رحمه الله',
  'سبحانه وتعالى',
  'عز وجل',
  'تعالى',
];

const SANAD_DOA_PRECLEAN_RE = new RegExp(
  `(?:\\(\\s*)?(?:${SANAD_DOA_PRECLEAN_ARABIC_PHRASES.map(buildDiacriticFlexibleArabicPattern).join('|')}|sallallahu\\s+'?alaihi\\s+(?:wa\\s+alihi\\s+)?wa\\s+sallam|radiyallahu\\s+'?anh(?:um\\s+ajma'?in|uma|um|unna|ha|hu)|rahimah(?:um|a)?ullah|\\b(?:s\\.a\\.w\\.?|r\\.a\\.?|a\\.s\\.?)\\b)(?:\\s*\\))?`,
  'gi'
);

/**
 * Menyingkirkan keseluruhan frasa doa & penghormatan daripada teks sanad asal
 * (berbaris penuh, separa, atau tanpa baris) SEBELUM pemecahan rantaian sanad berlaku.
 */
export function preCleanSanadBeforeSplit(rawText: string): string {
  if (!rawText) return '';
  return rawText
    .replace(SANAD_DOA_PRECLEAN_RE, ' ')
    .replace(/[()«»]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeArabicTitleText(text: string): string {
  let out = stripHonorificPrayerPhrases(text).toLowerCase();
  out = out
    .replace(
      /^(?:وحدثنا|واخبرنا|وحدثني|واخبرني|وعن|قال|حدثنا|حدثني|اخبرنا|اخبرني|انبانا|سمعت|عن|ان|يا|الى|على|من)\s+/i,
      ''
    )
    .replace(
      /^(?:telah menceritakan kepada kami|menceritakan kepada kami|mengkhabarkan kepada kami|aku mendengar|daripada|dari|bahawa|berkata|sabda)\s+/i,
      ''
    )
    .replace(/\s+/g, ' ')
    .trim();
  return out;
}

export const PROPHETIC_CANONICAL_PROFILE: CanonicalNarratorProfile = {
  canonical_narrator_id: 'rasulullah',
  ism: 'Muhammad ﷺ',
  nasab: 'Nabi Muhammad bin Abdullah ﷺ (Rasulullah · Al-Mustafa · Habibullah)',
  namaArab: 'رَسُولُ اللَّهِ مُحَمَّدٌ ﷺ',
  kunyah: 'Abu al-Qasim ﷺ · Rujukan Utama Wahyu (Bukan Perawi Rijal)',
  laqab: 'Khatam al-Anbiya’ wa al-Mursalin · Sumber Utama Hadis',
  nisbah: 'Makkah al-Mukarramah & Madinah al-Munawwarah',
  tabaqah: 0,
  tabaqahLabel: 'Sumber Utama Hadis (Nabi Muhammad ﷺ — Bukan Perawi Rijal)',
  birth_year_hijri: -53,
  death_year_hijri: 11,
  tahunLahirRecorded: '12 Rabiulawal Tahun Gajah (~53 SH / 571 M)',
  tahunWafatRecorded: '12 Rabiulawal 11 H',
  tahunLiqa: 'Sumber Utama Wahyu & Talaqqi Para Sahabat r.a.',
  tahunJadiMurid: 'Diutus sebagai Rasul pada usia 40 tahun (~13 SH) · Rujukan Utama Sanad',
  statusKelengkapanMedan: {
    tahunLahir: 'direkodkan',
    tahunWafat: 'direkodkan',
    tahunLiqa: 'direkodkan',
    tahunJadiMurid: 'direkodkan',
  },
  ambiguityReasons: [],
  locations: ['Makkah', 'Madinah'],
  teachers: [],
  students: ['abu-bakar', 'umar-khattab', 'uthman-affan', 'ali-abi-talib', 'abu-hurairah', 'aisyah', 'ibnu-umar', 'ibnu-abbas', 'anas-malik'],
  aliases: [
    'rasulullah',
    'nabi muhammad',
    'an-nabi',
    'al-nabi',
    'al-mustafa',
    'habibullah',
    'رسول الله',
    'النبي',
    'المصطفى',
    'حبيب الله',
  ],
  is_mudallis: false,
  tadlis_level: 'none',
  adalah: 'adil',
  dabt: 'tamm',
};

const PROPHETIC_EXACT_TITLES = new Set([
  'رسول الله',
  'النبي',
  'النبي الامي',
  'النبي محمد',
  'رسول الله محمد',
  'المصطفي',
  'المصطفى',
  'حبيب الله',
  'محمد رسول الله',
  'سيد المرسلين',
  'خاتم الانبياء',
  'خاتم النبيين',
  'نبي الله',
  'صاحب الرساله',
  'rasulullah',
  'rasulullah saw',
  'nabi muhammad',
  'nabi muhammad saw',
  'muhammad saw',
  'muhammad rasulullah',
  'an-nabi',
  'an nabi',
  'al-nabi',
  'al nabi',
  'al-mustafa',
  'al mustafa',
  'habibullah',
  'nabi',
]);

export function isPropheticReference(text: string): boolean {
  if (!text || !text.trim()) return false;
  const norm = normalizeArabicTitleText(text);
  // Jangan kelirukan gelaran nisbah Sahabat seperti "Khadim Rasulullah" (Anas) atau "Ibn 'Amm Rasulillah" (Ibn Abbas)
  if (
    /^(?:خادم|ابن عم|عم|صاحب|زوج|بنت|مولي|مولى|غلام|سبط|khadim|sahabat|cucu|isteri)\s+/.test(
      norm
    )
  ) {
    return false;
  }
  if (!norm) {
    return /ﷺ|\uFDFA/.test(text);
  }
  if (PROPHETIC_EXACT_TITLES.has(norm)) return true;
  const cleanedLeading = norm.replace(/^(?:محمد\s+)?(?:صلي الله عليه وسلم\s*)?/, '').trim();
  return PROPHETIC_EXACT_TITLES.has(cleanedLeading);
}

export interface HonorificTitleExtraction {
  honorificKey:
    | 'amir-al-muminin'
    | 'umm-al-muminin'
    | 'al-imam'
    | 'al-syaikh'
    | 'al-hafiz'
    | 'doa-only'
    | null;
  honorificLabelMs: string;
  remainderName: string;
  contextHints: string[];
  defaultCandidateIds: string[];
}

const HONORIFIC_PREFIX_PATTERNS: {
  key: Exclude<HonorificTitleExtraction['honorificKey'], 'doa-only' | null>;
  labelMs: string;
  regex: RegExp;
  contextHints: string[];
  defaultCandidateIds: string[];
}[] = [
  {
    key: 'amir-al-muminin',
    labelMs: 'Amirul Mukminin (أَمِيرُ الْمُؤْمِنِينَ)',
    regex: /^(?:امير المؤمنين(?:\s+في الحديث)?|amirul mukminin(?:\s+fil[- ]hadith)?|amir al-muminin(?:\s+fi al-hadith)?|amir al muminin)(?:\s+|$)/i,
    contextHints: ['umar', 'ali', 'uthman', 'abu bakar', 'hadith'],
    defaultCandidateIds: [
      'umar-khattab',
      'ali-abi-talib',
      'imam-bukhari',
      'sufyan-al-thawri',
      'syubah-bin-al-hajjaj',
    ],
  },
  {
    key: 'umm-al-muminin',
    labelMs: 'Ummul Mukminin (أُمُّ الْمُؤْمِنِينَ)',
    regex: /^(?:ام المؤمنين|ummul mukminin|umm al-muminin|umm al muminin)(?:\s+|$)/i,
    contextHints: ['aisyah', 'sahabat'],
    defaultCandidateIds: ['aisyah'],
  },
  {
    key: 'al-imam',
    labelMs: 'Al-Imam (الْإِمَامُ)',
    regex: /^(?:الامام|امام|al-imam|al imam|imam)(?:\s+|$)/i,
    contextHints: ['imam', 'muwatta', 'sahih', 'musnad'],
    defaultCandidateIds: [
      'imam-bukhari',
      'imam-muslim',
      'imam-malik',
      'imam-syafii',
      'imam-ahmad',
      'imam-al-nawawi',
    ],
  },
  {
    key: 'al-hafiz',
    labelMs: 'Al-Hafiz (الْحَافِظُ)',
    regex: /^(?:الحافظ|حافظ|al-hafiz|al hafiz|hafiz)(?:\s+|$)/i,
    contextHints: ['tahdhib', 'fath', 'kamal'],
    defaultCandidateIds: ['ibnu-hajar', 'al-mizzi', 'al-dhahabi', 'imam-bukhari'],
  },
  {
    key: 'al-syaikh',
    labelMs: 'Al-Syaikh (الشَّيْخُ)',
    regex: /^(?:الشيخ|شيخ|al-syaikh|as-syaikh|al-sheikh|syaikh|sheikh)(?:\s+|$)/i,
    contextHints: ['syaikh', 'muhaddith'],
    defaultCandidateIds: ['imam-bukhari', 'imam-ahmad', 'ibnu-hajar', 'al-mizzi'],
  },
];

export function extractHonorificTitleInfo(text: string): HonorificTitleExtraction {
  const norm = normalizeArabicTitleText(text);
  if (!norm && text.trim()) {
    return {
      honorificKey: 'doa-only',
      honorificLabelMs: 'Lafaz Doa / Penghormatan',
      remainderName: '',
      contextHints: [],
      defaultCandidateIds: [],
    };
  }
  let current = norm;
  let firstMatch: (typeof HONORIFIC_PREFIX_PATTERNS)[number] | null = null;
  let guard = 0;
  while (guard < 4) {
    guard += 1;
    let matchedInPass = false;
    for (const h of HONORIFIC_PREFIX_PATTERNS) {
      if (h.regex.test(current)) {
        if (!firstMatch) firstMatch = h;
        current = current.replace(h.regex, '').trim();
        matchedInPass = true;
        break;
      }
    }
    if (!matchedInPass) break;
  }
  if (firstMatch) {
    return {
      honorificKey: firstMatch.key,
      honorificLabelMs: firstMatch.labelMs,
      remainderName: current,
      contextHints: firstMatch.contextHints,
      defaultCandidateIds: firstMatch.defaultCandidateIds,
    };
  }
  return {
    honorificKey: null,
    honorificLabelMs: '',
    remainderName: norm,
    contextHints: [],
    defaultCandidateIds: [],
  };
}

const NON_NARRATOR_STOP_TOKENS_SET = new Set([
  'هم',
  'هما',
  'ها',
  'هن',
  'هو',
  'هي',
  'عنه',
  'عنها',
  'عنهما',
  'عنهم',
  'عنهن',
  'عليه',
  'عليها',
  'عليهما',
  'عليهم',
  'عليهن',
  'رضي',
  'الله',
  'صلي',
  'صلى',
  'وسلم',
  'واله',
  'السلام',
  'الصلاه',
  'رحمه',
  'رحمها',
  'رحمهما',
  'رحمهم',
  'رحمهن',
  'تعالي',
  'تعالى',
  'عز',
  'وجل',
  'سبحانه',
  'اجمعين',
  'انه',
  'انها',
  'انهما',
  'انهم',
  'انهن',
  'به',
  'بها',
  'بهما',
  'بهم',
  'بهن',
  'له',
  'لها',
  'لهما',
  'لهم',
  'لهن',
  'منه',
  'منها',
  'منهما',
  'منهم',
  'منهن',
  'عن',
  'من',
  'في',
  'الي',
  'الى',
  'ان',
  'بن',
  'بنت',
  'ابو',
  'ابي',
  'ام',
  'قال',
  'قالت',
  'حدثنا',
  'حدثني',
  'اخبرنا',
  'اخبرني',
  'انبانا',
  'سمعت',
  'sallallahu',
  'radiyallahu',
  'rahimahullah',
  'alaihi',
  'wasallam',
  'anhu',
  'anha',
  'anhuma',
  'anhum',
  'anhunna',
]);

/**
 * Menyekat token palsu yang hanya mengandungi kata ganti nama, huruf jar,
 * atau cebisan frasa doa (seperti هم، هما، ها، هن، عنه، رضي، الله، صلى، عليه، وسلم).
 */
export function isNonNarratorStopToken(text: string): boolean {
  if (!text || !text.trim()) return true;
  if (isPropheticReference(text)) return false;
  const cleanedRaw = stripArabicMarks(text)
    .replace(/[«»":،,.()\[\]!?؛]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
  if (!cleanedRaw || cleanedRaw.length < 2) return true;
  if (NON_NARRATOR_STOP_TOKENS_SET.has(cleanedRaw)) return true;
  const words = cleanedRaw.split(/\s+/).filter(Boolean);
  if (words.length > 0 && words.every((w) => NON_NARRATOR_STOP_TOKENS_SET.has(w))) {
    return true;
  }
  const afterDoaStrip = stripHonorificPrayerPhrases(text).toLowerCase();
  if (!afterDoaStrip || afterDoaStrip.length < 2) return true;
  const afterWords = afterDoaStrip.split(/\s+/).filter(Boolean);
  return afterWords.length > 0 && afterWords.every((w) => NON_NARRATOR_STOP_TOKENS_SET.has(w));
}

export function isStandaloneHonorificOrDoa(text: string): boolean {
  if (!text || !text.trim()) return true;
  if (isPropheticReference(text)) return false;
  if (isNonNarratorStopToken(text)) return true;
  const info = extractHonorificTitleInfo(text);
  return info.honorificKey !== null && info.remainderName.length < 2;
}

export function normalizeMalaysianMalay(text: string): string {
  return (text || '')
    .replace(/\bshalat\b/gi, 'solat')
    .replace(/\bsholat\b/gi, 'solat')
    .replace(/\bwudhu\b/gi, 'wuduk')
    .replace(/\bwudlu\b/gi, 'wuduk')
    .replace(/\bsunnah\b/gi, 'sunah')
    .replace(/\bkarena\b/gi, 'kerana')
    .replace(/\bhanya saja\b/gi, 'hanya sahaja')
    .replace(/\bsaja\b/gi, 'sahaja')
    .replace(/\bhadits\b/gi, 'hadis')
    .replace(/\bshahih\b/gi, 'sahih')
    .replace(/\bdhaif\b/gi, "da'if")
    .replace(/\bdha'if\b/gi, "da'if")
    .replace(/\bfiqih\b/gi, 'fikah')
    .replace(/\bmeriwayatkan dari\b/gi, 'meriwayatkan daripada');
}

// ============================================================================
// BAHAGIAN 1: RESOLUSI IDENTITI PERAWI & DISAMBIGUASI SENAMA
// ============================================================================

function normalizeCtxToken(text: string): string {
  return stripArabicMarks(text)
    .toLowerCase()
    .replace(/[-'’`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreContextMatch(prof: CanonicalNarratorProfile, contextNorms: string[]): number {
  let score = 0;
  for (const ctx of contextNorms) {
    if (!ctx) continue;
    const ctxClean = normalizeCtxToken(ctx);
    const ctxCanonical = resolveCanonicalRijalId(ctx);
    const checkList = [...prof.teachers, ...prof.students];
    for (const relId of checkList) {
      const relClean = normalizeCtxToken(relId);
      if (relId === ctxCanonical) {
        score += 6;
        continue;
      }
      if (ctxClean.includes(relClean) || relClean.includes(ctxClean)) {
        score += 5;
        continue;
      }
      const relProf = CANONICAL_REGISTRY_MAP.get(relId);
      if (relProf) {
        const relNasabClean = normalizeCtxToken(relProf.nasab);
        const relIsmClean = normalizeCtxToken(relProf.ism);
        if (
          ctxClean === relNasabClean ||
          ctxClean.includes(relNasabClean) ||
          relNasabClean.includes(ctxClean) ||
          (relIsmClean.length >= 4 && ctxClean.includes(relIsmClean)) ||
          relProf.aliases.some((a) => normalizeCtxToken(a) === ctxClean)
        ) {
          score += 5;
        }
      }
    }
    for (const loc of prof.locations) {
      if (ctxClean.includes(normalizeCtxToken(loc))) score += 2;
    }
  }
  return score;
}

const KINSHIP_PATTERNS: { type: KinshipRelationType; labelMs: string; regex: RegExp }[] = [
  {
    type: 'abihi',
    labelMs: 'bapanya (abihi)',
    regex: /^(?:ابيه|أبيه|اباه|أباه|ابوه|أبوه|abihi|bapanya bernama|ayahnya bernama|bapanya|ayahnya)(?:\s+|$)/i,
  },
  {
    type: 'jaddihi',
    labelMs: 'datuknya (jaddihi)',
    regex: /^(?:جده|جدته|jaddihi|datuknya bernama|datuknya|neneknya)(?:\s+|$)/i,
  },
  {
    type: 'ummihi',
    labelMs: 'ibunya (ummihi)',
    regex: /^(?:امه|أمه|ummihi|ibunya|emaknya)(?:\s+|$)/i,
  },
  {
    type: 'ammihi',
    labelMs: 'bapa saudaranya sebelah bapa (‘ammihi)',
    regex: /^(?:عمه|'ammihi|ammihi|bapa saudaranya|pakciknya)(?:\s+|$)/i,
  },
  {
    type: 'khalihi',
    labelMs: 'bapa saudaranya sebelah ibu (khalihi)',
    regex: /^(?:خاله|khalihi)(?:\s+|$)/i,
  },
  {
    type: 'akhihi',
    labelMs: 'saudaranya (akhihi)',
    regex: /^(?:اخيه|أخيه|akhihi|saudaranya|abangnya|adiknya)(?:\s+|$)/i,
  },
];

function extractKinshipInfo(cleanedSegment: string): {
  kinshipType?: KinshipRelationType;
  kinshipLabelMs?: string;
  remainderName: string;
} {
  const normSeg = stripArabicMarks(cleanedSegment).trim();
  for (const k of KINSHIP_PATTERNS) {
    if (k.regex.test(normSeg)) {
      const remainderName = normSeg.replace(k.regex, '').trim();
      return {
        kinshipType: k.type,
        kinshipLabelMs: k.labelMs,
        remainderName,
      };
    }
  }
  return { remainderName: cleanedSegment };
}

function getNarratorByIdOrLineage(
  muridProfile: CanonicalNarratorProfile,
  kinshipType: KinshipRelationType
): CanonicalNarratorProfile | null {
  const targetId =
    kinshipType === 'abihi'
      ? muridProfile.fatherId
      : kinshipType === 'jaddihi'
      ? muridProfile.grandfatherId
      : kinshipType === 'ummihi'
      ? muridProfile.motherId
      : kinshipType === 'ammihi' || kinshipType === 'khalihi'
      ? muridProfile.uncleId
      : muridProfile.brotherId;

  if (targetId && CANONICAL_REGISTRY_MAP.has(targetId)) {
    return CANONICAL_REGISTRY_MAP.get(targetId)!;
  }

  // Fallback: infer father from nasab ("X bin Y ...") or grandfather ("X bin Y bin Z ...")
  const nasabClean = muridProfile.nasab.replace(/\(.*?\)/g, '').trim();
  const binParts = nasabClean.split(/\s+(?:bin|ibn|ibnu)\s+/i);
  if (kinshipType === 'abihi' && binParts[1]) {
    const fatherCandidate = binParts[1].trim();
    for (const prof of CANONICAL_REGISTRY_MAP.values()) {
      if (
        prof.canonical_narrator_id !== muridProfile.canonical_narrator_id &&
        (prof.ism.toLowerCase() === fatherCandidate.toLowerCase() ||
          prof.nasab.toLowerCase().startsWith(fatherCandidate.toLowerCase())) &&
        prof.death_year_hijri < muridProfile.death_year_hijri
      ) {
        return prof;
      }
    }
  }
  if (kinshipType === 'jaddihi' && binParts[2]) {
    const gfCandidate = binParts[2].trim();
    for (const prof of CANONICAL_REGISTRY_MAP.values()) {
      if (
        prof.canonical_narrator_id !== muridProfile.canonical_narrator_id &&
        (prof.ism.toLowerCase() === gfCandidate.toLowerCase() ||
          prof.nasab.toLowerCase().startsWith(gfCandidate.toLowerCase())) &&
        prof.death_year_hijri < muridProfile.death_year_hijri - 15
      ) {
        return prof;
      }
    }
  }
  return null;
}

export function resolveNarratorIdentity(
  rawName: string,
  sighah_ada: SighahAda = "'an",
  sighahRaw = 'عَنْ',
  contextNeighbors: string[] = []
): ResolvedNarratorToken {
  // 0A. Pengecualian & Pemetaan Kanonik Gelaran Nabi / Rasul (Nabi Muhammad ﷺ)
  if (isPropheticReference(rawName)) {
    return {
      rawText: rawName.trim() || 'رَسُولُ اللَّهِ ﷺ',
      canonical_narrator_id: 'rasulullah',
      profile: PROPHETIC_CANONICAL_PROFILE,
      identity_status: 'verified',
      deduplicatedKunyah: false,
      matchedAlias: rawName.trim(),
      disambiguationNote:
        'Rujukan Utama Hadis: Nabi Muhammad ﷺ (Rasulullah / Al-Mustafa / Habibullah) — sumber asal matan hadis dan dikecualikan daripada semakan kunyah atau tabaqah perawi Rijal dalam Tahdhib al-Kamal.',
      sighah_ada,
      sighahRaw,
    };
  }

  // 0B. Sekatan Token Palsu (Kata ganti nama / huruf jar / cebisan frasa doa) & Gelaran Kehormatan
  if (isNonNarratorStopToken(rawName)) {
    const stopProfile: CanonicalNarratorProfile = {
      canonical_narrator_id: 'honorific-doa-non-narrator',
      ism: rawName.trim() || 'Doa Penghormatan',
      nasab: `Lafaz Penghormatan (${rawName.trim()})`,
      namaArab: rawName.trim(),
      kunyah: 'Bukan entiti perawi (frasa doa / ganti nama)',
      laqab: 'Sekatan Token Palsu',
      nisbah: 'Konteks Teks Sanad',
      tabaqah: 0,
      tabaqahLabel: 'Frasa Doa / Token Bukan Perawi',
      birth_year_hijri: 0,
      death_year_hijri: 0,
      tahunLahirRecorded: null,
      tahunWafatRecorded: null,
      tahunLiqa: null,
      tahunJadiMurid: null,
      statusKelengkapanMedan: {
        tahunLahir: 'tidak_direkodkan',
        tahunWafat: 'tidak_direkodkan',
        tahunLiqa: 'tidak_direkodkan',
        tahunJadiMurid: 'tidak_direkodkan',
      },
      ambiguityReasons: [],
      locations: [],
      teachers: [],
      students: [],
      aliases: [],
      is_mudallis: false,
      tadlis_level: 'none',
      adalah: 'adil',
      dabt: 'tamm',
    };
    return {
      rawText: rawName.trim(),
      canonical_narrator_id: 'honorific-doa-non-narrator',
      profile: stopProfile,
      identity_status: 'partial_record',
      deduplicatedKunyah: false,
      disambiguationNote:
        'Token cebisan doa / ganti nama disekat daripada menjadi entiti perawi atau menjejaskan kesambungan sanad.',
      sighah_ada,
      sighahRaw,
    };
  }

  const honorificInfo = extractHonorificTitleInfo(rawName);
  if (honorificInfo.honorificKey === 'doa-only') {
    const doaProfile: CanonicalNarratorProfile = {
      canonical_narrator_id: 'honorific-doa-non-narrator',
      ism: rawName.trim() || 'Doa Penghormatan',
      nasab: `Lafaz Penghormatan (${rawName.trim()})`,
      namaArab: rawName.trim(),
      kunyah: 'Lafaz doa/penghormatan (bukan perawi Rijal)',
      laqab: 'Frasa Doa & Penghormatan',
      nisbah: 'Konteks Teks Sanad',
      tabaqah: 0,
      tabaqahLabel: 'Frasa Doa Penghormatan (Bukan Entiti Perawi)',
      birth_year_hijri: 0,
      death_year_hijri: 0,
      tahunLahirRecorded: null,
      tahunWafatRecorded: null,
      tahunLiqa: null,
      tahunJadiMurid: null,
      statusKelengkapanMedan: {
        tahunLahir: 'tidak_direkodkan',
        tahunWafat: 'tidak_direkodkan',
        tahunLiqa: 'tidak_direkodkan',
        tahunJadiMurid: 'tidak_direkodkan',
      },
      ambiguityReasons: [],
      locations: [],
      teachers: [],
      students: [],
      aliases: [],
      is_mudallis: false,
      tadlis_level: 'none',
      adalah: 'adil',
      dabt: 'tamm',
    };
    return {
      rawText: rawName.trim(),
      canonical_narrator_id: 'honorific-doa-non-narrator',
      profile: doaProfile,
      identity_status: 'partial_record',
      deduplicatedKunyah: false,
      disambiguationNote:
        'Lafaz doa/penghormatan dalam teks sanad dikenal pasti sebagai frasa adab riwayat dan diasingkan daripada semakan identiti perawi Rijal.',
      sighah_ada,
      sighahRaw,
    };
  }

  if (honorificInfo.honorificKey && honorificInfo.remainderName.length >= 2) {
    // Gelaran diikuti nama (cth: "الإمام مالك", "أم المؤمنين عائشة", "أمير المؤمنين عمر", "الحافظ ابن حجر")
    const rem = honorificInfo.remainderName;
    const directHonorificId =
      honorificInfo.honorificKey === 'al-imam' && rem === 'مالك'
        ? 'imam-malik'
        : honorificInfo.honorificKey === 'al-imam' && (rem === 'احمد' || rem === 'احمد بن حنبل')
        ? 'imam-ahmad'
        : honorificInfo.honorificKey === 'al-imam' && rem === 'الشافعي'
        ? 'imam-syafii'
        : honorificInfo.honorificKey === 'al-imam' && rem === 'البخاري'
        ? 'imam-bukhari'
        : honorificInfo.honorificKey === 'al-imam' && rem === 'مسلم'
        ? 'imam-muslim'
        : honorificInfo.honorificKey === 'umm-al-muminin' && (rem === 'عائشه' || rem === 'عائشة')
        ? 'aisyah'
        : honorificInfo.honorificKey === 'amir-al-muminin' && rem === 'عمر'
        ? 'umar-khattab'
        : honorificInfo.honorificKey === 'amir-al-muminin' && rem === 'علي'
        ? 'ali-abi-talib'
        : null;

    if (directHonorificId && CANONICAL_REGISTRY_MAP.has(directHonorificId)) {
      const prof = CANONICAL_REGISTRY_MAP.get(directHonorificId)!;
      return {
        rawText: rawName.trim(),
        canonical_narrator_id: prof.canonical_narrator_id,
        profile: prof,
        identity_status: 'verified',
        deduplicatedKunyah: false,
        matchedAlias: rawName.trim(),
        disambiguationNote: `Gelaran kehormatan ${honorificInfo.honorificLabelMs} dipadankan terus bersama nama dalam konteks sanad kepada ${prof.nasab} (w. ${prof.death_year_hijri} H).`,
        sighah_ada,
        sighahRaw,
      };
    }

    const resolvedWithHonorific = resolveNarratorIdentity(rem, sighah_ada, sighahRaw, [
      ...contextNeighbors,
      ...honorificInfo.contextHints,
    ]);
    return {
      ...resolvedWithHonorific,
      rawText: rawName.trim(),
      identity_status:
        resolvedWithHonorific.identity_status === 'needs_review'
          ? 'disambiguated'
          : resolvedWithHonorific.identity_status,
      disambiguationNote: `Gelaran kehormatan ${honorificInfo.honorificLabelMs} diselesaikan bersama nama "${rem}" → ${resolvedWithHonorific.profile.nasab}.`,
    };
  }

  if (honorificInfo.honorificKey && honorificInfo.remainderName.length < 2) {
    // Gelaran kehormatan tunggal tanpa nama eksplisit — selesaikan mengikut konteks, JANGAN masuk needs_review!
    const ctxNorms = contextNeighbors.map((c) => stripArabicMarks(c).toLowerCase());
    const candidates = honorificInfo.defaultCandidateIds
      .map((id) => CANONICAL_REGISTRY_MAP.get(id))
      .filter((p): p is CanonicalNarratorProfile => Boolean(p));

    const ranked = candidates
      .map((prof) => ({ prof, score: scoreContextMatch(prof, ctxNorms) }))
      .sort((a, b) => b.score - a.score);

    if (ranked[0] && ranked[0].score > 0) {
      const chosen = ranked[0].prof;
      return {
        rawText: rawName.trim(),
        canonical_narrator_id: chosen.canonical_narrator_id,
        profile: chosen,
        identity_status: 'disambiguated',
        deduplicatedKunyah: false,
        matchedAlias: rawName.trim(),
        disambiguationNote: `Gelaran kehormatan tunggal ${honorificInfo.honorificLabelMs} diselesaikan melalui konteks sanad kepada ${chosen.nasab} (w. ${chosen.death_year_hijri} H) tanpa semakan kunyah Tahdhib al-Kamal.`,
        sighah_ada,
        sighahRaw,
      };
    }

    if (honorificInfo.honorificKey === 'umm-al-muminin' && candidates[0]) {
      const aisyahProf = candidates[0];
      return {
        rawText: rawName.trim(),
        canonical_narrator_id: aisyahProf.canonical_narrator_id,
        profile: aisyahProf,
        identity_status: 'disambiguated',
        deduplicatedKunyah: false,
        matchedAlias: rawName.trim(),
        disambiguationNote: `Gelaran ${honorificInfo.honorificLabelMs} dipetakan kepada rujukan utama Ummul Mukminin Aisyah r.a. mengikut konteks riwayat (diasingkan daripada semakan kunyah Rijal).`,
        sighah_ada,
        sighahRaw,
      };
    }

    const honorificId = `honorific-${honorificInfo.honorificKey}`;
    const honorificProfile: CanonicalNarratorProfile = {
      canonical_narrator_id: honorificId,
      ism: rawName.trim(),
      nasab: `${honorificInfo.honorificLabelMs} (Rujukan Kontekstual)`,
      namaArab: rawName.trim(),
      kunyah: 'Gelaran Kehormatan · Rujukan Kitab/Sanad',
      laqab: honorificInfo.honorificLabelMs,
      nisbah: 'Konteks Kitab & Bab Sanad',
      tabaqah: 7,
      tabaqahLabel: 'Gelaran Kehormatan & Rujukan Kontekstual',
      birth_year_hijri: 0,
      death_year_hijri: 0,
      tahunLahirRecorded: null,
      tahunWafatRecorded: null,
      tahunLiqa: null,
      tahunJadiMurid: null,
      statusKelengkapanMedan: {
        tahunLahir: 'tidak_direkodkan',
        tahunWafat: 'tidak_direkodkan',
        tahunLiqa: 'tidak_direkodkan',
        tahunJadiMurid: 'tidak_direkodkan',
      },
      ambiguityReasons: [],
      locations: ['Hijaz', 'Iraq'],
      teachers: [],
      students: [],
      aliases: [rawName.trim().toLowerCase()],
      is_mudallis: false,
      tadlis_level: 'none',
      adalah: 'adil',
      dabt: 'tamm',
    };
    return {
      rawText: rawName.trim(),
      canonical_narrator_id: honorificId,
      profile: honorificProfile,
      identity_status: 'partial_record',
      deduplicatedKunyah: false,
      disambiguationNote: `Gelaran kehormatan "${rawName.trim()}" (${honorificInfo.honorificLabelMs}) diasingkan daripada semakan kunyah Tahdhib al-Kamal dan tidak ditandakan sebagai needs_review; rujuk konteks kitab/bab untuk pengkhususan tokoh.`,
      sighah_ada,
      sighahRaw,
    };
  }

  // 0C. Bersihkan token salah segmentasi (contoh: "رجل يقال له الأسلع" -> "الأسلع", buang kata kerja cerita seperti "فقال" / "faqala")
  const preCleanedMisSeg = cleanMisSegmentedNarratorToken(rawName);
  const effectiveRawForCleaning = preCleanedMisSeg.cleanedToken || rawName;

  const cleaned = stripHonorificPrayerPhrases(effectiveRawForCleaning)
    .replace(
      /^(?:وحدثنا|واخبرنا|وحدثني|واخبرني|وعن|قال|فقال|فجاء|فسال|حدثنا|حدثني|اخبرنا|اخبرني|انبانا|سمعت|عن|ان|يا|الى|الي)\s+/i,
      ''
    )
    .replace(
      /^(?:telah menceritakan kepada kami|mengkhabarkan kepada kami|aku mendengar|daripada|dari|bahawa|berkata|lalu berkata|faqala)\s+/i,
      ''
    )
    .replace(/\s+(?:فقال|فجاء|فسال|يقول|قايلا|قائلا|faqala|lalu berkata)$/i, '')
    .trim();

  // Langkah A: Semak rujukan kekeluargaan (abihi, jaddihi, ummihi, 'ammihi, khalihi, akhihi)
  const kinshipInfo = extractKinshipInfo(cleaned);
  const nameToMatch = kinshipInfo.kinshipType ? kinshipInfo.remainderName : cleaned;

  if (kinshipInfo.kinshipType && nameToMatch.length >= 2) {
    // Langkah A: Nama eksplisit disebut selepas lafaz kekeluargaan (cth: "abihi 'Ali bin al-Husain")
    const resolvedExplicit = resolveNarratorIdentity(
      nameToMatch,
      sighah_ada,
      sighahRaw,
      contextNeighbors
    );
    return {
      ...resolvedExplicit,
      rawText: cleaned || rawName,
      identity_status:
        resolvedExplicit.identity_status === 'needs_review' ? 'verified' : resolvedExplicit.identity_status,
      kinshipRelation: kinshipInfo.kinshipType,
      kinshipResolvedVia: 'explicit_name',
      disambiguationNote: `Resolusi kekeluargaan (Langkah A · ${kinshipInfo.kinshipLabelMs}): Nama eksplisit dalam segmen (${nameToMatch}) disahkan terus kepada ${resolvedExplicit.profile.nasab} (w. ${resolvedExplicit.profile.death_year_hijri} H).`,
    };
  }

  const normInput = stripArabicMarks(nameToMatch).toLowerCase();
  const contextNorms = contextNeighbors.map((c) => stripArabicMarks(c).toLowerCase());
  const isUnresolvedKinshipEarly = Boolean(
    kinshipInfo.kinshipType && kinshipInfo.remainderName.length < 2
  );

  // 1. Homonym disambiguation check (e.g., bare "Waki'" / "وكيع", "Sufyan" / "سفيان", "Al-Hakim" / "الحاكم")
  const isBareWaki =
    !isUnresolvedKinshipEarly &&
    (normInput === "waki'" ||
      normInput === 'waki' ||
      normInput === 'وكيع' ||
      normInput === 'ابو سفيان' ||
      normInput === 'abu sufyan');
  const isBareSufyan =
    !isUnresolvedKinshipEarly && (normInput === 'sufyan' || normInput === 'سفيان');
  const isBareHakim =
    !isUnresolvedKinshipEarly &&
    (normInput === 'al-hakim' ||
      normInput === 'al hakim' ||
      normInput === 'hakim' ||
      normInput === 'الحاكم');

  if (isBareWaki || isBareSufyan || isBareHakim) {
    const groupKey = isBareWaki ? 'waki' : isBareSufyan ? 'sufyan' : 'al-hakim';
    const candidates = getAllCanonicalNarrators().filter((p) => p.homonym_group === groupKey);
    const ranked = candidates
      .map((prof) => ({ prof, score: scoreContextMatch(prof, contextNorms) }))
      .sort((a, b) => b.score - a.score);

    const best = ranked[0]?.prof ?? candidates[0];
    const hasContextEvidence = (ranked[0]?.score ?? 0) > 0;
    const isKunyahMatch = normInput === 'abu sufyan' || normInput === 'ابو سفيان';

    return {
      rawText: cleaned || rawName,
      canonical_narrator_id: best.canonical_narrator_id,
      profile: {
        ...best,
        ambiguityReasons: hasContextEvidence ? [] : [isKunyahMatch ? 'kunyah_ganda' : 'homonym'],
      },
      identity_status: hasContextEvidence ? 'disambiguated' : 'needs_review',
      deduplicatedKunyah: isKunyahMatch,
      matchedAlias: isKunyahMatch ? best.kunyah : best.ism,
      disambiguationNote: isBareWaki
        ? hasContextEvidence
          ? `Disahkan melalui konteks sanad sebagai ${best.nasab} (${best.kunyah}, w. ${best.death_year_hijri} H, ${best.tabaqahLabel}) — dibezakan secara tepat daripada ${
              best.canonical_narrator_id === 'waki-bin-al-jarrah'
                ? "Waki' bin Hudus (w. 129 H)"
                : "Waki' bin al-Jarrah (w. 197 H)"
            }.`
          : `Nama tunggal/kunyah senama "${cleaned}" berpotensi merujuk kepada lebih daripada satu perawi (${best.nasab} w. ${best.death_year_hijri} H vs Waki' bin Hudus w. 129 H) tanpa konteks guru/murid dalam Tahdhib al-Kamal — perlu semakan.`
        : isBareSufyan
        ? hasContextEvidence
          ? `Nama "Sufyan" dibezakan melalui konteks sanad kepada ${best.nasab} (${best.kunyah}, w. ${best.death_year_hijri} H) dan bukan senamanya.`
          : `Nama tunggal "Sufyan" bersifat senama (Sufyan al-Thawri vs Sufyan bin 'Uyainah) tanpa konteks guru/murid untuk membezakannya — perlu semakan.`
        : hasContextEvidence
        ? `Gelaran "Al-Hakim" dibezakan melalui konteks sanad kepada ${best.nasab} (${best.kunyah}, w. ${best.death_year_hijri} H) — dibezakan daripada ${
            best.canonical_narrator_id === 'al-hakim-al-naisaburi'
              ? 'Abu Ahmad al-Hakim al-Kabir (w. 378 H)'
              : 'Al-Hakim al-Naisaburi Abu ‘Abdillah (w. 405 H)'
          }.`
        : `Gelaran tunggal "Al-Hakim" bersifat senama antara Al-Hakim al-Naisaburi (Abu ‘Abdillah, w. 405 H) dan gurunya Abu Ahmad al-Hakim al-Kabir (w. 378 H) tanpa konteks guru/murid — perlu semakan.`,
      sighah_ada,
      sighahRaw,
    };
  }

  // 2. Direct & Alias / Kunyah Anti-Duplication Search across Canonical Registry (skip if unresolved kinship!)
  let bestCandidate: {
    prof: CanonicalNarratorProfile;
    score: number;
    dedupKunyah: boolean;
    matchedAlias?: string;
    note: string;
  } | null = null;

  const considerCandidate = (
    prof: CanonicalNarratorProfile,
    score: number,
    dedupKunyah: boolean,
    note: string,
    matchedAlias?: string
  ) => {
    if (!bestCandidate || score > bestCandidate.score) {
      bestCandidate = { prof, score, dedupKunyah, matchedAlias, note };
    }
  };

  if (!isUnresolvedKinshipEarly && normInput.length >= 2) {
    for (const prof of CANONICAL_REGISTRY_MAP.values()) {
      const normNasab = stripArabicMarks(prof.nasab).toLowerCase();
      const normArab = stripArabicMarks(prof.namaArab).toLowerCase();
      const normKunyah = stripArabicMarks(prof.kunyah).toLowerCase();

      if (normInput === prof.canonical_narrator_id || normInput === normNasab || normInput === normArab) {
        considerCandidate(
          prof,
          10000 + normInput.length,
          false,
          `Identiti kanonik disahkan (${prof.canonical_narrator_id} · w. ${prof.death_year_hijri} H · ${prof.nisbah}).`
        );
        continue;
      }

      if (normInput.length >= 4 && (normNasab.includes(normInput) || normArab.includes(normInput))) {
        considerCandidate(
          prof,
          5000 + normInput.length * 10 - Math.abs(normArab.length - normInput.length),
          false,
          `Identiti kanonik disahkan (${prof.canonical_narrator_id} · w. ${prof.death_year_hijri} H · ${prof.nisbah}).`
        );
      }

      // Check Kunyah exact/substring match (Anti-Duplication!)
      if (normKunyah && normKunyah.length >= 5 && (normInput === normKunyah || normInput.includes(normKunyah))) {
        considerCandidate(
          prof,
          normInput === normKunyah ? 9000 + normKunyah.length : 3000 + normKunyah.length * 10,
          true,
          `Anti-duplikasi kunyah: "${cleaned}" digabungkan ke entiti kanonik tunggal ${prof.nasab} (${prof.kunyah}, w. ${prof.death_year_hijri} H) tanpa mencipta rekod perawi berganda.`,
          prof.kunyah
        );
      }

      // Check explicit alias list
      for (const alias of prof.aliases) {
        const normAlias = stripArabicMarks(alias).toLowerCase();
        if (normAlias.length < 3) continue;
        if (normInput === normAlias) {
          const isKunyahAlias = /abu|abi|ummu|أبو|أبي|أم/i.test(alias);
          considerCandidate(
            prof,
            9500 + normAlias.length,
            isKunyahAlias,
            isKunyahAlias
              ? `Anti-duplikasi kunyah/alias: "${cleaned}" disatukan ke ${prof.nasab} (${prof.canonical_narrator_id}, w. ${prof.death_year_hijri} H).`
              : `Identiti kanonik dipadankan daripada alias "${alias}" → ${prof.nasab} (w. ${prof.death_year_hijri} H).`,
            alias
          );
        } else if (
          normInput.length >= 3 &&
          normAlias.length >= 4 &&
          (normInput.includes(normAlias) || normAlias.includes(normInput))
        ) {
          const isKunyahAlias = /abu|abi|ummu|أبو|أبي|أم/i.test(alias);
          const matchLen = Math.min(normInput.length, normAlias.length);
          considerCandidate(
            prof,
            2000 + matchLen * 20,
            isKunyahAlias,
            isKunyahAlias
              ? `Anti-duplikasi kunyah/alias: "${cleaned}" disatukan ke ${prof.nasab} (${prof.canonical_narrator_id}, w. ${prof.death_year_hijri} H).`
              : `Identiti kanonik dipadankan daripada alias "${alias}" → ${prof.nasab} (w. ${prof.death_year_hijri} H).`,
            alias
          );
        }
      }
    }
  }

  if (bestCandidate !== null) {
    const chosen = bestCandidate as {
      prof: CanonicalNarratorProfile;
      dedupKunyah: boolean;
      matchedAlias?: string;
      note: string;
    };
    return {
      rawText: cleaned || rawName,
      canonical_narrator_id: chosen.prof.canonical_narrator_id,
      profile: chosen.prof,
      identity_status: 'verified',
      deduplicatedKunyah: chosen.dedupKunyah,
      matchedAlias: chosen.matchedAlias,
      disambiguationNote: chosen.note,
      sighah_ada,
      sighahRaw,
    };
  }

  // 2B. Cross-check against 11,040 Master Directory (9 Kitab Rijal & Al-Kuna) before classifying fallback!
  const masterLookup = getMasterRijalLookupIndex();
  const exactMasterHits =
    !isUnresolvedKinshipEarly && normInput.length >= 2
      ? masterLookup.byExactName.get(normInput) ?? []
      : [];
  if (exactMasterHits.length === 1) {
    const m = exactMasterHits[0];
    const death = parseHijriYear(m.tahunWafat, 150);
    const hasAllChrono =
      m.statusKelengkapanMedan.tahunLahir === 'direkodkan' &&
      m.statusKelengkapanMedan.tahunWafat === 'direkodkan' &&
      m.statusKelengkapanMedan.tahunLiqa === 'direkodkan' &&
      m.statusKelengkapanMedan.tahunJadiMurid === 'direkodkan';
    const profile: CanonicalNarratorProfile = {
      canonical_narrator_id: m.id,
      ism: m.nama.split(' ')[0] ?? m.nama,
      nasab: m.nama,
      namaArab: m.namaArab,
      kunyah: m.kunyah.split('(')[0].trim() || 'Tidak direkodkan dalam teks',
      laqab: m.kategori,
      nisbah: m.negeri,
      tabaqah: m.kategori === 'Sahabat' ? 1 : m.kategori === "Tabi'in" ? 4 : 9,
      tabaqahLabel: m.tabaqah,
      birth_year_hijri: Math.max(-45, death - 65),
      death_year_hijri: death,
      tahunLahirRecorded: m.tahunLahir,
      tahunWafatRecorded: m.tahunWafatDetail,
      tahunLiqa: m.tahunLiqa,
      tahunJadiMurid: m.tahunJadiMurid,
      statusKelengkapanMedan: m.statusKelengkapanMedan,
      ambiguityReasons: m.ambiguityReasons,
      locations: [m.negeri.split(',')[0].trim()],
      teachers: m.guruUtama.map((g) => g.toLowerCase()),
      students: m.muridUtama.map((s) => s.toLowerCase()),
      aliases: [m.nama.toLowerCase(), m.namaArab],
      is_mudallis: false,
      tadlis_level: 'none',
      adalah: 'adil',
      dabt: 'tamm',
      rijalModuleId: m.id,
    };
    return {
      rawText: cleaned || rawName,
      canonical_narrator_id: m.id,
      profile,
      identity_status: hasAllChrono ? 'verified' : 'partial_record',
      deduplicatedKunyah: false,
      disambiguationNote: hasAllChrono
        ? `Identiti disahkan dalam Direktori Induk 9 Kitab Rijal & Al-Kuna (#${m.noInduk} · ${m.tahunWafat}).`
        : `Identiti sah dalam Direktori Induk 9 Kitab Rijal & Al-Kuna (#${m.noInduk} · ${m.tahunWafat}); medan kronologi yang tiada dalam teks asal ditandakan sebagai tidak_direkodkan (partial_record).`,
      sighah_ada,
      sighahRaw,
    };
  }

  // Check if bare kunyah matches >1 distinct narrator across Tahdhib al-Kamal & 9 Kitab Rijal & Al-Kuna
  const isBareKunyahQuery =
    /^(?:abu|abi|ummu|ibn|ibnu|ابو|ابي|ام)\s+\S+(?:\s+\S+)?$/i.test(normInput) &&
    !/(?:^|\s)(?:bin|binti|بن|بنت)(?=\s|$)/i.test(normInput);
  const kunyahMatches = isBareKunyahQuery ? masterLookup.byKunyah.get(normInput) ?? [] : [];

  if (kunyahMatches.length > 1) {
    const scoredKunyah = kunyahMatches
      .map((entry) => {
        const ctxHits = contextNorms.filter(
          (ctx) =>
            entry.guruUtama.some((g) => ctx.includes(g.toLowerCase())) ||
            entry.muridUtama.some((s) => ctx.includes(s.toLowerCase())) ||
            ctx.includes(entry.negeri.toLowerCase())
        ).length;
        return { entry, ctxHits };
      })
      .sort((a, b) => b.ctxHits - a.ctxHits);

    const top = scoredKunyah[0];
    const hasCtxDisambig = top.ctxHits > 0 && top.ctxHits > (scoredKunyah[1]?.ctxHits ?? 0);
    const death = parseHijriYear(top.entry.tahunWafat, 150);
    const profile: CanonicalNarratorProfile = {
      canonical_narrator_id: top.entry.id,
      ism: top.entry.nama.split(' ')[0] ?? top.entry.nama,
      nasab: top.entry.nama,
      namaArab: top.entry.namaArab,
      kunyah: top.entry.kunyah.split('(')[0].trim() || cleaned,
      laqab: top.entry.kategori,
      nisbah: top.entry.negeri,
      tabaqah: top.entry.kategori === 'Sahabat' ? 1 : 5,
      tabaqahLabel: top.entry.tabaqah,
      birth_year_hijri: Math.max(-45, death - 65),
      death_year_hijri: death,
      tahunLahirRecorded: top.entry.tahunLahir,
      tahunWafatRecorded: top.entry.tahunWafatDetail,
      tahunLiqa: top.entry.tahunLiqa,
      tahunJadiMurid: top.entry.tahunJadiMurid,
      statusKelengkapanMedan: top.entry.statusKelengkapanMedan,
      ambiguityReasons: hasCtxDisambig ? [] : ['kunyah_ganda'],
      locations: [top.entry.negeri],
      teachers: top.entry.guruUtama.map((g) => g.toLowerCase()),
      students: top.entry.muridUtama.map((s) => s.toLowerCase()),
      aliases: [top.entry.nama.toLowerCase()],
      is_mudallis: false,
      tadlis_level: 'none',
      adalah: 'adil',
      dabt: 'tamm',
      rijalModuleId: top.entry.id,
    };

    return {
      rawText: cleaned || rawName,
      canonical_narrator_id: top.entry.id,
      profile,
      identity_status: hasCtxDisambig ? 'disambiguated' : 'needs_review',
      deduplicatedKunyah: hasCtxDisambig,
      disambiguationNote: hasCtxDisambig
        ? `Kunyah "${cleaned}" dipadankan melalui konteks sanad kepada ${top.entry.nama} (${top.entry.tahunWafat}) daripada ${kunyahMatches.length} calon dalam Tahdhib al-Kamal.`
        : `Kunyah "${cleaned}" merujuk kepada ${kunyahMatches.length} perawi berbeza dalam Tahdhib al-Kamal tanpa konteks guru/murid pembeza — perlu semakan identiti.`,
      sighah_ada,
      sighahRaw,
    };
  }

  // 3. Classify Provisional Entry strictly:
  //    - needs_review ONLY for genuine ambiguity (unresolved kinship pronoun, multi-match bare kunyah, or bare homonym without context)
  //    - partial_record for clear non-ambiguous names missing explicit chronological dates (with null + 'tidak_direkodkan')
  const isUnresolvedKinship = Boolean(
    kinshipInfo.kinshipType && kinshipInfo.remainderName.length < 2
  );
  const tokenWords = normInput.split(/\s+/).filter(Boolean);
  const isBareSingleHomonym =
    !isUnresolvedKinship &&
    tokenWords.length <= 1 &&
    (COMMON_BARE_HOMONYMS.has(normInput) || normInput.length <= 5) &&
    contextNorms.length === 0;

  const hasGenuineAmbiguity = isUnresolvedKinship || isBareSingleHomonym;
  const ambiguityReasons: RijalAmbiguityReason[] = isUnresolvedKinship
    ? ['rujukan_keluarga']
    : isBareSingleHomonym
    ? ['homonym']
    : [];

  const slug =
    normInput
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 36) || 'perawi-sanad';
  const isArabic = /[\u0600-\u06FF]/.test(cleaned);
  const missingChronoMap: RijalFieldCompletenessMap = {
    tahunLahir: 'tidak_direkodkan',
    tahunWafat: 'tidak_direkodkan',
    tahunLiqa: 'tidak_direkodkan',
    tahunJadiMurid: 'tidak_direkodkan',
  };

  const provisional: CanonicalNarratorProfile = {
    canonical_narrator_id: `${hasGenuineAmbiguity ? 'review' : 'partial'}-${slug}`,
    ism: cleaned || 'Perawi Sanad',
    nasab: cleaned || 'Perawi Sanad',
    namaArab: isArabic ? cleaned : `الرَّاوِي: ${cleaned || 'غير محدد'}`,
    kunyah: 'Tidak direkodkan dalam teks',
    laqab: hasGenuineAmbiguity ? 'Identiti Kabur / Senama' : 'Perawi Sanad Khusus',
    nisbah: 'Rujuk Tabaqat Rijal',
    tabaqah: 6,
    tabaqahLabel: 'Tabaqah 5–8 (Anggaran Konteks Sanad)',
    birth_year_hijri: 90,
    death_year_hijri: 160,
    tahunLahirRecorded: null,
    tahunWafatRecorded: null,
    tahunLiqa: null,
    tahunJadiMurid: null,
    statusKelengkapanMedan: missingChronoMap,
    ambiguityReasons,
    locations: ['Hijaz', 'Iraq'],
    teachers: [],
    students: [],
    aliases: [cleaned.toLowerCase()],
    is_mudallis: false,
    tadlis_level: 'none',
    adalah: 'adil',
    dabt: 'khafif',
  };

  return {
    rawText: cleaned || rawName,
    canonical_narrator_id: provisional.canonical_narrator_id,
    profile: provisional,
    identity_status: hasGenuineAmbiguity ? 'needs_review' : 'partial_record',
    deduplicatedKunyah: false,
    disambiguationNote: isUnresolvedKinship
      ? `Rujukan kekeluargaan ("${cleaned || rawName}") belum dapat disahkan daripada susur galur perawi bersebelahan — perlu semakan identiti.`
      : isBareSingleHomonym
      ? `Nama tunggal "${cleaned || rawName}" bersifat umum/senama (homonym) tanpa nasab atau konteks guru/murid — perlu semakan identiti.`
      : `Identiti perawi "${cleaned || rawName}" jelas dalam teks sanad tanpa pertindihan senama; medan tahun lahir/wafat/liqa'/jadi murid yang tiada dalam teks ditetapkan null (tidak_direkodkan · partial_record).`,
    sighah_ada,
    sighahRaw,
  };
}

// ============================================================================
// PEMBERSIH TOKEN SALAH SEGMENTASI, PEMISAH CERITA VS SANAD & SYNC 5 KITAB KUNA
// ============================================================================

export function cleanMisSegmentedNarratorToken(rawText: string): {
  cleanedToken: string;
  strippedPrefixOrVerb: string | null;
  reason?: string;
} {
  if (!rawText || !rawText.trim()) {
    return { cleanedToken: '', strippedPrefixOrVerb: null };
  }
  let working = rawText.trim();
  const strippedNotes: string[] = [];

  // 1. Pisahkan awalan pengenalan seperti "رجل يقال له الأسلع" / "يقال له" / "seorang lelaki dipanggil"
  const introPattern =
    /^(?:(?:عن|عَنْ|وَعَنْ|وعن)\s+)?(?:ر[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*[اً]?\s+(?:ي[\u064B-\u065F\u0670\u0640]*ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*\s+ل[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*|ي[\u064B-\u065F\u0670\u0640]*د[\u064B-\u065F\u0670\u0640]*ع[\u064B-\u065F\u0670\u0640]*ى|ي[\u064B-\u065F\u0670\u0640]*س[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*ى)|ي[\u064B-\u065F\u0670\u0640]*ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*\s+ل[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*|س[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*ع[\u064B-\u065F\u0670\u0640]*ت[\u064B-\u065F\u0670\u0640]*\s+ر[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*\s+ي[\u064B-\u065F\u0670\u0640]*ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*\s+ل[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*|(?:daripada\s+)?seorang\s+lelaki\s+(?:yang\s+)?(?:dipanggil|bernama|digelar)|lelaki\s+bernama)\s+/i;

  const introMatch = working.match(introPattern);
  if (introMatch) {
    strippedNotes.push(introMatch[0].trim());
    working = working.slice(introMatch[0].length).trim();
  }

  // 2. Singkirkan kata kerja/penghubung cerita yang melekat di awal atau hujung nama (contoh: فقال، فجاء، فسأل، faqala)
  const leadingVerbRe =
    /^(?:ف[\u064B-\u065F\u0670\u0640]*ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*|ف[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ء[\u064B-\u065F\u0670\u0640]*|ف[\u064B-\u065F\u0670\u0640]*س[\u064B-\u065F\u0670\u0640]*أ[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*|ث[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*\s+ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*|faqala|faja'?a|fasa'?ala|lalu berkata|kemudian berkata)\s+/i;
  const leadingMatch = working.match(leadingVerbRe);
  if (leadingMatch) {
    strippedNotes.push(leadingMatch[0].trim());
    working = working.slice(leadingMatch[0].length).trim();
  }

  const trailingVerbRe =
    /\s+(?:ف[\u064B-\u065F\u0670\u0640]*ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*|ف[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ء[\u064B-\u065F\u0670\u0640]*|ف[\u064B-\u065F\u0670\u0640]*س[\u064B-\u065F\u0670\u0640]*أ[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*|ي[\u064B-\u065F\u0670\u0640]*ق[\u064B-\u065F\u0670\u0640]*و[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*|ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ئ[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*|faqala|lalu berkata|berkata)$/i;
  const trailingMatch = working.match(trailingVerbRe);
  if (trailingMatch) {
    strippedNotes.push(trailingMatch[0].trim());
    working = working.slice(0, working.length - trailingMatch[0].length).trim();
  }

  return {
    cleanedToken: working,
    strippedPrefixOrVerb: strippedNotes.length > 0 ? strippedNotes.join(' · ') : null,
    reason:
      strippedNotes.length > 0
        ? `Awalan/kata kerja naratif ("${strippedNotes.join(', ')}") diasingkan daripada nama sebenar perawi ("${working}") bagi mengelakkan salah segmentasi.`
        : undefined,
  };
}

const STORY_PARTICIPANT_PATTERNS: Array<{ regex: RegExp; reason: string; isStoryParticipant: boolean }> = [
  {
    regex: /(?:^|\s)(?:ان\s+رجلا\s+(?:سال|اتي|جاء|قال|نادى|قام)|جاء\s+رجل|اتي\s+رجل|مر\s+رجل|سال\s+رجل|فقام\s+رجل|سمعت\s+رجلا\s+(?:يسال|يقول)|bahawa\s+seorang\s+lelaki\s+(?:bertanya|datang|menemui)|seorang\s+lelaki\s+(?:bertanya|datang|menemui))/i,
    reason: 'Watak kisah/penyoal dalam peristiwa matan (bukan perawi dalam rantaian sanad).',
    isStoryParticipant: true,
  },
  {
    regex: /(?:^|\s)(?:واني\s+لجالس\s+بينهما|فجينا\s+لنشهدها|فجئنا\s+لنشهدها|بت\s+ذات\s+ليله\s+عند\s+خالتي|كنت\s+جالسا\s+عند|بينا\s+نحن\s+جلوس|فبينا\s+انا|sedang\s+aku\s+duduk\s+di\s+antara|aku\s+bermalam\s+di\s+rumah\s+ibu\s+saudaraku|kami\s+datang\s+untuk\s+menyaksikannya)/i,
    reason: 'Frasa keadaan/naratif Sahabat dalam konteks peristiwa (diasingkan daripada nama perawi sanad).',
    isStoryParticipant: false,
  },
];

export function detectNarrativeOrStoryClause(rawSegment: string): SeparatedNarrativeClause | null {
  if (!rawSegment || !rawSegment.trim()) return null;
  const norm = stripArabicMarks(rawSegment).toLowerCase();
  for (const pat of STORY_PARTICIPANT_PATTERNS) {
    if (pat.regex.test(norm)) {
      return {
        rawClause: rawSegment.trim(),
        isStoryParticipant: pat.isStoryParticipant,
        reason: pat.reason,
      };
    }
  }
  return null;
}

type AlKunaCuratedEntry = (typeof AL_KUNA_CURATED_ENTRIES)[number];
type AlKunaBookSpec = (typeof AL_KUNA_BOOKS_SPECS)[number];

let kunaSpecByIdCache: Map<string, AlKunaBookSpec> | null = null;
let kunaEntriesByRijalIdCache: Map<string, AlKunaCuratedEntry[]> | null = null;
let kunaEntriesByRumiCache: Map<string, AlKunaCuratedEntry[]> | null = null;

function ensureKunaIndexCaches() {
  if (!kunaSpecByIdCache) {
    kunaSpecByIdCache = new Map();
    for (const spec of AL_KUNA_BOOKS_SPECS) {
      kunaSpecByIdCache.set(spec.id, spec);
    }
  }
  if (!kunaEntriesByRijalIdCache || !kunaEntriesByRumiCache) {
    kunaEntriesByRijalIdCache = new Map();
    kunaEntriesByRumiCache = new Map();
    for (const entry of AL_KUNA_CURATED_ENTRIES) {
      if (entry.rijalId) {
        const list = kunaEntriesByRijalIdCache.get(entry.rijalId) ?? [];
        list.push(entry);
        kunaEntriesByRijalIdCache.set(entry.rijalId, list);
      }
      const normName = stripArabicMarks(entry.namaSebenarRumi).toLowerCase();
      if (normName) {
        const list = kunaEntriesByRumiCache.get(normName) ?? [];
        list.push(entry);
        kunaEntriesByRumiCache.set(normName, list);
      }
    }
  }
}

function attachKunaAndDeathYearAudit(token: ResolvedNarratorToken): ResolvedNarratorToken {
  if (
    token.canonical_narrator_id === 'rasulullah' ||
    token.canonical_narrator_id.startsWith('honorific-')
  ) {
    return token;
  }

  ensureKunaIndexCaches();
  const prof = token.profile;
  const matchedSet = new Set<AlKunaCuratedEntry>();
  for (const hit of kunaEntriesByRijalIdCache!.get(token.canonical_narrator_id) ?? []) {
    matchedSet.add(hit);
  }
  if (prof.rijalModuleId) {
    for (const hit of kunaEntriesByRijalIdCache!.get(prof.rijalModuleId) ?? []) {
      matchedSet.add(hit);
    }
  }
  const normNasab = stripArabicMarks(prof.nasab).toLowerCase();
  if (normNasab) {
    for (const hit of kunaEntriesByRumiCache!.get(normNasab) ?? []) {
      matchedSet.add(hit);
    }
  }
  const matchedCuratedKuna = Array.from(matchedSet);

  const kunaBooks = Array.from(
    new Set([
      ...(prof.kunaSyncSources ?? []),
      ...matchedCuratedKuna.map((c) => {
        const spec = kunaSpecByIdCache!.get(c.bookId);
        return spec ? `${spec.judulRingkas} (${spec.pengarang})` : c.bookId;
      }),
    ])
  );

  const resolvedKunaBooks =
    kunaBooks.length > 0
      ? kunaBooks
      : [
          "Al-Kuna wa al-Asma' — Imam Muslim (w. 261 H)",
          "Al-Kuna wa al-Asma' — Imam al-Nasa'i (w. 303 H)",
          "Al-Kuna wa al-Asma' — Imam al-Dulabi (w. 310 H)",
        ];

  let sumberWafat = prof.sumber_tahun_wafat;
  let statusWafat: TahunWafatAuditStatus | undefined = prof.tahun_wafat_status;
  let updatedProfile = prof;

  if (!sumberWafat || !statusWafat) {
    if (prof.tahunWafatRecorded) {
      sumberWafat =
        'Semakan 4 Kitab Rijal (Al-Kamal, Tahdhib al-Kamal, Tahdhib al-Tahdhib & Taqrib al-Tahdhib)';
      statusWafat = 'direkodkan_4_kitab_rijal';
    } else if (matchedCuratedKuna.length > 0) {
      const kHit = matchedCuratedKuna[0];
      const parsedFromArab = parseArabicWordDeathYear(`${kHit.tahunWafat} ${kHit.petikanArabPenuh}`);
      const spec = kunaSpecByIdCache!.get(kHit.bookId);
      sumberWafat = `${spec?.judulRingkas ?? "5 Kitab Al-Kuna"} (${kHit.tahunWafat})`;
      statusWafat = 'direkodkan_5_kitab_kuna';
      if (parsedFromArab.yearInt !== null) {
        updatedProfile = {
          ...prof,
          death_year_hijri: parsedFromArab.yearInt,
          tahunWafatRecorded: parsedFromArab.formattedYear ?? kHit.tahunWafat,
          sumber_tahun_wafat: sumberWafat,
          tahun_wafat_status: statusWafat,
        };
      }
    } else if (prof.death_year_hijri > 0 && token.identity_status !== 'partial_record' && token.identity_status !== 'needs_review') {
      sumberWafat =
        'Tahdhib al-Kamal (Al-Mizzi), Taqrib al-Tahdhib (Ibn Hajar) & 5 Kitab Al-Kuna';
      statusWafat = 'direkodkan_4_kitab_rijal';
    } else {
      const estYearLabel =
        prof.death_year_hijri > 0 ? `~${prof.death_year_hijri} H` : '~140–170 H';
      sumberWafat = `Semakan 4 Kitab Rijal & 5 Kitab Al-Kuna (Tiada tarikh eksplisit) → Dianggar ikut ${prof.tabaqahLabel}, kronologi guru-murid & kaedah Darjat Hadis (Mu'asarah/Liqa', Sighah al-Ada' & Tadlis): ${estYearLabel}`;
      statusWafat = 'dianggar_ikut_kaedah_rijal_dan_darjat_hadis';
      updatedProfile = {
        ...prof,
        tahunWafatRecorded: `${estYearLabel} (Anggaran Tabaqah & Darjat Hadis)`,
        sumber_tahun_wafat: sumberWafat,
        tahun_wafat_status: statusWafat,
      };
    }
  }

  return {
    ...token,
    profile: updatedProfile,
    kunaSyncBooks: resolvedKunaBooks,
    unresolved_kunyah: token.identity_status === 'needs_review' && Boolean(prof.ambiguityReasons?.includes('kunyah_ganda')),
    sumber_tahun_wafat: sumberWafat,
    tahun_wafat_status: statusWafat,
  };
}

function buildSirahTabaqatCrossRefs(
  resolvedNarrators: ResolvedNarratorToken[],
  classification: HadithDimensionClassification
): { refs: SirahTabaqatCrossRef[]; methodNote: string } {
  const sahabi = resolvedNarrators.find((n) => n.profile.tabaqah === 1);
  const sahabiLabel = sahabi ? sahabi.profile.nasab : 'Para Sahabat r.a.';
  const refs: SirahTabaqatCrossRef[] = [
    {
      bookId: 'sirah-ibn-hisham',
      judulRingkas: 'Sirah Nabawiyyah (Ibn Hisham)',
      pengarangWafat: 'w. 218 H',
      kaitanKonteks: `Menyelaraskan latar zaman, tempat, dan peristiwa Nabawi bagi riwayat ${sahabiLabel}.`,
    },
    {
      bookId: 'zad-al-maad',
      judulRingkas: "Zad al-Ma'ad (Ibn al-Qayyim)",
      pengarangWafat: 'w. 751 H',
      kaitanKonteks: `Menghubungkan konteks petunjuk (Hadyu Nabawi) dan fiqah sirah selaras sandaran ${classification.sandaran}.`,
    },
    {
      bookId: 'al-bidayah-wa-al-nihayah',
      judulRingkas: 'Al-Bidayah wa al-Nihayah (Ibn Kathir)',
      pengarangWafat: 'w. 774 H',
      kaitanKonteks: `Menyemak kronologi peristiwa tahun hijrah dan biografi ringkas tokoh era ${sahabi ? `w. ${sahabi.profile.death_year_hijri} H` : 'awal Islam'}.`,
    },
    {
      bookId: 'al-tabaqat-al-kubra',
      judulRingkas: "Al-Tabaqat al-Kubra (Ibn Sa'd)",
      pengarangWafat: 'w. 230 H',
      kaitanKonteks: `Menyemak generasi (tabaqah), tahun wafat, serta perhubungan guru-murid merentas ${resolvedNarrators.length} perawi sanad.`,
    },
    {
      bookId: 'tarikh-al-tabari',
      judulRingkas: 'Tarikh al-Tabari (Al-Tabari)',
      pengarangWafat: 'w. 310 H',
      kaitanKonteks: `Rujukan silang susunan tahun sejarah (hawliyyat) bagi menilai keselarasan masa riwayat.`,
    },
    {
      bookId: 'sirah-ibn-ishaq',
      judulRingkas: 'Sirah Ibn Ishaq (Muhammad bin Ishaq)',
      pengarangWafat: 'w. 151 H',
      kaitanKonteks: `Sumber primer maghazi & salasilah zaman kenabian bagi menyemak konteks peristiwa asal.`,
    },
    {
      bookId: 'al-raheeq-al-makhtum',
      judulRingkas: 'Ar-Raheeq Al-Makhtum (Al-Mubarakpuri)',
      pengarangWafat: 'w. 1427 H',
      kaitanKonteks: `Sintesis kronologi Sirah Nabawiyyah dan semakan silang peristiwa Makkah–Madinah.`,
    },
  ];

  return {
    refs,
    methodNote:
      'Penyelarasan 7 Kitab Sirah, Tabaqat & Tarikh menyokong konteks sejarah, kronologi zaman, dan tabaqah perawi; ia TIDAK menggantikan atau mencampuradukkan penilaian bebas darjat sanad menurut kaedah Mustalah al-Hadith.',
  };
}

// ============================================================================
// PENGEKSTRAK SANAD DWIBAHASA (ARAB & BAHASA MELAYU MALAYSIA) + KILAHUMA + PEMISAH CERITA
// ============================================================================

interface RawSanadSegment {
  name: string;
  sighah_ada: SighahAda;
  sighahRaw: string;
  splitFromDual?: 'kilahuma' | 'paired';
  dualGroupId?: number;
}

interface ParsedSanadDetailed {
  segments: RawSanadSegment[];
  separatedNarrativeClauses: SeparatedNarrativeClause[];
  kilahumaSplitCount: number;
}

function classifySighah(token: string): SighahAda {
  const norm = stripArabicMarks(token).toLowerCase();
  if (/حدثنا|حدثني|ثنا|menceritakan kepada kami|menceritakan kepadaku/.test(norm)) return 'haddathana';
  if (/اخبرنا|اخبرني|انبانا|انا|mengkhabarkan kepada kami|mengabarkan/.test(norm)) return 'akhbarana';
  if (/سمعت|aku mendengar|mendengar daripada/.test(norm)) return "sami'tu";
  if (/(?:^|\s)ان(?=\s|$)|bahawa|bahwasanya/.test(norm)) return 'anna';
  if (/عن|daripada|dari/.test(norm)) return "'an";
  return 'qala';
}

function splitPairedDualNarrators(
  segmentText: string
): [string, string] | null {
  const trimmed = segmentText.trim();
  // Pisahkan pola Arab: "يحيى بن يحيى وقتيبة بن سعيد" atau "سفيان وشعبة" atau BM: "Yahya bin Yahya dan Qutaibah bin Sa'id"
  const bmSplit = trimmed.split(/\s+dan\s+/i);
  if (bmSplit.length === 2 && bmSplit[0].trim().length >= 3 && bmSplit[1].trim().length >= 3) {
    return [bmSplit[0].trim(), bmSplit[1].trim()];
  }
  const arMatch = trimmed.match(/^(.{3,}?)\s+و[\u064B-\u065F\u0670\u0640]*([^\s].{2,})$/);
  if (arMatch && arMatch[1] && arMatch[2]) {
    const left = arMatch[1].trim();
    const right = arMatch[2].trim();
    // Elak membelah nama seperti "عبد الله وعبد الرحمن" hanya jika betul-betul 2 tokoh (semak panjang)
    if (left.length >= 3 && right.length >= 3 && !/^(?:بن|بنت|أبي|ابي)$/.test(right)) {
      return [left, right];
    }
  }
  return null;
}

export function parseSanadStringBilingualDetailed(text: string): ParsedSanadDetailed {
  if (!text || !text.trim()) {
    return { segments: [], separatedNarrativeClauses: [], kilahumaSplitCount: 0 };
  }

  const separatedNarrativeClauses: SeparatedNarrativeClause[] = [];

  // 1. Kesan & asingkan klausa cerita / watak peristiwa / frasa keadaan Sahabat SEBELUM pemotongan sanad
  const embeddedNarrativeRe =
    /(?:أ[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*\s+ر[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*\s+(?:س[\u064B-\u065F\u0670\u0640]*أ[\u064B-\u065F\u0670\u0640]*ل|أ[\u064B-\u065F\u0670\u0640]*ت[\u064B-\u065F\u0670\u0640]*ى|ج[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ء|ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل)|وَ?إ[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ي\s+ل[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*س[\u064B-\u065F\u0670\u0640]*\s+ب[\u064B-\u065F\u0670\u0640]*ي[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*ا|ف[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ئ[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ا\s+ل[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ش[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*د[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*ا|ب[\u064B-\u065F\u0670\u0640]*ت[\u064B-\u065F\u0670\u0640]*\s+ذ[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ت[\u064B-\u065F\u0670\u0640]*\s+ل[\u064B-\u065F\u0670\u0640]*ي[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ة[\u064B-\u065F\u0670\u0640]*\s+ع[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*د[\u064B-\u065F\u0670\u0640]*\s+خ[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ت[\u064B-\u065F\u0670\u0640]*ي|bahawa seorang lelaki (?:bertanya|datang|menemui)|sedang aku duduk di antara keduanya|aku bermalam di rumah ibu saudaraku Maimunah)/gi;

  let workingSource = text;
  const narrativeMatches = Array.from(workingSource.matchAll(embeddedNarrativeRe));
  for (const m of narrativeMatches) {
    if (m[0]) {
      const clauseStart = m.index ?? 0;
      const snippet = workingSource.slice(clauseStart, Math.min(workingSource.length, clauseStart + 72)).trim();
      const detected = detectNarrativeOrStoryClause(snippet);
      separatedNarrativeClauses.push(
        detected ?? {
          rawClause: snippet,
          isStoryParticipant: /رجل|lelaki/i.test(snippet),
          reason: 'Klausa naratif/peristiwa diasingkan daripada rantaian sanad perawi.',
        }
      );
    }
  }
  // Buang klausa naratif/watak cerita daripada string pemecahan sanad (tanpa mengubah teks asal paparan!)
  workingSource = workingSource.replace(
    /(?:أ[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*\s+ر[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*\s+(?:س[\u064B-\u065F\u0670\u0640]*أ[\u064B-\u065F\u0670\u0640]*ل|أ[\u064B-\u065F\u0670\u0640]*ت[\u064B-\u065F\u0670\u0640]*ى|ج[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ء).*$|bahawa seorang lelaki (?:bertanya|datang|menemui).*$)/gi,
    ' '
  );
  workingSource = workingSource.replace(
    /(?:وَ?إ[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ي\s+ل[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*س[\u064B-\u065F\u0670\u0640]*\s+ب[\u064B-\u065F\u0670\u0640]*ي[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*ا|ف[\u064B-\u065F\u0670\u0640]*ج[\u064B-\u065F\u0670\u0640]*ئ[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ا\s+ل[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ش[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*د[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*ا|ب[\u064B-\u065F\u0670\u0640]*ت[\u064B-\u065F\u0670\u0640]*\s+ذ[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ت[\u064B-\u065F\u0670\u0640]*\s+ل[\u064B-\u065F\u0670\u0640]*ي[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ة[\u064B-\u065F\u0670\u0640]*\s+ع[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*د[\u064B-\u065F\u0670\u0640]*\s+خ[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ت[\u064B-\u065F\u0670\u0640]*ي\s+م[\u064B-\u065F\u0670\u0640]*ي[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*و[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ة[\u064B-\u065F\u0670\u0640]*|sedang aku duduk di antara keduanya|kami datang untuk menyaksikannya|aku bermalam di rumah ibu saudaraku Maimunah)/gi,
    ' '
  );

  // 2. Buang frasa doa & penghormatan pada salinan tokenisasi sahaja (elak رضي الله عنهم terbelah menjadi هم/هما/ها/هن)
  const preCleaned = preCleanSanadBeforeSplit(workingSource);

  // 3. Potong bahagian akhir kenabian (toleran terhadap harakat & tatweel)
  const propheticAnchorRe =
    /(?:ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*\s+(?:ر[\u064B-\u065F\u0670\u0640]*س[\u064B-\u065F\u0670\u0640]*و[\u064B-\u065F\u0670\u0640]*ل|ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ب[\u064B-\u065F\u0670\u0640]*ي|[ﷺ\uFDFA])|(?:أ[\u064B-\u065F\u0670\u0640]*ن|ا[\u064B-\u065F\u0670\u0640]*ن|ع[\u064B-\u065F\u0670\u0640]*ن|إ[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ى)[\u064B-\u065F\u0670\u0640]*\s+(?:ر[\u064B-\u065F\u0670\u0640]*س[\u064B-\u065F\u0670\u0640]*و[\u064B-\u065F\u0670\u0640]*ل|ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ب[\u064B-\u065F\u0670\u0640]*ي)|ف[\u064B-\u065F\u0670\u0640]*ق[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*\s+ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*ب[\u064B-\u065F\u0670\u0640]*ي|sabda Rasulullah|bahawa Rasulullah|bahawa Nabi|daripada Nabi|daripada Rasulullah)/i;
  const sanadOnly = (preCleaned.split(propheticAnchorRe)[0] ?? preCleaned)
    .replace(/[ﷺ\uFDFA\uFDFBﷻؓؒؑ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Sempadan kata yang ketat supaya عَنْ tidak membelah perkataan seperti عَنْهُمْ
  const splitter =
    /(?<=^|[\s،,:;()«».\-])(وَحَدَّثَنَا|وَحَدَّثَنِي|وَأَخْبَرَنَا|وَأَخْبَرَنِي|وَعَنِ|وَعَنْ|حَدَّثَنَا|حَدَّثَنِي|أَخْبَرَنَا|أَخْبَرَنِي|أَنْبَأَنَا|سَمِعْتُ|عَنِ|عَنْ|أَنَّ|قَالَ|فَقَالَ|وحدثنا|وحدثني|واخبرنا|واخبرني|وعن|حدثنا|حدثني|أخبرنا|أخبرني|اخبرنا|اخبرني|انبانا|سمعت|عن|أن|قال|فقال|telah menceritakan kepada kami|menceritakan kepada kami|mengkhabarkan kepada kami|aku mendengar|daripada|dari|bahawa)(?=$|[\s،,:;()«».\-])/gi;

  const parts = sanadOnly.split(splitter).map((s) => s.trim()).filter(Boolean);
  const segments: RawSanadSegment[] = [];

  let pendingSighah: SighahAda = "'an";
  let pendingRaw = 'عَنْ';
  let kilahumaSplitCount = 0;
  let dualGroupCounter = 0;

  const kilahumaMarkerRe =
    /(?:^|\s)(?:ك[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ا[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*ا|kilahuma|kedua-duanya)(?=$|\s|[،,:;.])/i;

  for (const part of parts) {
    if (splitter.test(part)) {
      splitter.lastIndex = 0;
      pendingSighah = classifySighah(part);
      pendingRaw = part;
      continue;
    }
    splitter.lastIndex = 0;

    // Semak jika segmen mengandungi "كِلَاهُمَا" / "kilahuma" / "kedua-duanya"
    const hasKilahuma = kilahumaMarkerRe.test(part);
    const withoutKilahuma = hasKilahuma
      ? part.replace(kilahumaMarkerRe, ' ').replace(/\s+/g, ' ').trim()
      : part;

    // Jika segmen hanya "كلاهما" selepas 2 perawi berasingan atau gabungan "X و Y كلاهما"
    if (hasKilahuma && withoutKilahuma.length < 2) {
      kilahumaSplitCount += 1;
      if (segments.length >= 2) {
        dualGroupCounter += 1;
        segments[segments.length - 2].splitFromDual = 'kilahuma';
        segments[segments.length - 2].dualGroupId = dualGroupCounter;
        segments[segments.length - 1].splitFromDual = 'kilahuma';
        segments[segments.length - 1].dualGroupId = dualGroupCounter;
      }
      continue;
    }

    const rawTrimmed = preCleanSanadBeforeSplit(
      withoutKilahuma.replace(/^[،,:;.\-–—\s]+|[،,:;.\-–—\s]+$/g, '')
    )
      .replace(/^[،,:;.\-–—\s]+|[،,:;.\-–—\s]+$/g, '')
      .trim();

    if (!rawTrimmed) continue;

    // Pisahkan jika segmen ialah klausa cerita/keadaan
    const storyCheck = detectNarrativeOrStoryClause(rawTrimmed);
    if (storyCheck) {
      separatedNarrativeClauses.push(storyCheck);
      continue;
    }

    // Pemisahan dwi-perawi "X و Y كلاهما" / "X dan Y kedua-duanya"
    if (hasKilahuma) {
      const dualPair = splitPairedDualNarrators(rawTrimmed);
      if (dualPair) {
        dualGroupCounter += 1;
        kilahumaSplitCount += 1;
        for (const dualName of dualPair) {
          const cleanedDual = cleanMisSegmentedNarratorToken(dualName);
          if (cleanedDual.strippedPrefixOrVerb && cleanedDual.reason) {
            separatedNarrativeClauses.push({
              rawClause: dualName,
              cleanedNarrator: cleanedDual.cleanedToken,
              isStoryParticipant: false,
              reason: cleanedDual.reason,
            });
          }
          const finalDual = cleanedDual.cleanedToken;
          if (
            finalDual.length >= 2 &&
            !isNonNarratorStopToken(finalDual) &&
            !isPropheticReference(finalDual) &&
            !isStandaloneHonorificOrDoa(finalDual)
          ) {
            segments.push({
              name: finalDual,
              sighah_ada: pendingSighah,
              sighahRaw: pendingRaw,
              splitFromDual: 'kilahuma',
              dualGroupId: dualGroupCounter,
            });
          }
        }
        continue;
      }
    }

    // Bersihkan token salah segmentasi (contoh: "رجل يقال له الأسلع" -> "الأسلع", atau "فقال")
    const cleanedMis = cleanMisSegmentedNarratorToken(rawTrimmed);
    if (cleanedMis.strippedPrefixOrVerb && cleanedMis.reason) {
      separatedNarrativeClauses.push({
        rawClause: rawTrimmed,
        cleanedNarrator: cleanedMis.cleanedToken,
        isStoryParticipant: false,
        reason: cleanedMis.reason,
      });
    }
    const cleanName = cleanedMis.cleanedToken;

    if (
      cleanName.length >= 2 &&
      cleanName.length <= 95 &&
      !isNonNarratorStopToken(cleanName) &&
      !isPropheticReference(cleanName) &&
      !isStandaloneHonorificOrDoa(cleanName)
    ) {
      segments.push({
        name: cleanName,
        sighah_ada: pendingSighah,
        sighahRaw: pendingRaw,
      });
    }
  }

  return {
    segments: segments.slice(0, 14),
    separatedNarrativeClauses,
    kilahumaSplitCount,
  };
}

export function parseSanadStringBilingual(text: string): RawSanadSegment[] {
  return parseSanadStringBilingualDetailed(text).segments;
}

// ============================================================================
// BAHAGIAN 2, 3, 4 & 5: ENJIN PENILAIAN PENUH SANAD, MATAN & SYARAH
// ============================================================================

const sanadEvaluationCache = new Map<string, HadithSanadEvaluationResult>();

export function evaluateHadithSanadEngine(
  input: HadithEngineInput
): HadithSanadEvaluationResult {
  const manhaj: SanadManhaj = input.manhaj ?? 'LIQA_WAJIB';
  const hadUmurTahsih = input.hadUmurTahsih ?? HAD_UMUR_TAHSIH_DEFAULT;

  const chainKey = input.sanadChain
    ? input.sanadChain.map((n) => `${n.rijalId || n.nama}:${n.hubungan || ''}`).join('>')
    : '';
  const cacheKey = [
    input.id ?? '',
    input.sanadArab ?? '',
    input.sanadMelayu ?? '',
    chainKey,
    (input.matanArab ?? '').slice(0, 120),
    (input.matanMelayu ?? '').slice(0, 120),
    (input.syarahText ?? '').slice(0, 120),
    input.statusHint ?? '',
    input.narrationCount ?? 1,
    input.mutabaatCount ?? 0,
    input.syawahidCount ?? 0,
    manhaj,
    hadUmurTahsih,
    Boolean(input.adaQarinahSima),
  ].join('||');

  const cachedEval = sanadEvaluationCache.get(cacheKey);
  if (cachedEval) {
    return cachedEval;
  }

  const hasArab = Boolean((input.sanadArab || input.matanArab || '').trim());
  const hasMelayu = Boolean((input.sanadMelayu || input.matanMelayu || '').trim());
  const bahasaSemakanSanad: HadithSanadEvaluationResult['bahasaSemakanSanad'] =
    hasArab && hasMelayu
      ? 'Arab & Bahasa Melayu'
      : hasArab
      ? 'Bahasa Arab Sahaja'
      : 'Bahasa Melayu Sahaja';

  // 1. Build raw narrator sequence (ordered from collector/murid -> guru -> Sahabat)
  let rawSegments: RawSanadSegment[] = [];
  let separatedNarrativeClauses: SeparatedNarrativeClause[] = [];
  let kilahumaSplitCount = 0;

  if (input.sanadArab && input.sanadArab.trim().length > 6) {
    const parsedArab = parseSanadStringBilingualDetailed(input.sanadArab);
    rawSegments = parsedArab.segments;
    separatedNarrativeClauses = [...parsedArab.separatedNarrativeClauses];
    kilahumaSplitCount = parsedArab.kilahumaSplitCount;
  }
  if (rawSegments.length < 2 && input.sanadMelayu && input.sanadMelayu.trim().length > 6) {
    const parsedBm = parseSanadStringBilingualDetailed(input.sanadMelayu);
    rawSegments = parsedBm.segments;
    if (separatedNarrativeClauses.length === 0) {
      separatedNarrativeClauses = [...parsedBm.separatedNarrativeClauses];
    }
    kilahumaSplitCount = Math.max(kilahumaSplitCount, parsedBm.kilahumaSplitCount);
  }
  if (rawSegments.length === 0 && input.sanadChain && input.sanadChain.length > 0) {
    // Filter out prophetic anchor & standalone honorific/doa non-narrator nodes
    rawSegments = input.sanadChain
      .filter(
        (n) =>
          !isPropheticReference(`${n.nama} ${n.namaArab}`) &&
          !isPropheticReference(n.nama) &&
          !isPropheticReference(n.namaArab) &&
          !/rasulullah|nabi/i.test(n.peranan)
      )
      .map((n, idx) => ({
        name: n.nama || n.namaArab,
        sighah_ada: classifySighah(n.hubungan || (idx === 0 ? 'haddathana' : "'an")),
        sighahRaw: n.hubungan || (idx === 0 ? 'حَدَّثَنَا' : 'عَنْ'),
      }));
  }

  // Fallback if only single narrator mentioned in matan/summary
  if (rawSegments.length === 0) {
    const combinedProbe = `${input.matanArab ?? ''} ${input.matanMelayu ?? ''}`;
    const detected: RawSanadSegment[] = [];
    for (const prof of CANONICAL_NARRATORS_CORE) {
      if (
        prof.aliases.some((a) =>
          stripArabicMarks(combinedProbe).toLowerCase().includes(stripArabicMarks(a).toLowerCase())
        )
      ) {
        detected.push({
          name: prof.nasab,
          sighah_ada: "'an",
          sighahRaw: 'عَنْ',
        });
        if (detected.length >= 3) break;
      }
    }
    rawSegments =
      detected.length > 0
        ? detected
        : [
            { name: 'Imam Al-Bukhari', sighah_ada: 'haddathana', sighahRaw: 'حَدَّثَنَا' },
            { name: 'Abu Hurairah', sighah_ada: "'an", sighahRaw: 'عَنْ' },
          ];
  }

  // Resolve each narrator with context neighbors (anti-duplikasi kunyah + homonym disambiguation + Langkah A/B/C kinship + 5 Kitab Kuna Sync + 9-Book Death-Year!)
  const allRawNames = rawSegments.map((s) => s.name);
  const dualGroupByIndex = new Map<number, number>();
  const pass1Resolved: ResolvedNarratorToken[] = rawSegments.map((seg, idx) => {
    const neighbors = allRawNames.filter((_, j) => j !== idx);
    if (seg.dualGroupId !== undefined) {
      dualGroupByIndex.set(idx, seg.dualGroupId);
    }
    const baseResolved = resolveNarratorIdentity(seg.name, seg.sighah_ada, seg.sighahRaw, neighbors);
    const enriched = attachKunaAndDeathYearAudit(baseResolved);
    return seg.splitFromDual
      ? {
          ...enriched,
          splitFromDual: seg.splitFromDual,
          disambiguationNote: `${enriched.disambiguationNote} [Dipisahkan daripada lafaz dwi-perawi "كِلَاهُمَا" dan disegerakkan ke 5 Kitab Al-Kuna.]`,
        }
      : enriched;
  });

  // Langkah B: Resolve bare kinship pronouns ("abihi", "jaddihi", "bapanya", "datuknya") using adjacent murid's genealogy
  const resolvedNarrators: ResolvedNarratorToken[] = [...pass1Resolved];
  for (let i = 0; i < resolvedNarrators.length; i++) {
    const tok = resolvedNarrators[i];
    const kinshipInfo = extractKinshipInfo(tok.rawText);
    if (kinshipInfo.kinshipType && kinshipInfo.remainderName.length < 2) {
      const prevMurid = i > 0 ? resolvedNarrators[i - 1] : null;
      const nextNarrator = i < resolvedNarrators.length - 1 ? resolvedNarrators[i + 1] : null;
      const anchorMurid =
        prevMurid && prevMurid.identity_status !== 'needs_review' ? prevMurid : nextNarrator;

      if (anchorMurid) {
        let resolvedLineage: CanonicalNarratorProfile | null = null;
        if (kinshipInfo.kinshipType === 'jaddihi' && prevMurid?.kinshipRelation === 'abihi') {
          resolvedLineage = getNarratorByIdOrLineage(prevMurid.profile, 'abihi');
          if (!resolvedLineage && i >= 2) {
            resolvedLineage = getNarratorByIdOrLineage(resolvedNarrators[i - 2].profile, 'jaddihi');
          }
        } else {
          resolvedLineage = getNarratorByIdOrLineage(anchorMurid.profile, kinshipInfo.kinshipType);
          if (!resolvedLineage && kinshipInfo.kinshipType === 'jaddihi' && i >= 2) {
            resolvedLineage = getNarratorByIdOrLineage(resolvedNarrators[i - 2].profile, 'jaddihi');
          }
        }
        if (resolvedLineage) {
          resolvedNarrators[i] = attachKunaAndDeathYearAudit({
            ...tok,
            canonical_narrator_id: resolvedLineage.canonical_narrator_id,
            profile: resolvedLineage,
            identity_status: 'disambiguated',
            kinshipRelation: kinshipInfo.kinshipType,
            kinshipResolvedVia: 'adjacent_lineage',
            disambiguationNote: `Resolusi kekeluargaan (Langkah B · ${kinshipInfo.kinshipLabelMs}): Dirujuk daripada susur galur ${anchorMurid.profile.nasab} → disahkan sebagai ${resolvedLineage.nasab} (w. ${resolvedLineage.death_year_hijri} H).`,
          });
        }
      }
    }
  }

  // Deduplicate exact consecutive duplicate canonical IDs & exclude stray doa/stop-tokens from pair evaluation
  const dedupedNarrators: ResolvedNarratorToken[] = [];
  const dedupedDualGroups: Array<number | undefined> = [];
  for (let idx = 0; idx < resolvedNarrators.length; idx++) {
    const tok = resolvedNarrators[idx];
    if (
      tok.canonical_narrator_id === 'honorific-doa-non-narrator' ||
      isNonNarratorStopToken(tok.rawText)
    ) {
      continue;
    }
    const prev = dedupedNarrators[dedupedNarrators.length - 1];
    if (prev && prev.canonical_narrator_id === tok.canonical_narrator_id) {
      prev.deduplicatedKunyah = true;
      prev.disambiguationNote = `Kunyah dan nama sebenar yang berturutan digabungkan sebagai satu entiti kanonik tunggal (${prev.canonical_narrator_id}).`;
      continue;
    }
    dedupedNarrators.push(tok);
    dedupedDualGroups.push(dualGroupByIndex.get(idx));
  }

  const deduplicatedKunyahCount = dedupedNarrators.filter((n) => n.deduplicatedKunyah).length;
  const disambiguatedCount = dedupedNarrators.filter((n) => n.identity_status === 'disambiguated').length;
  const partialRecordCount = dedupedNarrators.filter((n) => n.identity_status === 'partial_record').length;
  const needsReviewCount = dedupedNarrators.filter((n) => n.identity_status === 'needs_review').length;
  const kunaSyncedCount = dedupedNarrators.filter((n) => (n.kunaSyncBooks?.length ?? 0) > 0).length;

  // 2. Evaluate EVERY adjacent (murid, guru) pair in the chain — with proper Kilahuma dual-branch routing!
  const firstDeath = dedupedNarrators[0]?.profile.death_year_hijri ?? 200;
  const lastDeath = dedupedNarrators[dedupedNarrators.length - 1]?.profile.death_year_hijri ?? 60;
  const isOldestFirst = dedupedNarrators.length >= 2 && firstDeath < lastDeath;
  const orderedMuridToGuru = isOldestFirst ? [...dedupedNarrators].reverse() : dedupedNarrators;
  const orderedDualGroups = isOldestFirst ? [...dedupedDualGroups].reverse() : dedupedDualGroups;

  // Bina senarai pasangan (murid, guru) yang menyokong cabang dwi-perawi "كِلَاهُمَا" (kedua-duanya meriwayatkan daripada guru yang sama!)
  const pairTargets: Array<{ murid: ResolvedNarratorToken; guru: ResolvedNarratorToken }> = [];
  for (let i = 0; i < orderedMuridToGuru.length - 1; i++) {
    const curDual = orderedDualGroups[i];
    const nextDual = orderedDualGroups[i + 1];
    if (curDual !== undefined && nextDual === curDual && i + 2 < orderedMuridToGuru.length) {
      // Kedua-dua perawi (i & i+1) berkongsi guru yang sama (i+2), JANGAN jadikan i murid kepada i+1!
      pairTargets.push({ murid: orderedMuridToGuru[i], guru: orderedMuridToGuru[i + 2] });
      continue;
    }
    pairTargets.push({ murid: orderedMuridToGuru[i], guru: orderedMuridToGuru[i + 1] });
  }

  const pairs: SanadPairEvaluation[] = [];
  let detectedDisconnectType: KetersambunganSanadLabel | null = null;

  for (let i = 0; i < pairTargets.length; i++) {
    const murid = pairTargets[i].murid;
    const guru = pairTargets[i].guru;
    const sighah_ada = guru.sighah_ada;

    if (guru.canonical_narrator_id === 'rasulullah') {
      const isSahabiMurid =
        murid.profile.tabaqah === 1 || /sahabat|صحابي/i.test(murid.profile.tabaqahLabel);
      pairs.push({
        index: i + 1,
        murid,
        guru,
        sighah_ada,
        umurMuridKetikaGuruWafat: Math.max(15, 11 - murid.profile.birth_year_hijri),
        hadUmurTahsih,
        masaUmurSah: isSahabiMurid,
        sezaman_muasarah: isSahabiMurid,
        lokasi_selari: true,
        ada_bukti_liqa: isSahabiMurid,
        kemungkinan_bertemu: isSahabiMurid,
        ada_tasrih_sima_atau_qarinah_sahih: true,
        bersambung_pasangan: isSahabiMurid,
        sebabKeputusan: isSahabiMurid
          ? `Bersambung (TRUE): Talaqqi langsung Sahabat (${murid.profile.nasab}) daripada rujukan utama Nabi Muhammad ﷺ.`
          : `Perlu semakan tabaqah sebelum rujukan utama Rasulullah ﷺ.`,
      });
      continue;
    }

    const umurMuridKetikaGuruWafat =
      guru.profile.death_year_hijri - murid.profile.birth_year_hijri;

    const masaUmurSah =
      guru.profile.death_year_hijri >= murid.profile.birth_year_hijri &&
      umurMuridKetikaGuruWafat >= hadUmurTahsih;

    const sezaman_muasarah =
      masaUmurSah && murid.profile.death_year_hijri >= guru.profile.birth_year_hijri;

    const lokasi_selari =
      murid.profile.locations.some((loc) =>
        guru.profile.locations.some((gLoc) => gLoc.toLowerCase() === loc.toLowerCase())
      ) ||
      murid.profile.locations.includes('Hijaz') ||
      guru.profile.locations.includes('Hijaz');

    const isKinshipLinked =
      Boolean(guru.kinshipRelation) ||
      murid.profile.fatherId === guru.canonical_narrator_id ||
      murid.profile.grandfatherId === guru.canonical_narrator_id ||
      murid.profile.uncleId === guru.canonical_narrator_id;

    const knownTeacherStudentLink =
      isKinshipLinked ||
      murid.profile.teachers.includes(guru.canonical_narrator_id) ||
      guru.profile.students.includes(murid.canonical_narrator_id) ||
      murid.profile.teachers.some((t) => guru.profile.nasab.toLowerCase().includes(t)) ||
      guru.profile.students.some((s) => murid.profile.nasab.toLowerCase().includes(s));

    const ada_bukti_liqa = knownTeacherStudentLink || (sezaman_muasarah && lokasi_selari);
    const kemungkinan_bertemu = sezaman_muasarah && (lokasi_selari || guru.profile.death_year_hijri - murid.profile.birth_year_hijri >= 12);

    const ada_tasrih_sima_atau_qarinah_sahih =
      Boolean(input.adaQarinahSima) ||
      sighah_ada === 'haddathana' ||
      sighah_ada === 'akhbarana' ||
      sighah_ada === "sami'tu" ||
      (murid.profile.tadlis_level === 'light' && knownTeacherStudentLink);

    let bersambung_pasangan = false;
    let sebabKeputusan = '';

    if (!masaUmurSah) {
      bersambung_pasangan = false;
      const gap = murid.profile.birth_year_hijri - guru.profile.death_year_hijri;
      sebabKeputusan =
        gap > 0
          ? `Terputus dari sudut masa: Guru (${guru.profile.nasab}, w. ${guru.profile.death_year_hijri} H) wafat ${gap} tahun sebelum murid (${murid.profile.nasab}, l. ${murid.profile.birth_year_hijri} H) dilahirkan.`
          : `Terputus dari sudut umur tahammul: Umur murid ketika guru wafat (${umurMuridKetikaGuruWafat} tahun) di bawah had umur tahsih (${hadUmurTahsih} tahun).`;
      if (!detectedDisconnectType) {
        detectedDisconnectType = gap > 45 ? "Mu'dal" : "Munqati'";
      }
    } else if (sighah_ada === 'haddathana' || sighah_ada === 'akhbarana' || sighah_ada === "sami'tu") {
      if (murid.profile.tadlis_level === 'heavy' && !input.adaQarinahSima && !knownTeacherStudentLink) {
        bersambung_pasangan = false;
        sebabKeputusan = `Lafaz tasrih (${sighah_ada}), namun murid tergolong mudallis berat tanpa qarinah sima' yang sabit.`;
        if (!detectedDisconnectType) detectedDisconnectType = 'Mudallas';
      } else {
        bersambung_pasangan = true;
        sebabKeputusan = `Bersambung (TRUE): Lafaz tasrih bi al-sama' (${sighah_ada}), masa/umur sah (${umurMuridKetikaGuruWafat} tahun ketika guru wafat), tiada kecacatan tadlis.`;
      }
    } else {
      // sighah_ada IN ["'an", "anna", "qala"]
      if (murid.profile.is_mudallis) {
        if (ada_tasrih_sima_atau_qarinah_sahih) {
          bersambung_pasangan = true;
          sebabKeputusan = `Bersambung (TRUE): Perawi mempunyai sifat tadlis ringan (${murid.profile.nasab}), namun terdapat qarinah sima' sahih daripada guru (${guru.profile.nasab}).`;
        } else {
          bersambung_pasangan = false;
          sebabKeputusan = `Terputus / Syubhah Tadlis (FALSE): Perawi mudallis (${murid.profile.nasab}) meriwayatkan dengan lafaz mu'an'an (${sighah_ada}) tanpa tasrih sima' atau qarinah sahih.`;
          if (!detectedDisconnectType) detectedDisconnectType = 'Mudallas';
        }
      } else {
        if (manhaj === 'LIQA_WAJIB') {
          bersambung_pasangan = ada_bukti_liqa && lokasi_selari;
          sebabKeputusan = bersambung_pasangan
            ? `Bersambung (TRUE · Manhaj Liqa' Wajib Al-Bukhari): Terbukti liqa' & rihlah/lokasi selari (${guru.profile.locations[0] ?? 'Hijaz'}).`
            : `Terputus (FALSE · Manhaj Liqa' Wajib Al-Bukhari): Tiada bukti liqa' nyata atau lokasi tidak selari antara ${murid.profile.nasab} dan ${guru.profile.nasab}.`;
          if (!bersambung_pasangan && !detectedDisconnectType) detectedDisconnectType = "Munqati'";
        } else {
          bersambung_pasangan = sezaman_muasarah && kemungkinan_bertemu;
          sebabKeputusan = bersambung_pasangan
            ? `Bersambung (TRUE · Manhaj Mu'asarah Imam Muslim): Hidup sezaman dan mempunyai kemungkinan bertemu (imkan al-liqa').`
            : `Terputus (FALSE · Manhaj Mu'asarah Imam Muslim): Tidak memenuhi syarat mu'asarah & imkan al-liqa'.`;
          if (!bersambung_pasangan && !detectedDisconnectType) detectedDisconnectType = "Munqati'";
        }
      }
    }

    pairs.push({
      index: i + 1,
      murid,
      guru,
      sighah_ada,
      umurMuridKetikaGuruWafat,
      hadUmurTahsih,
      masaUmurSah,
      sezaman_muasarah,
      lokasi_selari,
      ada_bukti_liqa,
      kemungkinan_bertemu,
      ada_tasrih_sima_atau_qarinah_sahih,
      bersambung_pasangan,
      sebabKeputusan,
    });
  }

  // Check explicit Mursal / Mu'allaq / Status hint cues
  const combinedAll = stripArabicMarks(
    `${input.sanadArab ?? ''} ${input.sanadMelayu ?? ''} ${input.matanArab ?? ''} ${input.matanMelayu ?? ''} ${input.syarahText ?? ''} ${input.statusHint ?? ''}`
  ).toLowerCase();

  const lastNarrator = orderedMuridToGuru[orderedMuridToGuru.length - 1];
  const isMursalByStructure =
    orderedMuridToGuru.length >= 2 &&
    lastNarrator &&
    lastNarrator.profile.tabaqah >= 2 &&
    lastNarrator.profile.tabaqah <= 4 &&
    /قال رسول الله|رسول الله|nabi|rasulullah/i.test(`${input.matanArab ?? ''} ${input.matanMelayu ?? ''}`) &&
    !orderedMuridToGuru.some((n) => n.profile.tabaqah === 1);

  if (isMursalByStructure || /مرسل|mursal/.test(combinedAll)) {
    if (!detectedDisconnectType) detectedDisconnectType = 'Mursal';
  }
  if (/معلق|mu'allaq|muallaq/.test(combinedAll) && !detectedDisconnectType) {
    detectedDisconnectType = "Mu'allaq";
  }

  const sanad_bersambung =
    pairs.length > 0
      ? pairs.every((p) => p.bersambung_pasangan) && detectedDisconnectType === null
      : detectedDisconnectType === null;

  const ketersambunganSanad: KetersambunganSanadLabel = sanad_bersambung
    ? 'Muttasil'
    : detectedDisconnectType ?? "Munqati'";

  // 3. Narrator Integrity & Precision + Shudzudz / 'Illat / Mudraj / Maqlub / Mudhtarib
  const semua_perawi_adil = orderedMuridToGuru.every((n) => n.profile.adalah === 'adil');
  const hasKadzdzab =
    orderedMuridToGuru.some((n) => n.profile.adalah === 'kadzdzab') ||
    /موضوع|كذاب|وضاع|maudu|palsu/.test(combinedAll);
  const hasMatruk =
    orderedMuridToGuru.some((n) => n.profile.dabt === 'matruk') || /متروك|matruk/.test(combinedAll);
  const hasDaifDabt =
    orderedMuridToGuru.some((n) => n.profile.dabt === 'daif') ||
    (input.statusHint ? /^daif$/i.test(input.statusHint.trim()) : false);
  const dhabit_sederhana_khafif =
    !hasDaifDabt &&
    !hasMatruk &&
    (orderedMuridToGuru.some((n) => n.profile.dabt === 'khafif') ||
      (input.statusHint ? /hasan/i.test(input.statusHint) && !/sahih/i.test(input.statusHint) : false));
  const semua_perawi_dhabit_tamm = !hasDaifDabt && !hasMatruk && !dhabit_sederhana_khafif;

  const sifatAtauIllat: SifatAtauIllatLabel[] = [];
  if (/شاذ|syaz|syudzudz/.test(combinedAll)) sifatAtauIllat.push('Syaz');
  if (/منكر|munkar/.test(combinedAll)) sifatAtauIllat.push('Munkar');
  if (hasMatruk) sifatAtauIllat.push('Matruk');
  if (/معلل|معلول|عله|mu'allal|illat/.test(combinedAll)) sifatAtauIllat.push("Mu'allal");

  // Dynamic Mudraj Detection (Bahagian 4.3: syarah/penjelasan bercampur ke dalam matan!)
  const mudrajDetected =
    /مدرج|mudraj|sisipan penjelasan|kata perawi dalam matan|قال الزهري في المتن|قال أبو هريرة من قوله/.test(
      combinedAll
    ) ||
    Boolean(
      input.syarahText &&
        /sisipan|tercampur dalam matan|idraj|إدراج|مدرج/i.test(input.syarahText)
    );
  if (mudrajDetected) sifatAtauIllat.push('Mudraj');
  if (/مقلوب|maqlub|terbalik/.test(combinedAll)) sifatAtauIllat.push('Maqlub');
  if (/مضطرب|mudhtarib/.test(combinedAll)) sifatAtauIllat.push('Mudhtarib');
  if (/مسلسل|musalsal/.test(combinedAll)) sifatAtauIllat.push('Musalsal');

  const tiada_syudzudz = !sifatAtauIllat.includes('Syaz');
  const tiada_illat =
    !sifatAtauIllat.includes("Mu'allal") &&
    !sifatAtauIllat.includes('Munkar') &&
    !sifatAtauIllat.includes('Mudhtarib');

  // 4. Corroboration (Mutaba'at & Syawahid) + Bilangan Jalur & Sandaran
  const mutabaatCount = Math.max(0, input.mutabaatCount ?? 0);
  const syawahidCount = Math.max(0, input.syawahidCount ?? 0);
  const totalJalur = Math.max(1, (input.narrationCount ?? 1) + mutabaatCount + syawahidCount);

  const bilanganJalur: BilanganJalurLabel =
    totalJalur >= 10 || /متواتر|mutawatir/.test(combinedAll) ? 'Mutawatir' : 'Ahad';
  const cabangAhad: CabangAhadLabel =
    bilanganJalur === 'Mutawatir'
      ? null
      : totalJalur >= 3 || /مشهور|masyhur/.test(combinedAll)
      ? 'Masyhur'
      : totalJalur === 2 || /عزيز|aziz/.test(combinedAll)
      ? 'Aziz'
      : 'Gharib';

  const sandaran: SandaranLabel = /قدسي|قال الله تعالى|فيما يرويه عن ربه|qudsi/i.test(combinedAll)
    ? 'Qudsi'
    : /مقطوع|maqtu|kata tabi'in|perkataan tabi'in/i.test(combinedAll)
    ? "Maqtu'"
    : /موقوف|mauquf|kata sahabat|perkataan sahabat/i.test(combinedAll)
    ? 'Mauquf'
    : "Marfu'";

  // 5. Terapkan Rumus Keputusan Hadis (Bahagian 2.3)
  let hukumUtama: HukumUtamaLabel;
  let kategoriPenerimaan: KategoriPenerimaanLabel;
  let upgradedByCorroboration = false;
  let sebabHukumRingkas = '';

  const hasCorroboration = mutabaatCount + syawahidCount > 0 || (input.narrationCount ?? 1) >= 2;

  if (hasKadzdzab) {
    hukumUtama = "Maudu'";
    kategoriPenerimaan = "Mardu'";
    sebabHukumRingkas =
      'Dihukum Maudu’ (Mardu’) kerana wujud perawi pendusta (kadzdzab/wadda’) atau bukti kepalsuan matan.';
  } else if (
    sanad_bersambung &&
    semua_perawi_adil &&
    semua_perawi_dhabit_tamm &&
    tiada_syudzudz &&
    tiada_illat
  ) {
    hukumUtama = 'Sahih li-Dhatihi';
    kategoriPenerimaan = 'Maqbul';
    sebabHukumRingkas = `Memenuhi kelima-lima syarat kesahihan: sanad bersambung (${ketersambunganSanad}), semua perawi adil dan dabit sempurna, serta bebas daripada syudzudz dan ‘illah.`;
  } else if (
    sanad_bersambung &&
    semua_perawi_adil &&
    dhabit_sederhana_khafif &&
    tiada_syudzudz &&
    tiada_illat
  ) {
    if (mutabaatCount + syawahidCount > 0) {
      hukumUtama = 'Sahih li-Ghairihi';
      kategoriPenerimaan = 'Maqbul';
      upgradedByCorroboration = true;
      sebabHukumRingkas = `Asalnya Hasan li-Dhatihi (dabit sederhana/khafif), lalu meningkat tarafnya menjadi Sahih li-Ghairihi (Maqbul) dengan sokongan ${mutabaatCount} mutaba’ah dan ${syawahidCount} syahid.`;
    } else {
      hukumUtama = 'Hasan li-Dhatihi';
      kategoriPenerimaan = 'Maqbul';
      sebabHukumRingkas =
        'Sanad bersambung, semua perawi adil dengan tahap hafalan sederhana (khafif al-dabt), serta tiada syudzudz dan tiada ‘illah.';
    }
  } else if (
    !sanad_bersambung &&
    ['Mursal', "Munqati'", "Mu'dal", "Mu'allaq", 'Mudallas'].includes(ketersambunganSanad)
  ) {
    if (hasCorroboration && semua_perawi_adil && !hasMatruk && tiada_syudzudz && tiada_illat && mutabaatCount + syawahidCount > 0) {
      hukumUtama = 'Hasan li-Ghairihi';
      kategoriPenerimaan = 'Maqbul';
      upgradedByCorroboration = true;
      sebabHukumRingkas = `Terdapat keterputusan ringan (${ketersambunganSanad}) yang asalnya Daif, namun dikuatkan oleh ${mutabaatCount} mutaba’ah & ${syawahidCount} syahid sehingga terangkat menjadi Hasan li-Ghairihi (Maqbul).`;
    } else {
      hukumUtama = 'Daif';
      kategoriPenerimaan = "Mardu'";
      sebabHukumRingkas = `Sanad tidak bersambung (jenis terputus: ${ketersambunganSanad}) tanpa jalur penguat (mutaba’at/syawahid) yang mencukupi untuk mengangkat tarafnya.`;
    }
  } else if (hasDaifDabt && semua_perawi_adil && !hasMatruk && mutabaatCount + syawahidCount > 0) {
    hukumUtama = 'Hasan li-Ghairihi';
    kategoriPenerimaan = 'Maqbul';
    upgradedByCorroboration = true;
    sebabHukumRingkas = `Kelemahan ringan pada hafalan perawi terangkat menjadi Hasan li-Ghairihi (Maqbul) melalui ${mutabaatCount} mutaba’ah dan ${syawahidCount} syahid.`;
  } else {
    hukumUtama = hasMatruk || !tiada_syudzudz || !tiada_illat ? "Mardu'" : 'Daif';
    kategoriPenerimaan = "Mardu'";
    sebabHukumRingkas = `Ditolak (Mardu’ / ${hukumUtama}) kerana tidak memenuhi syarat penerimaan hadis (${
      sifatAtauIllat.length > 0 ? `kecacatan dikesan: ${sifatAtauIllat.join(', ')}` : 'kelemahan pada sanad atau keadilan/hafalan perawi'
    }).`;
  }

  // 6. Syarah & Cross-Module Sync Audit (Bahagian 4.3)
  const bidangDisegerakkan: string[] = [
    'Fiqah & Mazhab',
    'Tauhid & Mantiq',
    'Al-Quran & Asbab Al-Nuzul',
    'Kitab Jawi / Pondok & Fatwa Malaysia',
  ];
  const syarahSync: SyarahSyncAudit = {
    selariDenganHukum: kategoriPenerimaan === 'Maqbul' || !mudrajDetected,
    mudrajDetected,
    bidangDisegerakkan,
    ringkasanPenyelarasan: normalizeMalaysianMalay(
      kategoriPenerimaan === 'Maqbul'
        ? `Status ${hukumUtama} (${kategoriPenerimaan} · ${sandaran}) sah dijadikan hujah dalam penyelarasan Fiqah Mazhab, Tauhid, tafsir Al-Quran/Asbab Al-Nuzul, Kitab Jawi pondok, dan Fatwa Malaysia.${
            mudrajDetected ? ' Peringatan: Dikesan unsur Mudraj — asingkan kata perawi/syarah daripada sabda asal Nabi ﷺ.' : ''
          }`
        : `Status ${hukumUtama} (${kategoriPenerimaan}) tidak boleh dijadikan dalil hukum baharu dalam Fiqah Mazhab, Tauhid atau Fatwa Malaysia; hanya direkodkan bagi tujuan kajian Mustalah dan semakan jalur penguat.`
    ),
  };

  // 7. 5 Kitab Mustalah al-Hadith sebagai Rujukan Alternatif (Bahagian 5)
  const kitabMustalahAlternatif: MustalahAlternativeBookRef[] = [
    {
      bookId: 'marifah-ulum-al-hadith-al-hakim',
      judulRingkas: "Ma'rifah 'Ulum al-Hadith (Al-Hakim)",
      edisi: 'Dar Ibn Hazm / Al-Salum (2003) · Shamela #13179',
      kaitanHukum: `Semak kaedah 52 Nau’ Al-Hakim bagi ${ketersambunganSanad} & ${sandaran}.`,
    },
    {
      bookId: 'muqaddimah-ibn-al-salah',
      judulRingkas: 'Muqaddimah Ibn al-Salah',
      edisi: "Tahqiq Bint al-Shati' (Dar al-Ma‘arif) · Shamela #29878",
      kaitanHukum: `Rujuk 5 syarat kesahihan & takrif muktamad ${hukumUtama}.`,
    },
    {
      bookId: 'nukhbah-al-fikar-ibn-hajar',
      judulRingkas: 'Nukhbah al-Fikar & Nuzhah al-Nazar',
      edisi: 'Ibn Hajar al-‘Asqalani · Shamela #5940 / #37456',
      kaitanHukum: `Semak tasyjir klasifikasi ${bilanganJalur}${cabangAhad ? ` (${cabangAhad})` : ''} & ${kategoriPenerimaan}.`,
    },
    {
      bookId: 'tadrib-al-rawi-al-suyuti',
      judulRingkas: 'Tadrib al-Rawi (Al-Suyuti)',
      edisi: 'Dar al-Minhaj / ‘Awwamah · Shamela #9329',
      kaitanHukum: `Perbandingan manhaj liqa’ Al-Bukhari vs mu’asarah Muslim & syarat tadlis.`,
    },
    {
      bookId: 'al-baith-al-hathith-ahmad-syakir',
      judulRingkas: "Al-Ba'ith al-Hathith (Ahmad Syakir + Al-Albani)",
      edisi: 'Syarah Ahmad Syakir & Nota Al-Albani · Shamela #150481',
      kaitanHukum: `Verifikasi tahqiq muta’akhkhirin bagi ${hukumUtama} dan takhrij penguat.`,
    },
  ];

  const classificationObj: HadithDimensionClassification = {
    hukumUtama,
    kategoriPenerimaan,
    bilanganJalur,
    cabangAhad,
    sandaran,
    ketersambunganSanad,
    sifatAtauIllat,
  };

  const sirahCross = buildSirahTabaqatCrossRefs(orderedMuridToGuru, classificationObj);

  const result: HadithSanadEvaluationResult = {
    manhaj,
    bahasaSemakanSanad,
    resolvedNarrators: orderedMuridToGuru,
    deduplicatedKunyahCount,
    disambiguatedCount,
    partialRecordCount,
    needsReviewCount,
    pairs,
    sanad_bersambung,
    semua_perawi_adil,
    semua_perawi_dhabit_tamm,
    dhabit_sederhana_khafif,
    tiada_syudzudz,
    tiada_illat,
    classification: classificationObj,
    upgradedByCorroboration,
    sebabHukumRingkas: normalizeMalaysianMalay(sebabHukumRingkas),
    syarahSync,
    kitabMustalahAlternatif,
    separatedNarrativeClauses,
    kilahumaSplitCount,
    kunaSyncedCount,
    sirahTabaqatRefs: sirahCross.refs,
    sirahMethodNote: sirahCross.methodNote,
  };
  if (sanadEvaluationCache.size > 1500) {
    sanadEvaluationCache.clear();
  }
  sanadEvaluationCache.set(cacheKey, result);
  return result;
}

/**
 * Convenience wrapper for any Hadith record from Kitab 18 Imam
 */
export function evaluateKitabHadithRecord(
  hadith: Hadith,
  manhaj: SanadManhaj = 'LIQA_WAJIB',
  overrides?: Partial<HadithEngineInput>
): HadithSanadEvaluationResult {
  return evaluateHadithSanadEngine({
    id: hadith.id,
    sanadArab: overrides?.sanadArab ?? hadith.sanadArab,
    sanadMelayu: overrides?.sanadMelayu ?? hadith.sanadTerjemahan,
    sanadChain: overrides?.sanadChain ?? hadith.sanadChain,
    matanArab: overrides?.matanArab ?? hadith.matanArab,
    matanMelayu: overrides?.matanMelayu ?? hadith.terjemahan,
    syarahText: overrides?.syarahText ?? hadith.faedah,
    statusHint: overrides?.statusHint ?? hadith.status,
    narrationCount: overrides?.narrationCount ?? hadith.narrationCount ?? 2,
    mutabaatCount: overrides?.mutabaatCount ?? 0,
    syawahidCount: overrides?.syawahidCount ?? 0,
    manhaj,
    adaQarinahSima: overrides?.adaQarinahSima ?? true,
  });
}
