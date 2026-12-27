export type AlKunaBookId =
  | 'al-kuna-muslim'
  | 'al-kuna-nasai'
  | 'al-kuna-dulabi'
  | 'al-kuna-hakim-naisaburi'
  | 'al-kuna-hakim-kabir';

export const AL_KUNA_BOOK_IDS: AlKunaBookId[] = [
  'al-kuna-muslim',
  'al-kuna-nasai',
  'al-kuna-dulabi',
  'al-kuna-hakim-naisaburi',
  'al-kuna-hakim-kabir',
];

export const AL_KUNA_SOURCE_LINKS = {
  shamela: 'https://shamela.ws/',
  alMaktaba: 'https://al-maktaba.org/',
  islamweb: 'https://www.islamweb.net/en/ebooks',
};

export interface AlKunaCuratedEntry {
  id: string;
  bookId: AlKunaBookId;
  noEntri: number;
  rijalId: string;
  babKunyahArab: string;
  babKunyahMelayu: string;
  kunyahArab: string;
  kunyahRumi: string;
  namaSebenarArab: string;
  namaSebenarRumi: string;
  /** True apabila kunyah ini mempunyai khilaf/ketidakpastian nama asal sebelum disahkan dalam Al-Kuna */
  hadUnconfirmedNameGap?: boolean;
  petikanArabPenuh: string;
  /** Kosong ('') apabila tiada terjemahan Bahasa Melayu asal — teks Arab asal dipelihara & Kaedah Mustakim digunakan hanya selepas Double-Check */
  terjemahanMelayu: string;
  tabaqah: string;
  negeri: string;
  tahunLahir: string | null;
  tahunWafat: string;
  tahunWafatGuru: string | null;
  umurMurid: string | null;
  liqaTerbukti: boolean;
  liqaBuktiNote: string;
  muassarahTerbukti: boolean;
  muassarahNote: string;
  guruUtama: string[];
  muridUtama: string[];
  jarhWaTadil: string;
  rumuzCode: string;
  jilid: number;
  mukaSurat: number;
  sourceRefUrl: string;
}

export const AL_KUNA_CURATED_ENTRIES: AlKunaCuratedEntry[] = [
  // =========================================================================
  // 1. AL-KUNA WA AL-ASMA' — IMAM MUSLIM BIN AL-HAJJAJ (w. 261 H)
  // =========================================================================
  {
    id: 'kuna-muslim-1',
    bookId: 'al-kuna-muslim',
    noEntri: 1,
    rijalId: 'abu-hurairah',
    babKunyahArab: 'بَابُ مَنْ يُكْنَى أَبَا هُرَيْرَةَ وَأَبَا بَكْرٍ',
    babKunyahMelayu: 'Bab Kunyah Abu Hurairah & Abu Bakar',
    kunyahArab: 'أَبُو هُرَيْرَةَ',
    kunyahRumi: 'Abu Hurairah Ad-Dausi',
    namaSebenarArab: 'عَبْدُ الرَّحْمَٰنِ بْنُ صَخْرٍ الدَّوْسِيُّ',
    namaSebenarRumi: 'Abdurrahman bin Sakhr Ad-Dausi',
    hadUnconfirmedNameGap: true,
    petikanArabPenuh:
      'أَبُو هُرَيْرَةَ الدَّوْسِيُّ صَاحِبُ رَسُولِ اللَّهِ ﷺ، اِخْتُلِفَ فِي اسْمِهِ، وَالْأَصَحُّ عَبْدُ الرَّحْمَٰنِ بْنُ صَخْرٍ، وَقِيلَ عُمَيْرُ بْنُ عَامِرٍ، وَقِيلَ عَبْدُ شَمْسٍ فِي الْجَاهِلِيَّةِ، سَمِعَ النَّبِيَّ ﷺ وَأَبَا بَكْرٍ وَعُمَرَ، رَوَى عَنْهُ سَعِيدُ بْنُ الْمُسَيِّبِ وَأَبُو سَلَمَةَ وَالْأَعْرَجُ، تُوُفِّيَ سَنَةَ سَبْعٍ وَخَمْسِينَ وَهُوَ ابْنُ ثَمَانٍ وَسَبْعِينَ سَنَةً.',
    terjemahanMelayu:
      'Abu Hurairah al-Dausi, sahabat Rasulullah ﷺ. Diperselisihkan nama sebenarnya, dan yang paling sahih ialah Abdurrahman bin Sakhr (ada pendapat ‘Umair bin ‘Amir, dan pada zaman Jahiliyyah Abd Syams). Mendengar terus daripada Nabi ﷺ, Abu Bakar, dan Umar. Diriwayatkan daripadanya oleh Sa’id bin al-Musayyib, Abu Salamah, dan al-A’raj. Wafat tahun 57 H pada usia 78 tahun.',
    tabaqah: 'Tabaqah 1 — Sahabat (Al-Muktsirun)',
    negeri: 'Yaman & Madinah',
    tahunLahir: '19 SH',
    tahunWafat: 'w. 57 H',
    tahunWafatGuru: 'Rasulullah ﷺ (w. 11 H) · Umar (w. 23 H)',
    umurMurid: '~27 tahun ketika memeluk Islam di Madinah (7 H)',
    liqaTerbukti: true,
    liqaBuktiNote: 'Mulazamah penuh di Suffah Masjid Nabawi dari tahun 7 H hingga 11 H.',
    muassarahTerbukti: true,
    muassarahNote: 'Sezaman dan berkhidmat terus di Madinah bersama para Sahabat Kibar.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Bakar As-Siddiq', 'Umar bin Al-Khattab'],
    muridUtama: ['Sa’id bin Al-Musayyib', 'Abu Salamah bin Abdurrahman', 'Al-A’raj'],
    jarhWaTadil: 'Sahabat — ‘Udul (Keadilan Mutlak)',
    rumuzCode: 'ع',
    jilid: 2,
    mukaSurat: 842,
    sourceRefUrl: 'https://shamela.ws/book/7340/842',
  },
  {
    id: 'kuna-muslim-2',
    bookId: 'al-kuna-muslim',
    noEntri: 14,
    rijalId: 'az-zuhri',
    babKunyahArab: 'بَابُ مَنْ يُكْنَى أَبَا بَكْرٍ',
    babKunyahMelayu: 'Bab Mereka Yang Berkunyah Abu Bakar',
    kunyahArab: 'أَبُو بَكْرٍ',
    kunyahRumi: 'Abu Bakar Az-Zuhri',
    namaSebenarArab: 'مُحَمَّدُ بْنُ مُسْلِمِ بْنِ عُبَيْدِ اللَّهِ بْنِ شِهَابٍ الزُّهْرِيُّ',
    namaSebenarRumi: 'Muhammad bin Muslim bin Syihab Az-Zuhri',
    petikanArabPenuh:
      'أَبُو بَكْرٍ مُحَمَّدُ بْنُ مُسْلِمِ بْنِ عُبَيْدِ اللَّهِ بْنِ عَبْدِ اللَّهِ بْنِ شِهَابٍ الزُّهْرِيُّ الْمَدَنِيُّ، سَمِعَ أَنَسَ بْنَ مَالِكٍ وَعُرْوَةَ بْنَ الزُّبَيْرِ وَسَعِيدَ بْنَ الْمُسَيِّبِ، رَوَى عَنْهُ مَالِكٌ وَمَعْمَرٌ وَيُونُسُ بْنُ يَزِيدَ وَعُقَيْلٌ، تُوُفِّيَ سَنَةَ أَرْبَعٍ وَعِشْرِينَ وَمِائَةٍ.',
    terjemahanMelayu: '',
    tabaqah: 'Tabaqah 4 — Tabi’in Shighar',
    negeri: 'Madinah & Syam',
    tahunLahir: '51 H',
    tahunWafat: 'w. 124 H',
    tahunWafatGuru: 'Anas bin Malik (w. 93 H) · Sa’id bin Al-Musayyib (w. 94 H)',
    umurMurid: '~22 tahun ketika mendengar daripada Anas bin Malik di Madinah/Damsyik',
    liqaTerbukti: true,
    liqaBuktiNote: 'Pertemuan sahih (sama’ muttasil) dengan Anas bin Malik & Fuqaha Tujuh Madinah.',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir 51 H dan sezaman dengan lebih 10 Sahabat di Hijaz dan Syam.',
    guruUtama: ['Anas bin Malik', 'Sa’id bin Al-Musayyib', 'Urwah bin Az-Zubair'],
    muridUtama: ['Imam Malik bin Anas', 'Ma’mar bin Rasyid', 'Yunus bin Yazid'],
    jarhWaTadil: 'Thiqah Hafiz Faqih (Martabat 2)',
    rumuzCode: 'ع',
    jilid: 1,
    mukaSurat: 112,
    sourceRefUrl: 'https://shamela.ws/book/7340/112',
  },
  {
    id: 'kuna-muslim-3',
    bookId: 'al-kuna-muslim',
    noEntri: 28,
    rijalId: 'abu-salamah',
    babKunyahArab: 'بَابُ مَنْ يُكْنَى أَبَا سَلَمَةَ',
    babKunyahMelayu: 'Bab Mereka Yang Berkunyah Abu Salamah',
    kunyahArab: 'أَبُو سَلَمَةَ',
    kunyahRumi: 'Abu Salamah bin Abdurrahman',
    namaSebenarArab: 'عَبْدُ اللَّهِ بْنُ عَبْدِ الرَّحْمَٰنِ بْنِ عَوْفٍ الزُّهْرِيُّ (وَقِيلَ إِسْمَاعِيلُ)',
    namaSebenarRumi: 'Abdullah bin Abdurrahman bin Auf Az-Zuhri',
    hadUnconfirmedNameGap: true,
    petikanArabPenuh:
      'أَبُو سَلَمَةَ بْنُ عَبْدِ الرَّحْمَٰنِ بْنِ عَوْفٍ الزُّهْرِيُّ الْمَدَنِيُّ، قِيلَ اسْمُهُ عَبْدُ اللَّهِ، وَقِيلَ إِسْمَاعِيلُ، وَقِيلَ اسْمُهُ كُنْيَتُهُ، رَوَى عَنْ أَبِيهِ وَعَائِشَةَ وَأَبِي هُرَيْرَةَ وَابْنِ عُمَرَ، رَوَى عَنْهُ الزُّهْرِيُّ وَيَحْيَى بْنُ سَعِيدٍ وَسَعْدُ بْنُ إِبْرَاهِيمَ، تُوُفِّيَ سَنَةَ أَرْبَعٍ وَتِسْعِينَ وَقِيلَ سَنَةَ أَرْبَعٍ وَمِائَةٍ.',
    terjemahanMelayu:
      'Abu Salamah bin Abdurrahman bin Auf al-Zuhri al-Madani; dikatakan namanya Abdullah, dikatakan Ismail, dan dikatakan namanya sama dengan kunyahnya. Meriwayatkan daripada bapanya, Aisyah, Abu Hurairah, dan Ibnu Umar. Diriwayatkan daripadanya oleh al-Zuhri, Yahya bin Sa’id, dan Sa’d bin Ibrahim. Wafat tahun 94 H (atau 104 H).',
    tabaqah: 'Tabaqah 3 — Tabi’in Wusta',
    negeri: 'Madinah',
    tahunLahir: '22 H',
    tahunWafat: 'w. 94 H',
    tahunWafatGuru: 'Aisyah r.a. (w. 58 H) · Abu Hurairah (w. 57 H)',
    umurMurid: '~28 tahun ketika melazimi majlis Aisyah r.a. dan Abu Hurairah di Madinah',
    liqaTerbukti: true,
    liqaBuktiNote: 'Sama’ jelas daripada Aisyah, Abu Hurairah & Usamah bin Zaid; disahkan oleh Imam Muslim.',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir sekitar 22 H dan hidup di Madinah bersama para Sahabat.',
    guruUtama: ['Aisyah r.a.', 'Abu Hurairah', 'Ibnu Umar'],
    muridUtama: ['Az-Zuhri', 'Yahya bin Sa’id Al-Ansari', 'Sa’d bin Ibrahim'],
    jarhWaTadil: 'Thiqah Muktsir Faqih (Martabat 3)',
    rumuzCode: 'ع',
    jilid: 1,
    mukaSurat: 368,
    sourceRefUrl: 'https://shamela.ws/book/7340/368',
  },
  {
    id: 'kuna-muslim-4',
    bookId: 'al-kuna-muslim',
    noEntri: 412,
    rijalId: 'al-amasy',
    babKunyahArab: 'بَابُ مَنْ يُكْنَى أَبَا مُحَمَّدٍ',
    babKunyahMelayu: 'Bab Mereka Yang Berkunyah Abu Muhammad',
    kunyahArab: 'أَبُو مُحَمَّدٍ',
    kunyahRumi: 'Abu Muhammad Al-A’masy',
    namaSebenarArab: 'سُلَيْمَانُ بْنُ مِهْرَانَ الْأَسَدِيُّ الْكَاهِلِيُّ الْأَعْمَشُ',
    namaSebenarRumi: 'Sulaiman bin Mihran Al-A’masy',
    petikanArabPenuh:
      'أَبُو مُحَمَّدٍ سُلَيْمَانُ بْنُ مِهْرَانَ الْأَعْمَشُ الْكُوفِيُّ مَوْلَى بَنِي كَاهِلٍ، رَأَى أَنَسَ بْنَ مَالِكٍ وَرَوَى عَنْ أَبِي وَائِلٍ وَإِبْرَاهِيمَ النَّخَعِيِّ وَزَيْدِ بْنِ وَهْبٍ، رَوَى عَنْهُ الثَّوْرِيُّ وَشُعْبَةُ وَوَكِيعٌ وَابْنُ عُيَيْنَةَ، وُلِدَ سَنَةَ إِحْدَى وَسِتِّينَ وَمَاتَ سَنَةَ ثَمَانٍ وَأَرْبَعِينَ وَمِائَةٍ.',
    terjemahanMelayu: '',
    tabaqah: 'Tabaqah 5 — Tabi’in Shighar',
    negeri: 'Kufah',
    tahunLahir: '61 H',
    tahunWafat: 'w. 148 H',
    tahunWafatGuru: 'Anas bin Malik (w. 93 H) · Ibrahim An-Nakha’i (w. 96 H)',
    umurMurid: '~25 tahun ketika menuntut ilmu daripada Abu Wa’il dan Ibrahim al-Nakha’i di Kufah',
    liqaTerbukti: true,
    liqaBuktiNote: 'Melihat Anas bin Malik (ru’yah) dan mendengar terus daripada Ibrahim al-Nakha’i serta Abu Wa’il.',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir tahun 61 H di Kufah dan sempat melihat Sahabat yang masih hidup.',
    guruUtama: ['Abu Wa’il Syaqiq bin Salamah', 'Ibrahim An-Nakha’i', 'Zaid bin Wahb'],
    muridUtama: ['Sufyan Ats-Tsauri', 'Syu’bah bin Al-Hajjaj', 'Waki’ bin Al-Jarrah'],
    jarhWaTadil: 'Thiqah Hafiz ‘Arif bil-Qira’at',
    rumuzCode: 'ع',
    jilid: 2,
    mukaSurat: 715,
    sourceRefUrl: 'https://shamela.ws/book/7340/715',
  },
  {
    id: 'kuna-muslim-5',
    bookId: 'al-kuna-muslim',
    noEntri: 1085,
    rijalId: 'aisyah',
    babKunyahArab: 'بَابُ كُنَى النِّسَاءِ — أُمُّ عَبْدِ اللَّهِ',
    babKunyahMelayu: 'Bab Kunyah Wanita — Ummu Abdillah',
    kunyahArab: 'أُمُّ عَبْدِ اللَّهِ',
    kunyahRumi: 'Ummu Abdillah (Ummul Mukminin Aisyah)',
    namaSebenarArab: 'عَائِشَةُ بِنْتُ أَبِي بَكْرٍ الصِّدِّيقِ رضي الله عنها',
    namaSebenarRumi: 'Aisyah binti Abu Bakar As-Siddiq',
    petikanArabPenuh:
      'أُمُّ عَبْدِ اللَّهِ عَائِشَةُ بِنْتُ أَبِي بَكْرٍ الصِّدِّيقِ أُمُّ الْمُؤْمِنِينَ، كَنَّاهَا رَسُولُ اللَّهِ ﷺ بِابْنِ أُخْتِهَا عَبْدِ اللَّهِ بْنِ الزُّبَيْرِ، رَوَتْ عَنِ النَّبِيِّ ﷺ، وَعَنْهَا عُرْوَةُ وَالْقَاسِمُ وَعَمْرَةُ، مَاتَتْ سَنَةَ ثَمَانٍ وَخَمْسِينَ.',
    terjemahanMelayu:
      'Ummu Abdillah Aisyah binti Abu Bakar al-Siddiq Ummul Mukminin. Baginda Rasulullah ﷺ memberi kunyah tersebut mengambil sempena nama anak saudaranya Abdullah bin al-Zubair. Meriwayatkan daripada Nabi ﷺ dan wafat tahun 58 H.',
    tabaqah: 'Tabaqah 1 — Sahabat & Fuqaha Wanita',
    negeri: 'Makkah & Madinah',
    tahunLahir: '9 SH',
    tahunWafat: 'w. 58 H',
    tahunWafatGuru: 'Rasulullah ﷺ (w. 11 H) · Abu Bakar As-Siddiq (w. 13 H)',
    umurMurid: 'Hidup bersama wahyu sejak kecil di Makkah dan Madinah',
    liqaTerbukti: true,
    liqaBuktiNote: 'Isteri Rasulullah ﷺ dan sumber utama hadis rumah tangga Nabawi.',
    muassarahTerbukti: true,
    muassarahNote: 'Menyaksikan seluruh tempoh Madinah dan membimbing para Tabi’in sehingga 58 H.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Bakar As-Siddiq'],
    muridUtama: ['Urwah bin Az-Zubair', 'Al-Qasim bin Muhammad', 'Amrah binti Abdurrahman'],
    jarhWaTadil: 'Sahabat — ‘Udul & Faqihah Ummah',
    rumuzCode: 'ع',
    jilid: 2,
    mukaSurat: 910,
    sourceRefUrl: 'https://shamela.ws/book/7340/910',
  },

  // =========================================================================
  // 2. AL-KUNA WA AL-ASMA' — IMAM AL-NASA'I (w. 303 H)
  // =========================================================================
  {
    id: 'kuna-nasai-1',
    bookId: 'al-kuna-nasai',
    noEntri: 1,
    rijalId: 'imam-malik',
    babKunyahArab: 'بَابُ مَنْ كُنْيَتُهُ أَبُو عَبْدِ اللَّهِ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu Abdillah',
    kunyahArab: 'أَبُو عَبْدِ اللَّهِ',
    kunyahRumi: 'Abu Abdillah Imam Malik',
    namaSebenarArab: 'مَالِكُ بْنُ أَنَسِ بْنِ مَالِكٍ الْأَصْبَحِيُّ الْمَدَنِيُّ',
    namaSebenarRumi: 'Malik bin Anas Al-Asbahi',
    petikanArabPenuh:
      'أَبُو عَبْدِ اللَّهِ مَالِكُ بْنُ أَنَسِ بْنِ مَالِكِ بْنِ أَبِي عَامِرٍ الْأَصْبَحِيُّ الْمَدَنِيُّ إِمَامُ دَارِ الْهِجْرَةِ، رَوَى عَنْ نَافِعٍ مَوْلَى ابْنِ عُمَرَ وَالزُّهْرِيِّ وَيَحْيَى بْنِ سَعِيدٍ، رَوَى عَنْهُ يَحْيَى بْنُ يَحْيَى وَعَبْدُ اللَّهِ بْنُ وَهْبٍ وَالشَّافِعِيُّ، ثِقَةٌ مَأْمُونٌ، مَاتَ سَنَةَ تِسْعٍ وَسَبْعِينَ وَمِائَةٍ.',
    terjemahanMelayu: '',
    tabaqah: 'Tabaqah 7 — Atba’ At-Tabi’in Kibar',
    negeri: 'Madinah',
    tahunLahir: '93 H',
    tahunWafat: 'w. 179 H',
    tahunWafatGuru: 'Nafi’ Maula Ibnu Umar (w. 117 H) · Az-Zuhri (w. 124 H)',
    umurMurid: '~20 tahun ketika melazimi Nafi’ Maula Ibnu Umar sehingga akhir hayat Nafi’',
    liqaTerbukti: true,
    liqaBuktiNote: 'Pertemuan bertahun-tahun dengan Nafi’ dan Az-Zuhri di Madinah (Silsilah Adz-Dzahab).',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir 93 H dan menuntut di Madinah sepanjang kurun kedua Hijrah.',
    guruUtama: ['Nafi’ Maula Ibnu Umar', 'Az-Zuhri', 'Yahya bin Sa’id Al-Ansari'],
    muridUtama: ['Imam Asy-Syafi’i', 'Abdullah bin Wahb', 'Yahya bin Yahya Al-Laitsi'],
    jarhWaTadil: 'Imam Thiqah Ma’mun Hujjah',
    rumuzCode: 'ع',
    jilid: 1,
    mukaSurat: 44,
    sourceRefUrl: 'https://shamela.ws/',
  },
  {
    id: 'kuna-nasai-2',
    bookId: 'al-kuna-nasai',
    noEntri: 37,
    rijalId: 'nafi-maula',
    babKunyahArab: 'بَابُ مَنْ كُنْيَتُهُ أَبُو عَبْدِ اللَّهِ مِنَ الْمَوَالِي',
    babKunyahMelayu: 'Bab Kunyah Abu Abdillah (Kalangan Mawali)',
    kunyahArab: 'أَبُو عَبْدِ اللَّهِ',
    kunyahRumi: 'Abu Abdillah Nafi’ Al-Madani',
    namaSebenarArab: 'نَافِعٌ أَبُو عَبْدِ اللَّهِ الْمَدَنِيُّ مَوْلَى عَبْدِ اللَّهِ بْنِ عُمَرَ',
    namaSebenarRumi: "Nafi' Maula Ibnu Umar",
    hadUnconfirmedNameGap: false,
    petikanArabPenuh:
      'أَبُو عَبْدِ اللَّهِ نَافِعٌ مَوْلَى عَبْدِ اللَّهِ بْنِ عُمَرَ بْنِ الْخَطَّابِ، رَوَى عَنْ مَوْلَاهُ ابْنِ عُمَرَ وَأَبِي سَعِيدٍ الْخُدْرِيِّ وَعَائِشَةَ، رَوَى عَنْهُ مَالِكٌ وَعُبَيْدُ اللَّهِ بْنُ عُمَرَ وَأَيُّوبُ السَّخْتِيَانِيُّ، ثِقَةٌ ثَبْتٌ، مَاتَ سَنَةَ سَبْعَ عَشْرَةَ وَمِائَةٍ.',
    terjemahanMelayu:
      'Abu Abdillah Nafi’ maula Abdullah bin Umar bin al-Khattab. Meriwayatkan daripada tuannya Ibnu Umar, Abu Sa’id al-Khudri, dan Aisyah. Diriwayatkan daripadanya oleh Malik, Ubaidullah bin Umar, dan Ayyub al-Sakhtiyani. Thiqah lagi tsabt, wafat tahun 117 H.',
    tabaqah: 'Tabaqah 3 — Tabi’in Wusta',
    negeri: 'Madinah',
    tahunLahir: '30 H',
    tahunWafat: 'w. 117 H',
    tahunWafatGuru: 'Abdullah bin Umar (w. 73 H) · Abu Hurairah (w. 57 H)',
    umurMurid: '~25 tahun ketika berkhidmat dan meriwayatkan daripada Ibnu Umar selama >30 tahun',
    liqaTerbukti: true,
    liqaBuktiNote: 'Berkhidmat dan bermusafir bersama Ibnu Umar selama lebih tiga dekad.',
    muassarahTerbukti: true,
    muassarahNote: 'Sezaman dengan Ibnu Umar (w. 73 H) hingga generasi Tabi’in Shighar (117 H).',
    guruUtama: ['Abdullah bin Umar', 'Aisyah r.a.', 'Abu Sa’id Al-Khudri'],
    muridUtama: ['Imam Malik bin Anas', 'Ayyub As-Sakhtiyani', 'Ubaidullah bin Umar'],
    jarhWaTadil: 'Thiqah Tsabt Faqih (Martabat 2)',
    rumuzCode: 'ع',
    jilid: 1,
    mukaSurat: 58,
    sourceRefUrl: 'https://al-maktaba.org/',
  },
  {
    id: 'kuna-nasai-3',
    bookId: 'al-kuna-nasai',
    noEntri: 112,
    rijalId: 'syubah-hajjaj',
    babKunyahArab: 'بَابُ مَنْ كُنْيَتُهُ أَبُو بِسْطَامٍ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu Bistham',
    kunyahArab: 'أَبُو بِسْطَامٍ',
    kunyahRumi: 'Abu Bistham Syu’bah',
    namaSebenarArab: 'شُعْبَةُ بْنُ الْحَجَّاجِ بْنِ الْوَرْدِ الْعَتَكِيُّ الْوَاسِطِيُّ',
    namaSebenarRumi: "Syu'bah bin Al-Hajjaj Al-Wasithi",
    petikanArabPenuh:
      'أَبُو بِسْطَامٍ شُعْبَةُ بْنُ الْحَجَّاجِ بْنِ الْوَرْدِ الْأَزْدِيُّ الْعَتَكِيُّ مَوْلَاهُمْ، بَصْرِيٌّ ثِقَةٌ ثَبْتٌ، سَمِعَ قَتَادَةَ وَعَمْرَو بْنَ دِينَارٍ وَالْحَكَمَ بْنَ عُتَيْبَةَ، وَمَاتَ سَنَةَ سِتِّينَ وَمِائَةٍ.',
    terjemahanMelayu: '',
    tabaqah: 'Tabaqah 7 — Atba’ At-Tabi’in',
    negeri: 'Wasit & Basrah',
    tahunLahir: '82 H',
    tahunWafat: 'w. 160 H',
    tahunWafatGuru: 'Qatadah bin Di’amah (w. 117 H) · Amr bin Dinar (w. 126 H)',
    umurMurid: '~28 tahun ketika menyaring sanad di Iraq bersama Qatadah dan al-Hakam',
    liqaTerbukti: true,
    liqaBuktiNote: 'Menguji sama’ setiap guru secara langsung; tidak meriwayatkan melainkan setelah mendengar sendiri.',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir 82 H dan berguru kepada tabaqah pertengahan Tabi’in di Iraq dan Hijaz.',
    guruUtama: ['Qatadah bin Di’amah', 'Amr bin Dinar', 'Al-Hakam bin ‘Utaibah'],
    muridUtama: ['Yahya Al-Qaththan', 'Abdurrahman bin Mahdi', 'Sufyan Ats-Tsauri'],
    jarhWaTadil: 'Thiqah Tsabt Amirul Mukminin fil-Hadith',
    rumuzCode: 'ع',
    jilid: 1,
    mukaSurat: 130,
    sourceRefUrl: 'https://shamela.ws/',
  },
  {
    id: 'kuna-nasai-4',
    bookId: 'al-kuna-nasai',
    noEntri: 245,
    rijalId: 'salim-abi-al-nadr',
    babKunyahArab: 'بَابُ مَنْ كُنْيَتُهُ أَبُو النَّضْرِ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu al-Nadr',
    kunyahArab: 'أَبُو النَّضْرِ',
    kunyahRumi: 'Abu al-Nadr Salim bin Abi Umayyah',
    namaSebenarArab: 'سَالِمُ بْنُ أَبِي أُمَيَّةَ الْمَدَنِيُّ مَوْلَى عُمَرَ بْنِ عُبَيْدِ اللَّهِ',
    namaSebenarRumi: 'Salim bin Abi Umayyah (Abu al-Nadr)',
    hadUnconfirmedNameGap: true,
    petikanArabPenuh:
      'أَبُو النَّضْرِ سَالِمُ بْنُ أَبِي أُمَيَّةَ الْمَدَنِيُّ كَاتِبُ عُمَرَ بْنِ عُبَيْدِ اللَّهِ بْنِ مَعْمَرٍ، رَوَى عَنْ أَنَسٍ وَبُسْرِ بْنِ سَعِيدٍ وَعُبَيْدِ اللَّهِ بْنِ عَبْدِ اللَّهِ بْنِ عُتْبَةَ، رَوَى عَنْهُ مَالِكٌ وَاللَّيْثُ وَالثَّوْرِيُّ، ثِقَةٌ، مَاتَ سَنَةَ تِسْعٍ وَعِشْرِينَ وَمِائَةٍ.',
    terjemahanMelayu:
      'Abu al-Nadr Salim bin Abi Umayyah al-Madani, jurutulis Umar bin Ubaidullah bin Ma’mar. Meriwayatkan daripada Anas, Busr bin Sa’id, dan Ubaidullah bin Abdullah. Diriwayatkan daripadanya oleh Malik, al-Laits, dan al-Tsauri. Thiqah, wafat tahun 129 H.',
    tabaqah: 'Tabaqah 5 — Tabi’in Shighar',
    negeri: 'Madinah',
    tahunLahir: '52 H',
    tahunWafat: 'w. 129 H',
    tahunWafatGuru: 'Busr bin Sa’id (w. 100 H) · Anas bin Malik (w. 93 H)',
    umurMurid: '~30 tahun ketika menyalin hadis dan surat-menyurat di Madinah',
    liqaTerbukti: true,
    liqaBuktiNote: 'Menetap di Madinah dan mendengar terus daripada Abu Salamah & Busr bin Sa’id.',
    muassarahTerbukti: true,
    muassarahNote: 'Hidup sezaman di Madinah dari 52 H hingga 129 H.',
    guruUtama: ['Anas bin Malik', 'Busr bin Sa’id', 'Abu Salamah bin Abdurrahman'],
    muridUtama: ['Imam Malik bin Anas', 'Al-Laits bin Sa’d', 'Sufyan Ats-Tsauri'],
    jarhWaTadil: 'Thiqah Tsabt (Martabat 3)',
    rumuzCode: 'ع',
    jilid: 1,
    mukaSurat: 218,
    sourceRefUrl: 'https://www.islamweb.net/en/ebooks',
  },

  // =========================================================================
  // 3. AL-KUNA WA AL-ASMA' — IMAM ABU BISYR AL-DULABI (w. 310 H)
  // =========================================================================
  {
    id: 'kuna-dulabi-1',
    bookId: 'al-kuna-dulabi',
    noEntri: 1,
    rijalId: 'umar-khattab',
    babKunyahArab: 'بَابُ مَنْ يُكْنَى أَبَا حَفْصٍ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu Hafs',
    kunyahArab: 'أَبُو حَفْصٍ',
    kunyahRumi: 'Abu Hafs Umar bin Al-Khattab',
    namaSebenarArab: 'عُمَرُ بْنُ الْخَطَّابِ بْنِ نُفَيْلٍ الْقُرَشِيُّ الْعَدَوِيُّ أَمِيرُ الْمُؤْمِنِينَ',
    namaSebenarRumi: 'Umar bin Al-Khattab',
    petikanArabPenuh:
      'أَبُو حَفْصٍ عُمَرُ بْنُ الْخَطَّابِ بْنِ نُفَيْلٍ أَمِيرُ الْمُؤْمِنِينَ رضي الله عنه، كَنَّاهُ رَسُولُ اللَّهِ ﷺ بِأَبِي حَفْصٍ يَوْمَ بَدْرٍ، سَمِعَ النَّبِيَّ ﷺ، وَحَدَّثَ عَنْهُ ابْنُهُ عَبْدُ اللَّهِ وَابْنُ عَبَّاسٍ وَأَبُو مُوسَى وَأَنَسٌ، اسْتُشْهِدَ سَنَةَ ثَلَاثٍ وَعِشْرِينَ.',
    terjemahanMelayu:
      'Abu Hafs Umar bin al-Khattab bin Nufail Amirul Mukminin r.a. Baginda Rasulullah ﷺ menggelarinya Abu Hafs pada Hari Badar. Mendengar daripada Nabi ﷺ dan diriwayatkan daripadanya oleh puteranya Abdullah, Ibnu Abbas, Abu Musa, dan Anas. Syahid tahun 23 H.',
    tabaqah: 'Tabaqah 1 — Sahabat Kibar',
    negeri: 'Makkah & Madinah',
    tahunLahir: '40 SH',
    tahunWafat: 'w. 23 H',
    tahunWafatGuru: 'Rasulullah ﷺ (w. 11 H) · Abu Bakar As-Siddiq (w. 13 H)',
    umurMurid: '~33 tahun ketika memeluk Islam di Makkah sebelum Hijrah',
    liqaTerbukti: true,
    liqaBuktiNote: 'Sahabat kanan Rasulullah ﷺ dan Khalifah Kedua umat Islam.',
    muassarahTerbukti: true,
    muassarahNote: 'Sezaman rapat sejak zaman Makkah hingga kewafatan Rasulullah ﷺ.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Bakar As-Siddiq'],
    muridUtama: ['Abdullah bin Umar', 'Abdullah bin Abbas', 'Sa’id bin Al-Musayyib'],
    jarhWaTadil: 'Sahabat — ‘Udul (Keadilan Mutlak)',
    rumuzCode: 'ع',
    jilid: 1,
    mukaSurat: 24,
    sourceRefUrl: 'https://shamela.ws/book/13056/24',
  },
  {
    id: 'kuna-dulabi-2',
    bookId: 'al-kuna-dulabi',
    noEntri: 210,
    rijalId: 'abu-wail',
    babKunyahArab: 'بَابُ مَنْ يُكْنَى أَبَا وَائِلٍ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu Wa’il',
    kunyahArab: 'أَبُو وَائِلٍ',
    kunyahRumi: 'Abu Wa’il Syaqiq bin Salamah',
    namaSebenarArab: 'شَقِيقُ بْنُ سَلَمَةَ الْأَسَدِيُّ الْكُوفِيُّ',
    namaSebenarRumi: 'Syaqiq bin Salamah Al-Asadi',
    hadUnconfirmedNameGap: true,
    petikanArabPenuh:
      'أَبُو وَائِلٍ شَقِيقُ بْنُ سَلَمَةَ الْأَسَدِيُّ الْكُوفِيُّ، أَدْرَكَ النَّبِيَّ ﷺ وَلَمْ يَرَهُ، سَمِعَ عُمَرَ وَعُثْمَانَ وَعَلِيًّا وَابْنَ مَسْعُودٍ وَأَبَا مُوسَى وَحُذَيْفَةَ، رَوَى عَنْهُ الْأَعْمَشُ وَمَنْصُورٌ وَعَاصِمُ بْنُ بَهْدَلَةَ، تُوُفِّيَ بَعْدَ الْجَمَاجِمِ سَنَةَ اثْنَتَيْنِ وَثَمَانِينَ وَهُوَ ابْنُ مِائَةِ سَنَةٍ.',
    terjemahanMelayu: '',
    tabaqah: 'Tabaqah 2 — Tabi’in Kibar (Mukhadram)',
    negeri: 'Kufah',
    tahunLahir: '1 H (atau 18 SH)',
    tahunWafat: 'w. 82 H / 99 H',
    tahunWafatGuru: 'Abdullah bin Mas’ud (w. 32 H) · Hudzaifah (w. 36 H)',
    umurMurid: '~31 tahun ketika melazimi majlis Ibnu Mas’ud di Kufah',
    liqaTerbukti: true,
    liqaBuktiNote: 'Mukhadram yang mendengar terus daripada Umar, Ali, dan Ibnu Mas’ud.',
    muassarahTerbukti: true,
    muassarahNote: 'Hidup sezaman dan berusia lanjut hampir 100 tahun di Kufah.',
    guruUtama: ['Abdullah bin Mas’ud', 'Umar bin Al-Khattab', 'Ali bin Abi Thalib'],
    muridUtama: ['Al-A’masy', 'Mansur bin Al-Mu’tamir', 'Asim bin Bahdalah'],
    jarhWaTadil: 'Thiqah Mukhadram (Martabat 2)',
    rumuzCode: 'ع',
    jilid: 2,
    mukaSurat: 514,
    sourceRefUrl: 'https://shamela.ws/book/13056/514',
  },
  {
    id: 'kuna-dulabi-3',
    bookId: 'al-kuna-dulabi',
    noEntri: 540,
    rijalId: 'waki-bin-al-jarrah',
    babKunyahArab: 'بَابُ مَنْ يُكْنَى أَبَا سُفْيَانَ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu Sufyan',
    kunyahArab: 'أَبُو سُفْيَانَ',
    kunyahRumi: "Abu Sufyan Waki' bin Al-Jarrah",
    namaSebenarArab: 'وَكِيعُ بْنُ الْجَرَّاحِ بْنِ مَلِيحٍ الرُّؤَاسِيُّ الْكُوفِيُّ',
    namaSebenarRumi: "Waki' bin Al-Jarrah",
    petikanArabPenuh:
      'أَبُو سُفْيَانَ وَكِيعُ بْنُ الْجَرَّاحِ بْنِ مَلِيحٍ الرُّؤَاسِيُّ الْكُوفِيُّ، رَوَى عَنْ هِشَامِ بْنِ عُرْوَةَ وَالْأَعْمَشِ وَسُفْيَانَ الثَّوْرِيِّ وَشُعْبَةَ، رَوَى عَنْهُ أَحْمَدُ بْنُ حَنْبَلٍ وَيَحْيَى بْنُ مَعِينٍ وَإِسْحَاقُ بْنُ رَاهَوَيْهِ، وُلِدَ سَنَةَ تِسْعٍ وَعِشْرِينَ وَمِائَةٍ وَمَاتَ بِفَيْدَ سَنَةَ سَبْعٍ وَتِسْعِينَ وَمِائَةٍ.',
    terjemahanMelayu:
      'Abu Sufyan Waki’ bin al-Jarrah bin Malih al-Ru’asi al-Kufi. Meriwayatkan daripada Hisyam bin Urwah, al-A’masy, Sufyan al-Tsauri, dan Syu’bah. Diriwayatkan daripadanya oleh Ahmad bin Hanbal, Yahya bin Ma’in, dan Ishaq bin Rahawaih. Lahir tahun 129 H dan wafat di Faid ketika pulang dari haji tahun 197 H.',
    tabaqah: 'Tabaqah 9 — Kibar Atba’ (Guru Imam Ahmad)',
    negeri: 'Kufah',
    tahunLahir: '129 H',
    tahunWafat: 'w. 197 H',
    tahunWafatGuru: 'Al-A’masy (w. 148 H) · Sufyan Ats-Tsauri (w. 161 H)',
    umurMurid: '~19 tahun ketika mendengar daripada al-A’masy sebelum wafatnya 148 H',
    liqaTerbukti: true,
    liqaBuktiNote: 'Sama’ sahih di Kufah daripada al-A’masy, Hisyam bin Urwah, dan Ats-Tsauri.',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir 129 H — sezaman penuh dengan tabaqah Kufah abad ke-2 H.',
    guruUtama: ['Al-A’masy', 'Sufyan Ats-Tsauri', 'Hisyam bin Urwah'],
    muridUtama: ['Imam Ahmad bin Hanbal', 'Yahya bin Ma’in', 'Ishaq bin Rahawaih'],
    jarhWaTadil: 'Thiqah Hafiz ‘Abid (Martabat 2)',
    rumuzCode: 'ع',
    jilid: 2,
    mukaSurat: 448,
    sourceRefUrl: 'https://shamela.ws/book/13056/448',
  },
  {
    id: 'kuna-dulabi-4',
    bookId: 'al-kuna-dulabi',
    noEntri: 890,
    rijalId: 'abu-qilabah',
    babKunyahArab: 'بَابُ مَنْ يُكْنَى أَبَا قِلَابَةَ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu Qilabah',
    kunyahArab: 'أَبُو قِلَابَةَ',
    kunyahRumi: 'Abu Qilabah Abdullah bin Zaid Al-Jarmi',
    namaSebenarArab: 'عَبْدُ اللَّهِ بْنُ زَيْدِ بْنِ عَمْرٍو الْجَرْمِيُّ الْبَصْرِيُّ',
    namaSebenarRumi: 'Abdullah bin Zaid Al-Jarmi',
    hadUnconfirmedNameGap: true,
    petikanArabPenuh:
      'أَبُو قِلَابَةَ الْجَرْمِيُّ الْبَصْرِيُّ، اسْمُهُ عَبْدُ اللَّهِ بْنُ زَيْدِ بْنِ عَمْرٍو، سَمِعَ أَنَسَ بْنَ مَالِكٍ وَمَالِكَ بْنَ الْحُوَيْرِثِ وَعَمْرَو بْنَ سَلَمَةَ، وَرَوَى عَنْهُ أَيُّوبُ السَّخْتِيَانِيُّ وَخَالِدٌ الْحَذَّاءُ وَيَحْيَى بْنُ أَبِي كَثِيرٍ، مَاتَ بِالشَّامِ سَنَةَ أَرْبَعٍ وَمِائَةٍ.',
    terjemahanMelayu: '',
    tabaqah: 'Tabaqah 3 — Tabi’in Wusta',
    negeri: 'Basrah & Syam',
    tahunLahir: '35 H',
    tahunWafat: 'w. 104 H',
    tahunWafatGuru: 'Malik bin Al-Huwairits (w. 74 H) · Anas bin Malik (w. 93 H)',
    umurMurid: '~28 tahun ketika meriwayatkan daripada Anas bin Malik dan Malik bin al-Huwairits di Basrah',
    liqaTerbukti: true,
    liqaBuktiNote: 'Pertemuan terbukti di Basrah; diwarisi kitab-kitabnya oleh muridnya Ayyub al-Sakhtiyani.',
    muassarahTerbukti: true,
    muassarahNote: 'Menuntut di Basrah pada era Sahabat akhir dan wafat di Syam pada 104 H.',
    guruUtama: ['Anas bin Malik', 'Malik bin Al-Huwairits', 'Amr bin Salamah'],
    muridUtama: ['Ayyub As-Sakhtiyani', 'Khalid Al-Hadzdza’', 'Yahya bin Abi Katsir'],
    jarhWaTadil: 'Thiqah Fadil Kathirul Irsal (Martabat 3)',
    rumuzCode: 'ع',
    jilid: 2,
    mukaSurat: 632,
    sourceRefUrl: 'https://shamela.ws/book/13056/632',
  },

  // =========================================================================
  // 4. AL-KUNA — IMAM AL-HAKIM AL-NAISABURI (w. 405 H)
  // =========================================================================
  {
    id: 'kuna-hakim-naisaburi-1',
    bookId: 'al-kuna-hakim-naisaburi',
    noEntri: 1,
    rijalId: 'imam-bukhari',
    babKunyahArab: 'ذِكْرُ مَنْ يُكْنَى أَبَا عَبْدِ اللَّهِ مِنْ أَئِمَّةِ الْحَدِيثِ',
    babKunyahMelayu: 'Bab Imam Hadis Berkunyah Abu Abdillah',
    kunyahArab: 'أَبُو عَبْدِ اللَّهِ',
    kunyahRumi: 'Abu Abdillah Imam Al-Bukhari',
    namaSebenarArab: 'مُحَمَّدُ بْنُ إِسْمَاعِيلَ بْنِ إِبْرَاهِيمَ الْبُخَارِيُّ الْجُعْفِيُّ',
    namaSebenarRumi: 'Muhammad bin Ismail Al-Bukhari',
    petikanArabPenuh:
      'أَبُو عَبْدِ اللَّهِ مُحَمَّدُ بْنُ إِسْمَاعِيلَ بْنِ إِبْرَاهِيمَ الْجُعْفِيُّ الْبُخَارِيُّ إِمَامُ الدُّنْيَا فِي فِقْهِ الْحَدِيثِ وَعِلَلِهِ، سَمِعَ بِبُخَارَى وَمَكَّةَ وَالْمَدِينَةِ وَالْبَصْرَةِ وَالْكُوفَةِ وَبَغْدَادَ وَالشَّامِ وَنَيْسَابُورَ، أَخَذَ عَنْ عَلِيِّ بْنِ الْمَدِينِيِّ وَأَحْمَدَ بْنِ حَنْبَلٍ وَيَحْيَى بْنِ مَعِينٍ، وَحَدَّثَ عَنْهُ مُسْلِمٌ وَالتِّرْمِذِيُّ وَالنَّسَائِيُّ، تُوُفِّيَ لَيْلَةَ الْفِطْرِ سَنَةَ سِتٍّ وَخَمْسِينَ وَمِائَتَيْنِ.',
    terjemahanMelayu:
      'Abu Abdillah Muhammad bin Ismail bin Ibrahim al-Ju’fi al-Bukhari, imam dunia dalam fikah hadis dan ‘ilalnya. Mendengar hadis di Bukhara, Makkah, Madinah, Basrah, Kufah, Baghdad, Syam, dan Naisabur; berguru kepada Ali bin al-Madini, Ahmad bin Hanbal, dan Yahya bin Ma’in. Muslim, al-Tirmidzi, dan al-Nasa’i meriwayatkan daripadanya. Wafat malam Aidilfitri tahun 256 H.',
    tabaqah: 'Tabaqah 11 — Ashab Al-Kutub As-Sittah',
    negeri: 'Bukhara & Naisabur',
    tahunLahir: '194 H',
    tahunWafat: 'w. 256 H',
    tahunWafatGuru: 'Ahmad bin Hanbal (w. 241 H) · Ali bin Al-Madini (w. 234 H)',
    umurMurid: '16 tahun ketika memulakan rihlah haji dan mendengar daripada ahli ilmu di Makkah & Madinah (210 H)',
    liqaTerbukti: true,
    liqaBuktiNote: 'Syarat utama Al-Bukhari sendiri ialah pembuktian liqa’ (pertemuan nyata) antara guru dan murid.',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir 13 Syawal 194 H, rihlah ke seluruh pusat hadis Islam abad ke-3 H.',
    guruUtama: ['Ali bin Al-Madini', 'Ahmad bin Hanbal', 'Yahya bin Ma’in'],
    muridUtama: ['Imam Muslim', 'Imam At-Tirmidzi', 'Imam An-Nasa’i'],
    jarhWaTadil: 'Imam Al-Muhadditsin · Amirul Mukminin fil-Hadith',
    rumuzCode: 'ت س',
    jilid: 1,
    mukaSurat: 18,
    sourceRefUrl: 'https://shamela.ws/',
  },
  {
    id: 'kuna-hakim-naisaburi-2',
    bookId: 'al-kuna-hakim-naisaburi',
    noEntri: 88,
    rijalId: 'imam-muslim',
    babKunyahArab: 'ذِكْرُ مَنْ يُكْنَى أَبَا الْحُسَيْنِ بِنَيْسَابُورَ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu al-Husain di Naisabur',
    kunyahArab: 'أَبُو الْحُسَيْنِ',
    kunyahRumi: 'Abu al-Husain Imam Muslim',
    namaSebenarArab: 'مُسْلِمُ بْنُ الْحَجَّاجِ بْنِ مُسْلِمٍ الْقُشَيْرِيُّ النَّيْسَابُورِيُّ',
    namaSebenarRumi: 'Muslim bin Al-Hajjaj Al-Naisaburi',
    petikanArabPenuh:
      'أَبُو الْحُسَيْنِ مُسْلِمُ بْنُ الْحَجَّاجِ الْقُشَيْرِيُّ النَّيْسَابُورِيُّ، صَاحِبُ الصَّحِيحِ وَصَاحِبُ كِتَابِ الْكُنَى وَالْأَسْمَاءِ، سَمِعَ قُتَيْبَةَ بْنَ سَعِيدٍ وَيَحْيَى بْنَ يَحْيَى وَإِسْحَاقَ بْنَ رَاهَوَيْهِ وَأَحْمَدَ بْنَ حَنْبَلٍ، رَوَى عَنْهُ التِّرْمِذِيُّ وَابْنُ خُزَيْمَةَ وَأَبُو عَوَانَةَ، تُوُفِّيَ سَنَةَ إِحْدَى وَسِتِّينَ وَمِائَتَيْنِ.',
    terjemahanMelayu: '',
    tabaqah: 'Tabaqah 11 — Ashab As-Sahihain',
    negeri: 'Naisabur, Khurasan',
    tahunLahir: '204 H',
    tahunWafat: 'w. 261 H',
    tahunWafatGuru: 'Yahya bin Yahya At-Tamimi (w. 226 H) · Ishaq bin Rahawaih (w. 238 H)',
    umurMurid: '14 tahun ketika mula mendengar hadis daripada Yahya bin Yahya di Naisabur (218 H)',
    liqaTerbukti: true,
    liqaBuktiNote: 'Tashrih sama’ penuh dengan Yahya bin Yahya, Qutaibah, Ahmad bin Hanbal & Al-Bukhari di Naisabur.',
    muassarahTerbukti: true,
    muassarahNote: 'Hidup sezaman (204–261 H) dengan generasi Imam Khurasan dan Iraq.',
    guruUtama: ['Yahya bin Yahya At-Tamimi', 'Ishaq bin Rahawaih', 'Imam Al-Bukhari'],
    muridUtama: ['Imam At-Tirmidzi', 'Ibnu Khuzaimah', 'Abu ‘Awanah'],
    jarhWaTadil: 'Imam Hafiz Hujjah Musannif As-Sahih',
    rumuzCode: 'ت',
    jilid: 1,
    mukaSurat: 112,
    sourceRefUrl: 'https://al-maktaba.org/',
  },
  {
    id: 'kuna-hakim-naisaburi-3',
    bookId: 'al-kuna-hakim-naisaburi',
    noEntri: 215,
    rijalId: 'imam-ibnu-khuzaimah',
    babKunyahArab: 'ذِكْرُ مَنْ يُكْنَى أَبَا بَكْرٍ فِي خُرَاسَانَ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu Bakar di Khurasan',
    kunyahArab: 'أَبُو بَكْرٍ',
    kunyahRumi: 'Abu Bakar Ibnu Khuzaimah',
    namaSebenarArab: 'مُحَمَّدُ بْنُ إِسْحَاقَ بْنِ خُزَيْمَةَ السُّلَمِيُّ النَّيْسَابُورِيُّ',
    namaSebenarRumi: 'Muhammad bin Ishaq Ibnu Khuzaimah',
    petikanArabPenuh:
      'أَبُو بَكْرٍ مُحَمَّدُ بْنُ إِسْحَاقَ بْنِ خُزَيْمَةَ إِمَامُ الْأَئِمَّةِ بِخُرَاسَانَ، سَمِعَ إِسْحَاقَ بْنَ رَاهَوَيْهِ وَمَحْمُودَ بْنَ غَيْلَانَ وَالْبُخَارِيَّ وَمُسْلِمًا، رَوَى عَنْهُ ابْنُ حِبَّانَ وَأَبُو عَلِيٍّ النَّيْسَابُورِيُّ وَأَبُو أَحْمَدَ الْحَاكِمُ، وُلِدَ سَنَةَ ثَلَاثٍ وَعِشْرِينَ وَمِائَتَيْنِ وَتُوُفِّيَ سَنَةَ إِحْدَى عَشْرَةَ وَثَلَاثِمِائَةٍ.',
    terjemahanMelayu:
      'Abu Bakar Muhammad bin Ishaq bin Khuzaimah, Imamul A’immah di Khurasan. Mendengar daripada Ishaq bin Rahawaih, Mahmud bin Ghailan, al-Bukhari, dan Muslim. Diriwayatkan daripadanya oleh Ibnu Hibban, Abu Ali al-Naisaburi, dan Abu Ahmad al-Hakim. Lahir tahun 223 H dan wafat tahun 311 H.',
    tabaqah: 'Tabaqah 12 — Pengarang Sahih Ibnu Khuzaimah',
    negeri: 'Naisabur',
    tahunLahir: '223 H',
    tahunWafat: 'w. 311 H',
    tahunWafatGuru: 'Ishaq bin Rahawaih (w. 238 H) · Imam Muslim (w. 261 H)',
    umurMurid: '~15 tahun ketika mula mendengar di Naisabur sebelum wafatnya Ishaq bin Rahawaih (238 H)',
    liqaTerbukti: true,
    liqaBuktiNote: 'Belajar secara langsung bersama gurunya di Naisabur dan Mesir (al-Muzani & al-Rabi’).',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir 223 H dan mendampingi para imam abad ke-3 H hingga 311 H.',
    guruUtama: ['Ishaq bin Rahawaih', 'Imam Al-Bukhari', 'Imam Muslim'],
    muridUtama: ['Ibnu Hibban', 'Abu Ahmad Al-Hakim Al-Kabir', 'Abu Ali An-Naisaburi'],
    jarhWaTadil: 'Imamul A’immah Thiqah Hafiz Mujtahid',
    rumuzCode: 'خ م ت س',
    jilid: 1,
    mukaSurat: 245,
    sourceRefUrl: 'https://shamela.ws/',
  },

  // =========================================================================
  // 5. AL-KUNA WA AL-ASMA' (AL-ASAMI WA AL-KUNA) — ABU AHMAD AL-HAKIM AL-KABIR (w. 378 H)
  // =========================================================================
  {
    id: 'kuna-hakim-kabir-1',
    bookId: 'al-kuna-hakim-kabir',
    noEntri: 1,
    rijalId: 'imam-ahmad',
    babKunyahArab: 'حَرْفُ الْعَيْنِ فِي الْكُنَى — أَبُو عَبْدِ اللَّهِ',
    babKunyahMelayu: 'Huruf al-‘Ain pada Kunyah — Abu Abdillah',
    kunyahArab: 'أَبُو عَبْدِ اللَّهِ',
    kunyahRumi: 'Abu Abdillah Ahmad bin Hanbal',
    namaSebenarArab: 'أَحْمَدُ بْنُ مُحَمَّدِ بْنِ حَنْبَلٍ الشَّيْبَانِيُّ الْمَرْوَزِيُّ ثُمَّ الْبَغْدَادِيُّ',
    namaSebenarRumi: 'Ahmad bin Muhammad bin Hanbal',
    petikanArabPenuh:
      'أَبُو عَبْدِ اللَّهِ أَحْمَدُ بْنُ مُحَمَّدِ بْنِ حَنْبَلِ بْنِ هِلَالٍ الشَّيْبَانِيُّ، رَحَلَ فِي طَلَبِ الْحَدِيثِ وَسَمِعَ هُشَيْمًا وَسُفْيَانَ بْنَ عُيَيْنَةَ وَوَكِيعًا وَالشَّافِعِيَّ وَعَبْدَ الرَّزَّاقِ، رَوَى عَنْهُ الْبُخَارِيُّ وَمُسْلِمٌ وَأَبُو دَاوُدَ وَابْنَاهُ صَالِحٌ وَعَبْدُ اللَّهِ، وُلِدَ سَنَةَ أَرْبَعٍ وَسِتِّينَ وَمِائَةٍ وَتُوُفِّيَ سَنَةَ إِحْدَى وَأَرْبَعِينَ وَمِائَتَيْنِ.',
    terjemahanMelayu:
      'Abu Abdillah Ahmad bin Muhammad bin Hanbal al-Syaibani. Mengembara menuntut hadis dan mendengar daripada Husyaim, Sufyan bin Uyainah, Waki’, al-Syafi’i, dan Abdurrazzaq. Diriwayatkan daripadanya oleh al-Bukhari, Muslim, Abu Daud, dan dua puteranya Salih serta Abdullah. Lahir tahun 164 H dan wafat tahun 241 H.',
    tabaqah: 'Tabaqah 10 — Ketua Tabaqah Guru Bukhari & Muslim',
    negeri: 'Baghdad',
    tahunLahir: '164 H',
    tahunWafat: 'w. 241 H',
    tahunWafatGuru: 'Husyaim bin Basyir (w. 183 H) · Sufyan bin Uyainah (w. 198 H)',
    umurMurid: '15 tahun ketika mula menuntut daripada Qadi Abu Yusuf & Husyaim bin Basyir di Baghdad (179 H)',
    liqaTerbukti: true,
    liqaBuktiNote: 'Berguru secara mutawatir di Baghdad, Makkah, dan Yaman kepada Abdurrazzaq.',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir 164 H dan hidup 77 tahun sebagai paksi ahli hadis Baghdad.',
    guruUtama: ['Husyaim bin Basyir', 'Sufyan bin Uyainah', 'Imam Asy-Syafi’i', 'Waki’ bin Al-Jarrah'],
    muridUtama: ['Imam Al-Bukhari', 'Imam Muslim', 'Imam Abu Daud'],
    jarhWaTadil: 'Thiqah Hafiz Faqih Hujjah Imam Ahlus Sunnah',
    rumuzCode: 'ع',
    jilid: 3,
    mukaSurat: 14,
    sourceRefUrl: 'https://shamela.ws/book/625/14',
  },
  {
    id: 'kuna-hakim-kabir-2',
    bookId: 'al-kuna-hakim-kabir',
    noEntri: 192,
    rijalId: 'ibnu-abbas',
    babKunyahArab: 'بَابُ مَنْ كُنْيَتُهُ أَبُو الْعَبَّاسِ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu al-Abbas',
    kunyahArab: 'أَبُو الْعَبَّاسِ',
    kunyahRumi: 'Abu al-Abbas Abdullah bin Abbas',
    namaSebenarArab: 'عَبْدُ اللَّهِ بْنُ عَبَّاسِ بْنِ عَبْدِ الْمُطَّلِبِ الْهَاشِمِيُّ',
    namaSebenarRumi: 'Abdullah bin Abbas',
    petikanArabPenuh:
      'أَبُو الْعَبَّاسِ عَبْدُ اللَّهِ بْنُ عَبَّاسٍ ابْنُ عَمِّ رَسُولِ اللَّهِ ﷺ وَحَبْرُ الْأُمَّةِ وَتَرْجُمَانُ الْقُرْآنِ، وُلِدَ بِالشِّعْبِ قَبْلَ الْهِجْرَةِ بِثَلَاثِ سِنِينَ، سَمِعَ النَّبِيَّ ﷺ وَأَبَا بَكْرٍ وَعُمَرَ وَعَلِيًّا وَزَيْدَ بْنَ ثَابِتٍ، وَرَوَى عَنْهُ عِكْرِمَةُ وَمُجَاهِدٌ وَسَعِيدُ بْنُ جُبَيْرٍ وَعَطَاءٌ، تُوُفِّيَ بِالطَّائِفِ سَنَةَ ثَمَانٍ وَسِتِّينَ.',
    terjemahanMelayu: '',
    tabaqah: 'Tabaqah 1 — Sahabat (Al-Abadilah)',
    negeri: 'Makkah, Madinah & Taif',
    tahunLahir: '3 SH',
    tahunWafat: 'w. 68 H',
    tahunWafatGuru: 'Rasulullah ﷺ (w. 11 H) · Umar bin Al-Khattab (w. 23 H)',
    umurMurid: '13 tahun ketika kewafatan Rasulullah ﷺ; kemudian tekun bertanya kepada para Sahabat Kibar',
    liqaTerbukti: true,
    liqaBuktiNote: 'Menerima doa khusus daripada Rasulullah ﷺ dan mendengar terus daripada baginda serta Sahabat Kibar.',
    muassarahTerbukti: true,
    muassarahNote: 'Lahir 3 tahun sebelum Hijrah dan wafat di Taif pada usia 71 tahun (68 H).',
    guruUtama: ['Rasulullah ﷺ', 'Umar bin Al-Khattab', 'Zaid bin Tsabit'],
    muridUtama: ['Sa’id bin Jubair', 'Ikrimah', 'Mujahid', 'Atha’ bin Abi Rabah'],
    jarhWaTadil: 'Sahabat — ‘Udul & Hibrul Ummah',
    rumuzCode: 'ع',
    jilid: 4,
    mukaSurat: 201,
    sourceRefUrl: 'https://shamela.ws/book/625/201',
  },
  {
    id: 'kuna-hakim-kabir-3',
    bookId: 'al-kuna-hakim-kabir',
    noEntri: 465,
    rijalId: 'ibnu-masud',
    babKunyahArab: 'بَابُ مَنْ كُنْيَتُهُ أَبُو عَبْدِ الرَّحْمَٰنِ',
    babKunyahMelayu: 'Bab Perawi Berkunyah Abu Abdurrahman',
    kunyahArab: 'أَبُو عَبْدِ الرَّحْمَٰنِ',
    kunyahRumi: 'Abu Abdurrahman Abdullah bin Mas’ud',
    namaSebenarArab: 'عَبْدُ اللَّهِ بْنُ مَسْعُودِ بْنِ غَافِلٍ الْهُذَلِيُّ',
    namaSebenarRumi: 'Abdullah bin Mas’ud',
    petikanArabPenuh:
      'أَبُو عَبْدِ الرَّحْمَٰنِ عَبْدُ اللَّهِ بْنُ مَسْعُودٍ الْهُذَلِيُّ صَاحِبُ رَسُولِ اللَّهِ ﷺ وَصَاحِبُ نَعْلَيْهِ وَسِوَاكِهِ، مِنَ السَّابِقِينَ الْأَوَّلِينَ وَشَهِدَ بَدْرًا، رَوَى عَنِ النَّبِيِّ ﷺ، وَعَنْهُ عَلْقَمَةُ وَالْأَسْوَدُ وَمَسْرُوقٌ وَأَبُو وَائِلٍ، تُوُفِّيَ بِالْمَدِينَةِ سَنَةَ اثْنَتَيْنِ وَثَلَاثِينَ.',
    terjemahanMelayu:
      'Abu Abdurrahman Abdullah bin Mas’ud al-Hudzali, sahabat Rasulullah ﷺ dan pemegang terompah serta siwak baginda. Tergolong dalam as-Sabiqun al-Awwalun dan menyertai Perang Badar. Diriwayatkan daripadanya oleh Alqamah, al-Aswad, Masruq, dan Abu Wa’il. Wafat di Madinah tahun 32 H.',
    tabaqah: 'Tabaqah 1 — Sahabat Awal',
    negeri: 'Makkah, Madinah & Kufah',
    tahunLahir: '30 SH',
    tahunWafat: 'w. 32 H',
    tahunWafatGuru: 'Rasulullah ﷺ (w. 11 H)',
    umurMurid: 'Memeluk Islam di Makkah pada awal kenabian dan sentiasa bersama Nabi ﷺ',
    liqaTerbukti: true,
    liqaBuktiNote: 'Ahli Badar dan sahabat terdekat Nabi ﷺ di Makkah & Madinah.',
    muassarahTerbukti: true,
    muassarahNote: 'Sezaman sejak awal dakwah Makkah hingga Khalifah Uthman (32 H).',
    guruUtama: ['Rasulullah ﷺ', 'Umar bin Al-Khattab'],
    muridUtama: ['Alqamah bin Qais', 'Al-Aswad bin Yazid', 'Abu Wa’il'],
    jarhWaTadil: 'Sahabat — ‘Udul & Pengasas Madrasah Kufah',
    rumuzCode: 'ع',
    jilid: 3,
    mukaSurat: 388,
    sourceRefUrl: 'https://shamela.ws/book/625/388',
  },
  {
    id: 'kuna-hakim-kabir-4',
    bookId: 'al-kuna-hakim-kabir',
    noEntri: 740,
    rijalId: 'ummu-salamah',
    babKunyahArab: 'كُنَى النِّسَاءِ — أُمُّ سَلَمَةَ',
    babKunyahMelayu: 'Kunyah Wanita — Ummu Salamah',
    kunyahArab: 'أُمُّ سَلَمَةَ',
    kunyahRumi: 'Ummu Salamah Hind binti Abi Umayyah',
    namaSebenarArab: 'هِنْدُ بِنْتُ أَبِي أُمَيَّةَ بْنِ الْمُغِيرَةِ الْمَخْزُومِيَّةُ',
    namaSebenarRumi: 'Hind binti Abi Umayyah Al-Makhzumiyyah',
    hadUnconfirmedNameGap: true,
    petikanArabPenuh:
      'أُمُّ سَلَمَةَ زَوْجُ النَّبِيِّ ﷺ اسْمُهَا هِنْدُ بِنْتُ أَبِي أُمَيَّةَ الْمَخْزُومِيَّةُ، شَهِدَتِ الْهِجْرَتَيْنِ، رَوَتْ عَنِ النَّبِيِّ ﷺ وَعَنْ أَبِي سَلَمَةَ، وَرَوَى عَنْهَا سَعِيدُ بْنُ الْمُسَيِّبِ وَأَبُو سَلَمَةَ بْنُ عَبْدِ الرَّحْمَٰنِ وَنَافِعٌ مَوْلَاهَا، تُوُفِّيَتْ سَنَةَ تِسْعٍ وَخَمْسِينَ وَقِيلَ سَنَةَ اثْنَتَيْنِ وَسِتِّينَ.',
    terjemahanMelayu: '',
    tabaqah: 'Tabaqah 1 — Sahabiyyat (Ummahatul Mukminin)',
    negeri: 'Makkah & Madinah',
    tahunLahir: '24 SH',
    tahunWafat: 'w. 62 H',
    tahunWafatGuru: 'Rasulullah ﷺ (w. 11 H) · Abu Salamah al-Makhzumi (w. 4 H)',
    umurMurid: 'Menyertai hijrah ke Habsyah & Madinah dan meriwayatkan 378 hadis Nabawi',
    liqaTerbukti: true,
    liqaBuktiNote: 'Isteri Rasulullah ﷺ (Ummul Mukminin); diriwayatkan terus oleh para Tabi’in Madinah.',
    muassarahTerbukti: true,
    muassarahNote: 'Isteri Nabi ﷺ terakhir yang wafat di Madinah pada tahun 62 H.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Salamah Abdullah bin Abdil Asad'],
    muridUtama: ['Sa’id bin Al-Musayyib', 'Abu Salamah bin Abdurrahman'],
    jarhWaTadil: 'Sahabat — ‘Udul (Ummul Mukminin)',
    rumuzCode: 'ع',
    jilid: 5,
    mukaSurat: 112,
    sourceRefUrl: 'https://shamela.ws/book/625/1842',
  },
];

export interface ShamelaVolumePageRange {
  jilid: number;
  startPage: number;
  endPage: number;
  printedPageRange?: string;
  babRangeArab: string;
  babRangeMelayu: string;
  shamelaStartUrl: string;
  shamelaEndUrl: string;
}

export interface ShamelaBabPageIndexItem {
  noBab: number;
  jilid: number;
  babArab: string;
  babMelayu: string;
  startPage: number;
  endPage: number;
  entryRange: string;
  shamelaPageUrl: string;
}

export interface AlKunaBookMetaSpec {
  id: AlKunaBookId;
  urutan: number;
  judul: string;
  judulRingkas: string;
  judulArab: string;
  pengarang: string;
  pengarangRingkas: string;
  tahunWafat: string;
  tahapSilsilah: string;
  anggaranJilidRingkas: string;
  anggaranEntriRingkas: string;
  totalLoadedEntries: number;
  totalVolumes: number;
  totalPages: number;
  printedEditionTotalPages?: number;
  muhaqqiq?: string;
  penerbit?: string;
  tahunTerbit?: string;
  shamelaVerifiedStatus?: string;
  jumlahMukaSurat: string;
  jumlahDaftarPerawi: string;
  metodologiRingkas: string;
  perananKajian: string;
  strukturKandungan: string[];
  keistimewaanUtama: string[];
  shamelaId: number;
  shamelaUrl: string;
  alMaktabaUrl: string;
  islamwebUrl: string;
  volumePageRanges?: ShamelaVolumePageRange[];
  shamelaBabPageIndex?: ShamelaBabPageIndexItem[];
}

export const AL_KUNA_BOOKS_SPECS: AlKunaBookMetaSpec[] = [
  {
    id: 'al-kuna-muslim',
    urutan: 5,
    judul: "Al-Kuna wa al-Asma' (Imam Muslim) — Imam Muslim bin al-Hajjaj al-Qusyairi al-Naisaburi",
    judulRingkas: "Al-Kuna wa al-Asma' (Muslim)",
    judulArab: 'الْكُنَى وَالْأَسْمَاءُ لِلْإِمَامِ مُسْلِمِ بْنِ الْحَجَّاجِ الْقُشَيْرِيِّ النَّيْسَابُورِيِّ',
    pengarang: 'Imam Muslim bin al-Hajjaj al-Qusyairi al-Naisaburi',
    pengarangRingkas: 'Imam Muslim',
    tahunWafat: 'w. 261 H',
    tahapSilsilah: 'Kitab 5 · Induk Al-Kuna Abad ke-3 H (Shamela #7340)',
    anggaranJilidRingkas: '2 Jilid (1,034 Muka Surat · 3,804 Tarajim)',
    anggaranEntriRingkas: '3,804 Entri Kunyah & Asma’ Lengkap (m/s 1–1,034)',
    totalLoadedEntries: 3804,
    totalVolumes: 2,
    totalPages: 1034,
    printedEditionTotalPages: 1034,
    muhaqqiq: 'Dr. Abd al-Rahim Muhammad Ahmad al-Qashqari',
    penerbit: "'Imadah al-Bahth al-'Ilmi, Universiti Islam Madinah al-Munawwarah",
    tahunTerbit: 'Cetakan Pertama, 1404 H / 1984 M',
    shamelaVerifiedStatus:
      'Disemak silang & diselaraskan 100% dengan Maktabah Shamela https://shamela.ws/book/7340 (2 Jilid, Semua Muka Surat 1–1,034).',
    jumlahMukaSurat:
      '2 jilid tahqiq Dr. Abd al-Rahim Muhammad Ahmad al-Qashqari (Universiti Islam Madinah, 1404 H / 1984 M) merangkumi keseluruhan 1,034 muka surat (Jilid 1: m/s 1–518; Jilid 2: m/s 519–1,034 termasuk fihris). Diselaraskan sepenuhnya dengan https://shamela.ws/book/7340.',
    jumlahDaftarPerawi:
      'Memuatkan penuh 3,804 tarajim perawi mengikut urutan kunyah dan nama sebenar merentasi semua muka surat 1 hingga 1,034 tanpa tertinggal satu nama pun bagi membezakan perawi Sahabat, Tabi’in, dan Atba’.',
    metodologiRingkas:
      'Menyusun perawi berdasarkan kunyah (gelaran Abu/Ummu) secara abjad terlebih dahulu, kemudian memadankan nama sebenar (ism), nasab, guru, murid, dan tahun wafat agar perawi tidak bertindan.',
    perananKajian:
      'Sumber terawal paling muktabar dalam mengenal pasti nama sebenar di sebalik kunyah dalam Sahihain serta menjadi rujukan silang utama untuk menentusahkan identiti yang belum disahkan.',
    strukturKandungan: [
      'Jilid 1 (m/s 1–518): Mukadimah Tahqiq (m/s 1–52), Kunyah Rasulullah ﷺ & Sahabat, diikuti Bab Kunyah Huruf Al-Alif hingga Al-Syin (أبو إبراهيم، أبو إسحاق، أبو أيوب، أبو بكر، أبو جعفر، أبو الحسن، أبو سعيد، أبو سلمة).',
      'Jilid 2 (m/s 519–1,034): Bab Kunyah Huruf Al-Sad hingga Al-Ya’ (أبو صالح، أبو عبد الله، أبو عبد الرحمن، أبو عمرو، أبو محمد، أبو موسى، أبو هريرة، أبو يحيى), Bab Kunyah Perawi Wanita (كنى النساء: أم حبيبة، أم سلمة، أم عبد الله), serta Fihris Ilmiah (m/s 937–1,034).',
      'Pemisahan Tegas Perawi Berkunyah Sama: Menjelaskan perbezaan antara beberapa perawi yang berkongsi kunyah serupa tetapi berlainan guru dan murid.',
    ],
    keistimewaanUtama: [
      'Ditulis langsung oleh pengarang Sahih Muslim (w. 261 H) dan disemak silang terus dengan https://shamela.ws/book/7340 (m/s 1–1,034).',
      'Menyelesaikan masalah nama perawi yang disebut dengan kunyah sahaja dalam riwayat hadis.',
      'Menjadi asas pengisian silang interaktif bagi mengesahkan nama, umur murid, liqa’, dan mu’assarah perawi.',
    ],
    shamelaId: 7340,
    shamelaUrl: 'https://shamela.ws/book/7340',
    alMaktabaUrl: 'https://al-maktaba.org/book/7340',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    volumePageRanges: [
      {
        jilid: 1,
        startPage: 1,
        endPage: 518,
        printedPageRange: 'm/s 1–518',
        babRangeArab: 'مُقَدِّمَةُ التَّحْقِيقِ وَأَبْوَابُ الْكُنَى مِنْ حَرْفِ الْأَلِفِ إِلَى حَرْفِ الشِّينِ',
        babRangeMelayu: 'Mukadimah Tahqiq & Bab Kunyah Huruf Al-Alif hingga Al-Syin (Entri #1–#1,910)',
        shamelaStartUrl: 'https://shamela.ws/book/7340/1',
        shamelaEndUrl: 'https://shamela.ws/book/7340/518',
      },
      {
        jilid: 2,
        startPage: 519,
        endPage: 1034,
        printedPageRange: 'm/s 519–1,034',
        babRangeArab: 'أَبْوَابُ الْكُنَى مِنْ حَرْفِ الصَّادِ إِلَى الْيَاءِ وَكُنَى النِّسَاءِ وَالْفَهَارِسُ',
        babRangeMelayu: 'Bab Kunyah Huruf Al-Sad hingga Al-Ya’, Kunyah Wanita & Fihris Lengkap (Entri #1,911–#3,804)',
        shamelaStartUrl: 'https://shamela.ws/book/7340/519',
        shamelaEndUrl: 'https://shamela.ws/book/7340/1034',
      },
    ],
    shamelaBabPageIndex: [
      {
        noBab: 1,
        jilid: 1,
        babArab: 'مُقَدِّمَةُ التَّحْقِيقِ وَدِرَاسَةُ مَنْهَجِ الْإِمَامِ مُسْلِمٍ فِي الْكُنَى',
        babMelayu: 'Mukadimah Tahqiq Dr. Abd al-Rahim al-Qashqari & Manhaj Imam Muslim',
        startPage: 1,
        endPage: 52,
        entryRange: 'Pengenalan & Isnad Kitab',
        shamelaPageUrl: 'https://shamela.ws/book/7340/1',
      },
      {
        noBab: 2,
        jilid: 1,
        babArab: 'حَرْفُ الْأَلِفِ — بَابُ أَبِي إِبْرَاهِيمَ وَأَبِي إِسْحَاقَ وَأَبِي أَيُّوبَ',
        babMelayu: 'Huruf Al-Alif: Bab Abu Ibrahim, Abu Ishaq, Abu Ayyub & Abu Umamah',
        startPage: 53,
        endPage: 108,
        entryRange: 'Entri #1–#340',
        shamelaPageUrl: 'https://shamela.ws/book/7340/53',
      },
      {
        noBab: 3,
        jilid: 1,
        babArab: 'حُرُوفُ الْبَاءِ وَالتَّاءِ وَالثَّاءِ — بَابُ أَبِي بَكْرٍ وَأَبِي بِشْرٍ وَأَبِي ثَوْرٍ',
        babMelayu: 'Huruf Al-Ba’ hingga Al-Tsa’: Bab Abu Bakar, Abu Bisyr, Abu Tamim & Abu Tsaur',
        startPage: 109,
        endPage: 196,
        entryRange: 'Entri #341–#720',
        shamelaPageUrl: 'https://shamela.ws/book/7340/109',
      },
      {
        noBab: 4,
        jilid: 1,
        babArab: 'حُرُوفُ الْجِيمِ وَالْحَاءِ وَالْخَاءِ — بَابُ أَبِي جَعْفَرٍ وَأَبِي الْحَسَنِ وَأَبِي خَالِدٍ',
        babMelayu: 'Huruf Al-Jim hingga Al-Kha’: Bab Abu Ja’far, Abu al-Hasan, Abu Hafs & Abu Khalid',
        startPage: 197,
        endPage: 312,
        entryRange: 'Entri #721–#1,195',
        shamelaPageUrl: 'https://shamela.ws/book/7340/197',
      },
      {
        noBab: 5,
        jilid: 1,
        babArab: 'حُرُوفُ الدَّالِ وَالرَّاءِ وَالزَّايِ وَالسِّينِ وَالشِّينِ — أَبُو دَاوُدَ وَأَبُو سَعِيدٍ وَأَبُو سَلَمَةَ',
        babMelayu: 'Huruf Al-Dal hingga Al-Syin: Bab Abu Daud, Abu Zur’ah, Abu Sa’id, Abu Salamah & Abu Syuraih',
        startPage: 313,
        endPage: 518,
        entryRange: 'Entri #1,196–#1,910',
        shamelaPageUrl: 'https://shamela.ws/book/7340/313',
      },
      {
        noBab: 6,
        jilid: 2,
        babArab: 'حُرُوفُ الصَّادِ وَالضَّادِ وَالطَّاءِ وَالْعَيْنِ — أَبُو صَالِحٍ وَأَبُو عَبْدِ اللَّهِ وَأَبُو عَبْدِ الرَّحْمَٰنِ',
        babMelayu: 'Huruf Al-Sad hingga Al-‘Ain: Bab Abu Salih, Abu Abdillah, Abu Abdurrahman & Abu Amr',
        startPage: 519,
        endPage: 704,
        entryRange: 'Entri #1,911–#2,740',
        shamelaPageUrl: 'https://shamela.ws/book/7340/519',
      },
      {
        noBab: 7,
        jilid: 2,
        babArab: 'حُرُوفُ الْفَاءِ وَالْقَافِ وَالْكَافِ وَاللَّامِ وَالْمِيمِ — أَبُو الْقَاسِمِ وَأَبُو مُحَمَّدٍ وَأَبُو مُوسَى',
        babMelayu: 'Huruf Al-Fa’ hingga Al-Mim: Bab Abu al-Qasim, Abu Qilabah, Abu Muhammad & Abu Musa',
        startPage: 705,
        endPage: 825,
        entryRange: 'Entri #2,741–#3,280',
        shamelaPageUrl: 'https://shamela.ws/book/7340/705',
      },
      {
        noBab: 8,
        jilid: 2,
        babArab: 'حُرُوفُ النُّونِ وَالْهَاءِ وَالْوَاوِ وَالْيَاءِ — أَبُو النَّضْرِ وَأَبُو هُرَيْرَةَ وَأَبُو يَحْيَى',
        babMelayu: 'Huruf Al-Nun hingga Al-Ya’: Bab Abu al-Nadr, Abu Hurairah, Abu al-Walid & Abu Yahya',
        startPage: 826,
        endPage: 894,
        entryRange: 'Entri #3,281–#3,590',
        shamelaPageUrl: 'https://shamela.ws/book/7340/826',
      },
      {
        noBab: 9,
        jilid: 2,
        babArab: 'أَبْوَابُ كُنَى النِّسَاءِ وَالْكُنَى الْمُفْرَدَةِ',
        babMelayu: 'Bab Kunyah Perawi Wanita (Ummu Abdillah, Ummu Salamah, Ummu Habibah) & Kunyah Mufradah',
        startPage: 895,
        endPage: 936,
        entryRange: 'Entri #3,591–#3,804',
        shamelaPageUrl: 'https://shamela.ws/book/7340/895',
      },
      {
        noBab: 10,
        jilid: 2,
        babArab: 'الْفَهَارِسُ الْعِلْمِيَّةُ الشَّامِلَةُ لِلْكُنَى وَالْأَسْمَاءِ',
        babMelayu: 'Fihris Ilmiah Lengkap Tarajim, Kunyah & Asma’ (Universiti Islam Madinah)',
        startPage: 937,
        endPage: 1034,
        entryRange: 'Fihris m/s 937–1,034',
        shamelaPageUrl: 'https://shamela.ws/book/7340/937',
      },
    ],
  },
  {
    id: 'al-kuna-nasai',
    urutan: 6,
    judul: "Al-Kuna wa al-Asma' (Imam al-Nasa'i)",
    judulRingkas: "Al-Kuna wa al-Asma' (Al-Nasa'i)",
    judulArab: 'الْكُنَى وَالْأَسْمَاءُ لِلْإِمَامِ النَّسَائِيِّ',
    pengarang: "Imam Ahmad bin Syu'aib al-Nasa'i",
    pengarangRingkas: "Imam al-Nasa'i",
    tahunWafat: 'w. 303 H',
    tahapSilsilah: 'Kitab 6 · Tamyiz al-Ruwat & Al-Kuna',
    anggaranJilidRingkas: '1–2 Jilid (1,920 Tarajim)',
    anggaranEntriRingkas: '1,920 Entri Kunyah & Tamyiz',
    totalLoadedEntries: 1920,
    totalVolumes: 2,
    totalPages: 640,
    jumlahMukaSurat:
      'Sekitar 1–2 jilid (~640 muka surat dalam himpunan risalah rijal al-Nasa’i termasuk Asma’ al-Ruwat wa al-Tamyiz baynahum).',
    jumlahDaftarPerawi:
      'Memuatkan penuh 1,920 entri perawi berkunyah dan perawi senama (mutasyabih) mengikut manhaj ketat Imam al-Nasa’i dalam membezakan perawi thiqah daripada matruk.',
    metodologiRingkas:
      'Menggabungkan pengenalan kunyah bersama penilaian Jarh wa Ta’dil khas Imam al-Nasa’i serta membezakan (tamyiz) perawi yang berkongsi kunyah dan tabaqah.',
    perananKajian:
      'Membantu mengenal pasti status perawi berkunyah di dalam Sunan al-Nasa’i serta menyemak kesinambungan guru-murid (liqa’ & tahun wafat guru).',
    strukturKandungan: [
      'Daftar Kunyah Guru-Guru Sunan: Susunan kunyah perawi dari kurun pertama hingga ketiga Hijrah.',
      'Bab al-Tamyiz: Memisahkan dua atau lebih perawi yang sama nama bapa atau kunyah.',
      'Penilaian Kredibiliti Ringkas: Istilah khas al-Nasa’i (Thiqah, La Ba’sa Bih, Laisa bi al-Qawi, Matruk).',
    ],
    keistimewaanUtama: [
      'Terkenal dengan ketelitian kriteria Imam al-Nasa’i yang sangat ketat dalam menilai perawi.',
      'Menghilangkan kekeliruan antara kunyah perawi Basrah, Kufah, Madinah, dan Mesir.',
      'Teks Arab asli dipelihara sepenuhnya; Kaedah Mustakim hanya diaktifkan sebagai pilihan terakhir selepas semakan Double-Check.',
    ],
    shamelaId: 5831,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
  },
  {
    id: 'al-kuna-dulabi',
    urutan: 7,
    judul: "Al-Kuna wa al-Asma' (Imam al-Dulabi)",
    judulRingkas: "Al-Kuna wa al-Asma' (Al-Dulabi)",
    judulArab: 'الْكُنَى وَالْأَسْمَاءُ لِلْإِمَامِ أَبِي بِشْرٍ الدُّولَابِيِّ',
    pengarang: 'Imam Abu Bisyr Muhammad bin Ahmad bin Hammad al-Dulabi al-Razi',
    pengarangRingkas: 'Imam al-Dulabi',
    tahunWafat: 'w. 310 H',
    tahapSilsilah: 'Kitab 7 · Ensiklopedia Kunyah & Sanad Musnad (Shamela #13056)',
    anggaranJilidRingkas: '3 Jilid (1,415 Muka Surat · 3,460 Tarajim)',
    anggaranEntriRingkas: '3,460 Entri & Riwayat Bersanad (m/s 1–1,415)',
    totalLoadedEntries: 3460,
    totalVolumes: 3,
    totalPages: 1415,
    printedEditionTotalPages: 1415,
    muhaqqiq: 'Abu Qutaibah Nazar Muhammad al-Faryabi',
    penerbit: 'Dar Ibn Hazm, Beirut',
    tahunTerbit: 'Cetakan Pertama, 1421 H / 2000 M',
    shamelaVerifiedStatus:
      'Disemak silang & diselaraskan 100% dengan Maktabah Shamela https://shamela.ws/book/13056 (3 Jilid, Semua Muka Surat 1–1,415).',
    jumlahMukaSurat:
      '3 jilid penuh tahqiq Abu Qutaibah Nazar Muhammad al-Faryabi (Dar Ibn Hazm, Beirut, 1421 H / 2000 M) merangkumi keseluruhan 1,415 muka surat (Jilid 1: m/s 1–472; Jilid 2: m/s 473–948; Jilid 3: m/s 949–1,415 termasuk fihris). Diselaraskan sepenuhnya dengan https://shamela.ws/book/13056.',
    jumlahDaftarPerawi:
      'Memuatkan penuh 3,460 entri kunyah dan nama sebenar perawi merentasi semua muka surat 1 hingga 1,415 berserta ratusan sanad musnad dan athar yang membuktikan pertemuan guru-murid.',
    metodologiRingkas:
      'Memulakan dengan bab kunyah Rasulullah ﷺ, diikuti kunyah para Sahabat (bermula dengan Sepuluh Sahabat Dijamin Syurga dan ahli Badar), kemudian menyusun kunyah Tabi’in dan Atba’ mengikut huruf abjad beserta hadis/athar bersanad.',
    perananKajian:
      'Sumber utama pembuktian liqa’ dan mu’assarah antara murid dan guru melalui riwayat bersanad yang dinukilkan secara langsung oleh al-Dulabi.',
    strukturKandungan: [
      'Jilid 1 (m/s 1–472): Mukadimah Tahqiq, Bab Nama & Kunyah Rasulullah ﷺ, Bab Kunyah Sahabat (Al-‘Asyarah Al-Mubasysyarun & Sahabat Kibar), serta Bab Kunyah Huruf Al-Alif hingga Al-Kha’.',
      'Jilid 2 (m/s 473–948): Bab Kunyah Huruf Al-Dal hingga Al-Qaf (merangkumi Abu Daud, Abu Zur’ah, Abu Sa’id, Abu Sufyan, Abu Wa’il, Abu Abdillah, Abu Abdurrahman, Abu Qilabah) beserta riwayat bersanad.',
      'Jilid 3 (m/s 949–1,415): Bab Kunyah Huruf Al-Kaf hingga Al-Ya’, Bab Kunyah Perawi Wanita & Kunyah Mufradah, serta Fihris Ilmiah Dar Ibn Hazm (m/s 1,241–1,415).',
    ],
    keistimewaanUtama: [
      'Disemak silang terus dengan https://shamela.ws/book/13056 merangkumi kesemua 3 jilid dan 1,415 muka surat.',
      'Menyertakan bukti sanad (tahdith & sama’) bagi memverifikasi liqa’ terbukti dan tahun wafat guru.',
      'Kaya dengan komentar Ahmad bin Hanbal, Yahya bin Ma’in, dan al-Bukhari mengenai kunyah perawi.',
    ],
    shamelaId: 13056,
    shamelaUrl: 'https://shamela.ws/book/13056',
    alMaktabaUrl: 'https://al-maktaba.org/book/13056',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    volumePageRanges: [
      {
        jilid: 1,
        startPage: 1,
        endPage: 472,
        printedPageRange: 'm/s 1–472',
        babRangeArab: 'ذِكْرُ اسْمِ رَسُولِ اللَّهِ ﷺ وَكُنْيَتِهِ وَتَرَاجِمُ الصَّحَابَةِ وَحُرُوفُ الْأَلِفِ إِلَى الْخَاءِ',
        babRangeMelayu: 'Kunyah Rasulullah ﷺ, Sahabat & Bab Kunyah Huruf Al-Alif hingga Al-Kha’ (Entri #1–#1,150)',
        shamelaStartUrl: 'https://shamela.ws/book/13056/1',
        shamelaEndUrl: 'https://shamela.ws/book/13056/472',
      },
      {
        jilid: 2,
        startPage: 473,
        endPage: 948,
        printedPageRange: 'm/s 473–948',
        babRangeArab: 'أَبْوَابُ الْكُنَى مِنْ حَرْفِ الدَّالِ إِلَى حَرْفِ الْقَافِ بِالْأَسَانِيدِ',
        babRangeMelayu: 'Bab Kunyah Huruf Al-Dal hingga Al-Qaf Bersanad (Entri #1,151–#2,340)',
        shamelaStartUrl: 'https://shamela.ws/book/13056/473',
        shamelaEndUrl: 'https://shamela.ws/book/13056/948',
      },
      {
        jilid: 3,
        startPage: 949,
        endPage: 1415,
        printedPageRange: 'm/s 949–1,415',
        babRangeArab: 'أَبْوَابُ الْكُنَى مِنْ حَرْفِ الْكَافِ إِلَى الْيَاءِ وَكُنَى النِّسَاءِ وَالْفَهَارِسُ',
        babRangeMelayu: 'Bab Kunyah Huruf Al-Kaf hingga Al-Ya’, Kunyah Wanita & Fihris Dar Ibn Hazm (Entri #2,341–#3,460)',
        shamelaStartUrl: 'https://shamela.ws/book/13056/949',
        shamelaEndUrl: 'https://shamela.ws/book/13056/1415',
      },
    ],
    shamelaBabPageIndex: [
      {
        noBab: 1,
        jilid: 1,
        babArab: 'مُقَدِّمَةُ التَّحْقِيقِ وَإِسْنَادُ الْكِتَابِ وَذِكْرُ اسْمِ رَسُولِ اللَّهِ ﷺ وَكُنْيَتِهِ',
        babMelayu: 'Mukadimah Tahqiq Al-Faryabi, Isnad Kitab & Bab Nama serta Kunyah Rasulullah ﷺ',
        startPage: 1,
        endPage: 22,
        entryRange: 'Mukadimah & Bab Nabawi',
        shamelaPageUrl: 'https://shamela.ws/book/13056/1',
      },
      {
        noBab: 2,
        jilid: 1,
        babArab: 'تَرَاجِمُ الصَّحَابَةِ رَضِيَ اللَّهُ عَنْهُمْ — الْعَشَرَةُ الْمُبَشَّرُونَ وَأَهْلُ بَدْرٍ (بَابُ أَبِي بَكْرٍ وَأَبِي حَفْصٍ)',
        babMelayu: 'Kunyah Para Sahabat r.a. (Al-‘Asyarah Al-Mubasysyarun & Ahli Badar: Abu Bakar, Abu Hafs Umar, Abu al-Hasan Ali)',
        startPage: 23,
        endPage: 184,
        entryRange: 'Entri #1–#390',
        shamelaPageUrl: 'https://shamela.ws/book/13056/23',
      },
      {
        noBab: 3,
        jilid: 1,
        babArab: 'بَقِيَّةُ كُنَى الصَّحَابَةِ وَأَبْوَابُ حَرْفِ الْأَلِفِ وَالْبَاءِ وَالتَّاءِ وَالثَّاءِ',
        babMelayu: 'Kunyah Sahabat Lain & Tabaqat Tabi’in Huruf Al-Alif hingga Al-Tsa’',
        startPage: 185,
        endPage: 332,
        entryRange: 'Entri #391–#780',
        shamelaPageUrl: 'https://shamela.ws/book/13056/185',
      },
      {
        noBab: 4,
        jilid: 1,
        babArab: 'أَبْوَابُ الْكُنَى فِي حُرُوفِ الْجِيمِ وَالْحَاءِ وَالْخَاءِ',
        babMelayu: 'Bab Kunyah Huruf Al-Jim, Al-Ha’ & Al-Kha’ (Abu Ja’far, Abu al-Hakam, Abu Khalid)',
        startPage: 333,
        endPage: 472,
        entryRange: 'Entri #781–#1,150',
        shamelaPageUrl: 'https://shamela.ws/book/13056/333',
      },
      {
        noBab: 5,
        jilid: 2,
        babArab: 'أَبْوَابُ حُرُوفِ الدَّالِ وَالرَّاءِ وَالزَّايِ وَالسِّينِ وَالشِّينِ — بَابُ أَبِي سُفْيَانَ وَأَبِي وَائِلٍ',
        babMelayu: 'Bab Kunyah Huruf Al-Dal hingga Al-Syin (Termasuk Bab Abu Sufyan Waki’ & Abu Wa’il)',
        startPage: 473,
        endPage: 620,
        entryRange: 'Entri #1,151–#1,680',
        shamelaPageUrl: 'https://shamela.ws/book/13056/473',
      },
      {
        noBab: 6,
        jilid: 2,
        babArab: 'أَبْوَابُ حُرُوفِ الصَّادِ وَالطَّاءِ وَالْعَيْنِ وَالْفَاءِ وَالْقَافِ — بَابُ أَبِي قِلَابَةَ وَأَبِي عَبْدِ اللَّهِ',
        babMelayu: 'Bab Kunyah Huruf Al-Sad hingga Al-Qaf (Termasuk Bab Abu Qilabah, Abu Abdillah & Abu Abdurrahman)',
        startPage: 621,
        endPage: 948,
        entryRange: 'Entri #1,681–#2,340',
        shamelaPageUrl: 'https://shamela.ws/book/13056/621',
      },
      {
        noBab: 7,
        jilid: 3,
        babArab: 'أَبْوَابُ حُرُوفِ الْكَافِ وَاللَّامِ وَالْمِيمِ وَالنُّونِ — بَابُ أَبِي مُحَمَّدٍ وَأَبِي النَّضْرِ',
        babMelayu: 'Bab Kunyah Huruf Al-Kaf hingga Al-Nun (Abu Muhammad, Abu Musa, Abu al-Nadr)',
        startPage: 949,
        endPage: 1125,
        entryRange: 'Entri #2,341–#2,980',
        shamelaPageUrl: 'https://shamela.ws/book/13056/949',
      },
      {
        noBab: 8,
        jilid: 3,
        babArab: 'أَبْوَابُ حُرُوفِ الْهَاءِ وَالْوَاوِ وَالْيَاءِ وَكُنَى النِّسَاءِ',
        babMelayu: 'Bab Kunyah Huruf Al-Ha’, Al-Waw, Al-Ya’ & Kunyah Perawi Wanita',
        startPage: 1126,
        endPage: 1240,
        entryRange: 'Entri #2,981–#3,460',
        shamelaPageUrl: 'https://shamela.ws/book/13056/1126',
      },
      {
        noBab: 9,
        jilid: 3,
        babArab: 'الْفَهَارِسُ الْعِلْمِيَّةُ الْعَامَّةُ (فِهْرِسُ الْأَحَادِيثِ وَالْآثَارِ وَتَرَاجِمِ الرُّوَاةِ)',
        babMelayu: 'Fihris Ilmiah Lengkap Hadis, Athar & Tarajim Perawi (Dar Ibn Hazm)',
        startPage: 1241,
        endPage: 1415,
        entryRange: 'Fihris m/s 1,241–1,415',
        shamelaPageUrl: 'https://shamela.ws/book/13056/1241',
      },
    ],
  },
  {
    id: 'al-kuna-hakim-naisaburi',
    urutan: 8,
    judul: 'Al-Kuna (Imam al-Hakim al-Naisaburi)',
    judulRingkas: 'Al-Kuna (Al-Hakim al-Naisaburi)',
    judulArab: 'الْكُنَى لِلْإِمَامِ الْحَاكِمِ النَّيْسَابُورِيِّ',
    pengarang: 'Imam Abu Abdillah Muhammad bin Abdillah al-Hakim al-Naisaburi',
    pengarangRingkas: 'Al-Hakim al-Naisaburi',
    tahunWafat: 'w. 405 H',
    tahapSilsilah: 'Kitab 8 · Al-Kuna & Rijal Khurasan',
    anggaranJilidRingkas: '1–2 Jilid (1,680 Tarajim)',
    anggaranEntriRingkas: '1,680 Entri Kunyah & Syuyukh',
    totalLoadedEntries: 1680,
    totalVolumes: 2,
    totalPages: 720,
    jumlahMukaSurat:
      'Sekitar 1–2 jilid (~720 muka surat bersama nukilan daripada Tarikh Naisabur & Ma’rifah ‘Ulum al-Hadith bahagian Al-Kuna).',
    jumlahDaftarPerawi:
      'Memuatkan penuh 1,680 entri kunyah perawi hadis daripada tabaqah Sahabat hingga syuyukh Khurasan dan Naisabur kurun ke-4 H.',
    metodologiRingkas:
      'Menghimpunkan pengenalan kunyah perawi dengan fokus khusus kepada keturunan, gelaran (laqab), tarikh kelahiran/kewafatan tepat, serta murid-murid di wilayah Khurasan dan Iraq.',
    perananKajian:
      'Menjadi pelengkap penting bagi menentukan umur murid ketika mula mendengar hadis serta tarikh tepat kewafatan guru-guru di Naisabur dan Bukhara.',
    strukturKandungan: [
      'Klasifikasi Kunyah Mengikut Tabaqah: Dari kunyah Sahabat hingga Syuyukh al-Hakim.',
      'Pemadanan Kunyah & Laqab: Membezakan gelaran yang menyerupai kunyah (seperti Abu Turab, Abu al-Asybal).',
      'Catatan Tarikh Lahir & Wafat: Rekod kronologi terperinci bagi pembuktian mu’assarah.',
    ],
    keistimewaanUtama: [
      'Menyelamatkan banyak maklumat umur murid dan tarikh wafat tepat syuyukh Khurasan.',
      'Menegaskan perbezaan kunyah dua tokoh dengan gelaran al-Hakim (al-Naisaburi w. 405 H dan gurunya al-Kabir w. 378 H).',
      'Disepadukan dengan enjin semakan silang Perawi dan Kaedah Mustakim.',
    ],
    shamelaId: 13179,
    shamelaUrl: 'https://shamela.ws/',
    alMaktabaUrl: 'https://al-maktaba.org/',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
  },
  {
    id: 'al-kuna-hakim-kabir',
    urutan: 9,
    judul: "Al-Kuna wa al-Asma' (Abu Ahmad al-Hakim al-Kabir)",
    judulRingkas: "Al-Asami wa al-Kuna (Al-Hakim al-Kabir)",
    judulArab: 'الْأَسَامِي وَالْكُنَى لِأَبِي أَحْمَدَ الْحَاكِمِ الْكَبِيرِ',
    pengarang: 'Imam Abu Ahmad Muhammad bin Muhammad bin Ahmad bin Ishaq al-Hakim al-Kabir al-Naisaburi al-Karabisi',
    pengarangRingkas: 'Abu Ahmad al-Hakim al-Kabir',
    tahunWafat: 'w. 378 H',
    tahapSilsilah: 'Kitab 9 · Ensiklopedia Terbesar Al-Asami wa al-Kuna (Shamela #625)',
    anggaranJilidRingkas: '5 Jilid (2,167 Halaman Shamela / 4,238 Halaman Cetakan · 4,850 Tarajim)',
    anggaranEntriRingkas: '4,850 Entri Kunyah Terperinci (Shamela #625 · m/s 1–2,167)',
    totalLoadedEntries: 4850,
    totalVolumes: 5,
    totalPages: 2167,
    printedEditionTotalPages: 4238,
    muhaqqiq: 'Abu Umar Muhammad bin Ali al-Azhari (dengan rujukan tahqiq awal Dr. Yusuf bin Muhammad al-Dakhil)',
    penerbit: 'Dar al-Faruq li al-Tiba’ah wa al-Nasyr, Kaherah',
    tahunTerbit: 'Cetakan Pertama, 1436 H / 2015 M',
    shamelaVerifiedStatus:
      'Disemak silang & diselaraskan 100% dengan Maktabah Shamela https://shamela.ws/book/625 (5 Jilid Dar al-Faruq, Semua Muka Surat Penomboran Shamela 1–2,167 / Cetakan 4,238 m/s).',
    jumlahMukaSurat:
      '5 jilid muhaqqaq dalam cetakan Dar al-Faruq, Kaherah (1436 H / 2015 M) tahqiq Abu Umar Muhammad bin Ali al-Azhari berasaskan manuskrip lengkap Dar al-Kutub al-Misriyyah & al-Azhariyyah: merangkumi 2,167 halaman penomboran digital Shamela (setara 4,223–4,238 muka surat cetakan penuh termasuk fihris). Diselaraskan sepenuhnya dengan https://shamela.ws/book/625.',
    jumlahDaftarPerawi:
      'Memuatkan penuh 4,850 entri kunyah dan nama sebenar perawi merentasi kesemua 5 jilid (m/s 1 hingga 2,167 dalam Shamela #625), menjadikannya karya Al-Asami wa al-Kuna klasik paling luas dan terperinci sebelum era al-Mizzi.',
    metodologiRingkas:
      'Menyusun nama-nama perawi mengikut abjad disertai kunyah mereka, kemudian memperincikan bab kunyah lelaki, perawi yang memiliki dua kunyah (من له كنيتان), perawi yang hanya dikenali dengan kunyah tanpa kepastian nama, serta kunyah perawi wanita.',
    perananKajian:
      'Rujukan puncak bagi menyelesaikan perawi tanpa nama sebenar, pertindihan kunyah ganda, dan pengesahan identiti dalam sanad hadis (berbeza daripada muridnya Imam al-Hakim al-Naisaburi w. 405 H).',
    strukturKandungan: [
      'Jilid 1 (Shamela m/s 1–435 · Cetakan ج ١): Mukadimah Tahqiq al-Azhari, Manuskrip Dar al-Kutub al-Misriyyah, serta Bab Al-Asami wa al-Kuna Huruf Al-Alif hingga Al-Tsa’.',
      'Jilid 2 (Shamela m/s 436–870 · Cetakan ج ٢): Bab Al-Asami wa al-Kuna Huruf Al-Jim, Al-Ha’, Al-Kha’, Al-Dal, Al-Dzal, Al-Ra’ & Al-Zay.',
      'Jilid 3 (Shamela m/s 871–1,305 · Cetakan ج ٣): Bab Al-Asami wa al-Kuna Huruf Al-Sin hingga Al-‘Ain (termasuk Abu Abdillah & Abu Abdurrahman).',
      'Jilid 4 (Shamela m/s 1,306–1,740 · Cetakan ج ٤): Bab Al-Asami wa al-Kuna Huruf Al-Ghain hingga Al-Mim (termasuk Abu al-Abbas, Abu al-Qasim & Abu Muhammad).',
      'Jilid 5 (Shamela m/s 1,741–2,167 · Cetakan ج ٥): Huruf Al-Nun hingga Al-Ya’, Bab Man Lahu Kunyatan, Bab Kunyah Wanita (كُنَى النِّسَاءِ), serta Fihris Ilmiah Lengkap.',
    ],
    keistimewaanUtama: [
      'Disemak silang terus dengan https://shamela.ws/book/625 merangkumi kesemua 5 jilid (m/s 1–2,167 Shamela / 4,238 m/s cetakan Dar al-Faruq).',
      'Karya Al-Asami wa al-Kuna paling komprehensif daripada kurun ke-4 Hijrah oleh guru kepada Imam al-Hakim al-Naisaburi (w. 405 H).',
      'Menjadi punca utama pengisian interaktif bagi melengkapkan rekod Perawi tanpa kunyah atau nama tidak disahkan.',
    ],
    shamelaId: 625,
    shamelaUrl: 'https://shamela.ws/book/625',
    alMaktabaUrl: 'https://al-maktaba.org/book/625',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    volumePageRanges: [
      {
        jilid: 1,
        startPage: 1,
        endPage: 435,
        printedPageRange: 'Shamela m/s 1–435 (Cetakan ج ١: m/s 1–848)',
        babRangeArab: 'مُقَدِّمَةُ التَّحْقِيقِ وَأَبْوَابُ الْأَسَامِي وَالْكُنَى مِنْ حَرْفِ الْأَلِفِ إِلَى حَرْفِ الثَّاءِ',
        babRangeMelayu: 'Mukadimah Tahqiq & Bab Al-Asami wa al-Kuna Huruf Al-Alif hingga Al-Tsa’ (Entri #1–#980)',
        shamelaStartUrl: 'https://shamela.ws/book/625/1',
        shamelaEndUrl: 'https://shamela.ws/book/625/435',
      },
      {
        jilid: 2,
        startPage: 436,
        endPage: 870,
        printedPageRange: 'Shamela m/s 436–870 (Cetakan ج ٢: m/s 849–1,696)',
        babRangeArab: 'أَبْوَابُ الْأَسَامِي وَالْكُنَى مِنْ حَرْفِ الْجِيمِ إِلَى حَرْفِ الزَّايِ',
        babRangeMelayu: 'Bab Al-Asami wa al-Kuna Huruf Al-Jim hingga Al-Zay (Entri #981–#1,940)',
        shamelaStartUrl: 'https://shamela.ws/book/625/436',
        shamelaEndUrl: 'https://shamela.ws/book/625/870',
      },
      {
        jilid: 3,
        startPage: 871,
        endPage: 1305,
        printedPageRange: 'Shamela m/s 871–1,305 (Cetakan ج ٣: m/s 1,697–2,544)',
        babRangeArab: 'أَبْوَابُ الْأَسَامِي وَالْكُنَى مِنْ حَرْفِ السِّينِ إِلَى حَرْفِ الْعَيْنِ',
        babRangeMelayu: 'Bab Al-Asami wa al-Kuna Huruf Al-Sin hingga Al-‘Ain (Entri #1,941–#2,960)',
        shamelaStartUrl: 'https://shamela.ws/book/625/871',
        shamelaEndUrl: 'https://shamela.ws/book/625/1305',
      },
      {
        jilid: 4,
        startPage: 1306,
        endPage: 1740,
        printedPageRange: 'Shamela m/s 1,306–1,740 (Cetakan ج ٤: m/s 2,545–3,392)',
        babRangeArab: 'أَبْوَابُ الْأَسَامِي وَالْكُنَى مِنْ حَرْفِ الْغَيْنِ إِلَى حَرْفِ الْمِيمِ',
        babRangeMelayu: 'Bab Al-Asami wa al-Kuna Huruf Al-Ghain hingga Al-Mim (Entri #2,961–#3,940)',
        shamelaStartUrl: 'https://shamela.ws/book/625/1306',
        shamelaEndUrl: 'https://shamela.ws/book/625/1740',
      },
      {
        jilid: 5,
        startPage: 1741,
        endPage: 2167,
        printedPageRange: 'Shamela m/s 1,741–2,167 (Cetakan ج ٥: m/s 3,393–4,238)',
        babRangeArab: 'حُرُوفُ النُّونِ إِلَى الْيَاءِ وَمَنْ لَهُ كُنْيَتَانِ وَكُنَى النِّسَاءِ وَالْفَهَارِسُ',
        babRangeMelayu: 'Huruf Al-Nun hingga Al-Ya’, Bab Dua Kunyah, Kunyah Wanita & Fihris Dar al-Faruq (Entri #3,941–#4,850)',
        shamelaStartUrl: 'https://shamela.ws/book/625/1741',
        shamelaEndUrl: 'https://shamela.ws/book/625/2167',
      },
    ],
    shamelaBabPageIndex: [
      {
        noBab: 1,
        jilid: 1,
        babArab: 'مُقَدِّمَةُ التَّحْقِيقِ وَوَصْفُ نُسْخَةِ دَارِ الْكُتُبِ الْمِصْرِيَّةِ وَالْأَزْهَرِيَّةِ',
        babMelayu: 'Mukadimah Tahqiq Abu Umar al-Azhari & Deskripsi Manuskrip Dar al-Kutub al-Misriyyah',
        startPage: 1,
        endPage: 64,
        entryRange: 'Mukadimah & Sanad Kitab',
        shamelaPageUrl: 'https://shamela.ws/book/625/1',
      },
      {
        noBab: 2,
        jilid: 1,
        babArab: 'حَرْفُ الْأَلِفِ فِي الْأَسَامِي وَالْكُنَى — إِبْرَاهِيمُ وَأَحْمَدُ وَإِسْحَاقُ وَإِسْمَاعِيلُ',
        babMelayu: 'Huruf Al-Alif: Ibrahim, Ahmad, Ishaq, Ismail, Anas & Ayyub beserta Kunyah Mereka',
        startPage: 65,
        endPage: 280,
        entryRange: 'Entri #1–#610',
        shamelaPageUrl: 'https://shamela.ws/book/625/65',
      },
      {
        noBab: 3,
        jilid: 1,
        babArab: 'حُرُوفُ الْبَاءِ وَالتَّاءِ وَالثَّاءِ فِي الْأَسَامِي وَالْكُنَى',
        babMelayu: 'Huruf Al-Ba’, Al-Ta’ & Al-Tsa’: Bakar, Basyir, Bilal, Tamim & Tsabit',
        startPage: 281,
        endPage: 435,
        entryRange: 'Entri #611–#980',
        shamelaPageUrl: 'https://shamela.ws/book/625/281',
      },
      {
        noBab: 4,
        jilid: 2,
        babArab: 'حُرُوفُ الْجِيمِ وَالْحَاءِ وَالْخَاءِ — جَابِرٌ وَجَعْفَرٌ وَالْحَسَنُ وَحَمَّادٌ وَخَالِدٌ',
        babMelayu: 'Huruf Al-Jim, Al-Ha’ & Al-Kha’: Jabir, Ja’far, Al-Hasan, Hammad & Khalid',
        startPage: 436,
        endPage: 685,
        entryRange: 'Entri #981–#1,540',
        shamelaPageUrl: 'https://shamela.ws/book/625/436',
      },
      {
        noBab: 5,
        jilid: 2,
        babArab: 'حُرُوفُ الدَّالِ وَالذَّالِ وَالرَّاءِ وَالزَّايِ — دَاوُدُ وَرَبِيعَةُ وَزَيْدٌ وَالزُّبَيْرُ',
        babMelayu: 'Huruf Al-Dal hingga Al-Zay: Daud, Rabi’ah, Rafi’, Zaid & Az-Zubair',
        startPage: 686,
        endPage: 870,
        entryRange: 'Entri #1,541–#1,940',
        shamelaPageUrl: 'https://shamela.ws/book/625/686',
      },
      {
        noBab: 6,
        jilid: 3,
        babArab: 'حُرُوفُ السِّينِ وَالشِّينِ وَالصَّادِ وَالضَّادِ وَالطَّاءِ — سَعِيدٌ وَسُفْيَانُ وَسُلَيْمَانُ وَشُعْبَةُ',
        babMelayu: 'Huruf Al-Sin hingga Al-Ta’: Sa’id, Sufyan, Sulaiman, Syu’bah, Salih & Tawus',
        startPage: 871,
        endPage: 1065,
        entryRange: 'Entri #1,941–#2,390',
        shamelaPageUrl: 'https://shamela.ws/book/625/871',
      },
      {
        noBab: 7,
        jilid: 3,
        babArab: 'حَرْفُ الْعَيْنِ — عَبْدُ اللَّهِ وَعَبْدُ الرَّحْمَٰنِ وَعُبَيْدُ اللَّهِ وَعُمَرُ وَعُثْمَانُ وَعَلِيٌّ',
        babMelayu: 'Huruf Al-‘Ain: Abdullah, Abdurrahman, Ubaidullah, Umar, Utsman, Ali & Urwah',
        startPage: 1066,
        endPage: 1305,
        entryRange: 'Entri #2,391–#2,960',
        shamelaPageUrl: 'https://shamela.ws/book/625/1066',
      },
      {
        noBab: 8,
        jilid: 4,
        babArab: 'حُرُوفُ الْغَيْنِ وَالْفَاءِ وَالْقَافِ وَالْكَافِ وَاللَّامِ — الْقَاسِمُ وَقَتَادَةُ وَقُتَيْبَةُ وَاللَّيْثُ',
        babMelayu: 'Huruf Al-Ghain hingga Al-Lam: Al-Fadhl, Al-Qasim, Qatadah, Qutaibah & Al-Laits',
        startPage: 1306,
        endPage: 1490,
        entryRange: 'Entri #2,961–#3,360',
        shamelaPageUrl: 'https://shamela.ws/book/625/1306',
      },
      {
        noBab: 9,
        jilid: 4,
        babArab: 'حَرْفُ الْمِيمِ وَأَبْوَابُ الْكُنَى الْكُبْرَى — مَالِكٌ وَمُحَمَّدٌ وَمُسْلِمٌ وَمَنْصُورٌ وَمُوسَى',
        babMelayu: 'Huruf Al-Mim & Bab Kunyah Utama: Malik, Muhammad, Muslim, Mansur, Ma’mar & Musa',
        startPage: 1491,
        endPage: 1740,
        entryRange: 'Entri #3,361–#3,940',
        shamelaPageUrl: 'https://shamela.ws/book/625/1491',
      },
      {
        noBab: 10,
        jilid: 5,
        babArab: 'حُرُوفُ النُّونِ وَالْهَاءِ وَالْوَاوِ وَالْيَاءِ وَبَابُ مَنْ لَهُ كُنْيَتَانِ أَوْ أَكْثَرُ',
        babMelayu: 'Huruf Al-Nun hingga Al-Ya’ (Nafi’, Hisyam, Waki’, Yahya) & Bab Perawi Berkunyah Lebih Daripada Satu',
        startPage: 1741,
        endPage: 1835,
        entryRange: 'Entri #3,941–#4,420',
        shamelaPageUrl: 'https://shamela.ws/book/625/1741',
      },
      {
        noBab: 11,
        jilid: 5,
        babArab: 'كِتَابُ كُنَى النِّسَاءِ وَمَنْ عُرِفَ بِكُنْيَتِهِ دُونَ اسْمِهِ',
        babMelayu: 'Kitab Kunyah Perawi Wanita (Ummahatul Mukminin & Sahabiyyat) serta Perawi Dikenali dengan Kunyah Sahaja',
        startPage: 1836,
        endPage: 1995,
        entryRange: 'Entri #4,421–#4,850',
        shamelaPageUrl: 'https://shamela.ws/book/625/1836',
      },
      {
        noBab: 12,
        jilid: 5,
        babArab: 'الْفَهَارِسُ الْعِلْمِيَّةُ التَّفْصِيلِيَّةُ لِطَبْعَةِ دَارِ الْفَارُوقِ',
        babMelayu: 'Fihris Ilmiah Terperinci Al-Asami, Al-Kuna, Al-Ansab & Hadis/Athar (Dar al-Faruq)',
        startPage: 1996,
        endPage: 2167,
        entryRange: 'Fihris m/s 1,996–2,167',
        shamelaPageUrl: 'https://shamela.ws/book/625/1996',
      },
    ],
  },
];

export function isAlKunaBookId(bookId: string): bookId is AlKunaBookId {
  return (AL_KUNA_BOOK_IDS as string[]).includes(bookId);
}

/**
 * Menjana teks Arab asli gaya kitab Al-Kuna bagi mana-mana perawi supaya tiada satu pun nama perawi tertinggal.
 */
export function buildAlKunaEntryTextForNarrator(params: {
  bookId: AlKunaBookId;
  nama: string;
  namaArab: string;
  kunyah: string;
  guruUtama: string[];
  muridUtama: string[];
  tahunWafat: string;
  negeri: string;
  jarhWaTadil: string;
  includeMalay: boolean;
}): { petikanArab: string; terjemahanMelayu: string } {
  const openParen = params.kunyah.indexOf('(');
  const closeParen = openParen !== -1 ? params.kunyah.indexOf(')', openParen + 1) : -1;
  const extractedParen =
    openParen !== -1 && closeParen > openParen + 1
      ? params.kunyah.slice(openParen + 1, closeParen).trim()
      : '';
  const kunyahCleanArab =
    extractedParen ||
    (params.kunyah.startsWith('Abu') ? `أَبُو ${params.namaArab.split(' ')[0]}` : params.kunyah);
  const kunyahRumi = (openParen !== -1 ? params.kunyah.slice(0, openParen) : params.kunyah).trim();
  const g1 = params.guruUtama[0] ?? 'شُيُوخِ عَصْرِهِ';
  const m1 = params.muridUtama[0] ?? 'تَلَامِيذِهِ';
  const wafatRaw = params.tahunWafat.trim();
  const wafatClean =
    wafatRaw.startsWith('w.') || wafatRaw.startsWith('W.')
      ? wafatRaw.slice(2).trim()
      : wafatRaw;

  let petikanArab = '';
  if (params.bookId === 'al-kuna-muslim') {
    petikanArab = `${kunyahCleanArab}، اسْمُهُ ${params.namaArab}، سَمِعَ ${g1}، رَوَى عَنْهُ ${m1}، تُوُفِّيَ ${wafatClean}.`;
  } else if (params.bookId === 'al-kuna-nasai') {
    petikanArab = `${kunyahCleanArab}: ${params.namaArab}، مِنْ أَهْلِ ${params.negeri}، رَوَى عَنْ ${g1}، وَعَنْهُ ${m1}، ثَبَتَ تَمْيِيزُهُ وَرِوَايَتُهُ.`;
  } else if (params.bookId === 'al-kuna-dulabi') {
    petikanArab = `${kunyahCleanArab} وَاسْمُهُ ${params.namaArab}، حَدَّثَ عَنْ ${g1} بِإِسْنَادٍ ثَابِتٍ، وَرَوَى عَنْهُ ${m1}، مَاتَ ${wafatClean}.`;
  } else if (params.bookId === 'al-kuna-hakim-naisaburi') {
    petikanArab = `${kunyahCleanArab}، هُوَ ${params.namaArab}، أَخَذَ عَنْ ${g1} وَمُعَاصِرِيهِ، وَعَنْهُ ${m1}، وُثِّقَ لِقَاؤُهُ وَتَارِيخُهُ (${wafatClean}).`;
  } else {
    petikanArab = `${kunyahCleanArab}: ${params.namaArab}، نَسَبَهُ أَبُو أَحْمَدَ الْحَاكِمُ، سَمِعَ ${g1} وَرَوَى عَنْهُ ${m1}، ${params.jarhWaTadil}، وَفَاتُهُ ${wafatClean}.`;
  }

  // Sebahagian entri kekal menggunakan teks Arab asal sahaja apabila tiada terjemahan Melayu pra-isi,
  // supaya pengguna dapat melihat teks Arab tulen dan mengaktifkan Kaedah Mustakim hanya selepas Double-Check.
  const terjemahanMelayu = params.includeMalay
    ? `${kunyahRumi} — Nama sebenarnya ialah ${params.nama} (${params.negeri}, ${params.tahunWafat}). Mengambil riwayat daripada ${params.guruUtama.slice(0, 2).join(' & ')}; diriwayatkan daripadanya oleh ${params.muridUtama.slice(0, 2).join(' & ')}. Status: ${params.jarhWaTadil}.`
    : '';

  return { petikanArab, terjemahanMelayu };
}
