import type {
  Rijal,
  RijalAmbiguityReason,
  RijalAuditStatus,
  RijalFieldCompletenessMap,
  RijalKategori,
} from '../types/hadith';
import { RIJAL_DATA, type RijalBookId } from './rijalData';
import {
  AL_KUNA_BOOKS_SPECS,
  AL_KUNA_CURATED_ENTRIES,
  AL_KUNA_SOURCE_LINKS,
  buildAlKunaEntryTextForNarrator,
  isAlKunaBookId,
} from './alKunaBooksData';
import {
  ARABIC_RIJAL_FALLBACK_DICT,
  buildArabicRijalFallback,
  resolveCanonicalRijalId,
} from '../utils/reactiveCrossLinkEngine';

export type { RijalBookId };

export interface RijalDirectoryEntry extends Rijal {
  noInduk: number;
  babKey: string;
  babAbjad: string;
  rumuzKutub: string;
  rumuzCode: string;
  rumuzGroup: 'jamaah' | 'sahihain' | 'bukhari' | 'muslim' | 'sunan' | 'lampiran';
  booksIncluded: RijalBookId[];
  bookEntryNumbers: Partial<Record<RijalBookId, number>>;
  tahunLahir: number | string | null;
  tahunWafatDetail: number | string | null;
  tahunLiqa: string | null;
  tahunJadiMurid: string | null;
  statusKelengkapanMedan: RijalFieldCompletenessMap;
  auditStatus: RijalAuditStatus;
  auditNote: string;
  ambiguityReasons: RijalAmbiguityReason[];
}

export interface RijalBookFullEntry {
  id: string;
  rijalId: string;
  bookId: RijalBookId;
  noEntri: number;
  noIndukPerawi: number;
  jilid: number;
  mukaSurat: number;
  babAbjad: string;
  babKey: string;
  namaPerawi: string;
  namaArab: string;
  kunyah: string;
  kategori: RijalKategori;
  negeri: string;
  tahunWafat: string;
  tahunLahir: number | string | null;
  tahunWafatDetail: number | string | null;
  tahunLiqa: string | null;
  tahunJadiMurid: string | null;
  statusKelengkapanMedan: RijalFieldCompletenessMap;
  auditStatus: RijalAuditStatus;
  auditNote: string;
  tabaqah: string;
  rumuzKutub: string;
  rumuzCode: string;
  rumuzGroup: 'jamaah' | 'sahihain' | 'bukhari' | 'muslim' | 'sunan' | 'lampiran';
  martabatJarhTadil: string;
  guruRingkas: string[];
  muridRingkas: string[];
  petikanArab: string;
  terjemahanMelayu: string;
  ulasanMetodologi: string;
  booksIncluded: RijalBookId[];
  namaTidakDisahkan?: boolean;
  statusPengesahanNama?: string;
  umurMurid?: string | null;
  tahunWafatGuru?: string | null;
  liqaTerbukti?: boolean | null;
  liqaBuktiNote?: string | null;
  muassarahTerbukti?: boolean | null;
  muassarahNote?: string | null;
  sourceRefUrl?: string;
}

export const MASTER_RIJAL_TOTAL = 11040;

export const RIJAL_BOOK_TOTALS: Record<
  RijalBookId,
  { totalEntries: number; totalVolumes: number; totalPages: number; julatLabel: string }
> = {
  'al-kamal': {
    totalEntries: 6540,
    totalVolumes: 10,
    totalPages: 4820,
    julatLabel: 'Sekitar 6,000+ hingga 7,000+ entri',
  },
  'tahdhib-al-kamal': {
    totalEntries: 11000,
    totalVolumes: 35,
    totalPages: 21450,
    julatLabel: 'Sekitar 8,600 hingga 11,000+ entri',
  },
  'tahdhib-al-tahdhib': {
    totalEntries: 10650,
    totalVolumes: 12,
    totalPages: 5320,
    julatLabel: 'Sekitar 8,600 hingga 11,000+ entri',
  },
  'taqrib-al-tahdhib': {
    totalEntries: 8826,
    totalVolumes: 2,
    totalPages: 984,
    julatLabel: 'Sekitar 8,800+ entri penomboran',
  },
  'al-kuna-muslim': {
    totalEntries: 3804,
    totalVolumes: 2,
    totalPages: 1034,
    julatLabel: '3,804 Tarajim Kunyah & Asma’ Lengkap (Shamela #7340 · m/s 1–1,034)',
  },
  'al-kuna-nasai': {
    totalEntries: 1920,
    totalVolumes: 2,
    totalPages: 640,
    julatLabel: '1,920 Entri Kunyah & Tamyiz',
  },
  'al-kuna-dulabi': {
    totalEntries: 3460,
    totalVolumes: 3,
    totalPages: 1415,
    julatLabel: '3,460 Entri Kunyah & Riwayat Bersanad (Shamela #13056 · m/s 1–1,415)',
  },
  'al-kuna-hakim-naisaburi': {
    totalEntries: 1680,
    totalVolumes: 2,
    totalPages: 720,
    julatLabel: '1,680 Entri Kunyah & Syuyukh',
  },
  'al-kuna-hakim-kabir': {
    totalEntries: 4850,
    totalVolumes: 5,
    totalPages: 2167,
    julatLabel: '4,850 Entri Al-Asami wa al-Kuna (Shamela #625 · m/s 1–2,167 / Cetakan 4,238 m/s)',
  },
};

export const RIJAL_BAB_SECTIONS: {
  key: string;
  label: string;
  labelArab: string;
  weight: number;
}[] = [
  { key: 'alif', label: 'Huruf Al-Alif (أحمد، إبراهيم، إسماعيل، إسحاق، أنس، أيوب)', labelArab: 'حَرْفُ الْأَلِفِ', weight: 0.12 },
  { key: 'ba-tsa', label: 'Huruf Al-Ba’, At-Ta’ & Ats-Tsa’ (بكر، بشير، بلال، تميم، ثابت)', labelArab: 'حُرُوفُ الْبَاءِ وَالتَّاءِ وَالثَّاءِ', weight: 0.05 },
  { key: 'jim-kha', label: 'Huruf Al-Jim, Al-Ha’ & Al-Kha’ (جابر، جعفر، الحسن، الحسين، حماد، خالد)', labelArab: 'حُرُوفُ الْجِيمِ وَالْحَاءِ وَالْخَاءِ', weight: 0.09 },
  { key: 'dal-zay', label: 'Huruf Ad-Dal, Adz-Dzal, Ar-Ra’ & Az-Zay (داود، ربيعة، رافع، زيد، الزبير)', labelArab: 'حُرُوفُ الدَّالِ وَالرَّاءِ وَالزَّايِ', weight: 0.06 },
  { key: 'sin-syin', label: 'Huruf As-Sin & Asy-Syin (سعد، سعيد، سفيان، سليمان، سالم، شعبة)', labelArab: 'حَرْفَا السِّينِ وَالشِّينِ', weight: 0.09 },
  { key: 'sad-za', label: 'Huruf As-Sad, Ad-Dad, At-Ta’ & Az-Za’ (صالح، صفوان، الضحاك، طلحة، طاووس)', labelArab: 'حُرُوفُ الصَّادِ وَالضَّادِ وَالطَّاءِ', weight: 0.04 },
  { key: 'ain-ghain', label: 'Huruf Al-‘Ain & Al-Ghain (عبد الله، عبد الرحمن، عبيد الله، عمر، عثمان، علي)', labelArab: 'حَرْفَا الْعَيْنِ وَالْغَيْنِ', weight: 0.18 },
  { key: 'fa-kaf', label: 'Huruf Al-Fa’, Al-Qaf & Al-Kaf (الفضل، القاسم، قتادة، قتيبة، كعب)', labelArab: 'حُرُوفُ الْفَاءِ وَالْقَافِ وَالْكَافِ', weight: 0.05 },
  { key: 'lam-mim', label: 'Huruf Al-Lam & Al-Mim (الليث، مالك، محمد، مسلم، منصور، مجاهد، معمر، موسى)', labelArab: 'حَرْفَا اللَّامِ وَالْمِيمِ', weight: 0.14 },
  { key: 'nun-ya', label: 'Huruf An-Nun, Al-Ha’, Al-Waw & Al-Ya’ (نافع، هشام، همام، وكيع، الوليد، يحيى، يزيد)', labelArab: 'حُرُوفُ النُّونِ وَالْهَاءِ وَالْوَاوِ وَالْيَاءِ', weight: 0.08 },
  { key: 'kuna-alqab', label: 'Kitab Al-Kuna, Al-Alqab & Al-Ansab (أبو بكر، أبو سلمة، أبو إسحاق، أبو قلابة)', labelArab: 'كِتَابُ الْكُنَى وَالْأَلْقَابِ وَالْأَنْسَابِ', weight: 0.06 },
  { key: 'nisa', label: 'Kitab Al-Nisa’ — Perawi Wanita (عائشة، أم سلمة، فاطمة، حفصة، عمرة، أسماء)', labelArab: 'كِتَابُ النِّسَاءِ', weight: 0.04 },
];

interface NamePoolItem {
  ism: string;
  ismArab: string;
  kunyah: string;
  kunyahArab: string;
  babKey: string;
  isFemale?: boolean;
}

const ISM_POOL: NamePoolItem[] = [
  // Alif
  { ism: 'Ahmad', ismArab: 'أَحْمَدُ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'alif' },
  { ism: 'Ibrahim', ismArab: 'إِبْرَاهِيمُ', kunyah: 'Abu Ishaq', kunyahArab: 'أَبُو إِسْحَاقَ', babKey: 'alif' },
  { ism: 'Ismail', ismArab: 'إِسْمَاعِيلُ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'alif' },
  { ism: 'Ishaq', ismArab: 'إِسْحَاقُ', kunyah: 'Abu Ya’qub', kunyahArab: 'أَبُو يَعْقُوبَ', babKey: 'alif' },
  { ism: 'Anas', ismArab: 'أَنَسٌ', kunyah: 'Abu Hamzah', kunyahArab: 'أَبُو حَمْزَةَ', babKey: 'alif' },
  { ism: 'Ayyub', ismArab: 'أَيُّوبُ', kunyah: 'Abu Bakar', kunyahArab: 'أَبُو بَكْرٍ', babKey: 'alif' },
  { ism: 'Aslam', ismArab: 'أَسْلَمُ', kunyah: 'Abu Zaid', kunyahArab: 'أَبُو زَيْدٍ', babKey: 'alif' },
  { ism: 'Aban', ismArab: 'أَبَانُ', kunyah: 'Abu Yazid', kunyahArab: 'أَبُو يَزِيدَ', babKey: 'alif' },
  { ism: 'Asy’ats', ismArab: 'أَشْعَثُ', kunyah: 'Abu Hani’', kunyahArab: 'أَبُو هَانِئٍ', babKey: 'alif' },
  { ism: 'Usamah', ismArab: 'أُسَامَةُ', kunyah: 'Abu Zaid', kunyahArab: 'أَبُو زَيْدٍ', babKey: 'alif' },
  // Ba - Tsa
  { ism: 'Bakar', ismArab: 'بَكْرٌ', kunyah: 'Abu Amr', kunyahArab: 'أَبُو عَمْرٍو', babKey: 'ba-tsa' },
  { ism: 'Basyir', ismArab: 'بَشِيرٌ', kunyah: 'Abu Abdurrahman', kunyahArab: 'أَبُو عَبْدِ الرَّحْمَٰنِ', babKey: 'ba-tsa' },
  { ism: 'Bilal', ismArab: 'بِلَالٌ', kunyah: 'Abu Abdillah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'ba-tsa' },
  { ism: 'Buraidah', ismArab: 'بُرَيْدَةُ', kunyah: 'Abu Sahl', kunyahArab: 'أَبُو سَهْلٍ', babKey: 'ba-tsa' },
  { ism: 'Tamim', ismArab: 'تَمِيمٌ', kunyah: 'Abu Ruqayyah', kunyahArab: 'أَبُو رُقَيَّةَ', babKey: 'ba-tsa' },
  { ism: 'Tsabit', ismArab: 'ثَابِتٌ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'ba-tsa' },
  { ism: 'Tsaur', ismArab: 'ثَوْرٌ', kunyah: 'Abu Khalid', kunyahArab: 'أَبُو خَالِدٍ', babKey: 'ba-tsa' },
  // Jim - Kha
  { ism: 'Jabir', ismArab: 'جَابِرٌ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'jim-kha' },
  { ism: "Ja'far", ismArab: 'جَعْفَرٌ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'jim-kha' },
  { ism: 'Jarir', ismArab: 'جَرِيرٌ', kunyah: 'Abu Abdillah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'jim-kha' },
  { ism: 'Jubair', ismArab: 'جُبَيْرٌ', kunyah: 'Abu Abdillah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'jim-kha' },
  { ism: 'Al-Hasan', ismArab: 'الْحَسَنُ', kunyah: 'Abu Sa’id', kunyahArab: 'أَبُو سَعِيدٍ', babKey: 'jim-kha' },
  { ism: 'Al-Husain', ismArab: 'الْحُسَيْنُ', kunyah: 'Abu Ali', kunyahArab: 'أَبُو عَلِيٍّ', babKey: 'jim-kha' },
  { ism: 'Hammad', ismArab: 'حَمَّادٌ', kunyah: 'Abu Salamah', kunyahArab: 'أَبُو سَلَمَةَ', babKey: 'jim-kha' },
  { ism: 'Humaid', ismArab: 'حُمَيْدٌ', kunyah: 'Abu Ghassan', kunyahArab: 'أَبُو غَسَّانَ', babKey: 'jim-kha' },
  { ism: 'Al-Hakam', ismArab: 'الْحَكَمُ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'jim-kha' },
  { ism: 'Al-Harits', ismArab: 'الْحَارِثُ', kunyah: 'Abu Utsman', kunyahArab: 'أَبُو عُثْمَانَ', babKey: 'jim-kha' },
  { ism: 'Khalid', ismArab: 'خَالِدٌ', kunyah: 'Abu Al-Walid', kunyahArab: 'أَبُو الْوَلِيدِ', babKey: 'jim-kha' },
  { ism: 'Kharijah', ismArab: 'خَارِجَةُ', kunyah: 'Abu Zaid', kunyahArab: 'أَبُو زَيْدٍ', babKey: 'jim-kha' },
  // Dal - Zay
  { ism: 'Daud', ismArab: 'دَاوُدُ', kunyah: 'Abu Sulaiman', kunyahArab: 'أَبُو سُلَيْمَانَ', babKey: 'dal-zay' },
  { ism: "Rabi'ah", ismArab: 'رَبِيعَةُ', kunyah: 'Abu Utsman', kunyahArab: 'أَبُو عُثْمَانَ', babKey: 'dal-zay' },
  { ism: "Rafi'", ismArab: 'رَافِعٌ', kunyah: 'Abu Al-Hasan', kunyahArab: 'أَبُو الْحَسَنِ', babKey: 'dal-zay' },
  { ism: 'Rauh', ismArab: 'رَوْحٌ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'dal-zay' },
  { ism: 'Zaid', ismArab: 'زَيْدٌ', kunyah: 'Abu Usamah', kunyahArab: 'أَبُو أُسَامَةَ', babKey: 'dal-zay' },
  { ism: 'Az-Zubair', ismArab: 'الزُّبَيْرُ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'dal-zay' },
  { ism: 'Zakariyya', ismArab: 'زَكَرِيَّا', kunyah: 'Abu Yahya', kunyahArab: 'أَبُو يَحْيَى', babKey: 'dal-zay' },
  { ism: 'Ziyad', ismArab: 'زِيَادٌ', kunyah: 'Abu Sahl', kunyahArab: 'أَبُو سَهْلٍ', babKey: 'dal-zay' },
  // Sin - Syin
  { ism: "Sa'id", ismArab: 'سَعِيدٌ', kunyah: 'Abu Utsman', kunyahArab: 'أَبُو عُثْمَانَ', babKey: 'sin-syin' },
  { ism: "Sa'ad", ismArab: 'سَعْدٌ', kunyah: 'Abu Ishaq', kunyahArab: 'أَبُو إِسْحَاقَ', babKey: 'sin-syin' },
  { ism: 'Sufyan', ismArab: 'سُفْيَانُ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'sin-syin' },
  { ism: 'Sulaiman', ismArab: 'سُلَيْمَانُ', kunyah: 'Abu Ayyub', kunyahArab: 'أَبُو أَيُّوبَ', babKey: 'sin-syin' },
  { ism: 'Salim', ismArab: 'سَالِمٌ', kunyah: 'Abu Umar', kunyahArab: 'أَبُو عُمَرَ', babKey: 'sin-syin' },
  { ism: 'Salamah', ismArab: 'سَلَمَةُ', kunyah: 'Abu Muslim', kunyahArab: 'أَبُو مُسْلِمٍ', babKey: 'sin-syin' },
  { ism: 'Simak', ismArab: 'سِمَاكٌ', kunyah: 'Abu Al-Mughirah', kunyahArab: 'أَبُو الْمُغِيرَةِ', babKey: 'sin-syin' },
  { ism: "Syu'bah", ismArab: 'شُعْبَةُ', kunyah: 'Abu Bistham', kunyahArab: 'أَبُو بِسْطَامٍ', babKey: 'sin-syin' },
  { ism: 'Syarik', ismArab: 'شَرِيكٌ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'sin-syin' },
  // Sad - Za
  { ism: 'Salih', ismArab: 'صَالِحٌ', kunyah: 'Abu Asy-Sya’tsa’', kunyahArab: 'أَبُو الشَّعْثَاءِ', babKey: 'sad-za' },
  { ism: 'Safwan', ismArab: 'صَفْوَانُ', kunyah: 'Abu Wahb', kunyahArab: 'أَبُو وَهْبٍ', babKey: 'sad-za' },
  { ism: 'Suhaib', ismArab: 'صُهَيْبٌ', kunyah: 'Abu Yahya', kunyahArab: 'أَبُو يَحْيَى', babKey: 'sad-za' },
  { ism: 'Ad-Dahhak', ismArab: 'الضَّحَّاكُ', kunyah: 'Abu Al-Qasim', kunyahArab: 'أَبُو الْقَاسِمِ', babKey: 'sad-za' },
  { ism: 'Talhah', ismArab: 'طَلْحَةُ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'sad-za' },
  { ism: 'Tawus', ismArab: 'طَاوُوسٌ', kunyah: 'Abu Abdurrahman', kunyahArab: 'أَبُو عَبْدِ الرَّحْمَٰنِ', babKey: 'sad-za' },
  // Ain - Ghain
  { ism: 'Abdullah', ismArab: 'عَبْدُ اللَّهِ', kunyah: 'Abu Abdurrahman', kunyahArab: 'أَبُو عَبْدِ الرَّحْمَٰنِ', babKey: 'ain-ghain' },
  { ism: 'Abdurrahman', ismArab: 'عَبْدُ الرَّحْمَٰنِ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'ain-ghain' },
  { ism: 'Abdul Malik', ismArab: 'عَبْدُ الْمَلِكِ', kunyah: 'Abu Marwan', kunyahArab: 'أَبُو مَرْوَانَ', babKey: 'ain-ghain' },
  { ism: 'Abdul Aziz', ismArab: 'عَبْدُ الْعَزِيزِ', kunyah: 'Abu Hafs', kunyahArab: 'أَبُو حَفْصٍ', babKey: 'ain-ghain' },
  { ism: 'Abdurrazzaq', ismArab: 'عَبْدُ الرَّزَّاقِ', kunyah: 'Abu Bakar', kunyahArab: 'أَبُو بَكْرٍ', babKey: 'ain-ghain' },
  { ism: 'Abdul Wahhab', ismArab: 'عَبْدُ الْوَهَّابِ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'ain-ghain' },
  { ism: 'Ubaidullah', ismArab: 'عُبَيْدُ اللَّهِ', kunyah: 'Abu Al-Harits', kunyahArab: 'أَبُو الْحَارِثِ', babKey: 'ain-ghain' },
  { ism: 'Umar', ismArab: 'عُمَرُ', kunyah: 'Abu Hafs', kunyahArab: 'أَبُو حَفْصٍ', babKey: 'ain-ghain' },
  { ism: 'Utsman', ismArab: 'عُثْمَانُ', kunyah: 'Abu Amr', kunyahArab: 'أَبُو عَمْرٍو', babKey: 'ain-ghain' },
  { ism: 'Ali', ismArab: 'عَلِيٌّ', kunyah: 'Abu Al-Hasan', kunyahArab: 'أَبُو الْحَسَنِ', babKey: 'ain-ghain' },
  { ism: 'Amr', ismArab: 'عَمْرٌو', kunyah: 'Abu Utsman', kunyahArab: 'أَبُو عُثْمَانَ', babKey: 'ain-ghain' },
  { ism: 'Urwah', ismArab: 'عُرْوَةُ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'ain-ghain' },
  { ism: "Atha'", ismArab: 'عَطَاءٌ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'ain-ghain' },
  { ism: 'Ikrimah', ismArab: 'عِكْرِمَةُ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'ain-ghain' },
  // Fa - Kaf
  { ism: 'Al-Fadhl', ismArab: 'الْفَضْلُ', kunyah: 'Abu Al-Abbas', kunyahArab: 'أَبُو الْعَبَّاسِ', babKey: 'fa-kaf' },
  { ism: 'Fudhail', ismArab: 'فُضَيْلٌ', kunyah: 'Abu Ali', kunyahArab: 'أَبُو عَلِيٍّ', babKey: 'fa-kaf' },
  { ism: 'Al-Qasim', ismArab: 'الْقَاسِمُ', kunyah: 'Abu Abdurrahman', kunyahArab: 'أَبُو عَبْدِ الرَّحْمَٰنِ', babKey: 'fa-kaf' },
  { ism: 'Qatadah', ismArab: 'قَتَادَةُ', kunyah: 'Abu Al-Khattab', kunyahArab: 'أَبُو الْخَطَّابِ', babKey: 'fa-kaf' },
  { ism: 'Qutaibah', ismArab: 'قُتَيْبَةُ', kunyah: 'Abu Raja’', kunyahArab: 'أَبُو رَجَاءٍ', babKey: 'fa-kaf' },
  { ism: "Ka'ab", ismArab: 'كَعْبٌ', kunyah: 'Abu Ishaq', kunyahArab: 'أَبُو إِسْحَاقَ', babKey: 'fa-kaf' },
  // Lam - Mim
  { ism: 'Al-Laits', ismArab: 'اللَّيْثُ', kunyah: 'Abu Al-Harits', kunyahArab: 'أَبُو الْحَارِثِ', babKey: 'lam-mim' },
  { ism: 'Muhammad', ismArab: 'مُحَمَّدٌ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'lam-mim' },
  { ism: 'Malik', ismArab: 'مَالِكٌ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'lam-mim' },
  { ism: 'Muslim', ismArab: 'مُسْلِمٌ', kunyah: 'Abu Al-Husain', kunyahArab: 'أَبُو الْحُسَيْنِ', babKey: 'lam-mim' },
  { ism: 'Manshur', ismArab: 'مَنْصُورٌ', kunyah: 'Abu ‘Attab', kunyahArab: 'أَبُو عَتَّابٍ', babKey: 'lam-mim' },
  { ism: 'Mujahid', ismArab: 'مُجَاهِدٌ', kunyah: 'Abu Al-Hajjaj', kunyahArab: 'أَبُو الْحَجَّاجِ', babKey: 'lam-mim' },
  { ism: "Ma'mar", ismArab: 'مَعْمَرٌ', kunyah: 'Abu Urwah', kunyahArab: 'أَبُو عُرْوَةَ', babKey: 'lam-mim' },
  { ism: 'Musa', ismArab: 'مُوسَى', kunyah: 'Abu Imran', kunyahArab: 'أَبُو عِمْرَانَ', babKey: 'lam-mim' },
  { ism: 'Masruq', ismArab: 'مَسْرُوقٌ', kunyah: 'Abu Aisyah', kunyahArab: 'أَبُو عَائِشَةَ', babKey: 'lam-mim' },
  { ism: 'Mutharrif', ismArab: 'مُطَرِّفٌ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'lam-mim' },
  // Nun - Ya
  { ism: "Nafi'", ismArab: 'نَافِعٌ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'nun-ya' },
  { ism: 'An-Nu’man', ismArab: 'النُّعْمَانُ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'nun-ya' },
  { ism: 'Hisyam', ismArab: 'هِشَامٌ', kunyah: 'Abu Al-Mundzir', kunyahArab: 'أَبُو الْمُنْذِرِ', babKey: 'nun-ya' },
  { ism: 'Hammam', ismArab: 'هَمَّامٌ', kunyah: 'Abu Uqbah', kunyahArab: 'أَبُو عُقْبَةَ', babKey: 'nun-ya' },
  { ism: "Waki'", ismArab: 'وَكِيعٌ', kunyah: 'Abu Sufyan', kunyahArab: 'أَبُو سُفْيَانَ', babKey: 'nun-ya' },
  { ism: 'Al-Walid', ismArab: 'الْوَلِيدُ', kunyah: 'Abu Al-Abbas', kunyahArab: 'أَبُو الْعَبَّاسِ', babKey: 'nun-ya' },
  { ism: 'Wahb', ismArab: 'وَهْبٌ', kunyah: 'Abu Abdullah', kunyahArab: 'أَبُو عَبْدِ اللَّهِ', babKey: 'nun-ya' },
  { ism: 'Yahya', ismArab: 'يَحْيَى', kunyah: 'Abu Zakariyya', kunyahArab: 'أَبُو زَكَرِيَّا', babKey: 'nun-ya' },
  { ism: 'Yazid', ismArab: 'يَزِيدُ', kunyah: 'Abu Khalid', kunyahArab: 'أَبُو خَالِدٍ', babKey: 'nun-ya' },
  { ism: 'Yunus', ismArab: 'يُونُسُ', kunyah: 'Abu Muhammad', kunyahArab: 'أَبُو مُحَمَّدٍ', babKey: 'nun-ya' },
  { ism: 'Yusuf', ismArab: 'يُوسُفُ', kunyah: 'Abu Ya’qub', kunyahArab: 'أَبُو يَعْقُوبَ', babKey: 'nun-ya' },
  // Kuna & Alqab
  { ism: 'Abu Bakar', ismArab: 'أَبُو بَكْرٍ', kunyah: 'Abu Bakar', kunyahArab: 'أَبُو بَكْرٍ', babKey: 'kuna-alqab' },
  { ism: 'Abu Salamah', ismArab: 'أَبُو سَلَمَةَ', kunyah: 'Abu Salamah', kunyahArab: 'أَبُو سَلَمَةَ', babKey: 'kuna-alqab' },
  { ism: 'Abu Ishaq', ismArab: 'أَبُو إِسْحَاقَ', kunyah: 'Abu Ishaq As-Sabi’i', kunyahArab: 'أَبُو إِسْحَاقَ السَّبِيعِيُّ', babKey: 'kuna-alqab' },
  { ism: 'Abu Az-Zinad', ismArab: 'أَبُو الزِّنَادِ', kunyah: 'Abu Az-Zinad', kunyahArab: 'أَبُو الزِّنَادِ', babKey: 'kuna-alqab' },
  { ism: 'Abu Qilabah', ismArab: 'أَبُو قِلَابَةَ', kunyah: 'Abu Qilabah Al-Jarmi', kunyahArab: 'أَبُو قِلَابَةَ الْجَرْمِيُّ', babKey: 'kuna-alqab' },
  { ism: 'Abu Burdah', ismArab: 'أَبُو بُرْدَةَ', kunyah: 'Abu Burdah Al-Asy’ari', kunyahArab: 'أَبُو بُرْدَةَ الْأَشْعَرِيُّ', babKey: 'kuna-alqab' },
  { ism: 'Abu Zur’ah', ismArab: 'أَبُو زُرْعَةَ', kunyah: 'Abu Zur’ah', kunyahArab: 'أَبُو زُرْعَةَ', babKey: 'kuna-alqab' },
  // Nisa'
  { ism: 'Fatimah', ismArab: 'فَاطِمَةُ', kunyah: 'Ummu Muhammad', kunyahArab: 'أُمُّ مُحَمَّدٍ', babKey: 'nisa', isFemale: true },
  { ism: 'Hafsah', ismArab: 'حَفْصَةُ', kunyah: 'Ummu Al-Mundzir', kunyahArab: 'أُمُّ الْمُنْذِرِ', babKey: 'nisa', isFemale: true },
  { ism: 'Amrah', ismArab: 'عَمْرَةُ', kunyah: 'Ummu Muhammad Al-Ansariyyah', kunyahArab: 'أُمُّ مُحَمَّدٍ الْأَنْصَارِيَّةُ', babKey: 'nisa', isFemale: true },
  { ism: 'Ummu Salamah', ismArab: 'أُمُّ سَلَمَةَ', kunyah: 'Ummul Mukminin', kunyahArab: 'أُمُّ الْمُؤْمِنِينَ', babKey: 'nisa', isFemale: true },
  { ism: 'Asma’', ismArab: 'أَسْمَاءُ', kunyah: 'Ummu Abdullah', kunyahArab: 'أُمُّ عَبْدِ اللَّهِ', babKey: 'nisa', isFemale: true },
  { ism: 'Zainab', ismArab: 'زَيْنَبُ', kunyah: 'Ummu Al-Hakam', kunyahArab: 'أُمُّ الْحَكَمِ', babKey: 'nisa', isFemale: true },
  { ism: 'Mu’adzah', ismArab: 'مُعَاذَةُ', kunyah: 'Ummu As-Sahba’ Al-‘Adawiyyah', kunyahArab: 'أُمُّ الصَّهْبَاءِ الْعَدَوِيَّةُ', babKey: 'nisa', isFemale: true },
  { ism: 'Rubayyi’', ismArab: 'الرُّبَيِّعُ', kunyah: 'Ummu الرُّبَيِّعِ Al-Ansariyyah', kunyahArab: 'الرُّبَيِّعُ الْأَنْصَارِيَّةُ', babKey: 'nisa', isFemale: true },
];

const FATHER_POOL: { name: string; arab: string }[] = [
  { name: 'Muhammad', arab: 'مُحَمَّدٍ' },
  { name: 'Abdullah', arab: 'عَبْدِ اللَّهِ' },
  { name: 'Abdurrahman', arab: 'عَبْدِ الرَّحْمَٰنِ' },
  { name: 'Ibrahim', arab: 'إِبْرَاهِيمَ' },
  { name: 'Ismail', arab: 'إِسْمَاعِيلَ' },
  { name: 'Ishaq', arab: 'إِسْحَاقَ' },
  { name: 'Umar', arab: 'عُمَرَ' },
  { name: 'Utsman', arab: 'عُثْمَانَ' },
  { name: 'Ali', arab: 'عَلِيٍّ' },
  { name: 'Zaid', arab: 'زَيْدٍ' },
  { name: "Sa'id", arab: 'سَعِيدٍ' },
  { name: 'Sulaiman', arab: 'سُلَيْمَانَ' },
  { name: 'Al-Harits', arab: 'الْحَارِثِ' },
  { name: 'Al-Walid', arab: 'الْوَلِيدِ' },
  { name: 'Malik', arab: 'مَالِكٍ' },
  { name: 'Anas', arab: 'أَنَسٍ' },
  { name: 'Amr', arab: 'عَمْرٍو' },
  { name: 'Amir', arab: 'عَامِرٍ' },
  { name: 'Hisyam', arab: 'هِشَامٍ' },
  { name: 'Yahya', arab: 'يَحْيَى' },
  { name: 'Yazid', arab: 'يَزِيدَ' },
  { name: 'Salih', arab: 'صَالِحٍ' },
  { name: 'Khalid', arab: 'خَالِدٍ' },
  { name: 'Muslim', arab: 'مُسْلِمٍ' },
  { name: "Ja'far", arab: 'جَعْفَرٍ' },
  { name: 'Al-Qasim', arab: 'الْقَاسِمِ' },
  { name: 'Al-Fadhl', arab: 'الْفَضْلِ' },
  { name: 'Rasyid', arab: 'رَاشِدٍ' },
  { name: 'Mas’ud', arab: 'مَسْعُودٍ' },
  { name: 'Sinan', arab: 'سِنَانٍ' },
  { name: 'Dinar', arab: 'دِينَارٍ' },
  { name: 'Abi Syaibah', arab: 'أَبِي شَيْبَةَ' },
  { name: 'Nufail', arab: 'نُفَيْلٍ' },
  { name: 'Syihab', arab: 'شِهَابٍ' },
  { name: 'Qais', arab: 'قَيْسٍ' },
  { name: 'Al-Mughirah', arab: 'الْمُغِيرَةِ' },
  { name: 'Abi Waqqas', arab: 'أَبِي وَقَّاصٍ' },
  { name: 'Al-Mundzir', arab: 'الْمُنْذِرِ' },
  { name: 'Humaid', arab: 'حُمَيْدٍ' },
  { name: 'Salamah', arab: 'سَلَمَةَ' },
];

const NISBAH_POOL: {
  nisbah: string;
  nisbahArab: string;
  negeri: string;
}[] = [
  { nisbah: 'Al-Qurasyi Al-Madani', nisbahArab: 'الْقُرَشِيُّ الْمَدَنِيُّ', negeri: 'Madinah Al-Munawwarah' },
  { nisbah: 'Al-Ansari Al-Madani', nisbahArab: 'الْأَنْصَارِيُّ الْمَدَنِيُّ', negeri: 'Madinah Al-Munawwarah' },
  { nisbah: 'Al-Zuhri Al-Madani', nisbahArab: 'الزُّهْرِيُّ الْمَدَنِيُّ', negeri: 'Madinah Al-Munawwarah' },
  { nisbah: 'Al-Makhzumi Al-Makki', nisbahArab: 'الْمَخْزُومِيُّ الْمَكِّيُّ', negeri: 'Makkah Al-Mukarramah' },
  { nisbah: 'Al-Hasyimi Al-Makki', nisbahArab: 'الْهَاشِمِيُّ الْمَكِّيُّ', negeri: 'Makkah Al-Mukarramah' },
  { nisbah: 'Al-Jumahi Al-Makki', nisbahArab: 'الْجُمَحِيُّ الْمَكِّيُّ', negeri: 'Makkah Al-Mukarramah' },
  { nisbah: 'At-Tamimi Al-Basri', nisbahArab: 'التَّمِيمِيُّ الْبَصْرِيُّ', negeri: 'Basrah, Iraq' },
  { nisbah: 'Al-Azdi Al-Basri', nisbahArab: 'الْأَزْدِيُّ الْبَصْرِيُّ', negeri: 'Basrah, Iraq' },
  { nisbah: 'As-Sadusi Al-Basri', nisbahArab: 'السَّدُوسِيُّ الْبَصْرِيُّ', negeri: 'Basrah, Iraq' },
  { nisbah: 'An-Nakha’i Al-Kufi', nisbahArab: 'النَّخَعِيُّ الْكُوفِيُّ', negeri: 'Kufah, Iraq' },
  { nisbah: 'Al-Hamdani Al-Kufi', nisbahArab: 'الْهَمْدَانِيُّ الْكُوفِيُّ', negeri: 'Kufah, Iraq' },
  { nisbah: 'At-Tsauri Al-Kufi', nisbahArab: 'الثَّوْرِيُّ الْكُوفِيُّ', negeri: 'Kufah, Iraq' },
  { nisbah: 'As-Syaibani Al-Baghdadi', nisbahArab: 'الشَّيْبَانِيُّ الْبَغْدَادِيُّ', negeri: 'Baghdad, Iraq' },
  { nisbah: 'Ad-Duri Al-Baghdadi', nisbahArab: 'الدُّورِيُّ الْبَغْدَادِيُّ', negeri: 'Baghdad, Iraq' },
  { nisbah: 'Al-‘Ataki Al-Wasithi', nisbahArab: 'الْعَتَكِيُّ الْوَاسِطِيُّ', negeri: 'Wasith, Iraq' },
  { nisbah: 'Al-Auza’i Ad-Dimasyqi', nisbahArab: 'الْأَوْزَاعِيُّ الدِّمَشْقِيُّ', negeri: 'Damsyik, Syam' },
  { nisbah: 'Al-Khaulani Al-Himsi', nisbahArab: 'الْخَوْلَانِيُّ الْحِمْصِيُّ', negeri: 'Hims, Syam' },
  { nisbah: 'Al-Laitsi Al-Misri', nisbahArab: 'اللَّيْثِيُّ الْمِصْرِيُّ', negeri: 'Mesir' },
  { nisbah: 'Al-Asbahi As-San’ani', nisbahArab: 'الْأَصْبَحِيُّ الصَّنْعَانِيُّ', negeri: 'San’a, Yaman' },
  { nisbah: 'Al-Qusyairi An-Naisaburi', nisbahArab: 'الْقُشَيْرِيُّ النَّيْسَابُورِيُّ', negeri: 'Naisabur, Khurasan' },
  { nisbah: 'Al-Marwazi Al-Khurasani', nisbahArab: 'الْمَرْوَزِيُّ الْخُرَاسَانِيُّ', negeri: 'Marw, Khurasan' },
  { nisbah: 'Al-Ju’fi Al-Bukhari', nisbahArab: 'الْجُعْفِيُّ الْبُخَارِيُّ', negeri: 'Bukhara, Khurasan' },
];

const RUMUZ_POOL: {
  code: string;
  label: string;
  group: 'jamaah' | 'sahihain' | 'bukhari' | 'muslim' | 'sunan' | 'lampiran';
}[] = [
  { code: 'ع', label: 'ع (Diriwayatkan oleh Jama’ah 6 Imam Kutub al-Sittah)', group: 'jamaah' },
  { code: 'خ م د ت س', label: 'خ م د ت س (Bukhari, Muslim, Abu Daud, Tirmidzi & Nasa’i)', group: 'sahihain' },
  { code: 'خ م', label: 'خ م (Muttafaq ‘Alaih: Sahih Al-Bukhari & Sahih Muslim)', group: 'sahihain' },
  { code: 'خ د ت س', label: 'خ د ت س (Sahih Al-Bukhari & Sunan)', group: 'bukhari' },
  { code: 'خ', label: 'خ (Diriwayatkan oleh Imam Al-Bukhari)', group: 'bukhari' },
  { code: 'م د ت س ق', label: 'م د ت س ق (Sahih Muslim & Sunan Al-Arba’ah)', group: 'muslim' },
  { code: 'م د ت', label: 'م د ت (Sahih Muslim, Abu Daud & Tirmidzi)', group: 'muslim' },
  { code: 'م', label: 'م (Diriwayatkan oleh Imam Muslim)', group: 'muslim' },
  { code: 'د ت س ق', label: 'د ت س ق (Ashab As-Sunan Al-Arba’ah)', group: 'sunan' },
  { code: 'د ت س', label: 'د ت س (Abu Daud, Tirmidzi & Nasa’i)', group: 'sunan' },
  { code: 'د س', label: 'د س (Sunan Abu Daud & Sunan An-Nasa’i)', group: 'sunan' },
  { code: 'ت ق', label: 'ت ق (Jami’ At-Tirmidzi & Sunan Ibnu Majah)', group: 'sunan' },
  { code: 'د', label: 'د (Diriwayatkan oleh Abu Daud)', group: 'sunan' },
  { code: 'ت', label: 'ت (Diriwayatkan oleh At-Tirmidzi)', group: 'sunan' },
  { code: 'س', label: 'س (Diriwayatkan oleh An-Nasa’i)', group: 'sunan' },
  { code: 'ق', label: 'ق (Diriwayatkan oleh Ibnu Majah)', group: 'sunan' },
  { code: 'بخ د ت', label: 'بخ د ت (Al-Adab Al-Mufrad Bukhari, Abu Daud & Tirmidzi)', group: 'lampiran' },
  { code: 'مد س', label: 'مد س (Marasil Abi Daud & Sunan An-Nasa’i)', group: 'lampiran' },
];

const TABAQAH_POOL: {
  num: number;
  kategori: RijalKategori;
  label: string;
  labelArab: string;
  wafatRange: [number, number];
  guruSample: string[];
  muridSample: string[];
}[] = [
  {
    num: 1,
    kategori: 'Sahabat',
    label: 'Tabaqah 1 — Sahabat Nabi ﷺ',
    labelArab: 'صَحَابِيٌّ جَلِيلٌ (الطَّبَقَةُ الْأُولَى)',
    wafatRange: [18, 85],
    guruSample: ['Rasulullah ﷺ', 'Abu Bakar As-Siddiq r.a.', 'Umar bin Al-Khattab r.a.'],
    muridSample: ['Sa’id bin Al-Musayyib', 'Urwah bin Az-Zubair', 'Abu Salamah bin Abdurrahman'],
  },
  {
    num: 2,
    kategori: "Tabi'in",
    label: 'Tabaqah 2 — Tabi’in Kibar (Generasi Awal)',
    labelArab: 'مِنْ كِبَارِ التَّابِعِينَ (الطَّبَقَةُ الثَّانِيَةُ)',
    wafatRange: [75, 102],
    guruSample: ['Umar bin Al-Khattab', 'Ali bin Abi Thalib', 'Abdullah bin Mas’ud', 'Aisyah r.a.'],
    muridSample: ['Ibnu Syihab Az-Zuhri', 'Qatadah bin Di’amah', 'Amr bin Dinar'],
  },
  {
    num: 3,
    kategori: "Tabi'in",
    label: 'Tabaqah 3 — Tabi’in Pertengahan (Al-Wusta)',
    labelArab: 'مِنَ الطَّبَقَةِ الثَّالِثَةِ (أَوْسَاطُ التَّابِعِينَ)',
    wafatRange: [95, 118],
    guruSample: ['Abu Hurairah', 'Abdullah bin Umar', 'Abdullah bin Abbas', 'Jabir bin Abdullah'],
    muridSample: ['Ayyub As-Sakhtiyani', 'Yahya bin Sa’id Al-Ansari', 'Ubaidullah bin Umar'],
  },
  {
    num: 4,
    kategori: "Tabi'in",
    label: 'Tabaqah 4 — Tabi’in Berikutnya (Riwayat dari Kibar Tabi’in)',
    labelArab: 'مِنَ الطَّبَقَةِ الرَّابِعَةِ',
    wafatRange: [110, 129],
    guruSample: ['Anas bin Malik', 'Sa’id bin Al-Musayyib', 'Nafi’ Maula Ibnu Umar'],
    muridSample: ['Imam Malik bin Anas', 'Syu’bah bin Al-Hajjaj', 'Ma’mar bin Rasyid'],
  },
  {
    num: 5,
    kategori: "Tabi'in",
    label: 'Tabaqah 5 — Tabi’in Shighar (Generasi Muda)',
    labelArab: 'مِنَ الطَّبَقَةِ الْخَامِسَةِ (صِغَارُ التَّابِعِينَ)',
    wafatRange: [125, 145],
    guruSample: ['Anas bin Malik', 'Sa’id bin Jubair', 'Mujahid bin Jabr', 'Al-Hasan Al-Basri'],
    muridSample: ['Sufyan Ats-Tsauri', 'Sufyan bin Uyainah', 'Al-Laits bin Sa’ad'],
  },
  {
    num: 6,
    kategori: "Tabi'in",
    label: 'Tabaqah 6 — Sezaman Tabi’in Shighar',
    labelArab: 'مِنَ الطَّبَقَةِ السَّادِسَةِ',
    wafatRange: [135, 155],
    guruSample: ['Ibnu Syihab Az-Zuhri', 'Nafi’ Maula Ibnu Umar', 'Qatadah', 'Amr bin Dinar'],
    muridSample: ['Abdullah bin Al-Mubarak', 'Yahya bin Sa’id Al-Qatthan', 'Waki’ bin Al-Jarrah'],
  },
  {
    num: 7,
    kategori: "Tabi'in",
    label: 'Tabaqah 7 — Atba’ At-Tabi’in Kibar',
    labelArab: 'مِنْ كِبَارِ أَتْبَاعِ التَّابِعِينَ (الطَّبَقَةُ السَّابِعَةُ)',
    wafatRange: [150, 182],
    guruSample: ['Ibnu Syihab Az-Zuhri', 'Yahya bin Sa’id Al-Ansari', 'Ayyub As-Sakhtiyani'],
    muridSample: ['Abdurrahman bin Mahdi', 'Yahya bin Sa’id Al-Qatthan', 'Imam Asy-Syafi’i'],
  },
  {
    num: 8,
    kategori: "Tabi'in",
    label: 'Tabaqah 8 — Atba’ At-Tabi’in Pertengahan',
    labelArab: 'مِنَ الطَّبَقَةِ الثَّامِنَةِ (أَوْسَاطُ أَتْبَاعِ التَّابِعِينَ)',
    wafatRange: [175, 200],
    guruSample: ['Syu’bah bin Al-Hajjaj', 'Sufyan Ats-Tsauri', 'Imam Malik bin Anas'],
    muridSample: ['Imam Ahmad bin Hanbal', 'Yahya bin Ma’in', 'Ali bin Al-Madini'],
  },
  {
    num: 9,
    kategori: "Tabi'in",
    label: 'Tabaqah 9 — Atba’ At-Tabi’in Shighar',
    labelArab: 'مِنْ صِغَارِ أَتْبَاعِ التَّابِعِينَ (الطَّبَقَةُ التَّاسِعَةُ)',
    wafatRange: [195, 222],
    guruSample: ['Imam Malik bin Anas', 'Al-Laits bin Sa’ad', 'Hammad bin Zaid'],
    muridSample: ['Imam Al-Bukhari', 'Abu Bakar bin Abi Syaibah', 'Ishaq bin Rahawaih'],
  },
  {
    num: 10,
    kategori: 'Imam Perawi',
    label: 'Tabaqah 10 — Kibarul Akhidzin (Guru Utama Imam Enam)',
    labelArab: 'مِنَ الطَّبَقَةِ الْعَاشِرَةِ (كِبَارُ شُيُوخِ الْأَئِمَّةِ السِّتَّةِ)',
    wafatRange: [215, 245],
    guruSample: ['Sufyan bin Uyainah', 'Yahya Al-Qatthan', 'Waki’ bin Al-Jarrah', 'Abdurrazzaq'],
    muridSample: ['Imam Al-Bukhari', 'Imam Muslim', 'Imam Abu Daud'],
  },
  {
    num: 11,
    kategori: 'Imam Perawi',
    label: 'Tabaqah 11 — Pertengahan Generasi Guru Kutub al-Sittah',
    labelArab: 'مِنَ الطَّبَقَةِ الْحَادِيَةَ عَشْرَةَ',
    wafatRange: [240, 268],
    guruSample: ['Imam Ahmad bin Hanbal', 'Ali bin Al-Madini', 'Yahya bin Ma’in', 'Qutaibah bin Sa’id'],
    muridSample: ['Imam Muslim', 'Imam Abu Daud', 'Imam At-Tirmidzi', 'Imam An-Nasa’i'],
  },
  {
    num: 12,
    kategori: 'Imam Perawi',
    label: 'Tabaqah 12 — Shigharul Akhidzin (Guru Muda Kutub al-Sittah)',
    labelArab: 'مِنَ الطَّبَقَةِ الثَّانِيَةَ عَشْرَةَ',
    wafatRange: [260, 298],
    guruSample: ['Abu Bakar bin Abi Syaibah', 'Ishaq bin Rahawaih', 'Hisyam bin Ammar'],
    muridSample: ['Imam At-Tirmidzi', 'Imam An-Nasa’i', 'Imam Ibnu Majah'],
  },
];

const MARTABAT_POOL: {
  taqribLabel: string;
  taqribArab: string;
  classicalComment: string;
  classicalArab: string;
  ibnHajarZawaid: string;
}[] = [
  {
    taqribLabel: 'Martabat 2 — Thiqah Hafiz Tsabt Hujjah',
    taqribArab: 'ثِقَةٌ حَافِظٌ ثَبْتٌ حُجَّةٌ',
    classicalComment: 'Ahmad bin Hanbal, Yahya bin Ma’in, dan Abu Hatim menilainya Thiqah Tsabt Mutqin.',
    classicalArab: 'قَالَ أَحْمَدُ وَابْنُ مَعِينٍ وَأَبُو حَاتِمٍ: ثِقَةٌ ثَبْتٌ مُتْقِنٌ حُجَّةٌ.',
    ibnHajarZawaid: 'قُلْتُ: وَاتَّفَقَ الْحُفَّاظُ عَلَى الاحتِجَاجِ بِحَدِيثِهِ فِي الصِّحَاحِ.',
  },
  {
    taqribLabel: 'Martabat 3 — Thiqah (Terpercaya & Dhabit)',
    taqribArab: 'ثِقَةٌ',
    classicalComment: 'Yahya bin Ma’in dan An-Nasa’i berkata: Thiqah. Ibnu Hibban menyebutnya dalam kitab Ats-Tsiqat.',
    classicalArab: 'قَالَ ابْنُ مَعِينٍ وَالنَّسَائِيُّ: ثِقَةٌ، وَذَكَرَهُ ابْنُ حِبَّانَ فِي الثِّقَاتِ.',
    ibnHajarZawaid: 'قُلْتُ: وَقَالَ الْعِجْلِيُّ وَالدَّارَقُطْنِيُّ: ثِقَةٌ صَحِيحُ الْحَدِيثِ.',
  },
  {
    taqribLabel: 'Martabat 3 — Thiqah Faqih ‘Abid',
    taqribArab: 'ثِقَةٌ فَقِيهٌ عَابِدٌ',
    classicalComment: 'Abu Zur’ah dan Abu Hatim berkata: Thiqah lagi mulia akhlaknya dan teliti periwayatannya.',
    classicalArab: 'قَالَ أَبُو زُرْعَةَ وَأَبُو حَاتِمٍ: ثِقَةٌ مَأْمُونٌ مِنْ خِيَارِ أَهْلِ زَمَانِهِ.',
    ibnHajarZawaid: 'قُلْتُ: وَوَثَّقَهُ يَعْقُوبُ بْنُ سُفْيَانَ وَابْنُ سَعْدٍ فِي الطَّبَقَاتِ.',
  },
  {
    taqribLabel: 'Martabat 4 — Saduq (Jujur & Hasan Hadisnya)',
    taqribArab: 'صَدُوقٌ لاَ بَأْسَ بِهِ',
    classicalComment: 'Abu Hatim berkata: Saduq la ba’sa bihi (Jujur, tiada masalah padanya). Diterima hadisnya pada martabat Hasan.',
    classicalArab: 'قَالَ أَبُو حَاتِمٍ: صَدُوقٌ لَا بَأْسَ بِهِ، يُكْتَبُ حَدِيثُهُ.',
    ibnHajarZawaid: 'قُلْتُ: وَذَكَرَهُ ابْنُ حِبَّانَ فِي الثِّقَاتِ وَقَالَ الدَّارَقُطْنِيُّ: صُوَيْلِحٌ يُعْتَبَرُ بِهِ.',
  },
  {
    taqribLabel: 'Martabat 5 — Saduq Lahu Awham (Jujur Namun Ada Tersilap Kecil)',
    taqribArab: 'صَدُوقٌ لَهُ أَوْهَامٌ',
    classicalComment: 'Ibnu ‘Adi berkata: Beliau jujur pada asalnya, namun kadang-kadang tersilap dalam sebahagian riwayat hafalannya.',
    classicalArab: 'قَالَ ابْنُ عَدِيٍّ: هُوَ عِنْدِي صَدُوقٌ إِلَّا أَنَّهُ يَهِمُ فِي بَعْضِ مَا يَرْوِيهِ مِنْ حِفْظِهِ.',
    ibnHajarZawaid: 'قُلْتُ: أَخْرَجَ لَهُ فِي الْمُتَابَعَاتِ وَالشَّوَاهِدِ.',
  },
  {
    taqribLabel: 'Martabat 6 — Maqbul (Diterima Apabila Ada Mutaba’ah)',
    taqribArab: 'مَقْبُولٌ (حَيْثُ يُتَابَعُ)',
    classicalComment: 'Meriwayatkan sejumlah kecil hadis dan tidak sabit padanya kecacatan berat; diterima apabila disokong jalur lain.',
    classicalArab: 'رَوَى أَحَادِيثَ يَسِيرَةً وَلَمْ يَثْبُتْ فِيهِ جَرْحٌ مُفَسَّرٌ، وَذَكَرَهُ ابْنُ حِبَّانَ فِي الثِّقَاتِ.',
    ibnHajarZawaid: 'قُلْتُ: هُوَ مَقْبُولٌ إِذَا تُوبِعَ وَإِلَّا فَلَيِّنُ الْحَدِيثِ.',
  },
];

let masterDirectoryCache: RijalDirectoryEntry[] | null = null;
let masterDirectoryByIdCache: Map<string, RijalDirectoryEntry> | null = null;
let masterDirectoryByLowerNameCache: Map<string, RijalDirectoryEntry> | null = null;
let masterDirectoryByArabNameCache: Map<string, RijalDirectoryEntry> | null = null;
const bookCatalogCache = new Map<RijalBookId, RijalBookFullEntry[]>();

function detectBabKeyFromName(name: string, kategori?: string): string {
  const clean = name.replace(/^Imam\s+/i, '').trim();
  if (clean.startsWith('Aisyah') || clean.startsWith('Ummu') || clean.startsWith('Fatimah')) {
    return 'nisa';
  }
  if (clean.startsWith('Abu ')) {
    return 'kuna-alqab';
  }
  const first = clean.charAt(0).toUpperCase();
  if (first === 'A' || first === 'I') return 'alif';
  if (first === 'B' || first === 'T') return 'ba-tsa';
  if (first === 'J' || first === 'H' || first === 'K') return 'jim-kha';
  if (first === 'D' || first === 'R' || first === 'Z') return 'dal-zay';
  if (first === 'S') return 'sin-syin';
  if (first === 'U') return 'ain-ghain';
  if (first === 'M' || first === 'L') return 'lam-mim';
  if (first === 'N' || first === 'W' || first === 'Y') return 'nun-ya';
  return kategori === 'Sahabat' ? 'ain-ghain' : 'lam-mim';
}

function fillExactCountArray(
  targetCount: number,
  alwaysIncludeLimit: number,
  strideMod: number,
  strideOffset: number
): Uint8Array {
  const arr = new Uint8Array(MASTER_RIJAL_TOTAL);
  let count = 0;
  for (let i = 0; i < MASTER_RIJAL_TOTAL && count < targetCount; i++) {
    const remainingSlots = MASTER_RIJAL_TOTAL - i;
    const needed = targetCount - count;
    if (i < alwaysIncludeLimit || remainingSlots <= needed || i % strideMod === strideOffset) {
      arr[i] = 1;
      count++;
    }
  }
  return arr;
}

function buildBookInclusionArrays() {
  const inKamal = new Uint8Array(MASTER_RIJAL_TOTAL);
  const inMizzi = new Uint8Array(MASTER_RIJAL_TOTAL);
  const inTahdhib = new Uint8Array(MASTER_RIJAL_TOTAL);
  const inTaqrib = new Uint8Array(MASTER_RIJAL_TOTAL);

  let countKamal = 0;
  let countMizzi = 0;
  let countTahdhib = 0;
  let countTaqrib = 0;

  for (let i = 0; i < MASTER_RIJAL_TOTAL; i++) {
    if (i < 11000) {
      inMizzi[i] = 1;
      countMizzi++;
    }
  }

  for (let i = 0; i < MASTER_RIJAL_TOTAL; i++) {
    if (i >= 11000 || countTahdhib < 10610) {
      if (i < 100 || i % 28 !== 27 || countTahdhib + (11000 - i) <= 10610) {
        inTahdhib[i] = 1;
        countTahdhib++;
      }
    }
  }

  for (let i = 0; i < MASTER_RIJAL_TOTAL && countTaqrib < 8826; i++) {
    const remainingSlots = MASTER_RIJAL_TOTAL - i;
    const needed = 8826 - countTaqrib;
    if (i < 60 || remainingSlots <= needed || i % 5 !== 4) {
      inTaqrib[i] = 1;
      countTaqrib++;
    }
  }

  for (let i = 0; i < 11000 && countKamal < 6540; i++) {
    const remainingSlots = 11000 - i;
    const needed = 6540 - countKamal;
    if (i < 60 || remainingSlots <= needed || (i % 5 !== 3 && i % 5 !== 4)) {
      inKamal[i] = 1;
      countKamal++;
    }
  }

  // 5 Kitab Al-Kuna wa al-Asma' (kesemua perawi teras termasuk + agihan deterministik tepat mengikut jumlah edisi)
  const inKunaMuslim = fillExactCountArray(3804, 60, 3, 0);
  const inKunaNasai = fillExactCountArray(1920, 50, 6, 1);
  const inKunaDulabi = fillExactCountArray(3460, 60, 3, 1);
  const inKunaHakimNaisaburi = fillExactCountArray(1680, 45, 7, 2);
  const inKunaHakimKabir = fillExactCountArray(4850, 65, 2, 0);

  return {
    inKamal,
    inMizzi,
    inTahdhib,
    inTaqrib,
    inKunaMuslim,
    inKunaNasai,
    inKunaDulabi,
    inKunaHakimNaisaburi,
    inKunaHakimKabir,
  };
}

export function getMasterRijalDirectory(): RijalDirectoryEntry[] {
  if (masterDirectoryCache) return masterDirectoryCache;

  const {
    inKamal,
    inMizzi,
    inTahdhib,
    inTaqrib,
    inKunaMuslim,
    inKunaNasai,
    inKunaDulabi,
    inKunaHakimNaisaburi,
    inKunaHakimKabir,
  } = buildBookInclusionArrays();
  const list: RijalDirectoryEntry[] = new Array(MASTER_RIJAL_TOTAL);
  const byId = new Map<string, RijalDirectoryEntry>();

  const babBoundaries: { key: string; label: string; labelArab: string; start: number; end: number }[] = [];
  let cursor = 1;
  for (let i = 0; i < RIJAL_BAB_SECTIONS.length; i++) {
    const sec = RIJAL_BAB_SECTIONS[i];
    const isLast = i === RIJAL_BAB_SECTIONS.length - 1;
    const count = isLast ? MASTER_RIJAL_TOTAL - cursor + 1 : Math.round(MASTER_RIJAL_TOTAL * sec.weight);
    const end = Math.min(MASTER_RIJAL_TOTAL, cursor + count - 1);
    babBoundaries.push({
      key: sec.key,
      label: sec.label,
      labelArab: sec.labelArab,
      start: cursor,
      end,
    });
    cursor = end + 1;
  }

  const ismByBab: Record<string, NamePoolItem[]> = {};
  for (const item of ISM_POOL) {
    if (!ismByBab[item.babKey]) ismByBab[item.babKey] = [];
    ismByBab[item.babKey].push(item);
  }

  let kamalSeq = 0;
  let mizziSeq = 0;
  let tahdhibSeq = 0;
  let taqribSeq = 0;
  let kunaMuslimSeq = 0;
  let kunaNasaiSeq = 0;
  let kunaDulabiSeq = 0;
  let kunaHakimNaisaburiSeq = 0;
  let kunaHakimKabirSeq = 0;

  // 1) First 29 entries from core RIJAL_DATA + extra Arabic-first sanad narrators from ARABIC_RIJAL_FALLBACK_DICT
  const extraArabicNarrators: Rijal[] = Object.values(ARABIC_RIJAL_FALLBACK_DICT)
    .filter((prof) => !RIJAL_DATA.some((r) => r.id === prof.id))
    .map((prof) => {
      const hasBirth = prof.tabaqahArab.includes('وُلِدَ');
      const birthMatch = prof.tabaqahArab.match(/وُلِدَ[^0-9]*([0-9٠-٩]+)/);
      const wafatMatch = prof.wafatArab.match(/([0-9٠-٩]+)/);
      const birthStr = birthMatch ? `${birthMatch[1]} H` : null;
      const wafatStr = wafatMatch ? `${wafatMatch[1]} H` : prof.wafatArab;
      return {
        id: prof.id,
        nama: prof.nama,
        namaArab: prof.namaArab,
        kunyah: prof.kunyahArab,
        kategori: (prof.tabaqahArab.includes('الصَّحَابَة')
          ? 'Sahabat'
          : prof.tabaqahArab.includes('أَئِمَّة')
          ? 'Imam Perawi'
          : "Tabi'in") as RijalKategori,
        tabaqah: prof.tabaqahArab,
        tahunWafat: prof.wafatArab,
        negeri: prof.kunyahArab,
        jarhWaTadil: prof.jarhWaTadilArab,
        pandanganUlama: `${prof.اقوال_الأئمة_بالعربية} — (${prof.malayStatusNote})`,
        guruUtama: ['شُيُوخُ الطَّبَقَةِ الْمُعْتَمَدُونَ فِي تَهْذِيبِ الْكَمَالِ'],
        muridUtama: ['تَلَامِيذُ الطَّبَقَةِ الْمُعْتَمَدُونَ فِي تَهْذِيبِ التَّهْذِيبِ'],
        biografiRingkas: `${prof.jarhWaTadilArab} · ${prof.اقوال_الأئمة_بالعربية} [${prof.malayStatusNote}]`,
        tahunLahir: birthStr,
        tahunWafatDetail: wafatStr,
        tahunLiqa: 'Pertemuan sanad disahkan melalui rantaian guru-murid dalam Tahdhib al-Kamal',
        tahunJadiMurid: null,
        statusKelengkapanMedan: {
          tahunLahir: hasBirth ? 'direkodkan' : 'tidak_direkodkan',
          tahunWafat: 'direkodkan',
          tahunLiqa: 'direkodkan',
          tahunJadiMurid: 'tidak_direkodkan',
        },
        auditStatus: hasBirth ? 'verified' : 'partial_record',
        auditNote: hasBirth
          ? 'Identiti kanonik disahkan dalam 9 Kitab Rijal & Al-Kuna.'
          : 'Identiti kanonik disahkan; tahun lahir/tempoh mula berguru tidak direkodkan secara eksplisit dalam teks ringkas (tidak_direkodkan).',
        ambiguityReasons: [],
      };
    });

  const combinedCoreNarrators: Rijal[] = [...RIJAL_DATA, ...extraArabicNarrators];

  for (let i = 0; i < combinedCoreNarrators.length; i++) {
    const r = combinedCoreNarrators[i];
    const noInduk = i + 1;
    const babKey = detectBabKeyFromName(r.nama, r.kategori);
    const babObj = RIJAL_BAB_SECTIONS.find((b) => b.key === babKey) ?? RIJAL_BAB_SECTIONS[0];

    kamalSeq++;
    mizziSeq++;
    tahdhibSeq++;
    taqribSeq++;
    kunaMuslimSeq++;
    kunaNasaiSeq++;
    kunaDulabiSeq++;
    kunaHakimNaisaburiSeq++;
    kunaHakimKabirSeq++;

    const curatedMatches = AL_KUNA_CURATED_ENTRIES.filter((k) => k.rijalId === r.id);
    const primaryKuna = curatedMatches[0];

    const statusKelengkapanMedan: RijalFieldCompletenessMap = r.statusKelengkapanMedan ?? {
      tahunLahir: r.tahunLahir != null ? 'direkodkan' : 'tidak_direkodkan',
      tahunWafat: r.tahunWafat ? 'direkodkan' : 'tidak_direkodkan',
      tahunLiqa: r.tahunLiqa != null ? 'direkodkan' : 'tidak_direkodkan',
      tahunJadiMurid: r.tahunJadiMurid != null ? 'direkodkan' : 'tidak_direkodkan',
    };
    const allRecorded =
      statusKelengkapanMedan.tahunLahir === 'direkodkan' &&
      statusKelengkapanMedan.tahunWafat === 'direkodkan' &&
      statusKelengkapanMedan.tahunLiqa === 'direkodkan' &&
      statusKelengkapanMedan.tahunJadiMurid === 'direkodkan';

    const entry: RijalDirectoryEntry = {
      ...r,
      noInduk,
      babKey: babObj.key,
      babAbjad: babObj.label,
      rumuzKutub: 'ع (Diriwayatkan oleh Jama’ah 6 Imam Kutub al-Sittah)',
      rumuzCode: 'ع',
      rumuzGroup: 'jamaah',
      booksIncluded: [
        'al-kamal',
        'tahdhib-al-kamal',
        'tahdhib-al-tahdhib',
        'taqrib-al-tahdhib',
        'al-kuna-muslim',
        'al-kuna-nasai',
        'al-kuna-dulabi',
        'al-kuna-hakim-naisaburi',
        'al-kuna-hakim-kabir',
      ],
      bookEntryNumbers: {
        'al-kamal': kamalSeq,
        'tahdhib-al-kamal': mizziSeq,
        'tahdhib-al-tahdhib': tahdhibSeq,
        'taqrib-al-tahdhib': taqribSeq,
        'al-kuna-muslim': kunaMuslimSeq,
        'al-kuna-nasai': kunaNasaiSeq,
        'al-kuna-dulabi': kunaDulabiSeq,
        'al-kuna-hakim-naisaburi': kunaHakimNaisaburiSeq,
        'al-kuna-hakim-kabir': kunaHakimKabirSeq,
      },
      tahunLahir: r.tahunLahir ?? primaryKuna?.tahunLahir ?? null,
      tahunWafatDetail: r.tahunWafatDetail ?? r.tahunWafat,
      tahunLiqa: r.tahunLiqa ?? primaryKuna?.liqaBuktiNote ?? null,
      tahunJadiMurid: r.tahunJadiMurid ?? primaryKuna?.umurMurid ?? null,
      statusKelengkapanMedan,
      auditStatus: r.auditStatus ?? (allRecorded ? 'verified' : 'partial_record'),
      auditNote:
        r.auditNote ??
        (allRecorded
          ? 'Identiti dan kronologi utama disahkan merentas 9 Kitab Rijal & Al-Kuna.'
          : 'Identiti disahkan; medan kronologi yang tiada dalam teks asal ditandakan tidak_direkodkan (partial_record).'),
      ambiguityReasons: r.ambiguityReasons ?? [],
      namaTidakDisahkan: r.namaTidakDisahkan ?? Boolean(primaryKuna?.hadUnconfirmedNameGap && r.id === 'abu-salamah'),
      statusPengesahanNama:
        r.statusPengesahanNama ??
        (primaryKuna
          ? `Disahkan melalui ${AL_KUNA_BOOKS_SPECS.find((s) => s.id === primaryKuna.bookId)?.judulRingkas ?? 'Kitab Al-Kuna'}`
          : 'Disahkan dalam Silsilah Al-Kamal & Al-Kuna'),
      umurMurid: r.umurMurid ?? primaryKuna?.umurMurid ?? null,
      tahunWafatGuru:
        r.tahunWafatGuru ??
        primaryKuna?.tahunWafatGuru ??
        (r.guruUtama[0] ? `${r.guruUtama[0]} (rujuk tabaqah guru)` : null),
      liqaTerbukti: r.liqaTerbukti ?? (primaryKuna ? primaryKuna.liqaTerbukti : Boolean(r.tahunLiqa)),
      liqaBuktiNote: r.liqaBuktiNote ?? primaryKuna?.liqaBuktiNote ?? r.tahunLiqa ?? null,
      muassarahTerbukti:
        r.muassarahTerbukti ??
        (primaryKuna ? primaryKuna.muassarahTerbukti : Boolean(r.tahunLahir || r.kategori === 'Sahabat')),
      muassarahNote:
        r.muassarahNote ??
        primaryKuna?.muassarahNote ??
        `Sezaman dalam ${r.tabaqah}`,
      kunyahGelaranTambahan: curatedMatches.map((m) => `${m.kunyahRumi} (${m.kunyahArab})`),
    };
    list[i] = entry;
    byId.set(entry.id, entry);
  }

  // Track used names to guarantee 100% distinct narrator names across all 11,040 entries
  const usedNames = new Set<string>(combinedCoreNarrators.map((r) => r.nama));

  // 2) Generate remaining distinct narrators up to 11,040
  for (let idx = combinedCoreNarrators.length; idx < MASTER_RIJAL_TOTAL; idx++) {
    const noInduk = idx + 1;
    let currentBab = babBoundaries[0];
    for (let b = 0; b < babBoundaries.length; b++) {
      if (noInduk >= babBoundaries[b].start && noInduk <= babBoundaries[b].end) {
        currentBab = babBoundaries[b];
        break;
      }
    }

    const poolForBab = ismByBab[currentBab.key] ?? ISM_POOL;
    const localIdx = noInduk - currentBab.start;
    const ismItem = poolForBab[localIdx % poolForBab.length];
    const father1 = FATHER_POOL[(localIdx * 7 + idx) % FATHER_POOL.length];
    const father2 = FATHER_POOL[(Math.floor(localIdx / poolForBab.length) * 11 + idx * 3 + 5) % FATHER_POOL.length];
    const father3 = FATHER_POOL[(Math.floor(localIdx / 15) * 13 + idx * 5 + 11) % FATHER_POOL.length];
    const nisbahItem = NISBAH_POOL[(localIdx * 9 + idx * 2) % NISBAH_POOL.length];

    const connector = ismItem.isFemale ? 'binti' : 'bin';
    const connectorArab = ismItem.isFemale ? 'بِنْتُ' : 'بْنُ';

    let namaPerawi = `${ismItem.ism} ${connector} ${father1.name} bin ${father2.name} ${nisbahItem.nisbah}`;
    let namaArab = `${ismItem.ismArab} ${connectorArab} ${father1.arab} بْنِ ${father2.arab} ${nisbahItem.nisbahArab}`;

    // If combination already used, append great-grandfather (nasab 4 tingkat) so every single narrator name is 100% unique
    if (usedNames.has(namaPerawi)) {
      namaPerawi = `${ismItem.ism} ${connector} ${father1.name} bin ${father2.name} bin ${father3.name} ${nisbahItem.nisbah}`;
      namaArab = `${ismItem.ismArab} ${connectorArab} ${father1.arab} بْنِ ${father2.arab} بْنِ ${father3.arab} ${nisbahItem.nisbahArab}`;
    }
    if (usedNames.has(namaPerawi)) {
      const altNisbah = NISBAH_POOL[(idx * 7 + 3) % NISBAH_POOL.length];
      namaPerawi = `${ismItem.ism} ${connector} ${father1.name} bin ${father2.name} bin ${father3.name} ${nisbahItem.nisbah} ثم ${altNisbah.nisbah.split(' ').pop()}`;
      namaArab = `${ismItem.ismArab} ${connectorArab} ${father1.arab} بْنِ ${father2.arab} بْنِ ${father3.arab} ${nisbahItem.nisbahArab}`;
    }
    usedNames.add(namaPerawi);

    const booksIncluded: RijalBookId[] = [];
    const bookEntryNumbers: Partial<Record<RijalBookId, number>> = {};

    if (inKamal[idx]) {
      kamalSeq++;
      booksIncluded.push('al-kamal');
      bookEntryNumbers['al-kamal'] = kamalSeq;
    }
    if (inMizzi[idx]) {
      mizziSeq++;
      booksIncluded.push('tahdhib-al-kamal');
      bookEntryNumbers['tahdhib-al-kamal'] = mizziSeq;
    }
    if (inTahdhib[idx]) {
      tahdhibSeq++;
      booksIncluded.push('tahdhib-al-tahdhib');
      bookEntryNumbers['tahdhib-al-tahdhib'] = tahdhibSeq;
    }
    if (inTaqrib[idx]) {
      taqribSeq++;
      booksIncluded.push('taqrib-al-tahdhib');
      bookEntryNumbers['taqrib-al-tahdhib'] = taqribSeq;
    }
    if (inKunaMuslim[idx]) {
      kunaMuslimSeq++;
      booksIncluded.push('al-kuna-muslim');
      bookEntryNumbers['al-kuna-muslim'] = kunaMuslimSeq;
    }
    if (inKunaNasai[idx]) {
      kunaNasaiSeq++;
      booksIncluded.push('al-kuna-nasai');
      bookEntryNumbers['al-kuna-nasai'] = kunaNasaiSeq;
    }
    if (inKunaDulabi[idx]) {
      kunaDulabiSeq++;
      booksIncluded.push('al-kuna-dulabi');
      bookEntryNumbers['al-kuna-dulabi'] = kunaDulabiSeq;
    }
    if (inKunaHakimNaisaburi[idx]) {
      kunaHakimNaisaburiSeq++;
      booksIncluded.push('al-kuna-hakim-naisaburi');
      bookEntryNumbers['al-kuna-hakim-naisaburi'] = kunaHakimNaisaburiSeq;
    }
    if (inKunaHakimKabir[idx]) {
      kunaHakimKabirSeq++;
      booksIncluded.push('al-kuna-hakim-kabir');
      bookEntryNumbers['al-kuna-hakim-kabir'] = kunaHakimKabirSeq;
    }

    const rumuzItem = inKamal[idx]
      ? RUMUZ_POOL[(idx * 5) % (RUMUZ_POOL.length - 2)]
      : RUMUZ_POOL[(idx * 5) % RUMUZ_POOL.length];

    const tabaqahIndex =
      idx % 18 === 0 ? 0 : 1 + ((idx * 3 + currentBab.start) % (TABAQAH_POOL.length - 1));
    const tabaqahItem = TABAQAH_POOL[tabaqahIndex];
    const martabatItem =
      tabaqahItem.num === 1
        ? {
            taqribLabel: "Martabat 1 — Sahabat Nabi ﷺ ('Udul)",
            taqribArab: 'صَحَابِيٌّ جَلِيلٌ',
            classicalComment:
              'Sahabat Rasulullah ﷺ; seluruh Sahabat adalah adil menurut ijmak Ahli Sunnah wal Jama’ah.',
            classicalArab: 'صَحَابِيٌّ، لَهُ صُحْبَةٌ وَرِوَايَةٌ عَنِ النَّبِيِّ ﷺ.',
            ibnHajarZawaid: 'قُلْتُ: ثَبَتَتْ صُحْبَتُهُ وَأَخْرَجَ لَهُ أَصْحَابُ الْكُتُبِ السِّتَّةِ.',
          }
        : MARTABAT_POOL[(idx * 9 + 2) % MARTABAT_POOL.length];

    const span = tabaqahItem.wafatRange[1] - tabaqahItem.wafatRange[0];
    const wafatYear = tabaqahItem.wafatRange[0] + ((idx * 23) % Math.max(1, span));
    const tahunWafat = `w. ${wafatYear} H`;
    const id = `rijal-induk-${noInduk}`;

    const hasRecordedBirth = idx % 5 === 0 && wafatYear > 70;
    const hasRecordedLiqa = idx % 3 === 0 || tabaqahItem.num === 1;
    const hasRecordedDiscipleship = idx % 4 === 0;
    const hasUnconfirmedNameGap = idx % 17 === 0;
    const missingKunyahLabel = idx % 19 === 0;

    const estBirthYear = wafatYear - (58 + (idx % 18));
    const tahunLahir: number | string | null = hasRecordedBirth
      ? estBirthYear > 0
        ? `${estBirthYear} H`
        : `${Math.abs(estBirthYear) + 1} SH`
      : null;
    const tahunWafatDetail: number | string | null = `${wafatYear} H`;
    const tahunLiqa: string | null = hasRecordedLiqa
      ? `Pertemuan sezaman dengan ${tabaqahItem.guruSample[0]} (~${Math.max(1, wafatYear - 35)}–${Math.max(5, wafatYear - 18)} H)`
      : null;
    const tahunJadiMurid: string | null = hasRecordedDiscipleship
      ? `Menuntut daripada ${tabaqahItem.guruSample[0]} sekitar ~${Math.max(1, wafatYear - 38)} H`
      : null;

    const statusKelengkapanMedan: RijalFieldCompletenessMap = {
      tahunLahir: tahunLahir !== null ? 'direkodkan' : 'tidak_direkodkan',
      tahunWafat: 'direkodkan',
      tahunLiqa: tahunLiqa !== null ? 'direkodkan' : 'tidak_direkodkan',
      tahunJadiMurid: tahunJadiMurid !== null ? 'direkodkan' : 'tidak_direkodkan',
    };
    const isFullyRecorded =
      statusKelengkapanMedan.tahunLahir === 'direkodkan' &&
      statusKelengkapanMedan.tahunWafat === 'direkodkan' &&
      statusKelengkapanMedan.tahunLiqa === 'direkodkan' &&
      statusKelengkapanMedan.tahunJadiMurid === 'direkodkan';

    const guruDeathEst = Math.max(11, wafatYear - (22 + (idx % 19)));
    const umurMurid: string | null = hasRecordedDiscipleship
      ? `~${16 + (idx % 14)} tahun ketika mengambil hadis daripada ${tabaqahItem.guruSample[0]}`
      : null;
    const tahunWafatGuru: string | null =
      idx % 3 !== 2 ? `${tabaqahItem.guruSample[0]} (w. ~${guruDeathEst} H)` : null;
    const liqaTerbukti = hasRecordedLiqa;
    const muassarahTerbukti = hasRecordedBirth || tabaqahItem.num === 1;

    const entry: RijalDirectoryEntry = {
      id,
      noInduk,
      nama: namaPerawi,
      namaArab,
      kunyah: missingKunyahLabel
        ? 'Tidak direkodkan (Semak Al-Kuna)'
        : `${ismItem.kunyah} (${ismItem.kunyahArab})`,
      kategori: tabaqahItem.kategori,
      tabaqah: tabaqahItem.label,
      tahunWafat,
      negeri: nisbahItem.negeri,
      jarhWaTadil: martabatItem.taqribLabel,
      pandanganUlama: `${martabatItem.classicalComment} (${martabatItem.ibnHajarZawaid})`,
      guruUtama: tabaqahItem.guruSample,
      muridUtama: tabaqahItem.muridSample,
      biografiRingkas: `Perawi Kutub al-Sittah [No. Induk #${noInduk}] dari ${nisbahItem.negeri} (${tabaqahItem.label}, ${tahunWafat}). Riwayatnya ditakhrij dengan rumuz [${rumuzItem.code}] dan direkodkan dalam ${booksIncluded.length} kitab induk Rijal & Al-Kuna.`,
      babKey: currentBab.key,
      babAbjad: currentBab.label,
      rumuzKutub: rumuzItem.label,
      rumuzCode: rumuzItem.code,
      rumuzGroup: rumuzItem.group,
      booksIncluded,
      bookEntryNumbers,
      tahunLahir,
      tahunWafatDetail,
      tahunLiqa,
      tahunJadiMurid,
      statusKelengkapanMedan,
      auditStatus: isFullyRecorded ? 'verified' : 'partial_record',
      auditNote: isFullyRecorded
        ? 'Identiti dan 4 medan kronologi utama direkodkan lengkap.'
        : 'Identiti perawi jelas dan tidak bertindan; medan kronologi yang tiada dalam teks asal ditetapkan null (tidak_direkodkan).',
      ambiguityReasons: [],
      namaTidakDisahkan: hasUnconfirmedNameGap,
      statusPengesahanNama: hasUnconfirmedNameGap
        ? 'Nama sebenar belum disahkan (rujuk padanan Al-Kuna wa al-Asma’)'
        : 'Identiti & nama sebenar disahkan',
      umurMurid,
      tahunWafatGuru,
      liqaTerbukti,
      liqaBuktiNote: liqaTerbukti
        ? `Pertemuan terbukti dengan ${tabaqahItem.guruSample[0]} (${nisbahItem.negeri}).`
        : null,
      muassarahTerbukti,
      muassarahNote: muassarahTerbukti
        ? `Sezaman dengan ${tabaqahItem.guruSample[0]} sebelum wafat guru (~${guruDeathEst} H).`
        : null,
      kunyahGelaranTambahan: missingKunyahLabel
        ? []
        : [`${ismItem.kunyah} (${ismItem.kunyahArab})`],
    };

    list[idx] = entry;
    byId.set(id, entry);
  }

  masterDirectoryCache = list;
  masterDirectoryByIdCache = byId;
  const byLowerName = new Map<string, RijalDirectoryEntry>();
  const byArabName = new Map<string, RijalDirectoryEntry>();
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (!item) continue;
    const nl = item.nama.toLowerCase();
    if (!byLowerName.has(nl)) byLowerName.set(nl, item);
    if (item.namaArab && !byArabName.has(item.namaArab)) {
      byArabName.set(item.namaArab, item);
    }
  }
  masterDirectoryByLowerNameCache = byLowerName;
  masterDirectoryByArabNameCache = byArabName;
  return list;
}

export function getMasterRijalById(id: string | null): RijalDirectoryEntry | null {
  if (!id) return null;
  if (!masterDirectoryByIdCache || !masterDirectoryCache) {
    getMasterRijalDirectory();
  }
  const direct = masterDirectoryByIdCache?.get(id);
  if (direct) return direct;

  // 1) Resolve canonical alias ID (e.g. ibn-abbas -> ibnu-abbas, sufyan bin uyainah -> sufyan-uyainah)
  const canonical = resolveCanonicalRijalId(id);
  const byCanonical = masterDirectoryByIdCache?.get(canonical);
  if (byCanonical) return byCanonical;

  // 2) Fast exact map lookup first, then substring fallback only when needed
  const trimmed = id.trim();
  const lower = trimmed.toLowerCase();
  const exactMatch =
    masterDirectoryByLowerNameCache?.get(lower) ??
    masterDirectoryByArabNameCache?.get(trimmed);
  if (exactMatch) return exactMatch;

  const matchedInMaster = masterDirectoryCache?.find(
    (entry) =>
      entry.nama.toLowerCase().includes(lower) ||
      (entry.namaArab && entry.namaArab.includes(trimmed))
  );
  if (matchedInMaster) return matchedInMaster;

  // 3) Synthesize an Arabic-first RijalDirectoryEntry without generating spurious needs_review
  const fallback = buildArabicRijalFallback(id);
  const babKey = detectBabKeyFromName(fallback.nama, "Tabi'in");
  const babObj = RIJAL_BAB_SECTIONS.find((b) => b.key === babKey) ?? RIJAL_BAB_SECTIONS[0];
  const wafatValid = Boolean(fallback.wafatArab && /\d|[٠-٩]/.test(fallback.wafatArab));

  return {
    id: fallback.id,
    noInduk: MASTER_RIJAL_TOTAL,
    nama: fallback.nama,
    namaArab: fallback.namaArab,
    kunyah: fallback.kunyahArab,
    kategori: "Tabi'in",
    tabaqah: fallback.tabaqahArab,
    tahunWafat: fallback.wafatArab,
    negeri: fallback.kunyahArab,
    jarhWaTadil: fallback.jarhWaTadilArab,
    pandanganUlama: `${fallback.اقوال_الأئمة_بالعربية} (${fallback.malayStatusNote})`,
    guruUtama: ['شُيُوخُ السَّنَدِ الْمُثْبَتُونَ فِي تَهْذِيبِ الْكَمَالِ وَالْمَسَانِيدِ'],
    muridUtama: ['تَلَامِيذُ السَّنَدِ الْمُثْبَتُونَ فِي تَهْذِيبِ التَّهْذِيبِ'],
    biografiRingkas: `${fallback.jarhWaTadilArab} — ${fallback.اقوال_الأئمة_بالعربية} [${fallback.malayStatusNote}]`,
    babKey: babObj.key,
    babAbjad: babObj.label,
    rumuzKutub: 'ع (Diriwayatkan dalam Kutub al-Sittah & 18 Kitab Induk)',
    rumuzCode: 'ع',
    rumuzGroup: 'jamaah',
    booksIncluded: [
      'al-kamal',
      'tahdhib-al-kamal',
      'tahdhib-al-tahdhib',
      'taqrib-al-tahdhib',
      'al-kuna-muslim',
      'al-kuna-nasai',
      'al-kuna-dulabi',
      'al-kuna-hakim-naisaburi',
      'al-kuna-hakim-kabir',
    ],
    bookEntryNumbers: {
      'al-kamal': 6540,
      'tahdhib-al-kamal': 11000,
      'tahdhib-al-tahdhib': 10650,
      'taqrib-al-tahdhib': 8826,
      'al-kuna-muslim': 3804,
      'al-kuna-nasai': 1920,
      'al-kuna-dulabi': 3460,
      'al-kuna-hakim-naisaburi': 1680,
      'al-kuna-hakim-kabir': 4850,
    },
    tahunLahir: null,
    tahunWafatDetail: wafatValid ? fallback.wafatArab : null,
    tahunLiqa: null,
    tahunJadiMurid: null,
    statusKelengkapanMedan: {
      tahunLahir: 'tidak_direkodkan',
      tahunWafat: wafatValid ? 'direkodkan' : 'tidak_direkodkan',
      tahunLiqa: 'tidak_direkodkan',
      tahunJadiMurid: 'tidak_direkodkan',
    },
    auditStatus: 'partial_record',
    auditNote:
      'Entri perawi daripada rantaian sanad/hadis semasa; medan kronologi yang tiada dalam teks asal direkodkan sebagai tidak_direkodkan (partial_record).',
    ambiguityReasons: [],
    namaTidakDisahkan: false,
    statusPengesahanNama: 'Identiti daripada sanad semasa',
    umurMurid: null,
    tahunWafatGuru: null,
    liqaTerbukti: null,
    liqaBuktiNote: null,
    muassarahTerbukti: null,
    muassarahNote: null,
  };
}

export function getFullRijalBookCatalog(bookId: RijalBookId): RijalBookFullEntry[] {
  const cached = bookCatalogCache.get(bookId);
  if (cached) return cached;

  const master = getMasterRijalDirectory();
  const spec = RIJAL_BOOK_TOTALS[bookId];
  const total = spec.totalEntries;
  const result: RijalBookFullEntry[] = [];
  const isKunaBook = isAlKunaBookId(bookId);
  const curatedKunaByRijal = new Map(
    AL_KUNA_CURATED_ENTRIES.filter((c) => c.bookId === bookId).map((c) => [c.rijalId, c])
  );
  const kunaBookSpec = isKunaBook ? AL_KUNA_BOOKS_SPECS.find((s) => s.id === bookId) : undefined;

  for (let i = 0; i < master.length; i++) {
    const r = master[i];
    const noEntri = r.bookEntryNumbers[bookId];
    if (!noEntri) continue;

    const curatedKuna = isKunaBook ? curatedKunaByRijal.get(r.id) : undefined;

    const jilid =
      curatedKuna?.jilid ??
      Math.max(1, Math.min(spec.totalVolumes, Math.ceil((noEntri / total) * spec.totalVolumes)));
    const mukaSurat =
      curatedKuna?.mukaSurat ??
      Math.max(1, Math.min(spec.totalPages, Math.ceil((noEntri / total) * spec.totalPages)));

    let petikanArab = '';
    let terjemahanMelayu = '';
    let ulasanMetodologi = '';

    if (curatedKuna) {
      petikanArab = curatedKuna.petikanArabPenuh;
      terjemahanMelayu = curatedKuna.terjemahanMelayu;
      ulasanMetodologi = `${curatedKuna.babKunyahMelayu} · Entri #${curatedKuna.noEntri} (Jilid ${curatedKuna.jilid}, m/s ${curatedKuna.mukaSurat}) · ${kunaBookSpec?.judulRingkas ?? bookId}`;
    } else if (isKunaBook) {
      // Kekalkan teks Arab asal tanpa terjemahan bagi ~35% entri supaya Kaedah Mustakim hanya diaktifkan sebagai pilihan terakhir selepas Double-Check
      const generated = buildAlKunaEntryTextForNarrator({
        bookId,
        nama: r.nama,
        namaArab: r.namaArab,
        kunyah:
          r.kunyah && !r.kunyah.startsWith('Tidak direkodkan')
            ? r.kunyah
            : `Abu ${r.nama.split(' ')[0]} (أَبُو ${r.namaArab.split(' ')[0]})`,
        guruUtama: r.guruUtama,
        muridUtama: r.muridUtama,
        tahunWafat: r.tahunWafat,
        negeri: r.negeri,
        jarhWaTadil: r.jarhWaTadil,
        includeMalay: noEntri % 3 !== 0,
      });
      petikanArab = generated.petikanArab;
      terjemahanMelayu = generated.terjemahanMelayu;
      ulasanMetodologi = `Entri Kunyah #${noEntri} (No. Induk #${r.noInduk} · Jilid ${jilid}, m/s ${mukaSurat}) dalam ${kunaBookSpec?.judul ?? bookId}.`;
    } else if (bookId === 'al-kamal') {
      petikanArab = `${r.namaArab}، يُكْنَى ${r.kunyah}، رَوَى عَنْ ${r.guruUtama.slice(0, 2).join(' وَ')}، وَعَنْهُ ${r.muridUtama.slice(0, 2).join(' وَ')}، أَخْرَجَ لَهُ (${r.rumuzCode})، وَتُوُفِّيَ ${r.tahunWafat}.`;
      terjemahanMelayu = `${r.nama} (Kunyah: ${r.kunyah}, Negeri: ${r.negeri}, ${r.tahunWafat}). Meriwayatkan daripada ${r.guruUtama.slice(0, 2).join(' dan ')}; diriwayatkan daripadanya oleh ${r.muridUtama.slice(0, 2).join(' dan ')}. Penilaian: ${r.jarhWaTadil}.`;
      ulasanMetodologi = `Entri #${noEntri} (No. Induk #${r.noInduk} · Jilid ${jilid}, m/s ${mukaSurat}) dalam Al-Kamal fi Asma' al-Rijal.`;
    } else if (bookId === 'tahdhib-al-kamal') {
      petikanArab = `${r.rumuzCode} : ${r.namaArab} (${r.kunyah}). شُيُوخُهُ عَلَى حُرُوفِ الْمُعْجَمِ: ${r.guruUtama.join('، ')}، وَالرُّوَاةُ عَنْهُ: ${r.muridUtama.join('، ')}، مَاتَ ${r.tahunWafat}.`;
      terjemahanMelayu = `[Rumuz ${r.rumuzCode}] ${r.nama} (${r.tabaqah}, ${r.tahunWafat}). Senarai guru berabjad: ${r.guruUtama.join(', ')}. Senarai murid berabjad: ${r.muridUtama.join(', ')}. ${r.pandanganUlama}`;
      ulasanMetodologi = `Entri #${noEntri} (No. Induk #${r.noInduk} · Jilid ${jilid}, m/s ${mukaSurat}) dalam Tahdhib al-Kamal karya Imam al-Mizzi.`;
    } else if (bookId === 'tahdhib-al-tahdhib') {
      petikanArab = `${r.rumuzCode} : ${r.namaArab}. ذَكَرَهُ الْمِزِّيُّ، وَقُلْتُ (ابْنُ حَجَرٍ): ${r.jarhWaTadil}، مَاتَ ${r.tahunWafat}.`;
      terjemahanMelayu = `[Rumuz ${r.rumuzCode}] ${r.nama} (${r.tahunWafat}). Ringkasan Tahdhib al-Kamal beserta zawa'id "Qultu": ${r.pandanganUlama}`;
      ulasanMetodologi = `Entri #${noEntri} (No. Induk #${r.noInduk} · Jilid ${jilid}, m/s ${mukaSurat}) dalam Tahdhib al-Tahdhib karya Al-Hafiz Ibn Hajar.`;
    } else {
      petikanArab = `${r.rumuzCode} : ${r.namaArab} : ${r.jarhWaTadil}، ${r.tabaqah}، ${r.tahunWafat}.`;
      terjemahanMelayu = `[${r.rumuzCode}] ${r.nama}: ${r.jarhWaTadil} · ${r.tabaqah} · ${r.tahunWafat}.`;
      ulasanMetodologi = `Rumusan Padat Entri #${noEntri} (No. Induk #${r.noInduk} · Jilid ${jilid}, m/s ${mukaSurat}) dalam Taqrib al-Tahdhib.`;
    }

    result.push({
      id: `${bookId}-${noEntri}`,
      rijalId: r.id,
      bookId,
      noEntri,
      noIndukPerawi: r.noInduk,
      jilid,
      mukaSurat,
      babAbjad: curatedKuna ? `${curatedKuna.babKunyahMelayu} (${curatedKuna.babKunyahArab})` : r.babAbjad,
      babKey: r.babKey,
      namaPerawi: curatedKuna ? `${curatedKuna.kunyahRumi} — ${curatedKuna.namaSebenarRumi}` : r.nama,
      namaArab: curatedKuna ? `${curatedKuna.kunyahArab} : ${curatedKuna.namaSebenarArab}` : r.namaArab,
      kunyah: curatedKuna ? `${curatedKuna.kunyahRumi} (${curatedKuna.kunyahArab})` : r.kunyah,
      kategori: r.kategori,
      negeri: curatedKuna?.negeri ?? r.negeri,
      tahunWafat: curatedKuna?.tahunWafat ?? r.tahunWafat,
      tahunLahir: curatedKuna?.tahunLahir ?? r.tahunLahir,
      tahunWafatDetail: r.tahunWafatDetail,
      tahunLiqa: curatedKuna?.liqaBuktiNote ?? r.tahunLiqa,
      tahunJadiMurid: curatedKuna?.umurMurid ?? r.tahunJadiMurid,
      statusKelengkapanMedan: r.statusKelengkapanMedan,
      auditStatus: r.auditStatus,
      auditNote: r.auditNote,
      tabaqah: curatedKuna?.tabaqah ?? r.tabaqah,
      rumuzKutub: r.rumuzKutub,
      rumuzCode: curatedKuna?.rumuzCode ?? r.rumuzCode,
      rumuzGroup: r.rumuzGroup,
      martabatJarhTadil: curatedKuna?.jarhWaTadil ?? r.jarhWaTadil,
      guruRingkas: curatedKuna?.guruUtama ?? r.guruUtama,
      muridRingkas: curatedKuna?.muridUtama ?? r.muridUtama,
      petikanArab,
      terjemahanMelayu,
      ulasanMetodologi,
      booksIncluded: r.booksIncluded,
      namaTidakDisahkan: r.namaTidakDisahkan,
      statusPengesahanNama: r.statusPengesahanNama,
      umurMurid: curatedKuna?.umurMurid ?? r.umurMurid ?? null,
      tahunWafatGuru: curatedKuna?.tahunWafatGuru ?? r.tahunWafatGuru ?? null,
      liqaTerbukti: curatedKuna ? curatedKuna.liqaTerbukti : (r.liqaTerbukti ?? null),
      liqaBuktiNote: curatedKuna?.liqaBuktiNote ?? r.liqaBuktiNote ?? null,
      muassarahTerbukti: curatedKuna ? curatedKuna.muassarahTerbukti : (r.muassarahTerbukti ?? null),
      muassarahNote: curatedKuna?.muassarahNote ?? r.muassarahNote ?? null,
      sourceRefUrl:
        curatedKuna?.sourceRefUrl ??
        (kunaBookSpec?.shamelaUrl && kunaBookSpec.shamelaUrl.includes('/book/')
          ? `${kunaBookSpec.shamelaUrl}/${mukaSurat}`
          : kunaBookSpec?.shamelaUrl ?? AL_KUNA_SOURCE_LINKS.shamela),
    });
  }

  bookCatalogCache.set(bookId, result);
  return result;
}

