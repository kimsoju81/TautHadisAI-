import type {
  MazhabBookJsonPayload,
  MazhabPageSection,
  MazhabTocItem,
  SumberUtamaKitab,
} from './mazhabBookCatalog';

export type TafsirBookJsonPayload = MazhabBookJsonPayload;
export type TafsirPageSection = MazhabPageSection;
export type TafsirTocItem = MazhabTocItem;

export interface TafsirCatalogBook {
  id: string;
  urutan: number;
  nama_arab: string;
  nama_melayu: string;
  pengarang: string;
  tahun_wafat: string;
  kategori: string;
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

export const SENARAI_5_KITAB_TAFSIR: TafsirCatalogBook[] = [
  {
    id: 'tafsir-ibn-kathir',
    urutan: 1,
    nama_arab: 'تفسير القرآن العظيم لابن كثير',
    nama_melayu: "Tafsir al-Qur'an al-'Azim (Tafsir Ibn Kathir)",
    pengarang: "Al-Hafiz Abu al-Fida' Isma'il bin 'Umar Ibn Kathir al-Dimasyqi",
    tahun_wafat: '774H',
    kategori: "Tafsir bi al-Ma'thur",
    sumber_json: '/data/tafsir/tafsir-ibn-kathir.json',
    sumber_utama: 'turath.io',
    turath_id: 8473,
    shamela_id: 8473,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/8473',
      shamela: 'https://shamela.ws/book/8473',
      archive: 'https://archive.org/search?query=%D8%AA%D9%81%D8%B3%D9%8A%D8%B1+%D8%A7%D8%A8%D9%86+%D9%83%D8%AB%D9%8A%D8%B1',
      islamweb: 'https://www.islamweb.net/ar/library/content/49/',
    },
    ringkasan:
      'Kitab tafsir bi al-ma’thur paling muktamad yang mentafsirkan Al-Quran dengan Al-Quran, Sunnah sahihah, athar Sahabat dan Tabi’in berserta kritikan sanad riwayat.',
  },
  {
    id: 'tafsir-al-jalalayn',
    urutan: 2,
    nama_arab: 'تفسير الجلالين (للمحلي والسيوطي)',
    nama_melayu: 'Tafsir al-Jalalayn (Imam al-Mahalli & Imam al-Suyuti)',
    pengarang: 'Imam Jalaluddin al-Mahalli & Imam Jalaluddin al-Suyuti',
    tahun_wafat: '864H / 911H',
    kategori: 'Tafsir Lughawi & Ringkas',
    sumber_json: '/data/tafsir/tafsir-al-jalalayn.json',
    sumber_utama: 'turath.io',
    turath_id: 12876,
    shamela_id: 22866,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/12876',
      shamela: 'https://shamela.ws/book/22866',
      archive: 'https://archive.org/search?query=%D8%AA%D9%81%D8%B3%D9%8A%D8%B1+%D8%A7%D9%84%D8%AC%D9%84%D8%A7%D9%84%D9%8A%D9%86',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Tafsir ringkas paling masyhur di dunia Islam dan pengajian pondok Nusantara yang menghuraikan makna mufradat, i’rab, qira’at, dan asbab al-nuzul secara padat.',
  },
  {
    id: 'tafsir-al-tabari',
    urutan: 3,
    nama_arab: 'جامع البيان عن تأويل آي القرآن (تفسير الطبري)',
    nama_melayu: "Jami' al-Bayan fi Ta'wil al-Qur'an (Tafsir al-Tabari)",
    pengarang: "Imam Abu Ja'far Muhammad bin Jarir al-Tabari",
    tahun_wafat: '310H',
    kategori: "Tafsir bi al-Ma'thur Induk",
    sumber_json: '/data/tafsir/tafsir-al-tabari.json',
    sumber_utama: 'turath.io',
    turath_id: 43,
    shamela_id: 43,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/43',
      shamela: 'https://shamela.ws/book/43',
      archive: 'https://archive.org/search?query=%D8%AA%D9%81%D8%B3%D9%8A%D8%B1+%D8%A7%D9%84%D8%B7%D8%A8%D8%B1%D9%8A+%D8%AC%D8%A7%D9%85%D8%B9+%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86',
      islamweb: 'https://www.islamweb.net/ar/library/content/50/',
    },
    ringkasan:
      'Syaikh al-Mufassirin: ensiklopedia induk tafsir bi al-ma’thur terawal yang menghimpunkan riwayat bersanad daripada Sahabat dan Tabi’in berserta tarjih lughawi dan qira’at.',
  },
  {
    id: 'tafsir-al-munir-zuhayli',
    urutan: 4,
    nama_arab: 'التفسير المنير في العقيدة والشريعة والمنهج',
    nama_melayu: 'Al-Tafsir al-Munir (Prof. Dr. Wahbah al-Zuhaili)',
    pengarang: 'Prof. Dr. Wahbah bin Mustafa al-Zuhaili',
    tahun_wafat: '1436H',
    kategori: 'Tafsir Fiqhi & Kontemporari',
    sumber_json: '/data/tafsir/tafsir-al-munir-zuhayli.json',
    sumber_utama: 'turath.io',
    turath_id: 22915,
    shamela_id: 22894,
    pautan_sumber: {
      turath: 'https://app.turath.io/book/22915',
      shamela: 'https://shamela.ws',
      archive: 'https://archive.org/search?query=%D8%A7%D9%84%D8%AA%D9%81%D8%B3%D9%8A%D8%B1+%D8%A7%D9%84%D9%85%D9%86%D9%8A%D8%B1+%D9%88%D9%87%D8%A8%D8%A9+%D8%A7%D9%84%D8%B2%D8%AD%D9%8A%D9%84%D9%8A',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Tafsir komprehensif moden yang menggabungkan tafsir bi al-ma’thur dan bi al-ra’y al-mahmud merangkumi munasabah ayat, asbab al-nuzul, balaghah, dan fiqh al-hayah wa al-ahkam.',
  },
  {
    id: 'tafsir-al-azhar-hamka',
    urutan: 5,
    nama_arab: 'تفسير الأزهر (للشيخ عبد الملك كريم أمر الله - حمكا)',
    nama_melayu: 'Tafsir al-Azhar (Buya Prof. Dr. HAMKA)',
    pengarang: 'Prof. Dr. Haji Abdul Malik Karim Amrullah (Buya HAMKA)',
    tahun_wafat: '1401H / 1981M',
    kategori: 'Tafsir Adabi Ijtima’i Nusantara',
    sumber_json: '/data/tafsir/tafsir-al-azhar-hamka.json',
    sumber_utama: 'archive.org',
    pautan_sumber: {
      turath: 'https://app.turath.io',
      shamela: 'https://shamela.ws',
      archive: 'https://archive.org/details/tafsir-al-azhar',
      islamweb: 'https://www.islamweb.net/ar/library/',
    },
    ringkasan:
      'Karya agung tafsir Alam Melayu 30 juzuk yang menggabungkan riwayat tafsir klasik dengan kupasan sosiobudaya, dakwah, dan ketahanan akidah umat di Nusantara.',
  },
];
