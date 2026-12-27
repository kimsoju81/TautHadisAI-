import type { Hadith, HadithStatus, Kitab, StructuredModuleHadith } from '../types/hadith';
import type { MustalahReferenceBook } from './hadithGradingRefData';
import type { TauhidReferenceBook } from './tauhidBooksFullData';
import { MAZHAB_BOOKS_FULL_DATA, type MazhabPrimaryBook } from './mazhabBooksFullData';
import { buildStructuredMustalahChapterHadith } from './moduleHadithEnricher';
import { getOfflineModulePack, saveOfflineModulePack } from '../utils/hadithDb';
import { fetchShardedBookJsonWithStats } from '../utils/shardedJsonLoader';
import {
  AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID,
  AL_FIQH_AL_ISLAMI_ZUHAYLI_CORPUS_PAYLOAD,
} from './alFiqhAlIslamiZuhayliCorpus';
import {
  KITAB_AL_AZHAR_SHAMELA_PDF_URL,
  KITAB_AL_AZHAR_ZAIDIYYAH_BOOK_ID,
  KITAB_AL_AZHAR_ZAIDIYYAH_CORPUS_PAYLOAD,
} from './kitabAlAzharZaidiyyahCorpus';
import {
  KITAB_AL_UMM_FULL_CORPUS_PAYLOAD,
  buildSyafiiScholarBookCorpusPayload,
  type MazhabContentCategory,
} from './kitabAlUmmAndMazhabOfflineCorpus';
import { SYAFII_SCHOLAR_BOOKS_ARABIC } from './turathArabicTextsData';
import { MAZHAB_REAUDIT_VERSION } from './mazhabReauditReport';
import { TAFSIR_AUDIT_VERSION } from './tafsirUpdateReport';

export const MAZHAB_CORPUS_AUDIT_VERSION = MAZHAB_REAUDIT_VERSION;
export const TAFSIR_CORPUS_AUDIT_VERSION = TAFSIR_AUDIT_VERSION;

export type CorpusReferenceBook = MustalahReferenceBook | TauhidReferenceBook | MazhabPrimaryBook;

export interface MustalahBookTocItem {
  id: number;
  title: string;
  level: number;
  startEntry: number;
  entryCount: number;
  shamelaPage?: number;
}

export interface MustalahBookPointEntry {
  n: number;
  noAsal: string;
  bab: string;
  tajukSub?: string;
  matanArab: string;
  syarahArab?: string;
  notaKakiArab?: string;
  komentarUlamaArab?: string;
  takhrijArab?: string;
  terjemahanMelayu?: string;
  grade: HadithStatus;
  secondaryGrades?: HadithStatus[];
  vol?: string;
  shamelaPage?: number;
  kategoriKandungan?: MazhabContentCategory;
  kategoriSekunder?: MazhabContentCategory[];
  ringkasan?: string;
  key_points?: string[];
  teksBacaanBerangkai?: string;
  tahunHijrah?: number | null;
  tahunMasihi?: number | null;
  quranRef?: {
    surahNum: number;
    ayahNum?: number;
    label: string;
  };
}

export interface CorpusHalamanItem {
  id?: string;
  jilid?: number | string;
  muka_surat?: number | string;
  turath_page?: number;
  bab_id?: string;
  tajuk?: string;
  sub_tajuk?: string;
  tajuk_melayu?: string;
  teks_arab?: string;
  terjemahan_melayu?: string;
  nota_kaki?: string;
  sumber_halaman?: string;
}

export interface CorpusSenaraiTajukItem {
  id?: string | number;
  tajuk?: string;
  tajuk_melayu?: string;
  level?: number;
  jilid?: number | string;
  muka_surat?: number | string;
  section_id?: string;
}

export interface MustalahBookCorpusPayload {
  bookId: string;
  id?: string;
  title: string;
  titleArab: string;
  nama_melayu?: string;
  nama_arab?: string;
  author: string;
  pengarang?: string;
  editionNote: string;
  sumber_utama?: string;
  shamelaId: number;
  shamelaUrl: string;
  alMaktabaUrl: string;
  islamwebUrl: string;
  turathUrl?: string;
  ketabonlineUrl?: string;
  archiveUrl?: string;
  totalCount: number;
  footnoteCount: number;
  takhrijCount: number;
  commentaryCount: number;
  indeksBab: MustalahBookTocItem[];
  entries: MustalahBookPointEntry[];
  senarai_tajuk?: CorpusSenaraiTajukItem[];
  halaman?: CorpusHalamanItem[];
  terjemahan_by_page?: Record<string, string>;
  tajuk_melayu_by_page?: Record<string, string>;
  jumlah_halaman_penuh?: number;
  auditVersion?: string;
  categoryDisciplineNotes?: Partial<Record<MazhabContentCategory, string>>;
}

export interface MustalahBookCatalogMeta {
  bookId: string;
  jsonPath: string;
  totalCount: number;
  tocCount: number;
  footnoteCount: number;
  targetLabel: string;
  editionBadge: string;
  syarahLabel?: string;
  shamelaId: number;
  shamelaUrl: string;
  alMaktabaUrl: string;
  islamwebUrl: string;
  turathUrl?: string;
  ketabonlineUrl?: string;
  archiveUrl?: string;
  sourceNote: string;
}

const MUSTALAH_CORE_META: Record<string, MustalahBookCatalogMeta> = {
  'marifah-ulum-al-hadith-al-hakim': {
    bookId: 'marifah-ulum-al-hadith-al-hakim',
    jsonPath: '/data/darjat/marifah-ulum-al-hadith-al-hakim.json',
    totalCount: 680,
    tocCount: 54,
    footnoteCount: 0,
    targetLabel: '680 Poin & Riwayat Penuh (52 Nau’)',
    editionBadge: 'Rujukan Dar Ibn Hazm (Ahmad bin Faris al-Salum, 2003)',
    shamelaId: 13179,
    shamelaUrl: '',
    alMaktabaUrl: '',
    islamwebUrl: '',
    sourceNote:
      '52 Nau’ lengkap Ma’rifah ‘Ulum al-Hadith berserta contoh sanad, 162 takhrij hadis, 259 komentar Al-Hakim & indeks bab penuh.',
  },
  'muqaddimah-ibn-al-salah': {
    bookId: 'muqaddimah-ibn-al-salah',
    jsonPath: '/data/darjat/muqaddimah-ibn-al-salah.json',
    totalCount: 944,
    tocCount: 88,
    footnoteCount: 697,
    targetLabel: '944 Halaman Penuh · 697 Nota Kaki',
    editionBadge: 'Tahqiq Dr. ‘A’ishah Bint al-Shati’ (Dar al-Ma‘arif, Kaherah)',
    syarahLabel: 'مَحَاسِنُ الِاصْطِلَاحِ لِلْبُلْقِينِيِّ (Syarah & Ta’qib Al-Bulqini)',
    shamelaId: 29878,
    shamelaUrl: '',
    alMaktabaUrl: '',
    islamwebUrl: '',
    sourceNote:
      'Edisi asal Tahqiq Dr. ‘A’ishah ‘Abd al-Rahman (Bint al-Shati’), Dar al-Ma‘arif Kaherah: 65 Nau’ penuh bersama Mahasin al-Istilah, 697 entri nota kaki, 399 takhrij & 88 tajuk indeks.',
  },
  'nukhbah-al-fikar-ibn-hajar': {
    bookId: 'nukhbah-al-fikar-ibn-hajar',
    jsonPath: '/data/darjat/nukhbah-al-fikar-ibn-hajar.json',
    totalCount: 223,
    tocCount: 120,
    footnoteCount: 161,
    targetLabel: '223 Halaman Penuh · 161 Nota Kaki',
    editionBadge: 'Matan Nukhbah + Syarah Nuzhah al-Nazar (Al-Ruhayli)',
    shamelaId: 37456,
    shamelaUrl: '',
    alMaktabaUrl: '',
    islamwebUrl: '',
    sourceNote:
      'Matan penuh Nukhbah al-Fikar berbaris berserta syarah lengkap Nuzhah al-Nazar, 161 nota kaki tahqiq, 67 takhrij & 120 tajuk indeks klasifikasi.',
  },
  'tadrib-al-rawi-al-suyuti': {
    bookId: 'tadrib-al-rawi-al-suyuti',
    jsonPath: '/data/darjat/tadrib-al-rawi-al-suyuti.json',
    totalCount: 925,
    tocCount: 84,
    footnoteCount: 0,
    targetLabel: '925 Halaman Penuh (2 Jilid · 65 Nau’)',
    editionBadge: 'Rujukan Dar al-Minhaj (Syeikh Muhammad ‘Awwamah)',
    syarahLabel: 'تَدْرِيبُ الرَّاوِي لِلْإِمَامِ السُّيُوطِيِّ (Syarah Taqrib al-Nawawi)',
    shamelaId: 9329,
    shamelaUrl: '',
    alMaktabaUrl: '',
    islamwebUrl: '',
    sourceNote:
      'Teks penuh Al-Taqrib Imam al-Nawawi + Syarah Tadrib al-Rawi Imam al-Suyuti (65 Nau’, 2 Jilid, 468 komentar ulama, 407 takhrij hadis & 84 tajuk indeks).',
  },
  'al-baith-al-hathith-ahmad-syakir': {
    bookId: 'al-baith-al-hathith-ahmad-syakir',
    jsonPath: '/data/darjat/al-baith-al-hathith-ahmad-syakir.json',
    totalCount: 468,
    tocCount: 75,
    footnoteCount: 420,
    targetLabel: '468 Halaman Penuh · 420 Nota Kaki',
    editionBadge: 'Syarah Ahmad Syakir + Nota Syeikh al-Albani (Dar Ibn al-Jawzi)',
    syarahLabel: 'شَرْحُ أَحْمَدَ مُحَمَّدٍ شَاكِرٍ ﵀ (Syarah Al-Ba’ith al-Hathith)',
    shamelaId: 150481,
    shamelaUrl: '',
    alMaktabaUrl: '',
    islamwebUrl: '',
    sourceNote:
      'Matan Ikhtisar ‘Ulum al-Hadith Ibn Kathir bersama Syarah Ahmad Muhammad Syakir, 420 nota kaki tahqiq & ta’liqat Syeikh al-Albani, 206 takhrij hadis & 75 tajuk indeks.',
  },
};

export const TAKHRIJ_CORPUS_META: Record<string, MustalahBookCatalogMeta> = {
  'talkhis-al-habir-ibn-hajar': {
    bookId: 'talkhis-al-habir-ibn-hajar',
    jsonPath: '/data/darjat/talkhis-al-habir-ibn-hajar.json',
    totalCount: 2318,
    tocCount: 285,
    footnoteCount: 44,
    targetLabel: '2,318 Halaman Penuh (4 Jilid · 285 Bab)',
    editionBadge: "Cetakan Dar al-Kutub al-'Ilmiyyah, 1419H (4 Jilid) · Turath.io #1581",
    syarahLabel: 'تَلْخِيصُ وَتَحْقِيقُ ابْنِ حَجَرٍ (Ulasan Takhrij & ‘Ilal Ibn Hajar)',
    shamelaId: 1581,
    shamelaUrl: 'https://shamela.ws/book/1581',
    turathUrl: 'https://app.turath.io/book/1581',
    alMaktabaUrl: '',
    islamwebUrl: '',
    sourceNote:
      "Turath.io #1581 (4 Jilid penuh, 2,318 halaman, 285 tajuk bab): Takhrij hadis-hadis fiqh Syafi'i dalam Fath al-Aziz karya Imam al-Rafi'i berserta 44 entri teras & terjemahan Bahasa Melayu.",
  },
  'nasb-al-rayah-al-zaylai': {
    bookId: 'nasb-al-rayah-al-zaylai',
    jsonPath: '/data/darjat/nasb-al-rayah-al-zaylai.json',
    totalCount: 1876,
    tocCount: 277,
    footnoteCount: 25,
    targetLabel: '1,876 Halaman Penuh (Jilid 0–4 · 277 Bab)',
    editionBadge: "Mu'assasah al-Rayyan (5 Jilid termasuk Muqaddimah) · Turath.io #11428",
    syarahLabel: 'مَنْهَجُ الزَّيْلَعِيِّ وَالْإِنْصَافُ الْفِقْهِيُّ (Ulasan Perbandingan Mazhab)',
    shamelaId: 11428,
    shamelaUrl: 'https://shamela.ws/book/11428',
    turathUrl: 'https://app.turath.io/book/11428',
    alMaktabaUrl: '',
    islamwebUrl: '',
    sourceNote:
      'Turath.io #11428 (Jilid 0–4 penuh, 1,876 halaman, 277 tajuk bab): Takhrij lengkap hadis-hadis Al-Hidayah berserta perbandingan dalil mazhab dan terjemahan BM.',
  },
  'majma-al-zawaid-al-haythami': {
    bookId: 'majma-al-zawaid-al-haythami',
    jsonPath: '/data/darjat/majma-al-zawaid-al-haythami.json',
    totalCount: 3478,
    tocCount: 3696,
    footnoteCount: 25,
    targetLabel: '3,478 Halaman Penuh (10 Jilid · 3,696 Bab)',
    editionBadge: 'Maktabat al-Qudsi, Kaherah (10 Jilid Penuh) · Turath.io #61',
    syarahLabel: 'حُكْمُ الْهَيْثَمِيِّ عَلَى الرِّجَالِ (Penilaian Rijal 6 Kitab Zawa’id)',
    shamelaId: 61,
    shamelaUrl: 'https://shamela.ws/book/61',
    turathUrl: 'https://app.turath.io/book/61',
    alMaktabaUrl: '',
    islamwebUrl: '',
    sourceNote:
      'Turath.io #61 (10 Jilid penuh, 3,478 halaman, 3,696 tajuk bab): Ensiklopedia zawa’id Musnad Ahmad, Abu Ya’la, Al-Bazzar & tiga Mu’jam al-Tabarani berserta hukum perawi.',
  },
  'al-targhib-wa-al-tarhib-al-mundhiri': {
    bookId: 'al-targhib-wa-al-tarhib-al-mundhiri',
    jsonPath: '/data/darjat/al-targhib-wa-al-tarhib-al-mundhiri.json',
    totalCount: 2467,
    tocCount: 735,
    footnoteCount: 25,
    targetLabel: '2,467 Halaman Penuh (4 Jilid · 735 Bab)',
    editionBadge: 'Dar al-Kutub al-Ilmiyyah (4 Jilid Penuh) · Turath.io #13223',
    syarahLabel: 'إِشَارَةُ الْمُنْذِرِيِّ وَتَحْقِيقُ الدَّرَجَةِ (Sistem ‘An vs Ruwiya)',
    shamelaId: 13223,
    shamelaUrl: 'https://shamela.ws/book/13223',
    turathUrl: 'https://app.turath.io/book/13223',
    alMaktabaUrl: '',
    islamwebUrl: '',
    sourceNote:
      'Turath.io #13223 (4 Jilid penuh, 2,467 halaman, 735 tajuk bab): Himpunan lengkap hadis targhib & tarhib berserta penilaian darjat Imam al-Mundhiri.',
  },
};

export const TAUHID_CORPUS_META: Record<string, MustalahBookCatalogMeta> = {
  'tauhid-ibn-khuzaimah': {
    bookId: 'tauhid-ibn-khuzaimah',
    jsonPath: '/data/tauhid/tauhid-ibn-khuzaimah.json',
    totalCount: 553,
    tocCount: 87,
    footnoteCount: 18,
    targetLabel: '553 Halaman Penuh (2 Jilid · 87 Bab)',
    editionBadge: 'Tahqiq ‘Abd al-‘Aziz al-Syahwan (2 Jilid) · Turath.io #13011',
    syarahLabel: 'تَعْلِيقُ ابْنِ خُزَيْمَةَ وَالتَّحْقِيقُ (Syarah & Fiqh al-Bab)',
    shamelaId: 13011,
    shamelaUrl: 'https://shamela.ws/book/13011',
    turathUrl: 'https://app.turath.io/book/13011',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Kitab al-Tauhid wa Ithbat Sifat al-Rabb (Turath.io #13011, 2 Jilid, 553 halaman penuh, 87 tajuk bab).',
  },
  'tauhid-ibn-abdul-wahhab': {
    bookId: 'tauhid-ibn-abdul-wahhab',
    jsonPath: '/data/tauhid/tauhid-ibn-abdul-wahhab.json',
    totalCount: 145,
    tocCount: 67,
    footnoteCount: 12,
    targetLabel: '145 Halaman Penuh (67 Bab Lengkap)',
    editionBadge: 'Matan Lengkap 67 Bab + Fihi Masa’il · Turath.io #11318',
    syarahLabel: 'فِيهِ مَسَائِلُ وَشَرْحُ التَّوْحِيدِ (Kesimpulan Masa’il & Syarah)',
    shamelaId: 11318,
    shamelaUrl: 'https://shamela.ws/book/11318',
    turathUrl: 'https://app.turath.io/book/11318',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Kitab al-Tauhid alladhi Huwa Haqq Allah ‘ala al-‘Abid (Turath.io #11318, 145 halaman penuh, 67 bab lengkap).',
  },
  'qawaid-muthla-uthaymin': {
    bookId: 'qawaid-muthla-uthaymin',
    jsonPath: '/data/tauhid/qawaid-muthla-uthaymin.json',
    totalCount: 101,
    tocCount: 26,
    footnoteCount: 8,
    targetLabel: '101 Halaman Penuh (26 Fasal & Kaedah)',
    editionBadge: 'Cetakan Dar Ibn al-Jawzi / Madar al-Watan · Turath.io #8874',
    syarahLabel: 'شَرْحُ الْقَوَاعِدِ وَدَفْعُ الشُّبُهَاتِ (Huraian Usul & Jawapan Syubhat)',
    shamelaId: 8874,
    shamelaUrl: 'https://shamela.ws/book/8874',
    turathUrl: 'https://app.turath.io/book/8874',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Al-Qawa’id al-Muthla fi Sifat Allah wa Asma’ihi al-Husna (Turath.io #8874, 101 halaman penuh, 26 fasal).',
  },
  'aqidah-wasitiyyah-ibn-taymiyyah': {
    bookId: 'aqidah-wasitiyyah-ibn-taymiyyah',
    jsonPath: '/data/tauhid/aqidah-wasitiyyah-ibn-taymiyyah.json',
    totalCount: 72,
    tocCount: 106,
    footnoteCount: 10,
    targetLabel: '72 Halaman Penuh (106 Fasal Matan)',
    editionBadge: 'Matan Lengkap Al-Aqidah al-Wasitiyyah · Turath.io #22665',
    syarahLabel: 'شَرْحُ الْوَاسِطِيَّةِ وَتَقْرِيرُ أَهْلِ السُّنَّةِ (Huraian Matan Wasitiyyah)',
    shamelaId: 22665,
    shamelaUrl: 'https://shamela.ws/book/22665',
    turathUrl: 'https://app.turath.io/book/22665',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Al-‘Aqidah al-Wasitiyyah (Turath.io #22665, 72 halaman penuh, 106 tajuk fasal).',
  },
  'fiqh-asma-husna-abbad': {
    bookId: 'fiqh-asma-husna-abbad',
    jsonPath: '/data/tauhid/fiqh-asma-husna-abbad.json',
    totalCount: 335,
    tocCount: 85,
    footnoteCount: 8,
    targetLabel: '335 Halaman Penuh (85 Bab Asma’ al-Husna)',
    editionBadge: 'Cetakan Dar al-Tawhid (Madinah) · KetabOnline #91271',
    syarahLabel: 'فِقْهُ الِاسْمِ وَأَثَرُهُ التَّعَبُّدِيُّ (Kefahaman & Penghayatan Ibadah)',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    ketabonlineUrl: 'https://ketabonline.com/ar/books/91271',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Fiqh al-Asma’ al-Husna (KetabOnline #91271, 335 halaman penuh, 85 bab lengkap).',
  },
  'tauhid-al-maturidi': {
    bookId: 'tauhid-al-maturidi',
    jsonPath: '/data/tauhid/tauhid-al-maturidi.json',
    totalCount: 399,
    tocCount: 73,
    footnoteCount: 6,
    targetLabel: '399 Halaman Penuh (73 Bab Akidah)',
    editionBadge: 'Kitab al-Tauhid — Imam Abu Mansur al-Maturidi · Turath.io #6365',
    syarahLabel: 'تَحْرِيرُ الْإِمَامِ الْمَاتُرِيدِيِّ (Huraian Akidah Maturidiyyah)',
    shamelaId: 6365,
    shamelaUrl: 'https://shamela.ws/book/6365',
    turathUrl: 'https://app.turath.io/book/6365',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Kitab al-Tauhid karya Imam Abu Mansur al-Maturidi (Turath.io #6365, 399 halaman penuh, 73 bab).',
  },
  'tabsirah-adillah-nasafi': {
    bookId: 'tabsirah-adillah-nasafi',
    jsonPath: '/data/tauhid/tabsirah-adillah-nasafi.json',
    totalCount: 1031,
    tocCount: 110,
    footnoteCount: 5,
    targetLabel: '1,031 Halaman Penuh (2 Jilid · 110 Bab)',
    editionBadge: 'Tabsirah al-Adillah (Tahqiq Claude Salamah, 2 Jilid) · Archive.org',
    syarahLabel: 'تَبْصِرَةُ الْأَدِلَّةِ لِأَبِي الْمُعِينِ النَّسَفِيِّ',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    archiveUrl: 'https://archive.org/details/tabsirat-al-adillah-claude-salamah',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Tabsirah al-Adillah fi Usul al-Din karya Imam Abu al-Mu’in al-Nasafi (2 Jilid penuh, 1,031 halaman, 110 tajuk bab).',
  },
  'aqidah-nasafiyyah': {
    bookId: 'aqidah-nasafiyyah',
    jsonPath: '/data/tauhid/aqidah-nasafiyyah.json',
    totalCount: 112,
    tocCount: 56,
    footnoteCount: 4,
    targetLabel: '112 Halaman Penuh (56 Fasal Matan & Syarah)',
    editionBadge: 'Al-‘Aqidah al-Nasafiyyah + Syarh al-Taftazani · KetabOnline #102958',
    syarahLabel: 'شَرْحُ الْعَقَائِدِ النَّسَفِيَّةِ لِلتَّفْتَازَانِيِّ',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    ketabonlineUrl: 'https://ketabonline.com/ar/books/102958',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Matan Al-‘Aqidah al-Nasafiyyah bersama Syarah Sa’duddin al-Taftazani (KetabOnline #102958, 112 halaman, 56 tajuk).',
  },
  'al-bidayah-sabuni': {
    bookId: 'al-bidayah-sabuni',
    jsonPath: '/data/tauhid/al-bidayah-sabuni.json',
    totalCount: 171,
    tocCount: 24,
    footnoteCount: 5,
    targetLabel: '171 Halaman Penuh (24 Bab Usul al-Din)',
    editionBadge: 'Al-Bidayah fi Usul al-Din — Imam Nuruddin al-Sabuni · Archive.org',
    syarahLabel: 'الْكِفَايَةُ فِي الْهِدَايَةِ لِلصَّابُونِيِّ',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    archiveUrl: 'https://archive.org/details/24092023185217',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Al-Bidayah fi Usul al-Din karya Imam Nuruddin al-Sabuni (171 halaman penuh, 24 tajuk bab).',
  },
  'al-ibanah-asyari': {
    bookId: 'al-ibanah-asyari',
    jsonPath: '/data/tauhid/al-ibanah-asyari.json',
    totalCount: 674,
    tocCount: 70,
    footnoteCount: 5,
    targetLabel: '674 Halaman Penuh (70 Bab & Fasal)',
    editionBadge: 'Al-Ibanah ‘an Usul al-Diyanah — Imam al-Asy’ari · Turath.io #911',
    syarahLabel: 'تَقْرِيرُ الْإِمَامِ أَبِي الْحَسَنِ الْأَشْعَرِيِّ',
    shamelaId: 911,
    shamelaUrl: 'https://shamela.ws/book/911',
    turathUrl: 'https://app.turath.io/book/911',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Al-Ibanah ‘an Usul al-Diyanah karya Imam Abu al-Hasan al-Asy’ari (Turath.io #911, 674 halaman penuh, 70 tajuk).',
  },
  'maqalat-islamiyyin-asyari': {
    bookId: 'maqalat-islamiyyin-asyari',
    jsonPath: '/data/tauhid/maqalat-islamiyyin-asyari.json',
    totalCount: 418,
    tocCount: 595,
    footnoteCount: 4,
    targetLabel: '418 Halaman Penuh (2 Jilid · 595 Fasal)',
    editionBadge: 'Maqalat al-Islamiyyin (2 Jilid) — Imam al-Asy’ari · Turath.io #4137',
    syarahLabel: 'جُمْلَةُ قَوْلِ أَصْحَابِ الْحَدِيثِ وَأَهْلِ السُّنَّةِ',
    shamelaId: 4137,
    shamelaUrl: 'https://shamela.ws/book/4137',
    turathUrl: 'https://app.turath.io/book/4137',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Maqalat al-Islamiyyin wa Ikhtilaf al-Musallin (Turath.io #4137, 2 Jilid, 418 halaman penuh, 595 tajuk).',
  },
  'al-iqtisad-ghazali': {
    bookId: 'al-iqtisad-ghazali',
    jsonPath: '/data/tauhid/al-iqtisad-ghazali.json',
    totalCount: 128,
    tocCount: 66,
    footnoteCount: 5,
    targetLabel: '128 Halaman Penuh (66 Bab & Qutub)',
    editionBadge: 'Al-Iqtisad fi al-I’tiqad — Imam al-Ghazali · Turath.io #9217',
    syarahLabel: 'الْأَقْطَابُ الْأَرْبَعَةُ لِلْإِمَامِ الْغَزَالِيِّ',
    shamelaId: 9217,
    shamelaUrl: 'https://shamela.ws/book/9217',
    turathUrl: 'https://app.turath.io/book/9217',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Al-Iqtisad fi al-I’tiqad karya Imam Abu Hamid al-Ghazali (Turath.io #9217, 128 halaman penuh, 66 tajuk).',
  },
  'umm-barahin-sanusi': {
    bookId: 'umm-barahin-sanusi',
    jsonPath: '/data/tauhid/umm-barahin-sanusi.json',
    totalCount: 254,
    tocCount: 50,
    footnoteCount: 5,
    targetLabel: '254 Halaman Penuh (Matan + Syarah & Hasyiyah)',
    editionBadge: 'Umm al-Barahin + Hasyiyah al-Dasuqi · KetabOnline #7188 / #102912',
    syarahLabel: 'شَرْحُ أُمِّ الْبَرَاهِينِ وَحَاشِيَةُ الدَّسُوقِيِّ وَالْبَاجُورِيِّ',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    ketabonlineUrl: 'https://ketabonline.com/ar/books/102912',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Matan Umm al-Barahin (Jilid 0) berserta Syarah & Hasyiyah al-Dasuqi (Jilid 1) — 254 halaman penuh, 50 tajuk.',
  },
  'jawharah-tauhid-laqqani': {
    bookId: 'jawharah-tauhid-laqqani',
    jsonPath: '/data/tauhid/jawharah-tauhid-laqqani.json',
    totalCount: 338,
    tocCount: 199,
    footnoteCount: 5,
    targetLabel: '338 Halaman Penuh (199 Fasal Matan & Syarah)',
    editionBadge: 'Jawharah al-Tawhid + Tuhfah al-Murid · KetabOnline #102863',
    syarahLabel: 'تُحْفَةُ الْمُرِيدِ عَلَى جَوْهَرَةِ التَّوْحِيدِ لِلْبَاجُورِيِّ',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    ketabonlineUrl: 'https://ketabonline.com/ar/books/102863',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote:
      'Manzumah Jawharah al-Tawhid bersama Hasyiyah Tuhfah al-Murid oleh Imam al-Bajuri (KetabOnline #102863, 338 halaman, 199 tajuk).',
  },
};

export const TAFSIR_CORPUS_META: Record<string, MustalahBookCatalogMeta> = {
  'tafsir-ibn-kathir': {
    bookId: 'tafsir-ibn-kathir',
    jsonPath: '/data/tafsir/tafsir-ibn-kathir.json',
    totalCount: 162,
    tocCount: 6,
    footnoteCount: 162,
    targetLabel: '162 Tafsir Ayat Signifikan (6 Bab/Nau’ · 32/Nau’ Teras · Muqaddimah Jujur)',
    editionBadge: "Cetakan Dar al-Kutub al-'Ilmiyyah (Beirut · 8 Jilid) · Shamela #8473",
    syarahLabel: 'شَرْحُ ابْنِ كَثِيرٍ وَالتَّرْجِيحُ بِالْمَأْثُورِ (Huraian Tafsir bi al-Ma’thur)',
    shamelaId: 8473,
    shamelaUrl: 'https://shamela.ws/book/8473',
    alMaktabaUrl: 'https://al-maktaba.org/book/8473',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    turathUrl: 'https://app.turath.io/book/8473',
    ketabonlineUrl: 'https://ketabonline.com/ar/books/8473',
    archiveUrl: 'https://archive.org/search?query=تفسير+ابن+كثير+دار+الكتب+العلمية',
    sourceNote:
      "Cetakan Dar al-Kutub al-'Ilmiyyah, Beirut (8 Jilid): 6 bab/nau’ teras (Muqaddimah Usul Tafsir 2 fasal jujur + 5 nau’ Al-Quran × 32 ayat signifikan = 162 tafsir) berserta takhrij hadis, pautan Al-Quran, dan semakan silang Shamela, Turath.io, Ketabonline, Al-Maktaba, IslamWeb & Archive.org.",
  },
  'tafsir-al-tabari': {
    bookId: 'tafsir-al-tabari',
    jsonPath: '/data/tafsir/tafsir-al-tabari.json',
    totalCount: 14577,
    tocCount: 3857,
    footnoteCount: 14577,
    targetLabel: '14,577 Halaman Penuh (24 Jilid · 3,857 Tajuk · Turath.io)',
    editionBadge: 'Jami’ al-Bayan (24 Jilid · Dar al-Tarbiyah wa al-Turath) · Turath #43',
    syarahLabel: 'تَرْجِيحُ الطَّبَرِيِّ وَأَسَانِيدُ السَّلَفِ (Tarjih Bahasa & Riwayat)',
    shamelaId: 43,
    shamelaUrl: 'https://shamela.ws/book/43',
    alMaktabaUrl: 'https://al-maktaba.org/book/43',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    turathUrl: 'https://app.turath.io/book/43',
    ketabonlineUrl: 'https://ketabonline.com/ar/books/43',
    archiveUrl: 'https://archive.org/search?query=جامع+البيان+الطبري',
    sourceNote:
      'Jami’ al-Bayan ‘an Ta’wil Ayi al-Qur’an (Imam al-Tabari, 24 Jilid penuh, 14,577 halaman, 3,857 tajuk) lengkap mengikut jilid dan bab daripada Turath.io (#43).',
  },
  'tafsir-al-jalalayn': {
    bookId: 'tafsir-al-jalalayn',
    jsonPath: '/data/tafsir/tafsir-al-jalalayn.json',
    totalCount: 162,
    tocCount: 6,
    footnoteCount: 162,
    targetLabel: '162 Tafsir Mukhtasar I’rab (6 Bab/Nau’ · 32/Nau’ Teras · Muqaddimah Jujur)',
    editionBadge: 'Al-Mahalli & Al-Suyuti (1 Jilid Padat · Kaherah) · Shamela #1357',
    syarahLabel: 'تَوْضِيحُ الْمُفْرَدَاتِ وَالْإِعْرَابِ (Huraian Ringkas Al-Jalalayn)',
    shamelaId: 1357,
    shamelaUrl: 'https://shamela.ws/book/1357',
    alMaktabaUrl: 'https://al-maktaba.org/book/1357',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    turathUrl: 'https://app.turath.io/book/12876',
    ketabonlineUrl: 'https://ketabonline.com/ar/books/1357',
    archiveUrl: 'https://archive.org/search?query=تفسير+الجلالين',
    sourceNote:
      'Tafsir al-Jalalayn (Al-Mahalli & Al-Suyuti): Lengkap 114 Surah (Turath.io #12876, 826 halaman bercetak, 6,344 tajuk surah/ayat) serta 162 entri teras berserta huraian i‘rab & terjemahan BM.',
  },
  'tafsir-al-munir-zuhayli': {
    bookId: 'tafsir-al-munir-zuhayli',
    jsonPath: '/data/tafsir/tafsir-al-munir-zuhayli.json',
    totalCount: 162,
    tocCount: 6,
    footnoteCount: 162,
    targetLabel: '162 Tafsir Tahlili & Fiqh al-Hayah (6 Bab/Nau’ · 32/Nau’ Teras)',
    editionBadge: 'Dar al-Fikr, Damsyik (16 / 32 Jilid) · Shamela & Turath',
    syarahLabel: 'فِقْهُ الْحَيَاةِ وَالْأَحْكَامُ (Fiqh al-Hayah & Perbandingan Mazhab)',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    turathUrl: 'https://app.turath.io/book/22915',
    ketabonlineUrl: 'https://ketabonline.com/',
    archiveUrl: 'https://archive.org/search?query=التفسير+المنير+وهبة+الزحيلي',
    sourceNote:
      'Al-Tafsir al-Munir (Prof. Dr. Wahbah al-Zuhayli): Lengkap 30 Jilid (Turath.io #22915, 9,366 halaman, 10,031 tajuk) serta 162 entri teras dengan analisis Fiqh al-Hayah, balaghah & perbandingan mazhab.',
  },
  'tafsir-al-azhar-hamka': {
    bookId: 'tafsir-al-azhar-hamka',
    jsonPath: '/data/tafsir/tafsir-al-azhar-hamka.json',
    totalCount: 162,
    tocCount: 6,
    footnoteCount: 162,
    targetLabel: '162 Tafsir Adabi Ijtima’i Nusantara (6 Bab/Nau’ · 32/Nau’ Teras)',
    editionBadge: 'Karya Tafsir 30 Juzuk Alam Melayu (10 Jilid Lengkap) · Archive.org',
    syarahLabel: 'شَرْحُ الشَّيْخِ حَمْكَا وَالْوَعْيُ الِاجْتِمَاعِيُّ (Huraian Adabi Ijtima’i Hamka)',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    turathUrl: 'https://app.turath.io/',
    ketabonlineUrl: 'https://ketabonline.com/',
    archiveUrl: 'https://archive.org/details/tafsir-al-azhar',
    sourceNote:
      'Tafsir al-Azhar (Prof. Dr. Hamka): Lengkap 10 Jilid (30 Juzuk, 8,134 halaman & 1,022 tajuk kandungan) berserta teks Arab surah dan huraian Adabi Ijtima’i Alam Melayu.',
  },
};

export const MAZHAB_CORPUS_META: Record<string, MustalahBookCatalogMeta> = {
  'hanafi-fiqh-akbar-absath': {
    bookId: 'hanafi-fiqh-akbar-absath',
    jsonPath: '/data/mazhab/hanafi-fiqh-akbar-absath.json',
    totalCount: 92,
    tocCount: 43,
    footnoteCount: 0,
    targetLabel: '92 Halaman Penuh (43 Bab)',
    editionBadge: 'Al-Fiqh al-Akbar & Al-Fiqh al-Absath — Imam Abu Hanifah · Turath #6388',
    syarahLabel: '',
    shamelaId: 6388,
    shamelaUrl: 'https://shamela.ws/book/6388',
    alMaktabaUrl: 'https://al-maktaba.org/book/6388',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'hanafi-zahir-al-riwayah': {
    bookId: 'hanafi-zahir-al-riwayah',
    jsonPath: '/data/mazhab/hanafi-zahir-al-riwayah.json',
    totalCount: 6738,
    tocCount: 1711,
    footnoteCount: 0,
    targetLabel: '6,738 Halaman Penuh (13 Jilid · 1,711 Bab)',
    editionBadge: 'Zahir al-Riwayah — Imam Muhammad bin al-Hasan al-Syaibani · Turath #14285',
    syarahLabel: '',
    shamelaId: 14285,
    shamelaUrl: 'https://shamela.ws/book/14285',
    alMaktabaUrl: 'https://al-maktaba.org/book/14285',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'hanafi-al-kharaj-abu-yusuf': {
    bookId: 'hanafi-al-kharaj-abu-yusuf',
    jsonPath: '/data/mazhab/hanafi-al-kharaj-abu-yusuf.json',
    totalCount: 280,
    tocCount: 59,
    footnoteCount: 0,
    targetLabel: '280 Halaman Penuh (59 Bab)',
    editionBadge: 'Kitab Al-Kharaj — Imam Abu Yusuf (w. 182 H) · Turath #26333',
    syarahLabel: '',
    shamelaId: 26333,
    shamelaUrl: 'https://shamela.ws/book/26333',
    alMaktabaUrl: 'https://al-maktaba.org/book/26333',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'maliki-al-mudawwanah-al-kubra': {
    bookId: 'maliki-al-mudawwanah-al-kubra',
    jsonPath: '/data/mazhab/maliki-al-mudawwanah-al-kubra.json',
    totalCount: 2437,
    tocCount: 2909,
    footnoteCount: 0,
    targetLabel: '2,437 Halaman Penuh (4 Jilid · 2,909 Bab)',
    editionBadge: 'Al-Mudawwanah Al-Kubra — Sahnun · Turath #587',
    syarahLabel: '',
    shamelaId: 587,
    shamelaUrl: 'https://shamela.ws/book/587',
    alMaktabaUrl: 'https://al-maktaba.org/book/587',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'syafii-kitab-al-umm': {
    bookId: 'syafii-kitab-al-umm',
    jsonPath: '/data/mazhab/syafii-kitab-al-umm.json',
    totalCount: 2232,
    tocCount: 1935,
    footnoteCount: 0,
    targetLabel: '2,232 Halaman Penuh (8 Jilid · 1,935 Bab)',
    editionBadge: 'Kitab Al-Umm — Imam al-Syafi’i · Turath #1655',
    syarahLabel: '',
    shamelaId: 1655,
    shamelaUrl: 'https://shamela.ws/book/1655',
    alMaktabaUrl: 'https://al-maktaba.org/book/1655',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'syafii-al-risalah': {
    bookId: 'syafii-al-risalah',
    jsonPath: '/data/mazhab/syafii-al-risalah.json',
    totalCount: 685,
    tocCount: 74,
    footnoteCount: 0,
    targetLabel: '685 Halaman Penuh (Muq. + Jilid 1 · 74 Bab)',
    editionBadge: 'Al-Risalah — Imam al-Syafi’i · Turath #8180',
    syarahLabel: '',
    shamelaId: 8180,
    shamelaUrl: 'https://shamela.ws/book/8180',
    alMaktabaUrl: 'https://al-maktaba.org/book/8180',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'hanbali-masail-imam-ahmad': {
    bookId: 'hanbali-masail-imam-ahmad',
    jsonPath: '/data/mazhab/hanbali-masail-imam-ahmad.json',
    totalCount: 453,
    tocCount: 447,
    footnoteCount: 0,
    targetLabel: '453 Halaman Penuh (447 Bab)',
    editionBadge: 'Masa’il al-Imam Ahmad · Turath #6105',
    syarahLabel: '',
    shamelaId: 6105,
    shamelaUrl: 'https://shamela.ws/book/6105',
    alMaktabaUrl: 'https://al-maktaba.org/book/6105',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'hanbali-al-mughni-ibn-qudamah': {
    bookId: 'hanbali-al-mughni-ibn-qudamah',
    jsonPath: '/data/mazhab/hanbali-al-mughni-ibn-qudamah.json',
    totalCount: 5009,
    tocCount: 7667,
    footnoteCount: 0,
    targetLabel: '5,009 Halaman Penuh (10 Jilid · 7,667 Bab)',
    editionBadge: 'Al-Mughni — Ibn Qudamah al-Maqdisi (w. 620 H) · Turath #8463',
    syarahLabel: '',
    shamelaId: 8463,
    shamelaUrl: 'https://shamela.ws/book/8463',
    alMaktabaUrl: 'https://al-maktaba.org/book/8463',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'zaidiyyah-al-azhar': {
    bookId: 'zaidiyyah-al-azhar',
    jsonPath: '/data/mazhab/zaidiyyah-al-azhar.json',
    totalCount: 1078,
    tocCount: 125,
    footnoteCount: 0,
    targetLabel: '1,078 Halaman Penuh (125 Bab)',
    editionBadge: 'Al-Azhar fi Fiqh al-A’immah al-Athar — Ibn al-Murtada · Turath #7342',
    syarahLabel: '',
    shamelaId: 7342,
    shamelaUrl: KITAB_AL_AZHAR_SHAMELA_PDF_URL,
    alMaktabaUrl: 'https://al-maktaba.org/book/7342',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'thawri-al-jami-al-kabir-saghir': {
    bookId: 'thawri-al-jami-al-kabir-saghir',
    jsonPath: '/data/mazhab/thawri-al-jami-al-kabir-saghir.json',
    totalCount: 323,
    tocCount: 13,
    footnoteCount: 0,
    targetLabel: '323 Halaman Penuh (13 Bab)',
    editionBadge: 'Al-Jami’ al-Kabir & Al-Jami’ al-Saghir — Imam Sufyan al-Thawri · Turath #26548',
    syarahLabel: '',
    shamelaId: 26548,
    shamelaUrl: 'https://shamela.ws/book/26548',
    alMaktabaUrl: 'https://al-maktaba.org/book/26548',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'thawri-kitab-al-faraid': {
    bookId: 'thawri-kitab-al-faraid',
    jsonPath: '/data/mazhab/thawri-kitab-al-faraid.json',
    totalCount: 92,
    tocCount: 15,
    footnoteCount: 0,
    targetLabel: '92 Halaman Penuh (15 Bab)',
    editionBadge: 'Kitab Al-Fara’id — Imam Sufyan al-Thawri · Turath #26488',
    syarahLabel: '',
    shamelaId: 26488,
    shamelaUrl: 'https://shamela.ws/book/26488',
    alMaktabaUrl: 'https://al-maktaba.org/book/26488',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'awzai-as-sunan-al-masail': {
    bookId: 'awzai-as-sunan-al-masail',
    jsonPath: '/data/mazhab/awzai-as-sunan-al-masail.json',
    totalCount: 42,
    tocCount: 42,
    footnoteCount: 0,
    targetLabel: '42 Halaman Penuh (42 Bab)',
    editionBadge: 'As-Sunan fil Fiqh & Al-Masa’il — Imam al-Awza’i · Turath #12515',
    syarahLabel: '',
    shamelaId: 12515,
    shamelaUrl: 'https://shamela.ws/book/12515',
    alMaktabaUrl: 'https://al-maktaba.org/book/12515',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'awzai-as-siyar': {
    bookId: 'awzai-as-siyar',
    jsonPath: '/data/mazhab/awzai-as-siyar.json',
    totalCount: 135,
    tocCount: 37,
    footnoteCount: 0,
    targetLabel: '135 Halaman Penuh (37 Bab)',
    editionBadge: 'Kitab Siyar Al-Awza’i · Turath #7225',
    syarahLabel: '',
    shamelaId: 7225,
    shamelaUrl: 'https://shamela.ws/book/7225',
    alMaktabaUrl: 'https://al-maktaba.org/book/7225',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'zahiri-ibtal-al-qiyas-khabar-al-wahid': {
    bookId: 'zahiri-ibtal-al-qiyas-khabar-al-wahid',
    jsonPath: '/data/mazhab/zahiri-ibtal-al-qiyas-khabar-al-wahid.json',
    totalCount: 1408,
    tocCount: 138,
    footnoteCount: 0,
    targetLabel: '1,408 Halaman Penuh (8 Jilid · 138 Bab)',
    editionBadge: 'Ibtal Al-Qiyas & Khabar Al-Wahid — Imam Daud al-Zahiri · Turath #10432',
    syarahLabel: '',
    shamelaId: 10432,
    shamelaUrl: 'https://shamela.ws/book/10432',
    alMaktabaUrl: 'https://al-maktaba.org/book/10432',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'zahiri-al-muhalla-al-ihkam-ibn-hazm': {
    bookId: 'zahiri-al-muhalla-al-ihkam-ibn-hazm',
    jsonPath: '/data/mazhab/zahiri-al-muhalla-al-ihkam-ibn-hazm.json',
    totalCount: 5355,
    tocCount: 2347,
    footnoteCount: 0,
    targetLabel: '5,355 Halaman Penuh (12 Jilid · 2,347 Bab)',
    editionBadge: 'Al-Muhalla bi al-Atsar & Al-Ihkam — Imam Ibn Hazm · Turath #767',
    syarahLabel: '',
    shamelaId: 767,
    shamelaUrl: 'https://shamela.ws/book/767',
    alMaktabaUrl: 'https://al-maktaba.org/book/767',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'laythi-risalah-al-laith-ila-malik': {
    bookId: 'laythi-risalah-al-laith-ila-malik',
    jsonPath: '/data/mazhab/laythi-risalah-al-laith-ila-malik.json',
    totalCount: 1221,
    tocCount: 643,
    footnoteCount: 0,
    targetLabel: '1,221 Halaman Penuh (4 Jilid · 643 Bab)',
    editionBadge: 'Risalah Al-Laith bin Sa’ad ila Malik · Turath #11496',
    syarahLabel: '',
    shamelaId: 11496,
    shamelaUrl: 'https://shamela.ws/book/11496',
    alMaktabaUrl: 'https://al-maktaba.org/book/11496',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'laythi-fatwa-riwayat-kutub-sittah': {
    bookId: 'laythi-fatwa-riwayat-kutub-sittah',
    jsonPath: '/data/mazhab/laythi-fatwa-riwayat-kutub-sittah.json',
    totalCount: 145,
    tocCount: 52,
    footnoteCount: 0,
    targetLabel: '145 Halaman Penuh (52 Bab)',
    editionBadge: 'Fatwa & Riwayat Al-Laith bin Sa’ad dalam Kutub Sittah · Turath #30287',
    syarahLabel: '',
    shamelaId: 30287,
    shamelaUrl: 'https://shamela.ws/book/30287',
    alMaktabaUrl: 'https://al-maktaba.org/book/30287',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'nakhai-athar-fatwa-musannaf': {
    bookId: 'nakhai-athar-fatwa-musannaf',
    jsonPath: '/data/mazhab/nakhai-athar-fatwa-musannaf.json',
    totalCount: 5444,
    tocCount: 2762,
    footnoteCount: 0,
    targetLabel: '5,444 Halaman Penuh (10 Jilid · 2,762 Bab)',
    editionBadge: 'Athar & Fatwa Ibrahim Al-Nakha’i (w. 96 H) · Turath #84',
    syarahLabel: '',
    shamelaId: 84,
    shamelaUrl: 'https://shamela.ws/book/84',
    alMaktabaUrl: 'https://al-maktaba.org/book/84',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  [AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID]: {
    bookId: AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID,
    jsonPath: `/data/mazhab/${AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID}.json`,
    totalCount: 7721,
    tocCount: 9598,
    footnoteCount: 0,
    targetLabel: '7,721 Halaman Penuh (10 Jilid · 9,598 Bab)',
    editionBadge: 'Al-Fiqh al-Islami wa Adillatuhu — Prof. Dr. Wahbah al-Zuhayli · Turath #384',
    syarahLabel: '',
    shamelaId: 384,
    shamelaUrl: 'https://shamela.ws/book/384',
    alMaktabaUrl: 'https://al-maktaba.org/book/384',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'hanbali-musnad-ahmad': {
    bookId: 'hanbali-musnad-ahmad',
    jsonPath: '/data/mazhab/hanbali-musnad-ahmad.json',
    totalCount: 14,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: 'Musnad Ahmad bin Hanbal (Rujukan Mazhab Hanbali)',
    editionBadge: 'Musnad Ahmad bin Hanbal · Turath.io',
    syarahLabel: '',
    shamelaId: 25794,
    shamelaUrl: 'https://shamela.ws/book/25794',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'maliki-al-muwatta': {
    bookId: 'maliki-al-muwatta',
    jsonPath: '/data/mazhab/maliki-al-muwatta.json',
    totalCount: 14,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: "Al-Muwatta' Imam Malik (Rujukan Mazhab Maliki)",
    editionBadge: "Al-Muwatta' — Imam Malik bin Anas · Turath.io",
    syarahLabel: '',
    shamelaId: 1699,
    shamelaUrl: 'https://shamela.ws/book/1699',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'syafii-musnad-al-syafii': {
    bookId: 'syafii-musnad-al-syafii',
    jsonPath: '/data/mazhab/syafii-musnad-al-syafii.json',
    totalCount: 14,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: "Musnad Asy-Syafi'i (Rujukan Mazhab Syafi'i)",
    editionBadge: "Musnad Asy-Syafi'i — Imam al-Syafi'i · Turath.io",
    syarahLabel: '',
    shamelaId: 1656,
    shamelaUrl: 'https://shamela.ws/book/1656',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'zaidiyyah-musnad-imam-zaid': {
    bookId: 'zaidiyyah-musnad-imam-zaid',
    jsonPath: '/data/mazhab/zaidiyyah-musnad-imam-zaid.json',
    totalCount: 10,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: "Musnad Al-Imam Zaid (Majmu' al-Fiqh)",
    editionBadge: "Musnad Al-Imam Zaid — Imam Zaid bin 'Ali · Turath.io",
    syarahLabel: '',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
};

export const SIRAH_CORPUS_META: Record<string, MustalahBookCatalogMeta> = {
  'sirah-ibn-ishaq': {
    bookId: 'sirah-ibn-ishaq',
    jsonPath: '/data/sirah/sirah-ibn-ishaq.json',
    totalCount: 367,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: '367 Halaman Penuh',
    editionBadge: 'Sirah Ibn Ishaq · Turath.io',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'sirah-ibn-hisham': {
    bookId: 'sirah-ibn-hisham',
    jsonPath: '/data/sirah/sirah-ibn-hisham.json',
    totalCount: 1408,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: '1,408 Halaman Penuh',
    editionBadge: 'Sirah Nabawiyyah Ibn Hisham · Turath.io',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'tabaqat-ibn-sad': {
    bookId: 'tabaqat-ibn-sad',
    jsonPath: '/data/sirah/tabaqat-ibn-sad.json',
    totalCount: 3026,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: '3,026 Halaman Penuh',
    editionBadge: "Al-Tabaqat al-Kubra Ibn Sa'd · Turath.io",
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'tarikh-al-tabari-sirah': {
    bookId: 'tarikh-al-tabari-sirah',
    jsonPath: '/data/sirah/tarikh-al-tabari-sirah.json',
    totalCount: 6431,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: '6,431 Halaman Penuh',
    editionBadge: 'Tarikh al-Tabari · Turath.io',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'zad-al-maad': {
    bookId: 'zad-al-maad',
    jsonPath: '/data/sirah/zad-al-maad.json',
    totalCount: 2628,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: '2,628 Halaman Penuh',
    editionBadge: "Zad al-Ma'ad — Ibn Qayyim · Turath.io",
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'al-bidayah-sirah': {
    bookId: 'al-bidayah-sirah',
    jsonPath: '/data/sirah/al-bidayah-sirah.json',
    totalCount: 8257,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: '8,257 Halaman Penuh',
    editionBadge: 'Al-Bidayah wa al-Nihayah — Ibn Kathir · Turath.io',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
  'al-raheeq-al-makhtum': {
    bookId: 'al-raheeq-al-makhtum',
    jsonPath: '/data/sirah/al-raheeq-al-makhtum.json',
    totalCount: 452,
    tocCount: 0,
    footnoteCount: 0,
    targetLabel: '452 Halaman Penuh',
    editionBadge: 'Ar-Raheeq Al-Makhtum · Turath.io',
    shamelaId: 0,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    sourceNote: '',
  },
};

const SYAFII_SCHOLAR_STATS: Record<string, { pages: number; toc: number; vols: number }> = {
  'syafii-tokoh-mukhtasar-muzani': { pages: 1845, toc: 690, vols: 3 },
  'syafii-tokoh-nihayah-matlab': { pages: 10768, toc: 680, vols: 21 },
  'syafii-tokoh-al-waraqat': { pages: 226, toc: 140, vols: 1 },
  'syafii-tokoh-al-muhadzzab': { pages: 1598, toc: 270, vols: 3 },
  'syafii-tokoh-al-tanbih': { pages: 261, toc: 179, vols: 1 },
  'syafii-tokoh-al-wasit-wajiz': { pages: 3585, toc: 1473, vols: 7 },
  'syafii-tokoh-al-mustasfa': { pages: 381, toc: 294, vols: 1 },
  'syafii-tokoh-fath-al-aziz': { pages: 7286, toc: 773, vols: 13 },
  'syafii-tokoh-minhaj-talibin': { pages: 406, toc: 138, vols: 1 },
  'syafii-tokoh-al-majmu': { pages: 4869, toc: 166, vols: 9 },
  'syafii-tokoh-rawdah-al-talibin': { pages: 4941, toc: 1174, vols: 12 },
  'syafii-tokoh-tuhfah-muhtaj': { pages: 4677, toc: 427, vols: 10 },
  'syafii-tokoh-nihayah-muhtaj': { pages: 3864, toc: 665, vols: 8 },
  'syafii-tokoh-mughni-muhtaj': { pages: 3252, toc: 347, vols: 6 },
  'syafii-tokoh-fath-al-muin': { pages: 1562, toc: 22, vols: 4 },
  'syafii-tokoh-bulughul-maram': { pages: 1833, toc: 115, vols: 1 },
  'syafii-tokoh-riyadhus-shalihin': { pages: 2107, toc: 463, vols: 1 },
  'syafii-tokoh-al-tahzib': { pages: 3626, toc: 63, vols: 8 },
};

const SYAFII_SCHOLAR_CORPUS_MAP = new Map<string, MustalahBookCorpusPayload>();
for (const books of Object.values(SYAFII_SCHOLAR_BOOKS_ARABIC)) {
  for (const b of books) {
    const payload = buildSyafiiScholarBookCorpusPayload(b);
    const stat = SYAFII_SCHOLAR_STATS[b.id];
    SYAFII_SCHOLAR_CORPUS_MAP.set(b.id, payload);
    MAZHAB_CORPUS_META[b.id] = {
      bookId: b.id,
      jsonPath: `/data/mazhab/${b.id}.json`,
      totalCount: stat?.pages ?? 0,
      tocCount: stat?.toc ?? 0,
      footnoteCount: 0,
      targetLabel: stat
        ? `${stat.pages.toLocaleString('en-US')} Halaman Penuh (${stat.vols > 1 ? `${stat.vols} Jilid · ` : ''}${stat.toc.toLocaleString('en-US')} Bab)`
        : 'Teks Penuh Turath',
      editionBadge: `${b.judul} — ${b.pengarang} (${b.tahunWafat}) · Turath #${payload.shamelaId}`,
      syarahLabel: '',
      shamelaId: payload.shamelaId ?? 0,
      shamelaUrl: payload.shamelaUrl ?? 'https://shamela.ws/',
      alMaktabaUrl: payload.alMaktabaUrl ?? 'https://al-maktaba.org/',
      islamwebUrl: payload.islamwebUrl ?? 'https://www.islamweb.net/en/ebooks',
      sourceNote: '',
    };
  }
}

export const PRIMARY_23_MAZHAB_BOOK_IDS: string[] = MAZHAB_BOOKS_FULL_DATA.map((b) => b.id);

for (const existing of Object.values(MAZHAB_CORPUS_META)) {
  if (existing.shamelaId > 0) {
    existing.turathUrl = existing.turathUrl ?? `https://app.turath.io/book/${existing.shamelaId}`;
    existing.ketabonlineUrl = existing.ketabonlineUrl ?? `https://ketabonline.com/ar/books/${existing.shamelaId}`;
  } else {
    existing.turathUrl = existing.turathUrl ?? 'https://app.turath.io/';
    existing.ketabonlineUrl = existing.ketabonlineUrl ?? 'https://ketabonline.com/';
  }
  existing.archiveUrl =
    existing.archiveUrl ??
    `https://archive.org/search?query=${encodeURIComponent(existing.editionBadge.replace(/\(.*?\)/g, '').trim().slice(0, 60))}`;
}

export const MUSTALAH_CORPUS_META: Record<string, MustalahBookCatalogMeta> = {
  ...MUSTALAH_CORE_META,
  ...TAKHRIJ_CORPUS_META,
  ...TAUHID_CORPUS_META,
  ...TAFSIR_CORPUS_META,
  ...MAZHAB_CORPUS_META,
  ...SIRAH_CORPUS_META,
};

export const TOTAL_MUSTALAH_CORPUS_COUNT = Object.values(MUSTALAH_CORE_META).reduce(
  (sum, item) => sum + item.totalCount,
  0
);

export const TOTAL_TAKHRIJ_CORPUS_COUNT = Object.values(TAKHRIJ_CORPUS_META).reduce(
  (sum, item) => sum + item.totalCount,
  0
);

export const TOTAL_TAUHID_CORPUS_COUNT = Object.values(TAUHID_CORPUS_META).reduce(
  (sum, item) => sum + item.totalCount,
  0
);

export const TOTAL_TAFSIR_CORPUS_COUNT = Object.values(TAFSIR_CORPUS_META).reduce(
  (sum, item) => sum + item.totalCount,
  0
);

export const TOTAL_MAZHAB_CORPUS_COUNT = Object.values(MAZHAB_CORPUS_META).reduce(
  (sum, item) => sum + item.totalCount,
  0
);

const corpusCache = new Map<string, MustalahBookCorpusPayload>();
const MAX_CORPUS_CACHE_BOOKS = 10;
const inflightRequests = new Map<string, Promise<MustalahBookCorpusPayload>>();
type CorpusStoreListener = (updatedBookId?: string) => void;
const mazhabStoreListeners = new Set<CorpusStoreListener>();
const tafsirStoreListeners = new Set<CorpusStoreListener>();
const anyCorpusStoreListeners = new Set<CorpusStoreListener>();

function setCorpusCacheEntry(bookId: string, payload: MustalahBookCorpusPayload): void {
  if (corpusCache.has(bookId)) {
    corpusCache.delete(bookId);
  }
  corpusCache.set(bookId, payload);
  while (corpusCache.size > MAX_CORPUS_CACHE_BOOKS) {
    const oldestKey = corpusCache.keys().next().value;
    if (oldestKey === undefined) break;
    corpusCache.delete(oldestKey);
  }
}

export function subscribeAnyCorpusStore(listener: CorpusStoreListener): () => void {
  anyCorpusStoreListeners.add(listener);
  return () => {
    anyCorpusStoreListeners.delete(listener);
  };
}

function notifyAnyCorpusStore(updatedBookId?: string): void {
  anyCorpusStoreListeners.forEach((listener) => {
    try {
      listener(updatedBookId);
    } catch {
      // ignore subscriber errors
    }
  });
}

export function subscribeMazhabCorpusStore(listener: CorpusStoreListener): () => void {
  mazhabStoreListeners.add(listener);
  return () => {
    mazhabStoreListeners.delete(listener);
  };
}

function notifyMazhabCorpusStore(updatedBookId?: string): void {
  mazhabStoreListeners.forEach((listener) => {
    try {
      listener(updatedBookId);
    } catch {
      // ignore subscriber errors
    }
  });
  notifyAnyCorpusStore(updatedBookId);
}

// Reactive shared Mazhab category state (syncs Modul Mazhab shelf, Book Reader, Search Bar & TautHadisAi)
type MazhabCategoryListener = (cat: MazhabContentCategory | 'semua') => void;
let reactiveMazhabCategory: MazhabContentCategory | 'semua' = 'semua';
const mazhabCategoryListeners = new Set<MazhabCategoryListener>();

export function getReactiveMazhabCategory(): MazhabContentCategory | 'semua' {
  return reactiveMazhabCategory;
}

export function setReactiveMazhabCategory(next: MazhabContentCategory | 'semua'): void {
  if (reactiveMazhabCategory === next) return;
  reactiveMazhabCategory = next;
  mazhabCategoryListeners.forEach((listener) => {
    try {
      listener(next);
    } catch {
      // ignore subscriber errors
    }
  });
}

export function subscribeReactiveMazhabCategory(listener: MazhabCategoryListener): () => void {
  mazhabCategoryListeners.add(listener);
  return () => {
    mazhabCategoryListeners.delete(listener);
  };
}

let primary23PreloadPromise: Promise<void> | null = null;

export function ensurePrimary23MazhabBooksLoaded(): Promise<void> {
  if (primary23PreloadPromise) return primary23PreloadPromise;
  const missing = PRIMARY_23_MAZHAB_BOOK_IDS.filter((id) => !getCachedMustalahBookCorpus(id)).slice(
    0,
    4
  );
  if (missing.length === 0) return Promise.resolve();
  primary23PreloadPromise = Promise.allSettled(
    missing.map((id) =>
      loadMustalahBookCorpus(id, { skipRemoteTurathHydrate: true, skipIdbSave: true })
    )
  )
    .then(() => {
      notifyMazhabCorpusStore();
    })
    .finally(() => {
      primary23PreloadPromise = null;
    });
  return primary23PreloadPromise;
}

export function subscribeTafsirCorpusStore(listener: CorpusStoreListener): () => void {
  tafsirStoreListeners.add(listener);
  return () => {
    tafsirStoreListeners.delete(listener);
  };
}

function notifyTafsirCorpusStore(updatedBookId?: string): void {
  tafsirStoreListeners.forEach((listener) => {
    try {
      listener(updatedBookId);
    } catch {
      // ignore subscriber errors
    }
  });
}

function getOfflineFallbackPayload(bookId: string): MustalahBookCorpusPayload | undefined {
  if (bookId === 'syafii-kitab-al-umm') return KITAB_AL_UMM_FULL_CORPUS_PAYLOAD;
  if (bookId === KITAB_AL_AZHAR_ZAIDIYYAH_BOOK_ID) return KITAB_AL_AZHAR_ZAIDIYYAH_CORPUS_PAYLOAD;
  if (bookId === AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID) return AL_FIQH_AL_ISLAMI_ZUHAYLI_CORPUS_PAYLOAD;
  return SYAFII_SCHOLAR_CORPUS_MAP.get(bookId);
}

export async function invalidateAndReloadMazhabBook(
  bookId: string
): Promise<MustalahBookCorpusPayload> {
  corpusCache.delete(bookId);
  inflightRequests.delete(bookId);
  const meta = MAZHAB_CORPUS_META[bookId];
  if (meta) {
    try {
      const { data: rawJson, byteSize } = await fetchShardedBookJsonWithStats<
        Partial<MustalahBookCorpusPayload>
      >(`${meta.jsonPath}?v=${encodeURIComponent(MAZHAB_CORPUS_AUDIT_VERSION)}`, {
        cache: 'no-cache',
      });
      const data = normalizeCorpusPayload(rawJson, bookId, meta);
      setCorpusCacheEntry(bookId, data);
      await saveOfflineModulePack({
        bookId,
        moduleId: 'mazhab',
        fileName: meta.jsonPath.replace(/^\//, ''),
        kitabName: data.nama_melayu || data.title || bookId,
        recordCount:
          Array.isArray(data.halaman) && data.halaman.length > 0
            ? data.halaman.length
            : Array.isArray(data.entries)
              ? data.entries.length
              : meta.totalCount,
        byteSize,
        cachedAt: new Date().toISOString(),
        payload: data,
      });
      notifyMazhabCorpusStore(bookId);
      return data;
    } catch {
      const fallback = getOfflineFallbackPayload(bookId);
      if (fallback) {
        setCorpusCacheEntry(bookId, fallback);
        notifyMazhabCorpusStore(bookId);
        return fallback;
      }
    }
  }
  const fresh = await loadMustalahBookCorpus(bookId);
  notifyMazhabCorpusStore(bookId);
  return fresh;
}

export async function syncAllMazhabBooksToOfflineStore(
  onProgress?: (done: number, total: number, bookId: string) => void
): Promise<{ synced: number; totalEntries: number; version: string }> {
  const allBookIds = Object.keys(MAZHAB_CORPUS_META);
  let synced = 0;
  let totalEntries = 0;
  for (const id of allBookIds) {
    const payload = await invalidateAndReloadMazhabBook(id);
    synced += 1;
    totalEntries +=
      (Array.isArray(payload.halaman) && payload.halaman.length > 0
        ? payload.halaman.length
        : payload.entries?.length ?? 0);
    onProgress?.(synced, allBookIds.length, id);
  }
  notifyMazhabCorpusStore();
  return { synced, totalEntries, version: MAZHAB_CORPUS_AUDIT_VERSION };
}

export async function invalidateAndReloadTafsirBook(
  bookId: string
): Promise<MustalahBookCorpusPayload> {
  corpusCache.delete(bookId);
  inflightRequests.delete(bookId);
  const meta = TAFSIR_CORPUS_META[bookId];
  if (meta) {
    const { data: rawJson, byteSize } = await fetchShardedBookJsonWithStats<
      Partial<MustalahBookCorpusPayload>
    >(`${meta.jsonPath}?v=${encodeURIComponent(TAFSIR_CORPUS_AUDIT_VERSION)}`, {
      cache: 'no-cache',
    });
    const data = normalizeCorpusPayload(rawJson, bookId, meta);
    setCorpusCacheEntry(bookId, data);
    await saveOfflineModulePack({
      bookId,
      moduleId: 'tafsir',
      fileName: meta.jsonPath.replace(/^\//, ''),
      kitabName: data.nama_melayu || data.title || bookId,
      recordCount:
        Array.isArray(data.halaman) && data.halaman.length > 0
          ? data.halaman.length
          : Array.isArray(data.entries)
            ? data.entries.length
            : meta.totalCount,
      byteSize,
      cachedAt: new Date().toISOString(),
      payload: data,
    });
    notifyTafsirCorpusStore(bookId);
    notifyAnyCorpusStore(bookId);
    return data;
  }
  const fresh = await loadMustalahBookCorpus(bookId);
  notifyTafsirCorpusStore(bookId);
  return fresh;
}

export async function syncAllTafsirBooksToOfflineStore(
  onProgress?: (done: number, total: number, bookId: string) => void
): Promise<{ synced: number; totalEntries: number; version: string }> {
  const allBookIds = Object.keys(TAFSIR_CORPUS_META);
  let synced = 0;
  let totalEntries = 0;
  for (const id of allBookIds) {
    const payload = await invalidateAndReloadTafsirBook(id);
    synced += 1;
    totalEntries +=
      (Array.isArray(payload.halaman) && payload.halaman.length > 0
        ? payload.halaman.length
        : payload.entries?.length ?? 0);
    onProgress?.(synced, allBookIds.length, id);
  }
  notifyTafsirCorpusStore();
  return { synced, totalEntries, version: TAFSIR_CORPUS_AUDIT_VERSION };
}

function normalizeCorpusPayload(
  raw: Partial<MustalahBookCorpusPayload>,
  bookId: string,
  meta?: MustalahBookCatalogMeta
): MustalahBookCorpusPayload {
  const entries = Array.isArray(raw.entries) ? raw.entries : [];
  const halaman = Array.isArray(raw.halaman) ? raw.halaman : undefined;
  const indeksBab = Array.isArray(raw.indeksBab) ? raw.indeksBab : [];
  return {
    ...raw,
    bookId: raw.bookId || raw.id || bookId,
    title: raw.title || raw.nama_melayu || meta?.editionBadge || bookId,
    titleArab: raw.titleArab || raw.nama_arab || '',
    author: raw.author || raw.pengarang || '',
    editionNote: raw.editionNote || raw.sumber_utama || meta?.editionBadge || '',
    shamelaId: typeof raw.shamelaId === 'number' ? raw.shamelaId : meta?.shamelaId ?? 0,
    shamelaUrl: raw.shamelaUrl || meta?.shamelaUrl || 'https://shamela.ws/',
    alMaktabaUrl: raw.alMaktabaUrl || meta?.alMaktabaUrl || 'https://al-maktaba.org/',
    islamwebUrl: raw.islamwebUrl || meta?.islamwebUrl || 'https://www.islamweb.net/en/ebooks',
    totalCount:
      typeof raw.totalCount === 'number'
        ? raw.totalCount
        : halaman && halaman.length > 0
          ? halaman.length
          : entries.length,
    footnoteCount: typeof raw.footnoteCount === 'number' ? raw.footnoteCount : meta?.footnoteCount ?? 0,
    takhrijCount: typeof raw.takhrijCount === 'number' ? raw.takhrijCount : 0,
    commentaryCount: typeof raw.commentaryCount === 'number' ? raw.commentaryCount : 0,
    indeksBab,
    entries,
    halaman,
    senarai_tajuk: Array.isArray(raw.senarai_tajuk) ? raw.senarai_tajuk : undefined,
    terjemahan_by_page:
      raw.terjemahan_by_page && typeof raw.terjemahan_by_page === 'object'
        ? raw.terjemahan_by_page
        : undefined,
    tajuk_melayu_by_page:
      raw.tajuk_melayu_by_page && typeof raw.tajuk_melayu_by_page === 'object'
        ? raw.tajuk_melayu_by_page
        : undefined,
    jumlah_halaman_penuh:
      typeof raw.jumlah_halaman_penuh === 'number' ? raw.jumlah_halaman_penuh : undefined,
  };
}

function hasCorpusContent(payload: MustalahBookCorpusPayload | undefined): boolean {
  if (!payload) return false;
  return (
    (Array.isArray(payload.halaman) && payload.halaman.length > 0) ||
    (Array.isArray(payload.entries) && payload.entries.length > 0) ||
    Boolean(payload.terjemahan_by_page && Object.keys(payload.terjemahan_by_page).length > 0)
  );
}

export function getCachedMustalahBookCorpus(
  bookId: string
): MustalahBookCorpusPayload | undefined {
  const cached = corpusCache.get(bookId);
  if (!hasCorpusContent(cached)) return undefined;
  return cached;
}

export interface LoadMustalahCorpusOptions {
  skipRemoteTurathHydrate?: boolean;
  skipIdbSave?: boolean;
}

export async function loadMustalahBookCorpus(
  bookId: string,
  options?: LoadMustalahCorpusOptions
): Promise<MustalahBookCorpusPayload> {
  const skipHydrate = Boolean(options?.skipRemoteTurathHydrate);
  const skipIdbSave = Boolean(options?.skipIdbSave);

  const cached = getCachedMustalahBookCorpus(bookId);
  const cachedIsPreviewOnly =
    cached &&
    (cached as unknown as { turath_remote_hydrate?: boolean }).turath_remote_hydrate === true;
  if (cached && (skipHydrate || !cachedIsPreviewOnly)) {
    return cached;
  }

  const inflightKey = skipHydrate ? `${bookId}:lite` : bookId;
  const pending = inflightRequests.get(inflightKey) || inflightRequests.get(bookId);
  if (pending) return pending;

  const meta = MUSTALAH_CORPUS_META[bookId];
  if (!meta) {
    throw new Error(`Korpus kitab '${bookId}' tidak dijumpai.`);
  }

  const inferModuleIdFromPath = (jsonPath: string): string => {
    if (jsonPath.includes('/tafsir/')) return 'tafsir';
    if (jsonPath.includes('/tauhid/')) return 'tauhid';
    if (jsonPath.includes('/mazhab/')) return 'mazhab';
    if (jsonPath.includes('/sirah/')) return 'sirah';
    if (jsonPath.includes('/asbab/')) return 'asbab';
    if (jsonPath.includes('/rijal/')) return 'perawi';
    if (jsonPath.includes('/quran/')) return 'quran';
    return 'darjat';
  };

  const MUSTALAH_CORPUS_BUNDLE_VERSION = 4;

  const req = (async () => {
    const isMazhabBook = meta.jsonPath.includes('/mazhab/');
    const isTafsirBook = meta.jsonPath.includes('/tafsir/');
    // 1. Semak IndexedDB luar talian terlebih dahulu (hanya terima jika versi terkini & sudah di-hydrate)
    const cachedPack = await getOfflineModulePack<
      Partial<MustalahBookCorpusPayload> & { _bundleVersion?: number; turath_remote_hydrate?: boolean }
    >(bookId);
    const cachedVersion = cachedPack?.payload?._bundleVersion ?? 0;
    const cachedNeedsHydrate = cachedPack?.payload?.turath_remote_hydrate === true;
    const normalizedCached = cachedPack?.payload
      ? normalizeCorpusPayload(cachedPack.payload, bookId, meta)
      : undefined;
    if (
      normalizedCached &&
      cachedVersion >= MUSTALAH_CORPUS_BUNDLE_VERSION &&
      (skipHydrate || !cachedNeedsHydrate) &&
      hasCorpusContent(normalizedCached) &&
      (skipHydrate ||
        !isTafsirBook ||
        (Array.isArray(normalizedCached.halaman) &&
          normalizedCached.halaman.length >= Math.max(1, meta.totalCount)))
    ) {
      setCorpusCacheEntry(bookId, normalizedCached);
      inflightRequests.delete(inflightKey);
      notifyAnyCorpusStore(bookId);
      return normalizedCached;
    }

    // 2. Muat turun daripada fail JSON versi terkini & simpan automatik ke IndexedDB
    try {
      const { data: rawJson, byteSize } = await fetchShardedBookJsonWithStats<
        Partial<MustalahBookCorpusPayload>
      >(meta.jsonPath, skipHydrate ? { skipRemoteTurathHydrate: true } : undefined);
      const data = normalizeCorpusPayload(rawJson, bookId, meta);
      const versionedPayload = {
        ...data,
        _bundleVersion: MUSTALAH_CORPUS_BUNDLE_VERSION,
      };
      setCorpusCacheEntry(bookId, data);
      if (!skipIdbSave && !skipHydrate) {
        const recordCount =
          Array.isArray(data.halaman) && data.halaman.length > 0
            ? data.halaman.length
            : Array.isArray(data.entries)
              ? data.entries.length
              : meta.totalCount;
        void saveOfflineModulePack({
          bookId,
          moduleId: inferModuleIdFromPath(meta.jsonPath),
          fileName: meta.jsonPath.replace(/^\//, ''),
          kitabName: data.nama_melayu || data.title || bookId,
          recordCount,
          byteSize,
          cachedAt: new Date().toISOString(),
          payload: versionedPayload,
        });
      }
      inflightRequests.delete(inflightKey);
      if (isMazhabBook) {
        notifyMazhabCorpusStore(bookId);
      } else if (isTafsirBook) {
        notifyTafsirCorpusStore(bookId);
        notifyAnyCorpusStore(bookId);
      } else {
        notifyAnyCorpusStore(bookId);
      }
      return data;
    } catch (fetchErr) {
      // Fallback luar talian jika rangkaian tidak tersedia
      const fallback = getOfflineFallbackPayload(bookId);
      if (fallback) {
        setCorpusCacheEntry(bookId, fallback);
        inflightRequests.delete(inflightKey);
        notifyAnyCorpusStore(bookId);
        return fallback;
      }
      if (normalizedCached && hasCorpusContent(normalizedCached)) {
        setCorpusCacheEntry(bookId, normalizedCached);
        inflightRequests.delete(inflightKey);
        notifyAnyCorpusStore(bookId);
        return normalizedCached;
      }
      throw fetchErr;
    }
  })().catch((err) => {
    inflightRequests.delete(inflightKey);
    throw err;
  });

  inflightRequests.set(inflightKey, req);
  return req;
}

export function buildStructuredMustalahEntryHadith(
  book: CorpusReferenceBook,
  entry: MustalahBookPointEntry,
  narratorIds: string[],
  hadithList: Hadith[],
  kitabMap: Record<string, Kitab>
): StructuredModuleHadith {
  const shortTitle =
    'judulRingkas' in book && book.judulRingkas
      ? book.judulRingkas
      : book.judul.split('—')[0].trim();

  const fullArabic = entry.syarahArab
    ? `${entry.matanArab}\n\n${entry.syarahArab}`
    : entry.matanArab;

  const syntheticChapter = {
    noBab: entry.n,
    tajukBab: `Poin #${entry.n} (${entry.noAsal}) — ${entry.bab}`,
    tajukArab: entry.tajukSub ? `${entry.bab} — ${entry.tajukSub}` : entry.bab,
    petikanArab: fullArabic.slice(0, 750),
    terjemahanPetikan:
      entry.terjemahanMelayu ??
      `[Teks Arab Asal] ${entry.bab} — ${entry.matanArab.slice(0, 150)}`,
    huraianBab:
      entry.takhrijArab ??
      entry.komentarUlamaArab ??
      entry.notaKakiArab ??
      `Rujukan kitab ${shortTitle} (${entry.vol ?? entry.noAsal}).`,
    kaedahPenilaian: `Klasifikasi (${shortTitle}): ${entry.grade}. Bab: ${entry.bab}.`,
    contohDarjatAtauHukum: `${entry.grade} · ${entry.noAsal}`,
  };

  const urutanNum =
    'urutan' in book ? book.urutan : 'urutanDalamMazhab' in book ? book.urutanDalamMazhab : 1;
  const groupLabelStr =
    'groupLabel' in book ? book.groupLabel : 'mazhabNama' in book ? book.mazhabNama : 'Turath';
  const metodologiStr =
    'metodologiKitab' in book ? book.metodologiKitab : book.fokusRingkas;
  const kedudukanStr =
    'kedudukanIlmiah' in book ? book.kedudukanIlmiah : book.anggaranJilidAtauBab;

  const compatibleBook: MustalahReferenceBook = {
    id: book.id,
    urutan: urutanNum,
    group: ('group' in book && typeof book.group === 'string'
      ? book.group
      : 'mustalah-al-hadith') as MustalahReferenceBook['group'],
    groupLabel: groupLabelStr,
    judul: book.judul,
    judulRingkas: shortTitle,
    judulArab: book.judulArab,
    pengarang: book.pengarang,
    tahunWafat: book.tahunWafat,
    fokusRingkas: book.fokusRingkas,
    anggaranJilidAtauBab: book.anggaranJilidAtauBab,
    metodologiKitab: metodologiStr,
    kedudukanIlmiah: kedudukanStr,
    senaraiBab: [],
  };

  const built = buildStructuredMustalahChapterHadith(
    compatibleBook,
    syntheticChapter,
    narratorIds,
    hadithList,
    kitabMap
  );

  return {
    ...built,
    id: `${book.id}-p-${entry.n}`,
    hadithNo: `#${entry.n} (${entry.noAsal})`,
    grade: entry.grade,
    secondaryGrades:
      entry.secondaryGrades && entry.secondaryGrades.length > 0
        ? entry.secondaryGrades
        : built.secondaryGrades,
  };
}

