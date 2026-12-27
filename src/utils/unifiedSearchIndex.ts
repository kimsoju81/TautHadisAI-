import type { Hadith, HadithStatus, Kitab, Rijal } from '../types/hadith';
import { ASBAB_NUZUL_DATA, type AsbabKitab } from '../data/asbabNuzulData';
import type { MazhabItem } from '../data/fiqahMazhabData';
import { MAZHAB_BOOKS_FULL_DATA } from '../data/fiqahMazhabData';
import { KITAB_DATA } from '../data/kitabData';
import { getHadithIntelligence } from '../data/hadithIntelligence';
import { getPerawiSpellingInfo } from '../data/languageReferenceData';
import {
  isMaqbulStatus,
  MUSTALAH_BOOKS_FULL_DATA,
  MUSTALAH_SPECIMENS,
  MUSTALAH_TERMS_CATALOG,
} from '../data/hadithGradingRefData';
import {
  DAIF_MAUDU_CORPUS_META,
  getCachedDaifBookCorpus,
  loadDaifBookCorpus,
  normalizeArabicSearch,
  type DaifBookHadithEntry,
} from '../data/daifMauduCorpusLoader';
import {
  MAZHAB_CORPUS_META,
  MUSTALAH_CORPUS_META,
  PRIMARY_23_MAZHAB_BOOK_IDS,
  SIRAH_CORPUS_META,
  TAFSIR_CORPUS_META,
  TAKHRIJ_CORPUS_META,
  TAUHID_CORPUS_META,
  getCachedMustalahBookCorpus,
  loadMustalahBookCorpus,
  type CorpusHalamanItem,
  type CorpusSenaraiTajukItem,
  type MustalahBookCorpusPayload,
} from '../data/mustalahCorpusLoader';
import { OFFLINE_SURAHS, SURAH_LIST, type SurahMeta } from '../data/quranData';
import { TAFSIR_BOOKS_DATA } from '../data/tafsirData';
import { getMergedSirahRecords, SIRAH_BOOKS_DATA, type SirahBookId } from '../data/sirahData';
import { TAUHID_BOOKS_FULL_DATA, TAUHID_DATA } from '../data/tauhidData';
import { RIJAL_BOOKS_DATA } from '../data/rijalData';
import { AL_KUNA_CURATED_ENTRIES } from '../data/alKunaBooksData';
import {
  AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID,
  AL_FIQH_AL_ISLAMI_ZUHAYLI_CORPUS_PAYLOAD,
} from '../data/alFiqhAlIslamiZuhayliCorpus';
import {
  KITAB_AL_AZHAR_ZAIDIYYAH_BOOK_ID,
  KITAB_AL_AZHAR_ZAIDIYYAH_CORPUS_PAYLOAD,
} from '../data/kitabAlAzharZaidiyyahCorpus';
import {
  KITAB_AL_UMM_FULL_CORPUS_PAYLOAD,
  KITAB_CATEGORY_MAP,
  MAZHAB_CATEGORY_MAP,
  buildSyafiiScholarBookCorpusPayload,
  inferMazhabEntryCategory,
  inferSirahContentCategories,
  type KitabContentCategory,
} from '../data/kitabAlUmmAndMazhabOfflineCorpus';
import { SYAFII_SCHOLAR_BOOKS_ARABIC } from '../data/turathArabicTextsData';
import { normalizeArabicText, normalizeSearch, stripArabicDefinitePrefix } from './arabic';
import { searchOfflineQuranVerses, type QuranAyahSearchResult } from './quranSearchService';
import {
  ensureSirahIdbCacheLoaded,
  getCachedSirahIdbEntries,
  type SirahStandardEntry,
} from './sirahDb';
import { runDoubleCheckAndKaedahMustakim } from './kaedahMustakimEngine';
import {
  getTranslationQueueSnapshot,
  isPlaceholderOrEmptyMalay,
  normalizeToMalaysianMalayText,
} from './translationQueueEngine';
import {
  clearKitabDatasetMemoryCache,
  getCachedKitabDataset,
  getOfflineModulePack,
  normalizeDatasetRecord,
  scanHadithsFromDbCursorAsync,
} from './hadithDb';
import { fetchShardedBookJsonWithStats, streamShardedBookArrayAsync } from './shardedJsonLoader';
import { getAllCachedKitabHadisTranslationsForBook } from './kitabHadisTranslationDb';
import { readAllCachedRecordsForModule } from './crossModuleTranslationSync';

const yieldToUiThread = (): Promise<void> =>
  new Promise<void>((resolve) => setTimeout(resolve, 0));

export function clearTransientSearchCaches(): void {
  try {
    clearKitabDatasetMemoryCache();
  } catch {
    // ignore cleanup error
  }
}

export type UnifiedSearchPriorityMode =
  | 'keutamaan'
  | 'terbanyak'
  | 'maqbul'
  | 'sahih'
  | 'hasan'
  | 'daif'
  | 'maudu';

interface SurahBridgeEntry {
  meta: SurahMeta;
  latinAliases: string[];
  arabicAliases: string[];
  latinMatchers: Array<{ cleanLat: string; isShort: boolean; isTiny: boolean; tinyRegex?: RegExp; fullRegex: RegExp }>;
  arabicMatchers: Array<{ arAlias: string; wordRegex: RegExp }>;
}

const SURAH_EXTRA_LATIN_ALIASES: Record<number, string[]> = {
  1: ['fatihah', 'alfatihah', 'al fatihah'],
  2: ['baqarah', 'albaqarah', 'al baqarah'],
  3: ['ali imran', 'al imran', 'imran'],
  4: ['nisa', 'annisa', 'an nisa'],
  5: ['maidah', 'almaidah', 'al maidah'],
  9: ['taubah', 'attaubah', 'at taubah'],
  17: ['isra', 'alisra', 'bani israil'],
  18: ['kahfi', 'alkahfi', 'alkahf', 'al kahf', 'kahf'],
  20: ['taha', 'thaha'],
  24: ['nur', 'annur'],
  32: ['sajdah', 'assajdah', 'as sajdah'],
  36: ['yasin', 'yaasin', 'yaseen'],
  44: ['dukhan', 'addukhan', 'ad dukhan'],
  55: ['rahman', 'arrahman', 'ar rahman'],
  56: ['waqiah', 'alwaqiah', 'al waqiah', 'waqeah', 'wakiah'],
  67: ['mulk', 'almulk', 'al mulk', 'tabarak'],
  78: ['naba', 'annaba', 'amma'],
  87: ['ala', 'alala', 'sabbihisma'],
  97: ['qadr', 'alqadr', 'al qadr', 'qadar', 'lailatul qadar'],
  103: ['asr', 'alasr', 'wal asr'],
  108: ['kauthar', 'alkauthar', 'kautsar'],
  109: ['kafirun', 'alkafirun'],
  112: ['ikhlas', 'alikhlas', 'al ikhlas', 'qulhu'],
  113: ['falaq', 'alfalaq', 'al falaq'],
  114: ['nas', 'annas', 'an nas'],
};

const SHORT_OR_AMBIGUOUS_SURAH_NAMES = new Set([
  'sad',
  'qaf',
  'nun',
  'hud',
  'lail',
  'tin',
  'asr',
  'fajr',
  'nur',
  'nas',
  'jinn',
  'jin',
  'nuh',
  'rum',
]);

const SURAH_BRIDGE_ENTRIES: SurahBridgeEntry[] = SURAH_LIST.map((meta) => {
  const normBase = normalizeSearch(meta.nameMelayu)
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const hyphenToSpace = normBase.replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  const bareNoPrefix = hyphenToSpace.replace(/^(al|an|ar|as|asy|at|az|adz)\s+/, '').trim();
  const extras = SURAH_EXTRA_LATIN_ALIASES[meta.number] ?? [];

  const latinAliases = Array.from(
    new Set([normBase, hyphenToSpace, bareNoPrefix, ...extras].filter((x) => x.length >= 2))
  );

  const arabNorm = normalizeArabicSearch(meta.nameArab);
  const arabicAliases = Array.from(
    new Set([arabNorm, `سوره ${arabNorm}`, `سورة ${normalizeArabicText(meta.nameArab)}`].filter(Boolean))
  );

  const latinMatchers = latinAliases
    .map((latAlias) => {
      const cleanLat = latAlias.replace(/-/g, ' ').trim();
      if (!cleanLat) return null;
      const escaped = cleanLat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return {
        cleanLat,
        isShort: SHORT_OR_AMBIGUOUS_SURAH_NAMES.has(cleanLat),
        isTiny: cleanLat.length <= 2,
        tinyRegex: cleanLat.length <= 2 ? new RegExp(`\\bsurah\\s+${escaped}\\b`, 'i') : undefined,
        fullRegex: new RegExp(`(?:^|\\s)(?:al\\s+)?${escaped}(?:$|\\s)`, 'i'),
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const arabicMatchers = arabicAliases.map((arAlias) => ({
    arAlias,
    wordRegex: new RegExp(`(?:^|\\s)${arAlias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:$|\\s)`),
  }));

  return {
    meta,
    latinAliases,
    arabicAliases,
    latinMatchers,
    arabicMatchers,
  };
});

// Peta sinonim konsep rentas bahasa BM <-> Arab bagi carian pantas dalam korpus teks Arab tulen (seperti 5 Kitab Daif & Maudu')
const CROSS_LINGUAL_TOKEN_BRIDGES_RAW: Array<{ latin: string[]; arabic: string[] }> = [
  { latin: ['baca', 'membaca', 'bacalah', 'dibaca', 'membacanya'], arabic: ['قرا', 'يقرا', 'اقراوا', 'تلا', 'يتلو', 'قراءه'] },
  { latin: ['malam', 'malamnya'], arabic: ['ليله', 'الليل', 'ليال'] },
  { latin: ['setiap', 'tiap'], arabic: ['كل'] },
  { latin: ['miskin', 'fakir', 'kefakiran', 'kemiskinan', 'susah', 'kesempitan', 'papa'], arabic: ['فاقه', 'يفتقر', 'فقر', 'فقير', 'مسكين'] },
  { latin: ['kaya', 'kekayaan', 'rezeki', 'harta'], arabic: ['غني', 'الغني', 'رزق', 'الرزق'] },
  { latin: ['lalai'], arabic: ['غافلين', 'الغافلين', 'غفله'] },
  { latin: ['keluarga', 'ahli', 'isteri', 'wanita', 'perempuan'], arabic: ['اهل بيته', 'اهله', 'نساءكم', 'نساء'] },
  { latin: ['ajar', 'ajarkan', 'ajarkanlah', 'belajar', 'pelajari'], arabic: ['علموا', 'تعلمها', 'علم'] },
  { latin: ['doa', 'berdoa'], arabic: ['دعاء', 'دعا', 'يدعو'] },
  { latin: ['zikir', 'berzikir'], arabic: ['ذكر', 'يذكر', 'الذكر'] },
  { latin: ['solat', 'shalat', 'sholat', 'sembahyang', 'tahajjud', 'tahajud', 'witir', 'witr', 'dhuha', 'duha', 'tarawih', 'terawih'], arabic: ['صلاه', 'يصلي', 'تهجد', 'وتر', 'الضحي', 'تراويح'] },
  { latin: ['puasa', 'shaum', 'shiyam', 'sahur', 'berbuka'], arabic: ['صوم', 'صيام', 'سحور', 'افطار'] },
  { latin: ['sedekah', 'shadaqah', 'shodaqoh', 'infaq', 'infak', 'zakat', 'zakah'], arabic: ['صدقه', 'تصدق', 'انفق', 'زكاه'] },
  { latin: ['sihir', 'santau', 'ruqyah', 'jampi'], arabic: ['سحر', 'رقيه', 'الرقيه'] },
  { latin: ['air', 'wuduk', 'wudhu', 'wudlu', 'mandi', 'taharah', 'thaharah', 'suci'], arabic: ['ماء', 'الماء', 'وضوء', 'توضا', 'غسل', 'طهاره'] },
  { latin: ['niat', 'ikhlas'], arabic: ['نيه', 'النيه', 'النيات', 'اخلاص'] },
  { latin: ['kubur', 'qubur', 'jenazah', 'janazah', 'mati', 'kematian', 'kafan'], arabic: ['قبر', 'القبر', 'جنازه', 'موت', 'كفن'] },
  { latin: ['syurga', 'surga', 'neraka', 'kiamat', 'qiamat', 'akhirat', 'akherat'], arabic: ['جنه', 'الجنه', 'نار', 'النار', 'القيامه', 'الاخره'] },
  { latin: ['fadilat', 'fadhilat', 'kelebihan', 'keutamaan', 'ganjaran', 'pahala'], arabic: ['فضل', 'فضائل', 'اجر', 'ثواب'] },
  { latin: ['selawat', 'salawat', 'shalawat', 'sholawat'], arabic: ['صلي', 'صلاه', 'الصلاه'] },
  { latin: ['istighfar', 'istigfar', 'taubat', 'tobat', 'ampun', 'dosa'], arabic: ['استغفر', 'استغفار', 'توبه', 'مغفره', 'ذنب', 'ذنوب'] },
  { latin: ['ilmu', 'ulama', 'tuntut'], arabic: ['علم', 'العلم', 'علماء', 'طلب'] },
  { latin: ['makan', 'makanan', 'minum', 'halal', 'haram'], arabic: ['طعام', 'اكل', 'ياكل', 'شرب', 'حلال', 'حرام'] },
  { latin: ['tauhid', 'akidah', 'aqidah'], arabic: ['توحيد', 'التوحيد', 'عقيده', 'العقيده', 'اعتقاد'] },
  { latin: ['iman', 'beriman', 'mukmin'], arabic: ['ايمان', 'الايمان', 'مؤمن', 'مؤمنين'] },
  { latin: ['syirik', 'kufur', 'kafir', 'munafik'], arabic: ['شرك', 'الشرك', 'كفر', 'الكفر', 'نفاق'] },
  { latin: ['qadar', 'takdir', 'qada'], arabic: ['قدر', 'القدر', 'قضاء'] },
  { latin: ['syafaat'], arabic: ['شفاعه', 'الشفاعه'] },
  { latin: ['hijrah', 'berhijrah', 'muhajirin'], arabic: ['هجره', 'الهجره', 'هاجر', 'مهاجرين'] },
  { latin: ['mekah', 'makkah'], arabic: ['مكه', 'بمكه'] },
  { latin: ['madinah', 'yathrib'], arabic: ['مدينه', 'المدينه', 'يثرب'] },
  { latin: ['badr', 'badar', 'uhud', 'khandaq', 'ahzab', 'hudaibiyah', 'hunain', 'tabuk'], arabic: ['بدر', 'احد', 'الخندق', 'الاحزاب', 'الحديبيه', 'حنين', 'تبوك'] },
  { latin: ['nikah', 'kahwin', 'kawin', 'perkahwinan', 'talak', 'thalaq', 'cerai', 'mahar', 'iddah'], arabic: ['نكاح', 'النكاح', 'طلاق', 'الطلاق', 'مهر', 'عده'] },
  { latin: ['riba', 'jual', 'beli', 'wakaf', 'waqaf', 'wasiat', 'faraid', 'faraidh', 'pusaka'], arabic: ['ربا', 'الربا', 'بيع', 'البيع', 'وقف', 'وصيه', 'فرائض', 'ميراث'] },
  { latin: ['haji', 'hajj', 'umrah', 'tawaf', 'ihram', 'qurban', 'korban', 'aqiqah', 'akikah'], arabic: ['حج', 'الحج', 'عمره', 'طواف', 'احرام', 'اضحيه', 'عقيقه'] },
  { latin: ['haid', 'haidh', 'nifas', 'janabah', 'jinabat', 'tayamum', 'tayammum', 'najis', 'hadas', 'hadats', 'istinjak', 'istinja'], arabic: ['حيض', 'الحيض', 'نفاس', 'جنابه', 'تيمم', 'نجاسه', 'حدث', 'استنجاء'] },
  { latin: ['sanad', 'isnad', 'matan', 'mutawatir', 'ahad', 'mursal', 'munqati', 'mudallas', 'syaz', 'illah', 'takhrij'], arabic: ['سند', 'اسناد', 'الاسناد', 'متن', 'متواتر', 'احاد', 'مرسل', 'منقطع', 'مدلس', 'شاذ', 'عله', 'تخريج'] },
  { latin: ['perawi', 'rawi', 'rijal', 'thiqah', 'siqah', 'jarh', 'tadil'], arabic: ['راوي', 'رواه', 'رجال', 'ثقه', 'جرح', 'تعديل'] },
  { latin: ['tafsir', 'takwil', 'nasikh', 'mansukh', 'asbab', 'nuzul'], arabic: ['تفسير', 'التفسير', 'تاويل', 'ناسخ', 'منسوخ', 'اسباب', 'نزول'] },
  { latin: ['sunnah', 'sunat', 'bidah', 'bidaah', 'ijmak', 'ijma', 'qiyas', 'kias', 'fatwa', 'fiqh', 'fiqah', 'fikih', 'hukum', 'wajib', 'fardu', 'fardhu'], arabic: ['سنه', 'السنه', 'بدعه', 'اجماع', 'قياس', 'فتوي', 'فقه', 'الفقه', 'حكم', 'واجب', 'فرض'] },
  { latin: ['sahabat', 'shahabat', 'ansar', 'khalifah', 'khilafah'], arabic: ['صحابه', 'اصحاب', 'انصار', 'خليفه', 'خلافه'] },
  { latin: ['azan', 'adzan', 'ikamat', 'iqamah', 'iqomah', 'khutbah', 'khotbah', 'kiblat', 'qiblat', 'jemaah', 'jamaah', 'makmum', 'imam', 'rukuk', 'ruku', 'sujud', 'masjid'], arabic: ['اذان', 'اقامه', 'خطبه', 'قبله', 'جماعه', 'ماموم', 'امام', 'ركوع', 'سجود', 'مسجد'] },
  { latin: ['subuh', 'shubuh', 'zohor', 'zuhur', 'dzuhur', 'asar', 'ashar', 'maghrib', 'magrib', 'isyak', 'isya', 'jumaat', 'jumat', 'ramadan', 'ramadhan', 'syawal', 'muharram', 'asyura', 'arafah', 'lailatulqadar'], arabic: ['صبح', 'فجر', 'ظهر', 'عصر', 'مغرب', 'عشاء', 'جمعه', 'رمضان', 'شوال', 'محرم', 'عاشوراء', 'عرفه', 'القدر'] },
  { latin: ['sabar', 'syukur', 'jujur', 'amanah', 'zalim', 'bohong', 'dusta', 'ghibah', 'umpat', 'fitnah', 'hasad', 'dengki', 'sombong', 'riak', 'takabbur', 'marah', 'senyum', 'salam'], arabic: ['صبر', 'شكر', 'صدق', 'امانه', 'ظلم', 'كذب', 'غيبه', 'فتنه', 'حسد', 'كبر', 'رياء', 'غضب', 'تبسم', 'سلام'] },
  { latin: ['nabi', 'rasul', 'rasulullah', 'malaikat', 'syaitan', 'syaithan', 'setan', 'iblis', 'dajjal', 'jin'], arabic: ['نبي', 'رسول', 'ملائكه', 'ملك', 'شيطان', 'ابليس', 'دجال', 'جن'] },
  { latin: ['ibu', 'bapa', 'ayah', 'anak', 'jiran', 'tetamu', 'musafir', 'yatim', 'sakit', 'ubat', 'madu', 'habbatussauda'], arabic: ['ام', 'اب', 'والدين', 'ولد', 'جار', 'ضيف', 'مسافر', 'يتيم', 'مريض', 'دواء', 'عسل', 'حبه السوداء'] },
  { latin: ['kucing', 'anjing', 'babi', 'arak', 'khamar', 'zina', 'curi', 'bunuh'], arabic: ['هر', 'هره', 'كلب', 'خنزير', 'خمر', 'زنا', 'سرقه', 'قتل'] },
  { latin: ['sahih', 'shahih', 'hasan', 'daif', 'dhaif', 'maudu', 'maudhu', 'palsu'], arabic: ['صحيح', 'حسن', 'ضعيف', 'موضوع', 'كذب'] },
];

const LATIN_TO_ARABIC_BRIDGE_MAP = new Map<string, string[]>();
for (const bridge of CROSS_LINGUAL_TOKEN_BRIDGES_RAW) {
  const normArabs = bridge.arabic.map((ar) => normalizeArabicSearch(ar)).filter((a) => a.length >= 2);
  for (const lat of bridge.latin) {
    const existing = LATIN_TO_ARABIC_BRIDGE_MAP.get(lat);
    if (existing) {
      for (const a of normArabs) {
        if (!existing.includes(a)) existing.push(a);
      }
    } else {
      LATIN_TO_ARABIC_BRIDGE_MAP.set(lat, [...normArabs]);
    }
  }
}

// Kumpulan varian ejaan Bahasa Melayu <-> Bahasa Indonesia <-> Transliterasi Arab
// supaya carian mana-mana ejaan (cth: solat/shalat/sholat, wuduk/wudhu, dhuha/duha) menemui semua rekod kitab.
const MALAY_INDO_VARIANT_GROUPS: string[][] = [
  ['solat', 'shalat', 'sholat', 'sembahyang'],
  ['wuduk', 'wudhu', 'wudlu', 'wudu'],
  ['azan', 'adzan'],
  ['ikamat', 'iqamah', 'iqomah', 'iqamat'],
  ['jemaah', 'jamaah'],
  ['khutbah', 'khotbah'],
  ['kiblat', 'qiblat'],
  ['tayamum', 'tayammum'],
  ['hadas', 'hadats'],
  ['janabah', 'jinabat', 'junub'],
  ['istinjak', 'istinja'],
  ['fardu', 'fardhu', 'fardlu'],
  ['sunat', 'sunnah'],
  ['jumaat', 'jumat'],
  ['ramadan', 'ramadhan', 'romadhan'],
  ['zikir', 'dzikir'],
  ['selawat', 'salawat', 'shalawat', 'sholawat'],
  ['sedekah', 'shadaqah', 'shodaqoh', 'sodaqoh'],
  ['syurga', 'surga'],
  ['hadis', 'hadith', 'hadits'],
  ['duha', 'dhuha', 'dluha'],
  ['ibnu', 'ibn', 'bin'],
  ['daud', 'dawud'],
  ['tirmizi', 'tirmidzi'],
  ['syafii', 'shafii', 'syafie'],
  ['karena', 'kerana'],
  ['yaitu', 'iaitu'],
  ['allah', 'alloh'],
  ['rasulullah', 'rasululloh'],
  ['makmum', 'mamum'],
  ['syaitan', 'syaithan', 'setan'],
  ['taubat', 'tobat'],
  ['qurban', 'korban', 'kurban'],
  ['aqiqah', 'akikah'],
  ['jenazah', 'janazah'],
  ['tahajud', 'tahajjud'],
  ['tarawih', 'terawih'],
  ['witir', 'witr'],
  ['syafaat', 'syafa'],
  ['istighfar', 'istigfar'],
  ['kiamat', 'qiamat', 'qiyamah'],
  ['akhirat', 'akherat'],
  ['rukuk', 'ruku'],
  ['puasa', 'shaum', 'shiyam', 'saum'],
  ['nikah', 'kahwin', 'kawin'],
  ['talak', 'thalaq', 'cerai'],
  ['zakat', 'zakah'],
  ['haji', 'hajj'],
  ['zohor', 'zuhur', 'dzuhur', 'zhuhur'],
  ['asar', 'ashar', 'ashr'],
  ['isyak', 'isya'],
  ['subuh', 'shubuh', 'fajr', 'fajar'],
  ['maghrib', 'magrib'],
  ['muazzin', 'muadzin'],
  ['saf', 'shaf', 'shaff'],
  ['kubur', 'qubur'],
  ['haid', 'haidh', 'haidl'],
  ['bidah', 'bidaah'],
  ['ijmak', 'ijma'],
  ['qiyas', 'kias'],
  ['fiqah', 'fiqh', 'fikih'],
  ['akidah', 'aqidah'],
  ['syariah', 'syariat', 'syari'],
  ['wakaf', 'waqaf'],
  ['faraid', 'faraidh'],
  ['daif', 'dhaif', 'dhoif'],
  ['maudu', 'maudhu', 'palsu'],
  ['sahih', 'shahih', 'shohih'],
  ['perawi', 'rawi'],
  ['sanad', 'isnad'],
  ['matan', 'matn'],
  ['syeikh', 'syekh', 'shaikh', 'syaikh'],
  ['sahabat', 'shahabat'],
  ['mekah', 'makkah', 'mecca'],
  ['madinah', 'medina'],
  ['quraisy', 'quraish'],
  ['badar', 'badr'],
  ['hudaibiyah', 'hudaibiyyah'],
  ['fadilat', 'fadhilat', 'fadhilah', 'keutamaan', 'kelebihan'],
  ['syirik', 'musyrik'],
  ['infak', 'infaq'],
  ['taharah', 'thaharah'],
  ['kafarah', 'kafarat'],
  ['nazar', 'nadzar'],
  ['qisas', 'qishash'],
  ['wasiat', 'washiyat'],
  ['masyhur', 'mashyur'],
  ['syaz', 'syadz'],
  ['munkar', 'mungkar'],
  ['munqati', 'munqathi'],
  ['muallaq', 'mualaq'],
  ['khamar', 'khamr', 'arak'],
  ['ghibah', 'gibah', 'umpat'],
  ['riak', 'riya'],
  ['jiran', 'tetangga'],
  ['bapa', 'bapak', 'ayah'],
  ['ubat', 'obat'],
];

const LATIN_VARIANT_MAP = new Map<string, string[]>();
for (const group of MALAY_INDO_VARIANT_GROUPS) {
  for (const term of group) {
    const existing = LATIN_VARIANT_MAP.get(term) ?? [];
    for (const alt of group) {
      if (alt !== term && !existing.includes(alt)) existing.push(alt);
    }
    LATIN_VARIANT_MAP.set(term, existing);
  }
}

/**
 * Pengakar (stemmer) ringan Bahasa Melayu untuk token carian supaya perkataan berimbuhan
 * seperti "berwuduk", "berpuasa", "bersedekah", "solatnya", "membaca" dapat memadankan kata dasar.
 */
function stemMalayToken(token: string): string[] {
  const out: string[] = [];
  if (!token || token.length < 5 || /^\d+$/.test(token)) return out;

  const addCandidate = (cand: string) => {
    if (cand.length >= 3 && cand !== token && !out.includes(cand)) {
      out.push(cand);
    }
  };

  // Buang akhiran dahulu (-nya, -kan, -an, -lah, -kah)
  let base = token;
  for (const suf of ['kannya', 'annya', 'nya', 'lah', 'kah', 'kan', 'an']) {
    if (base.length > suf.length + 3 && base.endsWith(suf)) {
      const stripped = base.slice(0, -suf.length);
      addCandidate(stripped);
      base = stripped;
      break;
    }
  }

  // Buang awalan lazim (meng-, meny-, mem-, men-, ber-, ter-, per-, di-, pe-, me-, ke-, se-)
  const tryStripPrefix = (word: string) => {
    if (word.startsWith('meny') && word.length >= 7) {
      addCandidate(`s${word.slice(4)}`);
    } else if (word.startsWith('meng') && word.length >= 7) {
      addCandidate(word.slice(4));
      addCandidate(`k${word.slice(4)}`);
    } else if (word.startsWith('mem') && word.length >= 6) {
      addCandidate(word.slice(3));
      addCandidate(`p${word.slice(3)}`);
    } else if (word.startsWith('men') && word.length >= 6) {
      addCandidate(word.slice(3));
      addCandidate(`t${word.slice(3)}`);
    } else {
      for (const pre of ['ber', 'ter', 'per', 'bel', 'mem', 'men', 'di', 'pe', 'me', 'ke', 'se']) {
        if (word.length >= pre.length + 3 && word.startsWith(pre)) {
          addCandidate(word.slice(pre.length));
          break;
        }
      }
    }
  };

  tryStripPrefix(token);
  if (base !== token) {
    tryStripPrefix(base);
  }

  return out;
}

// HANYA perkataan fungsi tatabahasa tulen — JANGAN masukkan istilah Islam penting
// seperti 'nabi', 'rasulullah', 'sahih', 'hasan', 'daif', 'maudu', 'hukum', 'wujud', 'hadis', 'surah', 'ayat'.
const UNIFIED_STOPWORDS = new Set([
  'saw',
  'tentang',
  'mengenai',
  'berkaitan',
  'pasal',
  'apakah',
  'adakah',
  'bagaimana',
  'macam',
  'mana',
  'kenapa',
  'mengapa',
  'siapa',
  'bila',
  'apa',
  'tolong',
  'cari',
  'carikan',
  'semak',
  'semakkan',
  'jelaskan',
  'terangkan',
  'nyatakan',
  'huraikan',
  'dalam',
  'dan',
  'yang',
  'ke',
  'di',
  'dari',
  'daripada',
  'untuk',
  'atau',
  'pada',
  'ialah',
  'adalah',
  'al',
  'an',
  'ar',
  'as',
  'at',
]);

export interface CrossLingualSurahMatchResult {
  matchedSurahs: SurahMeta[];
  arabicAliases: string[];
  latinAliases: string[];
}

export function extractCrossLingualSurahAliases(query: string): CrossLingualSurahMatchResult {
  const raw = (query || '').trim();
  if (!raw) {
    return { matchedSurahs: [], arabicAliases: [], latinAliases: [] };
  }

  const normLatin = normalizeSearch(raw)
    .replace(/-/g, ' ')
    .replace(/[^a-z0-9\s:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const normArab = normalizeArabicSearch(raw).replace(/\s+/g, ' ').trim();
  const hasExplicitSurahWord = /\bsurah\b/i.test(normLatin) || normArab.includes('سوره');

  const matchedSurahs: SurahMeta[] = [];
  const arabicAliasesSet = new Set<string>();
  const latinAliasesSet = new Set<string>();

  for (const entry of SURAH_BRIDGE_ENTRIES) {
    let matched = false;

    if (normArab) {
      for (const m of entry.arabicMatchers) {
        if (normArab.includes(m.arAlias) || m.wordRegex.test(normArab)) {
          matched = true;
          break;
        }
      }
    }

    if (!matched && normLatin) {
      for (const m of entry.latinMatchers) {
        if (m.isShort && !hasExplicitSurahWord) continue;
        if (m.isTiny && (!m.tinyRegex || !m.tinyRegex.test(normLatin))) continue;
        if (m.fullRegex.test(normLatin)) {
          matched = true;
          break;
        }
      }
    }

    if (matched) {
      matchedSurahs.push(entry.meta);
      for (const ar of entry.arabicAliases) arabicAliasesSet.add(ar);
      for (const lat of entry.latinAliases) latinAliasesSet.add(lat);
    }
  }

  return {
    matchedSurahs,
    arabicAliases: Array.from(arabicAliasesSet),
    latinAliases: Array.from(latinAliasesSet),
  };
}

export interface UnifiedParsedQuery {
  rawQuery: string;
  normalizedQuery: string;
  normQueryPlain: string;
  normalizedArabicQuery: string;
  substantiveLatinTokens: string[];
  tokenLatinVariants: Record<string, string[]>;
  tokenArabicAliases: Record<string, string[]>;
  arabicTokens: string[];
  arabicTokenVariants: Record<string, string[]>;
  surahMatch: CrossLingualSurahMatchResult;
  surahArabAliasesClean: string[];
  surahLatAliasesClean: string[];
  bridgedArabicHints: string[];
  needsArabicCheck: boolean;
  isSingleLiteralQuery: boolean;
}

export function parseUnifiedSearchQuery(
  query: string,
  extraArabicAliases: string[] = []
): UnifiedParsedQuery {
  const rawQuery = (query || '').trim();
  const normalizedQuery = normalizeSearch(rawQuery);
  const normQueryPlain = normalizedQuery.replace(/-/g, ' ');
  const normalizedSpace = normQueryPlain.replace(/\s+/g, ' ').trim();
  const normalizedArabicQuery = normalizeArabicSearch(
    rawQuery.replace(/[A-Za-z0-9_:-]+/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();

  const surahMatch = extractCrossLingualSurahAliases(rawQuery);
  const bridgedArabicSet = new Set<string>([
    ...surahMatch.arabicAliases.filter((a) => a.length >= 2),
    ...extraArabicAliases.map((a) => normalizeArabicSearch(a)).filter((a) => a.length >= 2),
  ]);

  const isPureNumericQuery = /^\d+$/.test(normalizedSpace);
  const rawWords = normalizedSpace
    ? normalizedSpace
        .split(/\s+/)
        .map((w) => w.replace(/^[^a-z0-9:]+|[^a-z0-9:]+$/g, ''))
        .filter((w) => (isPureNumericQuery ? w.length >= 1 : w.length >= 2))
    : [];

  const filteredTokens = rawWords.filter((w) => !UNIFIED_STOPWORDS.has(w));
  const substantiveLatinTokens = Array.from(
    new Set(filteredTokens.length > 0 ? filteredTokens : rawWords)
  );

  // Pra-kira varian ejaan BM/ID + kata dasar + padanan Arab bagi setiap token SEKALI sahaja setiap kueri
  const tokenLatinVariants: Record<string, string[]> = {};
  const tokenArabicAliases: Record<string, string[]> = {};

  for (const tok of substantiveLatinTokens) {
    const latVariants = new Set<string>([tok]);
    const directAlts = LATIN_VARIANT_MAP.get(tok);
    if (directAlts) {
      for (const alt of directAlts) latVariants.add(alt);
    }
    const stems = stemMalayToken(tok);
    for (const st of stems) {
      latVariants.add(st);
      const stAlts = LATIN_VARIANT_MAP.get(st);
      if (stAlts) {
        for (const alt of stAlts) latVariants.add(alt);
      }
    }
    tokenLatinVariants[tok] = Array.from(latVariants);

    const arOut = new Set<string>();
    for (const lv of latVariants) {
      const bridged = LATIN_TO_ARABIC_BRIDGE_MAP.get(lv);
      if (bridged) {
        for (const ar of bridged) {
          arOut.add(ar);
          bridgedArabicSet.add(ar);
        }
      }
    }
    for (const surah of surahMatch.matchedSurahs) {
      const cleanSurah = normalizeSearch(surah.nameMelayu).replace(/-/g, ' ');
      if (
        cleanSurah.split(/\s+/).includes(tok) ||
        (SURAH_EXTRA_LATIN_ALIASES[surah.number] ?? []).includes(tok)
      ) {
        const arSurah = normalizeArabicSearch(surah.nameArab);
        if (arSurah.length >= 2) arOut.add(arSurah);
      }
    }
    tokenArabicAliases[tok] = Array.from(arOut);
  }

  const arabicTokens = normalizedArabicQuery
    ? normalizedArabicQuery.split(/\s+/).filter((t) => t.length >= 2)
    : [];

  const arabicTokenVariants: Record<string, string[]> = {};
  for (const arTok of arabicTokens) {
    const arVars = new Set<string>([arTok]);
    const stripped = stripArabicDefinitePrefix(arTok);
    if (stripped && stripped.length >= 2) {
      arVars.add(stripped);
    }
    arabicTokenVariants[arTok] = Array.from(arVars);
  }

  const surahArabAliasesClean = surahMatch.arabicAliases.filter((a) => a.length >= 2);
  const surahLatAliasesClean = surahMatch.latinAliases
    .map((lat) => lat.replace(/-/g, ' ').trim())
    .filter((cl) => cl.length >= 4);

  const bridgedArabicHints = Array.from(bridgedArabicSet);
  const needsArabicCheck =
    normalizedArabicQuery.length >= 2 ||
    arabicTokens.length > 0 ||
    surahArabAliasesClean.length > 0 ||
    bridgedArabicHints.length > 0;

  const isSingleLiteralQuery =
    Boolean(normalizedQuery) && !normalizedQuery.includes(' ') && substantiveLatinTokens.length <= 1;

  return {
    rawQuery,
    normalizedQuery,
    normQueryPlain,
    normalizedArabicQuery,
    substantiveLatinTokens,
    tokenLatinVariants,
    tokenArabicAliases,
    arabicTokens,
    arabicTokenVariants,
    surahMatch,
    surahArabAliasesClean,
    surahLatAliasesClean,
    bridgedArabicHints,
    needsArabicCheck,
    isSingleLiteralQuery,
  };
}

interface PreNormalizedHay {
  latin: string;
  arab: string;
}

const daifEntryNormCache = new WeakMap<object, PreNormalizedHay>();
const genericEntryNormCache = new WeakMap<object, PreNormalizedHay>();
const hadithLatinNormCache = new WeakMap<Hadith, string>();
const hadithArabNormCache = new WeakMap<Hadith, string>();
const rijalNormCache = new WeakMap<Rijal, PreNormalizedHay>();
const rijalValuesCache = new WeakMap<Record<string, Rijal>, Rijal[]>();

function getOrCacheGenericNorm(
  obj: object,
  buildLatin: () => string,
  buildArab: () => string
): PreNormalizedHay {
  let cached = genericEntryNormCache.get(obj);
  if (!cached) {
    const latinRaw = buildLatin() || '';
    const arabRaw = buildArab() || '';
    cached = {
      latin: normalizeSearch(latinRaw).replace(/-/g, ' '),
      arab: arabRaw ? normalizeArabicSearch(arabRaw) : normalizeArabicSearch(latinRaw),
    };
    genericEntryNormCache.set(obj, cached);
  }
  return cached;
}

/**
 * Penilai padanan tunggal yang dikongsi oleh Bar Carian Utama (SearchModule).
 */
export function evaluateUnifiedSearchMatch(
  latinHaystack: string,
  arabicHaystack: string,
  parsed: UnifiedParsedQuery,
  preNormalized?: { latin: string; arab: string }
): { matched: boolean; score: number } {
  if (!parsed.normalizedQuery && !parsed.normalizedArabicQuery) {
    return { matched: true, score: 1 };
  }

  let normLatinHay: string;
  let normArabHay: string;
  if (preNormalized) {
    normLatinHay = preNormalized.latin;
    normArabHay = preNormalized.arab;
  } else {
    const combinedHay = arabicHaystack ? `${latinHaystack} ${arabicHaystack}` : latinHaystack;
    normLatinHay = normalizeSearch(combinedHay).replace(/-/g, ' ');
    normArabHay = parsed.needsArabicCheck
      ? normalizeArabicSearch(arabicHaystack ? `${arabicHaystack} ${latinHaystack}` : latinHaystack)
      : '';
  }

  const normQueryPlain = parsed.normQueryPlain;

  // 1. Padanan literal terus
  if (normQueryPlain && normLatinHay.includes(normQueryPlain)) {
    return { matched: true, score: 100 };
  }
  if (
    parsed.normalizedArabicQuery.length >= 2 &&
    normArabHay &&
    normArabHay.includes(parsed.normalizedArabicQuery)
  ) {
    return { matched: true, score: 98 };
  }

  // Jika carian hanyalah perkataan hentian tunggal tanpa token khusus
  if (
    parsed.substantiveLatinTokens.length === 0 &&
    parsed.arabicTokens.length === 0 &&
    parsed.surahMatch.matchedSurahs.length === 0
  ) {
    return { matched: false, score: 0 };
  }

  let score = 0;

  // 2. Pengesahan wajib Nama Surah
  let surahMatched = false;
  if (parsed.surahMatch.matchedSurahs.length > 0) {
    let surahArabMatched = false;
    if (normArabHay) {
      for (let i = 0; i < parsed.surahArabAliasesClean.length; i++) {
        if (normArabHay.includes(parsed.surahArabAliasesClean[i])) {
          surahArabMatched = true;
          break;
        }
      }
    }
    let surahLatMatched = false;
    if (!surahArabMatched) {
      for (let i = 0; i < parsed.surahLatAliasesClean.length; i++) {
        if (normLatinHay.includes(parsed.surahLatAliasesClean[i])) {
          surahLatMatched = true;
          break;
        }
      }
    }
    if (!surahArabMatched && !surahLatMatched) {
      return { matched: false, score: 0 };
    }
    surahMatched = true;
    score += 55;
  }

  // 3. Padanan token Arab (termasuk penguguran awalan ال / و / ب / ف / ل)
  if (parsed.arabicTokens.length > 0) {
    let arHits = 0;
    if (normArabHay) {
      for (let i = 0; i < parsed.arabicTokens.length; i++) {
        const arTok = parsed.arabicTokens[i];
        const arVariants = parsed.arabicTokenVariants[arTok] ?? [arTok];
        for (let v = 0; v < arVariants.length; v++) {
          if (normArabHay.includes(arVariants[v])) {
            arHits += 1;
            break;
          }
        }
      }
    }
    const arRequired =
      parsed.arabicTokens.length >= 3 ? Math.ceil(parsed.arabicTokens.length * 0.6) : 1;
    if (arHits < arRequired && !surahMatched) {
      return { matched: false, score: 0 };
    }
    score += arHits * 22;
    if (parsed.substantiveLatinTokens.length === 0) {
      return { matched: true, score };
    }
  }

  // 4. Padanan token substantif Latin, varian ejaan BM/ID, kata dasar, atau padanan sinonim Arabnya
  let tokenHits = 0;
  for (let i = 0; i < parsed.substantiveLatinTokens.length; i++) {
    const tok = parsed.substantiveLatinTokens[i];
    if (normLatinHay.includes(tok)) {
      tokenHits += 1;
      score += 24;
      continue;
    }

    let matchedVariant = false;
    const latVariants = parsed.tokenLatinVariants[tok];
    if (latVariants && latVariants.length > 1) {
      for (let v = 1; v < latVariants.length; v++) {
        if (normLatinHay.includes(latVariants[v])) {
          tokenHits += 1;
          score += 20;
          matchedVariant = true;
          break;
        }
      }
    }
    if (matchedVariant) continue;

    if (normArabHay) {
      const arabAliases = parsed.tokenArabicAliases[tok];
      if (arabAliases && arabAliases.length > 0) {
        for (let j = 0; j < arabAliases.length; j++) {
          if (normArabHay.includes(arabAliases[j])) {
            tokenHits += 1;
            score += 18;
            break;
          }
        }
      }
    }
  }

  // Semak petunjuk konsep Arab tambahan
  let extraConceptHits = 0;
  if (normArabHay && parsed.bridgedArabicHints.length > 0) {
    for (let i = 0; i < parsed.bridgedArabicHints.length; i++) {
      if (normArabHay.includes(parsed.bridgedArabicHints[i])) {
        extraConceptHits += 1;
        score += 8;
      }
    }
  }

  const totalSubstantive = parsed.substantiveLatinTokens.length;
  if (surahMatched) {
    return { matched: true, score: score + (extraConceptHits > 0 ? 15 : 0) };
  }

  if (totalSubstantive === 1) {
    return { matched: tokenHits >= 1, score };
  }
  if (totalSubstantive >= 2) {
    const required = totalSubstantive >= 3 ? Math.ceil(totalSubstantive * 0.6) : 2;
    if (tokenHits >= required || (tokenHits >= 1 && extraConceptHits >= 2 && score >= 45)) {
      return { matched: true, score };
    }
  }

  return { matched: false, score: 0 };
}

const activeCorpusLoadIds = new Set<string>();

function truncateSearchExcerpt(text: unknown, maxLen = 360): string {
  if (text === null || text === undefined) return '';
  const cleaned = String(text).replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen).trimEnd()}…`;
}

async function runWithConcurrency(
  tasks: Array<() => Promise<unknown>>,
  concurrency = 2
): Promise<void> {
  if (tasks.length === 0) return;
  let index = 0;
  const workerCount = Math.min(concurrency, tasks.length);
  const workers = Array.from({ length: workerCount }, async () => {
    while (index < tasks.length) {
      const current = index++;
      try {
        await tasks[current]();
      } catch {
        // ignore individual book load errors
      }
    }
  });
  await Promise.allSettled(workers);
}

/**
 * Memuatkan korpus JSON ringan mengikut modul aktif (concurrency 2, tanpa CDN hydrate penuh
 * serentak) supaya penggunaan RAM kekal rendah dan pelayar tidak pernah crash / OOM.
 */
export async function ensureCrossBookCorporaLoaded(options?: {
  includeSecondary?: boolean;
  includeAllMazhab?: boolean;
  timeoutMs?: number;
  moduleHint?: string;
}): Promise<void> {
  const timeoutMs = options?.timeoutMs ?? 2500;
  const hint = options?.moduleHint ?? 'semua';

  // Tab yang tidak memerlukan korpus Mustalah/Mazhab luaran
  if (hint === 'hadis' || hint === 'quran' || hint === 'perawi' || hint === 'asbab') {
    return;
  }

  const tasks: Array<() => Promise<unknown>> = [];
  const seenKeys = new Set<string>();

  const enqueueDaif = (maxCount = 5) => {
    let added = 0;
    for (const daifId of Object.keys(DAIF_MAUDU_CORPUS_META)) {
      if (added >= maxCount) break;
      const key = `daif:${daifId}`;
      if (seenKeys.has(key) || activeCorpusLoadIds.has(key) || getCachedDaifBookCorpus(daifId)) {
        continue;
      }
      seenKeys.add(key);
      activeCorpusLoadIds.add(key);
      added += 1;
      tasks.push(() =>
        loadDaifBookCorpus(daifId)
          .catch(() => null)
          .finally(() => activeCorpusLoadIds.delete(key))
      );
    }
  };

  const enqueueLightweightMustalahIds = (ids: string[], maxCount = 5) => {
    let added = 0;
    for (const id of ids) {
      if (added >= maxCount) break;
      const key = `corpus:${id}`;
      if (
        seenKeys.has(key) ||
        activeCorpusLoadIds.has(key) ||
        getCachedMustalahBookCorpus(id)
      ) {
        continue;
      }
      seenKeys.add(key);
      activeCorpusLoadIds.add(key);
      added += 1;
      tasks.push(() =>
        loadMustalahBookCorpus(id, {
          skipRemoteTurathHydrate: true,
          skipIdbSave: true,
        })
          .catch(() => null)
          .finally(() => activeCorpusLoadIds.delete(key))
      );
    }
  };

  if (hint === 'tafsir') {
    enqueueLightweightMustalahIds(Object.keys(TAFSIR_CORPUS_META), 5);
  } else if (hint === 'tauhid') {
    enqueueLightweightMustalahIds(Object.keys(TAUHID_CORPUS_META), 6);
  } else if (hint === 'darjat') {
    const darjatIds = [
      ...Object.keys(TAKHRIJ_CORPUS_META),
      ...MUSTALAH_BOOKS_FULL_DATA.filter((b) => b.group !== 'hadis-daif-maudu').map((b) => b.id),
    ].filter((id) => Boolean(MUSTALAH_CORPUS_META[id]));
    enqueueLightweightMustalahIds(darjatIds, 6);
  } else if (hint === 'sirah') {
    tasks.push(() => ensureSirahIdbCacheLoaded().catch(() => []));
    enqueueLightweightMustalahIds(Object.keys(SIRAH_CORPUS_META), 4);
  } else if (hint === 'mazhab') {
    enqueueLightweightMustalahIds(PRIMARY_23_MAZHAB_BOOK_IDS, 6);
  } else if (hint === 'hadis-daif') {
    enqueueDaif(5);
  } else {
    // Mod 'semua': hanya muatkan korpus ringan (Daif + Sirah IDB) kerana semua modul lain
    // sudah mempunyai indeks bab/entri terbina dalam memori tanpa perlu memuatkan 75 kitab penuh.
    enqueueDaif(5);
    tasks.push(() => ensureSirahIdbCacheLoaded().catch(() => []));
  }

  if (tasks.length === 0) return;

  const runPromise = runWithConcurrency(tasks, 2);
  await Promise.race([
    runPromise,
    new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
  ]);
}

export interface UnifiedHadisDaifItem {
  id: string;
  bookId: string;
  bookTitle: string;
  author: string;
  babTitle: string;
  noAsal?: string;
  vol?: string;
  grade: HadithStatus;
  gradeLabel: string;
  matanArab: string;
  terjemahan: string;
  sebabPenilaian: string;
  hukumArab?: string;
  takhrijArab?: string;
  score: number;
}

export function searchUnifiedHadisDaif(params: {
  query: string;
  bookIdFilter?: string | null;
  limit?: number;
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
  enrichTopTranslations?: boolean;
  extraArabicAliases?: string[];
}): UnifiedHadisDaifItem[] {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  const daifBooks = MUSTALAH_BOOKS_FULL_DATA.filter((b) => b.group === 'hadis-daif-maudu');
  const limit = params.limit ?? (parsed.normalizedQuery ? 48 : 30);
  const items: UnifiedHadisDaifItem[] = [];
  const seen = new Set<string>();

  for (const book of daifBooks) {
    if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;

    for (const bab of book.senaraiBab) {
      const latinHay = `${book.judul} ${book.judulRingkas} ${book.pengarang} ${bab.tajukBab} ${bab.terjemahanPetikan} ${bab.huraianBab} ${bab.kaedahPenilaian}`;
      const arabHay = `${bab.tajukArab} ${bab.petikanArab}`;
      const evalRes = evaluateUnifiedSearchMatch(latinHay, arabHay, parsed);
      if (evalRes.matched) {
        const key = `${book.id}-bab-${bab.noBab}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const inferredGrade: HadithStatus = /maudu|palsu/i.test(bab.contohDarjatAtauHukum)
          ? "Maudu'"
          : 'Daif';
        items.push({
          id: key,
          bookId: book.id,
          bookTitle: book.judul,
          author: `${book.pengarang} (${book.tahunWafat})`,
          babTitle: bab.tajukBab,
          noAsal: String(bab.noBab),
          grade: inferredGrade,
          gradeLabel: bab.contohDarjatAtauHukum,
          matanArab: bab.petikanArab,
          terjemahan: bab.terjemahanPetikan,
          sebabPenilaian: `${bab.huraianBab} (${bab.kaedahPenilaian})`,
          score: evalRes.score + 5,
        });
      }
    }

    const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;
    const cachedDaif = getCachedDaifBookCorpus(book.id);
    if (cachedDaif?.hadiths?.length && (!isEmptyQuery || items.length < limit)) {
      const maxBookScanMatches = isEmptyQuery ? limit : limit * 3;
      for (const entry of cachedDaif.hadiths) {
        if (items.length >= maxBookScanMatches) break;
        if (isEmptyQuery) {
          const key = `${book.id}-json-${entry.n}`;
          if (seen.has(key)) continue;
          seen.add(key);
          items.push({
            id: key,
            bookId: book.id,
            bookTitle: book.judul,
            author: `${book.pengarang} (${book.tahunWafat})`,
            babTitle: `Hadis #${entry.noAsal} — ${entry.bab}`,
            noAsal: entry.noAsal,
            vol: entry.vol,
            grade: entry.grade,
            gradeLabel: `${entry.grade}${entry.hukumArab ? ` · ${entry.hukumArab}` : ''}`,
            matanArab: entry.matanArab,
            terjemahan: entry.terjemahanMelayu ?? '',
            sebabPenilaian: entry.takhrijArab || entry.hukumArab || '',
            hukumArab: entry.hukumArab,
            takhrijArab: entry.takhrijArab,
            score: 1,
          });
          continue;
        }
        let preNorm = daifEntryNormCache.get(entry);
        if (!preNorm) {
          const latinHay = `${book.judul} ${book.judulRingkas} ${book.pengarang} ${entry.noAsal ?? ''} ${entry.bab ?? ''} ${entry.terjemahanMelayu ?? ''} ${entry.grade ?? ''}`;
          const arabHay = `${entry.matanArab ?? ''} ${entry.hukumArab ?? ''} ${entry.takhrijArab ?? ''}`;
          preNorm = {
            latin: normalizeSearch(latinHay).replace(/-/g, ' '),
            arab: normalizeArabicSearch(arabHay),
          };
          daifEntryNormCache.set(entry, preNorm);
        }
        const evalRes = evaluateUnifiedSearchMatch('', '', parsed, preNorm);
        if (evalRes.matched) {
          const key = `${book.id}-json-${entry.n}`;
          if (seen.has(key)) continue;
          seen.add(key);
          const precisionBonus =
            entry.noAsal && (entry.matanArab || '').length <= 260 ? 6 : 0;
          items.push({
            id: key,
            bookId: book.id,
            bookTitle: book.judul,
            author: `${book.pengarang} (${book.tahunWafat})`,
            babTitle: `Hadis #${entry.noAsal} — ${entry.bab}`,
            noAsal: entry.noAsal,
            vol: entry.vol,
            grade: entry.grade,
            gradeLabel: `${entry.grade}${entry.hukumArab ? ` · ${entry.hukumArab}` : ''}`,
            matanArab: entry.matanArab,
            terjemahan: entry.terjemahanMelayu ?? '',
            sebabPenilaian: entry.takhrijArab || entry.hukumArab || '',
            hukumArab: entry.hukumArab,
            takhrijArab: entry.takhrijArab,
            score: evalRes.score + precisionBonus,
          });
        }
      }
    }
  }

  if (!params.bookIdFilter) {
    for (const spec of MUSTALAH_SPECIMENS) {
      const latinHay = `${spec.terjemahan} ${spec.sebabPenilaian} ${spec.sumberKitabMustalah} ${spec.panduanAmalan}`;
      const evalRes = evaluateUnifiedSearchMatch(latinHay, spec.lafazArab, parsed);
      if (evalRes.matched) {
        const key = `spec-${spec.id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        items.push({
          id: key,
          bookId: 'al-mauduat-ibn-al-jawzi',
          bookTitle: spec.sumberKitabMustalah,
          author: 'Koleksi Kitab Saringan Da’if & Maudu’',
          babTitle: 'Spesimen Pendidikan Mustalah',
          grade: spec.gradeKey === 'Maudu' ? "Maudu'" : 'Daif',
          gradeLabel: spec.gradeKey === 'Maudu' ? "Maudu' (Palsu)" : "Da'if (Lemah)",
          matanArab: spec.lafazArab,
          terjemahan: spec.terjemahan,
          sebabPenilaian: `${spec.sebabPenilaian} — ${spec.panduanAmalan}`,
          score: evalRes.score,
        });
      }
    }
  }

  const sorted = items.sort((a, b) => b.score - a.score).slice(0, limit);

  if (params.enrichTopTranslations) {
    return sorted.map((item) => {
      if (item.terjemahan && !isPlaceholderOrEmptyMalay(item.terjemahan)) {
        return {
          ...item,
          terjemahan: normalizeToMalaysianMalayText(item.terjemahan),
        };
      }
      if (!item.matanArab) return item;
      const checked = runDoubleCheckAndKaedahMustakim({
        entryId: item.id,
        bookId: item.bookId,
        bookTitle: item.bookTitle,
        noAsal: item.noAsal ?? '',
        bab: item.babTitle,
        matanArab: item.matanArab,
        hukumArab: item.hukumArab,
        takhrijArab: item.takhrijArab,
        terjemahanAsal: item.terjemahan,
        grade: item.grade,
        hadithList: params.hadithList,
        kitabMap: params.kitabMap,
      });
      return {
        ...item,
        terjemahan: checked.terjemahanMatanMustakim,
      };
    });
  }

  return sorted;
}

/**
 * Kiraan skor keutamaan hadis secara pantas tanpa memperuntukkan objek penuh
 * getHadithIntelligence untuk puluhan ribu rekod semasa carian.
 */
function computeFastHadithRank(hadith: Hadith): {
  tier: 1 | 2 | 3;
  score: number;
  label: string;
  narrationCount: number;
} {
  const isSahih = hadith.status === 'Sahih' || hadith.status === 'Sahih Li Ghairihi';
  const isBukhariMuslim = hadith.kitabId === 'bukhari' || hadith.kitabId === 'muslim';
  const isWeakOrMaudu = hadith.status === 'Daif' || hadith.status === "Maudu'";

  const relatedLen = hadith.hadisBerkaitanIds?.length ?? 0;
  const altNumLen = hadith.penomboranLain?.length ?? 0;
  const narrationCount = Math.max(
    1,
    relatedLen + altNumLen + (isBukhariMuslim ? 3 : isSahih ? 2 : 1)
  );
  const isMuttafaqunAlaih =
    isBukhariMuslim &&
    (relatedLen > 0 || (hadith.ulasanDarjat ? /muttafaqun/i.test(hadith.ulasanDarjat) : false));

  if (isWeakOrMaudu) {
    return {
      tier: 3,
      score: hadith.status === 'Daif' ? 400 : 100,
      label: `Semakan Mustalah · Darjat ${hadith.status}`,
      narrationCount,
    };
  }

  if (narrationCount >= 8) {
    return {
      tier: 1,
      score:
        3000 +
        narrationCount * 40 +
        (isMuttafaqunAlaih ? 20 : 0) +
        (isBukhariMuslim ? 10 : 0),
      label: `Keutamaan 1 · Diriwayatkan dalam ${narrationCount} Kitab (Banyak Jalur / Syawahid)`,
      narrationCount,
    };
  }

  if (isSahih) {
    return {
      tier: 2,
      score:
        2000 +
        (isMuttafaqunAlaih ? 100 : 0) +
        (isBukhariMuslim ? 50 : 0) +
        narrationCount * 10,
      label: isMuttafaqunAlaih
        ? 'Keutamaan 2 · Darjat Sahih (Muttafaqun ‘Alaih)'
        : 'Keutamaan 2 · Darjat Sahih',
      narrationCount,
    };
  }

  return {
    tier: 3,
    score: 1000 + narrationCount * 10,
    label: `Keutamaan 3 · Darjat ${hadith.status}`,
    narrationCount,
  };
}

export function computeHadithPriorityScore(hadith: Hadith): {
  tier: 1 | 2 | 3;
  score: number;
  label: string;
} {
  const intel = getHadithIntelligence(hadith);
  const isSahih = hadith.status === 'Sahih' || hadith.status === 'Sahih Li Ghairihi';
  const isBukhariMuslim = hadith.kitabId === 'bukhari' || hadith.kitabId === 'muslim';
  const isWeakOrMaudu = hadith.status === 'Daif' || hadith.status === "Maudu'";

  if (isWeakOrMaudu) {
    return {
      tier: 3,
      score: hadith.status === 'Daif' ? 400 : 100,
      label: `Semakan Mustalah · Darjat ${hadith.status}`,
    };
  }

  if (intel.narrationCount >= 8) {
    return {
      tier: 1,
      score:
        3000 +
        intel.narrationCount * 40 +
        (intel.isMuttafaqunAlaih ? 20 : 0) +
        (isBukhariMuslim ? 10 : 0),
      label: `Keutamaan 1 · Diriwayatkan dalam ${intel.narrationCount} Kitab (Banyak Jalur / Syawahid)`,
    };
  }

  if (isSahih) {
    return {
      tier: 2,
      score:
        2000 +
        (intel.isMuttafaqunAlaih ? 100 : 0) +
        (isBukhariMuslim ? 50 : 0) +
        intel.narrationCount * 10,
      label: intel.isMuttafaqunAlaih
        ? 'Keutamaan 2 · Darjat Sahih (Muttafaqun ‘Alaih)'
        : 'Keutamaan 2 · Darjat Sahih',
    };
  }

  return {
    tier: 3,
    score: 1000 + intel.narrationCount * 10,
    label: `Keutamaan 3 · Darjat ${hadith.status}`,
  };
}

const perawiVariantsCache = new WeakMap<Rijal, string>();
function getCachedPerawiVariants(perawi: Rijal | undefined): string {
  if (!perawi) return '';
  let v = perawiVariantsCache.get(perawi);
  if (v === undefined) {
    v = getPerawiSpellingInfo(perawi).variants.join(' ');
    perawiVariantsCache.set(perawi, v);
  }
  return v;
}

function getHadithPreNorm(
  h: Hadith,
  kitabMap: Record<string, Kitab>,
  rijalMap: Record<string, Rijal>,
  needsArabic: boolean
): PreNormalizedHay {
  let latin = hadithLatinNormCache.get(h);
  if (latin === undefined) {
    const kitab = kitabMap[h.kitabId];
    const perawi = rijalMap[h.perawiUtamaId];
    const perawiVariants = getCachedPerawiVariants(perawi);
    let chainNames = '';
    if (Array.isArray(h.sanadChain) && h.sanadChain.length > 0) {
      const parts: string[] = [];
      for (let i = 0; i < h.sanadChain.length; i++) {
        const n = h.sanadChain[i];
        if (n?.nama) parts.push(String(n.nama));
      }
      chainNames = parts.join(' ');
    }
    const faedahText = Array.isArray(h.faedah) ? h.faedah.join(' ') : '';
    const rawLatin = `${h.sanadTerjemahan ?? ''} ${h.terjemahan ?? ''} ${h.bab ?? ''} ${h.topik ?? ''} ${h.noHadith ?? ''} ${h.status ?? ''} ${h.ulasanDarjat ?? ''} ${h.afdaliyyahNote ?? ''} ${faedahText} ${kitab?.nama ?? ''} ${h.kitabId ?? ''} ${perawi?.nama ?? ''} ${perawiVariants} ${chainNames}`;
    latin = normalizeSearch(rawLatin).replace(/-/g, ' ');
    hadithLatinNormCache.set(h, latin);
  }

  if (!needsArabic) {
    return { latin, arab: '' };
  }

  let arab = hadithArabNormCache.get(h);
  if (arab === undefined) {
    let chainArab = '';
    if (Array.isArray(h.sanadChain) && h.sanadChain.length > 0) {
      const parts: string[] = [];
      for (let i = 0; i < h.sanadChain.length; i++) {
        const n = h.sanadChain[i];
        if (n?.namaArab) parts.push(String(n.namaArab));
      }
      chainArab = parts.join(' ');
    }
    arab = normalizeArabicSearch(`${h.matanArab ?? ''} ${h.sanadArab ?? ''} ${chainArab}`);
    hadithArabNormCache.set(h, arab);
  }

  return { latin, arab };
}

export interface RankedHadithSearchItem {
  hadith: Hadith;
  rank: { tier: 1 | 2 | 3; score: number; label: string };
  matchScore: number;
  narrationCount: number;
}

export function searchUnifiedHadith18(params: {
  query: string;
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  rijalMap?: Record<string, Rijal>;
  bookIdFilter?: string | null;
  priorityMode?: UnifiedSearchPriorityMode;
  extraArabicAliases?: string[];
  limit?: number;
}): RankedHadithSearchItem[] {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  const priorityMode = params.priorityMode ?? 'keutamaan';
  const rijalMap = params.rijalMap ?? {};
  const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;
  const maxResults = params.limit ?? (isEmptyQuery ? 120 : 250);
  const maxCandidates = isEmptyQuery ? maxResults : 1200;

  const candidates: RankedHadithSearchItem[] = [];
  const list = params.hadithList;
  const len = list.length;

  for (let i = 0; i < len; i++) {
    const h = list[i];
    if (params.bookIdFilter && h.kitabId !== params.bookIdFilter) continue;

    if (priorityMode === 'maqbul' && !isMaqbulStatus(h.status)) continue;
    if (priorityMode === 'sahih' && h.status !== 'Sahih' && h.status !== 'Sahih Li Ghairihi')
      continue;
    if (priorityMode === 'hasan' && h.status !== 'Hasan' && h.status !== 'Hasan Sahih')
      continue;
    if (priorityMode === 'daif' && h.status !== 'Daif') continue;
    if (priorityMode === 'maudu' && h.status !== "Maudu'") continue;

    if (isEmptyQuery) {
      const fastRank = computeFastHadithRank(h);
      if (priorityMode === 'terbanyak' && fastRank.narrationCount < 6) continue;
      candidates.push({
        hadith: h,
        rank: { tier: fastRank.tier, score: fastRank.score, label: fastRank.label },
        matchScore: 1,
        narrationCount: fastRank.narrationCount,
      });
      if (candidates.length >= maxCandidates) break;
      continue;
    }

    const preNorm = getHadithPreNorm(h, params.kitabMap, rijalMap, parsed.needsArabicCheck);
    const evalRes = evaluateUnifiedSearchMatch('', '', parsed, preNorm);
    if (!evalRes.matched) continue;

    const fastRank = computeFastHadithRank(h);
    if (priorityMode === 'terbanyak' && fastRank.narrationCount < 6) continue;

    candidates.push({
      hadith: h,
      rank: { tier: fastRank.tier, score: fastRank.score, label: fastRank.label },
      matchScore: evalRes.score,
      narrationCount: fastRank.narrationCount,
    });
    if (candidates.length >= maxCandidates) break;
  }

  candidates.sort((a, b) => {
    if (priorityMode === 'terbanyak') {
      return b.narrationCount - a.narrationCount || b.matchScore - a.matchScore;
    }
    if (b.matchScore !== a.matchScore && !isEmptyQuery) {
      // Utamakan padanan teks yang lebih tepat diikuti darjat hadis
      return b.matchScore - a.matchScore || b.rank.score - a.rank.score;
    }
    return b.rank.score - a.rank.score;
  });

  return candidates.slice(0, maxResults);
}

/**
 * Carian hadis secara tak segerak (time-sliced / chunked) yang memberi laluan kepada
 * browser event loop setiap ~12ms supaya UI tidak sesekali freeze walaupun merentas 65,555+ hadis.
 */
export async function searchUnifiedHadith18Async(params: {
  query: string;
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  rijalMap?: Record<string, Rijal>;
  bookIdFilter?: string | null;
  priorityMode?: UnifiedSearchPriorityMode;
  extraArabicAliases?: string[];
  limit?: number;
  isCancelled?: () => boolean;
}): Promise<RankedHadithSearchItem[]> {
  const candidates: RankedHadithSearchItem[] = [];
  try {
    const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
    const priorityMode = params.priorityMode ?? 'keutamaan';
    const rijalMap = params.rijalMap ?? {};
    const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;
    const maxResults = Math.min(30, Math.max(1, params.limit ?? 15));
    const maxCandidates = isEmptyQuery ? maxResults : Math.min(120, maxResults * 6);

    const list = params.hadithList;
    const len = list.length;

    let sliceStart = performance.now();
    const CHUNK_CHECK = 180;

    for (let i = 0; i < len; i++) {
      if (i > 0 && i % CHUNK_CHECK === 0) {
        if (params.isCancelled?.()) return [];
        if (performance.now() - sliceStart >= 10) {
          await yieldToUiThread();
          if (params.isCancelled?.()) return [];
          sliceStart = performance.now();
        }
      }

      const h = list[i];
      if (!h || typeof h !== 'object') continue;
      if (params.bookIdFilter && h.kitabId !== params.bookIdFilter) continue;

      if (priorityMode === 'maqbul' && !isMaqbulStatus(h.status)) continue;
      if (priorityMode === 'sahih' && h.status !== 'Sahih' && h.status !== 'Sahih Li Ghairihi')
        continue;
      if (priorityMode === 'hasan' && h.status !== 'Hasan' && h.status !== 'Hasan Sahih')
        continue;
      if (priorityMode === 'daif' && h.status !== 'Daif') continue;
      if (priorityMode === 'maudu' && h.status !== "Maudu'") continue;

      if (isEmptyQuery) {
        const fastRank = computeFastHadithRank(h);
        if (priorityMode === 'terbanyak' && fastRank.narrationCount < 6) continue;
        candidates.push({
          hadith: h,
          rank: { tier: fastRank.tier, score: fastRank.score, label: fastRank.label },
          matchScore: 1,
          narrationCount: fastRank.narrationCount,
        });
        if (candidates.length >= maxCandidates) break;
        continue;
      }

      const preNorm = getHadithPreNorm(h, params.kitabMap, rijalMap, parsed.needsArabicCheck);
      const evalRes = evaluateUnifiedSearchMatch('', '', parsed, preNorm);
      if (!evalRes.matched) continue;

      const fastRank = computeFastHadithRank(h);
      if (priorityMode === 'terbanyak' && fastRank.narrationCount < 6) continue;

      candidates.push({
        hadith: h,
        rank: { tier: fastRank.tier, score: fastRank.score, label: fastRank.label },
        matchScore: evalRes.score,
        narrationCount: fastRank.narrationCount,
      });
      if (candidates.length >= maxCandidates) break;
    }

    if (params.isCancelled?.()) return [];

    candidates.sort((a, b) => {
      if (priorityMode === 'terbanyak') {
        return b.narrationCount - a.narrationCount || b.matchScore - a.matchScore;
      }
      if (b.matchScore !== a.matchScore && !isEmptyQuery) {
        return b.matchScore - a.matchScore || b.rank.score - a.rank.score;
      }
      return b.rank.score - a.rank.score;
    });

    return candidates.slice(0, maxResults);
  } catch {
    return [];
  } finally {
    candidates.length = 0;
  }
}

export function searchUnifiedQuran(params: {
  query: string;
  dynamicQuranMatches?: QuranAyahSearchResult[];
  limit?: number;
}) {
  const parsed = parseUnifiedSearchQuery(params.query);
  const items: {
    surahNum: number;
    surahName: string;
    ayahNum: number;
    arabic: string;
    malay: string;
  }[] = [];
  const seen = new Set<string>();

  const offlineResults = searchOfflineQuranVerses(params.query || '');
  for (const r of offlineResults) {
    const key = `${r.surahNum}:${r.ayahNum}`;
    if (!seen.has(key)) {
      seen.add(key);
      items.push({
        surahNum: r.surahNum,
        surahName: r.surahName,
        ayahNum: r.ayahNum,
        arabic: r.arabic,
        malay: r.malay,
      });
    }
  }

  const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;
  const maxQuran = params.limit ?? (isEmptyQuery ? 30 : 80);

  Object.entries(OFFLINE_SURAHS).forEach(([sNumStr, ayahs]) => {
    if (items.length >= maxQuran) return;
    const sNum = Number(sNumStr);
    const meta = SURAH_LIST.find((s) => s.number === sNum);
    for (const a of ayahs) {
      if (items.length >= maxQuran) break;
      const key = `${sNum}:${a.ayahNumber}`;
      if (seen.has(key)) continue;

      if (isEmptyQuery) {
        seen.add(key);
        items.push({
          surahNum: sNum,
          surahName: meta?.nameMelayu ?? `Surah ${sNum}`,
          ayahNum: a.ayahNumber,
          arabic: a.arabic,
          malay: a.malay,
        });
        continue;
      }

      const preNorm = getOrCacheGenericNorm(
        a,
        () => `${meta?.nameMelayu ?? ''} ${meta?.meaningMelayu ?? ''} ${sNum}:${a.ayahNumber} ${a.malay}`,
        () => `${meta?.nameArab ?? ''} ${a.arabic}`
      );
      if (evaluateUnifiedSearchMatch('', '', parsed, preNorm).matched) {
        seen.add(key);
        items.push({
          surahNum: sNum,
          surahName: meta?.nameMelayu ?? `Surah ${sNum}`,
          ayahNum: a.ayahNumber,
          arabic: a.arabic,
          malay: a.malay,
        });
      }
    }
  });

  for (const dq of params.dynamicQuranMatches ?? []) {
    if (items.length >= maxQuran) break;
    const key = `${dq.surahNum}:${dq.ayahNum}`;
    if (!seen.has(key)) {
      seen.add(key);
      items.push({
        surahNum: dq.surahNum,
        surahName: dq.surahName,
        ayahNum: dq.ayahNum,
        arabic: dq.arabic,
        malay: dq.malay,
      });
    }
  }

  return items.slice(0, maxQuran);
}

export interface UnifiedTafsirItem {
  bookId: string;
  bookName: string;
  bookNameArab: string;
  author: string;
  surahLabel: string;
  surahNum?: number;
  ayahNum?: number;
  titleMs: string;
  titleAr: string;
  arabicExcerpt: string;
  malayTranslation: string;
  score: number;
}

export function searchUnifiedTafsir(params: {
  query: string;
  bookIdFilter?: string | null;
  limit?: number;
  extraArabicAliases?: string[];
}): UnifiedTafsirItem[] {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  const flat: UnifiedTafsirItem[] = [];
  const seen = new Set<string>();

  const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;
  const limit = params.limit ?? (parsed.normalizedQuery ? 48 : 30);
  const maxCollect = isEmptyQuery ? limit : limit * 3;

  for (const book of TAFSIR_BOOKS_DATA) {
    if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
    if (flat.length >= maxCollect) break;

    for (const bab of book.senaraiBab) {
      if (flat.length >= maxCollect) break;
      const surahLabel = bab.quranRef?.label ?? `Bab ${bab.noBab}`;
      const evalRes = isEmptyQuery
        ? { matched: true, score: 1 }
        : evaluateUnifiedSearchMatch(
            '',
            '',
            parsed,
            getOrCacheGenericNorm(
              bab,
              () =>
                `${book.nama} ${book.namaRingkas} ${book.pengarang} ${surahLabel} ${bab.tajukBab} ${bab.terjemahanPetikan} ${bab.huraianBab}`,
              () => `${book.namaArab} ${bab.tajukArab} ${bab.petikanArab}`
            )
          );
      if (evalRes.matched) {
        const key = `${book.id}-bab-${bab.noBab}`;
        if (seen.has(key)) continue;
        seen.add(key);
        flat.push({
          bookId: book.id,
          bookName: book.nama,
          bookNameArab: book.namaArab,
          author: `${book.pengarang} (${book.tahunWafat})`,
          surahLabel,
          surahNum: bab.quranRef?.surahNum,
          ayahNum: bab.quranRef?.ayahNum,
          titleMs: bab.tajukBab,
          titleAr: bab.tajukArab,
          arabicExcerpt: bab.petikanArab,
          malayTranslation: `${bab.terjemahanPetikan} — ${bab.huraianBab}`,
          score: evalRes.score,
        });
      }
    }

    const cachedTafsir = getCachedMustalahBookCorpus(book.id);
    const perBookCap = params.bookIdFilter ? maxCollect : Math.max(12, Math.ceil(limit / 2));
    let bookCollected = 0;

    // Utamakan korpus penuh halaman Turath (22,930+ halaman merentas 5 kitab tafsir)
    if (cachedTafsir?.halaman?.length && flat.length < maxCollect && bookCollected < perBookCap) {
      for (let idx = 0; idx < cachedTafsir.halaman.length; idx++) {
        if (flat.length >= maxCollect || bookCollected >= perBookCap) break;
        const page: CorpusHalamanItem = cachedTafsir.halaman[idx];
        const jilidStr = page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
        const msStr = page.muka_surat !== undefined && page.muka_surat !== null ? String(page.muka_surat) : String(idx + 1);
        const surahLabel = `Jilid ${jilidStr} · Hlm. ${msStr}`;
        const evalRes = isEmptyQuery
          ? { matched: true, score: 1 }
          : evaluateUnifiedSearchMatch(
              '',
              '',
              parsed,
              getOrCacheGenericNorm(
                page,
                () =>
                  `${book.nama} ${book.namaRingkas} ${book.pengarang} ${surahLabel} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                () => `${book.namaArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`
              )
            );
        if (evalRes.matched) {
          const key = `${book.id}-hlm-${page.id ?? `${jilidStr}-${msStr}-${idx}`}`;
          if (seen.has(key)) continue;
          seen.add(key);
          bookCollected += 1;
          flat.push({
            bookId: book.id,
            bookName: book.nama,
            bookNameArab: book.namaArab,
            author: `${book.pengarang} (${book.tahunWafat})`,
            surahLabel,
            titleMs: page.tajuk_melayu || page.tajuk || `${book.namaRingkas} (${surahLabel})`,
            titleAr: page.tajuk || book.namaArab,
            arabicExcerpt: truncateSearchExcerpt(page.teks_arab, 420),
            malayTranslation: truncateSearchExcerpt(
              page.terjemahan_melayu || `Teks penuh ${book.namaRingkas} (${surahLabel}). Klik untuk membaca dalam Modul Tafsir.`,
              420
            ),
            score: evalRes.score,
          });
        }
      }
    }

    if (cachedTafsir?.entries?.length && flat.length < maxCollect && bookCollected < perBookCap) {
      for (const entry of cachedTafsir.entries) {
        if (flat.length >= maxCollect || bookCollected >= perBookCap) break;
        const surahLabel = entry.quranRef?.label ?? entry.vol ?? `Poin #${entry.n}`;
        const evalRes = isEmptyQuery
          ? { matched: true, score: 1 }
          : evaluateUnifiedSearchMatch(
              '',
              '',
              parsed,
              getOrCacheGenericNorm(
                entry,
                () =>
                  `${book.nama} ${book.namaRingkas} ${surahLabel} ${entry.tajukSub ?? ''} ${entry.terjemahanMelayu ?? ''} ${entry.ringkasan ?? ''}`,
                () => `${book.namaArab} ${entry.bab} ${entry.matanArab} ${entry.syarahArab ?? ''}`
              )
            );
        if (evalRes.matched) {
          const key = `${book.id}-json-${entry.n}`;
          if (seen.has(key)) continue;
          seen.add(key);
          bookCollected += 1;
          flat.push({
            bookId: book.id,
            bookName: book.nama,
            bookNameArab: book.namaArab,
            author: `${book.pengarang} (${book.tahunWafat})`,
            surahLabel,
            surahNum: entry.quranRef?.surahNum,
            ayahNum: entry.quranRef?.ayahNum,
            titleMs: entry.tajukSub ?? entry.bab,
            titleAr: entry.bab,
            arabicExcerpt: truncateSearchExcerpt(entry.matanArab, 420),
            malayTranslation: truncateSearchExcerpt(entry.terjemahanMelayu || entry.syarahArab || '', 420),
            score: evalRes.score,
          });
        }
      }
    }

    // Imbas terjemahan_by_page (sehingga 43,286 petikan terjemahan BM merentas 5 kitab tafsir)
    if (
      !isEmptyQuery &&
      cachedTafsir?.terjemahan_by_page &&
      flat.length < maxCollect &&
      bookCollected < perBookCap
    ) {
      const pageMatches = scanPayloadTerjemahanByPage({
        payload: cachedTafsir,
        bookId: book.id,
        bookTitle: book.nama,
        bookTitleArab: book.namaArab,
        author: `${book.pengarang} (${book.tahunWafat})`,
        parsed,
        seenKeys: seen,
        maxItems: Math.min(perBookCap - bookCollected, maxCollect - flat.length),
      });
      for (const pm of pageMatches) {
        bookCollected += 1;
        flat.push({
          bookId: book.id,
          bookName: book.nama,
          bookNameArab: book.namaArab,
          author: `${book.pengarang} (${book.tahunWafat})`,
          surahLabel: pm.pageRef,
          titleMs: pm.titleMs,
          titleAr: pm.titleAr,
          arabicExcerpt: pm.arabicExcerpt,
          malayTranslation: pm.malayTranslation,
          score: pm.score,
        });
      }
    }
  }

  return flat.sort((a, b) => b.score - a.score).slice(0, limit);
}

export interface UnifiedTauhidBookItem {
  id: string;
  bookId: string;
  bookTitle: string;
  groupLabel: string;
  author: string;
  babTitle: string;
  babArab: string;
  petikanArab: string;
  terjemahan: string;
  huraian: string;
  score: number;
}

export function searchUnifiedTauhid(params: {
  query: string;
  bookIdFilter?: string | null;
  limit?: number;
  extraArabicAliases?: string[];
}): { topics: typeof TAUHID_DATA; bookItems: UnifiedTauhidBookItem[] } {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);

  const topics = params.bookIdFilter
    ? []
    : !parsed.normalizedQuery && !parsed.normalizedArabicQuery
    ? TAUHID_DATA
    : TAUHID_DATA.filter((t) =>
        evaluateUnifiedSearchMatch(
          `${t.title} ${t.definition} ${t.founder ?? ''} ${t.keyPrinciples.join(' ')}`,
          t.arabicTitle,
          parsed
        ).matched
      );

  const out: UnifiedTauhidBookItem[] = [];
  const seen = new Set<string>();

  const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;
  const limit = params.limit ?? (parsed.normalizedQuery ? 40 : 28);
  const maxCollect = isEmptyQuery ? limit : limit * 3;

  for (const book of TAUHID_BOOKS_FULL_DATA) {
    if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
    if (out.length >= maxCollect) break;

    for (const bab of book.senaraiBab) {
      if (out.length >= maxCollect) break;
      const evalRes = isEmptyQuery
        ? { matched: true, score: 1 }
        : evaluateUnifiedSearchMatch(
            '',
            '',
            parsed,
            getOrCacheGenericNorm(
              bab,
              () =>
                `${book.judul} ${book.pengarang} ${book.groupLabel} ${bab.tajukBab} ${bab.terjemahanPetikan} ${bab.huraianBab} ${bab.kaedahUtama}`,
              () => `${book.judulArab} ${bab.tajukArab} ${bab.petikanArab}`
            )
          );
      if (evalRes.matched) {
        const key = `${book.id}-bab-${bab.noBab}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({
          id: key,
          bookId: book.id,
          bookTitle: book.judul,
          groupLabel: book.groupLabel,
          author: `${book.pengarang} (${book.tahunWafat})`,
          babTitle: bab.tajukBab,
          babArab: bab.tajukArab,
          petikanArab: bab.petikanArab,
          terjemahan: bab.terjemahanPetikan,
          huraian: bab.huraianBab,
          score: evalRes.score,
        });
      }
    }

    const cached = getCachedMustalahBookCorpus(book.id);
    const perBookCap = params.bookIdFilter ? maxCollect : Math.max(8, Math.ceil(limit / 4));
    let bookCollected = 0;

    // Utamakan korpus penuh halaman Turath (4,731 halaman merentas semua 14 kitab Tauhid)
    if (cached?.halaman?.length && out.length < maxCollect && bookCollected < perBookCap) {
      for (let idx = 0; idx < cached.halaman.length; idx++) {
        if (out.length >= maxCollect || bookCollected >= perBookCap) break;
        const page: CorpusHalamanItem = cached.halaman[idx];
        const jilidStr = page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
        const msStr = page.muka_surat !== undefined && page.muka_surat !== null ? String(page.muka_surat) : String(idx + 1);
        const pageRef = `Jilid ${jilidStr} · Hlm. ${msStr}`;
        const evalRes = isEmptyQuery
          ? { matched: true, score: 1 }
          : evaluateUnifiedSearchMatch(
              '',
              '',
              parsed,
              getOrCacheGenericNorm(
                page,
                () =>
                  `${book.judul} ${book.pengarang} ${book.groupLabel} ${pageRef} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                () => `${book.judulArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`
              )
            );
        if (evalRes.matched) {
          const key = `${book.id}-hlm-${page.id ?? `${jilidStr}-${msStr}-${idx}`}`;
          if (seen.has(key)) continue;
          seen.add(key);
          bookCollected += 1;
          out.push({
            id: key,
            bookId: book.id,
            bookTitle: book.judul,
            groupLabel: book.groupLabel,
            author: `${book.pengarang} (${book.tahunWafat})`,
            babTitle: page.tajuk_melayu || page.tajuk || `${book.judul} (${pageRef})`,
            babArab: page.tajuk || book.judulArab,
            petikanArab: truncateSearchExcerpt(page.teks_arab, 420),
            terjemahan: truncateSearchExcerpt(
              page.terjemahan_melayu || `Petikan teks penuh ${book.judul} (${pageRef}).`,
              420
            ),
            huraian: truncateSearchExcerpt(page.nota_kaki || `${book.groupLabel} · ${pageRef}`, 320),
            score: evalRes.score,
          });
        }
      }
    }

    if (cached?.entries?.length && out.length < maxCollect && bookCollected < perBookCap) {
      for (const entry of cached.entries) {
        if (out.length >= maxCollect || bookCollected >= perBookCap) break;
        const evalRes = isEmptyQuery
          ? { matched: true, score: 1 }
          : evaluateUnifiedSearchMatch(
              '',
              '',
              parsed,
              getOrCacheGenericNorm(
                entry,
                () =>
                  `${book.judul} ${entry.tajukSub ?? ''} ${entry.terjemahanMelayu ?? ''} ${entry.ringkasan ?? ''}`,
                () => `${cached.titleArab ?? cached.nama_arab ?? ''} ${entry.bab} ${entry.matanArab} ${entry.syarahArab ?? ''}`
              )
            );
        if (evalRes.matched) {
          const key = `${book.id}-json-${entry.n}`;
          if (seen.has(key)) continue;
          seen.add(key);
          bookCollected += 1;
          out.push({
            id: key,
            bookId: book.id,
            bookTitle: book.judul,
            groupLabel: book.groupLabel,
            author: `${book.pengarang} (${book.tahunWafat})`,
            babTitle: entry.tajukSub ?? entry.bab,
            babArab: entry.bab,
            petikanArab: truncateSearchExcerpt(entry.matanArab, 420),
            terjemahan: truncateSearchExcerpt(entry.terjemahanMelayu ?? entry.ringkasan ?? '', 420),
            huraian: truncateSearchExcerpt(entry.syarahArab ?? entry.ringkasan ?? '', 360),
            score: evalRes.score,
          });
        }
      }
    }

    if (
      !isEmptyQuery &&
      cached?.terjemahan_by_page &&
      out.length < maxCollect &&
      bookCollected < perBookCap
    ) {
      const pageMatches = scanPayloadTerjemahanByPage({
        payload: cached,
        bookId: book.id,
        bookTitle: book.judul,
        bookTitleArab: book.judulArab,
        author: `${book.pengarang} (${book.tahunWafat})`,
        parsed,
        seenKeys: seen,
        maxItems: Math.min(perBookCap - bookCollected, maxCollect - out.length),
      });
      for (const pm of pageMatches) {
        bookCollected += 1;
        out.push({
          id: pm.key,
          bookId: book.id,
          bookTitle: book.judul,
          groupLabel: book.groupLabel,
          author: `${book.pengarang} (${book.tahunWafat})`,
          babTitle: pm.titleMs,
          babArab: pm.titleAr,
          petikanArab: pm.arabicExcerpt,
          terjemahan: pm.malayTranslation,
          huraian: `${book.groupLabel} · ${pm.pageRef}`,
          score: pm.score,
        });
      }
    }
  }

  return {
    topics,
    bookItems: out.sort((a, b) => b.score - a.score).slice(0, limit),
  };
}

export interface UnifiedMazhabFasalItem {
  id: string;
  mazhabId: string;
  bookId: string;
  bookTitle: string;
  bookTitleArab: string;
  author: string;
  noBab: number;
  tajukBab: string;
  tajukArab: string;
  matanArab: string;
  terjemahanMatan: string;
  huraianFiqh: string;
  kaedahUsulAtauHukum: string;
  kategoriKandungan: ReturnType<typeof inferMazhabEntryCategory>;
  kategoriSekunder?: KitabContentCategory[];
  ringkasan?: string;
  key_points?: string[];
  teksBacaanBerangkai?: string;
  tahunHijrah?: number | null;
  tahunMasihi?: number | null;
  jilid?: string;
  shamelaPage?: number;
  darjatHadis?: string;
  score?: number;
}

// Cache statik fasal Mazhab & per-book dynamic corpus fasals (WeakMap agar kitab di-evict boleh di-GC)
let cachedStaticMazhabFasals: UnifiedMazhabFasalItem[] | null = null;
const cachedDynamicMazhabBookFasals = new WeakMap<object, UnifiedMazhabFasalItem[]>();

function getStaticMazhabFasals(): UnifiedMazhabFasalItem[] {
  if (cachedStaticMazhabFasals) return cachedStaticMazhabFasals;

  const list: UnifiedMazhabFasalItem[] = [];
  const seenIds = new Set<string>();

  for (const book of MAZHAB_BOOKS_FULL_DATA) {
    for (const bab of book.senaraiBab) {
      const id = `${book.id}-bab-${bab.noBab}`;
      if (seenIds.has(id)) continue;
      seenIds.add(id);
      const cat = inferMazhabEntryCategory(bab);
      list.push({
        id,
        mazhabId: book.mazhabId,
        bookId: book.id,
        bookTitle: book.judulRingkas,
        bookTitleArab: book.judulArab,
        author: `${book.pengarang} (${book.tahunWafat})`,
        noBab: bab.noBab,
        tajukBab: bab.tajukBab,
        tajukArab: bab.tajukArab,
        matanArab: bab.matanArab,
        terjemahanMatan: bab.terjemahanMatan,
        huraianFiqh: bab.huraianFiqh,
        kaedahUsulAtauHukum: bab.kaedahUsulAtauHukum,
        kategoriKandungan: cat,
        jilid: bab.jilid,
        shamelaPage: bab.shamelaPage,
        darjatHadis: bab.darjatHadis,
      });
    }
  }

  for (const entry of KITAB_AL_UMM_FULL_CORPUS_PAYLOAD.entries) {
    if (entry.n % 2 !== 0) continue;
    const id = `syafii-kitab-al-umm-entry-${entry.n}`;
    if (seenIds.has(id)) continue;
    seenIds.add(id);
    const cat =
      entry.kategoriKandungan ??
      inferMazhabEntryCategory({
        tajukBab: entry.tajukSub,
        tajukArab: entry.bab,
        matanArab: entry.matanArab,
        syarahArab: entry.syarahArab,
        terjemahanMelayu: entry.terjemahanMelayu,
      });
    list.push({
      id,
      mazhabId: 'syafii',
      bookId: 'syafii-kitab-al-umm',
      bookTitle: 'Kitab Al-Umm (Imam Asy-Syafi’i)',
      bookTitleArab: KITAB_AL_UMM_FULL_CORPUS_PAYLOAD.titleArab,
      author: KITAB_AL_UMM_FULL_CORPUS_PAYLOAD.author,
      noBab: entry.n,
      tajukBab: entry.tajukSub ?? entry.bab,
      tajukArab: entry.bab,
      matanArab: entry.matanArab,
      terjemahanMatan: entry.terjemahanMelayu ?? '',
      huraianFiqh: entry.syarahArab ?? '',
      kaedahUsulAtauHukum: entry.takhrijArab ?? '',
      kategoriKandungan: cat,
      jilid: entry.vol,
      shamelaPage: entry.shamelaPage,
      darjatHadis: entry.grade,
    });
  }

  for (const entry of AL_FIQH_AL_ISLAMI_ZUHAYLI_CORPUS_PAYLOAD.entries) {
    if (entry.n % 2 !== 0) continue;
    const id = `${AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID}-entry-${entry.n}`;
    if (seenIds.has(id)) continue;
    seenIds.add(id);
    const cat =
      entry.kategoriKandungan ??
      inferMazhabEntryCategory({
        tajukBab: entry.tajukSub,
        tajukArab: entry.bab,
        matanArab: entry.matanArab,
        syarahArab: entry.syarahArab,
        terjemahanMelayu: entry.terjemahanMelayu,
      });
    list.push({
      id,
      mazhabId: 'lain-lain',
      bookId: AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID,
      bookTitle: 'Al-Fiqh al-Islami wa Adillatuhu - Dr. Wahbah al-Zuhayli',
      bookTitleArab: AL_FIQH_AL_ISLAMI_ZUHAYLI_CORPUS_PAYLOAD.titleArab,
      author: AL_FIQH_AL_ISLAMI_ZUHAYLI_CORPUS_PAYLOAD.author,
      noBab: entry.n,
      tajukBab: entry.tajukSub ?? entry.bab,
      tajukArab: entry.bab,
      matanArab: entry.matanArab,
      terjemahanMatan: entry.terjemahanMelayu ?? '',
      huraianFiqh: entry.syarahArab ?? '',
      kaedahUsulAtauHukum: entry.takhrijArab ?? '',
      kategoriKandungan: cat,
      jilid: entry.vol,
      shamelaPage: entry.shamelaPage,
      darjatHadis: entry.grade,
    });
  }

  for (const entry of KITAB_AL_AZHAR_ZAIDIYYAH_CORPUS_PAYLOAD.entries) {
    if (entry.n % 2 !== 0) continue;
    const id = `${KITAB_AL_AZHAR_ZAIDIYYAH_BOOK_ID}-entry-${entry.n}`;
    if (seenIds.has(id)) continue;
    seenIds.add(id);
    const cat =
      entry.kategoriKandungan ??
      inferMazhabEntryCategory({
        tajukBab: entry.tajukSub,
        tajukArab: entry.bab,
        matanArab: entry.matanArab,
        syarahArab: entry.syarahArab,
        terjemahanMelayu: entry.terjemahanMelayu,
      });
    list.push({
      id,
      mazhabId: 'zaidiyyah',
      bookId: KITAB_AL_AZHAR_ZAIDIYYAH_BOOK_ID,
      bookTitle: 'Al-Azhar fi Fiqh Al-A’immah Al-Athar (Imam Ahmad bin Yahya al-Murtada)',
      bookTitleArab: KITAB_AL_AZHAR_ZAIDIYYAH_CORPUS_PAYLOAD.titleArab,
      author: KITAB_AL_AZHAR_ZAIDIYYAH_CORPUS_PAYLOAD.author,
      noBab: entry.n,
      tajukBab: entry.tajukSub ?? entry.bab,
      tajukArab: entry.bab,
      matanArab: entry.matanArab,
      terjemahanMatan: entry.terjemahanMelayu ?? '',
      huraianFiqh: entry.syarahArab ?? '',
      kaedahUsulAtauHukum: entry.takhrijArab ?? '',
      kategoriKandungan: cat,
      jilid: entry.vol,
      shamelaPage: entry.shamelaPage,
      darjatHadis: entry.grade,
    });
  }

  for (const books of Object.values(SYAFII_SCHOLAR_BOOKS_ARABIC)) {
    for (const sb of books) {
      const payload = buildSyafiiScholarBookCorpusPayload(sb);
      for (const entry of payload.entries) {
        const id = `${sb.id}-entry-${entry.n}`;
        if (seenIds.has(id)) continue;
        seenIds.add(id);
        const cat =
          entry.kategoriKandungan ??
          inferMazhabEntryCategory({
            tajukBab: entry.tajukSub,
            tajukArab: entry.bab,
            matanArab: entry.matanArab,
            syarahArab: entry.syarahArab,
            terjemahanMelayu: entry.terjemahanMelayu,
          });
        list.push({
          id,
          mazhabId: 'syafii',
          bookId: sb.id,
          bookTitle: sb.judul,
          bookTitleArab: sb.judulArab,
          author: `${sb.pengarang} (${sb.tahunWafat})`,
          noBab: entry.n,
          tajukBab: entry.tajukSub ?? entry.bab,
          tajukArab: entry.bab,
          matanArab: entry.matanArab,
          terjemahanMatan: entry.terjemahanMelayu ?? '',
          huraianFiqh: entry.syarahArab ?? sb.huraianManhajArab,
          kaedahUsulAtauHukum: entry.takhrijArab ?? '',
          kategoriKandungan: cat,
          jilid: entry.vol,
          shamelaPage: entry.shamelaPage,
          darjatHadis: entry.grade,
        });
      }
    }
  }

  cachedStaticMazhabFasals = list;
  return list;
}

function getDynamicMazhabBookFasals(bookId: string): UnifiedMazhabFasalItem[] {
  const cached = getCachedMustalahBookCorpus(bookId);
  if (!cached?.entries?.length) return [];
  const prev = cachedDynamicMazhabBookFasals.get(cached);
  if (prev) return prev;

  const mbMeta = MAZHAB_BOOKS_FULL_DATA.find((b) => b.id === bookId);
  const fasals: UnifiedMazhabFasalItem[] = [];
  for (const entry of cached.entries) {
    const cat =
      entry.kategoriKandungan ??
      inferMazhabEntryCategory({
        tajukBab: entry.tajukSub,
        tajukArab: entry.bab,
        matanArab: entry.matanArab,
        syarahArab: entry.syarahArab,
        terjemahanMelayu: entry.terjemahanMelayu,
      });
    fasals.push({
      id: `${bookId}-json-${entry.n}`,
      mazhabId: mbMeta?.mazhabId ?? 'lain-lain',
      bookId,
      bookTitle: mbMeta?.judulRingkas ?? cached.title ?? cached.nama_melayu ?? bookId,
      bookTitleArab: cached.titleArab ?? cached.nama_arab ?? mbMeta?.judulArab ?? '',
      author: mbMeta
        ? `${mbMeta.pengarang} (${mbMeta.tahunWafat})`
        : cached.author ?? cached.pengarang ?? '',
      noBab: entry.n,
      tajukBab: entry.tajukSub ?? entry.bab,
      tajukArab: entry.bab,
      matanArab: entry.matanArab,
      terjemahanMatan: entry.ringkasan ?? entry.terjemahanMelayu ?? '',
      huraianFiqh: entry.teksBacaanBerangkai ?? entry.syarahArab ?? '',
      kaedahUsulAtauHukum: entry.takhrijArab ?? entry.notaKakiArab ?? '',
      kategoriKandungan: cat,
      kategoriSekunder: entry.kategoriSekunder,
      ringkasan: entry.ringkasan,
      key_points: entry.key_points,
      teksBacaanBerangkai: entry.teksBacaanBerangkai,
      tahunHijrah: entry.tahunHijrah ?? null,
      tahunMasihi: entry.tahunMasihi ?? null,
      jilid: entry.vol,
      shamelaPage: entry.shamelaPage,
      darjatHadis: entry.grade,
    });
  }

  cachedDynamicMazhabBookFasals.set(cached, fasals);
  return fasals;
}

const SYAFII_SCHOLAR_META_BY_ID = new Map(
  Object.values(SYAFII_SCHOLAR_BOOKS_ARABIC)
    .flat()
    .map((sb) => [sb.id, sb])
);

export function searchUnifiedMazhab(params: {
  query: string;
  mazhabList: MazhabItem[];
  bookIdFilter?: string | null;
  categoryFilter?: KitabContentCategory | 'semua';
  limit?: number;
  extraArabicAliases?: string[];
}): {
  mazhabs: MazhabItem[];
  fasals: UnifiedMazhabFasalItem[];
} {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  const categoryFilter = params.categoryFilter ?? 'semua';
  const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;
  const limit = params.limit ?? (isEmptyQuery ? 48 : 60);
  const maxCollect = isEmptyQuery ? limit : limit * 3;
  const perBookCap = params.bookIdFilter ? maxCollect : Math.max(6, Math.ceil(limit / 6));

  const mazhabs = params.bookIdFilter
    ? []
    : isEmptyQuery
    ? params.mazhabList
    : params.mazhabList.filter((m) =>
        evaluateUnifiedSearchMatch(
          '',
          '',
          parsed,
          getOrCacheGenericNorm(
            m,
            () =>
              `${m.nama} ${m.imam} ${m.kitabUtama.join(' ')} ${m.metodologiUsul} ${m.huraianLengkap} ${m.afdaliyyahStance}`,
            () => ''
          )
        ).matched
      );

  const scored: UnifiedMazhabFasalItem[] = [];
  const seenIds = new Set<string>();

  const scanList = (list: UnifiedMazhabFasalItem[], maxForThisCall = maxCollect) => {
    let added = 0;
    for (let i = 0; i < list.length; i++) {
      if (scored.length >= maxCollect || added >= maxForThisCall) return;
      const item = list[i];
      if (params.bookIdFilter && item.bookId !== params.bookIdFilter) continue;
      if (
        categoryFilter !== 'semua' &&
        item.kategoriKandungan !== categoryFilter &&
        !(item.kategoriSekunder ?? []).includes(categoryFilter)
      ) {
        continue;
      }
      if (seenIds.has(item.id)) continue;

      if (isEmptyQuery) {
        seenIds.add(item.id);
        scored.push(item);
        added += 1;
        continue;
      }

      const preNorm = getOrCacheGenericNorm(
        item,
        () => {
          const catMeta = MAZHAB_CATEGORY_MAP[item.kategoriKandungan];
          return `${item.bookTitle} ${item.author} ${item.tajukBab} ${item.terjemahanMatan} ${item.ringkasan ?? ''} ${(item.key_points ?? []).join(' ')} ${item.teksBacaanBerangkai ?? ''} ${item.huraianFiqh} ${item.kaedahUsulAtauHukum} ${catMeta?.labelMelayu ?? ''} ${item.jilid ?? ''}`;
        },
        () => {
          const catMeta = MAZHAB_CATEGORY_MAP[item.kategoriKandungan];
          return `${item.bookTitleArab} ${item.tajukArab} ${item.matanArab} ${catMeta?.labelArab ?? ''}`;
        }
      );

      const evalRes = evaluateUnifiedSearchMatch('', '', parsed, preNorm);
      if (evalRes.matched) {
        seenIds.add(item.id);
        scored.push({ ...item, score: evalRes.score });
        added += 1;
      }
    }
  };

  for (const bookId of Object.keys(MAZHAB_CORPUS_META)) {
    if (params.bookIdFilter && bookId !== params.bookIdFilter) continue;
    if (scored.length >= maxCollect) break;

    // 1. Imbas entries berstruktur jika ada
    scanList(getDynamicMazhabBookFasals(bookId), perBookCap);

    // 2. Imbas halaman penuh Turath & terjemahan_by_page (97,977 halaman & 47,378 BM merentas 37 kitab Mazhab)
    const cached = getCachedMustalahBookCorpus(bookId);
    const mbMeta = MAZHAB_BOOKS_FULL_DATA.find((b) => b.id === bookId);
    const sbMeta = SYAFII_SCHOLAR_META_BY_ID.get(bookId);
    const bookTitle =
      mbMeta?.judulRingkas ?? sbMeta?.judul ?? cached?.nama_melayu ?? cached?.title ?? bookId;
    const bookTitleArab =
      mbMeta?.judulArab ?? sbMeta?.judulArab ?? cached?.nama_arab ?? cached?.titleArab ?? '';
    const author = mbMeta
      ? `${mbMeta.pengarang} (${mbMeta.tahunWafat})`
      : sbMeta
        ? `${sbMeta.pengarang} (${sbMeta.tahunWafat})`
        : cached?.pengarang ?? cached?.author ?? '';
    const mazhabId = mbMeta?.mazhabId ?? (sbMeta ? 'syafii' : bookId.startsWith('hanafi-')
      ? 'hanafi'
      : bookId.startsWith('maliki-')
        ? 'maliki'
        : bookId.startsWith('syafii-')
          ? 'syafii'
          : bookId.startsWith('hanbali-')
            ? 'hanbali'
            : bookId.startsWith('zaidiyyah-')
              ? 'zaidiyyah'
              : 'lain-lain');

    let halamanAdded = 0;
    if (cached?.halaman?.length && scored.length < maxCollect) {
      for (let idx = 0; idx < cached.halaman.length; idx++) {
        if (scored.length >= maxCollect || halamanAdded >= perBookCap) break;
        const page: CorpusHalamanItem = cached.halaman[idx];
        const jilidStr = page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
        const msNum =
          typeof page.muka_surat === 'number'
            ? page.muka_surat
            : Number(page.muka_surat) || idx + 1;
        const id = `${bookId}-hlm-${page.id ?? `${jilidStr}-${msNum}-${idx}`}`;
        if (seenIds.has(id)) continue;

        let evalRes = { matched: true, score: 1 };
        if (!isEmptyQuery) {
          const preNorm = getOrCacheGenericNorm(
            page,
            () =>
              `${bookTitle} ${author} Jilid ${jilidStr} Hlm ${msNum} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
            () => `${bookTitleArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`
          );
          evalRes = evaluateUnifiedSearchMatch('', '', parsed, preNorm);
          if (!evalRes.matched) continue;
        }

        const cat = inferMazhabEntryCategory({
          tajukBab: page.tajuk_melayu ?? page.tajuk,
          tajukArab: page.tajuk,
          matanArab: page.teks_arab,
          terjemahanMelayu: page.terjemahan_melayu,
        });
        if (categoryFilter !== 'semua' && cat !== categoryFilter) {
          continue;
        }

        seenIds.add(id);
        halamanAdded += 1;
        scored.push({
          id,
          mazhabId,
          bookId,
          bookTitle,
          bookTitleArab,
          author,
          noBab: msNum,
          tajukBab: page.tajuk_melayu || page.tajuk || `${bookTitle} (Jilid ${jilidStr} · Hlm. ${msNum})`,
          tajukArab: page.tajuk || bookTitleArab,
          matanArab: truncateSearchExcerpt(page.teks_arab, 420),
          terjemahanMatan: truncateSearchExcerpt(
            page.terjemahan_melayu || `Teks penuh ${bookTitle} (Jilid ${jilidStr} · Hlm. ${msNum}).`,
            420
          ),
          huraianFiqh: truncateSearchExcerpt(page.nota_kaki || '', 300),
          kaedahUsulAtauHukum: `Jilid ${jilidStr} · Hlm. ${msNum}`,
          kategoriKandungan: cat,
          jilid: `Jilid ${jilidStr}`,
          shamelaPage: msNum,
          score: evalRes.score,
        });
      }
    }

    if (
      !isEmptyQuery &&
      cached?.terjemahan_by_page &&
      scored.length < maxCollect &&
      halamanAdded < perBookCap
    ) {
      const pageMatches = scanPayloadTerjemahanByPage({
        payload: cached,
        bookId,
        bookTitle,
        bookTitleArab,
        author,
        parsed,
        seenKeys: seenIds,
        maxItems: Math.min(perBookCap - halamanAdded, maxCollect - scored.length),
      });
      for (const pm of pageMatches) {
        const cat = inferMazhabEntryCategory({
          tajukBab: pm.titleMs,
          tajukArab: pm.titleAr,
          matanArab: pm.arabicExcerpt,
          terjemahanMelayu: pm.malayTranslation,
        });
        if (categoryFilter !== 'semua' && cat !== categoryFilter) continue;
        halamanAdded += 1;
        scored.push({
          id: pm.key,
          mazhabId,
          bookId,
          bookTitle,
          bookTitleArab,
          author,
          noBab: pm.pageNum,
          tajukBab: pm.titleMs,
          tajukArab: pm.titleAr,
          matanArab: pm.arabicExcerpt,
          terjemahanMatan: pm.malayTranslation,
          huraianFiqh: `${bookTitle} (${pm.pageRef})`,
          kaedahUsulAtauHukum: pm.pageRef,
          kategoriKandungan: cat,
          jilid: `Jilid ${pm.jilidStr}`,
          shamelaPage: pm.pageNum,
          score: pm.score,
        });
      }
    }
  }

  if (scored.length < maxCollect) {
    scanList(getStaticMazhabFasals());
  }

  return {
    mazhabs,
    fasals: isEmptyQuery
      ? scored.slice(0, limit)
      : scored.sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, limit),
  };
}

const sirahCatCache = new WeakMap<
  object,
  { primary: KitabContentCategory; secondary: KitabContentCategory[] }
>();

export function searchUnifiedAsbab(params: {
  query: string;
  asbabList: AsbabKitab[];
  bookIdFilter?: string | null;
  extraArabicAliases?: string[];
}) {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;
  const flat: { kitab: AsbabKitab; entry: AsbabKitab['entri'][number] }[] = [];

  for (const k of params.asbabList) {
    if (params.bookIdFilter && k.id !== params.bookIdFilter) continue;
    for (const e of k.entri) {
      if (isEmptyQuery) {
        flat.push({ kitab: k, entry: e });
        continue;
      }
      const preNorm = getOrCacheGenericNorm(
        e,
        () =>
          `${k.nama} ${k.pengarang} ${e.surah} ${e.noAyat} ${e.tema ?? ''} ${e.sumberRiwayat ?? ''} ${e.terjemahanAyat} ${e.ringkasanAsbab}`,
        () => `${k.namaArab} ${e.ayatArab}`
      );
      if (evaluateUnifiedSearchMatch('', '', parsed, preNorm).matched) {
        flat.push({ kitab: k, entry: e });
      }
    }
  }
  return flat;
}

export function searchUnifiedSirah(params: {
  query: string;
  bookIdFilter?: string | null;
  categoryFilter?: KitabContentCategory | 'semua';
  sirahIdbEntries?: SirahStandardEntry[];
  extraArabicAliases?: string[];
}) {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;
  const categoryFilter = params.categoryFilter ?? 'semua';
  const records = getMergedSirahRecords();
  const bookById = new Map(SIRAH_BOOKS_DATA.map((b) => [b.id, b]));
  const primaryLimit = parsed.normalizedQuery || parsed.normalizedArabicQuery ? 40 : 24;

  const primary: Array<{
    record: (typeof records)[number];
    book: (typeof SIRAH_BOOKS_DATA)[number] | undefined;
    primaryCategory: KitabContentCategory;
    secondaryCategories: KitabContentCategory[];
  }> = [];

  for (const r of records) {
    if (primary.length >= primaryLimit) break;
    if (params.bookIdFilter && r.bookId !== params.bookIdFilter) continue;

    let cats = sirahCatCache.get(r);
    if (!cats) {
      cats = r.kategoriKandungan
        ? { primary: r.kategoriKandungan, secondary: r.kategoriTambahan ?? [] }
        : inferSirahContentCategories({
            tajuk: r.babTitle,
            ringkasan: r.matanMelayu,
            matan: r.matanArab,
            fasa: r.eraKronologi,
            syarah: r.syarahIlmiah,
          });
      sirahCatCache.set(r, cats);
    }

    if (
      categoryFilter !== 'semua' &&
      cats.primary !== categoryFilter &&
      !cats.secondary.includes(categoryFilter)
    ) {
      continue;
    }

    const b = bookById.get(r.bookId);
    if (!isEmptyQuery) {
      const catMeta = KITAB_CATEGORY_MAP[cats.primary];
      const preNorm = getOrCacheGenericNorm(
        r,
        () =>
          `${b?.nama ?? ''} ${b?.pengarang ?? ''} ${r.babTitle} ${r.eraKronologi} ${r.tahunPeristiwa} ${r.matanMelayu} ${r.syarahIlmiah} ${r.dimensiDarjat7.sifatAtauIllat} ${catMeta?.labelMelayu ?? ''}`,
        () => `${b?.namaArab ?? ''} ${r.matanArab} ${r.sanadArab} ${catMeta?.labelArab ?? ''}`
      );
      if (!evaluateUnifiedSearchMatch('', '', parsed, preNorm).matched) continue;
    }

    primary.push({
      record: r,
      book: b,
      primaryCategory: cats.primary,
      secondaryCategories: cats.secondary,
    });
  }

  const idbList = params.sirahIdbEntries ?? getCachedSirahIdbEntries();
  const idb: Array<{
    entry: SirahStandardEntry;
    primaryCategory: KitabContentCategory;
    secondaryCategories: KitabContentCategory[];
  }> = [];
  const seenIdb = new Set<string>();

  if (!isEmptyQuery || categoryFilter !== 'semua' || Boolean(params.bookIdFilter)) {
    for (const entry of idbList) {
      if (idb.length >= 30) break;
      if (params.bookIdFilter && entry.bookId !== params.bookIdFilter) continue;

      let cats = sirahCatCache.get(entry);
      if (!cats) {
        cats = entry.kategori_kandungan
          ? { primary: entry.kategori_kandungan, secondary: entry.kategori_tambahan ?? [] }
          : inferSirahContentCategories({
              tajuk: entry.tajuk_peristiwa,
              ringkasan: entry.ringkasan_atau_teks,
              matan: entry.matan_riwayat,
              fasa: entry.fasa_sirah,
              syarah: entry.syarah_dan_rujukan_melayu,
            });
        sirahCatCache.set(entry, cats);
      }

      if (
        categoryFilter !== 'semua' &&
        cats.primary !== categoryFilter &&
        !cats.secondary.includes(categoryFilter)
      ) {
        continue;
      }

      if (!isEmptyQuery) {
        const catMeta = KITAB_CATEGORY_MAP[cats.primary];
        const preNorm = getOrCacheGenericNorm(
          entry,
          () =>
            `${entry.id} ${entry.kitab_sirah} ${entry.fasa_sirah} ${entry.tajuk_peristiwa} ${entry.tahun_hijrah_atau_fasa} ${entry.ringkasan_atau_teks} ${(entry.key_points ?? []).join(' ')} ${entry.syarah_dan_rujukan_melayu} ${catMeta?.labelMelayu ?? ''}`,
          () => `${entry.matan_riwayat} ${catMeta?.labelArab ?? ''}`
        );
        if (!evaluateUnifiedSearchMatch('', '', parsed, preNorm).matched) continue;
      }

      seenIdb.add(entry.id);
      idb.push({
        entry,
        primaryCategory: cats.primary,
        secondaryCategories: cats.secondary,
      });
    }

    // Imbas korpus penuh halaman Turath & terjemahan_by_page merentas semua 7 Kitab Sirah (22,569 halaman, 19,057 BM)
    const maxIdbTotal = 42;
    const perSirahBookCap = params.bookIdFilter ? maxIdbTotal : 6;
    for (const book of SIRAH_BOOKS_DATA) {
      if (idb.length >= maxIdbTotal) break;
      if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
      const cachedSirah = getCachedMustalahBookCorpus(book.id);
      if (!cachedSirah) continue;

      let addedBook = 0;
      if (cachedSirah.halaman?.length) {
        for (let idx = 0; idx < cachedSirah.halaman.length; idx++) {
          if (idb.length >= maxIdbTotal || addedBook >= perSirahBookCap) break;
          const page: CorpusHalamanItem = cachedSirah.halaman[idx];
          const jilidStr = page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
          const msStr = page.muka_surat !== undefined && page.muka_surat !== null ? String(page.muka_surat) : String(idx + 1);
          const pageId = `${book.id}-hlm-${page.id ?? `${jilidStr}-${msStr}-${idx}`}`;
          if (seenIdb.has(pageId)) continue;

          if (!isEmptyQuery) {
            const preNorm = getOrCacheGenericNorm(
              page,
              () =>
                `${book.nama} ${book.pengarang} Jilid ${jilidStr} Hlm ${msStr} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
              () => `${book.namaArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`
            );
            if (!evaluateUnifiedSearchMatch('', '', parsed, preNorm).matched) continue;
          }

          const cats = inferSirahContentCategories({
            tajuk: page.tajuk_melayu || page.tajuk || book.nama,
            ringkasan: page.terjemahan_melayu || '',
            matan: page.teks_arab || '',
            fasa: 'Fasa Madinah',
            syarah: page.nota_kaki || '',
          });
          if (
            categoryFilter !== 'semua' &&
            cats.primary !== categoryFilter &&
            !cats.secondary.includes(categoryFilter)
          ) {
            continue;
          }

          seenIdb.add(pageId);
          addedBook += 1;
          idb.push({
            entry: {
              id: pageId,
              bookId: book.id as SirahBookId,
              kitab_sirah: book.nama,
              fasa_sirah: 'Fasa Madinah',
              tahun_hijrah_atau_fasa: `Jilid ${jilidStr} · Hlm. ${msStr}`,
              tajuk_peristiwa: page.tajuk_melayu || page.tajuk || `${book.nama} (Jilid ${jilidStr} · Hlm. ${msStr})`,
              kategori_kandungan: cats.primary,
              kategori_tambahan: cats.secondary,
              ringkasan_atau_teks: truncateSearchExcerpt(
                page.terjemahan_melayu || `Petikan penuh ${book.nama} (Jilid ${jilidStr} · Hlm. ${msStr}).`,
                380
              ),
              matan_riwayat: truncateSearchExcerpt(page.teks_arab, 420),
              sanad_teks: '',
              perawi_ids: [],
              hadis_ids: [],
              quran_refs: [],
              asbabul_nuzul_ids: [],
              tauhid_refs: [],
              mazhab_refs: [],
              darjat_hadis: {
                hukumUtama: 'Rujukan Turath',
                kategoriPenerimaan: 'Rujukan Sirah',
                bilanganJalur: '-',
                cabangAhad: null,
                sandaran: book.nama,
                ketersambunganSanad: '-',
                sifatAtauIllat: [],
              },
              syarah_dan_rujukan_melayu: truncateSearchExcerpt(
                page.nota_kaki || book.ringkasanMetodologi,
                280
              ),
              jilid_dan_muka_surat: `Jilid ${jilidStr}, Hlm. ${msStr}`,
            },
            primaryCategory: cats.primary,
            secondaryCategories: cats.secondary,
          });
        }
      }

      if (
        !isEmptyQuery &&
        cachedSirah.terjemahan_by_page &&
        idb.length < maxIdbTotal &&
        addedBook < perSirahBookCap
      ) {
        const pageMatches = scanPayloadTerjemahanByPage({
          payload: cachedSirah,
          bookId: book.id,
          bookTitle: book.nama,
          bookTitleArab: book.namaArab,
          author: `${book.pengarang} (${book.tahunWafat})`,
          parsed,
          seenKeys: seenIdb,
          maxItems: Math.min(perSirahBookCap - addedBook, maxIdbTotal - idb.length),
        });
        for (const pm of pageMatches) {
          const cats = inferSirahContentCategories({
            tajuk: pm.titleMs,
            ringkasan: pm.malayTranslation,
            matan: pm.arabicExcerpt,
            fasa: 'Fasa Madinah',
            syarah: '',
          });
          if (
            categoryFilter !== 'semua' &&
            cats.primary !== categoryFilter &&
            !cats.secondary.includes(categoryFilter)
          ) {
            continue;
          }
          addedBook += 1;
          idb.push({
            entry: {
              id: pm.key,
              bookId: book.id as SirahBookId,
              kitab_sirah: book.nama,
              fasa_sirah: 'Fasa Madinah',
              tahun_hijrah_atau_fasa: pm.pageRef,
              tajuk_peristiwa: pm.titleMs,
              kategori_kandungan: cats.primary,
              kategori_tambahan: cats.secondary,
              ringkasan_atau_teks: pm.malayTranslation,
              matan_riwayat: pm.arabicExcerpt || pm.titleAr,
              sanad_teks: '',
              perawi_ids: [],
              hadis_ids: [],
              quran_refs: [],
              asbabul_nuzul_ids: [],
              tauhid_refs: [],
              mazhab_refs: [],
              darjat_hadis: {
                hukumUtama: 'Rujukan Turath',
                kategoriPenerimaan: 'Rujukan Sirah',
                bilanganJalur: '-',
                cabangAhad: null,
                sandaran: book.nama,
                ketersambunganSanad: '-',
                sifatAtauIllat: [],
              },
              syarah_dan_rujukan_melayu: book.ringkasanMetodologi,
              jilid_dan_muka_surat: `Jilid ${pm.jilidStr}, Hlm. ${pm.pageNum}`,
            },
            primaryCategory: cats.primary,
            secondaryCategories: cats.secondary,
          });
        }
      }
    }
  }

  return { primary, idb };
}

export function searchUnifiedRijal(params: {
  query: string;
  rijalMap: Record<string, Rijal>;
  bookIdFilter?: string | null;
  extraArabicAliases?: string[];
}) {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;

  let list = rijalValuesCache.get(params.rijalMap);
  if (!list) {
    list = Object.values(params.rijalMap);
    rijalValuesCache.set(params.rijalMap, list);
  }

  const perawiMatches: Rijal[] = [];
  if (!params.bookIdFilter) {
    if (isEmptyQuery) {
      for (let i = 0; i < Math.min(30, list.length); i++) {
        perawiMatches.push(list[i]);
      }
    } else {
      for (let i = 0; i < list.length; i++) {
        const r = list[i];
        let preNorm = rijalNormCache.get(r);
        if (!preNorm) {
          const latinRaw = `${r.nama} ${r.kunyah} ${r.kategori} ${r.tabaqah} ${r.negeri} ${r.jarhWaTadil} ${r.biografiRingkas} ${r.pandanganUlama ?? ''} ${(r.guruUtama ?? []).join(' ')} ${(r.muridUtama ?? []).join(' ')}`;
          preNorm = {
            latin: normalizeSearch(`${latinRaw} ${r.namaArab}`).replace(/-/g, ' '),
            arab: normalizeArabicSearch(`${r.namaArab} ${latinRaw}`),
          };
          rijalNormCache.set(r, preNorm);
        }
        if (evaluateUnifiedSearchMatch('', '', parsed, preNorm).matched) {
          perawiMatches.push(r);
          if (perawiMatches.length >= 40) break;
        }
      }
    }
  }

  const rijalBookMatches: {
    id: string;
    bookId: string;
    bookTitle: string;
    author: string;
    namaPerawi: string;
    namaArab: string;
    tabaqah: string;
    petikanArab: string;
    terjemahan: string;
    ulasan: string;
    rijalId?: string;
  }[] = [];

  const seenRijalBookIds = new Set<string>();

  for (const book of RIJAL_BOOKS_DATA) {
    if (rijalBookMatches.length >= 36) break;
    if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
    for (const sample of book.contohEntri) {
      if (rijalBookMatches.length >= 36) break;
      const matched = isEmptyQuery
        ? true
        : evaluateUnifiedSearchMatch(
            '',
            '',
            parsed,
            getOrCacheGenericNorm(
              sample,
              () =>
                `${book.judul} ${book.judulRingkas} ${book.pengarang} ${sample.namaPerawi} ${sample.tabaqahAtauKategori} ${sample.terjemahanMelayu} ${sample.ulasanKitab}`,
              () => `${book.judulArab} ${sample.namaArab} ${sample.petikanArab}`
            )
          ).matched;
      if (matched) {
        const key = `${book.id}-${sample.id}`;
        if (seenRijalBookIds.has(key)) continue;
        seenRijalBookIds.add(key);
        rijalBookMatches.push({
          id: key,
          bookId: book.id,
          bookTitle: book.judulRingkas,
          author: `${book.pengarangRingkas} (${book.tahunWafat})`,
          namaPerawi: sample.namaPerawi,
          namaArab: sample.namaArab,
          tabaqah: sample.tabaqahAtauKategori,
          petikanArab: sample.petikanArab,
          terjemahan: sample.terjemahanMelayu,
          ulasan: sample.ulasanKitab,
          rijalId: sample.rijalId,
        });
      }
    }
  }

  if (!isEmptyQuery && rijalBookMatches.length < 36) {
    for (const kuna of AL_KUNA_CURATED_ENTRIES) {
      if (rijalBookMatches.length >= 36) break;
      if (params.bookIdFilter && kuna.bookId !== params.bookIdFilter) continue;
      const preNorm = getOrCacheGenericNorm(
        kuna,
        () => `${kuna.kunyahRumi} ${kuna.namaSebenarRumi} ${kuna.babKunyahMelayu} ${kuna.terjemahanMelayu}`,
        () => `${kuna.kunyahArab} ${kuna.namaSebenarArab} ${kuna.petikanArabPenuh}`
      );
      if (evaluateUnifiedSearchMatch('', '', parsed, preNorm).matched) {
        const key = `${kuna.bookId}-${kuna.id}`;
        if (seenRijalBookIds.has(key)) continue;
        seenRijalBookIds.add(key);
        const bookMeta = RIJAL_BOOKS_DATA.find((b) => b.id === kuna.bookId);
        rijalBookMatches.push({
          id: key,
          bookId: kuna.bookId,
          bookTitle: bookMeta?.judulRingkas ?? kuna.bookId,
          author: bookMeta ? `${bookMeta.pengarangRingkas} (${bookMeta.tahunWafat})` : 'Kitab Al-Kuna',
          namaPerawi: `${kuna.kunyahRumi} (${kuna.namaSebenarRumi})`,
          namaArab: `${kuna.kunyahArab} · ${kuna.namaSebenarArab}`,
          tabaqah: kuna.tabaqah,
          petikanArab: kuna.petikanArabPenuh,
          terjemahan: kuna.terjemahanMelayu,
          ulasan: kuna.jarhWaTadil,
          rijalId: kuna.rijalId,
        });
      }
    }
  }

  return {
    perawiMatches,
    rijalBookMatches,
  };
}

export function searchUnifiedDarjat(params: {
  query: string;
  bookIdFilter?: string | null;
  extraArabicAliases?: string[];
}) {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  const isEmptyQuery = !parsed.normalizedQuery && !parsed.normalizedArabicQuery;

  const darjatMatches = params.bookIdFilter
    ? []
    : isEmptyQuery
    ? MUSTALAH_TERMS_CATALOG
    : MUSTALAH_TERMS_CATALOG.filter((t) =>
        evaluateUnifiedSearchMatch(
          '',
          '',
          parsed,
          getOrCacheGenericNorm(
            t,
            () => `${t.label} ${t.fullName} ${t.kategoriLabel} ${t.huraianHadis} ${t.hukumIstidlal}`,
            () => `${t.namaArab} ${t.definisiArab}`
          )
        ).matched
      );

  const mustalahBooks = MUSTALAH_BOOKS_FULL_DATA.filter((b) => b.group !== 'hadis-daif-maudu');
  const limit = parsed.normalizedQuery ? 40 : 24;
  const mustalahBookMatches: {
    id: string;
    bookId: string;
    bookTitle: string;
    author: string;
    babTitle: string;
    babArab: string;
    petikanArab: string;
    terjemahan: string;
    huraian: string;
    kaedah: string;
  }[] = [];
  const seen = new Set<string>();

  for (const book of mustalahBooks) {
    if (mustalahBookMatches.length >= limit) break;
    if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;

    for (const bab of book.senaraiBab) {
      if (mustalahBookMatches.length >= limit) break;
      const matched = isEmptyQuery
        ? true
        : evaluateUnifiedSearchMatch(
            '',
            '',
            parsed,
            getOrCacheGenericNorm(
              bab,
              () =>
                `${book.judul} ${book.judulRingkas} ${book.pengarang} ${bab.tajukBab} ${bab.terjemahanPetikan} ${bab.huraianBab} ${bab.kaedahPenilaian}`,
              () => `${bab.tajukArab} ${bab.petikanArab}`
            )
          ).matched;
      if (matched) {
        const key = `${book.id}-bab-${bab.noBab}`;
        if (seen.has(key)) continue;
        seen.add(key);
        mustalahBookMatches.push({
          id: key,
          bookId: book.id,
          bookTitle: book.judulRingkas,
          author: `${book.pengarang} (${book.tahunWafat})`,
          babTitle: bab.tajukBab,
          babArab: bab.tajukArab,
          petikanArab: bab.petikanArab,
          terjemahan: bab.terjemahanPetikan,
          huraian: bab.huraianBab,
          kaedah: bab.kaedahPenilaian,
        });
      }
    }

    const cached = getCachedMustalahBookCorpus(book.id);
    const perBookCap = params.bookIdFilter ? limit : Math.max(6, Math.ceil(limit / 4));
    let bookAdded = 0;

    // Utamakan korpus penuh halaman Turath (12,927 halaman merentas 5 Mustalah + 4 Takhrij)
    if (cached?.halaman?.length && mustalahBookMatches.length < limit && bookAdded < perBookCap) {
      for (let idx = 0; idx < cached.halaman.length; idx++) {
        if (mustalahBookMatches.length >= limit || bookAdded >= perBookCap) break;
        const page: CorpusHalamanItem = cached.halaman[idx];
        const jilidStr = page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
        const msStr = page.muka_surat !== undefined && page.muka_surat !== null ? String(page.muka_surat) : String(idx + 1);
        const pageRef = `Jilid ${jilidStr} · Hlm. ${msStr}`;
        const matched = isEmptyQuery
          ? true
          : evaluateUnifiedSearchMatch(
              '',
              '',
              parsed,
              getOrCacheGenericNorm(
                page,
                () =>
                  `${book.judul} ${book.judulRingkas} ${book.pengarang} ${pageRef} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                () => `${book.judulArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`
              )
            ).matched;
        if (matched) {
          const key = `${book.id}-hlm-${page.id ?? `${jilidStr}-${msStr}-${idx}`}`;
          if (seen.has(key)) continue;
          seen.add(key);
          bookAdded += 1;
          mustalahBookMatches.push({
            id: key,
            bookId: book.id,
            bookTitle: book.judulRingkas,
            author: `${book.pengarang} (${book.tahunWafat})`,
            babTitle: page.tajuk_melayu || page.tajuk || `${book.judulRingkas} (${pageRef})`,
            babArab: page.tajuk || book.judulArab,
            petikanArab: truncateSearchExcerpt(page.teks_arab, 420),
            terjemahan: truncateSearchExcerpt(
              page.terjemahan_melayu || `Petikan teks penuh ${book.judulRingkas} (${pageRef}).`,
              420
            ),
            huraian: truncateSearchExcerpt(page.nota_kaki || `${book.groupLabel} · ${pageRef}`, 320),
            kaedah: `${book.groupLabel} · ${pageRef}`,
          });
        }
      }
    }

    if (cached?.entries?.length && mustalahBookMatches.length < limit && bookAdded < perBookCap) {
      for (const entry of cached.entries) {
        if (mustalahBookMatches.length >= limit || bookAdded >= perBookCap) break;
        const matched = isEmptyQuery
          ? true
          : evaluateUnifiedSearchMatch(
              '',
              '',
              parsed,
              getOrCacheGenericNorm(
                entry,
                () => `${book.judulRingkas} ${entry.tajukSub ?? ''} ${entry.terjemahanMelayu ?? ''}`,
                () => `${book.judulArab} ${entry.bab} ${entry.matanArab} ${entry.syarahArab ?? ''}`
              )
            ).matched;
        if (matched) {
          const key = `${book.id}-json-${entry.n}`;
          if (seen.has(key)) continue;
          seen.add(key);
          bookAdded += 1;
          mustalahBookMatches.push({
            id: key,
            bookId: book.id,
            bookTitle: book.judulRingkas,
            author: `${book.pengarang} (${book.tahunWafat})`,
            babTitle: entry.tajukSub ?? entry.bab,
            babArab: entry.bab,
            petikanArab: truncateSearchExcerpt(entry.matanArab, 420),
            terjemahan: truncateSearchExcerpt(entry.terjemahanMelayu ?? '', 420),
            huraian: truncateSearchExcerpt(entry.syarahArab ?? '', 340),
            kaedah: truncateSearchExcerpt(entry.takhrijArab ?? '', 260),
          });
        }
      }
    }

    if (
      !isEmptyQuery &&
      cached?.terjemahan_by_page &&
      mustalahBookMatches.length < limit &&
      bookAdded < perBookCap
    ) {
      const pageMatches = scanPayloadTerjemahanByPage({
        payload: cached,
        bookId: book.id,
        bookTitle: book.judulRingkas,
        bookTitleArab: book.judulArab,
        author: `${book.pengarang} (${book.tahunWafat})`,
        parsed,
        seenKeys: seen,
        maxItems: Math.min(perBookCap - bookAdded, limit - mustalahBookMatches.length),
      });
      for (const pm of pageMatches) {
        bookAdded += 1;
        mustalahBookMatches.push({
          id: pm.key,
          bookId: book.id,
          bookTitle: book.judulRingkas,
          author: `${book.pengarang} (${book.tahunWafat})`,
          babTitle: pm.titleMs,
          babArab: pm.titleAr,
          petikanArab: pm.arabicExcerpt,
          terjemahan: pm.malayTranslation,
          huraian: `${book.groupLabel} · ${pm.pageRef}`,
          kaedah: `${book.groupLabel} · ${pm.pageRef}`,
        });
      }
    }
  }

  return {
    darjatMatches,
    mustalahBookMatches,
  };
}

// ============================================================================
// PENGIMBAS TERJEMAHAN BAHASA MELAYU HALAMAN PENUH & SEMUA 115 KITAB PROGRESIF
// ============================================================================

interface ScannedPageTranslationMatch {
  key: string;
  pageNum: number;
  jilidStr: string;
  pageRef: string;
  titleMs: string;
  titleAr: string;
  arabicExcerpt: string;
  malayTranslation: string;
  score: number;
}

function resolveTocForPage(
  senaraiTajuk: CorpusSenaraiTajukItem[] | undefined,
  pageNum: number
): { tajuk?: string; tajukMelayu?: string; jilid?: string } {
  if (!Array.isArray(senaraiTajuk) || senaraiTajuk.length === 0) return {};
  let best: CorpusSenaraiTajukItem | undefined;
  for (let i = 0; i < senaraiTajuk.length; i++) {
    const item = senaraiTajuk[i];
    const ms = typeof item.muka_surat === 'number' ? item.muka_surat : Number(item.muka_surat) || 0;
    if (ms <= pageNum) {
      best = item;
    } else if (best) {
      break;
    }
  }
  const chosen = best ?? senaraiTajuk[0];
  return {
    tajuk: chosen?.tajuk,
    tajukMelayu: chosen?.tajuk_melayu,
    jilid: chosen?.jilid !== undefined && chosen?.jilid !== null ? String(chosen.jilid) : undefined,
  };
}

function scanPayloadTerjemahanByPage(params: {
  payload: Partial<MustalahBookCorpusPayload>;
  bookId: string;
  bookTitle: string;
  bookTitleArab: string;
  author: string;
  parsed: UnifiedParsedQuery;
  seenKeys: Set<string>;
  maxItems: number;
}): ScannedPageTranslationMatch[] {
  const { payload, bookId, bookTitle, bookTitleArab, author, parsed, seenKeys, maxItems } = params;
  const byPage = payload.terjemahan_by_page;
  if (!byPage || typeof byPage !== 'object' || maxItems <= 0) return [];

  const tajukByPage = payload.tajuk_melayu_by_page ?? {};
  const halamanByMs = new Map<string, CorpusHalamanItem>();
  if (Array.isArray(payload.halaman)) {
    for (const h of payload.halaman) {
      if (h.muka_surat !== undefined && h.muka_surat !== null) {
        halamanByMs.set(String(h.muka_surat), h);
      }
      if (h.id !== undefined && h.id !== null) {
        halamanByMs.set(String(h.id), h);
      }
    }
  }

  const results: ScannedPageTranslationMatch[] = [];
  const entries = Object.entries(byPage);

  for (let i = 0; i < entries.length; i++) {
    if (results.length >= maxItems * 2) break;
    const [pageKey, malayRaw] = entries[i];
    if (!malayRaw || typeof malayRaw !== 'string') continue;
    const trimmedMalay = malayRaw.trim();
    if (!trimmedMalay || isPlaceholderOrEmptyMalay(trimmedMalay)) continue;

    const pageNum = Number(pageKey) || i + 1;
    const matchedHlm = halamanByMs.get(pageKey);
    const tocInfo = resolveTocForPage(payload.senarai_tajuk, pageNum);
    const jilidStr =
      matchedHlm?.jilid !== undefined && matchedHlm?.jilid !== null
        ? String(matchedHlm.jilid)
        : tocInfo.jilid ?? '1';
    const pageRef = `Jilid ${jilidStr} · Hlm. ${pageKey}`;
    const key = `${bookId}-hlm-${matchedHlm?.id ?? `${jilidStr}-${pageKey}`}`;
    if (seenKeys.has(key)) continue;

    const titleMs =
      tajukByPage[pageKey] ||
      matchedHlm?.tajuk_melayu ||
      tocInfo.tajukMelayu ||
      matchedHlm?.tajuk ||
      tocInfo.tajuk ||
      `${bookTitle} (${pageRef})`;
    const titleAr = matchedHlm?.tajuk || tocInfo.tajuk || bookTitleArab;
    const arabText = matchedHlm?.teks_arab || titleAr;

    const evalRes = evaluateUnifiedSearchMatch(
      `${bookTitle} ${author} ${pageRef} ${titleMs} ${trimmedMalay}`,
      `${bookTitleArab} ${titleAr} ${arabText}`,
      parsed
    );
    if (!evalRes.matched) continue;

    seenKeys.add(key);
    results.push({
      key,
      pageNum,
      jilidStr,
      pageRef,
      titleMs,
      titleAr,
      arabicExcerpt: truncateSearchExcerpt(matchedHlm?.teks_arab || titleAr, 420),
      malayTranslation: truncateSearchExcerpt(normalizeToMalaysianMalayText(trimmedMalay), 420),
      score: evalRes.score,
    });
  }

  // Juga imbas senarai_tajuk (indeks bab Arab & Melayu) jika masih ada ruang
  if (results.length < maxItems && Array.isArray(payload.senarai_tajuk)) {
    for (let i = 0; i < payload.senarai_tajuk.length; i++) {
      if (results.length >= maxItems) break;
      const toc = payload.senarai_tajuk[i];
      const pageKey = String(toc.muka_surat ?? i + 1);
      const jilidStr = toc.jilid !== undefined && toc.jilid !== null ? String(toc.jilid) : '1';
      const key = `${bookId}-toc-${jilidStr}-${pageKey}-${i}`;
      if (seenKeys.has(key)) continue;

      const malayFromPage = byPage[pageKey] || '';
      const evalRes = evaluateUnifiedSearchMatch(
        `${bookTitle} ${author} ${toc.tajuk_melayu ?? ''} ${malayFromPage}`,
        `${bookTitleArab} ${toc.tajuk ?? ''}`,
        parsed
      );
      if (!evalRes.matched) continue;

      seenKeys.add(key);
      results.push({
        key,
        pageNum: Number(pageKey) || i + 1,
        jilidStr,
        pageRef: `Jilid ${jilidStr} · Hlm. ${pageKey}`,
        titleMs: toc.tajuk_melayu || toc.tajuk || `${bookTitle} (Hlm. ${pageKey})`,
        titleAr: toc.tajuk || bookTitleArab,
        arabicExcerpt: toc.tajuk || bookTitleArab,
        malayTranslation: truncateSearchExcerpt(
          malayFromPage
            ? normalizeToMalaysianMalayText(malayFromPage)
            : toc.tajuk_melayu || `Bab/Tajuk dalam ${bookTitle} (Jilid ${jilidStr} · Hlm. ${pageKey}).`,
          420
        ),
        score: evalRes.score,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, maxItems);
}

const HADITH_BOOK_JSON_PATH_MAP: Record<string, string> = {
  baihaqi: '/data/hadith/baihaqi-kubra.json',
  'al-hakim': '/data/hadith/mustadrak-hakim.json',
  thabrani: '/data/hadith/thabrani-kabir.json',
};

const CANONICAL_HADITH_BOOK_ORDER: Record<string, number> = {
  bukhari: 1,
  muslim: 2,
  'abu-daud': 3,
  tirmidzi: 4,
  nasai: 5,
  'ibnu-majah': 6,
  malik: 7,
  ahmad: 8,
  darimi: 9,
  'arbain-nawawi': 10,
  'adab-mufrad': 11,
  'al-shamail-al-muhammadiyyah': 12,
  syafii: 13,
  'ibnu-khuzaimah': 14,
  'ibnu-hibban': 15,
  'al-hakim': 16,
  daraquthni: 17,
  baihaqi: 18,
  thabrani: 19,
  'ibnu-abi-syaibah': 20,
  zaid: 21,
};

export function resolveHadithBookJsonPath(bookId: string): string {
  return HADITH_BOOK_JSON_PATH_MAP[bookId] ?? `/data/hadith/${bookId}.json`;
}

/**
 * Mengimbas SEMUA 21 Kitab Hadis (176,308 hadis + semua terjemahan Bahasa Melayu dalam fail JSON,
 * translationQueueEngine overrides, kitabHadisTranslationDb, dan crossModuleTranslationSync)
 * secara progresif satu demi satu dengan penstriman shard-demi-shard supaya RAM mudah alih kekal rendah.
 */
export async function scanAll21KitabHadithsProgressiveAsync(params: {
  query: string;
  kitabMap: Record<string, Kitab>;
  rijalMap?: Record<string, Rijal>;
  alreadySearchedBookIds?: Set<string>;
  bookIdFilter?: string | null;
  priorityMode?: UnifiedSearchPriorityMode;
  extraArabicAliases?: string[];
  maxTotalMatches?: number;
  isCancelled: () => boolean;
  onProgress?: (scannedBooks: number, totalBooks: number, currentBookName: string) => void;
  onBatchMatches: (newMatches: RankedHadithSearchItem[], bookId: string) => void;
}): Promise<void> {
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  if (!parsed.normalizedQuery && !parsed.normalizedArabicQuery && !params.bookIdFilter) {
    return;
  }

  const priorityMode = params.priorityMode ?? 'keutamaan';
  const rijalMap = params.rijalMap ?? {};
  const maxTotal = Math.min(40, Math.max(1, params.maxTotalMatches ?? 25));
  const queueOverrides = getTranslationQueueSnapshot().overridesById;

  const parseKitabEst = (k: Kitab) =>
    Number(String(k.anggaranHadis || '').replace(/[^0-9]/g, '')) || 5000;

  // Susun mengikut keutamaan kitab muktabar (Kutub Sittah dahulu: Bukhari, Muslim, Abu Daud, Tirmidzi, Nasa'i, Ibnu Majah...)
  const orderedBooks = [...KITAB_DATA]
    .filter((k) => {
      if (params.bookIdFilter && k.id !== params.bookIdFilter) return false;
      if (params.alreadySearchedBookIds?.has(k.id)) return false;
      return true;
    })
    .sort(
      (a, b) =>
        (CANONICAL_HADITH_BOOK_ORDER[a.id] ?? 99) - (CANONICAL_HADITH_BOOK_ORDER[b.id] ?? 99)
    );

  if (orderedBooks.length === 0) return;

  let crossModuleKitabMap = new Map<string, string>();
  try {
    try {
      const crossRecords = await readAllCachedRecordsForModule('kitab');
      for (const rec of crossRecords.values()) {
        if (rec.terjemahan_melayu && !isPlaceholderOrEmptyMalay(rec.terjemahan_melayu)) {
          crossModuleKitabMap.set(rec.cacheKey, rec.terjemahan_melayu);
          crossModuleKitabMap.set(`${rec.bookId}:${rec.muka_surat}`, rec.terjemahan_melayu);
        }
      }
      crossRecords.clear();
    } catch {
      crossModuleKitabMap = new Map();
    }

    let totalCollected = 0;

    const evaluateCandidateHadith = (
      rawH: Hadith,
      bookId: string,
      idbTranslations: Record<
        string,
        { terjemahan_melayu?: string; tajuk_melayu?: string; nota_kaki_melayu?: string }
      >
    ): RankedHadithSearchItem | null => {
      if (!rawH) return null;
      if (priorityMode === 'maqbul' && !isMaqbulStatus(rawH.status)) return null;
      if (priorityMode === 'sahih' && rawH.status !== 'Sahih' && rawH.status !== 'Sahih Li Ghairihi')
        return null;
      if (priorityMode === 'hasan' && rawH.status !== 'Hasan' && rawH.status !== 'Hasan Sahih')
        return null;
      if (priorityMode === 'daif' && rawH.status !== 'Daif') return null;
      if (priorityMode === 'maudu' && rawH.status !== "Maudu'") return null;

      const qOverride = queueOverrides[rawH.id];
      const idbRec =
        idbTranslations[rawH.id] ||
        idbTranslations[`${bookId}::jilid-1::ms-${rawH.noHadith}`] ||
        idbTranslations[`${bookId}:${rawH.noHadith}`] ||
        idbTranslations[String(rawH.noHadith)];
      const crossBm =
        crossModuleKitabMap.get(rawH.id) ||
        crossModuleKitabMap.get(`${bookId}:${rawH.noHadith}`);
      const effectiveTerjemahan =
        qOverride?.terjemahan ||
        idbRec?.terjemahan_melayu ||
        crossBm ||
        rawH.terjemahan ||
        '';
      const effectiveSanadBm =
        qOverride?.sanadTerjemahan || idbRec?.nota_kaki_melayu || rawH.sanadTerjemahan || '';

      const h: Hadith =
        effectiveTerjemahan !== rawH.terjemahan || effectiveSanadBm !== rawH.sanadTerjemahan
          ? {
              ...rawH,
              terjemahan: effectiveTerjemahan,
              sanadTerjemahan: effectiveSanadBm,
            }
          : rawH;

      const preNorm = getHadithPreNorm(h, params.kitabMap, rijalMap, parsed.needsArabicCheck);
      const evalRes = evaluateUnifiedSearchMatch('', '', parsed, preNorm);
      if (!evalRes.matched) return null;

      const fastRank = computeFastHadithRank(h);
      if (priorityMode === 'terbanyak' && fastRank.narrationCount < 6) return null;

      return {
        hadith: h,
        rank: { tier: fastRank.tier, score: fastRank.score, label: fastRank.label },
        matchScore: evalRes.score,
        narrationCount: fastRank.narrationCount,
      };
    };

    for (let bIdx = 0; bIdx < orderedBooks.length; bIdx++) {
      if (params.isCancelled() || totalCollected >= maxTotal) break;
      const book = orderedBooks[bIdx];
      const bookEst = parseKitabEst(book);
      params.onProgress?.(bIdx + 1, orderedBooks.length, book.nama);

      const remainingAllowance = Math.max(1, maxTotal - totalCollected);
      const perBookCap = Math.min(
        remainingAllowance,
        params.bookIdFilter ? maxTotal : Math.max(4, Math.min(6, Math.ceil(maxTotal / 5)))
      );
      const bookMatches: RankedHadithSearchItem[] = [];
      const seenBookIds = new Set<string>();

      let idbTranslations: Record<
        string,
        { terjemahan_melayu?: string; tajuk_melayu?: string; nota_kaki_melayu?: string }
      > = {};
      try {
        idbTranslations = await getAllCachedKitabHadisTranslationsForBook(book.id);
      } catch {
        idbTranslations = {};
      }

      // Langkah 1 (Lazy Cursor IndexedDB): Imbas penuh menggunakan cursor/indeks by_kitab (O(1) RAM)
      let idbInspected = 0;
      try {
        await scanHadithsFromDbCursorAsync({
          kitabId: book.id,
          maxMatches: perBookCap,
          maxInspect: 50000,
          isCancelled: params.isCancelled,
          onRecord: (rawH) => {
            if (seenBookIds.has(rawH.id)) return false;
            const matchedItem = evaluateCandidateHadith(rawH, book.id, idbTranslations);
            if (!matchedItem) return false;
            seenBookIds.add(rawH.id);
            bookMatches.push(matchedItem);
            return true;
          },
          onStats: (st) => {
            idbInspected = st.inspected;
          },
        });
      } catch {
        idbInspected = 0;
      }

      // Langkah 2 (Fallback penstriman JSON shard-demi-shard jika IndexedDB belum lengkap / belum cukup padanan)
      const idbCoveredFullBook = idbInspected >= Math.floor(bookEst * 0.5);
      if (!idbCoveredFullBook && bookMatches.length < perBookCap && !params.isCancelled()) {
        let cachedPack: Hadith[] | null = null;
        try {
          cachedPack = getCachedKitabDataset(book.id) ?? null;
          if (cachedPack && cachedPack.length >= Math.floor(bookEst * 0.5)) {
            let sliceStart = performance.now();
            for (let i = 0; i < cachedPack.length; i++) {
              if (bookMatches.length >= perBookCap) break;
              if (i > 0 && i % 250 === 0) {
                if (params.isCancelled()) break;
                if (performance.now() - sliceStart >= 10) {
                  await yieldToUiThread();
                  if (params.isCancelled()) break;
                  sliceStart = performance.now();
                }
              }
              const cand = cachedPack[i];
              if (!cand || seenBookIds.has(cand.id)) continue;
              const matchedItem = evaluateCandidateHadith(cand, book.id, idbTranslations);
              if (matchedItem) {
                seenBookIds.add(cand.id);
                bookMatches.push(matchedItem);
              }
            }
          } else {
            // Penstriman shard-demi-shard: setiap bahagian JSON diimbas & dilepaskan segera daripada RAM
            const jsonPath = resolveHadithBookJsonPath(book.id);
            let globalIndex = 0;
            await streamShardedBookArrayAsync<Record<string, unknown>>(jsonPath, {
              arrayKeys: ['hadiths', 'data', 'items', 'entries', 'records'],
              isCancelled: params.isCancelled,
              shouldStop: () => bookMatches.length >= perBookCap,
              onChunk: async (chunkRecords) => {
                let sliceStart = performance.now();
                for (let i = 0; i < chunkRecords.length; i++) {
                  if (bookMatches.length >= perBookCap || params.isCancelled()) break;
                  if (i > 0 && i % 250 === 0 && performance.now() - sliceStart >= 10) {
                    await yieldToUiThread();
                    if (params.isCancelled()) break;
                    sliceStart = performance.now();
                  }
                  const normalized = normalizeDatasetRecord(
                    chunkRecords[i],
                    book.id,
                    'json-pack',
                    globalIndex++
                  );
                  if (!normalized || seenBookIds.has(normalized.id)) continue;
                  const matchedItem = evaluateCandidateHadith(
                    normalized,
                    book.id,
                    idbTranslations
                  );
                  if (matchedItem) {
                    seenBookIds.add(normalized.id);
                    bookMatches.push(matchedItem);
                  }
                }
              },
            });
          }
        } catch {
          // Abaikan ralat fail individu
        } finally {
          cachedPack = null;
        }
      }

      idbTranslations = {};
      seenBookIds.clear();

      if (bookMatches.length > 0 && !params.isCancelled()) {
        bookMatches.sort((a, b) => b.matchScore - a.matchScore || b.rank.score - a.rank.score);
        const trimmed = bookMatches.slice(0, remainingAllowance);
        params.onBatchMatches(trimmed, book.id);
        totalCollected += trimmed.length;
        if (totalCollected >= maxTotal) break;
      }

      await yieldToUiThread();
    }
  } catch {
    // Elakkan crash UI pada peranti mudah alih
  } finally {
    crossModuleKitabMap.clear();
  }
}

export interface ProgressiveCrossModuleMatchBatch {
  tafsir?: UnifiedTafsirItem[];
  tauhid?: UnifiedTauhidBookItem[];
  mazhab?: UnifiedMazhabFasalItem[];
  sirahIdb?: Array<{
    entry: SirahStandardEntry;
    primaryCategory: KitabContentCategory;
    secondaryCategories: KitabContentCategory[];
  }>;
  darjat?: Array<{
    id: string;
    bookId: string;
    bookTitle: string;
    author: string;
    babTitle: string;
    babArab: string;
    petikanArab: string;
    terjemahan: string;
    huraian: string;
    kaedah: string;
  }>;
  daif?: UnifiedHadisDaifItem[];
  asbab?: Array<{ kitab: AsbabKitab; entry: AsbabKitab['entri'][number] }>;
  rijalBooks?: Array<{
    id: string;
    bookId: string;
    bookTitle: string;
    author: string;
    namaPerawi: string;
    namaArab: string;
    tabaqah: string;
    petikanArab: string;
    terjemahan: string;
    ulasan: string;
    rijalId?: string;
  }>;
}

async function fetchLightweightTurathBookPayload(
  bookId: string,
  jsonPath: string
): Promise<Partial<MustalahBookCorpusPayload> | null> {
  const inMemory = getCachedMustalahBookCorpus(bookId);
  if (inMemory) return inMemory;
  try {
    const idbPack = await getOfflineModulePack<Partial<MustalahBookCorpusPayload>>(bookId);
    if (idbPack?.payload) return idbPack.payload;
  } catch {
    // ignore IDB error
  }
  try {
    const { data } = await fetchShardedBookJsonWithStats<Partial<MustalahBookCorpusPayload>>(
      jsonPath,
      { skipRemoteTurathHydrate: true }
    );
    return data ?? null;
  } catch {
    return null;
  }
}

/**
 * Mengimbas semua baki kitab merentas 9 modul bukan-Hadis (37 Mazhab termasuk 18 Tokoh Syafi'i,
 * 14 Tauhid, 5 Tafsir, 9 Darjat/Mustalah, 7 Sirah, 5 Daif, 7 Asbab al-Nuzul JSON, 9 Rijal JSON,
 * serta semua 10 gedung IndexedDB crossModuleTranslationSync) secara progresif.
 */
export async function scanAllRemainingModuleBooksProgressiveAsync(params: {
  query: string;
  activeModuleTab: string;
  bookIdFilter?: string | null;
  categoryFilter?: KitabContentCategory | 'semua';
  extraArabicAliases?: string[];
  isCancelled: () => boolean;
  onProgress?: (label: string) => void;
  onBatch: (batch: ProgressiveCrossModuleMatchBatch) => void;
}): Promise<void> {
  const MAX_MODULE_STREAM_RESULTS = 25;
  const parsed = parseUnifiedSearchQuery(params.query, params.extraArabicAliases);
  if (!parsed.normalizedQuery && !parsed.normalizedArabicQuery && !params.bookIdFilter) {
    return;
  }

  const tab = params.activeModuleTab || 'mazhab';
  const categoryFilter = params.categoryFilter ?? 'semua';

  // 1. Imbas rekod terjemahan BM tersimpan dalam IndexedDB crossModuleTranslationSync
  // Susunan keutamaan: Mazhab & Fatwa dahulu -> Tafsir -> Sirah -> Asbab -> Tauhid -> Perawi -> Darjat -> Hadis Daif
  const idbModulesToCheck: Array<
    'mazhab' | 'tafsir' | 'sirah' | 'asbab' | 'tauhid' | 'perawi' | 'darjat' | 'hadis-daif'
  > =
    tab === 'semua'
      ? ['mazhab', 'tafsir', 'sirah', 'asbab', 'tauhid', 'perawi', 'darjat', 'hadis-daif']
      : tab === 'mazhab'
        ? ['mazhab']
        : tab === 'tafsir'
          ? ['tafsir']
          : tab === 'sirah'
            ? ['sirah']
            : tab === 'asbab'
              ? ['asbab']
              : tab === 'tauhid'
                ? ['tauhid']
                : tab === 'perawi'
                  ? ['perawi']
                  : tab === 'darjat'
                    ? ['darjat']
                    : tab === 'hadis-daif'
                      ? ['hadis-daif']
                      : [];

  try {
    for (const modId of idbModulesToCheck) {
      if (params.isCancelled()) return;
      try {
        const records = await readAllCachedRecordsForModule(modId);
        if (!records.size || params.isCancelled()) continue;

        const batch: ProgressiveCrossModuleMatchBatch = {};
        let idx = 0;
        let sliceStart = performance.now();
        for (const rec of records.values()) {
          idx++;
          if (idx % 150 === 0 && performance.now() - sliceStart >= 10) {
            await yieldToUiThread();
            if (params.isCancelled()) {
              records.clear();
              return;
            }
            sliceStart = performance.now();
          }

          if (params.bookIdFilter && rec.bookId !== params.bookIdFilter) continue;
          if (!rec.terjemahan_melayu || isPlaceholderOrEmptyMalay(rec.terjemahan_melayu)) continue;
          const evalRes = evaluateUnifiedSearchMatch(
            `${rec.bookId} ${rec.tajuk_melayu ?? ''} ${rec.terjemahan_melayu} ${rec.nota_kaki_melayu ?? ''}`,
            rec.tajuk_arab ?? '',
            parsed
          );
          if (!evalRes.matched) continue;

          const cleanBm = truncateSearchExcerpt(
            normalizeToMalaysianMalayText(rec.terjemahan_melayu),
            360
          );
          const cleanAr = truncateSearchExcerpt(rec.tajuk_arab || rec.tajuk_melayu, 320);
          const refLabel = `Jilid ${rec.jilid || 1} · Hlm. ${rec.muka_surat || 1}`;

          if (modId === 'mazhab') {
            batch.mazhab = batch.mazhab ?? [];
            if (batch.mazhab.length < MAX_MODULE_STREAM_RESULTS) {
              const cat = inferMazhabEntryCategory({
                tajukBab: rec.tajuk_melayu,
                matanArab: rec.tajuk_arab,
                terjemahanMelayu: rec.terjemahan_melayu,
              });
              if (categoryFilter === 'semua' || cat === categoryFilter) {
                batch.mazhab.push({
                  id: `idb-${rec.cacheKey}`,
                  mazhabId: rec.bookId.startsWith('hanafi-')
                    ? 'hanafi'
                    : rec.bookId.startsWith('maliki-')
                      ? 'maliki'
                      : rec.bookId.startsWith('hanbali-')
                        ? 'hanbali'
                        : rec.bookId.startsWith('zaidiyyah-')
                          ? 'zaidiyyah'
                          : 'syafii',
                  bookId: rec.bookId,
                  bookTitle: rec.bookId,
                  bookTitleArab: '',
                  author: 'Korpus Fiqah & Mazhab',
                  noBab: rec.muka_surat || 1,
                  tajukBab: rec.tajuk_melayu || refLabel,
                  tajukArab: rec.tajuk_arab || '',
                  matanArab: cleanAr,
                  terjemahanMatan: cleanBm,
                  huraianFiqh: refLabel,
                  kaedahUsulAtauHukum: refLabel,
                  kategoriKandungan: cat,
                  score: evalRes.score,
                });
              }
            }
            if ((batch.mazhab?.length ?? 0) >= MAX_MODULE_STREAM_RESULTS) break;
          } else if (modId === 'tafsir') {
            batch.tafsir = batch.tafsir ?? [];
            if (batch.tafsir.length < MAX_MODULE_STREAM_RESULTS) {
              batch.tafsir.push({
                bookId: rec.bookId,
                bookName: rec.bookId,
                bookNameArab: '',
                author: 'Korpus Tafsir',
                surahLabel: refLabel,
                titleMs: rec.tajuk_melayu || refLabel,
                titleAr: rec.tajuk_arab || '',
                arabicExcerpt: cleanAr,
                malayTranslation: cleanBm,
                score: evalRes.score,
              });
            }
            if ((batch.tafsir?.length ?? 0) >= MAX_MODULE_STREAM_RESULTS) break;
          } else if (modId === 'tauhid') {
            batch.tauhid = batch.tauhid ?? [];
            if (batch.tauhid.length < MAX_MODULE_STREAM_RESULTS) {
              batch.tauhid.push({
                id: `idb-${rec.cacheKey}`,
                bookId: rec.bookId,
                bookTitle: rec.bookId,
                groupLabel: 'Korpus Tauhid',
                author: 'Ulama Akidah',
                babTitle: rec.tajuk_melayu || refLabel,
                babArab: rec.tajuk_arab || '',
                petikanArab: cleanAr,
                terjemahan: cleanBm,
                huraian: refLabel,
                score: evalRes.score,
              });
            }
            if ((batch.tauhid?.length ?? 0) >= MAX_MODULE_STREAM_RESULTS) break;
          } else if (modId === 'darjat') {
            batch.darjat = batch.darjat ?? [];
            if (batch.darjat.length < MAX_MODULE_STREAM_RESULTS) {
              batch.darjat.push({
                id: `idb-${rec.cacheKey}`,
                bookId: rec.bookId,
                bookTitle: rec.bookId,
                author: 'Korpus Mustalah & Takhrij',
                babTitle: rec.tajuk_melayu || refLabel,
                babArab: rec.tajuk_arab || '',
                petikanArab: cleanAr,
                terjemahan: cleanBm,
                huraian: refLabel,
                kaedah: refLabel,
              });
            }
            if ((batch.darjat?.length ?? 0) >= MAX_MODULE_STREAM_RESULTS) break;
          }
        }
        records.clear();

        if (
          batch.tafsir?.length ||
          batch.tauhid?.length ||
          batch.mazhab?.length ||
          batch.darjat?.length
        ) {
          params.onBatch(batch);
        }
      } catch {
        // ignore module sync read error
      }
      await yieldToUiThread();
    }

    // 2. KEUTAMAAN #1: Imbas kitab Mazhab & Fatwa (37 Kitab) — had 15 hasil teratas
    if (tab === 'semua' || tab === 'mazhab') {
      const mazhabIds = Object.keys(MAZHAB_CORPUS_META).filter(
        (id) => !params.bookIdFilter || id === params.bookIdFilter
      );
      const seenMazhabKeys = new Set<string>();
      let mazhabCollected = 0;
      try {
        for (const bookId of mazhabIds) {
          if (params.isCancelled() || mazhabCollected >= MAX_MODULE_STREAM_RESULTS) break;
          const meta = MUSTALAH_CORPUS_META[bookId];
          if (!meta) continue;

          const payload = await fetchLightweightTurathBookPayload(bookId, meta.jsonPath);
          if (!payload || params.isCancelled()) continue;

          const mbMeta = MAZHAB_BOOKS_FULL_DATA.find((b) => b.id === bookId);
          const sbMeta = SYAFII_SCHOLAR_META_BY_ID.get(bookId);
          const bookTitle =
            mbMeta?.judulRingkas ?? sbMeta?.judul ?? payload.nama_melayu ?? payload.title ?? bookId;
          const bookTitleArab =
            mbMeta?.judulArab ?? sbMeta?.judulArab ?? payload.nama_arab ?? payload.titleArab ?? '';
          const author = mbMeta
            ? `${mbMeta.pengarang} (${mbMeta.tahunWafat})`
            : sbMeta
              ? `${sbMeta.pengarang} (${sbMeta.tahunWafat})`
              : payload.pengarang ?? payload.author ?? '';
          const mazhabId =
            mbMeta?.mazhabId ??
            (sbMeta
              ? 'syafii'
              : bookId.startsWith('hanafi-')
                ? 'hanafi'
                : bookId.startsWith('maliki-')
                  ? 'maliki'
                  : bookId.startsWith('syafii-')
                    ? 'syafii'
                    : bookId.startsWith('hanbali-')
                      ? 'hanbali'
                      : bookId.startsWith('zaidiyyah-')
                        ? 'zaidiyyah'
                        : 'lain-lain');

          params.onProgress?.(bookTitle);
          const found: UnifiedMazhabFasalItem[] = [];
          const perBookCap = Math.min(
            MAX_MODULE_STREAM_RESULTS - mazhabCollected,
            params.bookIdFilter ? MAX_MODULE_STREAM_RESULTS : 5
          );

          if (Array.isArray(payload.halaman)) {
            let sliceStart = performance.now();
            for (let idx = 0; idx < payload.halaman.length; idx++) {
              if (found.length >= perBookCap) break;
              if (idx > 0 && idx % 150 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              const page = payload.halaman[idx];
              const jilidStr = page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
              const msNum = Number(page.muka_surat) || idx + 1;
              const key = `${bookId}-hlm-${page.id ?? `${jilidStr}-${msNum}-${idx}`}`;
              if (seenMazhabKeys.has(key)) continue;

              const evalRes = evaluateUnifiedSearchMatch(
                `${bookTitle} ${author} Jilid ${jilidStr} Hlm ${msNum} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                `${bookTitleArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`,
                parsed
              );
              if (!evalRes.matched) continue;

              const cat = inferMazhabEntryCategory({
                tajukBab: page.tajuk_melayu ?? page.tajuk,
                tajukArab: page.tajuk,
                matanArab: page.teks_arab,
                terjemahanMelayu: page.terjemahan_melayu,
              });
              if (categoryFilter !== 'semua' && cat !== categoryFilter) continue;

              seenMazhabKeys.add(key);
              found.push({
                id: key,
                mazhabId,
                bookId,
                bookTitle,
                bookTitleArab,
                author,
                noBab: msNum,
                tajukBab: page.tajuk_melayu || page.tajuk || `${bookTitle} (Jilid ${jilidStr} · Hlm. ${msNum})`,
                tajukArab: page.tajuk || bookTitleArab,
                matanArab: truncateSearchExcerpt(page.teks_arab, 360),
                terjemahanMatan: truncateSearchExcerpt(
                  page.terjemahan_melayu || `Teks penuh ${bookTitle} (Jilid ${jilidStr} · Hlm. ${msNum}).`,
                  360
                ),
                huraianFiqh: truncateSearchExcerpt(page.nota_kaki || '', 240),
                kaedahUsulAtauHukum: `Jilid ${jilidStr} · Hlm. ${msNum}`,
                kategoriKandungan: cat,
                jilid: `Jilid ${jilidStr}`,
                shamelaPage: msNum,
                score: evalRes.score,
              });
            }
          }

          if (payload.terjemahan_by_page && found.length < perBookCap && !params.isCancelled()) {
            const pms = scanPayloadTerjemahanByPage({
              payload,
              bookId,
              bookTitle,
              bookTitleArab,
              author,
              parsed,
              seenKeys: seenMazhabKeys,
              maxItems: perBookCap - found.length,
            });
            for (const pm of pms) {
              const cat = inferMazhabEntryCategory({
                tajukBab: pm.titleMs,
                tajukArab: pm.titleAr,
                matanArab: pm.arabicExcerpt,
                terjemahanMelayu: pm.malayTranslation,
              });
              if (categoryFilter !== 'semua' && cat !== categoryFilter) continue;
              found.push({
                id: pm.key,
                mazhabId,
                bookId,
                bookTitle,
                bookTitleArab,
                author,
                noBab: pm.pageNum,
                tajukBab: pm.titleMs,
                tajukArab: pm.titleAr,
                matanArab: pm.arabicExcerpt,
                terjemahanMatan: pm.malayTranslation,
                huraianFiqh: `${bookTitle} (${pm.pageRef})`,
                kaedahUsulAtauHukum: pm.pageRef,
                kategoriKandungan: cat,
                jilid: `Jilid ${pm.jilidStr}`,
                shamelaPage: pm.pageNum,
                score: pm.score,
              });
            }
          }

          if (found.length > 0 && !params.isCancelled()) {
            params.onBatch({ mazhab: found });
            mazhabCollected += found.length;
          }
          await yieldToUiThread();
        }
      } finally {
        seenMazhabKeys.clear();
      }
    }

    // 3. Imbas 5 kitab Tafsir (had 15 hasil teratas)
    if (tab === 'semua' || tab === 'tafsir') {
      const seenTafsirKeys = new Set<string>();
      let tafsirCollected = 0;
      try {
        for (const book of TAFSIR_BOOKS_DATA) {
          if (params.isCancelled() || tafsirCollected >= MAX_MODULE_STREAM_RESULTS) break;
          if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
          const meta = MUSTALAH_CORPUS_META[book.id];
          if (!meta) continue;
          const payload = await fetchLightweightTurathBookPayload(book.id, meta.jsonPath);
          if (!payload || params.isCancelled()) continue;

          params.onProgress?.(book.namaRingkas);
          const found: UnifiedTafsirItem[] = [];
          const perBookCap = Math.min(
            MAX_MODULE_STREAM_RESULTS - tafsirCollected,
            params.bookIdFilter ? MAX_MODULE_STREAM_RESULTS : 5
          );

          if (payload.terjemahan_by_page) {
            const pms = scanPayloadTerjemahanByPage({
              payload,
              bookId: book.id,
              bookTitle: book.nama,
              bookTitleArab: book.namaArab,
              author: `${book.pengarang} (${book.tahunWafat})`,
              parsed,
              seenKeys: seenTafsirKeys,
              maxItems: perBookCap,
            });
            for (const pm of pms) {
              found.push({
                bookId: book.id,
                bookName: book.nama,
                bookNameArab: book.namaArab,
                author: `${book.pengarang} (${book.tahunWafat})`,
                surahLabel: pm.pageRef,
                titleMs: pm.titleMs,
                titleAr: pm.titleAr,
                arabicExcerpt: pm.arabicExcerpt,
                malayTranslation: pm.malayTranslation,
                score: pm.score,
              });
            }
          }

          if (Array.isArray(payload.halaman) && found.length < perBookCap && !params.isCancelled()) {
            let sliceStart = performance.now();
            for (let idx = 0; idx < payload.halaman.length; idx++) {
              if (found.length >= perBookCap) break;
              if (idx > 0 && idx % 150 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              const page = payload.halaman[idx];
              const jilidStr =
                page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
              const msStr =
                page.muka_surat !== undefined && page.muka_surat !== null
                  ? String(page.muka_surat)
                  : String(idx + 1);
              const key = `${book.id}-hlm-${page.id ?? `${jilidStr}-${msStr}`}`;
              if (seenTafsirKeys.has(key)) continue;

              const evalRes = evaluateUnifiedSearchMatch(
                `${book.nama} ${book.pengarang} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                `${book.namaArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`,
                parsed
              );
              if (!evalRes.matched) continue;

              seenTafsirKeys.add(key);
              const pageRef = `Jilid ${jilidStr} · Hlm. ${msStr}`;
              found.push({
                bookId: book.id,
                bookName: book.nama,
                bookNameArab: book.namaArab,
                author: `${book.pengarang} (${book.tahunWafat})`,
                surahLabel: pageRef,
                titleMs: page.tajuk_melayu || page.tajuk || `${book.nama} (${pageRef})`,
                titleAr: page.tajuk || book.namaArab,
                arabicExcerpt: truncateSearchExcerpt(page.teks_arab, 420),
                malayTranslation: truncateSearchExcerpt(
                  page.terjemahan_melayu ||
                    payload.terjemahan_by_page?.[msStr] ||
                    `Teks penuh ${book.nama} (${pageRef}).`,
                  420
                ),
                score: evalRes.score,
              });
            }
          }

          if (found.length > 0 && !params.isCancelled()) {
            params.onBatch({ tafsir: found });
            tafsirCollected += found.length;
          }
          await yieldToUiThread();
        }
      } finally {
        seenTafsirKeys.clear();
      }
    }

    // 4. Imbas 7 kitab Sirah (had 15 hasil teratas)
    if (tab === 'semua' || tab === 'sirah') {
      const seenSirahKeys = new Set<string>();
      let sirahCollected = 0;
      try {
        for (const book of SIRAH_BOOKS_DATA) {
          if (params.isCancelled() || sirahCollected >= MAX_MODULE_STREAM_RESULTS) break;
          if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
          const meta = MUSTALAH_CORPUS_META[book.id];
          if (!meta) continue;
          const payload = await fetchLightweightTurathBookPayload(book.id, meta.jsonPath);
          if (!payload || params.isCancelled()) continue;

          params.onProgress?.(book.nama);
          const found: NonNullable<ProgressiveCrossModuleMatchBatch['sirahIdb']> = [];
          const perBookCap = Math.min(
            MAX_MODULE_STREAM_RESULTS - sirahCollected,
            params.bookIdFilter ? MAX_MODULE_STREAM_RESULTS : 5
          );

          if (payload.terjemahan_by_page) {
            const pms = scanPayloadTerjemahanByPage({
              payload,
              bookId: book.id,
              bookTitle: book.nama,
              bookTitleArab: book.namaArab,
              author: `${book.pengarang} (${book.tahunWafat})`,
              parsed,
              seenKeys: seenSirahKeys,
              maxItems: perBookCap,
            });
            for (const pm of pms) {
              const cats = inferSirahContentCategories({
                tajuk: pm.titleMs,
                ringkasan: pm.malayTranslation,
                matan: pm.arabicExcerpt,
                fasa: 'Fasa Madinah',
                syarah: '',
              });
              if (
                categoryFilter !== 'semua' &&
                cats.primary !== categoryFilter &&
                !cats.secondary.includes(categoryFilter)
              ) {
                continue;
              }
              found.push({
                entry: {
                  id: pm.key,
                  bookId: book.id as SirahBookId,
                  kitab_sirah: book.nama,
                  fasa_sirah: 'Fasa Madinah',
                  tahun_hijrah_atau_fasa: pm.pageRef,
                  tajuk_peristiwa: pm.titleMs,
                  kategori_kandungan: cats.primary,
                  kategori_tambahan: cats.secondary,
                  ringkasan_atau_teks: pm.malayTranslation,
                  matan_riwayat: pm.arabicExcerpt || pm.titleAr,
                  sanad_teks: '',
                  perawi_ids: [],
                  hadis_ids: [],
                  quran_refs: [],
                  asbabul_nuzul_ids: [],
                  tauhid_refs: [],
                  mazhab_refs: [],
                  darjat_hadis: {
                    hukumUtama: 'Rujukan Turath',
                    kategoriPenerimaan: 'Rujukan Sirah',
                    bilanganJalur: '-',
                    cabangAhad: null,
                    sandaran: book.nama,
                    ketersambunganSanad: '-',
                    sifatAtauIllat: [],
                  },
                  syarah_dan_rujukan_melayu: book.ringkasanMetodologi,
                  jilid_dan_muka_surat: `Jilid ${pm.jilidStr}, Hlm. ${pm.pageNum}`,
                },
                primaryCategory: cats.primary,
                secondaryCategories: cats.secondary,
              });
            }
          }

          if (Array.isArray(payload.halaman) && found.length < perBookCap && !params.isCancelled()) {
            let sliceStart = performance.now();
            for (let idx = 0; idx < payload.halaman.length; idx++) {
              if (found.length >= perBookCap) break;
              if (idx > 0 && idx % 150 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              const page = payload.halaman[idx];
              const jilidStr =
                page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
              const msStr =
                page.muka_surat !== undefined && page.muka_surat !== null
                  ? String(page.muka_surat)
                  : String(idx + 1);
              const key = `${book.id}-hlm-${page.id ?? `${jilidStr}-${msStr}`}`;
              if (seenSirahKeys.has(key)) continue;

              const evalRes = evaluateUnifiedSearchMatch(
                `${book.nama} ${book.pengarang} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                `${book.namaArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`,
                parsed
              );
              if (!evalRes.matched) continue;

              const titleMs = page.tajuk_melayu || page.tajuk || `${book.nama} (Hlm. ${msStr})`;
              const bmText =
                page.terjemahan_melayu ||
                payload.terjemahan_by_page?.[msStr] ||
                `Teks penuh ${book.nama} (Jilid ${jilidStr} · Hlm. ${msStr}).`;
              const cats = inferSirahContentCategories({
                tajuk: titleMs,
                ringkasan: bmText,
                matan: page.teks_arab ?? '',
                fasa: 'Fasa Madinah',
                syarah: page.nota_kaki ?? '',
              });
              if (
                categoryFilter !== 'semua' &&
                cats.primary !== categoryFilter &&
                !cats.secondary.includes(categoryFilter)
              ) {
                continue;
              }
              seenSirahKeys.add(key);
              found.push({
                entry: {
                  id: key,
                  bookId: book.id as SirahBookId,
                  kitab_sirah: book.nama,
                  fasa_sirah: 'Fasa Madinah',
                  tahun_hijrah_atau_fasa: `Jilid ${jilidStr} · Hlm. ${msStr}`,
                  tajuk_peristiwa: titleMs,
                  kategori_kandungan: cats.primary,
                  kategori_tambahan: cats.secondary,
                  ringkasan_atau_teks: truncateSearchExcerpt(bmText, 420),
                  matan_riwayat: truncateSearchExcerpt(page.teks_arab || page.tajuk || '', 420),
                  sanad_teks: '',
                  perawi_ids: [],
                  hadis_ids: [],
                  quran_refs: [],
                  asbabul_nuzul_ids: [],
                  tauhid_refs: [],
                  mazhab_refs: [],
                  darjat_hadis: {
                    hukumUtama: 'Rujukan Turath',
                    kategoriPenerimaan: 'Rujukan Sirah',
                    bilanganJalur: '-',
                    cabangAhad: null,
                    sandaran: book.nama,
                    ketersambunganSanad: '-',
                    sifatAtauIllat: [],
                  },
                  syarah_dan_rujukan_melayu: truncateSearchExcerpt(
                    page.nota_kaki || book.ringkasanMetodologi,
                    280
                  ),
                  jilid_dan_muka_surat: `Jilid ${jilidStr}, Hlm. ${msStr}`,
                },
                primaryCategory: cats.primary,
                secondaryCategories: cats.secondary,
              });
            }
          }

          if (found.length > 0 && !params.isCancelled()) {
            params.onBatch({ sirahIdb: found });
            sirahCollected += found.length;
          }
          await yieldToUiThread();
        }
      } finally {
        seenSirahKeys.clear();
      }
    }

    // 5. Imbas 7 fail JSON Asbab al-Nuzul (had 15 hasil teratas)
    if (tab === 'semua' || tab === 'asbab') {
      const seenAsbabKeys = new Set<string>();
      let asbabCollected = 0;
      try {
        for (const kitab of ASBAB_NUZUL_DATA) {
          if (params.isCancelled() || asbabCollected >= MAX_MODULE_STREAM_RESULTS) break;
          if (params.bookIdFilter && kitab.id !== params.bookIdFilter) continue;
          const jsonPath = `/data/asbab/${kitab.id}.json`;
          const payload = await fetchLightweightTurathBookPayload(kitab.id, jsonPath);
          if (!payload || params.isCancelled()) continue;

          params.onProgress?.(kitab.nama);
          const found: NonNullable<ProgressiveCrossModuleMatchBatch['asbab']> = [];
          const perBookCap = Math.min(
            MAX_MODULE_STREAM_RESULTS - asbabCollected,
            params.bookIdFilter ? MAX_MODULE_STREAM_RESULTS : 5
          );

          if (payload.terjemahan_by_page) {
            const pms = scanPayloadTerjemahanByPage({
              payload,
              bookId: kitab.id,
              bookTitle: kitab.nama,
              bookTitleArab: kitab.namaArab,
              author: kitab.pengarang,
              parsed,
              seenKeys: seenAsbabKeys,
              maxItems: perBookCap,
            });
            for (const pm of pms) {
              found.push({
                kitab,
                entry: {
                  id: pm.key,
                  surah: pm.titleMs,
                  noAyat: pm.pageRef,
                  ayatArab: pm.arabicExcerpt || pm.titleAr,
                  terjemahanAyat: pm.malayTranslation,
                  ringkasanAsbab: `${kitab.nama} (${pm.pageRef}): ${pm.malayTranslation}`,
                  sumberRiwayat: `${kitab.nama} · ${pm.pageRef}`,
                  statusRiwayat: 'Sahih',
                  tema: 'Korpus Turath Asbab al-Nuzul',
                },
              });
            }
          }

          if (Array.isArray(payload.halaman) && found.length < perBookCap && !params.isCancelled()) {
            let sliceStart = performance.now();
            for (let idx = 0; idx < payload.halaman.length; idx++) {
              if (found.length >= perBookCap) break;
              if (idx > 0 && idx % 150 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              const page = payload.halaman[idx];
              const jilidStr = page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
              const msStr = page.muka_surat !== undefined && page.muka_surat !== null ? String(page.muka_surat) : String(idx + 1);
              const key = `${kitab.id}-hlm-${page.id ?? `${jilidStr}-${msStr}`}`;
              if (seenAsbabKeys.has(key)) continue;

              const evalRes = evaluateUnifiedSearchMatch(
                `${kitab.nama} ${kitab.pengarang} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                `${kitab.namaArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''}`,
                parsed
              );
              if (!evalRes.matched) continue;

              seenAsbabKeys.add(key);
              const bmText =
                page.terjemahan_melayu ||
                payload.terjemahan_by_page?.[msStr] ||
                `Teks penuh ${kitab.nama} (Jilid ${jilidStr} · Hlm. ${msStr}).`;
              found.push({
                kitab,
                entry: {
                  id: key,
                  surah: page.tajuk_melayu || page.tajuk || `${kitab.nama} (Hlm. ${msStr})`,
                  noAyat: `Jilid ${jilidStr} · Hlm. ${msStr}`,
                  ayatArab: truncateSearchExcerpt(page.teks_arab, 360),
                  terjemahanAyat: truncateSearchExcerpt(bmText, 360),
                  ringkasanAsbab: truncateSearchExcerpt(
                    page.nota_kaki || `${kitab.nama} — Jilid ${jilidStr}, Hlm. ${msStr}`,
                    260
                  ),
                  sumberRiwayat: `${kitab.nama} · Hlm. ${msStr}`,
                  statusRiwayat: 'Sahih',
                  tema: 'Korpus Turath Asbab al-Nuzul',
                },
              });
            }
          }

          if (found.length > 0 && !params.isCancelled()) {
            params.onBatch({ asbab: found });
            asbabCollected += found.length;
          }
          await yieldToUiThread();
        }
      } finally {
        seenAsbabKeys.clear();
      }
    }

    // 6. Imbas 14 kitab Tauhid (had 15 hasil teratas)
    if (tab === 'semua' || tab === 'tauhid') {
      const seenTauhidKeys = new Set<string>();
      let tauhidCollected = 0;
      try {
        for (const book of TAUHID_BOOKS_FULL_DATA) {
          if (params.isCancelled() || tauhidCollected >= MAX_MODULE_STREAM_RESULTS) break;
          if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
          const meta = MUSTALAH_CORPUS_META[book.id];
          if (!meta) continue;
          const payload = await fetchLightweightTurathBookPayload(book.id, meta.jsonPath);
          if (!payload || params.isCancelled()) continue;

          params.onProgress?.(book.judul);
          const found: UnifiedTauhidBookItem[] = [];
          const perBookCap = Math.min(
            MAX_MODULE_STREAM_RESULTS - tauhidCollected,
            params.bookIdFilter ? MAX_MODULE_STREAM_RESULTS : 5
          );

          if (payload.terjemahan_by_page) {
            const pms = scanPayloadTerjemahanByPage({
              payload,
              bookId: book.id,
              bookTitle: book.judul,
              bookTitleArab: book.judulArab,
              author: `${book.pengarang} (${book.tahunWafat})`,
              parsed,
              seenKeys: seenTauhidKeys,
              maxItems: perBookCap,
            });
            for (const pm of pms) {
              found.push({
                id: pm.key,
                bookId: book.id,
                bookTitle: book.judul,
                groupLabel: book.groupLabel,
                author: `${book.pengarang} (${book.tahunWafat})`,
                babTitle: pm.titleMs,
                babArab: pm.titleAr,
                petikanArab: pm.arabicExcerpt,
                terjemahan: pm.malayTranslation,
                huraian: `${book.groupLabel} · ${pm.pageRef}`,
                score: pm.score,
              });
            }
          }

          if (Array.isArray(payload.halaman) && found.length < perBookCap && !params.isCancelled()) {
            let sliceStart = performance.now();
            for (let idx = 0; idx < payload.halaman.length; idx++) {
              if (found.length >= perBookCap) break;
              if (idx > 0 && idx % 150 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              const page = payload.halaman[idx];
              const jilidStr =
                page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
              const msStr =
                page.muka_surat !== undefined && page.muka_surat !== null
                  ? String(page.muka_surat)
                  : String(idx + 1);
              const key = `${book.id}-hlm-${page.id ?? `${jilidStr}-${msStr}`}`;
              if (seenTauhidKeys.has(key)) continue;

              const evalRes = evaluateUnifiedSearchMatch(
                `${book.judul} ${book.pengarang} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                `${book.judulArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`,
                parsed
              );
              if (!evalRes.matched) continue;

              seenTauhidKeys.add(key);
              const pageRef = `Jilid ${jilidStr} · Hlm. ${msStr}`;
              found.push({
                id: key,
                bookId: book.id,
                bookTitle: book.judul,
                groupLabel: book.groupLabel,
                author: `${book.pengarang} (${book.tahunWafat})`,
                babTitle: page.tajuk_melayu || page.tajuk || `${book.judul} (${pageRef})`,
                babArab: page.tajuk || book.judulArab,
                petikanArab: truncateSearchExcerpt(page.teks_arab, 420),
                terjemahan: truncateSearchExcerpt(
                  page.terjemahan_melayu ||
                    payload.terjemahan_by_page?.[msStr] ||
                    `Teks penuh ${book.judul} (${pageRef}).`,
                  420
                ),
                huraian: truncateSearchExcerpt(
                  page.nota_kaki || `${book.groupLabel} · ${pageRef}`,
                  280
                ),
                score: evalRes.score,
              });
            }
          }

          if (found.length > 0 && !params.isCancelled()) {
            params.onBatch({ tauhid: found });
            tauhidCollected += found.length;
          }
          await yieldToUiThread();
        }
      } finally {
        seenTauhidKeys.clear();
      }
    }

    // 7. Imbas 9 fail JSON Kitab Rijal (had 15 hasil teratas)
    if (tab === 'semua' || tab === 'perawi') {
      const seenRijalKeys = new Set<string>();
      let rijalCollected = 0;
      try {
        for (const book of RIJAL_BOOKS_DATA) {
          if (params.isCancelled() || rijalCollected >= MAX_MODULE_STREAM_RESULTS) break;
          if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
          const jsonPath = `/data/rijal/${book.id}.json`;
          const payload = await fetchLightweightTurathBookPayload(book.id, jsonPath);
          if (!payload || params.isCancelled()) continue;

          params.onProgress?.(book.judulRingkas);
          const found: NonNullable<ProgressiveCrossModuleMatchBatch['rijalBooks']> = [];
          const perBookCap = Math.min(
            MAX_MODULE_STREAM_RESULTS - rijalCollected,
            params.bookIdFilter ? MAX_MODULE_STREAM_RESULTS : 5
          );

          if (Array.isArray(payload.halaman)) {
            let sliceStart = performance.now();
            for (let idx = 0; idx < payload.halaman.length; idx++) {
              if (found.length >= perBookCap) break;
              if (idx > 0 && idx % 150 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              const page = payload.halaman[idx];
              const jilidStr = page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
              const msStr = page.muka_surat !== undefined && page.muka_surat !== null ? String(page.muka_surat) : String(idx + 1);
              const key = `${book.id}-hlm-${page.id ?? `${jilidStr}-${msStr}`}`;
              if (seenRijalKeys.has(key)) continue;

              const evalRes = evaluateUnifiedSearchMatch(
                `${book.judul} ${book.judulRingkas} ${book.pengarang} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                `${book.judulArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''}`,
                parsed
              );
              if (!evalRes.matched) continue;

              seenRijalKeys.add(key);
              found.push({
                id: key,
                bookId: book.id,
                bookTitle: book.judulRingkas,
                author: `${book.pengarangRingkas} (${book.tahunWafat})`,
                namaPerawi: page.tajuk_melayu || page.tajuk || `${book.judulRingkas} (Hlm. ${msStr})`,
                namaArab: page.tajuk || book.judulArab,
                tabaqah: `Jilid ${jilidStr} · Hlm. ${msStr}`,
                petikanArab: truncateSearchExcerpt(page.teks_arab, 360),
                terjemahan: truncateSearchExcerpt(
                  page.terjemahan_melayu ||
                    payload.terjemahan_by_page?.[msStr] ||
                    `Biografi & takhrij perawi dalam ${book.judulRingkas} (Jilid ${jilidStr} · Hlm. ${msStr}).`,
                  360
                ),
                ulasan: truncateSearchExcerpt(
                  page.nota_kaki || book.perananKajian || book.metodologiRingkas,
                  240
                ),
              });
            }
          }

          if (Array.isArray(payload.senarai_tajuk) && found.length < perBookCap && !params.isCancelled()) {
            let sliceStart = performance.now();
            for (let idx = 0; idx < payload.senarai_tajuk.length; idx++) {
              if (found.length >= perBookCap) break;
              if (idx > 0 && idx % 150 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              const toc = payload.senarai_tajuk[idx];
              const jilidStr = toc.jilid !== undefined && toc.jilid !== null ? String(toc.jilid) : '1';
              const msStr = String(toc.muka_surat ?? idx + 1);
              const key = `${book.id}-toc-${jilidStr}-${msStr}-${idx}`;
              if (seenRijalKeys.has(key)) continue;

              const evalRes = evaluateUnifiedSearchMatch(
                `${book.judul} ${book.judulRingkas} ${toc.tajuk_melayu ?? ''}`,
                `${book.judulArab} ${toc.tajuk ?? ''}`,
                parsed
              );
              if (!evalRes.matched) continue;

              seenRijalKeys.add(key);
              found.push({
                id: key,
                bookId: book.id,
                bookTitle: book.judulRingkas,
                author: `${book.pengarangRingkas} (${book.tahunWafat})`,
                namaPerawi: toc.tajuk_melayu || toc.tajuk || `${book.judulRingkas} (Hlm. ${msStr})`,
                namaArab: toc.tajuk || book.judulArab,
                tabaqah: `Jilid ${jilidStr} · Hlm. ${msStr}`,
                petikanArab: toc.tajuk || book.judulArab,
                terjemahan:
                  toc.tajuk_melayu ||
                  `Entri perawi dalam ${book.judulRingkas} (Jilid ${jilidStr} · Hlm. ${msStr}).`,
                ulasan: book.perananKajian || book.metodologiRingkas,
              });
            }
          }

          if (found.length > 0 && !params.isCancelled()) {
            params.onBatch({ rijalBooks: found });
            rijalCollected += found.length;
          }
          await yieldToUiThread();
        }
      } finally {
        seenRijalKeys.clear();
      }
    }

    // 8. Imbas 9 kitab Darjat / Mustalah / Takhrij (had 15 hasil teratas)
    if (tab === 'semua' || tab === 'darjat') {
      const mustalahBooks = MUSTALAH_BOOKS_FULL_DATA.filter((b) => b.group !== 'hadis-daif-maudu');
      const seenDarjatKeys = new Set<string>();
      let darjatCollected = 0;
      try {
        for (const book of mustalahBooks) {
          if (params.isCancelled() || darjatCollected >= MAX_MODULE_STREAM_RESULTS) break;
          if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
          const meta = MUSTALAH_CORPUS_META[book.id];
          if (!meta) continue;
          const payload = await fetchLightweightTurathBookPayload(book.id, meta.jsonPath);
          if (!payload || params.isCancelled()) continue;

          params.onProgress?.(book.judulRingkas);
          const found: NonNullable<ProgressiveCrossModuleMatchBatch['darjat']> = [];
          const perBookCap = Math.min(
            MAX_MODULE_STREAM_RESULTS - darjatCollected,
            params.bookIdFilter ? MAX_MODULE_STREAM_RESULTS : 5
          );

          if (payload.terjemahan_by_page) {
            const pms = scanPayloadTerjemahanByPage({
              payload,
              bookId: book.id,
              bookTitle: book.judulRingkas,
              bookTitleArab: book.judulArab,
              author: `${book.pengarang} (${book.tahunWafat})`,
              parsed,
              seenKeys: seenDarjatKeys,
              maxItems: perBookCap,
            });
            for (const pm of pms) {
              found.push({
                id: pm.key,
                bookId: book.id,
                bookTitle: book.judulRingkas,
                author: `${book.pengarang} (${book.tahunWafat})`,
                babTitle: pm.titleMs,
                babArab: pm.titleAr,
                petikanArab: pm.arabicExcerpt,
                terjemahan: pm.malayTranslation,
                huraian: `${book.groupLabel} · ${pm.pageRef}`,
                kaedah: `${book.groupLabel} · ${pm.pageRef}`,
              });
            }
          }

          if (Array.isArray(payload.halaman) && found.length < perBookCap && !params.isCancelled()) {
            let sliceStart = performance.now();
            for (let idx = 0; idx < payload.halaman.length; idx++) {
              if (found.length >= perBookCap) break;
              if (idx > 0 && idx % 150 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              const page = payload.halaman[idx];
              const jilidStr =
                page.jilid !== undefined && page.jilid !== null ? String(page.jilid) : '1';
              const msStr =
                page.muka_surat !== undefined && page.muka_surat !== null
                  ? String(page.muka_surat)
                  : String(idx + 1);
              const key = `${book.id}-hlm-${page.id ?? `${jilidStr}-${msStr}`}`;
              if (seenDarjatKeys.has(key)) continue;

              const evalRes = evaluateUnifiedSearchMatch(
                `${book.judul} ${book.judulRingkas} ${book.pengarang} ${page.tajuk_melayu ?? ''} ${page.terjemahan_melayu ?? ''}`,
                `${book.judulArab} ${page.tajuk ?? ''} ${page.teks_arab ?? ''} ${page.nota_kaki ?? ''}`,
                parsed
              );
              if (!evalRes.matched) continue;

              seenDarjatKeys.add(key);
              const pageRef = `Jilid ${jilidStr} · Hlm. ${msStr}`;
              found.push({
                id: key,
                bookId: book.id,
                bookTitle: book.judulRingkas,
                author: `${book.pengarang} (${book.tahunWafat})`,
                babTitle: page.tajuk_melayu || page.tajuk || `${book.judulRingkas} (${pageRef})`,
                babArab: page.tajuk || book.judulArab,
                petikanArab: truncateSearchExcerpt(page.teks_arab, 420),
                terjemahan: truncateSearchExcerpt(
                  page.terjemahan_melayu ||
                    payload.terjemahan_by_page?.[msStr] ||
                    `Teks penuh ${book.judulRingkas} (${pageRef}).`,
                  420
                ),
                huraian: truncateSearchExcerpt(
                  page.nota_kaki || `${book.groupLabel} · ${pageRef}`,
                  280
                ),
                kaedah: `${book.groupLabel} · ${pageRef}`,
              });
            }
          }

          if (Array.isArray(payload.entries) && found.length < perBookCap && !params.isCancelled()) {
            let sliceStart = performance.now();
            for (let idx = 0; idx < payload.entries.length; idx++) {
              if (found.length >= perBookCap) break;
              if (idx > 0 && idx % 150 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              const entry = payload.entries[idx];
              const key = `${book.id}-entry-${entry.n ?? idx}`;
              if (seenDarjatKeys.has(key)) continue;

              const evalRes = evaluateUnifiedSearchMatch(
                `${book.judulRingkas} ${entry.tajukSub ?? ''} ${entry.terjemahanMelayu ?? ''}`,
                `${book.judulArab} ${entry.bab ?? ''} ${entry.matanArab ?? ''} ${entry.syarahArab ?? ''}`,
                parsed
              );
              if (!evalRes.matched) continue;

              seenDarjatKeys.add(key);
              found.push({
                id: key,
                bookId: book.id,
                bookTitle: book.judulRingkas,
                author: `${book.pengarang} (${book.tahunWafat})`,
                babTitle: entry.tajukSub || entry.bab || `${book.judulRingkas} (#${entry.n ?? idx + 1})`,
                babArab: entry.bab || book.judulArab,
                petikanArab: truncateSearchExcerpt(entry.matanArab, 420),
                terjemahan: truncateSearchExcerpt(entry.terjemahanMelayu ?? '', 420),
                huraian: truncateSearchExcerpt(
                  entry.syarahArab || `${book.groupLabel} · ${entry.vol ? `Jilid ${entry.vol}` : 'Korpus Penuh'}`,
                  320
                ),
                kaedah: truncateSearchExcerpt(entry.takhrijArab || book.groupLabel, 240),
              });
            }
          }

          if (found.length > 0 && !params.isCancelled()) {
            params.onBatch({ darjat: found });
            darjatCollected += found.length;
          }
          await yieldToUiThread();
        }
      } finally {
        seenDarjatKeys.clear();
      }
    }

    // 9. Imbas 5 kitab Hadis Da'if & Maudu' (12,521 hadis secara penstriman shard-demi-shard)
    if (tab === 'semua' || tab === 'hadis-daif') {
      const daifBooks = MUSTALAH_BOOKS_FULL_DATA.filter((b) => b.group === 'hadis-daif-maudu');
      const seenDaifKeys = new Set<string>();
      let daifCollected = 0;
      try {
        for (const book of daifBooks) {
          if (params.isCancelled() || daifCollected >= MAX_MODULE_STREAM_RESULTS) break;
          if (params.bookIdFilter && book.id !== params.bookIdFilter) continue;
          const meta = DAIF_MAUDU_CORPUS_META[book.id];
          if (!meta) continue;

          params.onProgress?.(book.judulRingkas);
          const found: UnifiedHadisDaifItem[] = [];
          const perBookCap = Math.min(
            MAX_MODULE_STREAM_RESULTS - daifCollected,
            params.bookIdFilter ? MAX_MODULE_STREAM_RESULTS : 6
          );

          const evaluateDaifEntry = (entry: DaifBookHadithEntry) => {
            const key = `${book.id}-json-${entry.n}`;
            if (seenDaifKeys.has(key)) return;
            const evalRes = evaluateUnifiedSearchMatch(
              `${book.judul} ${book.judulRingkas} ${book.pengarang} ${entry.noAsal ?? ''} ${entry.bab ?? ''} ${entry.terjemahanMelayu ?? ''} ${entry.grade ?? ''}`,
              `${entry.matanArab ?? ''} ${entry.hukumArab ?? ''} ${entry.takhrijArab ?? ''}`,
              parsed
            );
            if (!evalRes.matched) return;
            seenDaifKeys.add(key);
            const precisionBonus =
              entry.noAsal && (entry.matanArab || '').length <= 260 ? 6 : 0;
            found.push({
              id: key,
              bookId: book.id,
              bookTitle: book.judul,
              author: `${book.pengarang} (${book.tahunWafat})`,
              babTitle: `Hadis #${entry.noAsal ?? entry.n} — ${entry.bab || book.judulRingkas}`,
              noAsal: entry.noAsal,
              vol: entry.vol,
              grade: entry.grade || 'Daif',
              gradeLabel: `${entry.grade || 'Daif'}${entry.hukumArab ? ` · ${entry.hukumArab}` : ''}`,
              matanArab: truncateSearchExcerpt(entry.matanArab, 420),
              terjemahan: truncateSearchExcerpt(entry.terjemahanMelayu ?? '', 420),
              sebabPenilaian: truncateSearchExcerpt(entry.takhrijArab || entry.hukumArab || '', 320),
              hukumArab: entry.hukumArab,
              takhrijArab: entry.takhrijArab,
              score: evalRes.score + precisionBonus,
            });
          };

          const cached = getCachedDaifBookCorpus(book.id);
          if (cached?.hadiths?.length) {
            let sliceStart = performance.now();
            for (let i = 0; i < cached.hadiths.length; i++) {
              if (found.length >= perBookCap || params.isCancelled()) break;
              if (i > 0 && i % 200 === 0 && performance.now() - sliceStart >= 10) {
                await yieldToUiThread();
                if (params.isCancelled()) break;
                sliceStart = performance.now();
              }
              evaluateDaifEntry(cached.hadiths[i]);
            }
          } else {
            try {
              await streamShardedBookArrayAsync<DaifBookHadithEntry>(meta.jsonPath, {
                arrayKeys: ['hadiths', 'entries', 'items', 'data'],
                isCancelled: params.isCancelled,
                shouldStop: () => found.length >= perBookCap,
                onChunk: async (chunkEntries) => {
                  let sliceStart = performance.now();
                  for (let i = 0; i < chunkEntries.length; i++) {
                    if (found.length >= perBookCap || params.isCancelled()) break;
                    if (i > 0 && i % 200 === 0 && performance.now() - sliceStart >= 10) {
                      await yieldToUiThread();
                      if (params.isCancelled()) break;
                      sliceStart = performance.now();
                    }
                    evaluateDaifEntry(chunkEntries[i]);
                  }
                },
              });
            } catch {
              // Abaikan ralat fail individu
            }
          }

          if (found.length > 0 && !params.isCancelled()) {
            found.sort((a, b) => b.score - a.score);
            params.onBatch({ daif: found });
            daifCollected += found.length;
          }
          await yieldToUiThread();
        }
      } finally {
        seenDaifKeys.clear();
      }
    }
  } catch {
    // Elakkan crash UI pada peranti mudah alih
  }
}

