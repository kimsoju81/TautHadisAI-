import type { KitabCoverTheme, StructuredModuleHadith } from '../types/hadith';
import type { KitabContentCategory } from './kitabAlUmmAndMazhabOfflineCorpus';

export type SirahBookId =
  | 'sirah-ibn-hisham'
  | 'zad-al-maad'
  | 'al-bidayah-sirah'
  | 'tabaqat-ibn-sad'
  | 'tarikh-al-tabari-sirah'
  | 'sirah-ibn-ishaq'
  | 'al-raheeq-al-makhtum';

export interface SirahChapterItem {
  id: string;
  babNumber: string;
  judulBab: string;
  judulArab: string;
  jilid: string;
  mukaSurat: string;
  ringkasan: string;
  kategoriKandungan?: KitabContentCategory;
  kategoriTambahan?: KitabContentCategory[];
}

export interface SirahBookSpec {
  id: SirahBookId;
  urutan: number;
  kodKitab: string;
  nama: string;
  namaRingkas: string;
  namaArab: string;
  pengarang: string;
  pengarangArab: string;
  canonicalRijalId: string;
  tahunWafat: string;
  tahunHijrahNum: number;
  cetakanDanTahqiq: string;
  bilanganJilid: string;
  anggaranMukaSurat: string;
  anggaranEntriRiwayat: number;
  wilayah: string;
  kategoriSirah: string;
  ringkasanMetodologi: string;
  biografiPengarang: string;
  keistimewaan: string[];
  pautanRujukan: {
    shamelaUrl: string;
    alMaktabaUrl: string;
    islamWebUrl: string;
    turathUrl?: string;
    ketabonlineUrl?: string;
    archiveUrl?: string;
    nusantaraPdfNote: string;
  };
  theme: KitabCoverTheme;
  senaraiBab: SirahChapterItem[];
}

export interface SirahDimension7Grading {
  hukumUtama: 'Sahih' | 'Hasan' | 'Sahih Li Ghairihi' | 'Daif' | "Maudu'";
  kategoriPenerimaan: 'Maqbul (Diterima & Diamalkan)' | 'Mardud (Ditolak / Perlu Syawahid)';
  bilanganJalur: 'Mutawatir' | 'Ahad — Masyhur' | 'Ahad — Aziz' | 'Ahad — Gharib';
  cabangAhad: 'Masyhur' | 'Aziz' | 'Gharib';
  sandaran: "Marfu' (Peristiwa & Sabda Nabi ﷺ)" | 'Mauquf (Laporan Sahabat r.a.)' | "Maqtu' (Tabi'in / Maghazi)";
  ketersambunganSanad: 'Muttasil (Bersambung)' | "Mursal Tabi'in (Sirah & Maghazi)" | "Mu'allaq / Munqati'";
  sifatAtauIllat: string;
  pautanKitabDaifMaudu?: {
    bookId: string;
    judul: string;
    catatanSaringan: string;
  };
}

export interface SirahNarrationRecord {
  id: string;
  bookId: SirahBookId;
  bookOrder: number;
  noRiwayat: string;
  jilidCetakan: string;
  mukaSuratCetakan: string;
  eraKronologi:
    | 'Pra-Kenabian & Nasab'
    | 'Period Makkah (13 Tahun)'
    | 'Hijrah Nabawiyyah'
    | 'Period Madinah & Maghazi'
    | 'Syamail & Kehidupan Hukum'
    | 'Syamail, Wufud & Kewafatan'
    | 'Pasca-Wafat & Penutup Sirah';
  tahunPeristiwa: string;
  babTitle: string;
  babArab: string;
  sanadArab: string;
  sanadMelayu: string;
  matanArab: string;
  matanMelayu: string;
  syarahIlmiah: string;
  rujukanJawiNusantara: string;
  kategoriKandungan?: KitabContentCategory;
  kategoriTambahan?: KitabContentCategory[];
  dimensiDarjat7: SirahDimension7Grading;
  structuredHadith: StructuredModuleHadith;
}

export const SIRAH_BOOKS_DATA: SirahBookSpec[] = [
  {
    id: 'sirah-ibn-hisham',
    urutan: 1,
    kodKitab: 'SRH-01',
    nama: 'Sirah Nabawiyyah (Tahdzib Sirah Ibn Hisham)',
    namaRingkas: 'Sirah Ibn Hisham',
    namaArab: 'السِّيرَةُ النَّبَوِيَّةُ لِابْنِ هِشَامٍ (تَهْذِيبُ سِيرَةِ ابْنِ إِسْحَاقَ)',
    pengarang: "Abu Muhammad 'Abd al-Malik bin Hisham al-Himyari al-Ma'afiri",
    pengarangArab: 'أَبُو مُحَمَّدٍ عَبْدُ الْمَلِكِ بْنُ هِشَامٍ الْحِمْيَرِيُّ الْمَعَافِرِيُّ',
    canonicalRijalId: 'ibn-hisham-sirah',
    tahunWafat: 'w. 218 H',
    tahunHijrahNum: 218,
    cetakanDanTahqiq: '',
    bilanganJilid: '',
    anggaranMukaSurat: '',
    anggaranEntriRiwayat: 0,
    wilayah: 'Basrah & Fustat (Mesir)',
    kategoriSirah: 'Kitab Sirah Nabawiyyah',
    ringkasanMetodologi: '',
    biografiPengarang: '',
    keistimewaan: [],
    pautanRujukan: {
      shamelaUrl: 'https://shamela.ws/book/23833',
      alMaktabaUrl: 'https://al-maktaba.org/book/23833',
      islamWebUrl: 'https://www.islamweb.net/en/ebooks',
      turathUrl: 'https://app.turath.io/book/23833',
      ketabonlineUrl: 'https://ketabonline.com/ar/books/23833',
      archiveUrl: 'https://archive.org/search?query=السيرة+النبوية+لابن+هشام',
      nusantaraPdfNote: '',
    },
    theme: {
      bg: '#E8F6EE',
      spine: '#2E6F4E',
      accent: '#78B894',
      border: '#A7D7BC',
      text: '#143323',
      subtext: '#2B5B42',
      motif: 'mihrab',
    },
    senaraiBab: [],
  },
  {
    id: 'zad-al-maad',
    urutan: 2,
    kodKitab: 'SRH-02',
    nama: "Zad al-Ma'ad fi Hadyi Khair al-'Ibad",
    namaRingkas: "Zad al-Ma'ad",
    namaArab: 'زَادُ الْمَعَادِ فِي هَدْيِ خَيْرِ الْعِبَادِ لِابْنِ قَيِّمِ الْجَوْزِيَّةِ',
    pengarang: 'Imam Syamsuddin Abu Abdillah Muhammad bin Abi Bakr Ibn al-Qayyim al-Jawziyyah',
    pengarangArab: 'شَمْسُ الدِّينِ أَبُو عَبْدِ اللَّهِ مُحَمَّدُ بْنُ أَبِي بَكْرٍ ابْنُ قَيِّمِ الْجَوْزِيَّةِ',
    canonicalRijalId: 'ibn-qayyim',
    tahunWafat: 'w. 751 H',
    tahunHijrahNum: 751,
    cetakanDanTahqiq: '',
    bilanganJilid: '',
    anggaranMukaSurat: '',
    anggaranEntriRiwayat: 0,
    wilayah: 'Damsyik (Syam)',
    kategoriSirah: 'Kitab Sirah Nabawiyyah',
    ringkasanMetodologi: '',
    biografiPengarang: '',
    keistimewaan: [],
    pautanRujukan: {
      shamelaUrl: 'https://shamela.ws/book/21713',
      alMaktabaUrl: 'https://al-maktaba.org/book/21713',
      islamWebUrl: 'https://www.islamweb.net/en/ebooks',
      turathUrl: 'https://app.turath.io/book/21713',
      ketabonlineUrl: 'https://ketabonline.com/ar/books/21713',
      archiveUrl: 'https://archive.org/search?query=زاد+المعاد+ابن+القيم',
      nusantaraPdfNote: '',
    },
    theme: {
      bg: '#E6F4EC',
      spine: '#245F41',
      accent: '#68AC86',
      border: '#9CCEB2',
      text: '#122E20',
      subtext: '#27543D',
      motif: 'octagram',
    },
    senaraiBab: [],
  },
  {
    id: 'al-bidayah-sirah',
    urutan: 3,
    kodKitab: 'SRH-03',
    nama: 'Al-Bidayah wa al-Nihayah (Bahagian Sirah)',
    namaRingkas: 'Al-Bidayah (Sirah)',
    namaArab: 'الْبِدَايَةُ وَالنِّهَايَةُ لِابْنِ كَثِيرٍ (قِسْمُ السِّيرَةِ النَّبَوِيَّةِ)',
    pengarang: "Al-Hafiz 'Imad al-Din Abu al-Fida' Isma'il bin 'Umar Ibn Kathir al-Dimasyqi",
    pengarangArab: 'الْحَافِظُ عِمَادُ الدِّينِ أَبُو الْفِدَاءِ إِسْمَاعِيلُ بْنُ عُمَرَ بْنِ كَثِيرٍ الدِّمَشْقِيُّ',
    canonicalRijalId: 'ibn-kathir',
    tahunWafat: 'w. 774 H',
    tahunHijrahNum: 774,
    cetakanDanTahqiq: '',
    bilanganJilid: '',
    anggaranMukaSurat: '',
    anggaranEntriRiwayat: 0,
    wilayah: 'Damsyik (Syam)',
    kategoriSirah: 'Kitab Sirah Nabawiyyah',
    ringkasanMetodologi: '',
    biografiPengarang: '',
    keistimewaan: [],
    pautanRujukan: {
      shamelaUrl: 'https://shamela.ws/book/23708',
      alMaktabaUrl: 'https://al-maktaba.org/book/23708',
      islamWebUrl: 'https://www.islamweb.net/en/ebooks',
      turathUrl: 'https://app.turath.io/book/23708',
      ketabonlineUrl: 'https://ketabonline.com/ar/books/23708',
      archiveUrl: 'https://archive.org/search?query=البداية+والنهاية+ابن+كثير',
      nusantaraPdfNote: '',
    },
    theme: {
      bg: '#EBF7F0',
      spine: '#317654',
      accent: '#7EC09C',
      border: '#B0DEC3',
      text: '#163826',
      subtext: '#2F6147',
      motif: 'arch',
    },
    senaraiBab: [],
  },
  {
    id: 'tabaqat-ibn-sad',
    urutan: 4,
    kodKitab: 'SRH-04',
    nama: 'Al-Tabaqat al-Kubra (Bahagian Sirah & Sahabat)',
    namaRingkas: 'Al-Tabaqat al-Kubra',
    namaArab: 'الطَّبَقَاتُ الْكُبْرَى لِابْنِ سَعْدٍ (قِسْمُ السِّيرَةِ وَالصَّحَابَةِ)',
    pengarang: "Imam Abu 'Abdillah Muhammad bin Sa'd bin Mani' al-Hashimi al-Basri (Katib al-Waqidi)",
    pengarangArab: 'أَبُو عَبْدِ اللَّهِ مُحَمَّدُ بْنُ سَعْدِ بْنِ مَنِيعٍ الْهَاشِمِيُّ الْبَصْرِيُّ البَغْدَادِيُّ',
    canonicalRijalId: 'ibn-sad',
    tahunWafat: 'w. 230 H',
    tahunHijrahNum: 230,
    cetakanDanTahqiq: '',
    bilanganJilid: '',
    anggaranMukaSurat: '',
    anggaranEntriRiwayat: 0,
    wilayah: 'Basrah & Baghdad',
    kategoriSirah: 'Kitab Sirah Nabawiyyah',
    ringkasanMetodologi: '',
    biografiPengarang: '',
    keistimewaan: [],
    pautanRujukan: {
      shamelaUrl: 'https://shamela.ws/book/1686',
      alMaktabaUrl: 'https://al-maktaba.org/book/1686',
      islamWebUrl: 'https://www.islamweb.net/en/ebooks',
      turathUrl: 'https://app.turath.io/book/1686',
      ketabonlineUrl: 'https://ketabonline.com/ar/books/1686',
      archiveUrl: 'https://archive.org/search?query=الطبقات+الكبرى+ابن+سعد',
      nusantaraPdfNote: '',
    },
    theme: {
      bg: '#E4F3EA',
      spine: '#276546',
      accent: '#6FAF8B',
      border: '#A1D2B6',
      text: '#133021',
      subtext: '#28583E',
      motif: 'rosette',
    },
    senaraiBab: [],
  },
  {
    id: 'tarikh-al-tabari-sirah',
    urutan: 5,
    kodKitab: 'SRH-05',
    nama: 'Tarikh al-Tabari (Nukilan Sirah)',
    namaRingkas: 'Tarikh al-Tabari',
    namaArab: 'تَارِيخُ الطَّبَرِيِّ — تَارِيخُ الرُّسُلِ وَالْمُلُوكِ (قِسْمُ السِّيرَةِ النَّبَوِيَّةِ)',
    pengarang: "Imam Abu Ja'far Muhammad bin Jarir bin Yazid al-Tabari",
    pengarangArab: 'أَبُو جَعْفَرٍ مُحَمَّدُ بْنُ جَرِيرِ بْنِ يَزِيدَ الطَّبَرِيُّ',
    canonicalRijalId: 'al-tabari',
    tahunWafat: 'w. 310 H',
    tahunHijrahNum: 310,
    cetakanDanTahqiq: '',
    bilanganJilid: '',
    anggaranMukaSurat: '',
    anggaranEntriRiwayat: 0,
    wilayah: 'Amul (Tabaristan) & Baghdad',
    kategoriSirah: 'Kitab Sirah Nabawiyyah',
    ringkasanMetodologi: '',
    biografiPengarang: '',
    keistimewaan: [],
    pautanRujukan: {
      shamelaUrl: 'https://shamela.ws/book/9783',
      alMaktabaUrl: 'https://al-maktaba.org/book/9783',
      islamWebUrl: 'https://www.islamweb.net/en/ebooks',
      turathUrl: 'https://app.turath.io/book/9783',
      ketabonlineUrl: 'https://ketabonline.com/ar/books/9783',
      archiveUrl: 'https://archive.org/search?query=تاريخ+الطبري',
      nusantaraPdfNote: '',
    },
    theme: {
      bg: '#E9F5EE',
      spine: '#2B6B4B',
      accent: '#75B592',
      border: '#A6D5BA',
      text: '#143323',
      subtext: '#2A5940',
      motif: 'lattice',
    },
    senaraiBab: [],
  },
  {
    id: 'sirah-ibn-ishaq',
    urutan: 6,
    kodKitab: 'SRH-06',
    nama: 'Sirah Ibn Ishaq (Kitab al-Siyar wa al-Maghazi)',
    namaRingkas: 'Sirah Ibn Ishaq',
    namaArab: 'سِيرَةُ ابْنِ إِسْحَاقَ (كِتَابُ السِّيَرِ وَالْمَغَازِي / الْمُبْتَدَأُ وَالْمَبْعَثُ وَالْمَغَازِي)',
    pengarang: 'Imam Muhammad bin Ishaq bin Yasar al-Muttalibi al-Madani',
    pengarangArab: 'أَبُو بَكْرٍ (أَوْ أَبُو عَبْدِ اللَّهِ) مُحَمَّدُ بْنُ إِسْحَاقَ بْنِ يَسَارٍ الْمُطَّلِبِيُّ الْمَدَنِيُّ',
    canonicalRijalId: 'ibn-ishaq',
    tahunWafat: 'w. 151 H',
    tahunHijrahNum: 151,
    cetakanDanTahqiq: '',
    bilanganJilid: '',
    anggaranMukaSurat: '',
    anggaranEntriRiwayat: 0,
    wilayah: 'Madinah al-Munawwarah & Baghdad',
    kategoriSirah: 'Kitab Sirah Nabawiyyah',
    ringkasanMetodologi: '',
    biografiPengarang: '',
    keistimewaan: [],
    pautanRujukan: {
      shamelaUrl: 'https://shamela.ws/book/9784',
      alMaktabaUrl: 'https://al-maktaba.org/book/9784',
      islamWebUrl: 'https://www.islamweb.net/en/ebooks',
      turathUrl: 'https://app.turath.io/book/9784',
      ketabonlineUrl: 'https://ketabonline.com/ar/books/9784',
      archiveUrl: 'https://archive.org/search?query=سيرة+ابن+إسحاق+يونس+بن+بكير',
      nusantaraPdfNote: '',
    },
    theme: {
      bg: '#E7F5ED',
      spine: '#215B3E',
      accent: '#63A882',
      border: '#99CBB0',
      text: '#112D1E',
      subtext: '#24523A',
      motif: 'diamond',
    },
    senaraiBab: [],
  },
  {
    id: 'al-raheeq-al-makhtum',
    urutan: 7,
    kodKitab: 'SRH-07',
    nama: 'Ar-Raheeq Al-Makhtum (The Sealed Nectar)',
    namaRingkas: 'Ar-Raheeq Al-Makhtum',
    namaArab: 'الرَّحِيقُ الْمَخْتُومُ — بَحْثٌ فِي السِّيرَةِ النَّبَوِيَّةِ عَلَى صَاحِبِهَا أَفْضَلُ الصَّلَاةِ وَالسَّلَامِ',
    pengarang: 'Syeikh Safiur Rahman bin Abdullah al-Mubarakpuri',
    pengarangArab: 'صَفِيُّ الرَّحْمَنِ بْنُ عَبْدِ اللَّهِ الْمُبَارَكْفُورِيُّ',
    canonicalRijalId: 'safiur-rahman-al-mubarakpuri',
    tahunWafat: 'w. 1427 H / 2006 M',
    tahunHijrahNum: 1427,
    cetakanDanTahqiq: '',
    bilanganJilid: '',
    anggaranMukaSurat: '',
    anggaranEntriRiwayat: 0,
    wilayah: 'Mubarakpur (India) & Madinah al-Munawwarah',
    kategoriSirah: 'Kitab Sirah Nabawiyyah',
    ringkasanMetodologi: '',
    biografiPengarang: '',
    keistimewaan: [],
    pautanRujukan: {
      shamelaUrl: 'https://shamela.ws/book/9820',
      alMaktabaUrl: 'https://al-maktaba.org/book/9820',
      islamWebUrl: 'https://www.islamweb.net/en/ebooks',
      turathUrl: 'https://app.turath.io/book/9820',
      ketabonlineUrl: 'https://ketabonline.com/ar/books/9820',
      archiveUrl: 'https://archive.org/search?query=الرحيق+المختوم+المباركفوري',
      nusantaraPdfNote: '',
    },
    theme: {
      bg: '#E6F5EC',
      spine: '#1F5C3F',
      accent: '#59A67E',
      border: '#99CBB0',
      text: '#112E1F',
      subtext: '#24523A',
      motif: 'rosette',
    },
    senaraiBab: [],
  },
];

export const SIRAH_NARRATION_RECORDS: SirahNarrationRecord[] = [];

const SIRAH_CUSTOM_STORAGE_KEY = 'kitab18-sirah-custom-records-v1';

export function loadCustomSirahRecords(): SirahNarrationRecord[] {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(SIRAH_CUSTOM_STORAGE_KEY);
    } catch {
      // Abaikan ralat storan
    }
  }
  return [];
}

export function saveCustomSirahRecords(_records: SirahNarrationRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(SIRAH_CUSTOM_STORAGE_KEY);
  } catch {
    // Abaikan ralat storan
  }
}

export function getMergedSirahRecords(): SirahNarrationRecord[] {
  loadCustomSirahRecords();
  return [];
}
