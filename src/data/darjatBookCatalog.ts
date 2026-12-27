import type {
  MazhabBookJsonPayload,
  MazhabPageSection,
  MazhabTocItem,
  SumberUtamaKitab,
} from './mazhabBookCatalog';

export type DarjatBookJsonPayload = MazhabBookJsonPayload;
export type DarjatPageSection = MazhabPageSection;
export type DarjatTocItem = MazhabTocItem;

export type DarjatShelfGroup = 'mustalah-al-hadith' | 'kitab-takhrij';

export interface DarjatCatalogBook {
  id: string;
  urutan: number;
  urutan_rak: number;
  nama_arab: string;
  nama_melayu: string;
  pengarang: string;
  tahun_wafat: string;
  kategori: string;
  rak_kumpulan: DarjatShelfGroup;
  sumber_json: string;
  sumber_utama: SumberUtamaKitab;
  turath_id?: number;
  shamela_id?: number;
  pautan_sumber: {
    turath: string;
    shamela: string;
    archive: string;
    islamweb: string;
  };
  ringkasan: string;
}

export const SENARAI_KITAB_DARJAT: DarjatCatalogBook[] = [
  // ============================================================================
  // RAK 1: 5 KITAB INDUK MUSTALAH AL-HADITH
  // ============================================================================
  {
    id: 'marifah-ulum-al-hadith-al-hakim',
    urutan: 1,
    urutan_rak: 1,
    nama_arab: 'معرفة علوم الحديث للحاكم النيسابوري',
    nama_melayu: "Ma'rifah 'Ulum al-Hadith (Imam al-Hakim)",
    pengarang: "Imam Abu 'Abdillah Muhammad bin 'Abdillah al-Hakim al-Naisaburi",
    tahun_wafat: '405H',
    kategori: 'Kitab Induk Mustalah al-Hadith',
    rak_kumpulan: 'mustalah-al-hadith',
    sumber_json: '/data/darjat/marifah-ulum-al-hadith-al-hakim.json',
    sumber_utama: 'turath.io',
    turath_id: 13179,
    shamela_id: 13179,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/13179',
      shamela: 'https://shamela.ws/book/13179',
      archive: 'https://archive.org/search?query=%D9%85%D8%B9%D8%B1%D9%81%D8%A9+%D8%B9%D9%84%D9%88%D9%85+%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB+%D9%84%D9%84%D8%AD%D8%A7%D9%83%D9%85',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Kitab perintis terawal yang menyusun 52 kategori (nau’) ilmu Mustalah al-Hadith secara sistematik lengkap dengan sanad dan contoh aplikasi.',
  },
  {
    id: 'muqaddimah-ibn-al-salah',
    urutan: 2,
    urutan_rak: 2,
    nama_arab: 'مقدمة ابن الصلاح في علوم الحديث (معرفة أنواع علوم الحديث)',
    nama_melayu: "Muqaddimah Ibn al-Salah ('Ulum al-Hadith)",
    pengarang: "Al-Hafiz Abu 'Amr 'Uthman bin 'Abd al-Rahman Ibn al-Salah al-Syahrazuri",
    tahun_wafat: '643H',
    kategori: 'Kitab Induk Mustalah al-Hadith',
    rak_kumpulan: 'mustalah-al-hadith',
    sumber_json: '/data/darjat/muqaddimah-ibn-al-salah.json',
    sumber_utama: 'turath.io',
    turath_id: 29878,
    shamela_id: 29878,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/29878',
      shamela: 'https://shamela.ws/book/29878',
      archive: 'https://archive.org/search?query=%D9%85%D9%82%D8%AF%D9%85%D8%A9+%D8%A7%D8%A8%D9%86+%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%AD+%D9%81%D9%8A+%D8%B9%D9%84%D9%88%D9%85+%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Paksi utama seluruh pengajian ilmu Mustalah al-Hadith yang menghimpunkan 65 nau’ ilmu hadis daripada klasifikasi Sahih, Hasan, dan Da’if sehingga adab muhaddith.',
  },
  {
    id: 'al-baith-al-hathith-ahmad-syakir',
    urutan: 3,
    urutan_rak: 3,
    nama_arab: 'الباعث الحثيث شرح اختصار علوم الحديث لابن كثير',
    nama_melayu: "Al-Ba'ith al-Hathith Syarh Ikhtisar 'Ulum al-Hadith",
    pengarang: 'Al-Hafiz Ibn Kathir & Syeikh Ahmad Muhammad Syakir',
    tahun_wafat: '774H / 1377H',
    kategori: 'Kitab Induk Mustalah al-Hadith',
    rak_kumpulan: 'mustalah-al-hadith',
    sumber_json: '/data/darjat/al-baith-al-hathith-ahmad-syakir.json',
    sumber_utama: 'turath.io',
    turath_id: 150481,
    shamela_id: 150481,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/150481',
      shamela: 'https://shamela.ws/book/150481',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%A8%D8%A7%D8%B9%D8%AB+%D8%A7%D9%84%D8%AD%D8%AB%D9%8A%D8%AB+%D8%A3%D8%AD%D9%85%D8%AF+%D8%B4%D8%A7%D9%83%D8%B1',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Ringkasan dan tahqiq kritis terhadap Muqaddimah Ibn al-Salah oleh Al-Hafiz Ibn Kathir dengan syarahan terperinci Syeikh Ahmad Muhammad Syakir.',
  },
  {
    id: 'nukhbah-al-fikar-ibn-hajar',
    urutan: 4,
    urutan_rak: 4,
    nama_arab: 'نخبة الفكر ونزهة النظر في مصطلح أهل الأثر',
    nama_melayu: 'Nukhbah al-Fikar & Nuzhah al-Nazar (Al-Hafiz Ibn Hajar)',
    pengarang: "Al-Hafiz Syihabuddin Ahmad bin 'Ali Ibn Hajar al-'Asqalani",
    tahun_wafat: '852H',
    kategori: 'Kitab Induk Mustalah al-Hadith',
    rak_kumpulan: 'mustalah-al-hadith',
    sumber_json: '/data/darjat/nukhbah-al-fikar-ibn-hajar.json',
    sumber_utama: 'turath.io',
    turath_id: 37456,
    shamela_id: 37456,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/37456',
      shamela: 'https://shamela.ws/book/37456',
      archive: 'https://archive.org/search?query=%D9%86%D8%B2%D9%87%D8%A9+%D8%A7%D9%84%D9%86%D8%B8%D8%B1+%D9%81%D9%8A+%D8%AA%D9%88%D8%B6%D9%8A%D8%AD+%D9%86%D8%AE%D8%A8%D8%A9+%D8%A7%D9%84%D9%81%D9%83%D8%B1',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Matan dan syarah paling muktamad dalam pembahagian khabar (Mutawatir vs Ahad: Masyhur, Aziz, Gharib) serta takrif istilah Sahih li Dzatihi, Sahih li Ghairihi, Hasan, dan Mardud.',
  },
  {
    id: 'tadrib-al-rawi-al-suyuti',
    urutan: 5,
    urutan_rak: 5,
    nama_arab: 'تدريب الراوي في شرح تقريب النواوي',
    nama_melayu: 'Tadrib al-Rawi fi Syarh Taqrib al-Nawawi (Imam al-Suyuti)',
    pengarang: 'Imam Jalaluddin Abd al-Rahman bin Abi Bakr al-Suyuti',
    tahun_wafat: '911H',
    kategori: 'Kitab Induk Mustalah al-Hadith',
    rak_kumpulan: 'mustalah-al-hadith',
    sumber_json: '/data/darjat/tadrib-al-rawi-al-suyuti.json',
    sumber_utama: 'turath.io',
    turath_id: 9329,
    shamela_id: 9329,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/9329',
      shamela: 'https://shamela.ws/book/9329',
      archive: 'https://archive.org/search?query=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8+%D8%A7%D9%84%D8%B1%D8%A7%D9%88%D9%8A+%D9%84%D9%84%D8%B3%D9%8A%D9%88%D8%B7%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Ensiklopedia syarahan ke atas Al-Taqrib wa al-Taisir karya Imam al-Nawawi yang menghimpunkan pandangan Ibn al-Salah, al-Iraqi, Ibn Hajar, dan ulama muta’akhkhirin.',
  },

  // ============================================================================
  // RAK 2: 4 KITAB INDUK TAKHRIJ & PENILAIAN DARJAT
  // ============================================================================
  {
    id: 'talkhis-al-habir-ibn-hajar',
    urutan: 6,
    urutan_rak: 1,
    nama_arab: 'التلخيص الحبير في تخريج أحاديث الرافعي الكبير',
    nama_melayu: "Al-Talkhis al-Habir (Al-Hafiz Ibn Hajar al-'Asqalani)",
    pengarang: "Al-Hafiz Syihabuddin Ahmad bin 'Ali Ibn Hajar al-'Asqalani",
    tahun_wafat: '852H',
    kategori: 'Kitab Induk Takhrij',
    rak_kumpulan: 'kitab-takhrij',
    sumber_json: '/data/darjat/talkhis-al-habir-ibn-hajar.json',
    sumber_utama: 'turath.io',
    turath_id: 1581,
    shamela_id: 1581,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/1581',
      shamela: 'https://shamela.ws/book/1581',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%AA%D9%84%D8%AE%D9%8A%D8%B5+%D8%A7%D9%84%D8%AD%D8%A8%D9%8A%D8%B1+%D9%84%D8%A7%D8%A8%D9%86+%D8%AD%D8%AC%D8%B1',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Kitab induk takhrij hadis-hadis hukum fiqah Mazhab Syafi’i dalam Fath al-Aziz (Al-Syarh al-Kabir) karya Imam al-Rafi’i.',
  },
  {
    id: 'nasb-al-rayah-al-zaylai',
    urutan: 7,
    urutan_rak: 2,
    nama_arab: 'نصب الراية لأحاديث الهداية للزيلعي',
    nama_melayu: "Nasb al-Rayah li Ahadith al-Hidayah (Imam al-Zayla'i)",
    pengarang: "Al-Hafiz Jamaluddin Abu Muhammad 'Abdullah bin Yusuf al-Zayla'i",
    tahun_wafat: '762H',
    kategori: 'Kitab Induk Takhrij',
    rak_kumpulan: 'kitab-takhrij',
    sumber_json: '/data/darjat/nasb-al-rayah-al-zaylai.json',
    sumber_utama: 'turath.io',
    turath_id: 11428,
    shamela_id: 11428,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/11428',
      shamela: 'https://shamela.ws/book/11428',
      archive: 'https://archive.org/search?query=%D9%86%D8%B5%D8%A8+%D8%A7%D9%84%D8%B1%D8%A7%D9%8A%D8%A9+%D9%84%D8%A3%D8%AD%D8%A7%D8%AF%D9%8A%D8%AB+%D8%A7%D9%84%D9%87%D8%AF%D8%A7%D9%8A%D8%A9+%D9%84%D9%84%D8%B2%D9%8A%D9%84%D8%B9%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Kitab induk takhrij hadis-hadis fiqah Mazhab Hanafi dalam Al-Hidayah karya Imam al-Marghinani berserta perbandingan dalil mazhab lain.',
  },
  {
    id: 'majma-al-zawaid-al-haythami',
    urutan: 8,
    urutan_rak: 3,
    nama_arab: 'مجمع الزوائد ومنبع الفوائد للهيثمي',
    nama_melayu: "Majma' al-Zawa'id wa Manba' al-Fawa'id (Al-Hafiz al-Haythami)",
    pengarang: "Al-Hafiz Nuruddin 'Ali bin Abi Bakr al-Haythami",
    tahun_wafat: '807H',
    kategori: 'Kitab Induk Takhrij',
    rak_kumpulan: 'kitab-takhrij',
    sumber_json: '/data/darjat/majma-al-zawaid-al-haythami.json',
    sumber_utama: 'turath.io',
    turath_id: 61,
    shamela_id: 61,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/61',
      shamela: 'https://shamela.ws/book/61',
      archive: 'https://archive.org/search?query=%D9%85%D8%AC%D9%85%D8%B9+%D8%A7%D9%84%D8%B2%D9%88%D8%A7%D8%A6%D8%AF+%D9%88%D9%85%D9%86%D8%A8%D8%B9+%D8%A7%D9%84%D9%81%D9%88%D8%A7%D8%A6%D8%AF+%D9%84%D9%84%D9%87%D9%8A%D8%AB%D9%85%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Ensiklopedia takhrij hadis-hadis tambahan (zawa’id) Musnad Ahmad, Musnad Abu Ya’la, Musnad al-Bazzar, dan tiga Mu’jam al-Tabarani ke atas Kutub Sittah berserta hukum darjat perawi.',
  },
  {
    id: 'al-targhib-wa-al-tarhib-al-mundhiri',
    urutan: 9,
    urutan_rak: 4,
    nama_arab: 'الترغيب والترهيب من الحديث الشريف للمنذري',
    nama_melayu: 'Al-Targhib wa al-Tarhib (Al-Hafiz al-Mundhiri)',
    pengarang: "Al-Hafiz Zakiyyuddin Abu Muhammad 'Abd al-'Azim al-Mundhiri",
    tahun_wafat: '656H',
    kategori: 'Kitab Induk Takhrij',
    rak_kumpulan: 'kitab-takhrij',
    sumber_json: '/data/darjat/al-targhib-wa-al-tarhib-al-mundhiri.json',
    sumber_utama: 'turath.io',
    turath_id: 13223,
    shamela_id: 13223,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/13223',
      shamela: 'https://shamela.ws/book/13223',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%AA%D8%B1%D8%BA%D9%8A%D8%A8+%D9%88%D8%A7%D9%84%D8%AA%D8%B1%D9%87%D9%8A%D8%A8+%D9%84%D9%84%D9%85%D9%86%D8%B0%D8%B1%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Kitab induk takhrij dan penilaian darjat hadis fadilat amal serta tarbawi dengan sistem isyarat "‘An" bagi hadis Maqbul dan "Ruwiya" bagi hadis Da’if.',
  },
];

export const SENARAI_5_KITAB_MUSTALAH: DarjatCatalogBook[] = SENARAI_KITAB_DARJAT.filter(
  (b) => b.rak_kumpulan === 'mustalah-al-hadith'
);

export const SENARAI_4_KITAB_TAKHRIJ: DarjatCatalogBook[] = SENARAI_KITAB_DARJAT.filter(
  (b) => b.rak_kumpulan === 'kitab-takhrij'
);
