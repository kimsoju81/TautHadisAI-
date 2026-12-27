export type SumberUtamaKitab = 'turath.io' | 'shamela.ws' | 'archive.org' | 'islamweb.net';

export interface MazhabCatalogBook {
  id: string;
  urutan: number;
  nama_arab: string;
  nama_melayu: string;
  pengarang: string;
  tahun_wafat: string;
  kategori: string;
  sub_kategori:
    | 'hanafi'
    | 'maliki'
    | 'syafii'
    | 'tokoh-syafii'
    | 'hanbali'
    | 'zaidiyyah'
    | 'salaf-lain';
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

export interface MazhabTocItem {
  id: string;
  tajuk: string;
  tajuk_melayu?: string;
  level: 1 | 2 | 3;
  jilid: number;
  muka_surat: number;
  section_id: string;
}

export interface MazhabPageSection {
  id: string;
  jilid: number;
  muka_surat: number;
  bab_id: string;
  tajuk: string;
  sub_tajuk?: string;
  tajuk_melayu?: string;
  teks_arab: string;
  nota_kaki?: string;
  terjemahan_melayu?: string;
  terjemahan_melayu_awal?: string;
  sumber_halaman?: string;
}

export interface MazhabBookJsonPayload {
  id: string;
  nama_arab: string;
  nama_melayu: string;
  pengarang: string;
  tahun_wafat: string;
  kategori: string;
  sumber_json: string;
  sumber_utama: SumberUtamaKitab;
  turath_id?: number | null;
  shamela_id?: number | null;
  pautan_sumber: {
    turath: string;
    shamela: string;
    archive: string;
    islamweb: string;
  };
  senarai_tajuk: MazhabTocItem[];
  halaman: MazhabPageSection[];
  // Backward compatibility fields for existing corpus tools
  title?: string;
  arabicTitle?: string;
  author?: string;
  indeksBab?: Array<{
    id: string;
    titleAr: string;
    titleMs: string;
    jilid: number;
    halamanMula: number;
    entryCount: number;
  }>;
  entries?: Array<{
    id: string;
    chapterId: string;
    chapterTitleAr: string;
    chapterTitleMs: string;
    topicAr?: string;
    topicMs?: string;
    arabicText: string;
    malayTranslation: string;
    footnotesAr?: string;
    jilid: number;
    halaman: number;
  }>;
}

export const MAZHAB_TO_KITAB_HADIS_REDIRECT: Record<string, string> = {
  'maliki-al-muwatta': 'malik',
  'syafii-musnad-al-syafii': 'syafii',
  'hanbali-musnad-ahmad': 'ahmad',
  'zaidiyyah-musnad-imam-zaid': 'zaid',
};

export const SENARAI_37_KITAB_MAZHAB: MazhabCatalogBook[] = [
  // 1-3: Mazhab Hanafi
  {
    id: 'hanafi-zahir-al-riwayah',
    urutan: 1,
    nama_arab: 'ظاهر الرواية (الأصل / المبسوط)',
    nama_melayu: 'Zahir al-Riwayah (Al-Asl / Al-Mabsut)',
    pengarang: 'Imam Muhammad bin al-Hasan al-Syaibani',
    tahun_wafat: '189H',
    kategori: 'Mazhab Hanafi',
    sub_kategori: 'hanafi',
    sumber_json: '/data/mazhab/hanafi-zahir-al-riwayah.json',
    sumber_utama: 'turath.io',
    turath_id: 14285,
    shamela_id: 14285,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/14285',
      shamela: 'https://shamela.ws/book/14285',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%A3%D8%B5%D9%84+%D9%84%D9%84%D8%B4%D9%8A%D8%A8%D8%A7%D9%86%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/content/1000/',
    },
    ringkasan: 'Himpunan enam kitab induk Zahir al-Riwayah dalam fiqah Mazhab Hanafi riwayat Imam al-Syaibani.',
  },
  {
    id: 'hanafi-al-kharaj-abu-yusuf',
    urutan: 2,
    nama_arab: 'كتاب الخراج لأبي يوسف',
    nama_melayu: 'Kitab al-Kharaj (Imam Abu Yusuf)',
    pengarang: 'Qadi al-Qudah Abu Yusuf Ya’qub bin Ibrahim',
    tahun_wafat: '182H',
    kategori: 'Mazhab Hanafi',
    sub_kategori: 'hanafi',
    sumber_json: '/data/mazhab/hanafi-al-kharaj-abu-yusuf.json',
    sumber_utama: 'turath.io',
    turath_id: 26333,
    shamela_id: 26333,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/26333',
      shamela: 'https://shamela.ws/book/26333',
      archive: 'https://archive.org/search?query=%D9%83%D8%AA%D8%A7%D8%A8+%D8%A7%D9%84%D8%AE%D8%B1%D8%A7%D8%AC+%D9%84%D8%A3%D8%A8%D9%8A+%D9%8A%D9%88%D8%B3%D9%81',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Kitab rujukan utama fiqah pentadbiran kewangan negara, cukai tanah (kharaj), zakat, dan siyasah syar’iyyah Hanafiyyah.',
  },
  {
    id: 'hanafi-fiqh-akbar-absath',
    urutan: 3,
    nama_arab: 'الفقه الأكبر والفقه الأبسط',
    nama_melayu: 'Al-Fiqh al-Akbar & Al-Fiqh al-Absath',
    pengarang: 'Imam Abu Hanifah Nu’man bin Thabit',
    tahun_wafat: '150H',
    kategori: 'Mazhab Hanafi',
    sub_kategori: 'hanafi',
    sumber_json: '/data/mazhab/hanafi-fiqh-akbar-absath.json',
    sumber_utama: 'turath.io',
    turath_id: 6388,
    shamela_id: 6388,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/6388',
      shamela: 'https://shamela.ws/book/6388',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%81%D9%82%D9%87+%D8%A7%D9%84%D8%A3%D9%83%D8%A8%D8%B1+%D9%84%D8%A3%D8%A8%D9%8A+%D8%AD%D9%86%D9%8A%D9%81%D8%A9',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Risalah asas usul al-din dan prinsip pegangan Imam Abu Hanifah dalam akidah serta usul hukum.',
  },

  // 4: Mazhab Maliki
  {
    id: 'maliki-al-mudawwanah-al-kubra',
    urutan: 4,
    nama_arab: 'المدونة الكبرى للإمام مالك',
    nama_melayu: 'Al-Mudawwanah al-Kubra',
    pengarang: 'Imam Sahnun bin Sa’id al-Tanukhi / Ibn al-Qasim',
    tahun_wafat: '240H',
    kategori: 'Mazhab Maliki',
    sub_kategori: 'maliki',
    sumber_json: '/data/mazhab/maliki-al-mudawwanah-al-kubra.json',
    sumber_utama: 'turath.io',
    turath_id: 587,
    shamela_id: 587,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/587',
      shamela: 'https://shamela.ws/book/587',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%85%D8%AF%D9%88%D9%86%D8%A9+%D8%A7%D9%84%D9%83%D8%A8%D8%B1%D9%89+%D8%B3%D8%AD%D9%86%D9%88%D9%86',
      islamweb: 'https://www.islamweb.net/ar/library/content/16/',
    },
    ringkasan: 'Ensiklopedia masalah furu’ fiqah Mazhab Maliki hasil riwayat Sahnun daripada Ibn al-Qasim daripada Imam Malik.',
  },

  // 5-6: Mazhab Syafi'i (Karya Imam al-Syafi'i)
  {
    id: 'syafii-kitab-al-umm',
    urutan: 5,
    nama_arab: 'كتاب الأم للإمام الشافعي',
    nama_melayu: 'Kitab al-Umm (Imam al-Syafi’i)',
    pengarang: 'Imam Muhammad bin Idris al-Syafi’i',
    tahun_wafat: '204H',
    kategori: "Mazhab Syafi'i",
    sub_kategori: 'syafii',
    sumber_json: '/data/mazhab/syafii-kitab-al-umm.json',
    sumber_utama: 'turath.io',
    turath_id: 1655,
    shamela_id: 1655,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/1655',
      shamela: 'https://shamela.ws/book/1655',
      archive: 'https://archive.org/search?query=%D9%83%D8%AA%D8%A7%D8%A8+%D8%A7%D9%84%D8%A3%D9%85+%D9%84%D9%84%D8%B4%D8%A7%D9%81%D8%B9%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/content/21/',
    },
    ringkasan: 'Ensiklopedia induk fiqah Mazhab Jadid Imam al-Syafi’i yang menghimpunkan dalil, istinbat, dan perbahasan khilaf.',
  },
  {
    id: 'syafii-al-risalah',
    urutan: 6,
    nama_arab: 'الرسالة في أصول الفقه',
    nama_melayu: 'Al-Risalah (Usul al-Fiqh Imam al-Syafi’i)',
    pengarang: 'Imam Muhammad bin Idris al-Syafi’i',
    tahun_wafat: '204H',
    kategori: "Mazhab Syafi'i",
    sub_kategori: 'syafii',
    sumber_json: '/data/mazhab/syafii-al-risalah.json',
    sumber_utama: 'turath.io',
    turath_id: 8180,
    shamela_id: 8180,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/8180',
      shamela: 'https://shamela.ws/book/8180',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D9%84%D8%A9+%D9%84%D9%84%D8%B4%D8%A7%D9%81%D8%B9%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Kitab sulung ilmu Usul al-Fiqh yang meletakkan kaedah bayan al-Quran, hujjah al-Sunnah, ijmak, dan qiyas.',
  },

  // 7-8: Mazhab Hanbali
  {
    id: 'hanbali-masail-imam-ahmad',
    urutan: 7,
    nama_arab: 'مسائل الإمام أحمد بن حنبل',
    nama_melayu: 'Masa’il Imam Ahmad bin Hanbal',
    pengarang: 'Abdullah bin Ahmad / Abu Daud / Ishaq bin Mansur al-Kawsaj',
    tahun_wafat: '290H',
    kategori: 'Mazhab Hanbali',
    sub_kategori: 'hanbali',
    sumber_json: '/data/mazhab/hanbali-masail-imam-ahmad.json',
    sumber_utama: 'turath.io',
    turath_id: 6105,
    shamela_id: 6105,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/6105',
      shamela: 'https://shamela.ws/book/6105',
      archive: 'https://archive.org/search?query=%D9%85%D8%B3%D8%A7%D8%A6%D9%84+%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85+%D8%A3%D8%AD%D9%85%D8%AF',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Koleksi jawapan fatwa dan riwayat hukum langsung daripada Imam Ahmad bin Hanbal melalui murid-murid utama beliau.',
  },
  {
    id: 'hanbali-al-mughni-ibn-qudamah',
    urutan: 8,
    nama_arab: 'المغني لابن قدامة المقدسي',
    nama_melayu: 'Al-Mughni (Imam Ibn Qudamah al-Maqdisi)',
    pengarang: 'Imam Muwaffaq al-Din Ibn Qudamah al-Maqdisi',
    tahun_wafat: '620H',
    kategori: 'Mazhab Hanbali',
    sub_kategori: 'hanbali',
    sumber_json: '/data/mazhab/hanbali-al-mughni-ibn-qudamah.json',
    sumber_utama: 'turath.io',
    turath_id: 8463,
    shamela_id: 8463,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/8463',
      shamela: 'https://shamela.ws/book/8463',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%85%D8%BA%D9%86%D9%8A+%D9%84%D8%A7%D8%A8%D9%86+%D9%82%D8%AF%D8%A7%D9%85%D8%A9',
      islamweb: 'https://www.islamweb.net/ar/library/content/15/',
    },
    ringkasan: 'Ensiklopedia agung fiqah Hanbali dan fiqah muqaran (perbandingan mazhab) syarah ke atas Mukhtasar al-Khiraqi.',
  },

  // 9: Mazhab Zaidiyyah
  {
    id: 'zaidiyyah-al-azhar',
    urutan: 9,
    nama_arab: 'كتاب الأزهار في فقه الأئمة الأطهار',
    nama_melayu: 'Kitab al-Azhar fi Fiqh al-A’immah al-Athar',
    pengarang: 'Imam Ahmad bin Yahya al-Murtada',
    tahun_wafat: '840H',
    kategori: 'Mazhab Zaidiyyah',
    sub_kategori: 'zaidiyyah',
    sumber_json: '/data/mazhab/zaidiyyah-al-azhar.json',
    sumber_utama: 'turath.io',
    turath_id: 7342,
    shamela_id: 7342,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/7342',
      shamela: 'https://shamela.ws/book/7342',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%A3%D8%B2%D9%87%D8%A7%D8%B1+%D9%81%D9%8A+%D9%81%D9%82%D9%87+%D8%A7%D9%84%D8%A3%D8%A6%D9%85%D8%A9+%D8%A7%D9%84%D8%A3%D8%B7%D9%87%D8%A7%D8%B1',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Matan muktamad fiqah Mazhab Zaidiyyah الهاديوية yang menjadi paksi syarahan Al-Ghaith al-Midrar dan Al-Bahr al-Zakhkhar.',
  },

  // 10-19: Mazhab Salaf & Ensiklopedia Fiqah Lain
  {
    id: 'zahiri-al-muhalla-al-ihkam-ibn-hazm',
    urutan: 10,
    nama_arab: 'المحلى بالآثار والإحكام لابن حزم',
    nama_melayu: 'Al-Muhalla bi al-Athar & Al-Ihkam (Imam Ibn Hazm)',
    pengarang: 'Imam Abu Muhammad Ali bin Ahmad Ibn Hazm al-Andalusi',
    tahun_wafat: '456H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/zahiri-al-muhalla-al-ihkam-ibn-hazm.json',
    sumber_utama: 'turath.io',
    turath_id: 767,
    shamela_id: 767,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/767',
      shamela: 'https://shamela.ws/book/767',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%85%D8%AD%D9%84%D9%89+%D8%A8%D8%A7%D9%84%D8%A2%D8%AB%D8%A7%D8%B1+%D8%A7%D8%A8%D9%86+%D8%AD%D8%B2%D9%85',
      islamweb: 'https://www.islamweb.net/ar/library/content/17/',
    },
    ringkasan: 'Ensiklopedia fiqah Mazhab Zahiri yang berhujah dengan zahir nas al-Quran, Sunnah sahihah, dan ijmak.',
  },
  {
    id: 'zahiri-ibtal-al-qiyas-khabar-al-wahid',
    urutan: 11,
    nama_arab: 'إبطال القياس والرأي والاستحسان وخبر الواحد (داود الظاهري)',
    nama_melayu: 'Ibtal al-Qiyas & Risalah Usul Daud al-Zahiri',
    pengarang: 'Imam Daud bin Ali al-Isfahani al-Zahiri / Ibn Hazm',
    tahun_wafat: '270H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/zahiri-ibtal-al-qiyas-khabar-al-wahid.json',
    sumber_utama: 'turath.io',
    turath_id: 10432,
    shamela_id: 10432,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/10432',
      shamela: 'https://shamela.ws/book/10432',
      archive: 'https://archive.org/search?query=%D9%85%D9%84%D8%AE%D8%B5+%D8%A5%D8%A8%D8%B7%D8%A7%D9%84+%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D8%B3+%D9%88%D8%A7%D9%84%D8%B1%D8%A3%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Perbahasan usul Mazhab Zahiri tentang kehujahan Khabar al-Wahid serta penolakan qiyas, ra’y, istihsan, dan taqlid.',
  },
  {
    id: 'awzai-as-sunan-al-masail',
    urutan: 12,
    nama_arab: 'السنن في الفقه والمسائل (فقه الإمام الأوزاعي)',
    nama_melayu: 'Al-Sunan fi al-Fiqh & Al-Masa’il (Imam al-Awza’i)',
    pengarang: 'Imam Abd al-Rahman bin Amr al-Awza’i',
    tahun_wafat: '157H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/awzai-as-sunan-al-masail.json',
    sumber_utama: 'turath.io',
    turath_id: 12515,
    shamela_id: 12515,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/12515',
      shamela: 'https://shamela.ws/book/12515',
      archive: 'https://archive.org/search?query=%D9%81%D9%82%D9%87+%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85+%D8%A7%D9%84%D8%A3%D9%88%D8%B2%D8%A7%D8%B9%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Himpunan sunnah, fatwa, dan masalah fiqah Imam ahli Syam, Abd al-Rahman al-Awza’i.',
  },
  {
    id: 'awzai-as-siyar',
    urutan: 13,
    nama_arab: 'كتاب السير للأوزاعي (الرد على سير الأوزاعي)',
    nama_melayu: 'Kitab al-Siyar (Imam al-Awza’i)',
    pengarang: 'Imam Abd al-Rahman bin Amr al-Awza’i (Diriwayatkan dalam Al-Umm)',
    tahun_wafat: '157H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/awzai-as-siyar.json',
    sumber_utama: 'turath.io',
    turath_id: 7225,
    shamela_id: 7225,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/7225',
      shamela: 'https://shamela.ws/book/7225',
      archive: 'https://archive.org/search?query=%D8%B3%D9%8A%D8%B1+%D8%A7%D9%84%D8%A3%D9%88%D8%B2%D8%A7%D8%B9%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/content/21/',
    },
    ringkasan: 'Teks Siyar al-Awza’i berkaitan fiqah jihad, perjanjian damai, ghanimah, dan hubungan antarabangsa yang terpelihara dalam Jilid 7 Kitab al-Umm.',
  },
  {
    id: 'thawri-al-jami-al-kabir-saghir',
    urutan: 14,
    nama_arab: 'الجامع الكبير والجامع الصغير (فقه سفيان الثوري)',
    nama_melayu: 'Al-Jami’ al-Kabir & Al-Jami’ al-Saghir (Imam Sufyan al-Thawri)',
    pengarang: 'Imam Abu Abdillah Sufyan bin Sa’id al-Thawri',
    tahun_wafat: '161H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/thawri-al-jami-al-kabir-saghir.json',
    sumber_utama: 'turath.io',
    turath_id: 26548,
    shamela_id: 26548,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/26548',
      shamela: 'https://shamela.ws/book/26548',
      archive: 'https://archive.org/search?query=%D9%85%D9%88%D8%B3%D9%88%D8%B9%D8%A9+%D9%81%D9%82%D9%87+%D8%B3%D9%81%D9%8A%D8%A7%D9%86+%D8%A7%D9%84%D8%AB%D9%88%D8%B1%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Warisan fiqah dan hadis hukum Imam Sufyan al-Thawri daripada Al-Jami’ al-Kabir, Al-Jami’ al-Saghir, dan Musannaf.',
  },
  {
    id: 'thawri-kitab-al-faraid',
    urutan: 15,
    nama_arab: 'كتاب الفرائض لسفيان الثوري',
    nama_melayu: 'Kitab al-Fara’id (Imam Sufyan al-Thawri)',
    pengarang: 'Imam Abu Abdillah Sufyan bin Sa’id al-Thawri',
    tahun_wafat: '161H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/thawri-kitab-al-faraid.json',
    sumber_utama: 'turath.io',
    turath_id: 26488,
    shamela_id: 26488,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/26488',
      shamela: 'https://shamela.ws/book/26488',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%81%D8%B1%D8%A7%D8%A6%D8%B6+%D9%84%D8%B3%D9%81%D9%8A%D8%A7%D9%86+%D8%A7%D9%84%D8%AB%D9%88%D8%B1%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Risalah klasik ilmu pusaka (fara’id), pembahagian ashab al-furud, asabah, dan masalah jadd bersama saudara menurut Imam Sufyan al-Thawri.',
  },
  {
    id: 'laythi-risalah-al-laith-ila-malik',
    urutan: 16,
    nama_arab: 'رسالة الليث بن سعد إلى الإمام مالك',
    nama_melayu: 'Risalah Imam al-Laith bin Sa’d kepada Imam Malik',
    pengarang: 'Imam Abu al-Harith al-Laith bin Sa’d al-Fahmi al-Misri',
    tahun_wafat: '175H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/laythi-risalah-al-laith-ila-malik.json',
    sumber_utama: 'turath.io',
    turath_id: 11496,
    turath_start_page: 640,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/11496',
      shamela: 'https://shamela.ws/book/11496',
      archive: 'https://archive.org/search?query=%D8%B1%D8%B3%D8%A7%D9%84%D8%A9+%D8%A7%D9%84%D9%84%D9%8A%D8%AB+%D8%A8%D9%86+%D8%B3%D8%B9%D8%AF+%D8%A5%D9%84%D9%89+%D9%85%D8%A7%D9%84%D9%83',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Dokumen bersejarah dialog usul fiqah antara Imam Mesir al-Laith bin Sa’d dengan Imam Madinah Malik bin Anas mengenai Ijmak Ahli Madinah.',
  },
  {
    id: 'laythi-fatwa-riwayat-kutub-sittah',
    urutan: 17,
    nama_arab: 'فتاوى وروايات الليث بن سعد في الكتب الستة',
    nama_melayu: 'Fatwa & Riwayat Imam al-Laith bin Sa’d dalam Kutub Sittah',
    pengarang: 'Imam al-Laith bin Sa’d al-Misri',
    tahun_wafat: '175H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/laythi-fatwa-riwayat-kutub-sittah.json',
    sumber_utama: 'turath.io',
    turath_id: 30287,
    shamela_id: 30287,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/30287',
      shamela: 'https://shamela.ws/book/30287',
      archive: 'https://archive.org/search?query=%D9%81%D9%82%D9%87+%D8%A7%D9%84%D9%84%D9%8A%D8%AB+%D8%A8%D9%86+%D8%B3%D8%B9%D8%AF',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Himpunan sanad emas dan fatwa fiqah Imam al-Laith bin Sa’d yang diriwayatkan dalam Sahih al-Bukhari, Sahih Muslim, dan Sunan Empat.',
  },
  {
    id: 'nakhai-athar-fatwa-musannaf',
    urutan: 18,
    nama_arab: 'آثار وفتاوى إبراهيم النخعي في المصنفات',
    nama_melayu: 'Athar & Fatwa Ibrahim al-Nakha’i dalam al-Musannafat',
    pengarang: 'Imam Ibrahim bin Yazid al-Nakha’i al-Kufi (Diriwayatkan dalam Musannaf Ibn Abi Syaibah & Abd al-Razzaq)',
    tahun_wafat: '96H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/nakhai-athar-fatwa-musannaf.json',
    sumber_utama: 'turath.io',
    turath_id: 84,
    shamela_id: 84,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/84',
      shamela: 'https://shamela.ws/book/84',
      archive: 'https://archive.org/search?query=%D9%81%D9%82%D9%87+%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85+%D8%A7%D9%84%D9%86%D8%AE%D8%B9%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/content/10/',
    },
    ringkasan: 'Athar dan keputusan fiqah faqih Madrasah Kufah, Ibrahim al-Nakha’i, yang menjadi mata rantai daripada Ibn Mas’ud kepada Hammad dan Abu Hanifah.',
  },
  {
    id: 'lain-al-fiqh-al-islami-wa-adillatuhu',
    urutan: 19,
    nama_arab: 'الفقه الإسلامي وأدلته للزحيلي',
    nama_melayu: 'Al-Fiqh al-Islami wa Adillatuhu (Syeikh Wahbah al-Zuhaili)',
    pengarang: 'Prof. Dr. Wahbah bin Mustafa al-Zuhaili',
    tahun_wafat: '1436H',
    kategori: 'Mazhab Salaf & Lain',
    sub_kategori: 'salaf-lain',
    sumber_json: '/data/mazhab/lain-al-fiqh-al-islami-wa-adillatuhu.json',
    sumber_utama: 'turath.io',
    turath_id: 384,
    shamela_id: 384,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/384',
      shamela: 'https://shamela.ws/book/384',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%81%D9%82%D9%87+%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A+%D9%88%D8%A3%D8%AF%D9%84%D8%AA%D9%87+%D8%A7%D9%84%D8%B2%D8%AD%D9%8A%D9%84%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Ensiklopedia komprehensif perbandingan lapan mazhab fiqah berserta dalil al-Quran, Sunnah, dan aplikasi muamalat kontemporari.',
  },

  // 20-33: 14 Kitab Tokoh-Tokoh Mazhab Syafi'i
  {
    id: 'syafii-tokoh-mukhtasar-muzani',
    urutan: 20,
    nama_arab: 'مختصر المزني في فروع الشافعية',
    nama_melayu: 'Mukhtasar al-Muzani (Imam al-Muzani)',
    pengarang: 'Imam Abu Ibrahim Isma’il bin Yahya al-Muzani',
    tahun_wafat: '264H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-mukhtasar-muzani.json',
    sumber_utama: 'turath.io',
    turath_id: 914,
    shamela_id: 1655,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/914',
      shamela: 'https://shamela.ws/book/1655/2569',
      archive: 'https://archive.org/search?query=%D9%85%D8%AE%D8%AA%D8%B5%D8%B1+%D8%A7%D9%84%D9%85%D8%B2%D9%86%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/content/21/',
    },
    ringkasan: 'Ringkasan sulung fiqah Imam al-Syafi’i oleh murid kanan beliau Imam al-Muzani yang menjadi asas seluruh matan Syafi’iyyah.',
  },
  {
    id: 'syafii-tokoh-nihayah-matlab',
    urutan: 21,
    nama_arab: 'نهاية المطلب في دراية المذهب',
    nama_melayu: 'Nihayah al-Matlab fi Dirayah al-Mazhab (Imam al-Haramain al-Juwaini)',
    pengarang: 'Imam al-Haramain Abu al-Ma’ali Abd al-Malik al-Juwaini',
    tahun_wafat: '478H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-nihayah-matlab.json',
    sumber_utama: 'turath.io',
    turath_id: 9851,
    shamela_id: 9851,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/9851',
      shamela: 'https://shamela.ws/book/9851',
      archive: 'https://archive.org/search?query=%D9%86%D9%87%D8%A7%D9%8A%D8%A9+%D8%A7%D9%84%D9%85%D8%B7%D9%84%D8%A8+%D9%81%D9%8A+%D8%AF%D8%B1%D8%A7%D9%8A%D8%A9+%D8%A7%D9%84%D9%85%D8%B0%D9%87%D8%A8',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Syarahan raksasa ke atas Mukhtasar al-Muzani yang menyatukan Tariqah Khurasan dan Tariqah Iraq dalam Mazhab Syafi’i.',
  },
  {
    id: 'syafii-tokoh-al-waraqat',
    urutan: 22,
    nama_arab: 'متن الورقات وشرح الورقات في أصول الفقه',
    nama_melayu: 'Al-Waraqat fi Usul al-Fiqh (Imam al-Juwaini / Al-Mahalli)',
    pengarang: 'Imam al-Haramain al-Juwaini & Imam Jalaluddin al-Mahalli',
    tahun_wafat: '478H / 864H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-al-waraqat.json',
    sumber_utama: 'turath.io',
    turath_id: 21547,
    shamela_id: 21547,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/21547',
      shamela: 'https://shamela.ws/book/21547',
      archive: 'https://archive.org/search?query=%D8%B4%D8%B1%D8%AD+%D8%A7%D9%84%D9%88%D8%B1%D9%82%D8%A7%D8%AA+%D9%81%D9%8A+%D8%A3%D8%B5%D9%88%D9%84+%D8%A7%D9%84%D9%81%D9%82%D9%87',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Matan pengantar paling masyhur dalam ilmu Usul al-Fiqh Syafi’iyyah merangkumi hukum taklifi, wad’i, lafaz am-khas, nasakh, ijmak, dan qiyas.',
  },
  {
    id: 'syafii-tokoh-al-muhadzzab',
    urutan: 23,
    nama_arab: 'المهذب في فقه الإمام الشافعي',
    nama_melayu: 'Al-Muhadzzab fi Fiqh al-Imam al-Syafi’i (Imam al-Syirazi)',
    pengarang: 'Imam Abu Ishaq Ibrahim bin Ali al-Syirazi',
    tahun_wafat: '476H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-al-muhadzzab.json',
    sumber_utama: 'turath.io',
    turath_id: 11813,
    shamela_id: 11813,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/11813',
      shamela: 'https://shamela.ws/book/11813',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%85%D9%87%D8%B0%D8%A8+%D9%81%D9%8A+%D9%81%D9%82%D9%87+%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85+%D8%A7%D9%84%D8%B4%D8%A7%D9%81%D8%B9%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/content/29/',
    },
    ringkasan: 'Tunggak utama Tariqah al-Iraqiyyin dalam Mazhab Syafi’i yang membentangkan hukum berserta dalil dan illah.',
  },
  {
    id: 'syafii-tokoh-al-tanbih',
    urutan: 24,
    nama_arab: 'التنبيه في الفقه الشافعي',
    nama_melayu: 'Al-Tanbih fi al-Fiqh al-Syafi’i (Imam al-Syirazi)',
    pengarang: 'Imam Abu Ishaq Ibrahim bin Ali al-Syirazi',
    tahun_wafat: '476H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-al-tanbih.json',
    sumber_utama: 'turath.io',
    turath_id: 7589,
    shamela_id: 9637,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/7589',
      shamela: 'https://shamela.ws/book/9637',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%AA%D9%86%D8%A8%D9%8A%D9%87+%D9%81%D9%8A+%D8%A7%D9%84%D9%81%D9%82%D9%87+%D8%A7%D9%84%D8%B4%D8%A7%D9%81%D8%B9%D9%8A+%D9%84%D9%84%D8%B4%D9%8A%D8%B1%D8%A7%D8%B2%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Salah satu daripada lima matan paling muktamad dalam tradisi pengajian Mazhab Syafi’i klasik.',
  },
  {
    id: 'syafii-tokoh-al-wasit-wajiz',
    urutan: 25,
    nama_arab: 'الوسيط في المذهب والوجيز (الإمام الغزالي)',
    nama_melayu: 'Al-Wasit fi al-Mazhab & Al-Wajiz (Imam al-Ghazali)',
    pengarang: 'Hujjatul Islam Abu Hamid Muhammad bin Muhammad al-Ghazali',
    tahun_wafat: '505H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-al-wasit-wajiz.json',
    sumber_utama: 'turath.io',
    turath_id: 6128,
    shamela_id: 21588,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/6128',
      shamela: 'https://shamela.ws/book/21588',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%88%D8%B3%D9%8A%D8%B7+%D9%81%D9%8A+%D8%A7%D9%84%D9%85%D8%B0%D9%87%D8%A8+%D9%84%D9%84%D8%BA%D8%B2%D8%A7%D9%84%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Rangkaian ringkasan bersistem (Al-Basit, Al-Wasit, Al-Wajiz) oleh Imam al-Ghazali yang menjadi paksi tahqiq Imam al-Rafi’i dan al-Nawawi.',
  },
  {
    id: 'syafii-tokoh-al-mustasfa',
    urutan: 26,
    nama_arab: 'المستصفى من علم الأصول',
    nama_melayu: 'Al-Mustasfa min ’Ilm al-Usul (Imam al-Ghazali)',
    pengarang: 'Hujjatul Islam Abu Hamid Muhammad bin Muhammad al-Ghazali',
    tahun_wafat: '505H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-al-mustasfa.json',
    sumber_utama: 'turath.io',
    turath_id: 5459,
    shamela_id: 5624,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/5459',
      shamela: 'https://shamela.ws/book/5624',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%B5%D9%81%D9%89+%D9%85%D9%86+%D8%B9%D9%84%D9%85+%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D9%84+%D8%A7%D9%84%D8%BA%D8%B2%D8%A7%D9%84%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Salah satu daripada empat tonggak agung ilmu Usul al-Fiqh yang menyusun qutub hukum, adillah, istithmar, dan mujtahid.',
  },
  {
    id: 'syafii-tokoh-fath-al-aziz',
    urutan: 27,
    nama_arab: 'فتح العزيز بشرح الوجيز (الشرح الكبير للرافعي)',
    nama_melayu: 'Fath al-’Aziz bi Syarh al-Wajiz / Al-Syarh al-Kabir (Imam al-Rafi’i)',
    pengarang: 'Imam Abu al-Qasim Abd al-Karim bin Muhammad al-Rafi’i al-Qazwini',
    tahun_wafat: '623H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-fath-al-aziz.json',
    sumber_utama: 'turath.io',
    turath_id: 13577,
    shamela_id: 21592,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/13577',
      shamela: 'https://shamela.ws/book/21592',
      archive: 'https://archive.org/search?query=%D9%81%D8%AA%D8%AD+%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2+%D8%A8%D8%B4%D8%B1%D8%AD+%D8%A7%D9%84%D9%88%D8%AC%D9%8A%D8%B2+%D8%A7%D9%84%D8%B1%D8%A7%D9%81%D8%B9%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Karya tahqiq pertama Mazhab Syafi’i oleh Syeikh al-Mazhab Imam al-Rafi’i yang diringkaskan oleh Imam al-Nawawi dalam Rawdah al-Talibin.',
  },
  {
    id: 'syafii-tokoh-minhaj-talibin',
    urutan: 28,
    nama_arab: 'منهاج الطالبين وعمدة المفتين',
    nama_melayu: 'Minhaj al-Talibin wa ’Umdah al-Muftin (Imam al-Nawawi)',
    pengarang: 'Imam Muhyiddin Abu Zakariyya Yahya bin Syaraf al-Nawawi',
    tahun_wafat: '676H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-minhaj-talibin.json',
    sumber_utama: 'turath.io',
    turath_id: 12096,
    shamela_id: 12096,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/12096',
      shamela: 'https://shamela.ws/book/12096',
      archive: 'https://archive.org/search?query=%D9%85%D9%86%D9%87%D8%A7%D8%AC+%D8%A7%D9%84%D8%B7%D8%A7%D9%84%D8%A8%D9%8A%D9%86+%D9%84%D9%84%D9%86%D9%88%D9%88%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Matan fatwa paling muktamad dalam Mazhab Syafi’i yang memperincikan istilah tarjih (al-Azhar, al-Masyhur, al-Asahh, al-Sahih).',
  },
  {
    id: 'syafii-tokoh-al-majmu',
    urutan: 29,
    nama_arab: 'المجموع شرح المهذب',
    nama_melayu: 'Al-Majmu’ Syarh al-Muhadzzab (Imam al-Nawawi)',
    pengarang: 'Imam Muhyiddin Abu Zakariyya Yahya bin Syaraf al-Nawawi',
    tahun_wafat: '676H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-al-majmu.json',
    sumber_utama: 'turath.io',
    turath_id: 2186,
    shamela_id: 2186,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/2186',
      shamela: 'https://shamela.ws/book/2186',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D9%85%D8%AC%D9%85%D9%88%D8%B9+%D8%B4%D8%B1%D8%AD+%D8%A7%D9%84%D9%85%D9%87%D8%B0%D8%A8+%D9%84%D9%84%D9%86%D9%88%D9%88%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/content/14/',
    },
    ringkasan: 'Ensiklopedia teragung fiqah perbandingan Syafi’iyyah dan tahqiq hadis hukum syarah kepada Al-Muhadzzab oleh Imam al-Nawawi (9 Jilid penuh).',
  },
  {
    id: 'syafii-tokoh-rawdah-al-talibin',
    urutan: 30,
    nama_arab: 'روضة الطالبين وعمدة المفتين',
    nama_melayu: 'Rawdah al-Talibin (Imam al-Nawawi)',
    pengarang: 'Imam Muhyiddin Abu Zakariyya Yahya bin Syaraf al-Nawawi',
    tahun_wafat: '676H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-rawdah-al-talibin.json',
    sumber_utama: 'turath.io',
    turath_id: 499,
    shamela_id: 499,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/499',
      shamela: 'https://shamela.ws/book/499',
      archive: 'https://archive.org/search?query=%D8%B1%D9%88%D8%B6%D8%A9+%D8%A7%D9%84%D8%B7%D8%A7%D9%84%D8%A8%D9%8A%D9%86+%D9%84%D9%84%D9%86%D9%88%D9%88%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Ringkasan dan tarjih muktamad kepada Al-Syarh al-Kabir (Fath al-‘Aziz) karya Imam al-Rafi’i oleh Imam al-Nawawi (12 Jilid penuh).',
  },
  {
    id: 'syafii-tokoh-tuhfah-muhtaj',
    urutan: 31,
    nama_arab: 'تحفة المحتاج في شرح المنهاج',
    nama_melayu: 'Tuhfah al-Muhtaj bi Syarh al-Minhaj (Imam Ibn Hajar al-Haitami)',
    pengarang: 'Imam Syihabuddin Ahmad bin Muhammad Ibn Hajar al-Haitami',
    tahun_wafat: '974H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-tuhfah-muhtaj.json',
    sumber_utama: 'turath.io',
    turath_id: 9059,
    shamela_id: 9059,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/9059',
      shamela: 'https://shamela.ws/book/9059',
      archive: 'https://archive.org/search?query=%D8%AA%D8%AD%D9%81%D8%A9+%D8%A7%D9%84%D9%85%D8%AD%D8%AA%D8%A7%D8%AC+%D9%81%D9%8A+%D8%B4%D8%B1%D8%AD+%D8%A7%D9%84%D9%85%D9%86%D9%87%D8%A7%D8%AC',
      islamweb: 'https://www.islamweb.net/ar/library/content/20/',
    },
    ringkasan: 'Rujukan fatwa muktamad muta’akhkhirin Syafi’iyyah (aliran Hijaz, Hadramaut, dan Nusantara) syarah ke atas Minhaj al-Talibin.',
  },
  {
    id: 'syafii-tokoh-nihayah-muhtaj',
    urutan: 32,
    nama_arab: 'نهاية المحتاج إلى شرح المنهاج',
    nama_melayu: 'Nihayah al-Muhtaj ila Syarh al-Minhaj (Imam Syamsuddin al-Ramli)',
    pengarang: 'Imam Syamsuddin Muhammad bin Abi al-Abbas Ahmad al-Ramli (Al-Syafi’i al-Saghir)',
    tahun_wafat: '1004H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-nihayah-muhtaj.json',
    sumber_utama: 'turath.io',
    turath_id: 3565,
    shamela_id: 3565,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/3565',
      shamela: 'https://shamela.ws/book/3565',
      archive: 'https://archive.org/search?query=%D9%86%D9%87%D8%A7%D9%8A%D8%A9+%D8%A7%D9%84%D9%85%D8%AD%D8%AA%D8%A7%D8%AC+%D8%A5%D9%84%D9%89+%D8%B4%D8%B1%D8%AD+%D8%A7%D9%84%D9%85%D9%86%D9%87%D8%A7%D8%AC',
      islamweb: 'https://www.islamweb.net/ar/library/content/25/',
    },
    ringkasan: 'Paksi fatwa muta’akhkhirin Syafi’iyyah aliran Mesir oleh Imam al-Ramli bergandingan dengan Tuhfah al-Muhtaj.',
  },
  {
    id: 'syafii-tokoh-mughni-muhtaj',
    urutan: 33,
    nama_arab: 'مغني المحتاج إلى معرفة معاني ألفاظ المنهاج',
    nama_melayu: 'Mughni al-Muhtaj (Imam al-Khatib al-Syirbini)',
    pengarang: 'Imam Syamsuddin Muhammad bin Ahmad al-Khatib al-Syirbini',
    tahun_wafat: '977H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-mughni-muhtaj.json',
    sumber_utama: 'turath.io',
    turath_id: 11444,
    shamela_id: 11444,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/11444',
      shamela: 'https://shamela.ws/book/11444',
      archive: 'https://archive.org/search?query=%D9%85%D8%BA%D9%86%D9%8A+%D8%A7%D9%84%D9%85%D8%AD%D8%AA%D8%A7%D8%AC+%D8%A7%D9%84%D8%AE%D8%B7%D9%8A%D8%A8+%D8%A7%D9%84%D8%B4%D8%B1%D8%A8%D9%8A%D9%86%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/content/19/',
    },
    ringkasan: 'Syarah Minhaj al-Talibin yang paling jelas bahasanya, teratur pembahagian hukumnya, dan kaya dengan dalil.',
  },
  {
    id: 'syafii-tokoh-fath-al-muin',
    urutan: 34,
    nama_arab: 'فتح المعين بشرح قرة العين بمهمات الدين (وإعانة الطالبين)',
    nama_melayu: 'Fath al-Mu’in bi Syarh Qurrah al-’Ain (Syeikh Zainuddin al-Malibari)',
    pengarang: 'Syeikh Zainuddin Ahmad bin Abd al-Aziz al-Malibari & Sayyid al-Bakri Syata',
    tahun_wafat: '987H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-fath-al-muin.json',
    sumber_utama: 'turath.io',
    turath_id: 963,
    shamela_id: 963,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/963',
      shamela: 'https://shamela.ws/book/963',
      archive: 'https://archive.org/search?query=%D9%81%D8%AA%D8%AD+%D8%A7%D9%84%D9%85%D8%B9%D9%8A%D9%86+%D8%A8%D8%B4%D8%B1%D8%AD+%D9%82%D8%B1%D8%A9+%D8%A7%D9%84%D8%B9%D9%8A%D9%86',
      islamweb: 'https://www.islamweb.net/ar/library/content/23/',
    },
    ringkasan: 'Kitab fiqah amali Syafi’iyyah paling berpengaruh di Alam Melayu dan Nusantara berserta hasyiah I’anah al-Talibin.',
  },
  {
    id: 'syafii-tokoh-bulughul-maram',
    urutan: 35,
    nama_arab: 'بلوغ المرام من أدلة الأحكام',
    nama_melayu: 'Bulughul Maram min Adillah al-Ahkam (Al-Hafiz Ibn Hajar al-’Asqalani)',
    pengarang: 'Al-Hafiz Syihabuddin Ahmad bin Ali Ibn Hajar al-’Asqalani',
    tahun_wafat: '852H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-bulughul-maram.json',
    sumber_utama: 'turath.io',
    turath_id: 17757,
    shamela_id: 17757,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/17757',
      shamela: 'https://shamela.ws/book/17757',
      archive: 'https://archive.org/details/bulughul-maram-terjemah',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Himpunan utama hadis-hadis hukum fiqah mengikut susunan bab Taharah hingga Adab yang menjadi teks teras istinbat dalil Mazhab Syafi’i dan fiqah perbandingan.',
  },
  {
    id: 'syafii-tokoh-riyadhus-shalihin',
    urutan: 36,
    nama_arab: 'رياض الصالحين من كلام سيد المرسلين',
    nama_melayu: 'Riyadhus Shalihin (Imam al-Nawawi)',
    pengarang: 'Imam Muhyiddin Abu Zakariyya Yahya bin Syaraf al-Nawawi',
    tahun_wafat: '676H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-riyadhus-shalihin.json',
    sumber_utama: 'turath.io',
    turath_id: 2348,
    shamela_id: 2348,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/2348',
      shamela: 'https://shamela.ws/book/2348',
      archive: 'https://archive.org/details/riyadhus-shalihin-buku-2-imam-nawawi',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Kitab induk tazkiyah, akhlak, ibadah, doa, dan amalan soleh bersumberkan Al-Quran dan hadis sahih susunan Imam al-Nawawi.',
  },
  {
    id: 'syafii-tokoh-al-tahzib',
    urutan: 37,
    nama_arab: 'التهذيب في فقه الإمام الشافعي',
    nama_melayu: 'al-Tahzib fi Fiqh al-Imam al-Syafi’i (Imam al-Baghawi)',
    pengarang: 'Imam Muhyi al-Sunnah Abu Muhammad al-Husain bin Mas’ud al-Baghawi',
    tahun_wafat: '516H',
    kategori: "Tokoh Mazhab Syafi'i",
    sub_kategori: 'tokoh-syafii',
    sumber_json: '/data/mazhab/syafii-tokoh-al-tahzib.json',
    sumber_utama: 'turath.io',
    turath_id: 17885,
    shamela_id: 17885,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/17885',
      shamela: 'https://shamela.ws/book/17885',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%AA%D9%87%D8%B0%D9%8A%D8%A8+%D9%81%D9%8A+%D9%81%D9%82%D9%87+%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85+%D8%A7%D9%84%D8%B4%D8%A7%D9%81%D8%B9%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan: 'Karya fiqah Syafi’iyyah klasik 8 jilid oleh Imam al-Baghawi yang menjadi rujukan utama Imam al-Rafi’i dan Imam al-Nawawi dalam al-Syarh al-Kabir serta Rawdah al-Talibin.',
  },
];

export const SENARAI_33_KITAB_MAZHAB = SENARAI_37_KITAB_MAZHAB;

export const KATEGORI_FILTER_MAZHAB: Array<{
  id: 'all' | MazhabCatalogBook['sub_kategori'];
  label: string;
}> = [
  { id: 'all', label: 'Semua Kitab (37)' },
  { id: 'hanafi', label: 'Mazhab Hanafi (3)' },
  { id: 'maliki', label: 'Mazhab Maliki (1)' },
  { id: 'syafii', label: "Imam al-Syafi'i (2)" },
  { id: 'tokoh-syafii', label: "Tokoh Syafi'iyyah (18)" },
  { id: 'hanbali', label: 'Mazhab Hanbali (2)' },
  { id: 'zaidiyyah', label: 'Mazhab Zaidiyyah (1)' },
  { id: 'salaf-lain', label: 'Mazhab Salaf & Lain (10)' },
];
