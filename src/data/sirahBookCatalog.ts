import type { SirahBookId } from './sirahData';
import type {
  MazhabBookJsonPayload,
  MazhabPageSection,
  MazhabTocItem,
  SumberUtamaKitab,
} from './mazhabBookCatalog';

export type SirahBookJsonPayload = MazhabBookJsonPayload;
export type SirahPageSection = MazhabPageSection;
export type SirahTocItem = MazhabTocItem;

export interface SirahCatalogBook {
  id: SirahBookId;
  urutan: number;
  nama_arab: string;
  nama_melayu: string;
  pengarang: string;
  tahun_wafat: string;
  kategori: string;
  sub_kategori: 'sirah-klasik' | 'maghazi-tabaqat' | 'tarikh-sejarah' | 'fiqh-sirah';
  sumber_json: string;
  sumber_utama: SumberUtamaKitab;
  turath_id?: number;
  turath_start_page?: number;
  shamela_id?: number;
  pautan_sumber: {
    turath: string;
    shamela: string;
    archive: string;
    islamweb: string;
  };
  ringkasan: string;
}

export const SENARAI_7_KITAB_SIRAH: SirahCatalogBook[] = [
  {
    id: 'sirah-ibn-hisham',
    urutan: 1,
    nama_arab: 'السيرة النبوية لابن هشام (تهذيب سيرة ابن إسحاق)',
    nama_melayu: 'Sirah Nabawiyyah Ibn Hisham',
    pengarang: "Imam Abu Muhammad 'Abd al-Malik bin Hisham al-Himyari",
    tahun_wafat: '218H',
    kategori: 'Sirah Induk Klasik',
    sub_kategori: 'sirah-klasik',
    sumber_json: '/data/sirah/sirah-ibn-hisham.json',
    sumber_utama: 'turath.io',
    turath_id: 23833,
    shamela_id: 23833,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/23833',
      shamela: 'https://shamela.ws/book/23833',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9+%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A%D8%A9+%D9%84%D8%A7%D8%A8%D9%86+%D9%87%D8%B4%D8%A7%D9%85',
      islamweb: 'https://www.islamweb.net/ar/library/content/58/',
    },
    ringkasan:
      'Kitab induk paling utama dalam disiplin Sirah Nabawiyyah yang menyaring dan mentahzib riwayat Muhammad bin Ishaq bermula daripada nasab Nabi ﷺ, permulaan wahyu, hijrah, sehingga kewafatan Baginda.',
  },
  {
    id: 'zad-al-maad',
    urutan: 2,
    nama_arab: 'زاد المعاد في هدي خير العباد',
    nama_melayu: "Zad al-Ma'ad fi Hadyi Khair al-Ibad (Ibn Qayyim)",
    pengarang: 'Imam Syamsuddin Muhammad bin Abi Bakr Ibn Qayyim al-Jawziyyah',
    tahun_wafat: '751H',
    kategori: 'Fiqah Sirah & Syamail',
    sub_kategori: 'fiqh-sirah',
    sumber_json: '/data/sirah/zad-al-maad.json',
    sumber_utama: 'turath.io',
    turath_id: 21713,
    shamela_id: 21713,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/21713',
      shamela: 'https://shamela.ws/book/21713',
      archive: 'https://archive.org/search?query=%D8%B2%D8%A7%D8%AF+%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%AF+%D9%81%D9%8A+%D9%87%D8%AF%D9%8A+%D8%AE%D9%8A%D8%B1+%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%AF',
      islamweb: 'https://www.islamweb.net/ar/library/content/12/',
    },
    ringkasan:
      'Ensiklopedia panduan hidup Nabi ﷺ dalam ibadah, muamalat, peperangan (maghazi), perubatan nabawi, dan istinbat hukum fiqah daripada peristiwa sirah.',
  },
  {
    id: 'al-bidayah-sirah',
    urutan: 3,
    nama_arab: 'البداية والنهاية — قسم السيرة النبوية',
    nama_melayu: 'Al-Bidayah wa al-Nihayah — Bahagian Sirah (Ibn Kathir)',
    pengarang: "Al-Hafiz Abu al-Fida' Isma'il bin 'Umar Ibn Kathir al-Dimasyqi",
    tahun_wafat: '774H',
    kategori: 'Tarikh & Kritik Sanad Sirah',
    sub_kategori: 'tarikh-sejarah',
    sumber_json: '/data/sirah/al-bidayah-sirah.json',
    sumber_utama: 'turath.io',
    turath_id: 30097,
    turath_start_page: 977,
    shamela_id: 30097,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/30097/977',
      shamela: 'https://shamela.ws/book/30097/977',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%A8%D8%AF%D8%A7%D9%8A%D8%A9+%D9%88%D8%A7%D9%84%D9%86%D9%87%D8%A7%D9%8A%D8%A9+%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9+%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A%D8%A9',
      islamweb: 'https://www.islamweb.net/ar/library/content/59/',
    },
    ringkasan:
      'Bahagian khusus Sirah Nabawiyyah daripada karya sejarah agung Al-Hafiz Ibn Kathir yang menggabungkan riwayat maghazi dengan tahqiq sanad hadis daripada Kutub Sittah dan Musnad Ahmad.',
  },
  {
    id: 'tabaqat-ibn-sad',
    urutan: 4,
    nama_arab: 'الطبقات الكبرى لابن سعد — السيرة والمغازي',
    nama_melayu: "Al-Tabaqat al-Kubra (Imam Ibn Sa'd)",
    pengarang: "Imam Abu 'Abdillah Muhammad bin Sa'd bin Mani' al-Baghdadi",
    tahun_wafat: '230H',
    kategori: 'Maghazi, Syamail & Tabaqat',
    sub_kategori: 'maghazi-tabaqat',
    sumber_json: '/data/sirah/tabaqat-ibn-sad.json',
    sumber_utama: 'turath.io',
    turath_id: 1686,
    turath_start_page: 15,
    shamela_id: 1686,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/1686/15',
      shamela: 'https://shamela.ws/book/1686/15',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%B7%D8%A8%D9%82%D8%A7%D8%AA+%D8%A7%D9%84%D9%83%D8%A8%D8%B1%D9%89+%D9%84%D8%A7%D8%A8%D9%86+%D8%B3%D8%B9%D8%AF',
      islamweb: 'https://www.islamweb.net/ar/library/content/60/',
    },
    ringkasan:
      'Dua jilid pembukaan Al-Tabaqat al-Kubra yang merekodkan sirah Rasulullah ﷺ, surat-surat diplomatik Baginda, utusan kabilah Arab (al-wufud), syamail, serta detik kewafatan Baginda.',
  },
  {
    id: 'tarikh-al-tabari-sirah',
    urutan: 5,
    nama_arab: 'تاريخ الطبري (تاريخ الرسل والملوك — قسم السيرة)',
    nama_melayu: 'Tarikh al-Rusul wa al-Muluk (Imam al-Tabari)',
    pengarang: 'Imam Abu Ja’far Muhammad bin Jarir al-Tabari',
    tahun_wafat: '310H',
    kategori: 'Tarikh & Riwayat Bersanad',
    sub_kategori: 'tarikh-sejarah',
    sumber_json: '/data/sirah/tarikh-al-tabari-sirah.json',
    sumber_utama: 'turath.io',
    turath_id: 9783,
    turath_start_page: 780,
    shamela_id: 9783,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/9783/780',
      shamela: 'https://shamela.ws/book/9783/780',
      archive: 'https://archive.org/search?query=%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE+%D8%A7%D9%84%D8%B7%D8%A8%D8%B1%D9%8A+%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE+%D8%A7%D9%84%D8%B1%D8%B3%D9%84+%D9%88%D8%A7%D9%84%D9%85%D9%84%D9%88%D9%83',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Rujukan sejarah kronologi tahunan paling awal yang meriwayatkan peristiwa kelahiran Nabi ﷺ, permulaan kenabian, dan siri peristiwa hijrah tahun demi tahun lengkap dengan sanad.',
  },
  {
    id: 'sirah-ibn-ishaq',
    urutan: 6,
    nama_arab: 'سيرة ابن إسحاق (كتاب السير والمغازي)',
    nama_melayu: 'Sirah Ibn Ishaq (Kitab al-Siyar wa al-Maghazi)',
    pengarang: 'Imam Muhammad bin Ishaq bin Yasar al-Muttalibi al-Madani',
    tahun_wafat: '151H',
    kategori: 'Sirah Induk Klasik',
    sub_kategori: 'sirah-klasik',
    sumber_json: '/data/sirah/sirah-ibn-ishaq.json',
    sumber_utama: 'turath.io',
    turath_id: 9862,
    shamela_id: 9862,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/9862',
      shamela: 'https://shamela.ws/book/9862',
      archive: 'https://archive.org/search?query=%D8%B3%D9%8A%D8%B1%D8%A9+%D8%A7%D8%A8%D9%86+%D8%A5%D8%B3%D8%AD%D8%A7%D9%82+%D8%A7%D9%84%D8%B3%D9%8A%D8%B1+%D9%88%D8%A7%D9%84%D9%85%D8%BA%D8%A7%D8%B2%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Karya induk terawal ilmu Sirah dan Maghazi (Al-Mubtada’, Al-Mab’ath, dan Al-Maghazi) melalui riwayat Yunus bin Bukair dan Ahmad bin Abd al-Jabbar al-Utaridi serta tahzib Ibn Hisham.',
  },
  {
    id: 'al-raheeq-al-makhtum',
    urutan: 7,
    nama_arab: 'الرحيق المختوم في السيرة النبوية',
    nama_melayu: 'Al-Rahiq al-Makhtum (Syeikh Safiyyurrahman al-Mubarakfuri)',
    pengarang: 'Syeikh Safiyyurrahman al-Mubarakfuri',
    tahun_wafat: '1427H',
    kategori: 'Fiqah Sirah & Syamail',
    sub_kategori: 'fiqh-sirah',
    sumber_json: '/data/sirah/al-raheeq-al-makhtum.json',
    sumber_utama: 'turath.io',
    turath_id: 9820,
    shamela_id: 9820,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/9820',
      shamela: 'https://shamela.ws/book/9820',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%B1%D8%AD%D9%8A%D9%82+%D8%A7%D9%84%D9%85%D8%AE%D8%AA%D9%88%D9%85+%D8%A7%D9%84%D9%85%D8%A8%D8%A7%D8%B1%D9%83%D9%81%D9%88%D8%B1%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Karya sirah moden terbaik yang memenangi tempat pertama Pertandingan Sirah Nabawiyyah Rabitah al-Alam al-Islami (1399H), menyusun geografi Arab, fasa Makkah, dan fasa Madinah secara sistematik.',
  },
];

export const KATEGORI_FILTER_SIRAH: Array<{
  id: 'all' | SirahCatalogBook['sub_kategori'];
  label: string;
}> = [
  { id: 'all', label: 'Semua Kitab Sirah (7)' },
  { id: 'sirah-klasik', label: 'Sirah Induk Klasik (2)' },
  { id: 'maghazi-tabaqat', label: 'Maghazi & Tabaqat (1)' },
  { id: 'tarikh-sejarah', label: 'Tarikh & Sejarah Bersanad (2)' },
  { id: 'fiqh-sirah', label: 'Fiqah Sirah & Syamail (2)' },
];
