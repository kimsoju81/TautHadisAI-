import {
  buildModulePageCacheKey,
  writeBackModulePageTranslationsBatch,
  type ModuleId,
} from './crossModuleTranslationSync';

export type WhitelistSourceName = 'Kitabi' | 'API Hadis Malaysia' | 'Penerbit USIM';

export const WHITELIST_SOURCES: ReadonlyArray<{
  id: 'kitabi' | 'api-hadis-malaysia' | 'penerbit-usim';
  name: WhitelistSourceName;
  domain: string;
  description: string;
}> = [
  {
    id: 'kitabi',
    name: 'Kitabi',
    domain: 'https://kitabi.my',
    description: 'Platform digital kitab turath dwi-bahasa (Arab–Bahasa Melayu) Malaysia.',
  },
  {
    id: 'api-hadis-malaysia',
    name: 'API Hadis Malaysia',
    domain: 'https://myhadith.islam.gov.my',
    description: 'Portal & korpus digital MyHadith rasmi Malaysia (JAKIM).',
  },
  {
    id: 'penerbit-usim',
    name: 'Penerbit USIM',
    domain: 'https://penerbit.usim.edu.my',
    description: 'Katalog digital Penerbit USIM & repositori OAREP USIM.',
  },
];

export const OFFICIAL_NO_MATCH_MESSAGE =
  'Tiada rekod terjemahan rasmi ditemui dalam korpus digital/API yang disenaraikan.';

export interface TargetUntranslatedBookSpec {
  bookId: string;
  moduleId: ModuleId;
  moduleGroupLabel: string;
  subCategory?: string;
  judul: string;
  pengarang: string;
  statusAsal: 'separa' | 'tiada';
  catatanAsal: string;
}

export interface VerifiedOfficialBmEntry {
  entryKey: string;
  bookId: string;
  moduleId: ModuleId;
  jilid: number;
  muka_surat: number;
  tajuk_arab: string;
  tajuk_melayu: string;
  teks_arab_rujukan?: string;
  terjemahan_melayu: string;
  sumber_rasmi: WhitelistSourceName;
  url_rasmi: string;
  syncedAt: number;
}

export interface OfficialBookAuditRecord {
  bookId: string;
  moduleId: ModuleId;
  moduleGroupLabel: string;
  subCategory?: string;
  judul: string;
  pengarang: string;
  statusAsal: 'separa' | 'tiada';
  statusSemakan: 'padanan-rasmi-separa' | 'tiada-rekod-rasmi';
  matchedCount: number;
  sumberDitemui: WhitelistSourceName[];
  urlSumber: string[];
  catatan: string;
  checkedAt: number;
}

/**
 * Senarai lengkap 53 kitab sasaran merentas 8 modul yang belum lengkap atau tiada
 * terjemahan Bahasa Melayu (tidak termasuk sebarang rekaan).
 */
export const TARGET_UNTRANSLATED_BOOKS: ReadonlyArray<TargetUntranslatedBookSpec> = [
  // 1. Modul Kitab Hadis (4 kitab separa)
  {
    bookId: 'ahmad',
    moduleId: 'kitab',
    moduleGroupLabel: 'Modul Kitab Hadis',
    judul: 'Musnad Imam Ahmad',
    pengarang: 'Imam Ahmad bin Hanbal',
    statusAsal: 'separa',
    catatanAsal: 'Baki ~29% riwayat & muqaddimah pentahqiq masih tiada BM.',
  },
  {
    bookId: 'baihaqi',
    moduleId: 'kitab',
    moduleGroupLabel: 'Modul Kitab Hadis',
    judul: 'Al-Sunan al-Kubra',
    pengarang: 'Imam al-Baihaqi',
    statusAsal: 'separa',
    catatanAsal: 'Masih separa (4.6% terjemahan BM).',
  },
  {
    bookId: 'thabrani',
    moduleId: 'kitab',
    moduleGroupLabel: 'Modul Kitab Hadis',
    judul: "Al-Mu'jam al-Kabir",
    pengarang: 'Imam al-Tabarani',
    statusAsal: 'separa',
    catatanAsal: 'Masih separa (1.7% terjemahan BM).',
  },
  {
    bookId: 'zaid',
    moduleId: 'kitab',
    moduleGroupLabel: 'Modul Kitab Hadis',
    judul: 'Musnad Imam Zaid',
    pengarang: 'Imam Zaid bin Ali',
    statusAsal: 'separa',
    catatanAsal: 'Masih separa (8.2% terjemahan BM).',
  },

  // 2. Modul Sirah Nabawiyyah (2 kitab tiada)
  {
    bookId: 'sirah-ibn-ishaq',
    moduleId: 'sirah',
    moduleGroupLabel: 'Modul Sirah Nabawiyyah',
    judul: 'Sirah Ibn Ishaq',
    pengarang: 'Imam Muhammad bin Ishaq',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu terbuka yang sahih.',
  },
  {
    bookId: 'tabaqat-ibn-sad',
    moduleId: 'sirah',
    moduleGroupLabel: 'Modul Sirah Nabawiyyah',
    judul: 'Al-Tabaqat al-Kubra',
    pengarang: "Imam Muhammad bin Sa'd",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu terbuka yang sahih.',
  },

  // 3. Modul Tauhid & Akidah (1 separa, 5 tiada)
  {
    bookId: 'jawharah-tauhid-laqqani',
    moduleId: 'tauhid',
    moduleGroupLabel: 'Modul Tauhid & Akidah',
    judul: 'Jawharah al-Tauhid (beserta Syarah Tuhfatul Murid)',
    pengarang: 'Imam Ibrahim al-Laqqani & Imam Ibrahim al-Bajuri',
    statusAsal: 'separa',
    catatanAsal: 'Separa: syarah hlm. 7–338 masih tiada BM.',
  },
  {
    bookId: 'al-bidayah-sabuni',
    moduleId: 'tauhid',
    moduleGroupLabel: 'Modul Tauhid & Akidah',
    judul: 'Al-Bidayah fi Usul al-Din',
    pengarang: 'Imam Nur al-Din al-Sabuni',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-iqtisad-ghazali',
    moduleId: 'tauhid',
    moduleGroupLabel: 'Modul Tauhid & Akidah',
    judul: "Al-Iqtisad fi al-I'tiqad",
    pengarang: 'Imam Abu Hamid al-Ghazali',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'qawaid-muthla-uthaymin',
    moduleId: 'tauhid',
    moduleGroupLabel: 'Modul Tauhid & Akidah',
    judul: "Al-Qawa'id al-Muthla",
    pengarang: "Syeikh Muhammad bin Salih al-'Uthaymin",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'tabsirah-adillah-nasafi',
    moduleId: 'tauhid',
    moduleGroupLabel: 'Modul Tauhid & Akidah',
    judul: 'Tabsirah al-Adillah',
    pengarang: "Imam Abu al-Mu'in al-Nasafi",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'tauhid-al-maturidi',
    moduleId: 'tauhid',
    moduleGroupLabel: 'Modul Tauhid & Akidah',
    judul: 'Kitab al-Tauhid',
    pengarang: 'Imam Abu Mansur al-Maturidi',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },

  // 4. Modul Mazhab / Fiqah (17 tiada + 2 rujukan separa)
  {
    bookId: 'syafii-tokoh-al-mustasfa',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: "Tokoh Syafi'iyyah",
    judul: "Al-Mustasfa min 'Ilm al-Usul",
    pengarang: 'Imam al-Ghazali',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'syafii-tokoh-al-wasit-wajiz',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: "Tokoh Syafi'iyyah",
    judul: 'Al-Wasit / Al-Wajiz',
    pengarang: 'Imam al-Ghazali',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'syafii-tokoh-fath-al-aziz',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: "Tokoh Syafi'iyyah",
    judul: "Fath al-'Aziz Syarh al-Wajiz",
    pengarang: "Imam al-Rafi'i",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'syafii-tokoh-mughni-muhtaj',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: "Tokoh Syafi'iyyah",
    judul: 'Mughni al-Muhtaj',
    pengarang: 'Imam al-Khatib al-Syarbini',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'syafii-tokoh-nihayah-muhtaj',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: "Tokoh Syafi'iyyah",
    judul: 'Nihayah al-Muhtaj',
    pengarang: 'Imam al-Ramli',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'syafii-tokoh-tuhfah-muhtaj',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: "Tokoh Syafi'iyyah",
    judul: 'Tuhfah al-Muhtaj',
    pengarang: 'Imam Ibn Hajar al-Haitami',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'hanafi-zahir-al-riwayah',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Hanafi',
    judul: 'Zahir al-Riwayah (Al-Asl / Al-Mabsut)',
    pengarang: 'Imam Muhammad al-Syaibani',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'maliki-al-mudawwanah-al-kubra',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Maliki',
    judul: 'Al-Mudawwanah al-Kubra',
    pengarang: 'Imam Sahnun (riwayat Ibn al-Qasim daripada Imam Malik)',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'hanbali-masail-imam-ahmad',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Hanbali',
    judul: "Masa'il Imam Ahmad",
    pengarang: 'Imam Ahmad bin Hanbal',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'hanbali-musnad-ahmad',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Hanbali',
    judul: 'Musnad Imam Ahmad (Rujukan Mazhab Hanbali)',
    pengarang: 'Imam Ahmad bin Hanbal',
    statusAsal: 'separa',
    catatanAsal: 'Rujukan silang Musnad Imam Ahmad (separa 71%).',
  },
  {
    bookId: 'zaidiyyah-al-azhar',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Zaidiyyah',
    judul: 'Kitab al-Azhar',
    pengarang: 'Imam Ahmad bin Yahya al-Murtada',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'zaidiyyah-musnad-imam-zaid',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Zaidiyyah',
    judul: 'Musnad Imam Zaid (Rujukan Mazhab Zaidiyyah)',
    pengarang: 'Imam Zaid bin Ali',
    statusAsal: 'separa',
    catatanAsal: 'Rujukan silang Musnad Imam Zaid (separa 8.2%).',
  },
  {
    bookId: 'awzai-as-siyar',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Salaf & Lain',
    judul: "Al-Siyar (Al-Awza'i)",
    pengarang: "Imam 'Abdurrahman al-Awza'i",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'awzai-as-sunan-al-masail',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Salaf & Lain',
    judul: "Al-Sunan wa al-Masa'il (Al-Awza'i)",
    pengarang: "Imam 'Abdurrahman al-Awza'i",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'laythi-fatwa-riwayat-kutub-sittah',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Salaf & Lain',
    judul: 'Fatwa & Riwayat al-Laith dalam Kutub Sittah',
    pengarang: "Imam al-Laith bin Sa'd",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'laythi-risalah-al-laith-ila-malik',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Salaf & Lain',
    judul: 'Risalah al-Laith ila Malik',
    pengarang: "Imam al-Laith bin Sa'd",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'nakhai-athar-fatwa-musannaf',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Salaf & Lain',
    judul: "Athar & Fatwa Ibrahim al-Nakha'i",
    pengarang: "Imam Ibrahim al-Nakha'i",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'thawri-al-jami-al-kabir-saghir',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Salaf & Lain',
    judul: "Al-Jami' al-Kabir & al-Saghir (Sufyan al-Thawri)",
    pengarang: 'Imam Sufyan al-Thawri',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'thawri-kitab-al-faraid',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Salaf & Lain',
    judul: "Kitab al-Fara'id (Al-Thawri)",
    pengarang: 'Imam Sufyan al-Thawri',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'zahiri-ibtal-al-qiyas-khabar-al-wahid',
    moduleId: 'mazhab',
    moduleGroupLabel: 'Modul Mazhab / Fiqah',
    subCategory: 'Mazhab Salaf & Lain',
    judul: 'Ibtal al-Qiyas wa Khabar al-Wahid',
    pengarang: 'Imam Daud al-Zahiri / Ibn Hazm',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },

  // 5. Modul Darjat Hadis / Mustalah (6 tiada)
  {
    bookId: 'al-baith-al-hathith-ahmad-syakir',
    moduleId: 'darjat',
    moduleGroupLabel: 'Modul Darjat Hadis / Mustalah',
    judul: "Al-Ba'ith al-Hathith",
    pengarang: 'Syeikh Ahmad Syakir (Syarah Ibn Kathir)',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'majma-al-zawaid-al-haythami',
    moduleId: 'darjat',
    moduleGroupLabel: 'Modul Darjat Hadis / Mustalah',
    judul: "Majma' al-Zawa'id",
    pengarang: 'Al-Hafiz Nur al-Din al-Haythami',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'marifah-ulum-al-hadith-al-hakim',
    moduleId: 'darjat',
    moduleGroupLabel: 'Modul Darjat Hadis / Mustalah',
    judul: "Ma'rifah 'Ulum al-Hadith",
    pengarang: 'Imam al-Hakim al-Naisaburi',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'nasb-al-rayah-al-zaylai',
    moduleId: 'darjat',
    moduleGroupLabel: 'Modul Darjat Hadis / Mustalah',
    judul: 'Nasb al-Rayah',
    pengarang: "Al-Hafiz al-Zayla'i",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'nukhbah-al-fikar-ibn-hajar',
    moduleId: 'darjat',
    moduleGroupLabel: 'Modul Darjat Hadis / Mustalah',
    judul: 'Nukhbah al-Fikar',
    pengarang: "Al-Hafiz Ibn Hajar al-'Asqalani",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'tadrib-al-rawi-al-suyuti',
    moduleId: 'darjat',
    moduleGroupLabel: 'Modul Darjat Hadis / Mustalah',
    judul: 'Tadrib al-Rawi',
    pengarang: 'Imam Jalal al-Din al-Suyuti',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },

  // 6. Modul Hadis Daif & Maudu' (4 tiada / hampir tiada)
  {
    bookId: 'al-fawaid-al-majmuah-al-syawkani',
    moduleId: 'hadis-daif',
    moduleGroupLabel: "Modul Hadis Da'if & Maudu'",
    judul: "Al-Fawa'id al-Majmu'ah",
    pengarang: 'Imam al-Syawkani',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-manar-al-munif-ibn-qayyim',
    moduleId: 'hadis-daif',
    moduleGroupLabel: "Modul Hadis Da'if & Maudu'",
    judul: 'Al-Manar al-Munif',
    pengarang: 'Imam Ibn Qayyim al-Jawziyyah',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-laali-al-masnuah-al-suyuti',
    moduleId: 'hadis-daif',
    moduleGroupLabel: "Modul Hadis Da'if & Maudu'",
    judul: "Al-La'ali' al-Masnu'ah",
    pengarang: 'Imam al-Suyuti',
    statusAsal: 'separa',
    catatanAsal: 'Hanya 16 entri berterjemahan BM.',
  },
  {
    bookId: 'silsilah-al-daifah-al-albani',
    moduleId: 'hadis-daif',
    moduleGroupLabel: "Modul Hadis Da'if & Maudu'",
    judul: "Silsilah al-Ahadith al-Da'ifah",
    pengarang: 'Syeikh Muhammad Nasiruddin al-Albani',
    statusAsal: 'separa',
    catatanAsal: 'Hanya 1 entri berterjemahan BM.',
  },

  // 7. Modul Asbab al-Nuzul (6 tiada)
  {
    bookId: 'al-wahidi',
    moduleId: 'asbab',
    moduleGroupLabel: 'Modul Asbab al-Nuzul',
    judul: 'Asbab al-Nuzul',
    pengarang: 'Imam al-Wahidi',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-wadii',
    moduleId: 'asbab',
    moduleGroupLabel: 'Modul Asbab al-Nuzul',
    judul: 'Al-Sahih al-Musnad min Asbab al-Nuzul',
    pengarang: "Syeikh Muqbil al-Wadi'i",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-hilali',
    moduleId: 'asbab',
    moduleGroupLabel: 'Modul Asbab al-Nuzul',
    judul: "Al-Isti'ab fi Bayan al-Asbab",
    pengarang: 'Salim al-Hilali & Muhammad Alu Nashr',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-ikk',
    moduleId: 'asbab',
    moduleGroupLabel: 'Modul Asbab al-Nuzul',
    judul: "Tashil al-Wusul ila Ma'rifah Asbab al-Nuzul",
    pengarang: "Dr. Khalid al-'Ikk",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-nisaburi',
    moduleId: 'asbab',
    moduleGroupLabel: 'Modul Asbab al-Nuzul',
    judul: 'Asbab al-Nuzul',
    pengarang: 'Imam al-Nisaburi',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'ibnu-hajar',
    moduleId: 'asbab',
    moduleGroupLabel: 'Modul Asbab al-Nuzul',
    judul: "Al-'Ujab fi Bayan al-Asbab",
    pengarang: "Al-Hafiz Ibn Hajar al-'Asqalani",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },

  // 8. Modul Perawi / Ilmu Rijal (9 tiada)
  {
    bookId: 'al-kamal',
    moduleId: 'perawi',
    moduleGroupLabel: 'Modul Perawi / Ilmu Rijal',
    judul: "Al-Kamal fi Asma' al-Rijal",
    pengarang: "Al-Hafiz 'Abd al-Ghani al-Maqdisi",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'tahdhib-al-kamal',
    moduleId: 'perawi',
    moduleGroupLabel: 'Modul Perawi / Ilmu Rijal',
    judul: 'Tahdhib al-Kamal',
    pengarang: 'Al-Hafiz al-Mizzi',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'tahdhib-al-tahdhib',
    moduleId: 'perawi',
    moduleGroupLabel: 'Modul Perawi / Ilmu Rijal',
    judul: 'Tahdhib al-Tahdhib',
    pengarang: "Al-Hafiz Ibn Hajar al-'Asqalani",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'taqrib-al-tahdhib',
    moduleId: 'perawi',
    moduleGroupLabel: 'Modul Perawi / Ilmu Rijal',
    judul: 'Taqrib al-Tahdhib',
    pengarang: "Al-Hafiz Ibn Hajar al-'Asqalani",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-kuna-muslim',
    moduleId: 'perawi',
    moduleGroupLabel: 'Modul Perawi / Ilmu Rijal',
    judul: "Al-Kuna wa al-Asma'",
    pengarang: 'Imam Muslim',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-kuna-nasai',
    moduleId: 'perawi',
    moduleGroupLabel: 'Modul Perawi / Ilmu Rijal',
    judul: 'Al-Kuna',
    pengarang: "Imam al-Nasa'i",
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-kuna-dulabi',
    moduleId: 'perawi',
    moduleGroupLabel: 'Modul Perawi / Ilmu Rijal',
    judul: "Al-Kuna wa al-Asma'",
    pengarang: 'Imam al-Dulabi',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-kuna-hakim-kabir',
    moduleId: 'perawi',
    moduleGroupLabel: 'Modul Perawi / Ilmu Rijal',
    judul: 'Al-Asami wa al-Kuna',
    pengarang: 'Imam al-Hakim al-Kabir',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
  {
    bookId: 'al-kuna-hakim-naisaburi',
    moduleId: 'perawi',
    moduleGroupLabel: 'Modul Perawi / Ilmu Rijal',
    judul: 'Al-Kuna',
    pengarang: 'Imam al-Hakim al-Naisaburi',
    statusAsal: 'tiada',
    catatanAsal: 'Tiada terjemahan Bahasa Melayu.',
  },
];

const AUDIT_DB_NAME = 'official_bm_whitelist_audit_db';
const AUDIT_DB_VERSION = 1;
const AUDIT_STORE_BOOKS = 'book_audit_records';
const AUDIT_STORE_ENTRIES = 'verified_bm_entries';

let auditDbPromise: Promise<IDBDatabase | null> | null = null;

function openOfficialAuditDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  if (auditDbPromise) return auditDbPromise;

  auditDbPromise = new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(AUDIT_DB_NAME, AUDIT_DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(AUDIT_STORE_BOOKS)) {
          const bookStore = db.createObjectStore(AUDIT_STORE_BOOKS, { keyPath: 'bookId' });
          bookStore.createIndex('by_moduleId', 'moduleId', { unique: false });
        }
        if (!db.objectStoreNames.contains(AUDIT_STORE_ENTRIES)) {
          const entryStore = db.createObjectStore(AUDIT_STORE_ENTRIES, { keyPath: 'entryKey' });
          entryStore.createIndex('by_bookId', 'bookId', { unique: false });
          entryStore.createIndex('by_source', 'sumber_rasmi', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return auditDbPromise;
}

export async function readOfficialWhitelistAuditRecords(): Promise<{
  books: OfficialBookAuditRecord[];
  entries: VerifiedOfficialBmEntry[];
}> {
  const db = await openOfficialAuditDb();
  if (!db) {
    return { books: buildBaselineAuditRecords(), entries: [] };
  }
  try {
    const [books, entries] = await Promise.all([
      new Promise<OfficialBookAuditRecord[]>((resolve) => {
        const tx = db.transaction(AUDIT_STORE_BOOKS, 'readonly');
        const req = tx.objectStore(AUDIT_STORE_BOOKS).getAll();
        req.onsuccess = () => resolve((req.result as OfficialBookAuditRecord[]) || []);
        req.onerror = () => resolve([]);
      }),
      new Promise<VerifiedOfficialBmEntry[]>((resolve) => {
        const tx = db.transaction(AUDIT_STORE_ENTRIES, 'readonly');
        const req = tx.objectStore(AUDIT_STORE_ENTRIES).getAll();
        req.onsuccess = () => resolve((req.result as VerifiedOfficialBmEntry[]) || []);
        req.onerror = () => resolve([]);
      }),
    ]);

    if (books.length === 0) {
      return { books: buildBaselineAuditRecords(), entries };
    }
    // Pastikan urutan mengikut senarai 53 kitab rasmi
    const byId = new Map(books.map((b) => [b.bookId, b]));
    const ordered = TARGET_UNTRANSLATED_BOOKS.map(
      (spec) => byId.get(spec.bookId) ?? createDefaultAuditForBook(spec)
    );
    return { books: ordered, entries };
  } catch {
    return { books: buildBaselineAuditRecords(), entries: [] };
  }
}

function createDefaultAuditForBook(
  spec: TargetUntranslatedBookSpec,
  now = Date.now()
): OfficialBookAuditRecord {
  return {
    bookId: spec.bookId,
    moduleId: spec.moduleId,
    moduleGroupLabel: spec.moduleGroupLabel,
    subCategory: spec.subCategory,
    judul: spec.judul,
    pengarang: spec.pengarang,
    statusAsal: spec.statusAsal,
    statusSemakan: 'tiada-rekod-rasmi',
    matchedCount: 0,
    sumberDitemui: [],
    urlSumber: [],
    catatan: OFFICIAL_NO_MATCH_MESSAGE,
    checkedAt: now,
  };
}

export function buildBaselineAuditRecords(): OfficialBookAuditRecord[] {
  const now = Date.now();
  return TARGET_UNTRANSLATED_BOOKS.map((spec) => createDefaultAuditForBook(spec, now));
}

export interface OfficialWhitelistSyncSummary {
  checkedAt: number;
  totalBooksAudited: number;
  booksWithOfficialMatches: number;
  booksWithoutOfficialMatches: number;
  totalEntriesSyncedToIndexedDb: number;
  sourceStatuses: Array<{
    source: WhitelistSourceName;
    reachable: boolean;
    matchedEntries: number;
    note: string;
  }>;
  books: OfficialBookAuditRecord[];
  entries: VerifiedOfficialBmEntry[];
}

interface ServerFetchVerifiedResponse {
  ok: boolean;
  checkedAt: number;
  sourceStatuses: Array<{
    source: WhitelistSourceName;
    reachable: boolean;
    matchedEntries: number;
    note: string;
  }>;
  entries: Array<{
    bookId: string;
    moduleId: ModuleId;
    jilid: number;
    muka_surat: number;
    tajuk_arab: string;
    tajuk_melayu: string;
    teks_arab_rujukan?: string;
    terjemahan_melayu: string;
    sumber_rasmi: WhitelistSourceName;
    url_rasmi: string;
  }>;
  bookNotes?: Record<string, string>;
}

/**
 * Menjalankan semakan & penyegerakan terjemahan Bahasa Melayu RASMI secara eksklusif
 * daripada 3 sumber Whitelist (Kitabi, API Hadis Malaysia, Penerbit USIM):
 * - TIDAK mengubah teks Arab sedia ada atau fail JSON asal.
 * - TIDAK mengarang atau mereka-reka terjemahan sendiri.
 * - Menyimpan padanan rasmi ke IndexedDB modul masing-masing & log audit IndexedDB.
 */
export async function syncOfficialWhitelistTranslationsToIndexedDb(): Promise<OfficialWhitelistSyncSummary> {
  const resp = await fetch('/api/official-translations/fetch-verified', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      whitelist: ['Kitabi', 'API Hadis Malaysia', 'Penerbit USIM'],
      bookIds: TARGET_UNTRANSLATED_BOOKS.map((b) => b.bookId),
    }),
  });

  if (!resp.ok) {
    throw new Error(`Pelayan semakan sumber rasmi gagal bertindak balas (HTTP ${resp.status}).`);
  }

  const data = (await resp.json()) as ServerFetchVerifiedResponse;
  const now = data.checkedAt || Date.now();
  const serverEntries = Array.isArray(data.entries) ? data.entries : [];

  const verifiedEntries: VerifiedOfficialBmEntry[] = [];
  const moduleWriteBatch: Array<{
    moduleId: ModuleId;
    record: {
      cacheKey: string;
      bookId: string;
      jilid: number;
      muka_surat: number;
      tajuk_arab: string;
      tajuk_melayu: string;
      terjemahan_melayu: string;
      nota_kaki_melayu: string;
      kaedah: 'Terjemahan Kitab (BM)';
      updatedAt: number;
    };
  }> = [];

  for (const item of serverEntries) {
    if (!item.terjemahan_melayu || !item.terjemahan_melayu.trim()) continue;
    // Pengesahan ketat whitelist di sisi klien
    if (
      item.sumber_rasmi !== 'Kitabi' &&
      item.sumber_rasmi !== 'API Hadis Malaysia' &&
      item.sumber_rasmi !== 'Penerbit USIM'
    ) {
      continue;
    }

    const cacheKey = buildModulePageCacheKey(item.bookId, item.jilid, item.muka_surat);
    const entryKey = `${item.moduleId}::${cacheKey}::${item.sumber_rasmi}`;
    verifiedEntries.push({
      entryKey,
      bookId: item.bookId,
      moduleId: item.moduleId,
      jilid: item.jilid,
      muka_surat: item.muka_surat,
      tajuk_arab: item.tajuk_arab || '',
      tajuk_melayu: item.tajuk_melayu || '',
      teks_arab_rujukan: item.teks_arab_rujukan,
      terjemahan_melayu: item.terjemahan_melayu.trim(),
      sumber_rasmi: item.sumber_rasmi,
      url_rasmi: item.url_rasmi,
      syncedAt: now,
    });

    // Simpan ke IndexedDB terjemahan modul berkaitan (teks Arab & JSON asal tidak diganggu)
    moduleWriteBatch.push({
      moduleId: item.moduleId,
      record: {
        cacheKey,
        bookId: item.bookId,
        jilid: item.jilid,
        muka_surat: item.muka_surat,
        tajuk_arab: item.tajuk_arab || '',
        tajuk_melayu: item.tajuk_melayu || '',
        terjemahan_melayu: item.terjemahan_melayu.trim(),
        nota_kaki_melayu: `Sumber Rasmi (${item.sumber_rasmi}): ${item.url_rasmi}`,
        kaedah: 'Terjemahan Kitab (BM)',
        updatedAt: now,
      },
    });
  }

  // 1. Tulis ke IndexedDB setiap modul supaya pembaca kitab & carian memaparkan terjemahan rasmi
  if (moduleWriteBatch.length > 0) {
    await writeBackModulePageTranslationsBatch(moduleWriteBatch);
  }

  // 2. Bina rekod audit lengkap untuk kesemua 53 kitab
  const entriesByBook = new Map<string, VerifiedOfficialBmEntry[]>();
  for (const e of verifiedEntries) {
    const arr = entriesByBook.get(e.bookId) ?? [];
    arr.push(e);
    entriesByBook.set(e.bookId, arr);
  }

  const auditBooks: OfficialBookAuditRecord[] = TARGET_UNTRANSLATED_BOOKS.map((spec) => {
    const matched = entriesByBook.get(spec.bookId) ?? [];
    if (matched.length > 0) {
      const sources = Array.from(new Set(matched.map((m) => m.sumber_rasmi)));
      const urls = Array.from(new Set(matched.map((m) => m.url_rasmi)));
      const customNote = data.bookNotes?.[spec.bookId];
      return {
        bookId: spec.bookId,
        moduleId: spec.moduleId,
        moduleGroupLabel: spec.moduleGroupLabel,
        subCategory: spec.subCategory,
        judul: spec.judul,
        pengarang: spec.pengarang,
        statusAsal: spec.statusAsal,
        statusSemakan: 'padanan-rasmi-separa',
        matchedCount: matched.length,
        sumberDitemui: sources,
        urlSumber: urls,
        catatan:
          customNote ||
          `${matched.length} rekod terjemahan rasmi daripada ${sources.join(', ')} disimpan dalam IndexedDB. Baki bahagian lain: ${OFFICIAL_NO_MATCH_MESSAGE}`,
        checkedAt: now,
      };
    }

    return {
      ...createDefaultAuditForBook(spec, now),
      catatan: data.bookNotes?.[spec.bookId] || OFFICIAL_NO_MATCH_MESSAGE,
    };
  });

  // 3. Rekodkan secara teratur ke IndexedDB audit khusus tanpa mengganggu fail asal
  const db = await openOfficialAuditDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction([AUDIT_STORE_BOOKS, AUDIT_STORE_ENTRIES], 'readwrite');
        const bookStore = tx.objectStore(AUDIT_STORE_BOOKS);
        const entryStore = tx.objectStore(AUDIT_STORE_ENTRIES);
        for (const rec of auditBooks) {
          bookStore.put(rec);
        }
        for (const ent of verifiedEntries) {
          entryStore.put(ent);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // Abaikan ralat IDB jika pelayar dalam mod peribadi ketat
    }
  }

  const booksWithOfficialMatches = auditBooks.filter(
    (b) => b.statusSemakan === 'padanan-rasmi-separa'
  ).length;

  return {
    checkedAt: now,
    totalBooksAudited: auditBooks.length,
    booksWithOfficialMatches,
    booksWithoutOfficialMatches: auditBooks.length - booksWithOfficialMatches,
    totalEntriesSyncedToIndexedDb: verifiedEntries.length,
    sourceStatuses: data.sourceStatuses || [],
    books: auditBooks,
    entries: verifiedEntries,
  };
}
