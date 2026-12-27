export type CatalogCategoryKey = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K';

export interface CatalogCategoryMeta {
  key: CatalogCategoryKey;
  shortLabel: string;
  title: string;
  description: string;
}

export interface CatalogTargetAction {
  kind:
    | 'kitab'
    | 'sirah'
    | 'perawi'
    | 'asbab'
    | 'mazhab'
    | 'syafii-scholars'
    | 'tauhid'
    | 'bahasa'
    | 'mustalah'
    | 'quran'
    | 'hadis-daif'
    | 'tafsir';
  targetId?: string;
  label: string;
}

export interface MasterCatalogEntry {
  id: string;
  category: CatalogCategoryKey;
  title: string;
  arabicTitle?: string;
  author: string;
  eraOrDeath: string;
  subGroup: string;
  description: string;
  action: CatalogTargetAction;
}

export const CATALOG_CATEGORIES: CatalogCategoryMeta[] = [
  {
    key: 'A',
    shortLabel: 'A · 21 Kitab Hadis',
    title: 'Kategori A — 21 Kitab Hadis Utama',
    description:
      "Kesemua 21 kitab induk hadis daripada Musnad Al-Imam Zaid (w. 122 H) & Al-Muwatta’ (w. 179 H) hingga Al-Baihaqi (w. 458 H), Al-Shama'il al-Muhammadiyyah, Al-Arba'in an-Nawawiyyah, dan Al-Adab al-Mufrad yang memuatkan himpunan riwayat bersanad.",
  },
  {
    key: 'B',
    shortLabel: 'B · 7 Asbab al-Nuzul',
    title: 'Kategori B — 7 Kitab Asbab al-Nuzul',
    description:
      'Tujuh kitab induk riwayat sebab turun ayat Al-Quran daripada Al-Wahidi hingga Syeikh Muqbil Al-Wadi’i dan Al-Isti’ab.',
  },
  {
    key: 'C',
    shortLabel: 'C · Fiqah & Syafi’iyyah',
    title: 'Kategori C — Kitab Fiqah Mazhab, Zaidiyyah, Pupus & Tokoh Syafi’iyyah',
    description:
      'Kitab rujukan 4 Mazhab Utama, Mazhab Zaidiyyah, 5 Mazhab Pupus, serta 10 tokoh besar Mazhab Syafi’i berserta kitab muktamad mereka.',
  },
  {
    key: 'D',
    shortLabel: 'D · Tauhid & Akidah',
    title: 'Kategori D — Kitab Tauhid & Manhaj Akidah Ahli Sunnah',
    description:
      'Karya teras Imam Al-Asy’ari dan Imam Al-Maturidi yang memelihara akidah Rububiyyah, Uluhiyyah, dan Asma’ wa Sifat.',
  },
  {
    key: 'E',
    shortLabel: 'E · Bahasa & Nusantara',
    title: 'Kategori E — Kitab Bahasa Arab Tersohor & Rujukan Nusantara',
    description:
      'Tujuh kamus/kitab nahu-lughah Arab muktabar bersama rujukan Arab–Melayu, Arab–Indonesia, Arab–Fatani, fatwa BM & kitab Jawi pondok.',
  },
  {
    key: 'F',
    shortLabel: 'F · Mustalah & Darjat',
    title: 'Kategori F — Kitab Mustalah, Jarh wa Ta’dil & Saringan Maudu’at',
    description:
      'Rujukan utama penentuan darjat Maqbul, Sahih, Hasan, Daif, dan Maudu’ bagi menjaga kesucian nas nabawi.',
  },
  {
    key: 'G',
    shortLabel: 'G · Al-Quran 30 Juzuk',
    title: 'Kategori G — Al-Quran 30 Juzuk (114 Surah)',
    description:
      'Pautan langsung ke 30 Juzuk (114 Surah) Al-Quran berserta teks Rasm Uthmani, terjemahan Melayu, dan kaji silang turath.',
  },
  {
    key: 'H',
    shortLabel: 'H · 5 Hadis Daif',
    title: 'Kategori H — 5 Kitab Hadis Da’if & Maudu’ (12,521 Hadis Saringan)',
    description:
      'Lima kitab induk saringan hadis lemah (Da’if), sangat lemah (Da’if Jiddan), munkar, batil, dan palsu (Maudu’) karya Ibn al-Jawzi, Ibn Qayyim al-Jawziyyah, Al-Suyuti, Al-Albani, dan Al-Syaukani.',
  },
  {
    key: 'I',
    shortLabel: 'I · 5 Tafsir Al-Quran',
    title: 'Kategori I — 5 Kitab Induk Tafsir Al-Quran (30 Juzuk / 114 Surah)',
    description:
      'Lima kitab induk tafsir muktabar merangkumi Tafsir Ibn Kathir, Tafsir al-Tabari, Tafsir al-Jalalayn, Al-Tafsir al-Munir (Dr. Wahbah al-Zuhayli), dan Tafsir al-Azhar (Prof. Dr. Hamka).',
  },
  {
    key: 'J',
    shortLabel: 'J · 9 Rijal & Al-Kuna',
    title: 'Kategori J — 9 Kitab Ilmu Rijal & Al-Kuna wa al-Asma’ (4 Silsilah + 5 Al-Kuna)',
    description:
      'Sembilan kitab induk biografi perawi hadis: 4 Silsilah Rijal (Al-Kamal hingga Taqrib) serta 5 Kitab Al-Kuna wa al-Asma’ (Imam Muslim, al-Nasa’i, al-Dulabi, al-Hakim al-Naisaburi & Abu Ahmad al-Hakim al-Kabir) untuk pengesahan kunyah, umur murid, tahun wafat guru, liqa’, dan mu’assarah.',
  },
  {
    key: 'K',
    shortLabel: 'K · 6 Kitab Sirah',
    title: 'Kategori K — 6 Kitab Induk Sirah Nabawiyyah, Maghazi & Tabaqat',
    description:
      'Enam kitab induk Sirah Nabawiyyah: Sirah Ibn Hisham (w. 218H), Zad al-Ma’ad Ibn al-Qayyim (w. 751H), Al-Bidayah wa al-Nihayah Ibn Kathir (w. 774H), Al-Tabaqat al-Kubra Ibn Sa’d (w. 230H), Tarikh al-Tabari (w. 310H), dan Sirah Ibn Ishaq (w. 151H) berserta pemetaan cetakan, jilid, muka surat, dan pautan silang 9 modul.',
  },
];

export const MASTER_CATALOG_ENTRIES: MasterCatalogEntry[] = [
  // ================= KATEGORI A — 17 KITAB HADIS UTAMA =================
  {
    id: 'cat-a-1',
    category: 'A',
    title: 'Sahih Al-Bukhari',
    arabicTitle: 'صحيح البخاري',
    author: 'Imam Muhammad bin Ismail Al-Bukhari',
    eraOrDeath: 'w. 256 H',
    subGroup: 'Sahihain · ~7,275–7,563 riwayat',
    description: 'Kitab paling sahih selepas Al-Quran dengan syarat pertemuan nyata (tsubut al-liqa’).',
    action: { kind: 'kitab', targetId: 'bukhari', label: 'Buka Sahih Al-Bukhari' },
  },
  {
    id: 'cat-a-2',
    category: 'A',
    title: 'Sahih Muslim',
    arabicTitle: 'صحيح مسلم',
    author: 'Imam Muslim bin Al-Hajjaj',
    eraOrDeath: 'w. 261 H',
    subGroup: 'Sahihain · ~7,200–9,200 riwayat',
    description: 'Menghimpunkan semua jalur sanad sesuatu hadis di satu bab berserta Muqaddimah ilmu hadis.',
    action: { kind: 'kitab', targetId: 'muslim', label: 'Buka Sahih Muslim' },
  },
  {
    id: 'cat-a-3',
    category: 'A',
    title: 'Sunan Abu Daud',
    arabicTitle: 'سنن أبي داود',
    author: "Imam Sulaiman bin Al-Asy'ath As-Sijistani",
    eraOrDeath: 'w. 275 H',
    subGroup: 'Kutub Sittah · ~4,800–5,274 riwayat',
    description: 'Berfokus kepada hadis-hadis hukum (ahkam) yang menjadi rujukan utama para fuqaha.',
    action: { kind: 'kitab', targetId: 'abu-daud', label: 'Buka Sunan Abu Daud' },
  },
  {
    id: 'cat-a-4',
    category: 'A',
    title: "Jami' At-Tirmidzi",
    arabicTitle: 'جامع الترمذي',
    author: 'Imam Muhammad bin Isa At-Tirmidzi',
    eraOrDeath: 'w. 279 H',
    subGroup: 'Kutub Sittah · ~3,956 riwayat',
    description: 'Menyatakan status setiap hadis (Sahih, Hasan, Gharib) berserta pandangan mazhab fuqaha.',
    action: { kind: 'kitab', targetId: 'tirmidzi', label: "Buka Jami' At-Tirmidzi" },
  },
  {
    id: 'cat-a-5',
    category: 'A',
    title: "Sunan An-Nasa'i (Al-Mujtaba)",
    arabicTitle: 'سنن النسائي',
    author: "Imam Ahmad bin Syu'aib An-Nasa'i",
    eraOrDeath: 'w. 303 H',
    subGroup: 'Kutub Sittah · ~5,758 riwayat',
    description: 'Memiliki syarat penilaian perawi paling ketat dalam kalangan empat kitab Sunan.',
    action: { kind: 'kitab', targetId: 'nasai', label: "Buka Sunan An-Nasa'i" },
  },
  {
    id: 'cat-a-6',
    category: 'A',
    title: 'Sunan Ibnu Majah',
    arabicTitle: 'سنن ابن ماجه',
    author: 'Imam Muhammad bin Yazid Ibnu Majah',
    eraOrDeath: 'w. 273 H',
    subGroup: 'Kutub Sittah · ~4,341 riwayat',
    description: 'Susunan bab kemas bersama lebih seribu hadis zawa’id di luar lima kitab induk lain.',
    action: { kind: 'kitab', targetId: 'ibnu-majah', label: 'Buka Sunan Ibnu Majah' },
  },
  {
    id: 'cat-a-7',
    category: 'A',
    title: 'Musnad Ahmad',
    arabicTitle: 'مسند الإمام أحمد',
    author: 'Imam Ahmad bin Hanbal',
    eraOrDeath: 'w. 241 H',
    subGroup: 'Kutub Tis’ah · ~25,000–27,600+ riwayat',
    description: 'Ensiklopedia musnad terbesar mengikut susunan nama lebih 900 Sahabat.',
    action: { kind: 'kitab', targetId: 'ahmad', label: 'Buka Musnad Ahmad' },
  },
  {
    id: 'cat-a-8',
    category: 'A',
    title: "Muwatta' Malik",
    arabicTitle: 'موطأ الإمام مالك',
    author: 'Imam Malik bin Anas',
    eraOrDeath: 'w. 179 H',
    subGroup: 'Kutub Tis’ah · ~1,720–1,900+ riwayat',
    description: 'Karya hadis dan fikah terawal yang memuatkan Silsilah Adz-Dzahab penduduk Madinah.',
    action: { kind: 'kitab', targetId: 'malik', label: "Buka Muwatta' Malik" },
  },
  {
    id: 'cat-a-9',
    category: 'A',
    title: 'Sunan Ad-Darimi',
    arabicTitle: 'سنن الدارمي',
    author: 'Imam Abdullah bin Abdurrahman Ad-Darimi',
    eraOrDeath: 'w. 255 H',
    subGroup: 'Kutub Tis’ah · ~3,350–3,550+ riwayat',
    description: 'Terkenal dengan sanad tinggi (tsulatsiyyat) dan mukadimah ilmu serta adab salaf.',
    action: { kind: 'kitab', targetId: 'darimi', label: 'Buka Sunan Ad-Darimi' },
  },
  {
    id: 'cat-a-10',
    category: 'A',
    title: 'Sahih Ibnu Hibban',
    arabicTitle: 'صحيح ابن حبان',
    author: 'Imam Muhammad bin Hibban Al-Busti',
    eraOrDeath: 'w. 354 H',
    subGroup: 'Kitab Sahih Tambahan · ~7,400+ riwayat',
    description: 'Himpunan hadis sahih yang disusun semula mengikut bab oleh Ibnu Balban (Al-Ihsan).',
    action: { kind: 'kitab', targetId: 'ibnu-hibban', label: 'Buka Sahih Ibnu Hibban' },
  },
  {
    id: 'cat-a-11',
    category: 'A',
    title: 'Al-Mustadrak Ala As-Sahihain',
    arabicTitle: 'المستدرك على الصحيحين',
    author: 'Imam Al-Hakim An-Naisaburi',
    eraOrDeath: 'w. 405 H',
    subGroup: 'Mustadrak · ~8,690–9,045 riwayat',
    description: 'Melengkapkan hadis sahih menepati syarat Bukhari/Muslim beserta semakan At-Talkhis Adz-Dzahabi.',
    action: { kind: 'kitab', targetId: 'al-hakim', label: 'Buka Al-Mustadrak' },
  },
  {
    id: 'cat-a-12',
    category: 'A',
    title: 'Sahih Ibnu Khuzaimah',
    arabicTitle: 'صحيح ابن خزيمة',
    author: 'Imam Muhammad bin Ishaq Ibnu Khuzaimah',
    eraOrDeath: 'w. 311 H',
    subGroup: 'Kitab Sahih Tambahan · ~3,077+ riwayat',
    description: 'Terkenal dengan ketelitian ekstrem Imamul A’immah sebelum berhujah dengan sesuatu khabar.',
    action: { kind: 'kitab', targetId: 'ibnu-khuzaimah', label: 'Buka Sahih Ibnu Khuzaimah' },
  },
  {
    id: 'cat-a-13',
    category: 'A',
    title: 'Sunan Ad-Daraquthni',
    arabicTitle: 'سنن الدارقطني',
    author: 'Imam Ali bin Umar Ad-Daraquthni',
    eraOrDeath: 'w. 385 H',
    subGroup: 'Sunan & ‘Ilal · ~4,800+ riwayat',
    description: 'Membedah hadis hukum yang diperselisihkan fuqaha serta mengesan kecacatan halus (‘ilal).',
    action: { kind: 'kitab', targetId: 'daraquthni', label: 'Buka Sunan Ad-Daraquthni' },
  },
  {
    id: 'cat-a-14',
    category: 'A',
    title: 'Sunan Al-Baihaqi Al-Kubra',
    arabicTitle: 'السنن الكبرى للبيهقي',
    author: 'Imam Ahmad bin Al-Husain Al-Baihaqi',
    eraOrDeath: 'w. 458 H',
    subGroup: 'Sunan Ahkam Terbesar · ~21,000+ riwayat',
    description: 'Ensiklopedia hadis ahkam lengkap mengikut bab Mazhab Syafi’i beserta huraian dalil.',
    action: { kind: 'kitab', targetId: 'baihaqi', label: 'Buka Sunan Al-Baihaqi' },
  },
  {
    id: 'cat-a-15',
    category: 'A',
    title: 'Mushannaf Ibnu Abi Syaibah',
    arabicTitle: 'مصنف ابن أبي شيبة',
    author: 'Imam Abdullah bin Muhammad Ibnu Abi Syaibah',
    eraOrDeath: 'w. 235 H',
    subGroup: 'Mushannaf Awal · ~37,000+ riwayat & athar',
    description: 'Menghimpunkan hadis marfu’ bersama ribuan fatwa dan amalan Sahabat serta Tabi’in.',
    action: { kind: 'kitab', targetId: 'ibnu-abi-syaibah', label: 'Buka Mushannaf Ibnu Abi Syaibah' },
  },
  {
    id: 'cat-a-16',
    category: 'A',
    title: "Musnad Asy-Syafi'i",
    arabicTitle: 'مسند الإمام الشافعي',
    author: "Imam Muhammad bin Idris Asy-Syafi'i",
    eraOrDeath: 'w. 204 H',
    subGroup: 'Musnad & Usul · ~1,600–1,800+ riwayat',
    description: 'Himpunan hadis riwayat Imam Asy-Syafi’i dalam Al-Umm dan Ar-Risalah.',
    action: { kind: 'kitab', targetId: 'syafii', label: "Buka Musnad Asy-Syafi'i" },
  },
  {
    id: 'cat-a-17',
    category: 'A',
    title: "Al-Mu'jam Al-Kabir",
    arabicTitle: 'المعجم الكبير للطبراني',
    author: 'Imam Sulaiman bin Ahmad Ath-Thabrani',
    eraOrDeath: 'w. 360 H',
    subGroup: 'Mu’jam Sahabat · ~17,000–20,000+ (asal ~60,000)',
    description: 'Ensiklopedia riwayat para Sahabat mengikut urutan abjad hijaiyyah dan sumber syawahid.',
    action: { kind: 'kitab', targetId: 'thabrani', label: "Buka Al-Mu'jam Al-Kabir" },
  },
  {
    id: 'cat-a-18',
    category: 'A',
    title: 'Musnad Al-Imam Zaid',
    arabicTitle: 'مسند الإمام زيد بن علي (مجموع الفقه والحديث)',
    author: 'Imam Zaid bin Ali Zainal Abidin',
    eraOrDeath: 'w. 122 H',
    subGroup: 'Musnad Ahlul Bait & Fiqh · ~600 hadis (25 Kitab)',
    description: 'Kitab hadis dan fikah bersanad Ahlul Bait melalui Ali Zainal Abidin → Al-Husain → Ali bin Abi Talib r.a., dipautkan terus dengan Mazhab Zaidiyyah.',
    action: { kind: 'kitab', targetId: 'zaid', label: 'Buka Musnad Al-Imam Zaid' },
  },
  {
    id: 'cat-a-19',
    category: 'A',
    title: "Al-Shama'il al-Muhammadiyyah — Imam al-Tirmidzi",
    arabicTitle: 'الشَّمَائِلُ الْمُحَمَّدِيَّةُ',
    author: "Imam Abu 'Isa Muhammad bin 'Isa al-Tirmidzi",
    eraOrDeath: 'w. 279 H',
    subGroup: "Al-Shama'il & Sifat Nabawiyyah · 398 riwayat (55 Bab)",
    description:
      'Kitab induk yang menghimpunkan hadis-hadis bersanad mengenai sifat fizikal, pakaian, ibadah, akhlak mulia, dan kewafatan Rasulullah ﷺ (Shamela & Turath #23647).',
    action: {
      kind: 'kitab',
      targetId: 'al-shamail-al-muhammadiyyah',
      label: "Buka Al-Shama'il al-Muhammadiyyah",
    },
  },
  {
    id: 'cat-a-20',
    category: 'A',
    title: "Al-Arba'in an-Nawawiyyah",
    arabicTitle: 'الأربعون النووية',
    author: 'Imam Muhyiddin Abu Zakariyya Yahya bin Syaraf al-Nawawi',
    eraOrDeath: 'w. 676 H',
    subGroup: 'Jawami’ al-Kalim · 42 hadis asas agama Islam',
    description:
      'Himpunan 42 hadis teras agama Islam beserta Muqaddimah Imam al-Nawawi dengan terjemahan rasmi Bahasa Melayu.',
    action: {
      kind: 'kitab',
      targetId: 'arbain-nawawi',
      label: "Buka Al-Arba'in an-Nawawiyyah",
    },
  },
  {
    id: 'cat-a-21',
    category: 'A',
    title: 'Al-Adab al-Mufrad',
    arabicTitle: 'الأدب المفرد',
    author: 'Imam Muhammad bin Ismail Al-Bukhari',
    eraOrDeath: 'w. 256 H',
    subGroup: 'Adab & Akhlak Bersanad · 1,342 riwayat (644 Bab)',
    description:
      'Kitab induk akhlak, adab kekeluargaan, muamalah harian, doa, dan zikir susunan Imam Al-Bukhari berserta takhrij Syeikh al-Albani.',
    action: {
      kind: 'kitab',
      targetId: 'adab-mufrad',
      label: 'Buka Al-Adab al-Mufrad',
    },
  },

  // ================= KATEGORI B — 7 KITAB ASBAB AL-NUZUL =================
  {
    id: 'cat-b-1',
    category: 'B',
    title: 'Asbab al-Nuzul (Al-Wahidi)',
    arabicTitle: 'أسباب النزول للواحدي',
    author: "Imam Abu al-Hasan 'Ali bin Ahmad al-Wahidi",
    eraOrDeath: 'w. 468 H',
    subGroup: '7 Kitab Asbab al-Nuzul',
    description: 'Karya terawal dan induk dalam penghimpunan riwayat sebab turun ayat mengikut tertib mushaf.',
    action: { kind: 'asbab', targetId: 'al-wahidi', label: 'Buka Kitab Al-Wahidi' },
  },
  {
    id: 'cat-b-2',
    category: 'B',
    title: 'Lubab al-Nuqul fi Asbab al-Nuzul',
    arabicTitle: 'لباب النقول في أسباب النزول',
    author: 'Imam Jalal al-Din al-Suyuti',
    eraOrDeath: 'w. 911 H',
    subGroup: '7 Kitab Asbab al-Nuzul',
    description: 'Menyaring dan melengkapkan riwayat Asbab al-Nuzul berserta takhrij daripada Kutub Sittah.',
    action: { kind: 'asbab', targetId: 'al-suyuti', label: 'Buka Lubab al-Nuqul' },
  },
  {
    id: 'cat-b-3',
    category: 'B',
    title: "Al-'Ujab fi Bayan al-Asbab",
    arabicTitle: 'العجاب في بيان الأسباب',
    author: "Al-Hafiz Ibnu Hajar Al-'Asqalani",
    eraOrDeath: 'w. 852 H',
    subGroup: '7 Kitab Asbab al-Nuzul',
    description: 'Kajian kritikal sanad dan takhrij mendalam terhadap riwayat-riwayat sebab turun ayat.',
    action: { kind: 'asbab', targetId: 'ibnu-hajar', label: "Buka Al-'Ujab" },
  },
  {
    id: 'cat-b-4',
    category: 'B',
    title: 'Asbab al-Nuzul (Al-Nisaburi)',
    arabicTitle: 'أسباب النزول للنيسابوري',
    author: 'Imam Al-Nisaburi (Nizam al-Din / Al-Qummi)',
    eraOrDeath: 'kurun ke-8 H',
    subGroup: '7 Kitab Asbab al-Nuzul',
    description: 'Menyelaraskan konteks nuzul dengan munasabah susunan ayat dan hikmah pensyariatan.',
    action: { kind: 'asbab', targetId: 'al-nisaburi', label: 'Buka Kitab Al-Nisaburi' },
  },
  {
    id: 'cat-b-5',
    category: 'B',
    title: "Tashil al-Wushul ila Ma'rifah Asbab al-Nuzul",
    arabicTitle: 'تسهيل الوصول إلى معرفة أسباب النزول',
    author: "Dr. Khalid 'Abd al-Rahman al-'Ikk",
    eraOrDeath: 'Kontemporari',
    subGroup: '7 Kitab Asbab al-Nuzul',
    description: 'Memudahkan pelajar memahami kaitan antara riwayat sebab nuzul dan kefahaman ayat semasa.',
    action: { kind: 'asbab', targetId: 'al-ikk', label: 'Buka Tashil al-Wushul' },
  },
  {
    id: 'cat-b-6',
    category: 'B',
    title: 'Al-Sahih al-Musnad min Asbab al-Nuzul',
    arabicTitle: 'الصحيح المسند من أسباب النزول',
    author: "Syeikh Muqbil bin Hadi al-Wadi'i",
    eraOrDeath: 'w. 1422 H',
    subGroup: '7 Kitab Asbab al-Nuzul',
    description: 'Menghimpunkan khusus riwayat Asbab al-Nuzul yang sahih dan hasan sahaja mengikut neraca muhaddithin.',
    action: { kind: 'asbab', targetId: 'al-wadii', label: 'Buka Al-Sahih al-Musnad' },
  },
  {
    id: 'cat-b-7',
    category: 'B',
    title: "Al-Isti'ab fi Bayan al-Asbab",
    arabicTitle: 'الاستيعاب في بيان الأسباب',
    author: 'Salim bin Eid Al-Hilali & Muhammad Musa Alu Nashr',
    eraOrDeath: 'Kontemporari',
    subGroup: '7 Kitab Asbab al-Nuzul',
    description: 'Ensiklopedia moden 3 jilid yang menghimpun dan menapis kesahihan ratusan riwayat sebab nuzul.',
    action: { kind: 'asbab', targetId: 'al-hilali', label: "Buka Al-Isti'ab" },
  },

  // ================= KATEGORI C — FIQAH MAZHAB, ZAIDIYYAH, PUPUS & SYAFI'IYYAH =================
  {
    id: 'cat-c-hanafi',
    category: 'C',
    title: 'Al-Fiqh Al-Akbar & Al-Fiqh Al-Absath (Mazhab Hanafi)',
    arabicTitle: 'الفقه الأكبر والفقه الأبسط',
    author: 'Imam Abu Hanifah & Kodifikasi Murid (Zahir Al-Riwayah)',
    eraOrDeath: 'w. 150 H',
    subGroup: '4 Mazhab Utama',
    description: 'Karya akidah dan usul ilmu yang dinisbatkan kepada Imam Abu Hanifah serta kodifikasi fikah muridnya.',
    action: { kind: 'mazhab', targetId: 'hanafi', label: 'Buka Mazhab Hanafi' },
  },
  {
    id: 'cat-c-maliki',
    category: 'C',
    title: 'Al-Mudawwanah Al-Kubra (Mazhab Maliki)',
    arabicTitle: 'المدونة الكبرى للإمام مالك',
    author: 'Imam Sahnun bin Sa’id al-Tanukhi / Ibn al-Qasim',
    eraOrDeath: 'w. 240 H',
    subGroup: '4 Mazhab Utama',
    description: 'Ensiklopedia masalah furu’ fiqah Mazhab Maliki hasil riwayat Sahnun daripada Ibn al-Qasim daripada Imam Malik (Al-Muwatta’ ditempatkan di Modul Kitab Hadis).',
    action: { kind: 'mazhab', targetId: 'maliki', label: 'Buka Mazhab Maliki' },
  },
  {
    id: 'cat-c-syafii',
    category: 'C',
    title: "Kitab Al-Umm & Al-Risalah (Mazhab Syafi'i)",
    arabicTitle: 'كتاب الأم والرسالة',
    author: "Imam Muhammad bin Idris Asy-Syafi'i",
    eraOrDeath: 'w. 204 H',
    subGroup: '4 Mazhab Utama',
    description: 'Karya induk fikah dan kitab pertama dalam sejarah ilmu Usul Fikah (Musnad Imam al-Syafi’i ditempatkan di Modul Kitab Hadis).',
    action: { kind: 'mazhab', targetId: 'syafii', label: "Buka Mazhab Syafi'i" },
  },
  {
    id: 'cat-c-hanbali',
    category: 'C',
    title: 'Masa’il al-Imam Ahmad & Al-Mughni (Mazhab Hanbali)',
    arabicTitle: 'مسائل الإمام أحمد والمغني لابن قدامة',
    author: 'Imam Ahmad bin Hanbal & Imam Ibn Qudamah al-Maqdisi',
    eraOrDeath: 'w. 241 H / 620 H',
    subGroup: '4 Mazhab Utama',
    description: 'Himpunan fatwa Imam Ahmad dan ensiklopedia fiqah perbandingan Al-Mughni (Musnad Imam Ahmad ditempatkan di Modul Kitab Hadis).',
    action: { kind: 'mazhab', targetId: 'hanbali', label: 'Buka Mazhab Hanbali' },
  },
  {
    id: 'cat-c-zahiri',
    category: 'C',
    title: 'Al-Muhalla bi al-Atsar (Rujukan Mazhab Zahiri)',
    arabicTitle: 'المحلى بالآثار',
    author: 'Imam Ibnu Hazm Al-Andalusi (pengasas Dawud Al-Zahiri w. 270 H)',
    eraOrDeath: 'w. 456 H',
    subGroup: 'Mazhab Pupus / Terdahulu',
    description: 'Karya fikah perbandingan yang berpegang ketat kepada zahir nas Al-Quran dan Sunnah tanpa Qiyas.',
    action: { kind: 'mazhab', targetId: 'al-zahiri', label: 'Buka Mazhab Zahiri' },
  },
  {
    id: 'cat-c-zaidiyyah',
    category: 'C',
    title: "Kitab Al-Azhar fi Fiqh Al-A'immah Al-Athar (Mazhab Zaidiyyah)",
    arabicTitle: 'كتاب الأزهار في فقه الأئمة الأطهار',
    author: 'Imam Ahmad bin Yahya al-Murtada',
    eraOrDeath: 'w. 840 H',
    subGroup: 'Mazhab Lain',
    description: 'Matan muktamad fiqah Mazhab Zaidiyyah (Musnad Imam Zaid bin Ali ditempatkan di Modul Kitab Hadis).',
    action: { kind: 'mazhab', targetId: 'zaidiyyah', label: 'Buka Mazhab Zaidiyyah' },
  },
  {
    id: 'cat-c-pupus-4',
    category: 'C',
    title: "Al-Thawri, Al-Awza'i, Al-Laythi & Al-Nakha'i",
    author: 'Sufyan Al-Thawri, Al-Awza’i, Al-Laits bin Sa’ad & Ibrahim Al-Nakha’i',
    eraOrDeath: 'w. 96 H – 175 H',
    subGroup: 'Mazhab Pupus / Terdahulu',
    description: 'Aliran fikah silam Kufah, Syam, dan Mesir yang ijtihad mereka terpelihara dalam kitab fikah perbandingan.',
    action: { kind: 'mazhab', targetId: 'al-thawri', label: 'Lihat Mazhab Terdahulu' },
  },
  {
    id: 'cat-c-syafii-scholars',
    category: 'C',
    title:
      "18 Kitab Induk 12 Tokoh Syafi'iyyah (Mukhtasar Al-Muzani → al-Tahzib, Bulughul Maram & Riyadhus Shalihin)",
    arabicTitle: 'أمهات كتب الشافعية',
    author:
      'Al-Muzani, Al-Baghawi, Asy-Syirazi, Al-Ghazali, Ar-Rafi’i, An-Nawawi, Ibnu Hajar Al-’Asqalani, Ibnu Hajar Al-Haitami, Ar-Ramli, Asy-Syarbini & Al-Malibari',
    eraOrDeath: 'w. 264 H – 1004 H',
    subGroup: "Tokoh & Kitab Syafi'iyyah (18 Kitab)",
    description:
      'Merangkumi Mukhtasar Al-Muzani, al-Tahzib (al-Baghawi), Al-Muhadhdhab, Al-Tanbih, Al-Wasit, Fath Al-‘Aziz, Raudhah Al-Talibin, Al-Majmu’, Minhaj Al-Talibin, Riyadhus Shalihin, Bulughul Maram, Tuhfah Al-Muhtaj, Nihayah Al-Muhtaj, Mughni Al-Muhtaj & Fath Al-Mu’in.',
    action: { kind: 'syafii-scholars', label: "Buka Tokoh Syafi'iyyah (18 Kitab)" },
  },

  // ================= KATEGORI D — KITAB TAUHID & AKIDAH AHLI SUNNAH =================
  {
    id: 'cat-d-ashari',
    category: 'D',
    title: "Al-Ibanah 'an Usul Al-Diyanah, Maqalat Al-Islamiyyin & Al-Luma'",
    arabicTitle: 'الإبانة ومقالات الإسلاميين واللمع',
    author: "Imam Abu Al-Hasan Al-Asy'ari",
    eraOrDeath: 'w. 324 H',
    subGroup: "Manhaj Al-Asy'ariyyah",
    description:
      'Tiga karya utama pembelaan akidah Ahli Sunnah dalam Rububiyyah, Uluhiyyah, dan Asma’ wa Sifat.',
    action: { kind: 'tauhid', label: 'Buka Fasal Tauhid' },
  },
  {
    id: 'cat-d-maturidi',
    category: 'D',
    title: "Kitab Al-Tauhid & Ta'wilat Ahl Al-Sunnah",
    arabicTitle: 'كتاب التوحيد وتأويلات أهل السنة',
    author: 'Imam Abu Mansur Al-Maturidi',
    eraOrDeath: 'w. 333 H',
    subGroup: 'Manhaj Al-Maturidiyyah',
    description:
      'Karya teras akidah dan tafsir Ahli Sunnah yang memadukan dalil wahyu dengan hujah akal yang sahih.',
    action: { kind: 'tauhid', label: 'Buka Manhaj Maturidiyyah' },
  },

  // ================= KATEGORI E — KITAB BAHASA ARAB & RUJUKAN NUSANTARA =================
  {
    id: 'cat-e-lexicons',
    category: 'E',
    title:
      "7 Kitab Lughah & Nahu Arab Tersohor (Lisan al-'Arab hingga Mughni al-Labib)",
    arabicTitle: 'أمهات كتب اللغة والنحو والغريب',
    author:
      'Ibnu Manzur, Al-Fairuzabadi, Al-Zabidi, Ibnu al-Athir, Ibnu Faris, Ibnu Jinni & Ibnu Hisyam',
    eraOrDeath: 'Kurun ke-4 H – ke-12 H',
    subGroup: 'Lughah, Gharib Hadis & Balaghah',
    description:
      'Merangkumi Lisan al-‘Arab, Al-Qamus al-Muhith, Taj al-‘Arus, Al-Nihayah fi Gharib al-Hadith wa al-Athar, Mu’jam Maqayis al-Lughah, Al-Khasha’is & Mughni al-Labib.',
    action: { kind: 'bahasa', label: 'Buka Rujukan Bahasa & Protokol BM' },
  },
  {
    id: 'cat-e-nusantara',
    category: 'E',
    title: 'Piawaian Arab–Melayu, Arab–Indonesia, Arab–Fatani & Kitab Jawi Pondok',
    author: 'Tradisi Keilmuan Alam Melayu, Indonesia & Patani + Fatwa BM',
    eraOrDeath: 'Turath & Semasa',
    subGroup: 'Protokol Terjemahan BM 3 Langkah',
    description:
      'Menyelaraskan ejaan perawi dan istilah syarak dengan turath Jawi pondok Melayu-Patani (Sabil al-Muhtadin, Matla’ al-Badrain) dan fatwa BM.',
    action: { kind: 'bahasa', label: 'Lihat Protokol Terjemahan BM' },
  },

  // ================= KATEGORI F — KITAB MUSTALAH & DARJAT HADIS =================
  {
    id: 'cat-f-mustalah-core',
    category: 'F',
    title: "Muqaddimah Ibnu al-Salah, Nuzhah al-Nazhar & Tadrib al-Rawi",
    arabicTitle: 'مقدمة ابن الصلاح ونزهة النظر وتدريب الراوي',
    author: "Ibnu al-Salah (w. 643 H), Ibnu Hajar (w. 852 H) & Al-Suyuti (w. 911 H)",
    eraOrDeath: 'Kurun ke-7 H – ke-10 H',
    subGroup: 'Mustalah Maqbul, Sahih, Hasan & Daif',
    description: 'Tiga kitab asas ilmu Mustalah al-Hadith dalam menentukan penerimaan riwayat sebagai hujah.',
    action: { kind: 'mustalah', label: 'Buka Rujukan Mustalah' },
  },
  {
    id: 'cat-f-duafa-mauduat',
    category: 'F',
    title:
      "Al-Kamil fi Du'afa' al-Rijal, Silsilah al-Da'ifah & Kitab Maudu'at (4 Kitab)",
    arabicTitle: 'الكامل في ضعفاء الرجال والموضوعات',
    author: "Ibnu 'Adi, Ibnu al-Jawzi, Al-Suyuti, Ibnu 'Iraq & Al-Syaukani",
    eraOrDeath: 'w. 365 H – 1250 H',
    subGroup: "Saringan Perawi Daif & Hadis Maudu'",
    description:
      "Merangkumi Al-Kamil fi Du'afa' al-Rijal, Silsilah al-Ahadith al-Da'ifah, Al-Mawdu'at, Al-La'ali' al-Masnu'ah, Tanzih al-Syari'ah & Al-Fawa'id al-Majmu'ah.",
    action: { kind: 'mustalah', label: 'Buka Saringan Daif & Maudu’' },
  },

  // ================= KATEGORI G — AL-QURAN 30 JUZUK =================
  {
    id: 'cat-g-quran',
    category: 'G',
    title: 'Al-Quran Al-Karim 30 Juzuk & 114 Surah (Teks Uthmani & Melayu)',
    arabicTitle: 'القرآن الكريم ٣٠ جزءاً',
    author: 'Wahyu Ilahi · Pautan Kaji Silang Langsung',
    eraOrDeath: '30 Juzuk · 6,236 Ayat',
    subGroup: 'Al-Quran 30 Juzuk',
    description:
      'Navigasi 30 Juzuk dan 114 Surah dengan bacaan Uthmani, terjemahan Melayu, serta pautan silang ke hadis, tauhid, asbab nuzul, dan rujukan turath.',
    action: { kind: 'quran', label: 'Buka Al-Quran 30 Juzuk' },
  },

  // ================= KATEGORI H — 5 KITAB HADIS DA'IF & MAUDU' =================
  {
    id: 'cat-h-1',
    category: 'H',
    title: "Kitab al-Maudu'at al-Kubra",
    arabicTitle: 'كِتَابُ الْمَوْضُوعَاتِ لِابْنِ الْجَوْزِيِّ',
    author: "Imam Abu al-Faraj 'Abd al-Rahman Ibn al-Jawzi",
    eraOrDeath: 'w. 597 H',
    subGroup: "Hadis Daif & Maudu' · 1,847 hadis saringan",
    description:
      'Ensiklopedia klasik terawal yang menghimpun dan membongkar riwayat-riwayat palsu (maudu’) berserta sanad dan kritikan perawi pendusta.',
    action: {
      kind: 'hadis-daif',
      targetId: 'al-mauduat-ibn-al-jawzi',
      label: "Buka Al-Maudu'at Ibn al-Jawzi",
    },
  },
  {
    id: 'cat-h-2',
    category: 'H',
    title: "Al-La'ali' al-Masnu'ah fi al-Ahadith al-Maudu'ah",
    arabicTitle: 'اللَّآلِئُ الْمَصْنُوعَةُ فِي الْأَحَادِيثِ الْمَوْضُوعَةِ',
    author: 'Imam Jalal al-Din al-Suyuti',
    eraOrDeath: 'w. 911 H',
    subGroup: "Hadis Daif & Maudu' · 2,184 hadis & ta'aqqubat",
    description:
      'Ringkasan dan semakan kritikal (ta’aqqubat) oleh Imam al-Suyuti ke atas kitab Al-Maudu’at karya Ibn al-Jawzi serta tambahan syawahid.',
    action: {
      kind: 'hadis-daif',
      targetId: 'al-laali-al-masnuah-al-suyuti',
      label: "Buka Al-La'ali' al-Masnu'ah",
    },
  },
  {
    id: 'cat-h-3',
    category: 'H',
    title: "Al-Manar al-Munif fi al-Sahih wa al-Da'if — Ibn Qayyim al-Jawziyyah",
    arabicTitle: 'الْمَنَارُ الْمُنِيفُ فِي الصَّحِيحِ وَالضَّعِيفِ',
    author: 'Imam Syamsuddin Ibn Qayyim al-Jawziyyah',
    eraOrDeath: 'w. 751 H',
    subGroup: "Hadis Daif & Maudu' · 350 hadis (50 Fasal · Naqd al-Matn)",
    description:
      'Kitab kaedah mengenali hadis sahih, da’if, dan palsu melalui tanda-tanda pada matan (naqd al-matan) serta takhrij riwayat (Shamela #8566).',
    action: {
      kind: 'hadis-daif',
      targetId: 'al-manar-al-munif-ibn-qayyim',
      label: 'Buka Al-Manar al-Munif',
    },
  },
  {
    id: 'cat-h-4',
    category: 'H',
    title: "Silsilah al-Ahadith al-Da'ifah wa al-Maudu'ah",
    arabicTitle: 'سِلْسِلَةُ الْأَحَادِيثِ الضَّعِيفَةِ وَالْمَوْضُوعَةِ وَأَثَرُهَا السَّيِّئُ فِي الْأُمَّةِ',
    author: 'Syeikh Muhammad Nasiruddin al-Albani',
    eraOrDeath: 'w. 1420 H',
    subGroup: "Hadis Daif & Maudu' · 7,162 hadis (14 Jilid)",
    description:
      'Ensiklopedia takhrij moden 14 jilid yang menyaring lebih 7,000 hadis da’if, munkar, dan maudu’ yang masyhur dalam kalangan masyarakat.',
    action: {
      kind: 'hadis-daif',
      targetId: 'silsilah-al-daifah-al-albani',
      label: "Buka Silsilah al-Da'ifah",
    },
  },
  {
    id: 'cat-h-5',
    category: 'H',
    title: "Al-Fawa'id al-Majmu'ah fi al-Ahadith al-Maudu'ah",
    arabicTitle: 'الْفَوَائِدُ الْمَجْمُوعَةُ فِي الْأَحَادِيثِ الْمَوْضُوعَةِ',
    author: "Imam Muhammad bin 'Ali al-Syaukani",
    eraOrDeath: 'w. 1250 H',
    subGroup: "Hadis Daif & Maudu' · 980 hadis mengikut bab fikah",
    description:
      'Penghimpunan hadis-hadis maudu’ dan lemah yang disusun mengikut bab-bab fikah, akidah, fadail, dan manaqib beserta tahqiq Al-Mu’allimi.',
    action: {
      kind: 'hadis-daif',
      targetId: 'al-fawaid-al-majmuah-al-syawkani',
      label: "Buka Al-Fawa'id al-Majmu'ah",
    },
  },

  // ================= KATEGORI I — 5 KITAB INDUK TAFSIR AL-QURAN =================
  {
    id: 'cat-i-1',
    category: 'I',
    title: "Tafsir al-Qur'an al-'Azim (Tafsir Ibn Kathir)",
    arabicTitle: 'تَفْسِيرُ الْقُرْآنِ الْعَظِيمِ لِابْنِ كَثِيرٍ',
    author: "Al-Hafiz Imad al-Din Isma'il bin 'Umar Ibn Kathir al-Dimasyqi",
    eraOrDeath: 'w. 774 H',
    subGroup: 'Tafsir bi al-Ma’thur · 8 Jilid (30 Juzuk / 114 Surah)',
    description:
      'Rujukan utama Tafsir bi al-Ma’thur yang mentafsirkan Al-Quran dengan Al-Quran, Hadis Nabawi bersanad, serta athar Sahabat dan Tabi’in.',
    action: {
      kind: 'tafsir',
      targetId: 'tafsir-ibn-kathir',
      label: 'Buka Tafsir Ibn Kathir',
    },
  },
  {
    id: 'cat-i-2',
    category: 'I',
    title: "Jami' al-Bayan 'an Ta'wil Ayi al-Qur'an (Tafsir al-Tabari)",
    arabicTitle: 'جَامِعُ الْبَيَانِ عَنْ تَأْوِيلِ آيِ الْقُرْآنِ لِلطَّبَرِيِّ',
    author: 'Imam Abu Ja’far Muhammad bin Jarir al-Tabari',
    eraOrDeath: 'w. 310 H',
    subGroup: 'Induk Tafsir Salaf & Tarjih · 26 Jilid (30 Juzuk / 114 Surah)',
    description:
      'Bapa segala kitab tafsir bi al-ma’thur yang menghimpunkan riwayat salaf bersanad penuh, analisis qira’at, syواهد bahasa Arab, dan tarjih.',
    action: {
      kind: 'tafsir',
      targetId: 'tafsir-al-tabari',
      label: 'Buka Tafsir al-Tabari',
    },
  },
  {
    id: 'cat-i-3',
    category: 'I',
    title: 'Tafsir al-Jalalayn',
    arabicTitle: 'تَفْسِيرُ الْجَلَالَيْنِ لِلْمَحَلِّيِّ وَالسُّيُوطِيِّ',
    author: 'Imam Jalal al-Din al-Mahalli (w. 864 H) & Imam Jalal al-Din al-Suyuti (w. 911 H)',
    eraOrDeath: 'w. 864 H & 911 H',
    subGroup: 'Tafsir Mukhtasar & I’rab · 1 Jilid Padat (30 Juzuk / 114 Surah)',
    description:
      'Kitab tafsir ringkas paling masyhur di dunia Islam dan pondok Nusantara yang menghuraikan makna kalimah, i’rab, dan qira’at secara padat.',
    action: {
      kind: 'tafsir',
      targetId: 'tafsir-al-jalalayn',
      label: 'Buka Tafsir al-Jalalayn',
    },
  },
  {
    id: 'cat-i-4',
    category: 'I',
    title: "Al-Tafsir al-Munir fi al-'Aqidah wa al-Shari'ah wa al-Manhaj",
    arabicTitle: 'التَّفْسِيرُ الْمُنِيرُ فِي الْعَقِيدَةِ وَالشَّرِيعَةِ وَالْمَنْهَجِ',
    author: 'Prof. Dr. Wahbah bin Mustafa al-Zuhayli',
    eraOrDeath: 'w. 1436 H / 2015 M',
    subGroup: 'Tafsir Tahlili, Balaghah & Fiqh · 16 / 32 Jilid (30 Juzuk)',
    description:
      'Ensiklopedia tafsir kontemporari yang menggabungkan i’rab, balaghah, munasabah ayat, asbab al-nuzul sahih, serta Fiqh al-Hayah wa al-Ahkam.',
    action: {
      kind: 'tafsir',
      targetId: 'tafsir-al-munir-zuhayli',
      label: 'Buka Al-Tafsir al-Munir',
    },
  },
  {
    id: 'cat-i-5',
    category: 'I',
    title: 'Tafsir al-Azhar',
    arabicTitle: 'تَفْسِيرُ الْأَزْهَرِ لِلشَّيْخِ الدكتور حَمْكَا',
    author: 'Buya Prof. Dr. Hamka (Haji Abdul Malik Karim Amrullah)',
    eraOrDeath: 'w. 1401 H / 1981 M',
    subGroup: 'Tafsir Adabi Ijtima’i Alam Melayu · 10 / 30 Jilid (30 Juzuk)',
    description:
      'Karya agung tafsir 30 juzuk Alam Melayu yang memadukan rujukan turath Arab dengan penghayatan dakwah, sejarah, dan sosiobudaya Nusantara.',
    action: {
      kind: 'tafsir',
      targetId: 'tafsir-al-azhar-hamka',
      label: 'Buka Tafsir al-Azhar',
    },
  },

  // ================= KATEGORI J — 9 KITAB ILMU RIJAL & AL-KUNA (4 SILSILAH + 5 AL-KUNA) =================
  {
    id: 'cat-j-1',
    category: 'J',
    title: 'Al-Kamal fi Asma’ al-Rijal',
    arabicTitle: 'الْكَمَالُ فِي أَسْمَاءِ الرِّجَالِ',
    author: "Imam 'Abd al-Ghani al-Maqdisi",
    eraOrDeath: 'w. 600 H',
    subGroup: 'Silsilah Rijal 01 · Perawi Kutub al-Sittah',
    description:
      'Kitab induk pertama yang menghimpunkan kesemua perawi Kutub al-Sittah sebagai asas kepada siri Tahdhib al-Kamal.',
    action: { kind: 'perawi', targetId: 'al-kamal', label: 'Buka Al-Kamal' },
  },
  {
    id: 'cat-j-2',
    category: 'J',
    title: 'Tahdhib al-Kamal fi Asma’ al-Rijal',
    arabicTitle: 'تَهْذِيبُ الْكَمَالِ فِي أَسْمَاءِ الرِّجَالِ',
    author: 'Al-Hafiz Jamal al-Din al-Mizzi',
    eraOrDeath: 'w. 742 H',
    subGroup: 'Silsilah Rijal 02 · Ensiklopedia Perawi Terbesar',
    description:
      'Ensiklopedia agung perawi hadis yang melengkapkan guru, murid, tarikh lahir/wafat, dan kata-kata ulama Jarh wa Ta’dil.',
    action: { kind: 'perawi', targetId: 'tahdhib-al-kamal', label: 'Buka Tahdhib al-Kamal' },
  },
  {
    id: 'cat-j-3',
    category: 'J',
    title: 'Tahdhib al-Tahdhib',
    arabicTitle: 'تَهْذِيبُ التَّهْذِيبِ',
    author: "Al-Hafiz Ibn Hajar al-'Asqalani",
    eraOrDeath: 'w. 852 H',
    subGroup: 'Silsilah Rijal 03 · Ringkasan & Tambahan Kritikal "Qultu"',
    description:
      'Memadatkan Tahdhib al-Kamal berserta tambahan kritikal Ibn Hajar daripada kitab rijal terdahulu termasuk penyatuan kunyah.',
    action: { kind: 'perawi', targetId: 'tahdhib-al-tahdhib', label: 'Buka Tahdhib al-Tahdhib' },
  },
  {
    id: 'cat-j-4',
    category: 'J',
    title: 'Taqrib al-Tahdhib',
    arabicTitle: 'تَقْرِيبُ التَّهْذِيبِ',
    author: "Al-Hafiz Ibn Hajar al-'Asqalani",
    eraOrDeath: 'w. 852 H',
    subGroup: 'Silsilah Rijal 04 · 12 Martabat & 12 Tabaqah Muktamad',
    description:
      'Rumusan padat satu hingga dua baris bagi hukum muktamad dan tabaqah setiap perawi Kutub al-Sittah.',
    action: { kind: 'perawi', targetId: 'taqrib-al-tahdhib', label: 'Buka Taqrib al-Tahdhib' },
  },
  {
    id: 'cat-j-5',
    category: 'J',
    title: "Al-Kuna wa al-Asma' (Imam Muslim)",
    arabicTitle: 'الْكُنَى وَالْأَسْمَاءُ لِلْإِمَامِ مُسْلِمٍ',
    author: 'Imam Muslim bin al-Hajjaj al-Qusyairi al-Naisaburi',
    eraOrDeath: 'w. 261 H',
    subGroup: 'Kitab Al-Kuna 05 · 3,804 Entri Kunyah & Nama Sebenar',
    description:
      'Kitab induk Al-Kuna abad ke-3 H karya pengarang Sahih Muslim untuk memadankan gelaran kunyah (Abu/Ummu) dengan nama sebenar perawi.',
    action: { kind: 'perawi', targetId: 'al-kuna-muslim', label: "Buka Al-Kuna Imam Muslim" },
  },
  {
    id: 'cat-j-6',
    category: 'J',
    title: "Al-Kuna wa al-Asma' (Imam al-Nasa'i)",
    arabicTitle: 'الْكُنَى وَالْأَسْمَاءُ لِلْإِمَامِ النَّسَائِيِّ',
    author: "Imam Ahmad bin Syu'aib al-Nasa'i",
    eraOrDeath: 'w. 303 H',
    subGroup: 'Kitab Al-Kuna 06 · 1,920 Entri Tamyiz & Jarh wa Ta’dil',
    description:
      'Menggabungkan pengenalan kunyah perawi hadis dengan manhaj ketat Imam al-Nasa’i dalam membezakan perawi senama dan berkongsi kunyah.',
    action: { kind: 'perawi', targetId: 'al-kuna-nasai', label: "Buka Al-Kuna al-Nasa'i" },
  },
  {
    id: 'cat-j-7',
    category: 'J',
    title: "Al-Kuna wa al-Asma' (Imam al-Dulabi)",
    arabicTitle: 'الْكُنَى وَالْأَسْمَاءُ لِلْإِمَامِ الدُّولَابِيِّ',
    author: 'Imam Abu Bisyr Muhammad bin Ahmad al-Dulabi al-Razi',
    eraOrDeath: 'w. 310 H',
    subGroup: 'Kitab Al-Kuna 07 · 3,460 Entri & Bukti Sanad Musnad',
    description:
      'Menghimpunkan kunyah perawi berserta hadis atau athar bersanad penuh bagi membuktikan liqa’, mu’assarah, dan tahun wafat guru.',
    action: { kind: 'perawi', targetId: 'al-kuna-dulabi', label: 'Buka Al-Kuna al-Dulabi' },
  },
  {
    id: 'cat-j-8',
    category: 'J',
    title: 'Al-Kuna (Imam al-Hakim al-Naisaburi)',
    arabicTitle: 'الْكُنَى لِلْإِمَامِ الْحَاكِمِ النَّيْسَابُورِيِّ',
    author: 'Imam Abu Abdillah Muhammad bin Abdillah al-Hakim al-Naisaburi',
    eraOrDeath: 'w. 405 H',
    subGroup: 'Kitab Al-Kuna 08 · 1,680 Entri Kunyah & Kronologi Khurasan',
    description:
      'Menghuraikan kunyah, laqab, umur murid, dan tarikh lahir/wafat tepat guru-guru hadis di Khurasan, Naisabur, dan Iraq.',
    action: { kind: 'perawi', targetId: 'al-kuna-hakim-naisaburi', label: 'Buka Al-Kuna al-Hakim' },
  },
  {
    id: 'cat-j-9',
    category: 'J',
    title: "Al-Kuna wa al-Asma' (Abu Ahmad al-Hakim al-Kabir)",
    arabicTitle: 'الْأَسَامِي وَالْكُنَى لِأَبِي أَحْمَدَ الْحَاكِمِ الْكَبِيرِ',
    author: 'Imam Abu Ahmad Muhammad bin Muhammad al-Hakim al-Kabir',
    eraOrDeath: 'w. 378 H',
    subGroup: 'Kitab Al-Kuna 09 · 4,850 Entri (5 Jilid Terbesar)',
    description:
      'Ensiklopedia kunyah dan asma’ klasik terbesar (5 jilid) sebelum era al-Mizzi yang memadankan nama tidak disahkan, kunyah berganda, dan tabaqah.',
    action: { kind: 'perawi', targetId: 'al-kuna-hakim-kabir', label: 'Buka Al-Kuna al-Hakim al-Kabir' },
  },

  // ================= KATEGORI K — 6 KITAB INDUK SIRAH NABAWIYYAH =================
  {
    id: 'cat-k-1',
    category: 'K',
    title: 'Sirah Nabawiyyah (Tahdzib Sirah Ibn Hisham)',
    arabicTitle: 'السِّيرَةُ النَّبَوِيَّةُ لِابْنِ هِشَامٍ',
    author: "Abu Muhammad 'Abd al-Malik bin Hisham al-Himyari",
    eraOrDeath: 'w. 218 H',
    subGroup: '1 – 4 Jilid · ~600 – 1,200+ muka surat',
    description:
      'Kitab induk Sirah Nabawiyyah yang menyaring dan menyemak nasab, kunyah, serta riwayat al-Maghazi karya Ibn Ishaq melalui jalur Ziyad al-Bakka’i.',
    action: { kind: 'sirah', targetId: 'sirah-ibn-hisham', label: 'Buka Sirah Ibn Hisham' },
  },
  {
    id: 'cat-k-2',
    category: 'K',
    title: "Zad al-Ma'ad fi Hadyi Khair al-'Ibad",
    arabicTitle: 'زَادُ الْمَعَادِ فِي هَدْيِ خَيْرِ الْعِبَادِ',
    author: 'Imam Syamsuddin Ibn al-Qayyim al-Jawziyyah',
    eraOrDeath: 'w. 751 H',
    subGroup: '5 – 6 Jilid (Cetakan Mu’assasah al-Risalah) · ~2,000 – 3,300 muka surat',
    description:
      'Menggabungkan kronologi Sirah & Maghazi dengan Fiqh al-Sunnah, ibadah, kehakiman, dan al-Tibb al-Nabawi (Perubatan Nabawi).',
    action: { kind: 'sirah', targetId: 'zad-al-maad', label: "Buka Zad al-Ma'ad" },
  },
  {
    id: 'cat-k-3',
    category: 'K',
    title: 'Al-Bidayah wa al-Nihayah (Bahagian Sirah)',
    arabicTitle: 'الْبِدَايَةُ وَالنِّهَايَةُ لِابْنِ كَثِيرٍ (قِسْمُ السِّيرَةِ)',
    author: "Al-Hafiz Abu al-Fida' Isma'il bin 'Umar Ibn Kathir",
    eraOrDeath: 'w. 774 H',
    subGroup: 'Jilid Pertengahan (Jilid 3 – 6) · ~1,500 – 2,500+ muka surat',
    description:
      'Sirah Nabawiyyah mengikut manhaj muhaddithin yang menghimpunkan hadis Kutub al-Tis’ah serta menyaring riwayat lemah dan maudu’.',
    action: { kind: 'sirah', targetId: 'al-bidayah-sirah', label: 'Buka Al-Bidayah (Sirah)' },
  },
  {
    id: 'cat-k-4',
    category: 'K',
    title: 'Al-Tabaqat al-Kubra (Bahagian Sirah & Sahabat)',
    arabicTitle: 'الطَّبَقَاتُ الْكُبْرَى لِابْنِ سَعْدٍ',
    author: "Imam Abu 'Abdillah Muhammad bin Sa'd al-Basri al-Baghdadi",
    eraOrDeath: 'w. 230 H',
    subGroup: '8 – 11 Jilid · ~2,500 – 4,000+ muka surat',
    description:
      'Memuatkan Sirah, Maghazi, surat-surat diplomatik, Wufud, serta ensiklopedia nasab, kunyah, dan tahun wafat para Sahabat dan Tabi’in.',
    action: { kind: 'sirah', targetId: 'tabaqat-ibn-sad', label: 'Buka Al-Tabaqat al-Kubra' },
  },
  {
    id: 'cat-k-5',
    category: 'K',
    title: 'Tarikh al-Tabari (Nukilan Sirah)',
    arabicTitle: 'تَارِيخُ الطَّبَرِيِّ (قِسْمُ السِّيرَةِ النَّبَوِيَّةِ)',
    author: "Imam Abu Ja'far Muhammad bin Jarir al-Tabari",
    eraOrDeath: 'w. 310 H',
    subGroup: 'Jilid Awal Sejarah (Jilid 2 – 3) · Tersebar mengikut jilid cetakan',
    description:
      'Meriwayatkan Sirah Nabawiyyah dengan sanad penuh termasuk memelihara jalur Salamah bin al-Fadl daripada Muhammad bin Ishaq.',
    action: { kind: 'sirah', targetId: 'tarikh-al-tabari-sirah', label: 'Buka Tarikh al-Tabari' },
  },
  {
    id: 'cat-k-6',
    category: 'K',
    title: 'Sirah Ibn Ishaq (Kitab al-Siyar wa al-Maghazi)',
    arabicTitle: 'سِيرَةُ ابْنِ إِسْحَاقَ (كِتَابُ السِّيَرِ وَالْمَغَازِي)',
    author: 'Imam Muhammad bin Ishaq bin Yasar al-Muttalibi al-Madani',
    eraOrDeath: 'w. 151 H',
    subGroup: 'Rekonstruksi / Tahqiq Moden (1 – 2 Jilid) · ~450 – 800+ muka surat',
    description:
      'Karya induk terawal Sirah & Maghazi abad ke-2 Hijrah melalui riwayat Yunus bin Bukair yang memuatkan Piagam Madinah dan sanad Tabi’in Madinah.',
    action: { kind: 'sirah', targetId: 'sirah-ibn-ishaq', label: 'Buka Sirah Ibn Ishaq' },
  },
];

