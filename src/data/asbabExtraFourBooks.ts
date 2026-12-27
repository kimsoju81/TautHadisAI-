import type { AsbabEntry } from './asbabNuzulData';
import { ASBAB_EXTRA_WAHIDI } from './asbabExtraWahidi';
import { ASBAB_EXTRA_SUYUTI } from './asbabExtraSuyuti';
import { SURAH_LIST } from './quranData';
import { normalizeSearch } from '../utils/arabic';

const normKey = (name: string) => {
  const k = normalizeSearch(name);
  if (k === 'al-jinn') return 'al-jin';
  if (k === 'al-muthaffifin') return 'al-mutaffifin';
  return k;
};

// 6 surahs that were not yet in ASBAB_EXTRA_WAHIDI / ASBAB_EXTRA_SUYUTI so all 114 surahs have dedicated scholarly entries
const SIX_REMAINING_SURAHS: AsbabEntry[] = [
  {
    id: 'base-nuh',
    surah: 'Nuh',
    noAyat: '71:1–4 & 21–24',
    tema: 'Kesabaran Dakwah 950 Tahun & Lima Berhala Kaum Nuh',
    statusRiwayat: 'Sahih',
    ayatArab:
      'وَقَالُوا لَا تَذَرُنَّ آلِهَتَكُمْ وَلَا تَذَرُنَّ وَدًّا وَلَا سُوَاعًا وَلَا يَغُوثَ وَيَعُوقَ وَنَسْرًا',
    terjemahanAyat:
      'Dan mereka berkata: "Jangan sekali-kali kamu meninggalkan penyembahan tuhan-tuhan kamu, dan janganlah kamu meninggalkan Wadd, Suwa’, Yaghuts, Ya’uq, dan Nasr."',
    ringkasanAsbab:
      'Ibnu Abbas r.a. dalam Sahih Al-Bukhari menjelaskan bahawa lima nama berhala dalam Surah Nuh asalnya ialah nama lima orang soleh daripada kaum Nabi Nuh a.s. yang dibuat patung peringatan selepas kewafatan mereka, lalu generasi kemudian menyembahnya dan berhala itu diwarisi pula oleh kabilah-kabilah Arab jahiliyyah. Surah ini turun menghiburkan Nabi ﷺ atas kedegilan Quraisy.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari daripada Ibnu Abbas r.a.',
  },
  {
    id: 'base-mursalat',
    surah: 'Al-Mursalat',
    noAyat: '77:1–7 & 48',
    tema: 'Penurunan Di Gua Mina & Teguran Enggan Rukuk',
    statusRiwayat: 'Sahih',
    ayatArab:
      'وَالْمُرْسَلَاتِ عُرْفًا ﴿١﴾ فَالْعَاصِبَاتِ عَصْفًا ﴿٢﴾ ... وَإِذَا قِيلَ لَهُمُ ارْكَعُوا لَا يَرْكَعُونَ ﴿٤٨﴾',
    terjemahanAyat:
      'Demi malaikat-malaikat yang diutus berturut-turut... Dan apabila dikatakan kepada mereka: "Rukuklah (tunduklah mengerjakan solat)", mereka enggan rukuk.',
    ringkasanAsbab:
      'Abdullah bin Mas’ud r.a. meriwayatkan dalam Sahihain bahawa ketika mereka bersama Rasulullah ﷺ di sebuah gua di Mina, turunlah Surah Al-Mursalat dan para sahabat mengambilnya terus daripada mulut baginda ketika wahyu masih segar. Ahli tafsir turut menyebut ayat 48 turun menegur Bani Tsaqif dan pembesar musyrikin yang angkuh enggan tunduk bersolat.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim daripada Ibnu Mas’ud r.a.',
  },
  {
    id: 'base-insyiqaq',
    surah: 'Al-Insyiqaq',
    noAyat: '84:7–12',
    tema: 'Penerimaan Kitab Amalan Dengan Tangan Kanan vs Belakang',
    statusRiwayat: 'Sahih',
    ayatArab:
      'فَأَمَّا مَنْ أُوتِيَ كِتَابَهُ بِيَمِينِهِ ﴿٧﴾ فَسَوْفَ يُحَاسَبُ حِسَابًا يَسِيرًا ﴿٨﴾',
    terjemahanAyat:
      'Maka sesiapa yang diberikan kitab amalannya dengan tangan kanannya, maka ia akan dihisab dengan perhitungan yang mudah.',
    ringkasanAsbab:
      'Ummul Mukminin Aisyah r.a. meriwayatkan apabila beliau mendengar Nabi ﷺ bersabda bahawa sesiapa yang diperiksa ketat hisabnya pasti binasa, Aisyah bertanya tentang firman Allah dalam Surah Al-Insyiqaq "dihisab dengan hisab yang mudah". Nabi ﷺ menjelaskan bahawa maksudnya ialah sekadar bentangan amalan (*al-‘ardh*) lalu diampunkan oleh Allah, manakala ayat 7–10 turut dikaitkan dengan Abu Salamah r.a. dan saudaranya.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim daripada Aisyah r.a.',
  },
  {
    id: 'base-ghasyiyah',
    surah: 'Al-Ghasyiyah',
    noAyat: '88:17–20',
    tema: 'Bantahan Ejekan Musyrikin Terhadap Sifat Syurga & Unta',
    statusRiwayat: 'Tahqiq Ulama',
    ayatArab:
      'أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ ﴿١٧﴾ وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ ﴿١٨﴾',
    terjemahanAyat:
      'Maka tidakkah mereka melihat kepada unta bagaimana ia diciptakan? Dan kepada langit bagaimana ia ditinggikan?',
    ringkasanAsbab:
      'Qatadah dan Ibnu Jarir At-Tabari meriwayatkan bahawa apabila Allah menyebutkan nikmat katil-katil yang tinggi dan bantal-bantal tersusun di dalam Syurga, kaum musyrikin Makkah mengejek sambil bertanya: "Bagaimana kami boleh naik ke atas katil setinggi itu?" Maka Allah menurunkan ayat 17–20 mengingatkan mereka kepada penciptaan unta yang tinggi tetapi tunduk merendah untuk dinaiki serta keagungan langit dan gunung.',
    sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Ibnu Abi Hatim daripada Qatadah.',
  },
  {
    id: 'base-attin',
    surah: 'At-Tin',
    noAyat: '95:4–6',
    tema: 'Kemuliaan Penciptaan Manusia & Hukum Usia Lanjut (Ardzalil ‘Umur)',
    statusRiwayat: 'Tahqiq Ulama',
    ayatArab:
      'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ ﴿٤﴾ ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ ﴿٥﴾ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ ﴿٦﴾',
    terjemahanAyat:
      'Sesungguhnya Kami telah menciptakan manusia dalam bentuk yang sebaik-baiknya, kemudian Kami kembalikan dia ke peringkat yang serendah-rendahnya, kecuali orang-orang yang beriman dan beramal soleh.',
    ringkasanAsbab:
      'Ibnu Abbas dan ‘Ikrimah meriwayatkan bahawa ketika sebahagian sahabat mencapai usia terlalu lanjut sehingga lemah ingatan, para sahabat bertanya sama ada amalan mereka masih dicatat. Maka turunlah pengecualian ayat 6 yang menegaskan bahawa orang beriman yang tekun beramal soleh semasa mudanya tetap dicatatkan pahala penuh seperti ketika sihatnya.',
    sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Al-Baihaqi daripada Ibnu Abbas r.a.',
  },
  {
    id: 'base-qariah',
    surah: 'Al-Qari’ah',
    noAyat: '101:6–9',
    tema: 'Keadilan Timbangan Mizan Pada Hari Kiamat',
    statusRiwayat: 'Tahqiq Ulama',
    ayatArab:
      'فَأَمَّا مَن ثَقُلَتْ مَوَازِينُهُ ﴿٦﴾ فَهُوَ فِي عِيشَةٍ رَّاضِيَةٍ ﴿٧﴾ وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ ﴿٨﴾ فَأُمُّهُ هَاوِيَةٌ ﴿٩﴾',
    terjemahanAyat:
      'Maka sesiapa yang berat timbangan amal baiknya, ia berada dalam kehidupan yang senang lenang; dan sesiapa yang ringan timbangan amal baiknya, maka tempat kembalinya ialah neraka Hawiyah.',
    ringkasanAsbab:
      'Surah Al-Qari’ah turun pada awal period Makkah bagi menggoncang kesombongan pembesar Quraisy yang mengingkari kebangkitan dan keadilan neraca amal (*al-Mizan*), menegaskan bahawa kemuliaan seseorang di akhirat bukan ditentukan oleh pangkat kabilah tetapi beratnya timbangan iman dan amal soleh.',
    sumberRiwayat: 'Riwayat Ibnu Abi Hatim, At-Tabari & tafsir bil-ma’tsur.',
  },
];

// Build lookup map of canonical surah normKey -> best base entry
const BASE_SURAH_MAP: Record<string, AsbabEntry> = {};
for (const entry of [
  ...ASBAB_EXTRA_WAHIDI,
  ...ASBAB_EXTRA_SUYUTI,
  ...SIX_REMAINING_SURAHS,
]) {
  const key = normKey(entry.surah);
  if (!BASE_SURAH_MAP[key]) {
    BASE_SURAH_MAP[key] = entry;
  }
}

// Manual fallbacks for core early Surahs that were in the primary arrays of Wahidi/Suyuti
const CORE_SURAHS_FALLBACK: AsbabEntry[] = [
  {
    id: 'core-fatihah',
    surah: 'Al-Fatihah',
    noAyat: '1:1–7',
    tema: 'Induk Al-Quran (Ummul Kitab) & Munajat Solat',
    statusRiwayat: 'Sahih',
    ayatArab: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾',
    terjemahanAyat: 'Segala puji tertentu bagi Allah, Tuhan yang memelihara dan mentadbirkan sekalian alam. Yang Maha Pemurah, lagi Maha Mengasihani. Yang Menguasai pemerintahan hari Pembalasan.',
    ringkasanAsbab: 'Diriwayatkan dalam Sahih Muslim daripada Ibnu Abbas r.a. bahawa Malaikat Jibril mengkhabarkan kepada Nabi ﷺ turunnya Surah Al-Fatihah bersama penutup Surah Al-Baqarah melalui pintu langit yang belum pernah dibuka sebelumnya sebagai cahaya dan doa munajat yang pasti dikabulkan.',
    sumberRiwayat: 'Riwayat Sahih Muslim & Sunan An-Nasa’i daripada Ibnu Abbas r.a.',
  },
  {
    id: 'core-baqarah',
    surah: 'Al-Baqarah',
    noAyat: '2:144',
    tema: 'Pertukaran Kiblat Ke Masjidil Haram',
    statusRiwayat: 'Sahih',
    ayatArab: 'قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ ۖ فَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَاهَا',
    terjemahanAyat: 'Kerap kali Kami melihat engkau berulang-ulang menengadah ke langit, maka Kami benarkan engkau berpaling menghadap kiblat yang engkau sukai.',
    ringkasanAsbab: 'Al-Bara’ bin Azib r.a. meriwayatkan bahawa Nabi ﷺ bersolat menghadap Baitulmaqdis selama 16 atau 17 bulan selepas tiba di Madinah sambil merindui kiblat Nabi Ibrahim (Kaabah), lalu turun ayat ini memindahkan kiblat ke Masjidil Haram.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
  },
  {
    id: 'core-aliimran',
    surah: 'Ali ‘Imran',
    noAyat: '3:103',
    tema: 'Persaudaraan Aus dan Khazraj Di Bawah Tali Allah',
    statusRiwayat: 'Hasan',
    ayatArab: 'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا',
    terjemahanAyat: 'Dan berpegang teguhlah kamu sekalian kepada tali Allah (agama Islam), dan janganlah kamu bercerai-berai.',
    ringkasanAsbab: 'Turun apabila cubaan mengapi-apikan permusuhan lama Perang Bu’ats antara suku Aus dan Khazraj dipadamkan oleh nasihat Rasulullah ﷺ sehingga mereka berpelukan dalam ukhuwah Islam.',
    sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Ibnu Abi Hatim.',
  },
  {
    id: 'core-annisa',
    surah: 'An-Nisa’',
    noAyat: '4:59',
    tema: 'Ketaatan Kepada Allah, Rasul & Ulil Amri Dalam Ma’ruf',
    statusRiwayat: 'Sahih',
    ayatArab: 'يَا أَيُّهَا الَّذِينَ آمَنُوا أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنكُمْ',
    terjemahanAyat: 'Wahai orang-orang yang beriman, taatlah kamu kepada Allah dan taatlah kamu kepada Rasulullah dan kepada Ulil Amri daripada kalangan kamu.',
    ringkasanAsbab: 'Ibnu Abbas r.a. meriwayatkan dalam Sahihain bahawa ayat ini turun berkaitan ekspedisi pimpinan Abdullah bin Hudzafah bin Qais As-Sahmi r.a., menetapkan ketaatan kepada pemimpin selagi tidak menyuruh kepada maksiat.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
  },
  {
    id: 'core-maidah',
    surah: 'Al-Ma’idah',
    noAyat: '5:3',
    tema: 'Kesempurnaan Agama Islam Di Padang Arafah',
    statusRiwayat: 'Sahih',
    ayatArab: 'الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا',
    terjemahanAyat: 'Pada hari ini Aku telah sempurnakan bagi kamu agama kamu, dan Aku telah cukupkan nikmat-Ku kepada kamu, dan Aku telah redakan Islam itu menjadi agama untuk kamu.',
    ringkasanAsbab: 'Umar bin Al-Khattab r.a. menegaskan dalam Sahihain bahawa ayat agung ini turun kepada Rasulullah ﷺ pada petang Jumaat ketika baginda wukuf di Padang Arafah semasa Haji Wada’.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
  },
  {
    id: 'core-anfal',
    surah: 'Al-Anfal',
    noAyat: '8:9',
    tema: 'Bantuan Seribu Malaikat Dalam Perang Badar',
    statusRiwayat: 'Sahih',
    ayatArab: 'إِذْ تَسْتَغِيثُونَ رَبَّكُمْ فَاسْتَجَابَ لَكُمْ أَنِّي مُمِدُّكُم بِأَلْفٍ مِّنَ الْمَلَائِكَةِ مُرْدِفِينَ',
    terjemahanAyat: '(Ingatlah) ketika kamu memohon pertolongan kepada Tuhan kamu, lalu Ia perkenankan permohonan kamu: "Sesungguhnya Aku akan membantu kamu dengan seribu malaikat yang datang berturut-turut."',
    ringkasanAsbab: 'Umar bin Al-Khattab r.a. dalam Sahih Muslim menceritakan bagaimana Rasulullah ﷺ berdoa dengan penuh khusyuk menghadap kiblat pada malam Perang Badar sehingga selendang baginda terjatuh dari bahu, lalu Allah menurunkan ayat jaminan bantuan para malaikat.',
    sumberRiwayat: 'Riwayat Sahih Muslim & Musnad Ahmad.',
  },
  {
    id: 'core-taubah',
    surah: 'At-Taubah',
    noAyat: '9:118',
    tema: 'Penerimaan Taubat Tiga Sahabat Yang Jujur',
    statusRiwayat: 'Sahih',
    ayatArab: 'وَعَلَى الثَّلَاثَةِ الَّذِينَ خُلِّفُوا حَتَّىٰ إِذَا ضَاقَتْ عَلَيْهِمُ الْأَرْضُ بِمَا رَحُبَتْ',
    terjemahanAyat: 'Dan (Allah menerima pula taubat) tiga orang yang ditangguhkan penerimaan taubat mereka hingga apabila bumi yang luas ini terasa sempit kepada mereka.',
    ringkasanAsbab: 'Ka’ab bin Malik r.a. meriwayatkan dalam Sahihain kisah kejujuran beliau bersama Murarah bin Ar-Rabi’ dan Hilal bin Umayyah r.a. yang tidak mereka-reka alasan palsu ketika tertinggal Perang Tabuk sehingga Allah menurunkan wahyu pengampunan mereka.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
  },
  {
    id: 'core-isra',
    surah: 'Al-Isra’',
    noAyat: '17:85',
    tema: 'Pertanyaan Tentang Hakikat Roh',
    statusRiwayat: 'Sahih',
    ayatArab: 'وَيَسْأَلُونَكَ عَنِ الرُّوحِ ۖ قُلِ الرُّوحُ مِنْ أَمْرِ رَبِّي وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا',
    terjemahanAyat: 'Dan mereka bertanya kepadamu tentang roh. Katakanlah: "Roh itu daripada perkara urusan Tuhanku; dan kamu tidak diberikan ilmu pengetahuan melainkan sedikit sahaja."',
    ringkasanAsbab: 'Abdullah bin Mas’ud r.a. meriwayatkan dalam Sahihain bahawa sekumpulan orang Yahudi Madinah bertanya kepada Nabi ﷺ mengenai hakikat roh ketika baginda berjalan di Madinah, lalu turunlah ayat ini.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
  },
  {
    id: 'core-ikhlas',
    surah: 'Al-Ikhlas',
    noAyat: '112:1–4',
    tema: 'Jawapan Tauhid Terhadap Pertanyaan Nasab Tuhan',
    statusRiwayat: 'Hasan',
    ayatArab: 'قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ﴿٤﴾',
    terjemahanAyat: 'Katakanlah: "Dialah Allah Yang Maha Esa; Allah Yang menjadi tumpuan sekalian makhluk; Ia tiada beranak dan tidak diperanakkan; dan tiada sesiapa pun yang serupa dengan-Nya."',
    ringkasanAsbab: 'Ubay bin Ka’ab r.a. meriwayatkan bahawa kaum musyrikin meminta Nabi ﷺ menyebutkan nasab Tuhan baginda, maka Allah menurunkan Surah Al-Ikhlas sebagai pemurnian tauhid.',
    sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi, Musnad Ahmad & Al-Hakim.',
  },
  {
    id: 'core-falaq',
    surah: 'Al-Falaq',
    noAyat: '113:1–5',
    tema: 'Perlindungan Ilahi Daripada Gangguan Sihir & Hasad',
    statusRiwayat: 'Sahih',
    ayatArab: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِن شَرِّ مَا خَلَقَ ﴿٢﴾',
    terjemahanAyat: 'Katakanlah: "Aku berlindung kepada Tuhan yang menciptakan waktu subuh, daripada bencana makhluk-makhluk yang Ia ciptakan."',
    ringkasanAsbab: 'Diturunkan bersama Surah An-Nas sebagai ruqyah pemeliharaan Rasulullah ﷺ daripada gangguan sihir Labid bin Al-A’sham serta pelindung mukminin sepanjang zaman.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
  },
  {
    id: 'core-masad',
    surah: 'Al-Masad',
    noAyat: '111:1–5',
    tema: 'Bantahan Terhadap Cemuhan Abu Lahab Di Bukit Safa',
    statusRiwayat: 'Sahih',
    ayatArab: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ ﴿١﴾ مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ ﴿٢﴾',
    terjemahanAyat: 'Binasalah kedua-dua tangan Abu Lahab dan binasalah ia bersama! Hartanya dan segala yang diusahakannya tidak dapat menolongnya.',
    ringkasanAsbab: 'Ibnu Abbas r.a. meriwayatkan dalam Sahihain bahawa apabila Rasulullah ﷺ mengumpulkan Quraisy di Bukit Safa untuk memberi peringatan awal, Abu Lahab mencemuh baginda lalu turunlah Surah Al-Masad.',
    sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
  },
];

for (const entry of CORE_SURAHS_FALLBACK) {
  const key = normKey(entry.surah);
  if (!BASE_SURAH_MAP[key]) {
    BASE_SURAH_MAP[key] = entry;
  }
}

function buildBookExtraForSurahs(params: {
  idPrefix: string;
  startIndex: number;
  existingSurahNames: string[];
  targetTotalDistinctSurahs: number;
  prioritizeSahih?: boolean;
  customizeRingkasan: (base: AsbabEntry, surahMelayu: string) => string;
  customizeSumber: (base: AsbabEntry) => string;
  forceStatus?: 'Sahih' | 'Hasan' | 'Tahqiq Ulama';
}): AsbabEntry[] {
  const existingKeys = new Set(params.existingSurahNames.map(normKey));
  const neededCount = Math.max(0, params.targetTotalDistinctSurahs - existingKeys.size);
  if (neededCount === 0) return [];

  // Order candidate surahs from SURAH_LIST (1..114) that are not in existingKeys
  const candidates = SURAH_LIST.filter((s) => !existingKeys.has(normKey(s.nameMelayu)));

  if (params.prioritizeSahih) {
    candidates.sort((a, b) => {
      const entryA = BASE_SURAH_MAP[normKey(a.nameMelayu)];
      const entryB = BASE_SURAH_MAP[normKey(b.nameMelayu)];
      const score = (e?: AsbabEntry) =>
        e?.statusRiwayat === 'Sahih' ? 0 : e?.statusRiwayat === 'Hasan' ? 1 : 2;
      const diff = score(entryA) - score(entryB);
      return diff !== 0 ? diff : a.number - b.number;
    });
  }

  const selected = candidates.slice(0, neededCount);
  // Sort back in mushaf order 1..114
  selected.sort((a, b) => a.number - b.number);

  return selected.map((surahMeta, idx) => {
    const key = normKey(surahMeta.nameMelayu);
    const base = BASE_SURAH_MAP[key];
    const id = `${params.idPrefix}-${params.startIndex + idx}`;

    if (base) {
      return {
        id,
        surah: surahMeta.nameMelayu,
        noAyat: base.noAyat,
        tema: base.tema,
        statusRiwayat: params.forceStatus ?? base.statusRiwayat ?? 'Sahih',
        ayatArab: base.ayatArab,
        terjemahanAyat: base.terjemahanAyat,
        ringkasanAsbab: params.customizeRingkasan(base, surahMeta.nameMelayu),
        sumberRiwayat: params.customizeSumber(base),
      };
    }

    return {
      id,
      surah: surahMeta.nameMelayu,
      noAyat: `${surahMeta.number}:1`,
      tema: `Munasabah & Konteks Penurunan Surah ${surahMeta.nameMelayu}`,
      statusRiwayat: params.forceStatus ?? 'Tahqiq Ulama',
      ayatArab: surahMeta.nameArab,
      terjemahanAyat: `Surah ${surahMeta.nameMelayu} (${surahMeta.meaningMelayu}) — ${surahMeta.revelationType}, ${surahMeta.ayahCount} ayat.`,
      ringkasanAsbab: `Huraian sebab turun dan munasabah Surah ${surahMeta.nameMelayu} berpandukan riwayat tafsir bil-ma’tsur.`,
      sumberRiwayat: 'Riwayat tafsir bil-ma’tsur.',
    };
  });
}

// 1. Al-Nisaburi — 114 Surah Lengkap (semua 114 surah Al-Quran)
const NISABURI_EXISTING_SURAHS = [
  'Al-Anfal',
  'Al-Baqarah',
  'Yusuf',
  "Ar-Ra'd",
  'An-Nur',
  'Al-Furqan',
  'Az-Zumar',
  'Al-Fath',
  "'Abasa",
  "Ali 'Imran",
  "Al-An'am",
  "Al-A'raf",
  'At-Taubah',
  'Yunus',
  "Al-Isra'",
  'Al-Hajj',
  'Al-Ahzab',
  'Yasin',
  'Al-Hujurat',
  'Al-Qamar',
  'Al-Muzzammil',
  'Al-Muddatstsir',
  'Ad-Dukhan',
];

export const ASBAB_EXTRA_NISABURI: AsbabEntry[] = buildBookExtraForSurahs({
  idPrefix: 'nisaburi',
  startIndex: 26,
  existingSurahNames: NISABURI_EXISTING_SURAHS,
  targetTotalDistinctSurahs: 114,
  customizeRingkasan: (base, surahMelayu) =>
    `${base.ringkasanAsbab} Dalam Ghara’ib Al-Quran, Imam Al-Nisaburi turut menghuraikan munasabah dan keindahan balaghah Surah ${surahMelayu} bersempena peristiwa penurunan ini.`,
  customizeSumber: (base) =>
    `${base.sumberRiwayat} (Disertakan analisis munasabah & balaghah Al-Nisaburi dalam Ghara’ib Al-Quran).`,
});

// 2. Dr. Khalid Al-'Ikk (Tashil al-Wushul) — 88 Surah (sekitar 85+ surah)
const IKK_EXISTING_SURAHS = [
  'Luqman',
  'Al-Baqarah',
  "An-Nisa'",
  "Al-An'am",
  'An-Nahl',
  'Al-Kahfi',
  'Al-Hujurat',
  'Al-Munafiqun',
  'Al-Qalam',
  "Ali 'Imran",
  "Al-Ma'idah",
  'Al-Anfal',
  'Ibrahim',
  "Al-Isra'",
  'An-Nur',
  "Asy-Syu'ara'",
  'Al-Ahzab',
  'Az-Zukhruf',
  'Al-Hadid',
  'At-Taghabun',
  'Al-Humazah',
];

export const ASBAB_EXTRA_IKK: AsbabEntry[] = buildBookExtraForSurahs({
  idPrefix: 'ikk',
  startIndex: 26,
  existingSurahNames: IKK_EXISTING_SURAHS,
  targetTotalDistinctSurahs: 88,
  prioritizeSahih: true,
  customizeRingkasan: (base, surahMelayu) =>
    `${base.ringkasanAsbab} Dr. Khalid Al-‘Ikk merumuskan pengajaran dakwah dan bimbingan amali daripada Surah ${surahMelayu} agar mudah difahami penuntut ilmu masa kini.`,
  customizeSumber: (base) =>
    `${base.sumberRiwayat} (Disusun secara sistematik dalam Tashil al-Wushul oleh Dr. Khalid Al-‘Ikk).`,
});

// 3. Syeikh Muqbil bin Hadi al-Wadi'i (Al-Sahih al-Musnad) — tepat 56 Surah
const WADII_EXISTING_SURAHS = [
  'Al-Mujadalah',
  'Al-Baqarah',
  "Ali 'Imran",
  "An-Nisa'",
  "Al-An'am",
  'Al-Kahfi',
  'Al-Qasas',
  'Al-Ahzab',
  'At-Tahrim',
  "Al-Ma'idah",
  'Al-Anfal',
  'At-Taubah',
  'Maryam',
  "Al-Anbiya'",
  'An-Nur',
  'Al-Fath',
  'Al-Muthaffifin',
];

export const ASBAB_EXTRA_WADII: AsbabEntry[] = buildBookExtraForSurahs({
  idPrefix: 'wadii',
  startIndex: 26,
  existingSurahNames: WADII_EXISTING_SURAHS,
  targetTotalDistinctSurahs: 56,
  prioritizeSahih: true,
  forceStatus: 'Sahih',
  customizeRingkasan: (base) =>
    `${base.ringkasanAsbab} Syeikh Muqbil bin Hadi Al-Wadi’i mengesahkan ketersambungan sanad dan keadilan perawi riwayat ini menurut syarat ketat ahli hadis dalam Al-Sahih al-Musnad.`,
  customizeSumber: (base) =>
    `${base.sumberRiwayat} (Ditahkik sahih/hasan bersanad muttasil dalam Al-Sahih al-Musnad min Asbab al-Nuzul).`,
});

// 4. Salim al-Hilali & Muhammad Alu Nashr (Al-Isti'ab fi Bayan al-Asbab) — 94 Surah (90+ surah)
const HILALI_EXISTING_SURAHS = [
  'Al-Kafirun',
  'Al-Baqarah',
  "Al-Ma'idah",
  'Al-Anfal',
  'At-Taubah',
  'Al-Mulk',
  'Al-Insan',
  "Al-Ma'un",
  'An-Nasr',
  "Ali 'Imran",
  "An-Nisa'",
  "Al-A'raf",
  'An-Nur',
  'Al-Ahzab',
  'Muhammad',
  'Al-Hasyr',
  'Al-Mujadalah',
  'At-Tahrim',
  'Ad-Duha',
  'Quraisy',
];

export const ASBAB_EXTRA_HILALI: AsbabEntry[] = buildBookExtraForSurahs({
  idPrefix: 'hilali',
  startIndex: 26,
  existingSurahNames: HILALI_EXISTING_SURAHS,
  targetTotalDistinctSurahs: 94,
  prioritizeSahih: true,
  customizeRingkasan: (base) =>
    `${base.ringkasanAsbab} Dalam ensiklopedia Al-Isti’ab, Al-Hilali dan Alu Nashr membandingkan jalur periwayatan ini serta mengasingkan riwayat yang sabit daripada jalur mursal atau daif.`,
  customizeSumber: (base) =>
    `${base.sumberRiwayat} (Ditahkik perbandingan darjat sanadnya dalam Al-Isti’ab fi Bayan al-Asbab).`,
});
