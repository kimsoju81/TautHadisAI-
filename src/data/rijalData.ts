import type { Rijal } from '../types/hadith';
import {
  AL_KUNA_BOOKS_SPECS,
  AL_KUNA_CURATED_ENTRIES,
  type ShamelaBabPageIndexItem,
  type ShamelaVolumePageRange,
} from './alKunaBooksData';

export const RIJAL_DATA: Rijal[] = [
  // ===================== SAHABAT NABI ﷺ =====================
  {
    id: 'umar-khattab',
    nama: 'Umar bin Al-Khattab',
    namaArab: 'عُمَرُ بْنُ الْخَطَّابِ رضي الله عنه',
    kunyah: 'Abu Hafs · Al-Faruq',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat Kibar (Khulafa’ Ar-Rasyidin)',
    tahunWafat: 'w. 23 H',
    negeri: 'Makkah & Madinah',
    jarhWaTadil: "Sahabat — 'Udul (Keadilan Mutlak)",
    pandanganUlama:
      'Para ulama Ahli Sunnah bersepakat bahawa semua Sahabat adalah adil. Umar r.a. sangat berhati-hati dalam menerima periwayatan hadis dan menjadi tonggak ketelitian sanad sejak generasi awal.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Bakar As-Siddiq r.a.'],
    muridUtama: ['Abdullah bin Umar', 'Abdullah bin Abbas', 'Alqamah bin Waqqash', 'Sa’id bin Al-Musayyib'],
    biografiRingkas:
      'Khalifah kedua umat Islam yang terkenal dengan ketegasan dalam kebenaran dan keadilan. Beliau meriwayatkan sekitar 537 hadis termasuk hadis agung tentang niat dan hadis Jibril.',
  },
  {
    id: 'abu-hurairah',
    nama: 'Abu Hurairah Ad-Dausi',
    namaArab: 'أَبُو هُرَيْرَةَ عَبْدُ الرَّحْمَٰنِ بْنُ صَخْرٍ الدَّوْسِيُّ',
    kunyah: 'Abdurrahman bin Sakhr · Abu Hurairah',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat (Al-Muktsirun fil Hadith)',
    tahunWafat: 'w. 57 H / 58 H',
    negeri: 'Yaman & Madinah',
    jarhWaTadil: "Sahabat — 'Udul & Hafiz Para Sahabat",
    pandanganUlama:
      'Imam Al-Bukhari menyebut lebih 800 orang daripada kalangan Sahabat dan Tabi’in meriwayatkan daripada beliau. Didoakan oleh Rasulullah ﷺ dengan kekuatan hafalan yang tidak pernah lupa.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Bakar As-Siddiq', 'Umar bin Al-Khattab', 'Ubay bin Ka’ab'],
    muridUtama: ['Sa’id bin Al-Musayyib', 'Abu Salamah bin Abdurrahman', 'Hammam bin Munabbih', 'Al-A’raj'],
    biografiRingkas:
      'Sahabat paling banyak meriwayatkan hadis (5,374 riwayat). Beliau melazimi Rasulullah ﷺ secara sepenuh masa di Suffah Masjid Nabawi demi memelihara sunnah baginda.',
  },
  {
    id: 'aisyah',
    nama: 'Aisyah binti Abu Bakar As-Siddiq',
    namaArab: 'عَائِشَةُ بِنْتُ أَبِي بَكْرٍ الصِّدِّيقِ رضي الله عنها',
    kunyah: 'Ummul Mukminin · Ummu Abdillah',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat & Fuqaha Wanita Utama',
    tahunWafat: 'w. 58 H',
    negeri: 'Makkah & Madinah',
    jarhWaTadil: "Sahabat — 'Udul & Faqihah Ummah",
    pandanganUlama:
      'Az-Zuhri berkata: "Seandainya ilmu Aisyah dihimpunkan dengan ilmu seluruh wanita lain, nescaya ilmu Aisyah lebih utama." Beliau terkenal dengan kritikan ilmiah terhadap riwayat yang kurang tepat.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Bakar As-Siddiq r.a.'],
    muridUtama: ['Urwah bin Az-Zubair', 'Al-Qasim bin Muhammad', 'Amrah binti Abdurrahman', 'Masruq'],
    biografiRingkas:
      'Isteri tercinta Rasulullah ﷺ yang meriwayatkan 2,210 hadis, terutama berkaitan ibadah rumah tangga, tafsir, sirah, akhlak, dan hukum-hakam kewanitaan.',
  },
  {
    id: 'anas-malik',
    nama: 'Anas bin Malik Al-Ansari',
    namaArab: 'أَنَسُ بْنُ مَالِكٍ الْأَنْصَارِيُّ رضي الله عنه',
    kunyah: 'Abu Hamzah · Khadim Rasulullah ﷺ',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat (Al-Muktsirun)',
    tahunWafat: 'w. 93 H',
    negeri: 'Madinah & Basrah',
    jarhWaTadil: "Sahabat — 'Udul (Keadilan Mutlak)",
    pandanganUlama:
      'Berkhidmat kepada Rasulullah ﷺ selama 10 tahun sejak hijrah ke Madinah. Merupakan antara sahabat terakhir yang wafat di Basrah dan menjadi jambatan ilmu kepada generasi Tabi’in Iraq.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Bakar', 'Umar', 'Mu’adz bin Jabal'],
    muridUtama: ['Qatadah', 'Tsabit Al-Bunani', 'Az-Zuhri', 'Humaid Ath-Thawil'],
    biografiRingkas:
      'Meriwayatkan 2,286 hadis meliputi ibadah, doa, keutamaan ilmu, dan kelembutan akhlak Rasulullah ﷺ dalam kehidupan harian.',
  },
  {
    id: 'ibnu-umar',
    nama: 'Abdullah bin Umar bin Al-Khattab',
    namaArab: 'عَبْدُ اللَّهِ بْنُ عُمَرَ بْنِ الْخَطَّابِ رضي الله عنهما',
    kunyah: 'Abu Abdurrahman',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat (Al-Abadilah)',
    tahunWafat: 'w. 73 H',
    negeri: 'Makkah & Madinah',
    jarhWaTadil: "Sahabat — 'Udul & Sangat Teliti Mengikuti Sunnah",
    pandanganUlama:
      'Terkenal dengan ketelitian ekstrem dalam menjaga lafaz hadis tanpa menambah atau mengurangkan walau satu huruf. Sanad Imam Malik → Nafi’ → Ibnu Umar digelar Silsilah Adz-Dzahab.',
    guruUtama: ['Rasulullah ﷺ', 'Umar bin Al-Khattab', 'Abu Bakar', 'Aisyah r.a.'],
    muridUtama: ['Nafi’ Maula Ibnu Umar', 'Salim bin Abdullah', 'Mujahid', 'Sa’id bin Jubair'],
    biografiRingkas:
      'Meriwayatkan 2,630 hadis, menjadikannya sahabat kedua terbanyak selepas Abu Hurairah. Dikenali sebagai teladan utama dalam ittiba’ (mengikut) sunnah Nabi ﷺ.',
  },
  {
    id: 'ibnu-abbas',
    nama: 'Abdullah bin Abbas',
    namaArab: 'عَبْدُ اللَّهِ بْنُ عَبَّاسٍ رضي الله عنهما',
    kunyah: 'Abu Al-Abbas · Hibrul Ummah · Tarjuman Al-Quran',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat (Al-Abadilah)',
    tahunWafat: 'w. 68 H',
    negeri: 'Makkah, Madinah & Taif',
    jarhWaTadil: "Sahabat — 'Udul & Lautan Ilmu",
    pandanganUlama:
      'Didoakan secara khusus oleh Rasulullah ﷺ agar dikurniakan kefahaman agama dan takwil Al-Quran. Menjadi rujukan utama tafsir, fikah, dan hadis di Makkah.',
    guruUtama: ['Rasulullah ﷺ', 'Umar bin Al-Khattab', 'Ali bin Abi Thalib', 'Zaid bin Tsabit'],
    muridUtama: ['Sa’id bin Jubair', 'Ikrimah', 'Mujahid', 'Atha’ bin Abi Rabah'],
    biografiRingkas:
      'Sepupu Nabi ﷺ yang meriwayatkan 1,660 hadis. Mendirikan madrasah tafsir dan fikah terkemuka di Makkah.',
  },
  {
    id: 'ibnu-masud',
    nama: 'Abdullah bin Mas’ud',
    namaArab: 'عَبْدُ اللَّهِ بْنُ مَسْعُودٍ رضي الله عنه',
    kunyah: 'Abu Abdurrahman Al-Hudzali',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat Awal (As-Sabiqun Al-Awwalun)',
    tahunWafat: 'w. 32 H',
    negeri: 'Makkah, Madinah & Kufah',
    jarhWaTadil: "Sahabat — 'Udul & Pengasas Madrasah Kufah",
    pandanganUlama:
      'Rasulullah ﷺ memerintahkan umat mengambil bacaan Al-Quran daripada empat sahabat termasuk Ibnu Mas’ud. Sangat cermat apabila menyebut "Qala Rasulullah ﷺ".',
    guruUtama: ['Rasulullah ﷺ', 'Umar bin Al-Khattab'],
    muridUtama: ['Alqamah bin Qais', 'Al-Aswad bin Yazid', 'Masruq', 'Abu Wail'],
    biografiRingkas:
      'Sahabat terawal memeluk Islam dan pengajar utama di Kufah. Meriwayatkan 848 hadis yang menjadi asas madrasah fikah Iraq.',
  },
  {
    id: 'jabir-abdullah',
    nama: 'Jabir bin Abdullah Al-Ansari',
    namaArab: 'جَابِرُ بْنُ عَبْدِ اللَّهِ الْأَنْصَارِيُّ رضي الله عنهما',
    kunyah: 'Abu Abdullah',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat (Al-Muktsirun)',
    tahunWafat: 'w. 78 H',
    negeri: 'Madinah Al-Munawwarah',
    jarhWaTadil: "Sahabat — 'Udul & Mufti Madinah",
    pandanganUlama:
      'Memiliki halaqah ilmu besar di Masjid Nabawi. Beliau sanggup bermusafir sebulan ke Syam semata-mata mendengar satu hadis daripada Abdullah bin Unais.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Bakar', 'Umar', 'Ali bin Abi Thalib'],
    muridUtama: ['Muhammad Al-Baqir', 'Atha’ bin Abi Rabah', 'Amr bin Dinar', 'Abu Az-Zubair'],
    biografiRingkas:
      'Meriwayatkan 1,540 hadis termasuk sifat Haji Wada’ Rasulullah ﷺ secara lengkap dan banyak hadis muamalat serta akhlak.',
  },
  {
    id: 'muadz-jabal',
    nama: "Mu'adz bin Jabal Al-Ansari",
    namaArab: 'مُعَاذُ بْنُ جَبَلٍ الْأَنْصَارِيُّ رضي الله عنه',
    kunyah: 'Abu Abdurrahman',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat & Imam Fuqaha',
    tahunWafat: 'w. 18 H',
    negeri: 'Madinah, Yaman & Syam',
    jarhWaTadil: "Sahabat — 'Udul (Paling Alim Tentang Halal & Haram)",
    pandanganUlama:
      'Rasulullah ﷺ menyifatkan Mu’adz sebagai umat yang paling mengetahui tentang halal dan haram serta mengutusnya sebagai hakim dan pendakwah ke Yaman.',
    guruUtama: ['Rasulullah ﷺ'],
    muridUtama: ['Abdullah bin Umar', 'Abdullah bin Abbas', 'Abu Muslim Al-Khaulani', 'Malik bin Yukhamir'],
    biografiRingkas:
      'Sahabat muda yang cemerlang dalam ilmu fikah, qada’, dan zikir. Meriwayatkan 157 hadis termasuk wasiat terkenal tentang takwa dan akhlak mulia.',
  },
  {
    id: 'abu-said-khudri',
    nama: "Abu Sa'id Al-Khudri",
    namaArab: 'أَبُو سَعِيدٍ سَعْدُ بْنُ مَالِكٍ الْخُدْرِيُّ رضي الله عنه',
    kunyah: 'Sa’ad bin Malik bin Sinan',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat (Al-Muktsirun)',
    tahunWafat: 'w. 74 H',
    negeri: 'Madinah Al-Munawwarah',
    jarhWaTadil: "Sahabat — 'Udul & Mufti Madinah",
    pandanganUlama:
      'Salah seorang fuqaha dan mufti utama Madinah selepas kewafatan sahabat kibar. Meriwayatkan 1,170 hadis sahih.',
    guruUtama: ['Rasulullah ﷺ', 'Abu Bakar', 'Umar', 'Zaid bin Tsabit'],
    muridUtama: ['Abu Nadrah', 'Atha’ bin Yasar', 'Abu Salamah', 'Sa’id bin Al-Musayyib'],
    biografiRingkas:
      'Sahabat Ansar yang terkenal kuat berpegang kepada sunnah dan aktif mengajar ilmu hadis serta fikah di Madinah.',
  },
  {
    id: 'abu-dzar',
    nama: 'Abu Dzar Al-Ghifari',
    namaArab: 'أَبُو ذَرٍّ جُنْدَبُ بْنُ جُنَادَةَ الْغِفَارِيُّ رضي الله عنه',
    kunyah: 'Jundub bin Junadah',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat Awal (As-Sabiqun)',
    tahunWafat: 'w. 32 H',
    negeri: 'Madinah, Syam & Rabadzah',
    jarhWaTadil: "Sahabat — 'Udul (Paling Benar Lisan)",
    pandanganUlama:
      'Nabi ﷺ memuji kejujuran tutur kata beliau. Meriwayatkan 281 hadis termasuk hadis Qudsi agung tentang larangan kezaliman.',
    guruUtama: ['Rasulullah ﷺ'],
    muridUtama: ['Abdullah bin Abbas', 'Anas bin Malik', 'Al-Ahnaf bin Qais', 'Abu Idris Al-Khaulani'],
    biografiRingkas:
      'Sahabat kelima memeluk Islam yang terkenal dengan kezuhudan, ketegasan menentang kezaliman, dan cinta terhadap dakwah tauhid.',
  },
  {
    id: 'numan-basyir',
    nama: "An-Nu'man bin Basyir Al-Ansari",
    namaArab: 'النُّعْمَانُ بْنُ بَشِيرٍ الْأَنْصَارِيُّ رضي الله عنهما',
    kunyah: 'Abu Abdullah',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat Muda',
    tahunWafat: 'w. 64 H',
    negeri: 'Madinah, Kufah & Hims (Syam)',
    jarhWaTadil: "Sahabat — 'Udul",
    pandanganUlama:
      'Kelahiran pertama dari kalangan Ansar selepas hijrah Nabi ﷺ. Meriwayatkan 114 hadis termasuk hadis asas halal, haram, syubhat, dan persaudaraan mukmin.',
    guruUtama: ['Rasulullah ﷺ', 'Umar bin Al-Khattab'],
    muridUtama: ['Asy-Sya’bi', 'Simak bin Harb', 'Humaid bin Abdurrahman'],
    biografiRingkas:
      'Gabenor Kufah dan Hims yang fasih berpidato serta memelihara hadis-hadis dasar akhlak dan fikah muamalat.',
  },
  {
    id: 'utsman-affan',
    nama: 'Utsman bin Affan',
    namaArab: 'عُثْمَانُ بْنُ عَفَّانَ رضي الله عنه',
    kunyah: 'Abu Amr · Dzun Nurain',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat Kibar (Khulafa’ Ar-Rasyidin)',
    tahunWafat: 'w. 35 H',
    negeri: 'Makkah & Madinah',
    jarhWaTadil: "Sahabat — 'Udul (Keadilan Mutlak)",
    pandanganUlama:
      'Khalifah ketiga yang menyatukan mushaf Al-Quran. Meriwayatkan 146 hadis termasuk hadis keutamaan mempelajari dan mengajarkan Al-Quran serta tata cara wuduk sempurna.',
    guruUtama: ['Rasulullah ﷺ'],
    muridUtama: ['Humran bin Aban', 'Abu Abdurrahman As-Sulami', 'Sa’id bin Al-Musayyib'],
    biografiRingkas:
      'Terkenal dengan sifat malu yang tinggi, kedermawanan luar biasa, dan jasa besar membukukan Mushaf Utsmani.',
  },
  {
    id: 'abu-darda',
    nama: 'Abu Ad-Darda’ Al-Ansari',
    namaArab: 'أَبُو الدَّرْدَاءِ عُوَيْمِرُ بْنُ مَالِكٍ رضي الله عنه',
    kunyah: 'Uwaimir bin Malik · Hakimul Ummah',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat & Qadi Damsyik',
    tahunWafat: 'w. 32 H',
    negeri: 'Madinah & Damsyik (Syam)',
    jarhWaTadil: "Sahabat — 'Udul & Ahli Hikmah",
    pandanganUlama:
      'Digelar Hakimul Ummah kerana kedalaman hikmah dan kefahamannya terhadap Al-Quran serta sunnah. Mengajar lebih seribu pelajar Al-Quran di Masjid Damsyik.',
    guruUtama: ['Rasulullah ﷺ', 'Aisyah r.a.'],
    muridUtama: ['Katsir bin Qais', 'Jubair bin Nufair', 'Abu Idris Al-Khaulani'],
    biografiRingkas:
      'Meriwayatkan 179 hadis, khususnya tentang keutamaan menuntut ilmu, zikir, dan kebijaksanaan hati.',
  },
  {
    id: 'abu-musa',
    nama: "Abu Musa Al-Asy'ari",
    namaArab: 'أَبُو مُوسَى عَبْدُ اللَّهِ بْنُ قَيْسٍ الْأَشْعَرِيُّ رضي الله عنه',
    kunyah: 'Abdullah bin Qais',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat & Qadi Basrah/Kufah',
    tahunWafat: 'w. 44 H',
    negeri: 'Yaman, Basrah & Kufah',
    jarhWaTadil: "Sahabat — 'Udul & Qari Bersuara Merdu",
    pandanganUlama:
      'Nabi ﷺ memuji kemerduan bacaan Al-Qurannya seperti seruling keluarga Nabi Daud a.s. Meriwayatkan 360 hadis.',
    guruUtama: ['Rasulullah ﷺ'],
    muridUtama: ['Abu Burdah bin Abi Musa', 'Abu Utsman An-Nahdi', 'Sa’id bin Al-Musayyib'],
    biografiRingkas:
      'Sahabat faqih dan hakim yang berjasa menyebarkan ilmu Al-Quran dan sunnah di wilayah Iraq.',
  },
  {
    id: 'tamim-dari',
    nama: 'Tamim Ad-Dari',
    namaArab: 'تَمِيمُ بْنُ أَوْسٍ الدَّارِيُّ رضي الله عنه',
    kunyah: 'Abu Ruqayyah',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat',
    tahunWafat: 'w. 40 H',
    negeri: 'Madinah & Palestin (Syam)',
    jarhWaTadil: "Sahabat — 'Udul & Ahli Ibadah",
    pandanganUlama:
      'Meriwayatkan hadis tunjang agama "Ad-Dinu An-Nasihah" (Agama itu adalah nasihat) yang menjadi salah satu paksi utama ajaran Islam.',
    guruUtama: ['Rasulullah ﷺ'],
    muridUtama: ['Atha’ bin Yazid Al-Laitsi', 'Abdullah bin Mauhab'],
    biografiRingkas:
      'Sahabat ahli ibadah yang pertama menyalakan pelita minyak di Masjid Nabawi dan menetap di Baitul Maqdis selepas wafat Khalifah Utsman.',
  },

  // ===================== TABI'IN & ATBA' AT-TABI'IN =====================
  {
    id: 'nafi-maula',
    nama: "Nafi' Maula Ibnu Umar",
    namaArab: 'نَافِعٌ مَوْلَى ابْنِ عُمَرَ',
    kunyah: 'Abu Abdullah Al-Madani',
    kategori: "Tabi'in",
    tabaqah: 'Tabaqah 3 — Tabi’in Pertengahan',
    tahunWafat: 'w. 117 H',
    negeri: 'Madinah Al-Munawwarah',
    jarhWaTadil: 'Thiqah Tsabt Faqih Masyhur',
    pandanganUlama:
      'Imam Al-Bukhari menilai sanad paling sahih di dunia adalah "Malik dari Nafi’ dari Ibnu Umar". Al-Ajli dan An-Nasa’i menilainya Thiqah Tsabt.',
    guruUtama: ['Abdullah bin Umar', 'Aisyah r.a.', 'Abu Hurairah', 'Abu Sa’id Al-Khudri'],
    muridUtama: ['Imam Malik bin Anas', 'Ayyub As-Sakhtiyani', 'Ubaidullah bin Umar', 'Az-Zuhri'],
    biografiRingkas:
      'Berkhidmat dan menuntut ilmu daripada Ibnu Umar selama 30 tahun. Diutus Khalifah Umar bin Abdul Aziz ke Mesir untuk mengajarkan sunnah.',
  },
  {
    id: 'az-zuhri',
    nama: 'Muhammad bin Muslim Az-Zuhri',
    namaArab: 'مُحَمَّدُ بْنُ مُسْلِمٍ بْنِ شِهَابٍ الزُّهْرِيُّ',
    kunyah: 'Abu Bakar · Ibnu Syihab Az-Zuhri',
    kategori: "Tabi'in",
    tabaqah: 'Tabaqah 4 — Tabi’in Shighar',
    tahunWafat: 'w. 124 H',
    negeri: 'Madinah & Syam',
    jarhWaTadil: 'Al-Faqih Al-Hafiz Muttafaq ‘Ala Jalalatihi wa Itqanihi',
    pandanganUlama:
      'Pelopor pembukuan hadis secara rasmi atas arahan Khalifah Umar bin Abdul Aziz. Semua imam hadis sepakat akan keagungan hafalan dan ketelitian beliau.',
    guruUtama: ['Anas bin Malik', 'Sa’id bin Al-Musayyib', 'Urwah bin Az-Zubair', 'Salim bin Abdullah'],
    muridUtama: ['Imam Malik bin Anas', 'Sufyan bin Uyainah', 'Ma’mar bin Rasyid', 'Al-Laits bin Sa’ad'],
    biografiRingkas:
      'Bintang ilmuwan Hijaz dan Syam yang menghimpunkan sanad-sanad Madinah dan meriwayatkan lebih 2,200 hadis.',
  },
  {
    id: 'said-musayyib',
    nama: "Sa'id bin Al-Musayyib",
    namaArab: 'سَعِيدُ بْنُ الْمُسَيِّبِ الْمَخْزُومِيُّ',
    kunyah: 'Abu Muhammad · Sayyid At-Tabi’in',
    kategori: "Tabi'in",
    tabaqah: 'Tabaqah 2 — Tabi’in Kibar (Fuqaha Sab’ah Madinah)',
    tahunWafat: 'w. 94 H',
    negeri: 'Madinah Al-Munawwarah',
    jarhWaTadil: 'Ahadul Ulama Al-Atsbat · Fuqaha Al-Kibar',
    pandanganUlama:
      'Imam Ahmad bin Hanbal berkata: "Beliau adalah Tabi’in paling utama." Beliau menantu Abu Hurairah dan paling memahami keputusan kehakiman Umar bin Al-Khattab.',
    guruUtama: ['Abu Hurairah', 'Utsman bin Affan', 'Aisyah r.a.', 'Zaid bin Tsabit'],
    muridUtama: ['Az-Zuhri', 'Qatadah', 'Yahya bin Sa’id Al-Ansari', 'Amr bin Dinar'],
    biografiRingkas:
      'Penghulu para Tabi’in di Madinah yang tidak pernah tertinggal takbiratul ihram berjemaah selama 40 tahun.',
  },
  {
    id: 'yahya-ansari',
    nama: "Yahya bin Sa'id Al-Ansari",
    namaArab: 'يَحْيَى بْنُ سَعِيدٍ الْأَنْصَارِيُّ',
    kunyah: 'Abu Sa’id Al-Madani',
    kategori: "Tabi'in",
    tabaqah: 'Tabaqah 5 — Tabi’in Shighar',
    tahunWafat: 'w. 143 H',
    negeri: 'Madinah & Iraq',
    jarhWaTadil: 'Thiqah Tsabt Hafiz',
    pandanganUlama:
      'Imam Ahmad menyifatkannya sebagai manusia paling tepat hafalannya (atsbat an-nas). Beliau perawi paksi bagi Hadis Niat ("Innamal a’malu bin-niyyat").',
    guruUtama: ['Anas bin Malik', 'Sa’id bin Al-Musayyib', 'Muhammad bin Ibrahim At-Taimi', 'Nafi’'],
    muridUtama: ['Imam Malik', 'Sufyan Ats-Tsauri', 'Sufyan bin Uyainah', 'Syu’bah', 'Al-Laits'],
    biografiRingkas:
      'Qadi Madinah dan ahli hadis besar yang menjadi rujukan para imam di Hijaz dan Iraq.',
  },
  {
    id: 'sufyan-tsauri',
    nama: 'Sufyan Ats-Tsauri',
    namaArab: 'سُفْيَانُ بْنُ سَعِيدٍ الثَّوْرِيُّ',
    kunyah: 'Abu Abdullah · Amirul Mukminin fil Hadith',
    kategori: "Tabi'in",
    tabaqah: 'Tabaqah 7 — Atba’ At-Tabi’in Kibar',
    tahunWafat: 'w. 161 H',
    negeri: 'Kufah & Basrah',
    jarhWaTadil: 'Thiqah Hafiz Faqih ‘Abid Imam Hujjah',
    pandanganUlama:
      'Syu’bah dan Yahya bin Ma’in sepakat menggelarnya Amirul Mukminin dalam bidang hadis. Menjadi jambatan utama ilmu Kufah kepada generasi imam penulis kitab.',
    guruUtama: ['Manshur bin Al-Mu’tamir', 'Al-A’masy', 'Yahya bin Sa’id Al-Ansari', 'Amr bin Dinar'],
    muridUtama: ['Abdullah bin Al-Mubarak', 'Yahya Al-Qatthan', 'Waki’ bin Al-Jarrah', 'Abdurrahman bin Mahdi'],
    biografiRingkas:
      'Imam hadis, mujtahid fikah, dan tokoh zuhud dari Kufah yang terkenal sangat cermat dalam memelihara sanad.',
  },
  {
    id: 'syubah-hajjaj',
    nama: "Syu'bah bin Al-Hajjaj",
    namaArab: 'شُعْبَةُ بْنُ الْحَجَّاجِ الْوَاسِطِيُّ',
    kunyah: 'Abu Bistham · Amirul Mukminin fil Hadith',
    kategori: "Tabi'in",
    tabaqah: 'Tabaqah 7 — Atba’ At-Tabi’in Kibar',
    tahunWafat: 'w. 160 H',
    negeri: 'Wasith & Basrah',
    jarhWaTadil: 'Thiqah Hafiz Mutqin · Pelopor Jarh wa Ta’dil',
    pandanganUlama:
      'Imam Asy-Syafi’i berkata: "Andai tiada Syu’bah, nescaya ilmu hadis tidak dikenali di Iraq." Beliau orang pertama yang memeriksa kedudukan perawi secara sistematik di Iraq.',
    guruUtama: ['Qatadah', 'Al-Hakam bin Utaibah', 'Amr bin Murrah', 'Manshur'],
    muridUtama: ['Yahya bin Sa’id Al-Qatthan', 'Ghundar (Muhammad bin Ja’far)', 'Waki’', 'Abu Daud Ath-Thayalisi'],
    biografiRingkas:
      'Tokoh pemula kritikan rijal di Iraq yang terkenal tegas menolak perawi yang melakukan tadlis.',
  },

  // ===================== 17 IMAM PERAWI / MUKHARRIJ =====================
  {
    id: 'imam-bukhari',
    nama: 'Imam Muhammad bin Ismail Al-Bukhari',
    namaArab: 'الإِمَامُ مُحَمَّدُ بْنُ إِسْمَاعِيلَ الْبُخَارِيُّ',
    kunyah: 'Abu Abdullah · Amirul Mukminin fil Hadith',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 11 — Imam Al-Huffaz',
    tahunWafat: 'w. 256 H',
    negeri: 'Bukhara, Khurasan',
    jarhWaTadil: 'Jabalul Hifz · Imam Ad-Dunya fi Fiqhil Hadith',
    pandanganUlama:
      'Imam Muslim berkata kepadanya: "Tiada yang membencimu kecuali orang yang hasad, dan aku bersaksi tiada tandingan bagimu di dunia." Pengarang Al-Jami’ As-Sahih dan At-Tarikh Al-Kabir.',
    guruUtama: ['Ali bin Al-Madini', 'Imam Ahmad bin Hanbal', 'Ishaq bin Rahawaih', 'Al-Humaidi'],
    muridUtama: ['Imam Muslim', 'Imam At-Tirmidzi', 'Imam An-Nasa’i', 'Al-Firabri'],
    biografiRingkas:
      'Lahir di Bukhara pada 194 H. Mengembara ke seluruh pusat ilmu Islam dan menyusun Sahih Al-Bukhari sebagai kitab hadis paling muktabar.',
  },
  {
    id: 'imam-muslim',
    nama: 'Imam Muslim bin Al-Hajjaj',
    namaArab: 'الإِمَامُ مُسْلِمُ بْنُ الْحَجَّاجِ النَّيْسَابُورِيُّ',
    kunyah: 'Abu Al-Husain Al-Qusyairi',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 11 — Imam Al-Huffaz',
    tahunWafat: 'w. 261 H',
    negeri: 'Naisabur, Khurasan',
    jarhWaTadil: 'Thiqah Hafiz Imam Hujjah',
    pandanganUlama:
      'Ibnu Abi Hatim menyifatkannya sebagai seorang thiqah daripada kalangan huffaz dengan pengetahuan luas tentang hadis. Karya Sahihnya terkenal dengan keindahan susunan jalur sanad.',
    guruUtama: ['Imam Al-Bukhari', 'Imam Ahmad bin Hanbal', 'Yahya bin Yahya', 'Qutaibah bin Sa’id'],
    muridUtama: ['Imam At-Tirmidzi', 'Ibnu Khuzaimah', 'Abu Awanah', 'Ibrahim bin Muhammad bin Sufyan'],
    biografiRingkas:
      'Lahir pada 204 H di Naisabur. Menyusun Sahih Muslim dalam tempoh 15 tahun dengan sistem pengumpulan jalur sanad yang tiada tandingan.',
  },
  {
    id: 'imam-abu-daud',
    nama: "Imam Sulaiman bin Al-Asy'ath Abu Daud",
    namaArab: 'الإِمَامُ أَبُو دَاوُدَ سُلَيْمَانُ بْنُ الْأَشْعَثِ السِّجِسْتَانِيُّ',
    kunyah: 'Abu Daud As-Sijistani',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 11 — Imam Al-Huffaz',
    tahunWafat: 'w. 275 H',
    negeri: 'Sijistan & Basrah',
    jarhWaTadil: 'Thiqah Hafiz Imam Ahkam',
    pandanganUlama:
      'Musa bin Harun berkata: "Abu Daud diciptakan di dunia untuk hadis dan di akhirat untuk syurga." Sangat dihormati oleh gurunya Imam Ahmad bin Hanbal.',
    guruUtama: ['Imam Ahmad bin Hanbal', 'Al-Qa’nabi', 'Musaddad bin Musarhad', 'Qutaibah bin Sa’id'],
    muridUtama: ['Imam At-Tirmidzi', 'Imam An-Nasa’i', 'Abu Bakar bin Abi Daud', 'Al-Lu’lu’i'],
    biografiRingkas:
      'Lahir 202 H. Mengkhususkan Sunannya pada hadis-hadis hukum fikah yang menjadi panduan praktikal para ulama mazhab.',
  },
  {
    id: 'imam-tirmidzi',
    nama: 'Imam Muhammad bin Isa At-Tirmidzi',
    namaArab: 'الإِمَامُ أَبُو عِيسَى مُحَمَّدُ بْنُ عِيسَى التِّرْمِذِيُّ',
    kunyah: 'Abu Isa At-Tirmidzi',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 12 — Imam Al-Huffaz',
    tahunWafat: 'w. 279 H',
    negeri: 'Tirmidz, Khurasan',
    jarhWaTadil: 'Thiqah Hafiz Imam ‘Alim bil ‘Ilal',
    pandanganUlama:
      'Imam Al-Bukhari pernah berkata kepadanya: "Manfaat yang aku peroleh daripadamu lebih banyak daripada manfaat yang engkau peroleh daripadaku."',
    guruUtama: ['Imam Al-Bukhari', 'Imam Muslim', 'Imam Abu Daud', 'Qutaibah bin Sa’id'],
    muridUtama: ['Al-Mahbubi', 'Al-Haitsam bin Kulaib', 'Muhammad bin Mahmud Anbar'],
    biografiRingkas:
      'Pengarang Jami’ At-Tirmidzi dan Asy-Syama’il Al-Muhammadiyyah. Pelopor penyertaan darjat hadis serta pandangan fikah ulama di akhir setiap hadis.',
  },
  {
    id: 'imam-nasai',
    nama: "Imam Ahmad bin Syu'aib An-Nasa'i",
    namaArab: 'الإِمَامُ أَبُو عَبْدِ الرَّحْمَٰنِ أَحْمَدُ بْنُ شُعَيْبٍ النَّسَائِيُّ',
    kunyah: 'Abu Abdurrahman An-Nasa’i',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 12 — Imam Al-Huffaz',
    tahunWafat: 'w. 303 H',
    negeri: 'Nasa (Khurasan) & Mesir',
    jarhWaTadil: 'Imam Hafiz Naqid Syadidut-Taharri',
    pandanganUlama:
      'Ad-Daraquthni menilai beliau lebih tajam dalam penilaian sanad dan lebih utama dalam ilmu hadis berbanding ramai ulama sezamannya di Mesir.',
    guruUtama: ['Qutaibah bin Sa’id', 'Ishaq bin Rahawaih', 'Imam Abu Daud', 'Humaid bin Mas’adah'],
    muridUtama: ['Ibnu As-Sunni', 'Abu Al-Qasim Ath-Thabrani', 'Abu Ja’far Ath-Thahawi'],
    biografiRingkas:
      'Lahir 215 H di Nasa. Menyusun As-Sunan Al-Kubra lalu menyaringnya menjadi Al-Mujtaba (Sunan An-Nasa’i) yang sangat tinggi nilai kesahihannya.',
  },
  {
    id: 'imam-ibnu-majah',
    nama: 'Imam Muhammad bin Yazid Ibnu Majah',
    namaArab: 'الإِمَامُ مُحَمَّدُ بْنُ يَزِيدَ بْنُ مَاجَهْ الْقَزْوِينِيُّ',
    kunyah: 'Abu Abdullah Al-Qazwini',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 12 — Imam Al-Huffaz',
    tahunWafat: 'w. 273 H',
    negeri: 'Qazwin, Parsi',
    jarhWaTadil: 'Thiqah Kabir Muttafaq ‘Alaih · Hafiz Naqid',
    pandanganUlama:
      'Al-Khalili menyatakan beliau thiqah, besar kedudukannya, berhujah dengannya diterima, dan luas penguasaannya dalam hadis serta tarikh.',
    guruUtama: ['Abu Bakar bin Abi Syaibah', 'Muhammad bin Abdullah bin Numair', 'Hisyam bin Ammar'],
    muridUtama: ['Muhammad bin Isa Al-Abhari', 'Sulaiman bin Yazid Al-Qazwini', 'Al-Qatthan'],
    biografiRingkas:
      'Lahir 209 H di Qazwin. Sunannya disempurnakan sebagai kitab keenam dalam Kutub Sittah oleh Ibnu Thahir Al-Maqdisi.',
  },
  {
    id: 'imam-ahmad',
    nama: 'Imam Ahmad bin Hanbal',
    namaArab: 'الإِمَامُ أَحْمَدُ بْنُ مُحَمَّدِ بْنِ حَنْبَلٍ الشَّيْبَانِيُّ',
    kunyah: 'Abu Abdullah · Imam Ahli Sunnah',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 10 — Imam Mujtahid & Hafiz Besar',
    tahunWafat: 'w. 241 H',
    negeri: 'Baghdad, Iraq',
    jarhWaTadil: 'Thiqah Hafiz Faqih Hujjah · Imam Ad-Dunya',
    pandanganUlama:
      'Imam Asy-Syafi’i berkata: "Aku keluar dari Baghdad dan tidak aku tinggalkan seseorang yang lebih warak, lebih faqih, dan lebih alim daripada Ahmad bin Hanbal."',
    guruUtama: ['Imam Asy-Syafi’i', 'Sufyan bin Uyainah', 'Yahya bin Sa’id Al-Qatthan', 'Abdurrazzaq As-San’ani'],
    muridUtama: ['Imam Al-Bukhari', 'Imam Muslim', 'Imam Abu Daud', 'Abdullah bin Ahmad'],
    biografiRingkas:
      'Pengasas Mazhab Hanbali dan penyusun Musnad Ahmad yang memuatkan hampir 28,000 hadis berpandukan tertib para sahabat.',
  },
  {
    id: 'imam-malik',
    nama: 'Imam Malik bin Anas',
    namaArab: 'الإِمَامُ مَالِكُ بْنُ أَنَسٍ الْأَصْبَحِيُّ',
    kunyah: 'Abu Abdullah · Imam Dar Al-Hijrah',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 7 — Atba’ At-Tabi’in & Imam Mujtahid',
    tahunWafat: 'w. 179 H',
    negeri: 'Madinah Al-Munawwarah',
    jarhWaTadil: 'Ra’sul Muttaqin wa Kabirul Mutatsabbitin · Hujjah',
    pandanganUlama:
      'Imam Asy-Syafi’i berkata: "Apabila disebut para ulama, maka Malik adalah bintangnya." Tidak pernah meriwayatkan hadis melainkan dari perawi yang sangat terpercaya.',
    guruUtama: ['Nafi’ Maula Ibnu Umar', 'Ibnu Syihab Az-Zuhri', 'Yahya bin Sa’id Al-Ansari', 'Ja’far As-Sadiq'],
    muridUtama: ['Imam Asy-Syafi’i', 'Abdullah bin Al-Mubarak', 'Yahya bin Yahya Al-Laitsi', 'Al-Qa’nabi'],
    biografiRingkas:
      'Lahir 93 H di Madinah. Pengarang Al-Muwatta’ dan pengasas Mazhab Maliki yang menjadi tonggak ilmu penduduk Madinah.',
  },
  {
    id: 'imam-darimi',
    nama: 'Imam Abdullah bin Abdurrahman Ad-Darimi',
    namaArab: 'الإِمَامُ عَبْدُ اللَّهِ بْنُ عَبْدِ الرَّحْمَٰنِ الدَّارِمِيُّ',
    kunyah: 'Abu Muhammad As-Samarqandi',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 11 — Imam Al-Huffaz',
    tahunWafat: 'w. 255 H',
    negeri: 'Samarqand, Khurasan',
    jarhWaTadil: 'Thiqah Hafiz Faqih ‘Abid Imam',
    pandanganUlama:
      'Imam Ahmad bin Hanbal memujinya sebagai tuan yang berwibawa dalam ilmu dan kezuhudan. Ibnu Hibban menyifatkannya antara hafiz paling mantap.',
    guruUtama: ['Yazid bin Harun', 'Ja’far bin Aun', 'Abu Al-Walid Ath-Thayalisi'],
    muridUtama: ['Imam Muslim', 'Imam Abu Daud', 'Imam At-Tirmidzi', 'Isa bin Umar As-Samarqandi'],
    biografiRingkas:
      'Lahir 181 H. Menghasilkan Sunan Ad-Darimi dengan mukadimah ilmiah yang sangat dihargai dalam pengajian ulum hadis.',
  },
  {
    id: 'imam-ibnu-hibban',
    nama: 'Imam Muhammad bin Hibban Al-Busti',
    namaArab: 'الإِمَامُ مُحَمَّدُ بْنُ حِبَّانَ الْبُسْتِيُّ',
    kunyah: 'Abu Hatim Ibnu Hibban',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 14 — Imam Al-Huffaz',
    tahunWafat: 'w. 354 H',
    negeri: 'Bust (Sijistan) & Samarqand',
    jarhWaTadil: 'Al-Hafiz Al-’Allamah · Pakar Rijal & Fiqh',
    pandanganUlama:
      'Al-Hakim menyebut beliau termasuk antara wadah ilmu dalam bidang fikah, bahasa, hadis, dan dakwah. Karyanya dalam ilmu rijal menjadi rujukan besar.',
    guruUtama: ['Imam Ibnu Khuzaimah', 'Imam An-Nasa’i', 'Abu Ya’la Al-Mausili'],
    muridUtama: ['Imam Al-Hakim', 'Abu Abdullah bin Mandah', 'Muhammad bin Ahmad Al-Harawi'],
    biografiRingkas:
      'Ulama ensiklopedik kurun ke-4 H, pengarang Sahih Ibnu Hibban (At-Taqasim wal-Anwa’) dan ensiklopedia perawi Ats-Tsiqat.',
  },
  {
    id: 'imam-hakim',
    nama: 'Imam Al-Hakim An-Naisaburi',
    namaArab: 'الإِمَامُ الْحَاكِمُ أَبُو عَبْدِ اللَّهِ النَّيْسَابُورِيُّ',
    kunyah: 'Abu Abdullah · Ibnu Al-Bayyi’',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 15 — Imam Al-Muhadditsin',
    tahunWafat: 'w. 405 H',
    negeri: 'Naisabur, Khurasan',
    jarhWaTadil: 'Imam Hafiz Thiqah Wasi’ul ‘Ilm',
    pandanganUlama:
      'Adz-Dzahabi menyifatkannya sebagai Imam Al-Hafiz An-Naqid yang sangat luas ilmunya, meskipun sedikit longgar (mutasahil) dalam mensahihkan sebahagian hadis di Al-Mustadrak.',
    guruUtama: ['Abu Al-Abbas Al-Asamm', 'Imam Ibnu Hibban', 'Imam Ad-Daraquthni'],
    muridUtama: ['Imam Al-Baihaqi', 'Abu Ya’la Al-Khalili', 'Abu Dzar Al-Harawi'],
    biografiRingkas:
      'Lahir 321 H. Belajar daripada hampir 2,000 orang guru dan menulis Al-Mustadrak ‘ala As-Sahihain serta Ma’rifah ‘Ulum Al-Hadith.',
  },
  {
    id: 'imam-ibnu-khuzaimah',
    nama: 'Imam Muhammad bin Ishaq Ibnu Khuzaimah',
    namaArab: 'الإِمَامُ مُحَمَّدُ بْنُ إِسْحَاقَ ابْنُ خُزَيْمَةَ',
    kunyah: 'Abu Bakar · Imamul A’immah',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 13 — Imamul A’immah',
    tahunWafat: 'w. 311 H',
    negeri: 'Naisabur, Khurasan',
    jarhWaTadil: 'Imam Hafiz Thabt Hujjah Mujtahid',
    pandanganUlama:
      'Imam Ad-Daraquthni berkata: "Ibnu Khuzaimah adalah imam yang teguh hafalannya dan tiada tandingannya." Beliau amat cermat dalam menyatakan status sanad.',
    guruUtama: ['Imam Al-Bukhari', 'Imam Muslim', 'Ishaq bin Rahawaih', 'Al-Muzani'],
    muridUtama: ['Imam Ibnu Hibban', 'Abu Ali An-Naisaburi', 'Abu Bakar Al-Isma’ili'],
    biografiRingkas:
      'Lahir 223 H di Naisabur. Menyatukan kepakaran hadis dan istinbat fikah dalam Sahih Ibnu Khuzaimah dan Kitab At-Tauhid.',
  },
  {
    id: 'imam-daraquthni',
    nama: 'Imam Ali bin Umar Ad-Daraquthni',
    namaArab: 'الإِمَامُ عَلِيُّ بْنُ عُمَرَ الدَّارَقُطْنِيُّ',
    kunyah: 'Abu Al-Hasan Al-Baghdadi',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 14 — Imam Al-’Ilal',
    tahunWafat: 'w. 385 H',
    negeri: 'Baghdad, Iraq',
    jarhWaTadil: 'Imam Hafiz Farid Zamanihi fil ‘Ilal',
    pandanganUlama:
      'Al-Khatib Al-Baghdadi menyebut beliau kemuncak ilmu dalam atsar, ‘ilal hadis, nama-nama perawi, qiraat, dan fikah pada zamannya.',
    guruUtama: ['Abu Al-Qasim Al-Baghawi', 'Ibnu Abi Daud', 'Abu Bakar An-Naisaburi'],
    muridUtama: ['Imam Al-Hakim', 'Abu Nu’aim Al-Asbahani', 'Abdul Ghani bin Sa’id'],
    biografiRingkas:
      'Lahir 306 H di kawasan Dar Al-Qutn, Baghdad. Karya Sunan dan Al-’Ilal miliknya menjadi rujukan agung disiplin kritikan sanad.',
  },
  {
    id: 'imam-baihaqi',
    nama: 'Imam Ahmad bin Al-Husain Al-Baihaqi',
    namaArab: 'الإِمَامُ أَحْمَدُ بْنُ الْحُسَيْنِ الْبَيْهَقِيُّ',
    kunyah: 'Abu Bakar Al-Baihaqi',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 16 — Imam Al-Huffaz wal-Fuqaha',
    tahunWafat: 'w. 458 H',
    negeri: 'Baihaq & Naisabur',
    jarhWaTadil: 'Al-Hafiz Al-’Allamah Al-Faqih Thiqah',
    pandanganUlama:
      'Adz-Dzahabi menyatakan karangan Al-Baihaqi sangat diberkati dan menjadi rujukan sepanjang zaman kerana ketelitian penyusunan dalil dan akhlak ilmiahnya.',
    guruUtama: ['Imam Al-Hakim An-Naisaburi', 'Abu Tahir Az-Ziyadi', 'Ibnu Furak'],
    muridUtama: ['Ismail bin Ahmad Al-Baihaqi', 'Zahir Asy-Syahhami', 'Abdul Jabbar Al-Khuwari'],
    biografiRingkas:
      'Lahir 384 H. Menyusun As-Sunan Al-Kubra, Syu’ab Al-Iman, dan Dala’il An-Nubuwwah yang melebihi seribu jilid manuskrip.',
  },
  {
    id: 'imam-ibnu-abi-syaibah',
    nama: 'Imam Abdullah bin Muhammad Ibnu Abi Syaibah',
    namaArab: 'الإِمَامُ أَبُو بَكْرٍ عَبْدُ اللَّهِ بْنُ مُحَمَّدٍ ابْنُ أَبِي شَيْبَةَ',
    kunyah: 'Abu Bakar Al-Kufi',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 10 — Hafiz Kufah',
    tahunWafat: 'w. 235 H',
    negeri: 'Kufah, Iraq',
    jarhWaTadil: 'Thiqah Hafiz Sahibul Mushannaf',
    pandanganUlama:
      'Abu Zur’ah berkata: "Aku tidak pernah melihat orang yang lebih kuat hafalannya daripada Abu Bakar bin Abi Syaibah."',
    guruUtama: ['Sufyan bin Uyainah', 'Waki’ bin Al-Jarrah', 'Abdullah bin Al-Mubarak'],
    muridUtama: ['Imam Al-Bukhari', 'Imam Muslim', 'Imam Abu Daud', 'Imam Ibnu Majah'],
    biografiRingkas:
      'Lahir 159 H di Kufah. Menyusun Al-Mushannaf yang memelihara puluhan ribu hadis dan fatwa generasi sahabat serta tabi’in.',
  },
  {
    id: 'imam-syafii',
    nama: "Imam Muhammad bin Idris Asy-Syafi'i",
    namaArab: 'الإِمَامُ مُحَمَّدُ بْنُ إِدْرِيسَ الشَّافِعِيُّ',
    kunyah: 'Abu Abdullah · Nasir As-Sunnah',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 9 — Imam Mujtahid & Pengasas Usul Fikah',
    tahunWafat: 'w. 204 H',
    negeri: 'Gaza, Makkah, Baghdad & Mesir',
    jarhWaTadil: 'Imam Mujtahid Thiqah Tsabt Hujjah',
    pandanganUlama:
      'Imam Ahmad bin Hanbal berkata: "Asy-Syafi’i bagaikan matahari bagi dunia dan kesihatan bagi manusia." Pelopor kaedah Usul Fikah dan pembela hadis ahad.',
    guruUtama: ['Imam Malik bin Anas', 'Sufyan bin Uyainah', 'Muslim bin Khalid Az-Zanji'],
    muridUtama: ['Imam Ahmad bin Hanbal', 'Ar-Rabi’ bin Sulaiman', 'Al-Muzani', 'Al-Buwaithi'],
    biografiRingkas:
      'Lahir 150 H di Gaza dan menghafal Al-Muwatta’ sejak remaja. Mengarang Ar-Risalah dan Al-Umm yang menghimpunkan dasar fikah dan riwayat Musnad Asy-Syafi’i.',
  },
  {
    id: 'imam-thabrani',
    nama: 'Imam Sulaiman bin Ahmad Ath-Thabrani',
    namaArab: 'الإِمَامُ سُلَيْمَانُ بْنُ أَحْمَدَ الطَّبَرَانِيُّ',
    kunyah: 'Abu Al-Qasim Al-Lakhmi',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 14 — Musnid Ad-Dunya',
    tahunWafat: 'w. 360 H',
    negeri: 'Tabariyyah (Syam) & Isfahan',
    jarhWaTadil: 'Al-Hafiz Al-Kabir Thiqah Musnid Ad-Dunya',
    pandanganUlama:
      'Adz-Dzahabi menggelarnya Al-Imam Al-Hafiz Ats-Thiqah Ar-Rahhal yang berkelana 33 tahun mencari hadis daripada lebih seribu orang guru.',
    guruUtama: ['Imam An-Nasa’i', 'Abu Zur’ah Ad-Dimasyqi', 'Abdullah bin Ahmad bin Hanbal'],
    muridUtama: ['Abu Nu’aim Al-Asbahani', 'Ibnu Mandah', 'Abu Al-Husain bin Fadhl'],
    biografiRingkas:
      'Lahir 260 H dan wafat pada usia 100 tahun di Isfahan. Pengarang tiga ensiklopedia Mu’jam: Al-Kabir, Al-Awsat, dan As-Saghir.',
  },
  {
    id: 'imam-zaid',
    nama: 'Imam Zaid bin Ali Zainal Abidin',
    namaArab: 'الإِمَامُ زَيْدُ بْنُ عَلِيٍّ زَيْنِ الْعَابِدِينَ بْنِ الْحُسَيْنِ بْنِ عَلِيٍّ',
    kunyah: 'Abu Al-Husain Al-Hasyimi Al-Madani',
    kategori: 'Imam Perawi',
    tabaqah: 'Tabaqah 5 — Tabi’in & Imam Ahlul Bait',
    tahunWafat: 'w. 122 H',
    negeri: 'Madinah & Kufah',
    jarhWaTadil: 'Thiqah Faqih ‘Alim Ahlul Bait',
    pandanganUlama:
      'Imam Abu Hanifah berkata: "Aku melihat Zaid bin Ali sebagaimana aku melihat keluarganya, tiada seorang pun pada zamannya yang lebih faqih, lebih berilmu, dan lebih fasih daripadanya." Diriwayatkan hadisnya oleh Abu Daud, At-Tirmidzi, An-Nasa’i, dan Ibnu Majah.',
    guruUtama: ['Ali Zainal Abidin bin Al-Husain (Bapa)', 'Muhammad Al-Baqir (Abang)', 'Urwah bin Az-Zubair', 'Aban bin Utsman'],
    muridUtama: ['Imam Abu Hanifah', 'Abu Khalid Amr bin Khalid Al-Wasiti', 'Syu’bah bin Al-Hajjaj', 'Al-A’masy'],
    biografiRingkas:
      'Lahir sekitar 79 H di Madinah dan syahid di Kufah pada 122 H. Pengajaran hadis dan fikah beliau dihimpunkan dalam Musnad Al-Imam Zaid (Majmu’ Al-Fiqh & Majmu’ Al-Hadith) yang menjadi kitab induk Mazhab Zaidiyyah.',
  },
  {
    id: 'ali-abi-talib',
    nama: 'Ali bin Abi Talib r.a.',
    namaArab: 'أَمِيرُ الْمُؤْمِنِينَ عَلِيُّ بْنُ أَبِي طَالِبٍ رضي الله عنه',
    kunyah: 'Abu Al-Hasan · Abu Turab · Babul ‘Ilm',
    kategori: 'Sahabat',
    tabaqah: 'Tabaqah 1 — Sahabat Kibar (Khulafa’ Ar-Rasyidin)',
    tahunWafat: 'w. 40 H',
    negeri: 'Makkah, Madinah & Kufah',
    jarhWaTadil: "Sahabat — 'Udul & Qadi Ummah Paling Bijaksana",
    pandanganUlama:
      'Umar bin Al-Khattab r.a. berkata: "Orang yang paling bijaksana dalam memutuskan hukum (aqdhana) dalam kalangan kami ialah Ali." Menjadi punca utama sanad Ahlul Bait dan fuqaha Kufah.',
    guruUtama: ['Rasulullah ﷺ'],
    muridUtama: ['Al-Hasan bin Ali', 'Al-Husain bin Ali', 'Abdullah bin Abbas', 'Abu Abdurrahman As-Sulami'],
    biografiRingkas:
      'Khalifah keempat Khulafa’ Ar-Rasyidin, sepupu dan menantu Rasulullah ﷺ. Meriwayatkan 586 hadis dan menjadi sandaran utama dalam Musnad Al-Imam Zaid serta Musnad Ahmad.',
  },
  {
    id: 'imam-ibn-qayyim',
    nama: 'Imam Syams al-Din Ibn Qayyim al-Jawziyyah',
    namaArab: 'الإِمَامُ شَمْسُ الدِّينِ مُحَمَّدُ بْنُ أَبِي بَكْرٍ ابْنُ قَيِّمِ الْجَوْزِيَّةِ',
    kunyah: 'Abu Abdullah Syamsuddin Al-Dimasyqi',
    kategori: 'Imam Perawi',
    tabaqah: 'Ulama Muta’akhkhirin — Imam Naqd al-Matn & Muhaddith Syam',
    tahunWafat: 'w. 751 H',
    negeri: 'Damsyik (Syam)',
    jarhWaTadil: 'Al-Imam Al-Hafiz Al-Muhaqqiq Faqih & Naqid Al-Hadith',
    pandanganUlama:
      'Al-Hafiz Ibn Kathir dan Al-Hafiz Ibn Rajab al-Hanbali memuji keluasan ilmu beliau dalam tafsir, hadis, ‘ilal, dan usul, serta ketajaman beliau membezakan riwayat sahih daripada riwayat lemah dan maudu’.',
    guruUtama: ['Syaikhul Islam Taqiyyuddin Ibn Taimiyyah', 'Al-Hafiz Jamal al-Din al-Mizzi', 'Al-Hafiz Syamsuddin al-Dzahabi'],
    muridUtama: ['Al-Hafiz Ibn Rajab al-Hanbali', 'Al-Hafiz Ibn Kathir', 'Al-Fairuzabadi'],
    biografiRingkas:
      'Lahir pada 691 H di Damsyik dan wafat pada 751 H. Pengarang kitab Al-Manar al-Munif fi al-Sahih wa al-Da’if, Zad al-Ma’ad fi Hadyi Khair al-‘Ibad, dan I’lam al-Muwaqqi’in.',
  },
];

export const CORE_RIJAL_CHRONOLOGY: Record<
  string,
  Pick<
    Rijal,
    | 'tahunLahir'
    | 'tahunWafatDetail'
    | 'tahunLiqa'
    | 'tahunJadiMurid'
    | 'statusKelengkapanMedan'
    | 'auditStatus'
    | 'auditNote'
  >
> = {
  'umar-khattab': {
    tahunLahir: '~40 SH (584 M)',
    tahunWafatDetail: '23 H',
    tahunLiqa: 'Beriman di Makkah ~7 SH (Tahun ke-6 Kenabian)',
    tahunJadiMurid: 'Melazimi majlis Rasulullah ﷺ sejak ~7 SH hingga 11 H',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam Al-Kamal, Tahdhib al-Kamal, Tahdhib al-Tahdhib & Taqrib.',
  },
  'abu-hurairah': {
    tahunLahir: '~21 SH',
    tahunWafatDetail: '57 H / 58 H',
    tahunLiqa: 'Berhijrah & bertemu Nabi ﷺ pada 7 H (Tahun Khaibar)',
    tahunJadiMurid: 'Ahli Suffah bersama Rasulullah ﷺ selama ~4 tahun (7–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Identiti kanonik disatukan dengan nama sebenar Abdurrahman bin Sakhr; kronologi disahkan.',
  },
  aisyah: {
    tahunLahir: '~9 SH',
    tahunWafatDetail: '58 H',
    tahunLiqa: 'Sejak kecil di Makkah & menetap di Madinah pada 2 H',
    tahunJadiMurid: 'Berguru langsung kepada Rasulullah ﷺ (2–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam Kitab al-Nisa’ bagi kesemua 4 Kitab Rijal.',
  },
  'anas-malik': {
    tahunLahir: '10 SH',
    tahunWafatDetail: '93 H',
    tahunLiqa: 'Diserahkan berkhidmat kepada Nabi ﷺ pada Hijrah 1 H (umur 10 tahun)',
    tahunJadiMurid: 'Khadim & murid Rasulullah ﷺ selama 10 tahun (1–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Kronologi pertemuan dan tempoh khidmat direkodkan secara mutawatir dalam 4 Kitab Rijal.',
  },
  'ibnu-umar': {
    tahunLahir: '~10 SH',
    tahunWafatDetail: '73 H',
    tahunLiqa: 'Memeluk Islam di Makkah & berhijrah bersama bapanya 1 H',
    tahunJadiMurid: 'Mula meriwayatkan sejak remaja di Madinah (~5–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'ibnu-abbas': {
    tahunLahir: '3 SH (Syi’ib Abi Talib)',
    tahunWafatDetail: '68 H',
    tahunLiqa: 'Bersama Rasulullah ﷺ di Makkah & Madinah (8–11 H)',
    tahunJadiMurid: 'Melazimi majlis Nabi ﷺ & sahabat kibar selepas 11 H',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Tarikh lahir 3 tahun sebelum Hijrah direkodkan jelas dalam Tahdhib al-Kamal.',
  },
  'ibnu-masud': {
    tahunLahir: '~32 SH',
    tahunWafatDetail: '32 H',
    tahunLiqa: 'Antara terawal memeluk Islam di Makkah (~10 SH)',
    tahunJadiMurid: 'Melazimi Nabi ﷺ di Makkah & Madinah (~10 SH–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'jabir-abdullah': {
    tahunLahir: '~16 SH',
    tahunWafatDetail: '78 H',
    tahunLiqa: 'Menyertai Bai’ah al-‘Aqabah Kedua (~1 SH)',
    tahunJadiMurid: 'Murid Rasulullah ﷺ di Madinah (1–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'muadz-jabal': {
    tahunLahir: '~20 SH',
    tahunWafatDetail: '18 H',
    tahunLiqa: 'Bai’ah al-‘Aqabah Kedua (~1 SH)',
    tahunJadiMurid: 'Berguru kepada Nabi ﷺ sehingga diutus ke Yaman (9–10 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'abu-said-khudri': {
    tahunLahir: '~10 SH',
    tahunWafatDetail: '74 H',
    tahunLiqa: 'Diperkenalkan kepada Nabi ﷺ ketika Perang Uhud (3 H, umur 13 tahun)',
    tahunJadiMurid: 'Menyertai medan Khandaq & belajar di Madinah (5–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'abu-dzar': {
    tahunLahir: null,
    tahunWafatDetail: '32 H',
    tahunLiqa: 'Memeluk Islam di Makkah pada fasa awal kenabian',
    tahunJadiMurid: 'Berhijrah selepas Perang Khandaq (~5–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'tidak_direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'partial_record',
    auditNote: 'Identiti sahih tanpa kekaburan; tahun lahir tepat tidak direkodkan dalam teks asal.',
  },
  'numan-basyir': {
    tahunLahir: '2 H (kelahiran Ansar pertama selepas Hijrah)',
    tahunWafatDetail: '64 H',
    tahunLiqa: 'Didoakan oleh Rasulullah ﷺ pada awal hayatnya (2–11 H)',
    tahunJadiMurid: 'Mendengar hadis secara langsung pada usia mumayyiz (~9–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'utsman-affan': {
    tahunLahir: '~47 SH',
    tahunWafatDetail: '35 H',
    tahunLiqa: 'Memeluk Islam pada fasa terawal melalui Abu Bakar (~13 SH)',
    tahunJadiMurid: 'Sahabat kibar & menantu Rasulullah ﷺ (~13 SH–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'abu-darda': {
    tahunLahir: null,
    tahunWafatDetail: '32 H',
    tahunLiqa: 'Memeluk Islam selepas Perang Badar (2 H)',
    tahunJadiMurid: 'Melazimi majlis ilmu di Madinah sejak 2–11 H',
    statusKelengkapanMedan: { tahunLahir: 'tidak_direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'partial_record',
    auditNote: 'Identiti sahih; tahun lahir tepat tidak direkodkan dalam sumber klasik.',
  },
  'abu-musa': {
    tahunLahir: '~21 SH',
    tahunWafatDetail: '44 H',
    tahunLiqa: 'Tiba dari Habsyah bersama rombongan Khaibar (7 H)',
    tahunJadiMurid: 'Berguru kepada Rasulullah ﷺ di Madinah (7–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'tamim-dari': {
    tahunLahir: null,
    tahunWafatDetail: '40 H',
    tahunLiqa: 'Memeluk Islam & berhijrah bersama delegasi Banu al-Dar (9 H)',
    tahunJadiMurid: 'Berguru kepada Nabi ﷺ pada tahun 9–11 H',
    statusKelengkapanMedan: { tahunLahir: 'tidak_direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'partial_record',
    auditNote: 'Identiti sahih; tahun lahir tidak direkodkan dalam teks rujukan.',
  },
  'nafi-maula': {
    tahunLahir: null,
    tahunWafatDetail: '117 H',
    tahunLiqa: 'Bertemu & berkhidmat kepada Ibnu Umar selepas pembebasan bahagian barat (~40–73 H)',
    tahunJadiMurid: 'Menuntut ilmu daripada Ibnu Umar selama ~30 tahun (~43–73 H)',
    statusKelengkapanMedan: { tahunLahir: 'tidak_direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'partial_record',
    auditNote: 'Identiti dan tempoh murid bersama Ibnu Umar sahih; tahun lahir tepat tidak direkodkan dalam Tahdhib al-Kamal.',
  },
  'az-zuhri': {
    tahunLahir: '50 H / 51 H',
    tahunWafatDetail: '124 H',
    tahunLiqa: 'Bertemu Anas bin Malik di Damsyik & Sa’id bin al-Musayyib di Madinah (~70–94 H)',
    tahunJadiMurid: 'Melazimi Sa’id bin al-Musayyib selama ~10 tahun (~75–85 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'said-musayyib': {
    tahunLahir: '15 H (pada zaman Khalifah Umar)',
    tahunWafatDetail: '94 H',
    tahunLiqa: 'Bertemu Utsman, Ali, Aisyah & Abu Hurairah di Madinah (~30–58 H)',
    tahunJadiMurid: 'Melazimi Abu Hurairah (menantunya) & fuqaha Madinah (~35–58 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'yahya-ansari': {
    tahunLahir: '~68 H',
    tahunWafatDetail: '143 H',
    tahunLiqa: 'Bertemu Anas bin Malik di Madinah (~85–93 H)',
    tahunJadiMurid: 'Berguru kepada Sa’id bin al-Musayyib & Muhammad bin Ibrahim al-Taimi (~85–110 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'sufyan-tsauri': {
    tahunLahir: '97 H',
    tahunWafatDetail: '161 H',
    tahunLiqa: 'Bertemu Al-A’masy, Manshur & Yahya bin Sa’id al-Ansari di Kufah & Hijaz (~115–140 H)',
    tahunJadiMurid: 'Mula menuntut ilmu pada usia muda di Kufah (~112 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal; dibezakan daripada Sufyan bin ‘Uyaynah.',
  },
  'syubah-hajjaj': {
    tahunLahir: '82 H / 83 H',
    tahunWafatDetail: '160 H',
    tahunLiqa: 'Bertemu Qatadah, Al-Hakam & Amr bin Dinar di Basrah/Makkah (~100–125 H)',
    tahunJadiMurid: 'Menekuni ilmu hadis selepas menuntut sastera Arab (~102 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'imam-bukhari': {
    tahunLahir: '194 H',
    tahunWafatDetail: '256 H',
    tahunLiqa: 'Rihlah ke Makkah & Madinah 210 H; bertemu Imam Ahmad & Ali bin al-Madini',
    tahunJadiMurid: 'Mula menghafal hadis pada usia 10 tahun (204 H) & menulis pada 212 H',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam Tahdhib al-Kamal, Tahdhib al-Tahdhib & Taqrib.',
  },
  'imam-muslim': {
    tahunLahir: '204 H',
    tahunWafatDetail: '261 H',
    tahunLiqa: 'Bertemu Qutaibah, Ahmad bin Hanbal & Imam Al-Bukhari di Naisabur (~250 H)',
    tahunJadiMurid: 'Mula menuntut hadis 218 H pada usia 14 tahun',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam Tahdhib al-Kamal, Tahdhib al-Tahdhib & Taqrib.',
  },
  'imam-abu-daud': {
    tahunLahir: '202 H',
    tahunWafatDetail: '275 H',
    tahunLiqa: 'Mengunjungi Baghdad, Basrah, Syam & Mesir (~220–240 H)',
    tahunJadiMurid: 'Menuntut ilmu daripada Al-Qa’nabi & Imam Ahmad sejak ~220 H',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam Tahdhib al-Kamal & Taqrib.',
  },
  'imam-tirmidzi': {
    tahunLahir: '209 H',
    tahunWafatDetail: '279 H',
    tahunLiqa: 'Berguru & berdiskusi ‘ilal bersama Imam Al-Bukhari (~235–250 H)',
    tahunJadiMurid: 'Rihlah ke Khurasan, Iraq & Hijaz sejak ~230 H',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'imam-nasai': {
    tahunLahir: '215 H',
    tahunWafatDetail: '303 H',
    tahunLiqa: 'Rihlah ke Khurasan, Hijaz, Iraq & Mesir (~230–250 H)',
    tahunJadiMurid: 'Berguru kepada Qutaibah bin Sa’id selama setahun dua bulan (~230 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'imam-ibnu-majah': {
    tahunLahir: '209 H',
    tahunWafatDetail: '273 H',
    tahunLiqa: 'Rihlah ke Iraq, Hijaz, Syam & Mesir (~230–245 H)',
    tahunJadiMurid: 'Berguru kepada Abu Bakar bin Abi Syaibah & Ibn Numair (~230 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'imam-ahmad': {
    tahunLahir: '164 H',
    tahunWafatDetail: '241 H',
    tahunLiqa: 'Rihlah ke Kufah, Basrah, Makkah, Yaman & bertemu Asy-Syafi’i (~183–198 H)',
    tahunJadiMurid: 'Mula menuntut hadis pada 179 H (umur 15 tahun)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'imam-malik': {
    tahunLahir: '93 H',
    tahunWafatDetail: '179 H',
    tahunLiqa: 'Melazimi Nafi’, Az-Zuhri & Rabi’ah di Madinah (~108–124 H)',
    tahunJadiMurid: 'Menuntut ilmu hadis di Madinah sejak usia remaja (~108 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'imam-darimi': {
    tahunLahir: '181 H',
    tahunWafatDetail: '255 H',
    tahunLiqa: 'Rihlah ke Hijaz, Syam, Iraq & Mesir (~200–220 H)',
    tahunJadiMurid: 'Berguru kepada Yazid bin Harun & Ja’far bin Aun (~200 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam Tahdhib al-Kamal, Tahdhib al-Tahdhib & Taqrib.',
  },
  'imam-ibnu-hibban': {
    tahunLahir: '~270 H',
    tahunWafatDetail: '354 H',
    tahunLiqa: 'Bertemu Ibnu Khuzaimah di Naisabur & An-Nasa’i di Mesir (~295–305 H)',
    tahunJadiMurid: 'Rihlah ilmu merentas Khurasan, Iraq & Syam (~290 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Tarikh rujukan disahkan.',
  },
  'imam-hakim': {
    tahunLahir: '321 H',
    tahunWafatDetail: '405 H',
    tahunLiqa: 'Bertemu Ibnu Hibban & Imam Ad-Daraquthni di Baghdad (~341–360 H)',
    tahunJadiMurid: 'Mula mendengar hadis pada 330 H (umur 9 tahun)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Tarikh rujukan disahkan.',
  },
  'imam-ibnu-khuzaimah': {
    tahunLahir: '223 H',
    tahunWafatDetail: '311 H',
    tahunLiqa: 'Bertemu Imam Muslim & Al-Muzani di Mesir/Iraq (~245–260 H)',
    tahunJadiMurid: 'Mula menuntut ilmu selepas menghafal Al-Quran (~238 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Tarikh rujukan disahkan.',
  },
  'imam-daraquthni': {
    tahunLahir: '306 H',
    tahunWafatDetail: '385 H',
    tahunLiqa: 'Menuntut ilmu di Baghdad, Kufah, Basrah, Syam & Mesir (~318–350 H)',
    tahunJadiMurid: 'Mula mendengar hadis sejak usia muda (~316 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Tarikh rujukan disahkan.',
  },
  'imam-baihaqi': {
    tahunLahir: '384 H',
    tahunWafatDetail: '458 H',
    tahunLiqa: 'Melazimi Imam Al-Hakim di Naisabur (~399–405 H)',
    tahunJadiMurid: 'Mula mendengar hadis pada usia 15 tahun (399 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Tarikh rujukan disahkan.',
  },
  'imam-ibnu-abi-syaibah': {
    tahunLahir: '159 H',
    tahunWafatDetail: '235 H',
    tahunLiqa: 'Berguru kepada Waki’ bin al-Jarrah & Sufyan bin ‘Uyaynah (~175–195 H)',
    tahunJadiMurid: 'Menuntut ilmu di Kufah & Hijaz (~175 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'imam-syafii': {
    tahunLahir: '150 H',
    tahunWafatDetail: '204 H',
    tahunLiqa: 'Menemui Imam Malik di Madinah (~170 H) & melazimi beliau hingga 179 H',
    tahunJadiMurid: 'Menghafal Al-Muwatta’ & berguru kepada Muslim bin Khalid Az-Zanji di Makkah (~163 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam Tahdhib al-Kamal & Tahdhib al-Tahdhib.',
  },
  'imam-thabrani': {
    tahunLahir: '260 H',
    tahunWafatDetail: '360 H',
    tahunLiqa: 'Rihlah hadis selama 33 tahun ke Syam, Hijaz, Mesir, Iraq & Yaman (273–306 H)',
    tahunJadiMurid: 'Mula mendengar hadis pada 273 H (usia 13 tahun)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Tarikh rujukan disahkan.',
  },
  'imam-zaid': {
    tahunLahir: '~79 H',
    tahunWafatDetail: '122 H',
    tahunLiqa: 'Belajar daripada bapanya Ali Zainal Abidin & abangnya Muhammad al-Baqir di Madinah (~90–114 H)',
    tahunJadiMurid: 'Melazimi majlis ilmu Ahlul Bait di Madinah & Kufah (~90 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam Tahdhib al-Kamal, Tahdhib al-Tahdhib & Taqrib.',
  },
  'ali-abi-talib': {
    tahunLahir: '~23 SH',
    tahunWafatDetail: '40 H',
    tahunLiqa: 'Dibela oleh Rasulullah ﷺ sejak kecil di Makkah (~13 SH)',
    tahunJadiMurid: 'Kanak-kanak pertama beriman & melazimi Nabi ﷺ (~13 SH–11 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Disahkan lengkap dalam 4 Kitab Rijal.',
  },
  'imam-ibn-qayyim': {
    tahunLahir: '691 H',
    tahunWafatDetail: '751 H',
    tahunLiqa: 'Berguru kepada Syaikhul Islam Ibn Taimiyyah & Al-Hafiz Al-Mizzi di Damsyik (712–728 H)',
    tahunJadiMurid: 'Melazimi majlis hadis dan tahqiq di Madrasah Al-Jawziyyah Damsyik (~705–728 H)',
    statusKelengkapanMedan: { tahunLahir: 'direkodkan', tahunWafat: 'direkodkan', tahunLiqa: 'direkodkan', tahunJadiMurid: 'direkodkan' },
    auditStatus: 'verified',
    auditNote: 'Tarikh rujukan biografi disahkan dalam Al-Bidayah wa al-Nihayah & Dzail Tabaqat al-Hanabilah.',
  },
};

for (const item of RIJAL_DATA) {
  const meta = CORE_RIJAL_CHRONOLOGY[item.id];
  if (meta) {
    Object.assign(item, meta);
  }
}

export interface RijalBookEntrySample {
  id: string;
  rijalId?: string;
  namaPerawi: string;
  namaArab: string;
  rumuzKutub: string;
  tabaqahAtauKategori: string;
  petikanArab: string;
  terjemahanMelayu: string;
  ulasanKitab: string;
}

export type RijalBookId =
  | 'al-kamal'
  | 'tahdhib-al-kamal'
  | 'tahdhib-al-tahdhib'
  | 'taqrib-al-tahdhib'
  | 'al-kuna-muslim'
  | 'al-kuna-nasai'
  | 'al-kuna-dulabi'
  | 'al-kuna-hakim-naisaburi'
  | 'al-kuna-hakim-kabir';

export interface RijalReferenceBook {
  id: RijalBookId;
  urutan: number;
  bookCategory?: 'silsilah' | 'al-kuna';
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
  jumlahMukaSurat: string;
  jumlahDaftarPerawi: string;
  metodologiRingkas: string;
  perananKajian: string;
  strukturKandungan: string[];
  keistimewaanUtama: string[];
  contohEntri: RijalBookEntrySample[];
  shamelaId?: number;
  shamelaUrl?: string;
  alMaktabaUrl?: string;
  islamwebUrl?: string;
  totalVolumes?: number;
  totalPages?: number;
  printedEditionTotalPages?: number;
  muhaqqiq?: string;
  penerbit?: string;
  tahunTerbit?: string;
  shamelaVerifiedStatus?: string;
  volumePageRanges?: ShamelaVolumePageRange[];
  shamelaBabPageIndex?: ShamelaBabPageIndexItem[];
}

export const RIJAL_BOOKS_DATA: RijalReferenceBook[] = [
  {
    id: 'al-kamal',
    urutan: 1,
    judul: "Al-Kamal fi Asma' al-Rijal",
    judulRingkas: "Al-Kamal fi Asma' al-Rijal",
    judulArab: 'الْكَمَالُ فِي أَسْمَاءِ الرِّجَالِ',
    pengarang: "Al-Hafiz 'Abd al-Ghani al-Maqdisi",
    pengarangRingkas: "'Abd al-Ghani al-Maqdisi",
    tahunWafat: 'w. 600 H',
    tahapSilsilah: 'Kitab 1 · Asas Rijal Kutub al-Sittah',
    anggaranJilidRingkas: '4–10 Jilid',
    anggaranEntriRingkas: '6,540 Entri (Sekitar 6,000+–7,000+)',
    totalLoadedEntries: 6540,
    jumlahMukaSurat:
      'Tiada satu angka mutlak kerana berbeza mengikut cetakan/jilid dan manuskrip (lazimnya terbit sekitar 4–10 jilid bergantung pada edisi dan semakan).',
    jumlahDaftarPerawi:
      'Menjadi asas kepada daftar perawi Kutub al-Sittah (sekitar 6,000+ hingga 7,000+ entri perawi sebelum ditambah secara besar-besaran dalam Tahdhib al-Kamal; pangkalan data memuatkan penuh 6,540 entri perawi).',
    metodologiRingkas:
      'Kitab terawal yang menghimpunkan secara khusus nama-nama perawi bagi enam kitab induk hadis (Kutub al-Sittah: Sahih al-Bukhari, Sahih Muslim, Sunan Abi Daud, Jami’ al-Tirmidzi, Sunan al-Nasa’i, dan Sunan Ibn Majah) secara tersusun mengikut abjad.',
    perananKajian:
      'Menjadi batu asas kepada tradisi penyusunan ensiklopedia perawi Kutub al-Sittah sebelum disemak, diperbaiki susunan, dan diperluas oleh Imam al-Mizzi (rujukan Shamela edisi Dar Ghiras, 10 jilid).',
    strukturKandungan: [
      'Mukadimah: Kepentingan sanad, kemuliaan ilmu hadis, dan syarat periwayatan.',
      'Bahagian Sahabat: Didahulukan dengan biografi 10 Sahabat yang dijamin syurga (Al-‘Asyarah Al-Mubasysyarun bil-Jannah).',
      'Susunan Abjad Perawi Lelaki: Bermula dengan nama "Muhammad" kerana memuliakan nama Rasulullah ﷺ, kemudian diikuti tertib huruf hijaiyyah.',
      'Bahagian Kunyah, Laqab & Nisbah: Menghimpunkan perawi yang lebih dikenali dengan gelaran atau kunyah bagi mengelakkan pertindihan identiti.',
      'Bahagian Perawi Wanita (Kitab al-Nisa’): Biografi Sahabiyyat dan Tabi‘iyyat yang meriwayatkan hadis dalam Kutub al-Sittah.',
    ],
    keistimewaanUtama: [
      'Merintis penggabungan daftar perawi 6 kitab hadis utama (Kutub al-Sittah) dalam satu karya bersepadu.',
      'Menyebut guru tempat perawi mengambil hadis, murid yang meriwayatkan daripadanya, serta kitab mana daripada Kutub al-Sittah yang mengeluarkan riwayatnya.',
      'Menyertakan tarikh wafat (jika direkodkan dalam sumber awal) serta petikan penilaian Jarh wa Ta’dil daripada imam-imam awal seperti Ahmad bin Hanbal, Yahya bin Ma’in, dan Abu Hatim al-Razi.',
    ],
    contohEntri: [
      {
        id: 'kamal-1',
        rijalId: 'umar-khattab',
        namaPerawi: 'Umar bin Al-Khattab Al-Adawi',
        namaArab: 'عُمَرُ بْنُ الْخَطَّابِ بْنِ نُفَيْلٍ الْقُرَشِيُّ الْعَدَوِيُّ',
        rumuzKutub: 'Diriwayatkan oleh Enam Imam (Kutub al-Sittah)',
        tabaqahAtauKategori: 'Sahabat Kibar · Amirul Mukminin Kedua',
        petikanArab:
          'أَبُو حَفْصٍ عُمَرُ بْنُ الْخَطَّابِ أَمِيرُ الْمُؤْمِنِينَ، رَوَى عَنْ رَسُولِ اللَّهِ ﷺ وَعَنْ أَبِي بَكْرٍ الصِّدِّيقِ، أَخْرَجَ لَهُ الْجَمَاعَةُ.',
        terjemahanMelayu:
          'Abu Hafs Umar bin al-Khattab Amirul Mukminin. Meriwayatkan daripada Rasulullah ﷺ dan daripada Abu Bakar al-Siddiq. Hadisnya dikeluarkan oleh al-Jama’ah (kesemua enam imam Kutub al-Sittah).',
        ulasanKitab:
          'Al-Maqdisi meletakkan beliau pada permulaan bab Khulafa’ al-Rasyidin sebagai paksi sanad Madinah.',
      },
      {
        id: 'kamal-2',
        rijalId: 'nafi-maula',
        namaPerawi: "Nafi' Maula Ibnu Umar",
        namaArab: 'نَافِعٌ أَبُو عَبْدِ اللَّهِ الْمَدَنِيُّ مَوْلَى ابْنِ عُمَرَ',
        rumuzKutub: 'Diriwayatkan oleh Enam Imam (Kutub al-Sittah)',
        tabaqahAtauKategori: 'Tabi’in Madinah · w. 117 H',
        petikanArab:
          'نَافِعٌ مَوْلَى عَبْدِ اللَّهِ بْنِ عُمَرَ، رَوَى عَنِ ابْنِ عُمَرَ وَعَائِشَةَ وَأَبِي هُرَيْرَةَ، وَعَنْهُ مَالِكٌ وَأَيُّوبُ وَعُبَيْدُ اللَّهِ بْنُ عُمَرَ، اتَّفَقُوا عَلَى ثِقَتِهِ.',
        terjemahanMelayu:
          'Nafi’ maula Abdullah bin Umar. Meriwayatkan daripada Ibnu Umar, Aisyah, dan Abu Hurairah; dan meriwayatkan daripadanya Malik, Ayyub, serta Ubaidullah bin Umar. Para imam bersepakat atas sifat thiqahnya.',
        ulasanKitab:
          'Menjadi contoh entri perawi Tabi’in teras yang riwayatnya memenuhi kesemua enam kitab induk hadis; tahun lahirnya tidak direkodkan secara tepat dalam teks klasik.',
      },
      {
        id: 'kamal-3',
        rijalId: 'az-zuhri',
        namaPerawi: 'Muhammad bin Muslim bin Syihab Az-Zuhri',
        namaArab: 'مُحَمَّدُ بْنُ مُسْلِمِ بْنِ عُبَيْدِ اللَّهِ بْنِ شِهَابٍ الزُّهْرِيُّ',
        rumuzKutub: 'Diriwayatkan oleh Enam Imam (Kutub al-Sittah)',
        tabaqahAtauKategori: 'Tabi’in Shighar · w. 124 H',
        petikanArab:
          'أَبُو بَكْرٍ الْقُرَشِيُّ الزُّهْرِيُّ الْمَدَنِيُّ، رَوَى عَنْ أَنَسِ بْنِ مَالِكٍ وَسَعِيدِ بْنِ الْمُسَيِّبِ وَعُرْوَةَ، أَخْرَجَ لَهُ السِّتَّةُ.',
        terjemahanMelayu:
          'Abu Bakar al-Qurasyi al-Zuhri al-Madani. Meriwayatkan daripada Anas bin Malik, Sa’id bin al-Musayyib, dan ‘Urwah. Hadisnya dikeluarkan oleh enam imam.',
        ulasanKitab:
          'Dimulakan dalam bab nama "Muhammad" mengikut kaedah Al-Maqdisi yang mendahulukan nama Muhammad.',
      },
      {
        id: 'kamal-4',
        rijalId: 'yahya-ansari',
        namaPerawi: "Yahya bin Sa'id Al-Ansari",
        namaArab: 'يَحْيَى بْنُ سَعِيدِ بْنِ قَيْسٍ الْأَنْصَارِيُّ الْمَدَنِيُّ الْقَاضِي',
        rumuzKutub: 'Diriwayatkan oleh Enam Imam (Kutub al-Sittah)',
        tabaqahAtauKategori: 'Tabi’in Shighar · w. 143 H',
        petikanArab:
          'أَبُو سَعِيدٍ الْأَنْصَارِيُّ قَاضِي الْمَدِينَةِ، رَوَى عَنْ أَنَسٍ وَالسَّائِبِ بْنِ يَزِيدَ وَمُحَمَّدِ بْنِ إِبْرَاهِيمَ التَّيْمِيِّ، ثِقَةٌ ثَبْتٌ.',
        terjemahanMelayu:
          'Abu Sa’id al-Ansari Qadi Madinah. Meriwayatkan daripada Anas, al-Sa’ib bin Yazid, dan Muhammad bin Ibrahim al-Taimi. Beliau thiqah lagi tsabt.',
        ulasanKitab:
          'Perawi tunggal pada thabaqah pertengahan bagi hadis masyhur "Innamal a’malu bin-niyyat".',
      },
      {
        id: 'kamal-5',
        rijalId: 'aisyah',
        namaPerawi: 'Aisyah binti Abu Bakar As-Siddiq r.a. (Kitab al-Nisa’)',
        namaArab: 'عَائِشَةُ بِنْتُ أَبِي بَكْرٍ الصِّدِّيقِ أُمُّ الْمُؤْمِنِينَ رَضِيَ اللَّهُ عَنْهَا',
        rumuzKutub: 'Diriwayatkan oleh Enam Imam (Kutub al-Sittah)',
        tabaqahAtauKategori: 'Sahabiyyat & Fuqaha · w. 58 H',
        petikanArab:
          'عَائِشَةُ بِنْتُ أَبِي بَكْرٍ الصِّدِّيقِ أُمُّ الْمُؤْمِنِينَ، تُكْنَى أُمَّ عَبْدِ اللَّهِ، رَوَتْ عَنِ النَّبِيِّ ﷺ، وَعَنْهَا عُرْوَةُ وَالْقَاسِمُ وَعَمْرَةُ، تُوُفِّيَتْ سَنَةَ ثَمَانٍ وَخَمْسِينَ.',
        terjemahanMelayu:
          'Aisyah binti Abu Bakar al-Siddiq Ummul Mukminin, berkunyah Ummu Abdillah. Meriwayatkan daripada Nabi ﷺ; diriwayatkan daripadanya oleh Urwah, al-Qasim, dan Amrah. Wafat pada tahun 58 H.',
        ulasanKitab:
          'Mewakili bahagian Kitab al-Nisa’ (perawi wanita) dalam Al-Kamal bersama penyatuan kunyah Ummu Abdillah.',
      },
    ],
  },
  {
    id: 'tahdhib-al-kamal',
    urutan: 2,
    judul: "Tahdhib al-Kamal fi Asma' al-Rijal",
    judulRingkas: 'Tahdhib al-Kamal (Al-Mizzi)',
    judulArab: 'تَهْذِيبُ الْكَمَالِ فِي أَسْمَاءِ الرِّجَالِ',
    pengarang: 'Al-Hafiz Jamal al-Din al-Mizzi',
    pengarangRingkas: 'Jamal al-Din al-Mizzi',
    tahunWafat: 'w. 742 H',
    tahapSilsilah: 'Kitab 2 · Perluasan & Semakan Induk Terbesar',
    anggaranJilidRingkas: '35 Jilid (Edisi Muhaqqaq)',
    anggaranEntriRingkas: '11,000 Entri (Sekitar 8,600–11,000+)',
    totalLoadedEntries: 11000,
    jumlahMukaSurat:
      'Tiada satu angka mutlak kerana berbeza mengikut cetakan (lazimnya sekitar 35 jilid dalam cetakan muhaqqaq seperti edisi Bashshar ‘Awwad Ma’ruf, dengan puluhan ribu halaman keseluruhan termasuk indeks).',
    jumlahDaftarPerawi:
      'Sekitar 8,600 hingga 11,000+ entri/daftar perawi bergantung pada cara pengiraan (termasuk pengulangan pada bahagian kunyah, laqab, nisbah, dan perawi wanita; pangkalan data memuatkan penuh 11,000 entri perawi).',
    metodologiRingkas:
      'Memperluas kitab Al-Kamal dengan menambah lebih 1,700 perawi yang tertinggal, memasukkan perawi karya sampingan Imam Enam (seperti Al-Adab al-Mufrad dan al-Marasil), menyusun senarai guru serta murid secara menyeluruh, dan memperkenalkan kod huruf (rumuz) kitab rujukan.',
    perananKajian:
      'Rujukan ensiklopedik paling lengkap untuk menjejak jaringan guru-murid (tabaqat) dan membuktikan pertemuan sanad bagi pengkaji ilmu hadis lanjutan.',
    strukturKandungan: [
      'Sistem Rumuz (Kod Huruf Kitab): (ع) bagi Jama’ah 6 Kitab, (خ) Bukhari, (م) Muslim, (د) Abu Daud, (ت) Tirmidzi, (س) Nasa’i, (ق) Ibnu Majah, serta rumuz karya sampingan seperti (بخ) Al-Adab al-Mufrad dan (مد) Marasil Abi Daud.',
      'Susunan Abjad Ketat (Huruf demi Huruf): Menyusun nama perawi dan nama bapa secara alfabetikal penuh bagi memudahkan carian.',
      'Senarai Guru & Murid Berabjad: Menyusun kesemua guru dan murid seseorang perawi mengikut urutan abjad — inovasi besar Imam al-Mizzi.',
      'Bab Tamyiz (Membezakan Perawi Senama): Menambah biografi perawi yang mempunyai nama serupa untuk mengelakkan kekeliruan sanad.',
    ],
    keistimewaanUtama: [
      'Ensiklopedia Rijal paling komprehensif bagi Kutub al-Sittah dan karya-karya lampiran Imam Enam.',
      'Setiap entri menyenaraikan puluhan hingga ratusan guru dan murid secara berabjad untuk menguji ketersambungan sanad (ittisal al-sanad).',
      'Memuatkan riwayat lengkap kata-kata ulama Jarh wa Ta’dil berserta sanad Imam al-Mizzi sendiri kepada para pengkritik hadis tersebut.',
    ],
    contohEntri: [
      {
        id: 'mizzi-1',
        rijalId: 'imam-malik',
        namaPerawi: 'Imam Malik bin Anas Al-Asbahi',
        namaArab: 'ع : مَالِكُ بْنُ أَنَسِ بْنِ مَالِكِ بْنِ أَبِي عَامِرٍ الْأَصْبَحِيُّ الْمَدَنِيُّ',
        rumuzKutub: 'ع (Diriwayatkan oleh Jama’ah 6 Kitab)',
        tabaqahAtauKategori: 'Imam Dar al-Hijrah · w. 179 H',
        petikanArab:
          'ع : مَالِكُ بْنُ أَنَسٍ أَبُو عَبْدِ اللَّهِ الْمَدَنِيُّ إِمَامُ دَارِ الْهِجْرَةِ، رَوَى عَنْ نَافِعٍ وَالزُّهْرِيِّ وَيَحْيَى بْنِ سَعِيدٍ، قَالَ الشَّافِعِيُّ: إِذَا ذُكِرَ الْعُلَمَاءُ فَمَالِكٌ النَّجْمُ.',
        terjemahanMelayu:
          '[Rumuz ع]: Malik bin Anas Abu Abdullah al-Madani, Imam Dar al-Hijrah. Meriwayatkan daripada Nafi’, al-Zuhri, dan Yahya bin Sa’id (disusun berabjad). Al-Syafi’i berkata: Apabila disebut para ulama, maka Malik adalah bintangnya.',
        ulasanKitab:
          'Dalam Tahdhib al-Kamal, biografi Imam Malik merangkumi puluhan halaman yang menyenaraikan ratusan muridnya mengikut abjad.',
      },
      {
        id: 'mizzi-2',
        rijalId: 'sufyan-tsauri',
        namaPerawi: 'Sufyan bin Sa’id Ats-Tsauri',
        namaArab: 'ع : سُفْيَانُ بْنُ سَعِيدِ بْنِ مَسْرُوقٍ الثَّوْرِيُّ أَبُو عَبْدِ اللَّهِ الْكُوفِيُّ',
        rumuzKutub: 'ع (Diriwayatkan oleh Jama’ah 6 Kitab)',
        tabaqahAtauKategori: 'Amirul Mukminin fil Hadith · w. 161 H',
        petikanArab:
          'ع : سُفْيَانُ بْنُ سَعِيدٍ الثَّوْرِيُّ، قَالَ شُعْبَةُ وَابْنُ مَعِينٍ: سُفْيَانُ أَمِيرُ الْمُؤْمِنِينَ فِي الْحَدِيثِ، وَرَتَّبَ الْمِزِّيُّ شُيُوخَهُ وَتَلَامِيذَهُ عَلَى حُرُوفِ الْمُعْجَمِ.',
        terjemahanMelayu:
          '[Rumuz ع]: Sufyan bin Sa’id al-Tsauri. Syu’bah dan Ibnu Ma’in berkata: Sufyan adalah Amirul Mukminin dalam bidang hadis. Al-Mizzi menyusun senarai guru dan muridnya yang ratusan orang mengikut huruf abjad.',
        ulasanKitab:
          'Menunjukkan ketelitian al-Mizzi memetakan jaringan sanad Kufah, Basrah, dan Hijaz.',
      },
      {
        id: 'mizzi-3',
        rijalId: 'syubah-hajjaj',
        namaPerawi: "Syu'bah bin Al-Hajjaj Al-Wasithi",
        namaArab: 'ع : شُعْبَةُ بْنُ الْحَجَّاجِ بْنِ الْوَرْدِ الْعَتَكِيُّ أَبُو بِسْطَامٍ الْوَاسِطِيُّ',
        rumuzKutub: 'ع (Diriwayatkan oleh Jama’ah 6 Kitab)',
        tabaqahAtauKategori: 'Imam Ahlul Iraq · w. 160 H',
        petikanArab:
          'ع : شُعْبَةُ بْنُ الْحَجَّاجِ أَبُو بِسْطَامٍ، أَوَّلُ مَنْ فَتَّشَ بِالْعِرَاقِ عَنْ أَمْرِ الْمُحَدِّثِينَ وَجَانَبَ الضُّعَفَاءَ وَالْمَتْرُوكِينَ.',
        terjemahanMelayu:
          '[Rumuz ع]: Syu’bah bin al-Hajjaj Abu Bistham, tokoh pertama di Iraq yang memeriksa hal-ehwal perawi hadis secara rapi serta menjauhi perawi lemah dan matruk.',
        ulasanKitab:
          'Al-Mizzi menghimpunkan sanad-sanad pujian Imam Ahmad dan al-Syafi’i terhadap ketelitian Syu’bah.',
      },
      {
        id: 'mizzi-4',
        rijalId: 'imam-bukhari',
        namaPerawi: 'Imam Muhammad bin Ismail Al-Bukhari',
        namaArab: 'ت س : مُحَمَّدُ بْنُ إِسْمَاعِيلَ بْنِ إِبْرَاهِيمَ الْبُخَارِيُّ الْجُعْفِيُّ',
        rumuzKutub: 'ت س (Diriwayatkan dalam Jami’ al-Tirmidzi & Sunan al-Nasa’i)',
        tabaqahAtauKategori: 'Imam Al-Muhadditsin · w. 256 H',
        petikanArab:
          'ت س : مُحَمَّدُ بْنُ إِسْمَاعِيلَ الْبُخَارِيُّ أَبُو عَبْدِ اللَّهِ، صَاحِبُ الصَّحِيحِ، رَوَى عَنْهُ التِّرْمِذِيُّ فِي جَامِعِهِ وَالنَّسَائِيُّ.',
        terjemahanMelayu:
          '[Rumuz ت س]: Muhammad bin Ismail al-Bukhari Abu Abdullah, pengarang al-Sahih. Al-Tirmidzi dan al-Nasa’i meriwayatkan daripadanya di dalam kitab mereka.',
        ulasanKitab:
          'Al-Mizzi memasukkan biografi pengarang Kutub al-Sittah sendiri apabila nama mereka muncul sebagai guru dalam kitab rakan/murid mereka.',
      },
      {
        id: 'mizzi-5',
        rijalId: 'waki-bin-al-jarrah',
        namaPerawi: "Waki' bin al-Jarrah (Abu Sufyan) vs Waki' bin Hudus",
        namaArab: 'ع : وَكِيعُ بْنُ الْجَرَّاحِ أَبُو سُفْيَانَ الرُّؤَاسِيُّ الْكُوفِيُّ',
        rumuzKutub: 'ع (Jama’ah 6 Kitab) vs د ت س ق (Waki’ bin Hudus)',
        tabaqahAtauKategori: 'Bab Tamyiz & Al-Kuna · w. 197 H vs w. 129 H',
        petikanArab:
          'ع : وَكِيعُ بْنُ الْجَرَّاحِ بْنِ مَلِيحٍ الرُّؤَاسِيُّ أَبُو سُفْيَانَ الْكُوفِيُّ (وُلِدَ سَنَةَ ١٢٩ هـ وَمَاتَ سَنَةَ ١٩٧ هـ)، وَيُفَرَّقُ بَيْنَهُ وَبَيْنَ وَكِيعِ بْنِ حُدُسٍ الْعُقَيْلِيِّ الَّذِي رَوَى عَنْ عَمِّهِ أَبِي رَزِينٍ.',
        terjemahanMelayu:
          '[Rumuz ع]: Waki’ bin al-Jarrah bin Malih al-Ru’asi Abu Sufyan al-Kufi (lahir 129 H, wafat 197 H); dibezakan secara tegas daripada Waki’ bin Hudus al-‘Uqayli (perawi dari bapa saudaranya Abu Razin).',
        ulasanKitab:
          'Menjadi piawaian rujukan silang kunyah & perawi senama (Bab Tamyiz) sebelum sebarang kunyah ditandakan needs_review.',
      },
    ],
  },
  {
    id: 'tahdhib-al-tahdhib',
    urutan: 3,
    judul: 'Tahdhib al-Tahdhib',
    judulRingkas: 'Tahdhib al-Tahdhib (Ibn Hajar)',
    judulArab: 'تَهْذِيبُ التَّهْذِيبِ',
    pengarang: "Al-Hafiz Ibn Hajar al-'Asqalani",
    pengarangRingkas: "Ibn Hajar al-'Asqalani",
    tahunWafat: 'w. 852 H',
    tahapSilsilah: 'Kitab 3 · Ringkasan Kritis & Penambahan Jarh wa Ta’dil',
    anggaranJilidRingkas: '4–12 Jilid (~2,700–5,300+ m/s)',
    anggaranEntriRingkas: '10,650 Entri (Sekitar 8,600–11,000+)',
    totalLoadedEntries: 10650,
    jumlahMukaSurat:
      'Tiada satu angka mutlak kerana berbeza mengikut cetakan (lazimnya sekitar 2,700 hingga 5,300+ muka surat bergantung pada jumlah jilid dan saiz cetakan, contohnya 4 jilid ~2,792 m/s atau 7–8 jilid ~4,000–5,320 m/s).',
    jumlahDaftarPerawi:
      'Mengikuti kerangka perawi Tahdhib al-Kamal (sekitar 8,600 hingga 11,000+ entri termasuk bahagian akhir/tambahan mengikut kaedah cetakan; pangkalan data memuatkan penuh 10,650 entri perawi).',
    metodologiRingkas:
      'Meringkaskan Tahdhib al-Kamal sekitar satu pertiga saiz asal dengan membuang pengulangan senarai panjang guru-murid yang tidak kritikal, lalu menambah petikan penilaian Jarh wa Ta’dil daripada para imam yang tidak sempat dimuatkan oleh al-Mizzi.',
    perananKajian:
      'Tumpuan utama untuk meneliti hujah kritikan (Jarh wa Ta’dil) antara imam mutaqaddimin dan muta’akhkhirin terhadap kredibiliti setiap perawi.',
    strukturKandungan: [
      'Pemadatan Senarai Guru & Murid: Hanya mengekalkan guru dan murid yang paling masyhur bagi setiap perawi (kecuali perawi yang sedikit riwayatnya).',
      'Pembuangan Sanad Dalaman Al-Mizzi: Memetik terus kalam imam Jarh wa Ta’dil tanpa menyalin sanad panjang al-Mizzi demi menjimatkan ruang.',
      'Penambahan Zawa’id Ibn Hajar (قُلْتُ / "Qultu"): Setiap tambahan kritikan, pembetulan tarikh, atau pendapat Ibn Hibban, al-Daraquthni, dan al-Hakim didahului dengan perkataan "Qultu" (Aku berkata).',
      'Pembelaan & Tarjih Ilmiah: Menimbang kritikan yang bercanggah terhadap seseorang perawi sebelum menjatuhkan kesimpulan.',
    ],
    keistimewaanUtama: [
      'Bahagian "Qultu" (قُلْتُ) di hujung setiap biografi merupakan khazanah kritikan rijal tambahan daripada puluhan sumber yang tiada dalam Tahdhib al-Kamal.',
      'Saiz yang jauh lebih praktikal (sekitar 1/3 daripada Tahdhib al-Kamal) tetapi lebih kaya dari sudut kepelbagaian pendapat Jarh wa Ta’dil.',
      'Menjadi jambatan analitikal sebelum Ibn Hajar merumuskan keputusan muktamad dalam Taqrib al-Tahdhib.',
    ],
    contohEntri: [
      {
        id: 'tahdhib-1',
        rijalId: 'said-musayyib',
        namaPerawi: "Sa'id bin Al-Musayyib Al-Makhzumi",
        namaArab: 'ع : سَعِيدُ بْنُ الْمُسَيِّبِ بْنِ حَزْنٍ الْقُرَشِيُّ الْمَخْزُومِيُّ',
        rumuzKutub: 'ع (Jama’ah 6 Kitab)',
        tabaqahAtauKategori: 'Sayyid At-Tabi’in · w. 94 H',
        petikanArab:
          'قَالَ أَحْمَدُ بْنُ حَنْبَلٍ: هُوَ أَفْضَلُ التَّابِعِينَ. قُلْتُ (ابْنُ حَجَرٍ): اتَّفَقُوا عَلَى أَنَّ مَرَاسِيلَهُ أَصَحُّ الْمَرَاسِيلِ وَأَنَّهُ رَأْسُ فُقَهَاءِ الْمَدِينَةِ السَّبْعَةِ.',
        terjemahanMelayu:
          'Ahmad bin Hanbal berkata: Beliau adalah Tabi’in paling utama. Aku berkata (Ibn Hajar): Para ulama bersepakat bahawa hadis-hadis mursal beliau adalah mursal paling sahih dan beliau ketua Fuqaha Tujuh di Madinah.',
        ulasanKitab:
          'Ibn Hajar menambah perbahasan kehujahan mursal Sa’id bin al-Musayyib pada bahagian "Qultu".',
      },
      {
        id: 'tahdhib-2',
        rijalId: 'imam-ibnu-hibban',
        namaPerawi: 'Abu Hatim Muhammad bin Hibban Al-Busti',
        namaArab: 'مُحَمَّدُ بْنُ حِبَّانَ بْنِ أَحْمَدَ أَبُو حَاتِمٍ التَّمِيمِيُّ الْبُسْتِيُّ',
        rumuzKutub: 'Rujukan Kritikan dalam Zawa’id "Qultu"',
        tabaqahAtauKategori: 'Al-Hafiz Pengarang Al-Tsiqat · w. 354 H',
        petikanArab:
          'قُلْتُ: وَذَكَرَهُ ابْنُ حِبَّانَ فِي الثِّقَاتِ، وَقَالَ الْحَاكِمُ: كَانَ ابْنُ حِبَّانَ مِنْ أَوْعِيَةِ الْعِلْمِ فِي الْفِقْهِ وَاللُّغَةِ وَالْحَدِيثِ.',
        terjemahanMelayu:
          'Aku berkata (Ibn Hajar): Ibnu Hibban menyebut perawi ini dalam kitab al-Tsiqat. Al-Hakim berkata: Ibnu Hibban merupakan antara wadah ilmu dalam fikah, bahasa, dan hadis.',
        ulasanKitab:
          'Dalam Tahdhib al-Tahdhib, Ibn Hajar melengkapkan ribuan entri yang tiada komen dalam al-Mizzi dengan merujuk kitab al-Tsiqat dan al-Majruhin karya Ibnu Hibban.',
      },
      {
        id: 'tahdhib-3',
        rijalId: 'imam-daraquthni',
        namaPerawi: 'Ali bin Umar Ad-Daraquthni',
        namaArab: 'عَلِيُّ بْنُ عُمَرَ بْنِ أَحْمَدَ أَبُو الْحَسَنِ الدَّارَقُطْنِيُّ الْبَغْدَادِيُّ',
        rumuzKutub: 'Imam Naqid Rujukan Utama Ibn Hajar',
        tabaqahAtauKategori: 'Imam Al-‘Ilal & Jarh wa Ta’dil · w. 385 H',
        petikanArab:
          'قُلْتُ: وَسُئِلَ الدَّارَقُطْنِيُّ عَنْهُ فِي الْعِلَلِ فَقَالَ: ثِقَةٌ حَافِظٌ، وَاعْتَمَدَ ابْنُ حَجَرٍ نَقْدَ الدَّارَقُطْنِيِّ فِي التَّرجِيحِ بَيْنَ الرُّوَاةِ.',
        terjemahanMelayu:
          'Aku berkata (Ibn Hajar): Al-Daraquthni ditanya mengenainya dalam kitab al-‘Ilal lalu menjawab: Thiqah lagi Hafiz. Ibn Hajar banyak bersandar kepada kritikan al-Daraquthni ketika mentarjih perawi.',
        ulasanKitab:
          'Menonjolkan metodologi Tahdhib al-Tahdhib yang menghimpunkan kritikan halus daripada kitab-kitab Su’alat dan ‘Ilal al-Daraquthni.',
      },
      {
        id: 'tahdhib-4',
        rijalId: 'imam-tirmidzi',
        namaPerawi: 'Imam Abu Isa Muhammad bin Isa At-Tirmidzi',
        namaArab: 'مُحَمَّدُ بْنُ عِيسَى بْنِ سَوْرَةَ أَبُو عِيسَى التِّرْمِذِيُّ الْحَافِظُ',
        rumuzKutub: 'Pengarang Jami’ At-Tirmidzi (ت)',
        tabaqahAtauKategori: 'Tabaqah 12 · w. 279 H',
        petikanArab:
          'أَبُو عِيسَى التِّرْمِذِيُّ الضَّرِيرُ الْحَافِظُ الْمَشْهُورُ، أَحَدُ الْأَئِمَّةِ، تَلْمِيذُ الْبُخَارِيِّ وَمُسْلِمٍ وَأَبِي دَاوُدَ.',
        terjemahanMelayu:
          'Abu Isa al-Tirmidzi al-Hafiz yang masyhur, salah seorang imam besar hadis, murid kepada al-Bukhari, Muslim, dan Abu Daud.',
        ulasanKitab:
          'Ibn Hajar memuatkan perincian karya dan pujian para huffaz terhadap ketajaman ‘ilal Imam al-Tirmidzi.',
      },
      {
        id: 'tahdhib-5',
        rijalId: 'salim-abi-al-nadr',
        namaPerawi: 'Salim bin Abi Umayyah (Abu al-Nadr al-Madani)',
        namaArab: 'سَالِمُ بْنُ أَبِي أُمَيَّةَ أَبُو النَّضْرِ الْمَدَنِيُّ مَوْلَى عُمَرَ بْنِ عُبَيْدِ اللَّهِ',
        rumuzKutub: 'ع (Jama’ah 6 Kitab · Penyatuan Bab al-Kuna)',
        tabaqahAtauKategori: 'Tabaqah 5 · w. 129 H',
        petikanArab:
          'قُلْتُ (ابْنُ حَجَرٍ): هُوَ الْمَعْرُوفُ بِأَبِي النَّضْرِ الْمَدَنِيِّ، ذُكِرَ فِي الْأَسْمَاءِ وَأُحِيلَ عَلَيْهِ فِي الْكُنَى لِئَلَّا يَتَكَرَّرَ، وَقَدْ أَخْرَجَ لَهُ الْجَمَاعَةُ.',
        terjemahanMelayu:
          'Aku berkata (Ibn Hajar): Beliau ialah perawi yang masyhur dengan kunyah Abu al-Nadr al-Madani; disebut pada bahagian nama dan dirujuk silang pada bahagian Al-Kuna supaya tidak berlaku pengulangan identiti perawi yang sama.',
        ulasanKitab:
          'Contoh penyelesaian anti-duplikasi kunyah antara bahagian nama sebenar dan Bab Al-Kuna dalam Tahdhib al-Tahdhib.',
      },
    ],
  },
  {
    id: 'taqrib-al-tahdhib',
    urutan: 4,
    judul: 'Taqrib al-Tahdhib',
    judulRingkas: 'Taqrib al-Tahdhib (Ibn Hajar)',
    judulArab: 'تَقْرِيبُ التَّهْذِيبِ',
    pengarang: "Al-Hafiz Ibn Hajar al-'Asqalani",
    pengarangRingkas: "Ibn Hajar al-'Asqalani",
    tahunWafat: 'w. 852 H',
    tahapSilsilah: 'Kitab 4 · Rumusan Padat & Hukum Muktamad Perawi',
    anggaranJilidRingkas: '1–2 Jilid Padat (~600–1,000+ m/s)',
    anggaranEntriRingkas: '8,826 Entri (Sekitar 8,800+)',
    totalLoadedEntries: 8826,
    jumlahMukaSurat:
      'Tiada satu angka mutlak kerana berbeza mengikut cetakan (lazimnya satu jilid padat atau beberapa jilid kecil, sekitar 600 hingga 1,000+ muka surat bergantung pada cetakan dan syarah/ta‘liq).',
    jumlahDaftarPerawi:
      'Memadatkan biografi perawi Tahdhib al-Tahdhib ke dalam ringkasan padat (sekitar 8,800+ entri penomboran termasuk bahagian akhir/wanita bergantung pada cetakan muhaqqaq; pangkalan data memuatkan penuh 8,826 entri penomboran perawi).',
    metodologiRingkas:
      'Merumuskan setiap perawi hanya dalam satu hingga dua baris padat merangkumi nama lengkap, nisbah, martabat keadilan/hafalan (12 peringkat hukuman Jarh wa Ta’dil), tabaqah (12 generasi), tahun wafat, dan rumuz kitab hadis.',
    perananKajian:
      'Kitab rujukan pantas nombor satu bagi penuntut ilmu hadis dan muhaqqiq untuk mendapatkan kesimpulan hukum darjat perawi sebelum merujuk perincian di Tahdhib al-Tahdhib.',
    strukturKandungan: [
      '12 Martabat Jarh wa Ta’dil Ibn Hajar: (1) Sahabat, (2) Awthaq al-Nas / Thiqah Hafiz, (3) Thiqah, (4) Saduq, (5) Saduq Yahim / Lahu Awham, (6) Maqbul, (7) Mastur / Majhul al-Hal, (8) Da’if, (9) Majhul al-‘Ain, (10) Matruk, (11) Muttaham bil-Kadzib, (12) Kadzdzab / Waddha’.',
      '12 Tabaqah (Generasi Kronologi Perawi): Daripada Tabaqah 1 (Sahabat), Tabaqah 2–6 (Tabi’in Kibar, Wusta, Shighar), Tabaqah 7–9 (Atba’ al-Tabi’in), hingga Tabaqah 10–12 (Guru-guru kepada pengarang Kutub al-Sittah).',
      'Formula Satu Baris (Taqrib): [Rumuz Kitab] + [Nama & Nisbah] + [Hukum Martabat] + [Tabaqah] + [Tahun Wafat].',
    ],
    keistimewaanUtama: [
      'Memberikan keputusan ijtihad muktamad (kesimpulan akhir) Al-Hafiz Ibn Hajar terhadap setiap perawi selepas meneliti semua perselisihan ulama.',
      'Sistem 12 Martabat dan 12 Tabaqah yang diperkenalkan dalam mukadimah Taqrib menjadi piawaian sejagat kajian takhrij hadis moden.',
      'Mudah dibawa dalam satu jilid dan boleh disemak dalam masa beberapa saat bagi setiap perawi sanad.',
    ],
    contohEntri: [
      {
        id: 'taqrib-1',
        rijalId: 'abu-hurairah',
        namaPerawi: 'Abu Hurairah Ad-Dausi r.a.',
        namaArab: 'ع : أَبُو هُرَيْرَةَ الدَّوْسِيُّ الصَّحَابِيُّ الْجَلِيلُ حَافِظُ الصَّحَابَةِ',
        rumuzKutub: 'ع (Jama’ah 6 Kitab)',
        tabaqahAtauKategori: 'Martabat 1 · Tabaqah 1 (Sahabat)',
        petikanArab:
          'ع : أَبُو هُرَيْرَةَ الدَّوْسِيُّ الْيَمَانِيُّ، صَحَابِيٌّ جَلِيلٌ، حَافِظُ الصَّحَابَةِ، مَاتَ سَنَةَ سَبْعٍ وَخَمْسِينَ وَقِيلَ غَيْرُ ذَلِكَ.',
        terjemahanMelayu:
          '[ع] Abu Hurairah al-Dausi al-Yamani: Sahabi Jalil (Martabat 1), Hafiz para Sahabat, wafat tahun 57 H (atau 58/59 H).',
        ulasanKitab:
          'Contoh formula padat Taqrib bagi Martabat Pertama (Sahabat Nabi ﷺ).',
      },
      {
        id: 'taqrib-2',
        rijalId: 'nafi-maula',
        namaPerawi: "Nafi' Maula Ibnu Umar",
        namaArab: 'ع : نَافِعٌ أَبُو عَبْدِ اللَّهِ الْمَدَنِيُّ مَوْلَى ابْنِ عُمَرَ',
        rumuzKutub: 'ع (Jama’ah 6 Kitab)',
        tabaqahAtauKategori: 'Martabat 2 (Thiqah Tsabt) · Tabaqah 3',
        petikanArab:
          'ع : نَافِعٌ أَبُو عَبْدِ اللَّهِ الْمَدَنِيُّ مَوْلَى ابْنِ عُمَرَ: ثِقَةٌ ثَبْتٌ فَقِيهٌ مَشْهُورٌ، مِنَ الثَّالِثَةِ، مَاتَ سَنَةَ سَبْعَ عَشْرَةَ وَمِائَةٍ.',
        terjemahanMelayu:
          '[ع] Nafi’ Abu Abdullah al-Madani maula Ibnu Umar: Thiqah Tsabt Faqih Masyhur (Martabat 2), daripada Tabaqah Ketiga, wafat tahun 117 H.',
        ulasanKitab:
          'Ungkapan "Thiqah Tsabt" menunjukkan perawi berada pada Martabat Kedua (puncak ketelitian hafalan).',
      },
      {
        id: 'taqrib-3',
        rijalId: 'az-zuhri',
        namaPerawi: 'Muhammad bin Muslim bin Syihab Az-Zuhri',
        namaArab: 'ع : مُحَمَّدُ بْنُ مُسْلِمِ بْنِ عُبَيْدِ اللَّهِ بْنِ شِهَابٍ الزُّهْرِيُّ',
        rumuzKutub: 'ع (Jama’ah 6 Kitab)',
        tabaqahAtauKategori: 'Martabat 2 · Tabaqah 4',
        petikanArab:
          'ع : مُحَمَّدُ بْنُ مُسْلِمِ بْنِ شِهَابٍ الزُّهْرِيُّ: الْفَقِيهُ الْحَافِظُ مُتَّفَقٌ عَلَى جَلَالَتِهِ وَإِتْقَانِهِ، وَهُوَ مِنْ رُؤُوسِ الطَّبَقَةِ الرَّابِعَةِ، مَاتَ سَنَةَ أَرْبَعٍ وَعِشْرِينَ وَمِائَةٍ.',
        terjemahanMelayu:
          '[ع] Muhammad bin Muslim bin Syihab al-Zuhri: Al-Faqih Al-Hafiz, disepakati keagungan dan ketelitiannya (Martabat 2), tokoh utama Tabaqah Keempat, wafat tahun 124 H.',
        ulasanKitab:
          'Satu baris setengah dalam Taqrib sudah merangkum puluhan halaman biografi al-Zuhri dalam Tahdhib al-Kamal.',
      },
      {
        id: 'taqrib-4',
        rijalId: 'imam-ahmad',
        namaPerawi: 'Imam Ahmad bin Muhammad bin Hanbal',
        namaArab: 'ع : أَحْمَدُ بْنُ مُحَمَّدِ بْنِ حَنْبَلٍ أَبُو عَبْدِ اللَّهِ الشَّيْبَانِيُّ الْمَرْوَزِيُّ ثُمَّ الْبَغْدَادِيُّ',
        rumuzKutub: 'ع (Jama’ah 6 Kitab)',
        tabaqahAtauKategori: 'Martabat 2 · Tabaqah 10',
        petikanArab:
          'ع : أَحْمَدُ بْنُ مُحَمَّدِ بْنِ حَنْبَلٍ الشَّيْبَانِيُّ: ثِقَةٌ حَافِظٌ فَقِيهٌ حُجَّةٌ، وَهُوَ رَأْسُ الطَّبَقَةِ الْعَاشِرَةِ، مَاتَ سَنَةَ إِحْدَى وَأَرْبَعِينَ وَمِائَتَيْنِ.',
        terjemahanMelayu:
          '[ع] Ahmad bin Muhammad bin Hanbal al-Syaibani: Thiqah Hafiz Faqih Hujjah (Martabat 2), ketua Tabaqah Kesepuluh, wafat tahun 241 H.',
        ulasanKitab:
          'Menunjukkan kedudukan Imam Ahmad pada Tabaqah ke-10 (generasi guru utama kepada Imam al-Bukhari, Muslim, dan Abu Daud).',
      },
      {
        id: 'taqrib-5',
        rijalId: 'abu-salamah',
        namaPerawi: 'Abu Salamah bin Abdurrahman bin Auf (Bab Al-Kuna)',
        namaArab: 'ع : أَبُو سَلَمَةَ بْنُ عَبْدِ الرَّحْمَنِ بْنِ عَوْفٍ الزُّهْرِيُّ الْمَدَنِيُّ',
        rumuzKutub: 'ع (Jama’ah 6 Kitab · Bab al-Kuna)',
        tabaqahAtauKategori: 'Martabat 3 · Tabaqah 3',
        petikanArab:
          'ع : أَبُو سَلَمَةَ بْنُ عَبْدِ الرَّحْمَنِ بْنِ عَوْفٍ الزُّهْرِيُّ الْمَدَنِيُّ، قِيلَ اسْمُهُ عَبْدُ اللَّهِ، وَقِيلَ إِسْمَاعِيلُ: ثِقَةٌ مُكْثِرٌ مِنَ الثَّالِثَةِ، مَاتَ سَنَةَ أَرْبَعٍ وَتِسْعِينَ وَقِيلَ سَنَةَ أَرْبَعٍ وَمِائَةٍ.',
        terjemahanMelayu:
          '[ع] Abu Salamah bin Abdurrahman bin Auf al-Zuhri al-Madani; dikatakan namanya Abdullah dan dikatakan Ismail: Thiqah lagi banyak riwayat daripada Tabaqah Ketiga, wafat tahun 94 H (atau 104 H).',
        ulasanKitab:
          'Contoh entri Bab al-Kuna dalam Taqrib al-Tahdhib (edisi Syeikh Muhammad ‘Awwamah) yang mendokumentasikan perbezaan tahun wafat dan kunyah tanpa mencipta dua rekod berasingan.',
      },
    ],
  },
  ...AL_KUNA_BOOKS_SPECS.map((spec): RijalReferenceBook => ({
    id: spec.id,
    urutan: spec.urutan,
    bookCategory: 'al-kuna',
    judul: spec.judul,
    judulRingkas: spec.judulRingkas,
    judulArab: spec.judulArab,
    pengarang: spec.pengarang,
    pengarangRingkas: spec.pengarangRingkas,
    tahunWafat: spec.tahunWafat,
    tahapSilsilah: spec.tahapSilsilah,
    anggaranJilidRingkas: spec.anggaranJilidRingkas,
    anggaranEntriRingkas: spec.anggaranEntriRingkas,
    totalLoadedEntries: spec.totalLoadedEntries,
    jumlahMukaSurat: spec.jumlahMukaSurat,
    jumlahDaftarPerawi: spec.jumlahDaftarPerawi,
    metodologiRingkas: spec.metodologiRingkas,
    perananKajian: spec.perananKajian,
    strukturKandungan: spec.strukturKandungan,
    keistimewaanUtama: spec.keistimewaanUtama,
    shamelaId: spec.shamelaId,
    shamelaUrl: spec.shamelaUrl,
    alMaktabaUrl: spec.alMaktabaUrl,
    islamwebUrl: spec.islamwebUrl,
    totalVolumes: spec.totalVolumes,
    totalPages: spec.totalPages,
    printedEditionTotalPages: spec.printedEditionTotalPages,
    muhaqqiq: spec.muhaqqiq,
    penerbit: spec.penerbit,
    tahunTerbit: spec.tahunTerbit,
    shamelaVerifiedStatus: spec.shamelaVerifiedStatus,
    volumePageRanges: spec.volumePageRanges,
    shamelaBabPageIndex: spec.shamelaBabPageIndex,
    contohEntri: AL_KUNA_CURATED_ENTRIES.filter((e) => e.bookId === spec.id).map((e) => ({
      id: e.id,
      rijalId: e.rijalId,
      namaPerawi: `${e.kunyahRumi} — ${e.namaSebenarRumi}`,
      namaArab: `${e.kunyahArab} : ${e.namaSebenarArab}`,
      rumuzKutub: `${e.rumuzCode} (${e.babKunyahMelayu})`,
      tabaqahAtauKategori: `${e.tabaqah} · ${e.tahunWafat}`,
      petikanArab: e.petikanArabPenuh,
      terjemahanMelayu: e.terjemahanMelayu,
      ulasanKitab: `${e.liqaBuktiNote} · ${e.muassarahNote}`,
    })),
  })),
];



