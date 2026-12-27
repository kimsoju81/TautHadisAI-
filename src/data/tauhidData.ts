export {
  TAUHID_BOOKS_FULL_DATA,
  type TauhidBookChapter,
  type TauhidBookGroup,
  type TauhidReferenceBook,
} from './tauhidBooksFullData';

export interface TauhidEntry {
  id: string;
  category: 'Pembahagian Tauhid' | 'Manhaj Ahli Sunnah';
  title: string;
  arabicTitle: string;
  founder?: string;
  primaryBooks?: string[];
  linkedBookIds?: string[];
  definition: string;
  keyPrinciples: string[];
  linkedQuranRefs: { surahNum: number; ayahNum: number; label: string }[];
  linkedHadithIds: string[];
  linkedAsbabKitabIds: string[];
  linkedMazhabIds: string[];
}

export const TAUHID_DATA: TauhidEntry[] = [
  {
    id: 'tauhid_rububiyyah',
    category: 'Pembahagian Tauhid',
    title: 'Tauhid Rububiyyah',
    arabicTitle: 'تَوْحِيدُ الرُّبُوبِيَّةِ',
    primaryBooks: [
      'Kitab al-Tauhid — Ibn Khuzaimah (menghimpunkan dalil-dalil ayat dan hadis berkaitan sifat serta keesaan Allah)',
      "Al-'Aqidah al-Wasitiyyah — Ibn Taymiyyah (rujukan asas untuk perbahasan rububiyyah, uluhiyyah, dan asma' wa sifat)",
    ],
    linkedBookIds: ['tauhid-ibn-khuzaimah', 'aqidah-wasitiyyah-ibn-taymiyyah'],
    definition:
      'Mengesakan Allah SWT dalam segala perbuatan-Nya sebagai Pencipta, Pemilik, Pentadbir seluruh alam semesta, Pemberi rezeki, serta Yang Menghidupkan dan Mematikan tanpa sebarang sekutu.',
    keyPrinciples: [
      'Allah satu-satunya Pencipta dan Pentadbir seluruh makhluk di langit dan di bumi.',
      'Tiada pemberi manfaat dan penolak mudarat melainkan dengan izin dan kehendak Allah SWT.',
      'Pengakuan terhadap Rububiyyah menuntut pengabdian tulus hanya kepada Allah dalam Uluhiyyah.',
    ],
    linkedQuranRefs: [
      { surahNum: 1, ayahNum: 2, label: 'Al-Fatihah 1:2' },
      { surahNum: 2, ayahNum: 255, label: 'Ayat Kursi 2:255' },
      { surahNum: 59, ayahNum: 24, label: 'Al-Hasyr 59:24' },
    ],
    linkedHadithIds: ['tirmidzi-2516', 'muslim-2577'],
    linkedAsbabKitabIds: ['al-wahidi'],
    linkedMazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali'],
  },
  {
    id: 'tauhid_uluhiyyah',
    category: 'Pembahagian Tauhid',
    title: 'Tauhid Uluhiyyah (Ibadah)',
    arabicTitle: 'تَوْحِيدُ الْأُلُوهِيَّةِ',
    primaryBooks: [
      "Kitab al-Tauhid — Muhammad bin 'Abd al-Wahhab (menekankan tauhid dalam ibadah/uluhiyyah dan bahaya syirik)",
      "Al-'Aqidah al-Wasitiyyah — Ibn Taymiyyah (rujukan asas untuk perbahasan rububiyyah, uluhiyyah, dan asma' wa sifat)",
    ],
    linkedBookIds: ['tauhid-ibn-abdul-wahhab', 'aqidah-wasitiyyah-ibn-taymiyyah'],
    definition:
      'Mengesakan Allah SWT dalam segala bentuk ibadah dan pengabdian hamba zahir dan batin seperti keikhlasan niat, solat, doa, nazar, tawakal, harap, dan takut.',
    keyPrinciples: [
      'Inti pati dakwah seluruh para Rasul yang terhimpun dalam kalimah La ilaha illallah.',
      'Menolak segala bentuk syirik besar dan syirik kecil termasuk riyak dalam ibadah.',
      'Keikhlasan niat kerana Allah semata-mata menjadi syarat utama penerimaan setiap amal.',
    ],
    linkedQuranRefs: [
      { surahNum: 1, ayahNum: 5, label: 'Al-Fatihah 1:5' },
      { surahNum: 98, ayahNum: 5, label: 'Al-Bayyinah 98:5' },
      { surahNum: 109, ayahNum: 6, label: 'Al-Kafirun 109:6' },
      { surahNum: 112, ayahNum: 1, label: 'Al-Ikhlas 112:1–4' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55', 'abu-daud-1522'],
    linkedAsbabKitabIds: ['al-hilali', 'al-wahidi'],
    linkedMazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali', 'zaidiyyah'],
  },
  {
    id: 'tauhid_asma_sifat',
    category: 'Pembahagian Tauhid',
    title: "Tauhid Asma' wa Sifat",
    arabicTitle: 'تَوْحِيدُ الْأَسْمَاءِ وَالصِّفَاتِ',
    primaryBooks: [
      'Kitab al-Tauhid — Ibn Khuzaimah (menghimpunkan dalil-dalil ayat dan hadis berkaitan sifat serta keesaan Allah)',
      "Al-Qawa'id al-Muthla fi Sifat Allah wa Asma'ihi al-Husna — Muhammad bin Salih al-'Uthaymin (kaedah utama berkaitan asma' wa sifat)",
      "Al-'Aqidah al-Wasitiyyah — Ibn Taymiyyah (rujukan asas untuk perbahasan rububiyyah, uluhiyyah, dan asma' wa sifat)",
      "Fiqh al-Asma' al-Husna — 'Abd al-Razzaq al-'Abbad al-Badr (kupasan nama dan sifat Allah)",
    ],
    linkedBookIds: [
      'tauhid-ibn-khuzaimah',
      'qawaid-muthla-uthaymin',
      'aqidah-wasitiyyah-ibn-taymiyyah',
      'fiqh-asma-husna-abbad',
    ],
    definition:
      'Mengimani nama-nama yang indah (Al-Asma’ Al-Husna) dan sifat-sifat kesempurnaan Allah sebagaimana ditetapkan dalam Al-Quran dan Hadis Sahih tanpa tahrif (mengubah makna), ta’thil (menolak), takyif (membayangkan bentuk/cara), dan tamtsil (menyerupakan dengan makhluk).',
    keyPrinciples: [
      'Menetapkan apa yang ditetapkan oleh Allah dan Rasul-Nya sesuai dengan keagungan-Nya.',
      'Menyucikan Allah daripada segala kekurangan dan penyerupaan makhluk (Laisa kamitslihi syai’un).',
      'Menghayati kesan nama-nama Allah seperti Ar-Rahman, Al-‘Alim, dan As-Sami’ dalam kehidupan.',
    ],
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 2, ayahNum: 255, label: 'Ayat Kursi 2:255' },
      { surahNum: 59, ayahNum: 22, label: 'Al-Hasyr 59:22–24' },
    ],
    linkedHadithIds: ['baihaqi-21301', 'ibnu-hibban-469'],
    linkedAsbabKitabIds: ['al-wadii'],
    linkedMazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali'],
  },
  {
    id: 'manhaj_maturidi',
    category: 'Manhaj Ahli Sunnah',
    title: 'Manhaj Al-Maturidiyyah',
    arabicTitle: 'الْمَنْهَجُ الْمَاتُرِيدِيُّ',
    founder: 'Imam Abu Mansur Muhammad bin Muhammad Al-Maturidi (w. 333 H)',
    primaryBooks: [
      'Kitab al-Tauhid — Abu Mansur al-Maturidi (kitab induk utama manhaj Maturidiyyah)',
      "Tabsirah al-Adillah — Abu al-Mu'in al-Nasafi (antara rujukan kalam Maturidi yang paling luas dan mendalam)",
      "'Aqidah al-Nasafiyyah (sering dipelajari bersama syarahnya seperti Syarh al-'Aqa'id oleh al-Taftazani) — Najm al-Din 'Umar al-Nasafi",
      'Al-Bidayah fi Usul al-Din — Nur al-Din al-Sabuni (ringkasan akidah Maturidiyyah yang masyhur)',
    ],
    linkedBookIds: [
      'tauhid-al-maturidi',
      'tabsirah-al-adillah',
      'aqidah-al-nasafiyyah',
      'al-bidayah-al-sabuni',
    ],
    definition:
      'Aliran akidah Ahli Sunnah Wal Jamaah yang berkembang di Samarqand (Transoxiana) seiring tradisi fikah Mazhab Hanafi dan warisan Al-Fiqh Al-Akbar Imam Abu Hanifah, menggabungkan dalil wahyu (naqli) dan akal (aqli) secara seimbang.',
    keyPrinciples: [
      'Bersepakat penuh dengan Al-Asy’ariyyah dalam seluruh usul tauhid, kenabian, dan hari akhirat.',
      'Menetapkan sifat Takwin (mencipta) sebagai sifat azali tersendiri di sisi tujuh sifat Ma’ani.',
      'Menekankan bahawa setiap perbuatan dan ketetapan Allah SWT sentiasa mengandungi hikmah yang tinggi.',
    ],
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 112, ayahNum: 1, label: 'Al-Ikhlas 112:1–4' },
    ],
    linkedHadithIds: ['muslim-55', 'ibnu-abi-syaibah-29164'],
    linkedAsbabKitabIds: ['al-nisaburi'],
    linkedMazhabIds: ['hanafi'],
  },
  {
    id: 'manhaj_ashari',
    category: 'Manhaj Ahli Sunnah',
    title: "Manhaj Al-Asy'ariyyah",
    arabicTitle: 'الْمَنْهَجُ الْأَشْعَرِيُّ',
    founder: "Imam Abu Al-Hasan Ali bin Ismail Al-Asy'ari (w. 324 H)",
    primaryBooks: [
      "Al-Ibanah 'an Usul al-Diyanah — Abu al-Hasan al-Asy'ari",
      "Maqalat al-Islamiyyin — Abu al-Hasan al-Asy'ari",
      "Al-Iqtisad fi al-I'tiqad — Abu Hamid al-Ghazali",
      "Umm al-Barahin (dikenali juga sebagai Al-'Aqidah al-Sughra, dan banyak dipelajari bersama syarahnya oleh al-Sanusi) — Muhammad bin Yusuf al-Sanusi",
      "Jawharah al-Tauhid — Ibrahim al-Laqqani (matan syair akidah Asy'ariyyah yang masyhur)",
    ],
    linkedBookIds: [
      'al-ibanah-al-asyari',
      'maqalat-al-islamiyyin',
      'al-iqtisad-al-ghazali',
      'umm-al-barahin-al-sanusi',
      'jawharah-al-tauhid',
    ],
    definition:
      'Aliran akidah Ahli Sunnah Wal Jamaah yang membela pegangan salaf menggunakan dalil nas Al-Quran, Sunnah sahih, dan hujah akal yang sihat, serta mensistematiskan perbahasan Sifat 20 yang wajib bagi Allah.',
    keyPrinciples: [
      'Menyucikan Allah SWT daripada jisim, tempat, arah, dan penyerupaan dengan makhluk.',
      'Menetapkan 7 Sifat Ma’ani yang azali: Qudrah, Iradah, Ilmu, Hayat, Sama’, Bashar, dan Kalam.',
      'Mengambil jalan pertengahan antara Jabariyyah dan Qadariyyah melalui konsep Al-Kasb (usaha hamba).',
    ],
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 2, ayahNum: 255, label: 'Ayat Kursi 2:255' },
    ],
    linkedHadithIds: ['bukhari-1', 'tirmidzi-2516'],
    linkedAsbabKitabIds: ['al-suyuti'],
    linkedMazhabIds: ['syafii', 'maliki'],
  },
];

export const HARMONY_COMPARISON = [
  {
    aspek: 'Usul Akidah & Rukun Iman',
    asyari: 'Berpegang teguh kepada 6 Rukun Iman, Al-Quran kalam Allah, dan penyucian mutlak daripada tasybih.',
    maturidi: 'Sepakat 100% dalam seluruh pokok akidah Ahli Sunnah Wal Jamaah.',
  },
  {
    aspek: 'Gabungan Nas Wahyu & Akal',
    asyari: 'Wahyu menjadi paksi utama hukum taklif; akal sihat menjadi bukti mengukuhkan kebenaran wahyu.',
    maturidi: 'Akal sihat mampu mengenal kebaikan asas dan kewujudan Tuhan, namun kewajipan syariat tetap ditetapkan oleh wahyu.',
  },
  {
    aspek: 'Sifat Takwin (Mencipta)',
    asyari: 'Mencipta (Takwin) adalah sifat fi’liyyah yang berkait dengan ta’alluq sifat Qudrah.',
    maturidi: 'Takwin ialah sifat hakiki azali kelapan selain tujuh sifat Ma’ani (khilaf lafzi/istilah).',
  },
  {
    aspek: 'Istithna’ dalam Iman ("Saya mukmin, insya-Allah")',
    asyari: 'Diharuskan jika merujuk kepada kesudahan hidup (husnul khatimah) atau kesempurnaan iman.',
    maturidi: 'Cenderung menegaskan keimanan sekarang secara pasti tanpa ragu ("Saya mukmin sebenar").',
  },
];
