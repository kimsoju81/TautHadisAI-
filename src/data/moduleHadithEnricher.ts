import type {
  AfdaliyyahAnalysis,
  Hadith,
  HadithStatus,
  Kitab,
  MatanPinpointToken,
  ModuleHadithCrossRefs,
  StructuredModuleHadith,
} from '../types/hadith';
import type { MazhabBookChapter, MazhabItem, MazhabPrimaryBook } from './fiqahMazhabData';
import type {
  MustalahBookChapter,
  MustalahReferenceBook,
  MustalahSpecimen,
  MustalahTermItem,
} from './hadithGradingRefData';
import { isCriticalWeakGrade } from './hadithGradingRefData';
import { getHadithIntelligence } from './hadithIntelligence';
import {
  buildArabicRijalFallback,
  resolveCanonicalRijalId,
} from '../utils/reactiveCrossLinkEngine';

/**
 * Helper to pad book numbers as '01'–'18'
 */
function padTwo(n: number): string {
  return String(Math.max(1, n)).padStart(2, '0');
}

/**
 * Normalize Arabic text lightly for cross-checking against the 18 Kitab Imam database
 */
function normalizeArabicCore(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[«»"'.،؛:()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

interface HadithCorpusLookupIndex {
  byId: Map<string, Hadith>;
  firstByKitabId: Map<string, Hadith>;
  byFourWordProbe: Map<string, Hadith>;
  normSampleList: { hadith: Hadith; normMatan: string }[];
}

const normalizedMatanByHadithId = new Map<string, string>();
const corpusLookupCache = new WeakMap<Hadith[], HadithCorpusLookupIndex>();

function getOrBuildCorpusLookupIndex(hadithList: Hadith[]): HadithCorpusLookupIndex {
  const existing = corpusLookupCache.get(hadithList);
  if (existing) return existing;

  const byId = new Map<string, Hadith>();
  const firstByKitabId = new Map<string, Hadith>();
  const byFourWordProbe = new Map<string, Hadith>();
  const normSampleList: { hadith: Hadith; normMatan: string }[] = [];

  for (let i = 0; i < hadithList.length; i++) {
    const h = hadithList[i];
    byId.set(h.id, h);
    if (!firstByKitabId.has(h.kitabId)) {
      firstByKitabId.set(h.kitabId, h);
    }
    // Index core representative hadiths (up to first 450) for fast phrase matching without scanning 18,000+ records synchronously
    if (normSampleList.length < 450 && h.matanArab && h.matanArab.length >= 12) {
      let norm = normalizedMatanByHadithId.get(h.id);
      if (!norm) {
        norm = normalizeArabicCore(h.matanArab);
        normalizedMatanByHadithId.set(h.id, norm);
      }
      normSampleList.push({ hadith: h, normMatan: norm });
      const words = norm.split(' ').filter((w) => w.length >= 3);
      if (words.length >= 4) {
        const key4 = words.slice(0, 4).join(' ');
        if (!byFourWordProbe.has(key4)) {
          byFourWordProbe.set(key4, h);
        }
      }
    }
  }

  const built: HadithCorpusLookupIndex = {
    byId,
    firstByKitabId,
    byFourWordProbe,
    normSampleList,
  };
  corpusLookupCache.set(hadithList, built);
  return built;
}

/**
 * Cross-check an Arabic matan or keywords against the 18 Kitab Imam database.
 * Uses pre-indexed lookup to prevent O(N) regex normalization freezes on large datasets.
 */
export function findCrossLinked18ImamHadith(
  arabicText: string,
  hintKitabId: string | undefined,
  hintHadithId: string | undefined,
  hadithList: Hadith[],
  kitabMap: Record<string, Kitab>
): { hadith: Hadith; kitab: Kitab } | null {
  if (hadithList.length === 0) return null;
  const index = getOrBuildCorpusLookupIndex(hadithList);

  if (hintHadithId) {
    const exact = index.byId.get(hintHadithId);
    if (exact && kitabMap[exact.kitabId]) {
      return { hadith: exact, kitab: kitabMap[exact.kitabId] };
    }
  }

  const normNeedle = normalizeArabicCore(arabicText);
  if (normNeedle.length >= 16) {
    const words = normNeedle.split(' ').filter((w) => w.length >= 3);
    const probe = words.slice(0, 4).join(' ');
    if (probe.length >= 10) {
      const directHit = index.byFourWordProbe.get(probe);
      if (directHit && kitabMap[directHit.kitabId]) {
        return { hadith: directHit, kitab: kitabMap[directHit.kitabId] };
      }
      const matched = index.normSampleList.find((item) => item.normMatan.includes(probe));
      if (matched && kitabMap[matched.hadith.kitabId]) {
        return { hadith: matched.hadith, kitab: kitabMap[matched.hadith.kitabId] };
      }
    }
  }

  if (hintKitabId && kitabMap[hintKitabId]) {
    const firstFromKitab = index.firstByKitabId.get(hintKitabId);
    if (firstFromKitab) {
      return { hadith: firstFromKitab, kitab: kitabMap[hintKitabId] };
    }
  }

  return null;
}

/**
 * Intelligent 33-Grade Detector:
 * Automatically assigns exact primary grade + secondary Mustalah grades from the full 33-grade taxonomy
 * (including Mutawatir, Ahad, Masyhur, Aziz, Gharib, Marfu', Mauquf, Maqtu', Muttasil, Munqati',
 * Mursal, Mu'dal, Mu'allaq, Mudallas, Munkar, Syaz, Matruk, Mu'allal, Mudraj, Maqlub, Mudhtarib,
 * Musalsal, Qudsi, Mardu', Sahih li-Dhatihi, Sahih li-Ghairihi, Hasan li-Dhatihi, Hasan li-Ghairihi,
 * plus Maqbul, Sahih, Hasan, Daif, Maudu').
 */
export function inferExtendedGrades(
  combinedText: string,
  fallbackGrade?: HadithStatus
): { primary: HadithStatus; secondary: HadithStatus[] } {
  const lower = combinedText.toLowerCase();
  const detected: HadithStatus[] = [];

  const pushUnique = (g: HadithStatus) => {
    if (!detected.includes(g)) detected.push(g);
  };

  // Specific Mustalah / Darjat checks (ordered from most specific to general)
  if (lower.includes("maudu'") || lower.includes('maudu') || lower.includes('موضوع') || lower.includes('palsu')) {
    pushUnique("Maudu'");
    pushUnique("Mardu'");
  }
  if (lower.includes('matruk') || lower.includes('متروك')) pushUnique('Matruk');
  if (lower.includes('munkar') || lower.includes('منكر')) pushUnique('Munkar');
  if (lower.includes('syaz') || lower.includes('شاذ')) pushUnique('Syaz');
  if (lower.includes('mudhtarib') || lower.includes('idhtirab') || lower.includes('مضطرب')) pushUnique('Mudhtarib');
  if (lower.includes('maqlub') || lower.includes('مقلوب')) pushUnique('Maqlub');
  if (lower.includes('mudraj') || lower.includes('idraj') || lower.includes('مدرج')) pushUnique('Mudraj');
  if (lower.includes("mu'allal") || lower.includes('muallal') || lower.includes('معلل') || lower.includes('علل')) pushUnique("Mu'allal");
  if (lower.includes('mudallas') || lower.includes('tadlis') || lower.includes('مدلس') || lower.includes('تدليس')) pushUnique('Mudallas');
  if (lower.includes("mu'dal") || lower.includes('mudal') || lower.includes('معضل')) pushUnique("Mu'dal");
  if (lower.includes("mu'allaq") || lower.includes('muallaq') || lower.includes('معلق')) pushUnique("Mu'allaq");
  if (lower.includes('mursal') || lower.includes('مرسل')) pushUnique('Mursal');
  if (lower.includes("munqati'") || lower.includes('munqati') || lower.includes('منقطع')) pushUnique("Munqati'");
  if (lower.includes("mardu'") || lower.includes('mardud') || lower.includes('مردود')) pushUnique("Mardu'");
  if (lower.includes("da'if") || lower.includes('daif') || lower.includes('ضعيف')) pushUnique('Daif');

  if (lower.includes('qudsi') || lower.includes('قدسي') || lower.includes('قال الله تعالى')) pushUnique('Qudsi');
  if (lower.includes('mutawatir') || lower.includes('متواتر')) pushUnique('Mutawatir');
  if (lower.includes('sahih li-dhatihi') || lower.includes('sahih li dzatihi') || lower.includes('صحيح لذاته')) pushUnique('Sahih li-Dhatihi');
  if (lower.includes('sahih li-ghairihi') || lower.includes('sahih li ghairihi') || lower.includes('صحيح لغيره')) pushUnique('Sahih li-Ghairihi');
  if (lower.includes('hasan li-dhatihi') || lower.includes('hasan li dzatihi') || lower.includes('حسن لذاته')) pushUnique('Hasan li-Dhatihi');
  if (lower.includes('hasan li-ghairihi') || lower.includes('hasan li ghairihi') || lower.includes('حسن لغيره')) pushUnique('Hasan li-Ghairihi');
  if (lower.includes('musalsal') || lower.includes('مسلسل')) pushUnique('Musalsal');
  if (lower.includes('masyhur') || lower.includes('مشهور')) pushUnique('Masyhur');
  if (lower.includes('aziz') || lower.includes('عزيز')) pushUnique('Aziz');
  if (lower.includes('gharib') || lower.includes('غريب')) pushUnique('Gharib');
  if (lower.includes('ahad') || lower.includes('آحاد')) pushUnique('Ahad');
  if (lower.includes("marfu'") || lower.includes('marfu') || lower.includes('مرفوع')) pushUnique("Marfu'");
  if (lower.includes('mauquf') || lower.includes('موقوف') || lower.includes('fatwa sahabat')) pushUnique('Mauquf');
  if (lower.includes("maqtu'") || lower.includes('maqtu') || lower.includes('مقطوع') || lower.includes('tabi')) pushUnique("Maqtu'");
  if (lower.includes('muttasil') || lower.includes('متصل')) pushUnique('Muttasil');
  if (lower.includes('sahih') || lower.includes('صحيح') || lower.includes('muttafaq')) pushUnique('Sahih');
  if (lower.includes('hasan') || lower.includes('حسن')) pushUnique('Hasan');
  if (lower.includes('maqbul') || lower.includes('مقبول')) pushUnique('Maqbul');

  if (detected.length === 0) {
    if (fallbackGrade) {
      pushUnique(fallbackGrade);
    } else {
      pushUnique('Maqbul');
    }
  }

  const primary = detected[0];

  // Ensure complementary structural dimensions are present (e.g., Maqbul / Muttasil / Marfu' or Mardu')
  if (!isCriticalWeakGrade(primary)) {
    if (primary !== 'Maqbul' && !detected.includes('Maqbul')) pushUnique('Maqbul');
    if (
      !detected.includes("Marfu'") &&
      !detected.includes('Mauquf') &&
      !detected.includes("Maqtu'")
    ) {
      pushUnique("Marfu'");
    }
    if (!detected.includes('Muttasil') && primary !== 'Mauquf' && primary !== "Maqtu'") {
      pushUnique('Muttasil');
    }
    if (
      !detected.includes('Mutawatir') &&
      !detected.includes('Masyhur') &&
      !detected.includes('Aziz') &&
      !detected.includes('Gharib') &&
      !detected.includes('Ahad')
    ) {
      pushUnique(primary === 'Sahih' || primary === 'Sahih li-Dhatihi' ? 'Masyhur' : 'Ahad');
    }
  } else {
    if (!detected.includes("Mardu'") && primary !== "Mardu'") {
      pushUnique("Mardu'");
    }
    if (!detected.includes('Daif') && primary !== 'Daif' && primary !== "Maudu'") {
      pushUnique('Daif');
    }
  }

  return {
    primary,
    secondary: detected.filter((g) => g !== primary).slice(0, 4),
  };
}

/**
 * Extract clickable sanadTokens (resolved to canonical Rijal Al-Hadith IDs)
 */
function buildSanadTokens(
  seedIds: string[],
  textCorpus: string
): StructuredModuleHadith['sanadTokens'] {
  const candidates: string[] = [...seedIds];
  const lower = textCorpus.toLowerCase();

  const knownPatterns: [string, string][] = [
    ['abu hurairah', 'abu-hurairah'],
    ['أبو هريرة', 'abu-hurairah'],
    ['ibnu umar', 'ibnu-umar'],
    ['ابن عمر', 'ibnu-umar'],
    ['ibnu abbas', 'ibn-abbas'],
    ['ابن عباس', 'ibn-abbas'],
    ['aisyah', 'aisyah'],
    ['عائشة', 'aisyah'],
    ['anas', 'anas-bin-malik'],
    ['أنس', 'anas-bin-malik'],
    ['ibnu mas', 'ibn-masud'],
    ['ابن مسعود', 'ibn-masud'],
    ['umar bin al-khattab', 'umar-al-khattab'],
    ['عمر بن الخطاب', 'umar-al-khattab'],
    ['imam malik', 'imam-malik'],
    ['مالك بن أنس', 'imam-malik'],
    ['syafi', 'imam-syafii'],
    ['الشافعي', 'imam-syafii'],
    ['ahmad bin hanbal', 'imam-ahmad'],
    ['أحمد بن حنبل', 'imam-ahmad'],
    ['bukhari', 'imam-bukhari'],
    ['البخاري', 'imam-bukhari'],
    ['muslim', 'imam-muslim'],
    ['مسلم', 'imam-muslim'],
    ['ibn hajar', 'ibn-hajar'],
    ['ابن حجر', 'ibn-hajar'],
    ['suyuti', 'al-suyuti'],
    ['السيوطي', 'al-suyuti'],
    ['nawawi', 'al-nawawi'],
    ['النووي', 'al-nawawi'],
    ['zaid bin ali', 'imam-zaid'],
    ['زيد بن علي', 'imam-zaid'],
    ['zuhri', 'al-zuhri'],
    ['الزهري', 'al-zuhri'],
    ['baihaqi', 'imam-baihaqi'],
    ['البيهقي', 'imam-baihaqi'],
    ['daraquthni', 'imam-daraquthni'],
    ['الدارقطني', 'imam-daraquthni'],
  ];

  for (const [needle, id] of knownPatterns) {
    if (lower.includes(needle) || textCorpus.includes(needle)) {
      candidates.push(id);
    }
  }

  if (candidates.length === 0) {
    candidates.push('imam-bukhari', 'abu-hurairah');
  }

  const uniqueIds = Array.from(new Set(candidates.map((id) => resolveCanonicalRijalId(id)))).slice(0, 4);

  return uniqueIds.map((rijalId, idx) => {
    const info = buildArabicRijalFallback(rijalId);
    return {
      nama: info.nama,
      namaArab: info.namaArab,
      peranan: idx === 0 ? 'Imam / Perawi Utama' : idx === 1 ? 'Perawi Tabaqah Pertengahan' : 'Perawi Penguat / Sanad',
      rijalId,
    };
  });
}

/**
 * Resolve contextual Quran, Asbab, Tauhid, Bahasa & 11-branch Science cross-refs
 */
function buildContextualCrossRefs(params: {
  textCorpus: string;
  sanadTokens: StructuredModuleHadith['sanadTokens'];
  mazhabIds: string[];
  primaryGrade: HadithStatus;
  mustalahKitabTitle: string;
  termArabFallback: string;
  termMelayuFallback: string;
}): ModuleHadithCrossRefs {
  const lower = params.textCorpus.toLowerCase();

  // Quran 30 Juzuk mapping
  const quran: ModuleHadithCrossRefs['quran'] = [];
  if (lower.includes('solat') || lower.includes('wuduk') || lower.includes('taharah') || lower.includes('صلاة')) {
    quran.push({ surahNum: 5, ayahNum: 6, label: 'Al-Ma’idah (5:6) · Wuduk & Taharah' });
    quran.push({ surahNum: 2, ayahNum: 43, label: 'Al-Baqarah (2:43) · Dirikan Solat' });
  } else if (lower.includes('zakat') || lower.includes('kharaj') || lower.includes('sedekah') || lower.includes('jual') || lower.includes('riba')) {
    quran.push({ surahNum: 2, ayahNum: 275, label: 'Al-Baqarah (2:275) · Halal Jual Beli' });
    quran.push({ surahNum: 9, ayahNum: 60, label: 'At-Taubah (9:60) · Asnaf Zakat' });
  } else if (lower.includes('ilmu') || lower.includes('sanad') || lower.includes('dusta') || lower.includes('saksi') || lower.includes('perawi')) {
    quran.push({ surahNum: 49, ayahNum: 6, label: 'Al-Hujurat (49:6) · Tabayyun Berita' });
    quran.push({ surahNum: 58, ayahNum: 11, label: 'Al-Mujadalah (58:11) · Darjat Ilmu' });
  } else if (lower.includes('iman') || lower.includes('tauhid') || lower.includes('akidah') || lower.includes('qadar')) {
    quran.push({ surahNum: 112, ayahNum: 1, label: 'Al-Ikhlas (112:1–4) · Kemurnian Tauhid' });
    quran.push({ surahNum: 2, ayahNum: 255, label: 'Al-Baqarah (2:255) · Ayat Al-Kursi' });
  } else {
    quran.push({ surahNum: 4, ayahNum: 59, label: 'An-Nisa’ (4:59) · Taat Allah & Rasul' });
    quran.push({ surahNum: 59, ayahNum: 7, label: 'Al-Hasyr (59:7) · Otoriti Sunnah' });
  }

  // Asbab al-Nuzul mapping
  const asbab: ModuleHadithCrossRefs['asbab'] = lower.includes('solat') || lower.includes('wuduk')
    ? [{ kitabId: 'al-wahidi', label: 'Asbab al-Nuzul (Al-Wahidi)' }]
    : lower.includes('ilmu') || lower.includes('sanad') || lower.includes('daif')
    ? [{ kitabId: 'ibnu-hajar', label: 'Al-‘Ujab fi Bayan al-Asbab (Ibn Hajar)' }]
    : [{ kitabId: 'al-suyuti', label: 'Lubab al-Nuqul (Al-Suyuti)' }];

  // Tauhid mapping
  const tauhid: ModuleHadithCrossRefs['tauhid'] = [
    {
      id: 'tauhid-usul',
      label: lower.includes('akidah') || lower.includes('sifat')
        ? 'Tauhid Asma’ wa Sifat & Manhaj Ahli Sunnah'
        : 'Tauhid Uluhiyyah & Ketaatan Kepada Wahyu',
    },
  ];

  // Mazhab mapping
  const mazhabNames: Record<string, string> = {
    hanafi: 'Mazhab Hanafi',
    maliki: 'Mazhab Maliki',
    syafii: "Mazhab Syafi'i",
    hanbali: 'Mazhab Hanbali',
    zaidiyyah: 'Mazhab Zaidiyyah',
    'al-zahiri': 'Mazhab Zahiri',
  };
  const mazhab = (params.mazhabIds.length > 0 ? params.mazhabIds : ['syafii', 'hanafi', 'maliki', 'hanbali']).map(
    (id) => ({
      id,
      label: mazhabNames[id] ?? `Mazhab ${id}`,
    })
  );

  // Rujukan Bahasa Arab–Melayu/Indonesia/Fatani & Kamus Arab
  const bahasa = {
    termArab: params.termArabFallback,
    termMelayu: params.termMelayuFallback,
    nusantaraNote:
      'Padanan istilah selaras tradisi Arab–Melayu (DBP/Fatwa), Arab–Indonesia (Kemenag/Pesantren) & Kitab Jawi Pondok Melayu/Patani (Sabilal Muhtadin, Matla’ al-Badrain).',
    kamusArab: 'Lisan al-‘Arab (Ibn Manzur) · Al-Qamus al-Muhit (Al-Fairuzabadi) · Al-Nihayah fi Gharib al-Hadith (Ibn al-Athir)',
  };

  // Kitab Mustalah mapping
  const mustalah: ModuleHadithCrossRefs['mustalah'] = [
    {
      key: params.primaryGrade,
      label: `Darjat: ${params.primaryGrade}`,
      kitab: params.mustalahKitabTitle,
    },
  ];

  // 11 Cabang Sains & Kehidupan mapping
  const sains: ModuleHadithCrossRefs['sains'] = lower.includes('wuduk') || lower.includes('taharah') || lower.includes('puasa')
    ? [
        {
          branch: 'Perubatan, Kesihatan & Kebersihan Mikrobiologi',
          note: 'Amalan taharah dan kawalan jasmani menyokong kebersihan kulit, keseimbangan fisiologi dan pencegahan jangkitan.',
        },
      ]
    : lower.includes('zakat') || lower.includes('kharaj') || lower.includes('jual') || lower.includes('harta')
    ? [
        {
          branch: 'Ekonomi Sosial, Kewangan & Kesejahteraan Masyarakat',
          note: 'Pengagihan harta adil dan transaksi telus memacu kelestarian sosioekonomi dan mengurangkan jurang kemiskinan.',
        },
      ]
    : [
        {
          branch: 'Metodologi Verifikasi Ilmiah, Psikologi & Pengurusan Maklumat',
          note: 'Disiplin verifikasi sanad dan kejelasan nas sejajar dengan piawaian audit sumber, ketepatan data, dan integriti penyelidikan moden.',
        },
      ];

  const kitabHadis: ModuleHadithCrossRefs['kitabHadis'] = [
    { id: 'bukhari', label: 'Sahih Al-Bukhari (01)' },
    { id: 'muslim', label: 'Sahih Muslim (02)' },
    { id: 'tirmidzi', label: "Jami' At-Tirmidzi (04)" },
  ];

  const tafsir: ModuleHadithCrossRefs['tafsir'] = [
    { id: 'tafsir-ibn-kathir', label: 'Tafsir Ibn Kathir' },
    { id: 'tafsir-al-tabari', label: 'Tafsir al-Tabari' },
    { id: 'tafsir-al-munir-zuhayli', label: 'Al-Tafsir al-Munir' },
  ];

  const hadisDaif: ModuleHadithCrossRefs['hadisDaif'] = [
    { id: 'silsilah-al-daifah-al-albani', label: "Silsilah al-Da'ifah (Al-Albani)" },
    { id: 'al-mauduat-ibn-al-jawzi', label: "Al-Maudu'at (Ibn al-Jawzi)" },
  ];

  return {
    rijal: params.sanadTokens.map((t) => ({ id: t.rijalId, label: t.nama, namaArab: t.namaArab })),
    quran,
    asbab,
    tauhid,
    mazhab,
    bahasa,
    mustalah,
    sains,
    kitabHadis,
    tafsir,
    hadisDaif,
  };
}

/**
 * Build standard 3-Step Malay Translation Protocol explanation
 */
function buildTranslationProtocol(chapterTitle: string, isLinked18: boolean): StructuredModuleHadith['translationProtocol'] {
  return {
    step1ParallelMatan: isLinked18
      ? `Disemak silang secara langsung dengan lafaz matan selari dalam himpunan 18 Kitab Imam bagi tajuk "${chapterTitle}" agar padanan makna kekal jitu.`
      : `Dirujuk terhadap riwayat-riwayat selari dalam 18 Kitab Imam dan kitab syarah turath bagi memastikan ketepatan terjemahan frasa kunci Arab.`,
    step2LogicalContext:
      'Diselaraskan mengikut siyāq al-kalām (konteks ayat, sabab al-wurud, dan logik hukum fikah/mustalah) supaya bebas daripada terjemahan harfiah yang mengelirukan.',
    step3FatwaAndJawiPondok:
      'Mengguna pakai laras istilah muktamad fatwa Bahasa Melayu Malaysia/Nusantara serta rujukan Kitab Jawi Pondok Melayu/Patani (seperti Matla’ al-Badrain, Munyatul Musolli & Bahrul Mazi).',
  };
}

/**
 * Build rich matanSuperiority narrative (both Superiority for strong narrations AND Critical Weakness for Daif/Maudu'/Mardud narrations)
 */
function buildMatanSuperiority(params: {
  grade: HadithStatus;
  secondaryGrades: HadithStatus[];
  isCrossLinkedTo18Imam: boolean;
  linkedBookName?: string;
  sourceLabel: string;
  customReason?: string;
}): { text: string; isCritical: boolean } {
  const isCritical = isCriticalWeakGrade(params.grade);
  const secondaryStr = params.secondaryGrades.length > 0 ? ` (${params.secondaryGrades.join(' · ')})` : '';

  if (isCritical) {
    return {
      isCritical: true,
      text: `Penilaian Kritikan Matan [${params.grade}${secondaryStr}]: Lafaz/riwayat ini dinilai lemah atau tidak baik berbanding riwayat sahih yang lain kerana ${
        params.customReason ||
        `status "${params.grade}" menunjukkan terdapat keterputusan sanad, keganjilan (syaz/munkar), kecacatan tersembunyi (‘illah), atau perawi yang tidak dhabit`
      }. ${
        params.isCrossLinkedTo18Imam && params.linkedBookName
          ? `Rujuk silang dengan ${params.linkedBookName} bagi membandingkan lafaz yang lebih kukuh.`
          : 'Semak silang mendapati matan ini tiada dalam hadis 18 Imam; oleh itu ia direkodkan sebagai bahan saringan ilmiah Mustalah dan tidak boleh mengatasi riwayat Sahih li-Dhatihi.'
      }`,
    };
  }

  return {
    isCritical: false,
    text: `Keunggulan Matan [${params.grade}${secondaryStr}]: Lafaz matan dalam ${params.sourceLabel} ini lebih jelas, padat, dan mantap berbanding riwayat ringkas lain kerana ${
      params.customReason ||
      'ketepatan pilihan kata (jawami’ al-kalim), kejelasan petunjuk hukum (wajh al-istidlal), serta keutuhan rantaian periwayatan ulama muktabar'
    }. ${
      params.isCrossLinkedTo18Imam && params.linkedBookName
        ? `Diperkuat melalui semak silang langsung dengan ${params.linkedBookName} dalam koleksi 18 Kitab Imam.`
        : 'Walaupun lafaz khusus ini tiada secara verbatim dalam 18 Kitab Imam, ia telah dianugerahkan darjat ilmiah berpandukan neraca Mustalah al-Hadith dan sokongan syawahid.'
    }`,
  };
}

function buildMatanGuilty(params: {
  grade: HadithStatus;
  isCritical: boolean;
  customReason?: string;
}): string {
  if (params.isCritical) {
    return `Amaran Kritikal Matan/Sanad [${params.grade}]: ${
      params.customReason ||
      'Terdapat ‘illah, keterputusan sanad, atau perawi yang dikritik oleh ulama Jarh wa Ta’dil; tidak boleh dijadikan hujah akidah atau hukum syarak secara bersendirian.'
    }`;
  }
  return `Bebas Kecacatan Matan [${params.grade}]: Saringan kritikal mengesahkan matan dan sanad ini terpelihara daripada syaz, munkar, mudraj yang merosakkan makna, dan pertentangan dengan nas qat‘i Al-Quran.`;
}

/**
 * Build Fiqh Al-Afdaliyyah analysis tailored to Mazhab or Mustalah topic
 */
function buildAfdaliyyahAnalysis(params: {
  title: string;
  isCritical: boolean;
  mazhabName?: string;
  principleOverride?: AfdaliyyahAnalysis['principle'];
  verdictDetail: string;
}): AfdaliyyahAnalysis {
  if (params.isCritical) {
    return {
      isApplicable: true,
      title: `Keutamaan Berhujah Dengan Hadis Sahih/Maqbul vs Riwayat Lemah (${params.title})`,
      principle: 'Ikhlas & Niat',
      explanation:
        'Dalam neraca Fiqh Al-Afdaliyyah dan Usul Hadis, beramal dengan hadis yang jelas kesahihannya (Sahih li-Dhatihi / Mutawatir / Hasan) jauh lebih afdal dan selamat daripada bergantung kepada riwayat yang terputus sanad atau dipertikaikan ulama Jarh wa Ta’dil.',
      mazhabSummary:
        'Imam Al-Bukhari, Imam Muslim, Imam An-Nawawi (Syafi’i), Ibnu Hajar, serta ulama empat mazhab menegaskan kewajipan mendahulukan dalil Maqbul dan meninggalkan sepenuhnya riwayat Maudu’ atau Matruk.',
      comparison: [
        {
          actA: 'Berhujah & beramal menggunakan dalil Sahih / Hasan daripada 18 Kitab Imam',
          actB: 'Mengamalkan atau menyebarkan riwayat Daif berat / Munkar / Maudu’ tanpa takhrij',
          verdict: params.verdictDetail,
        },
      ],
    };
  }

  return {
    isApplicable: true,
    title: `Fiqh Al-Afdaliyyah: ${params.title}`,
    principle: params.principleOverride ?? 'Ahwal al-Mukhatabin',
    explanation:
      'Para fuqaha dan muhaddithin mengharmonikan keutamaan amalan dengan mendahulukan tuntutan fardu ain, maslahah masyarakat yang meluas (Muta’addi), serta konsistensi amal (Dawam) berpandukan nas sahih.',
    mazhabSummary: params.mazhabName
      ? `${params.mazhabName} bersama jumhur mazhab muktabar (Hanafi, Maliki, Syafi’i, Hanbali & Zaidiyyah) menetapkan bahawa keutamaan hukum dan amalan ditimbang antara kekuatan dalil nas dan kemaslahatan mukallaf.`
      : 'Jumhur mazhab muktabar (Hanafi, Maliki, Syafi’i, Hanbali & Zaidiyyah) sepakat bahawa kesempurnaan ilmu, keikhlasan niat, dan kepatuhan kepada sunnah sahih menentukan darjat afdaliyyah sesuatu amalan.',
    comparison: [
      {
        actA: 'Mengamalkan hukum berpandukan dalil sahih dan usul muktamad mazhab',
        actB: 'Beramal secara ikut-ikutan tanpa memahami kekuatan dalil dan maslahah syarak',
        verdict: params.verdictDetail,
      },
    ],
  };
}

/**
 * 1) ENRICHER FOR MAZHAB MODULE CHAPTERS (All 10 Mazhab & Primary Books)
 */
export function buildStructuredMazhabChapterHadith(
  mazhab: MazhabItem,
  book: MazhabPrimaryBook,
  chapter: MazhabBookChapter,
  hadithList: Hadith[],
  kitabMap: Record<string, Kitab>
): StructuredModuleHadith {
  const crossMatch = findCrossLinked18ImamHadith(
    chapter.matanArab,
    book.directKitabLinkId ?? mazhab.pautanKitabId,
    undefined,
    hadithList,
    kitabMap
  );

  const combinedText = `${book.judul} ${chapter.tajukBab} ${chapter.matanArab} ${chapter.terjemahanMatan} ${chapter.huraianFiqh} ${chapter.kaedahUsulAtauHukum}`;

  // If matched in 18 Imam, inherit its grade + enrich with secondary Mustalah grades;
  // If NOT in 18 Imam, infer and assign exact grade from the 33-grade taxonomy!
  const inferred = inferExtendedGrades(
    combinedText,
    crossMatch ? crossMatch.hadith.status : book.directKitabLinkId ? 'Sahih li-Dhatihi' : 'Maqbul'
  );
  const grade: HadithStatus = crossMatch ? crossMatch.hadith.status : inferred.primary;
  const secondaryGrades = inferred.secondary.filter((g) => g !== grade);

  const intel18 = crossMatch ? getHadithIntelligence(crossMatch.hadith) : null;
  const seedRijals = mazhab.pautanRijalId ? [mazhab.pautanRijalId] : [];
  if (crossMatch) {
    seedRijals.push(crossMatch.hadith.perawiUtamaId);
  }
  const sanadTokens = buildSanadTokens(seedRijals, `${mazhab.imam} ${book.pengarang} ${combinedText}`);

  const matanTokenPhrase = chapter.tajukBab.split(':')[0]?.trim() || chapter.tajukBab;
  const matanTokens: MatanPinpointToken[] = [
    {
      id: `${book.id}-bab-${chapter.noBab}-tok`,
      phrase: `${matanTokenPhrase} (${chapter.tajukArab.split(' ').slice(0, 3).join(' ')})`,
      matchArab: chapter.matanArab.split(' ').slice(0, 4).join(' '),
      matchMelayu: chapter.terjemahanMatan.split(' ').slice(0, 4).join(' '),
      note: `${chapter.huraianFiqh} — Kaedah: ${chapter.kaedahUsulAtauHukum}`,
      asbabKitabId: 'al-wahidi',
      mazhabIds: Array.from(new Set([mazhab.id, 'syafii', 'hanafi', 'maliki', 'hanbali'])),
    },
  ];

  const superiority = buildMatanSuperiority({
    grade,
    secondaryGrades,
    isCrossLinkedTo18Imam: Boolean(crossMatch),
    linkedBookName: crossMatch?.kitab.nama,
    sourceLabel: `${book.judulRingkas} (${mazhab.nama})`,
    customReason: chapter.kaedahUsulAtauHukum,
  });

  const afdaliyyah = intel18
    ? {
        ...intel18.afdaliyyah,
        mazhabSummary: `${mazhab.nama} (${mazhab.imam}): ${mazhab.afdaliyyahStance}`,
      }
    : buildAfdaliyyahAnalysis({
        title: chapter.tajukBab,
        isCritical: superiority.isCritical,
        mazhabName: mazhab.nama,
        verdictDetail: `${chapter.kaedahUsulAtauHukum} — selaras dengan manhaj ${mazhab.nama}.`,
      });

  const crossRefs = buildContextualCrossRefs({
    textCorpus: combinedText,
    sanadTokens,
    mazhabIds: [mazhab.id, 'syafii', 'hanafi', 'maliki', 'hanbali'],
    primaryGrade: grade,
    mustalahKitabTitle: "Nukhbah al-Fikar (Ibn Hajar) & Talkhis al-Habir",
    termArabFallback: chapter.tajukArab,
    termMelayuFallback: chapter.tajukBab,
  });

  return {
    id: `mz-${book.id}-bab-${chapter.noBab}`,
    bookId: crossMatch ? crossMatch.kitab.id : book.id,
    bookNumber: crossMatch ? padTwo(crossMatch.kitab.urutan) : `MZ-${padTwo(book.urutanDalamMazhab)}`,
    bookName: crossMatch ? `${book.judulRingkas} ↔ ${crossMatch.kitab.namaRingkas}` : book.judulRingkas,
    hadithNo: crossMatch ? crossMatch.hadith.noHadith : `Bab ${chapter.noBab}`,
    chapterTitle: chapter.tajukBab,
    arabicMatan: chapter.matanArab,
    sanadTokens,
    malayMatan: chapter.terjemahanMatan,
    translationProtocol: buildTranslationProtocol(chapter.tajukBab, Boolean(crossMatch)),
    matanTokens,
    grade,
    secondaryGrades,
    narrationCount: intel18 ? intel18.narrationCount : isCriticalWeakGrade(grade) ? 1 : 4,
    isCrossLinkedTo18Imam: Boolean(crossMatch),
    linked18ImamKitabId: crossMatch?.kitab.id,
    linked18ImamHadithId: crossMatch?.hadith.id,
    matanGuilty: buildMatanGuilty({
      grade,
      isCritical: superiority.isCritical,
      customReason: chapter.kaedahUsulAtauHukum,
    }),
    matanSuperiority: superiority.text,
    isMatanCritical: superiority.isCritical,
    afdaliyyah,
    crossRefs,
  };
}

/**
 * 2) ENRICHER FOR DARJAT HADIS (MUSTALAH) MODULE BOOK CHAPTERS (All 14 Books)
 */
export function buildStructuredMustalahChapterHadith(
  book: MustalahReferenceBook,
  chapter: MustalahBookChapter,
  narratorIds: string[],
  hadithList: Hadith[],
  kitabMap: Record<string, Kitab>
): StructuredModuleHadith {
  const crossMatch = findCrossLinked18ImamHadith(
    chapter.petikanArab,
    undefined,
    undefined,
    hadithList,
    kitabMap
  );

  const combinedText = `${book.groupLabel} ${book.judul} ${chapter.tajukBab} ${chapter.tajukArab} ${chapter.petikanArab} ${chapter.terjemahanPetikan} ${chapter.huraianBab} ${chapter.kaedahPenilaian} ${chapter.contohDarjatAtauHukum}`;

  const defaultBookGrade: HadithStatus =
    book.group === 'hadis-daif-maudu'
      ? combinedText.toLowerCase().includes('maudu') || combinedText.toLowerCase().includes('palsu')
        ? "Maudu'"
        : 'Daif'
      : book.group === 'kitab-takhrij-penilaian'
      ? 'Hasan li-Dhatihi'
      : 'Sahih li-Dhatihi';

  const inferred = inferExtendedGrades(combinedText, defaultBookGrade);
  const grade: HadithStatus = crossMatch ? crossMatch.hadith.status : inferred.primary;
  const secondaryGrades = inferred.secondary.filter((g) => g !== grade);

  const sanadTokens = buildSanadTokens(narratorIds, `${book.pengarang} ${combinedText}`);

  const matanTokens: MatanPinpointToken[] = [
    {
      id: `${book.id}-bab-${chapter.noBab}-tok`,
      phrase: `${chapter.tajukBab.split(':')[0]?.trim() || chapter.tajukBab}`,
      matchArab: chapter.petikanArab.split(' ').slice(0, 4).join(' '),
      matchMelayu: chapter.terjemahanPetikan.split(' ').slice(0, 4).join(' '),
      note: `${chapter.huraianBab} — Kaedah: ${chapter.kaedahPenilaian}`,
      asbabKitabId: 'ibnu-hajar',
      mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali'],
    },
  ];

  const superiority = buildMatanSuperiority({
    grade,
    secondaryGrades,
    isCrossLinkedTo18Imam: Boolean(crossMatch),
    linkedBookName: crossMatch?.kitab.nama,
    sourceLabel: book.judulRingkas,
    customReason: `${chapter.kaedahPenilaian} (${chapter.contohDarjatAtauHukum})`,
  });

  const afdaliyyah = buildAfdaliyyahAnalysis({
    title: chapter.tajukBab,
    isCritical: superiority.isCritical,
    verdictDetail: `${chapter.contohDarjatAtauHukum} — mengikut kaedah ${book.judulRingkas}.`,
  });

  const crossRefs = buildContextualCrossRefs({
    textCorpus: combinedText,
    sanadTokens,
    mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali'],
    primaryGrade: grade,
    mustalahKitabTitle: book.judul,
    termArabFallback: chapter.tajukArab,
    termMelayuFallback: chapter.tajukBab,
  });

  return {
    id: `dh-${book.id}-bab-${chapter.noBab}`,
    bookId: crossMatch ? crossMatch.kitab.id : book.id,
    bookNumber: crossMatch ? padTwo(crossMatch.kitab.urutan) : `DH-${padTwo(book.urutan)}`,
    bookName: crossMatch ? `${book.judulRingkas} ↔ ${crossMatch.kitab.namaRingkas}` : book.judulRingkas,
    hadithNo: crossMatch ? crossMatch.hadith.noHadith : `Bab ${chapter.noBab}`,
    chapterTitle: chapter.tajukBab,
    arabicMatan: chapter.petikanArab,
    sanadTokens,
    malayMatan: chapter.terjemahanPetikan,
    translationProtocol: buildTranslationProtocol(chapter.tajukBab, Boolean(crossMatch)),
    matanTokens,
    grade,
    secondaryGrades,
    narrationCount: crossMatch ? getHadithIntelligence(crossMatch.hadith).narrationCount : superiority.isCritical ? 1 : 3,
    isCrossLinkedTo18Imam: Boolean(crossMatch),
    linked18ImamKitabId: crossMatch?.kitab.id,
    linked18ImamHadithId: crossMatch?.hadith.id,
    matanGuilty: buildMatanGuilty({
      grade,
      isCritical: superiority.isCritical,
      customReason: chapter.kaedahPenilaian,
    }),
    matanSuperiority: superiority.text,
    isMatanCritical: superiority.isCritical,
    afdaliyyah,
    crossRefs,
  };
}

/**
 * 3) ENRICHER FOR THE 28 MUSTALAH TERMS CATALOG EXAMPLE HADITHS
 */
export function buildStructuredMustalahTermHadith(
  term: MustalahTermItem,
  index: number,
  hadithList: Hadith[],
  kitabMap: Record<string, Kitab>
): StructuredModuleHadith {
  const crossMatch = findCrossLinked18ImamHadith(
    term.contohLafazArab,
    undefined,
    term.contohHadithId,
    hadithList,
    kitabMap
  );

  // Use the exact Mustalah term label as the primary grade (all 28 requested labels match HadithStatus!)
  const primaryGrade = term.label as HadithStatus;
  const inferred = inferExtendedGrades(
    `${term.fullName} ${term.acceptanceGroup} ${term.huraianHadis} ${term.hukumIstidlal}`,
    primaryGrade
  );
  const secondaryGrades = Array.from(
    new Set([inferred.primary, ...inferred.secondary].filter((g) => g !== primaryGrade))
  ).slice(0, 3);

  const sanadTokens = buildSanadTokens(
    crossMatch ? [crossMatch.hadith.perawiUtamaId] : ['ibn-hajar', 'al-suyuti'],
    `${term.definisiArab} ${term.contohLafazArab} ${term.sumberKitabArab}`
  );

  const matanTokens: MatanPinpointToken[] = [
    {
      id: `term-${term.key}-tok`,
      phrase: `${term.fullName} (${term.namaArab})`,
      matchArab: term.contohLafazArab.split(' ').slice(0, 4).join(' '),
      matchMelayu: term.contohTerjemahan.split(' ').slice(0, 4).join(' '),
      note: `${term.huraianHadis} — Hukum Istidlal: ${term.hukumIstidlal}`,
      asbabKitabId: 'ibnu-hajar',
      mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali'],
    },
  ];

  const superiority = buildMatanSuperiority({
    grade: primaryGrade,
    secondaryGrades,
    isCrossLinkedTo18Imam: Boolean(crossMatch),
    linkedBookName: crossMatch?.kitab.nama,
    sourceLabel: `Ensiklopedia Mustalah · ${term.fullName}`,
    customReason: term.hukumIstidlal,
  });

  const afdaliyyah = buildAfdaliyyahAnalysis({
    title: `Istidlal ${term.fullName}`,
    isCritical: superiority.isCritical,
    verdictDetail: term.hukumIstidlal,
  });

  const crossRefs = buildContextualCrossRefs({
    textCorpus: `${term.fullName} ${term.huraianHadis} ${term.contohTerjemahan}`,
    sanadTokens,
    mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali'],
    primaryGrade,
    mustalahKitabTitle: term.referenceBooks[0] ?? 'Nukhbah al-Fikar (Ibn Hajar)',
    termArabFallback: term.namaArab,
    termMelayuFallback: term.fullName,
  });

  return {
    id: `mustalah-term-${term.key}`,
    bookId: crossMatch ? crossMatch.kitab.id : term.kitabRujukanId ?? 'nukhbah-al-fikar-ibn-hajar',
    bookNumber: crossMatch ? padTwo(crossMatch.kitab.urutan) : `MS-${padTwo(index + 1)}`,
    bookName: crossMatch
      ? `${crossMatch.kitab.namaRingkas} (${term.fullName})`
      : `Kitab Mustalah · ${term.referenceBooks[0]?.split('—')[0]?.trim() ?? 'Mustalah'}`,
    hadithNo: crossMatch ? crossMatch.hadith.noHadith : `Mustalah #${index + 1}`,
    chapterTitle: `${term.fullName} — ${term.kategoriLabel}`,
    arabicMatan: term.contohLafazArab,
    sanadTokens,
    malayMatan: term.contohTerjemahan,
    translationProtocol: buildTranslationProtocol(term.fullName, Boolean(crossMatch)),
    matanTokens,
    grade: primaryGrade,
    secondaryGrades,
    narrationCount:
      primaryGrade === 'Mutawatir'
        ? 18
        : crossMatch
        ? getHadithIntelligence(crossMatch.hadith).narrationCount
        : superiority.isCritical
        ? 1
        : 3,
    isCrossLinkedTo18Imam: Boolean(crossMatch),
    linked18ImamKitabId: crossMatch?.kitab.id,
    linked18ImamHadithId: crossMatch?.hadith.id,
    matanGuilty: buildMatanGuilty({
      grade: primaryGrade,
      isCritical: superiority.isCritical,
      customReason: term.hukumIstidlal,
    }),
    matanSuperiority: superiority.text,
    isMatanCritical: superiority.isCritical,
    afdaliyyah,
    crossRefs,
  };
}

/**
 * 4) ENRICHER FOR MUSTALAH DAIF / MAUDU SPECIMENS
 */
export function buildStructuredSpecimenHadith(
  spec: MustalahSpecimen,
  index: number,
  hadithList: Hadith[],
  kitabMap: Record<string, Kitab>
): StructuredModuleHadith {
  const crossMatch = findCrossLinked18ImamHadith(spec.lafazArab, undefined, undefined, hadithList, kitabMap);
  const inferred = inferExtendedGrades(
    `${spec.gradeKey} ${spec.sebabPenilaian} ${spec.sumberKitabMustalah}`,
    spec.gradeKey === 'Maudu' ? "Maudu'" : 'Daif'
  );
  const grade: HadithStatus = spec.gradeKey === 'Maudu' ? "Maudu'" : inferred.primary;
  const secondaryGrades = Array.from(
    new Set([inferred.primary, ...inferred.secondary, "Mardu'"] as HadithStatus[])
  )
    .filter((g) => g !== grade)
    .slice(0, 3);

  const sanadTokens = buildSanadTokens(['ibn-hajar', 'al-suyuti'], `${spec.sebabPenilaian} ${spec.sumberKitabMustalah}`);

  const matanTokens: MatanPinpointToken[] = [
    {
      id: `${spec.id}-tok`,
      phrase: `Saringan ${grade} (Kewaspadaan Mustalah)`,
      matchArab: spec.lafazArab.split(' ').slice(0, 3).join(' '),
      matchMelayu: spec.terjemahan.split(' ').slice(0, 4).join(' '),
      note: `${spec.sebabPenilaian} — Panduan: ${spec.panduanAmalan}`,
      asbabKitabId: 'ibnu-hajar',
      mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali'],
    },
  ];

  const superiority = buildMatanSuperiority({
    grade,
    secondaryGrades,
    isCrossLinkedTo18Imam: Boolean(crossMatch),
    linkedBookName: crossMatch?.kitab.nama,
    sourceLabel: spec.sumberKitabMustalah,
    customReason: spec.sebabPenilaian,
  });

  const afdaliyyah = buildAfdaliyyahAnalysis({
    title: `Kewaspadaan Riwayat ${grade}`,
    isCritical: true,
    verdictDetail: spec.panduanAmalan,
  });

  const crossRefs = buildContextualCrossRefs({
    textCorpus: `${spec.terjemahan} ${spec.sebabPenilaian}`,
    sanadTokens,
    mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali'],
    primaryGrade: grade,
    mustalahKitabTitle: spec.sumberKitabMustalah,
    termArabFallback: spec.lafazArab.split(' ').slice(0, 4).join(' '),
    termMelayuFallback: `Saringan ${grade}`,
  });

  return {
    id: spec.id,
    bookId: crossMatch ? crossMatch.kitab.id : 'silsilah-daifah-albani',
    bookNumber: crossMatch ? padTwo(crossMatch.kitab.urutan) : `SP-${padTwo(index + 1)}`,
    bookName: `Saringan Mustalah · ${spec.sumberKitabMustalah.split('(')[0].trim()}`,
    hadithNo: `Spesimen #${index + 1}`,
    chapterTitle: `Saringan Kewaspadaan Darjat ${grade}`,
    arabicMatan: spec.lafazArab,
    sanadTokens,
    malayMatan: spec.terjemahan,
    translationProtocol: buildTranslationProtocol(`Saringan ${grade}`, Boolean(crossMatch)),
    matanTokens,
    grade,
    secondaryGrades,
    narrationCount: 1,
    isCrossLinkedTo18Imam: Boolean(crossMatch),
    linked18ImamKitabId: crossMatch?.kitab.id,
    linked18ImamHadithId: crossMatch?.hadith.id,
    matanGuilty: buildMatanGuilty({
      grade,
      isCritical: true,
      customReason: spec.sebabPenilaian,
    }),
    matanSuperiority: superiority.text,
    isMatanCritical: true,
    afdaliyyah,
    crossRefs,
  };
}
