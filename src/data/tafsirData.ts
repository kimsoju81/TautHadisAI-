import type { MustalahBookChapter, MustalahReferenceBook } from './hadithGradingRefData';
import type { KitabCoverTheme } from '../types/hadith';

export interface TafsirBookChapter extends MustalahBookChapter {
  quranRef?: {
    surahNum: number;
    ayahNum?: number;
    label: string;
  };
}

export interface TafsirKitab {
  id: string;
  urutan: number;
  nama: string;
  namaRingkas: string;
  namaArab: string;
  pengarang: string;
  tahunWafat: string;
  cetakanAtauWilayah: string;
  kategoriTafsir: string;
  anggaranJilid: string;
  ringkasanMetodologi: string;
  biografiMufassir: string;
  keistimewaan: string[];
  theme: KitabCoverTheme;
  senaraiBab: TafsirBookChapter[];
}

export const TAFSIR_BOOK_SANAD_NARRATORS: Record<
  string,
  { id: string; label: string; labelArab: string }[]
> = {
  'tafsir-ibn-kathir': [
    { id: 'ibnu-abbas', label: 'Ibnu Abbas r.a.', labelArab: 'عبد الله بن عباس' },
    { id: 'ibnu-masud', label: 'Ibnu Mas‘ud r.a.', labelArab: 'عبد الله بن مسعود' },
    { id: 'abu-hurairah', label: 'Abu Hurairah r.a.', labelArab: 'أبو هريرة' },
    { id: 'imam-ahmad', label: 'Imam Ahmad bin Hanbal', labelArab: 'الإمام أحمد بن حنبل' },
    { id: 'imam-bukhari', label: 'Imam Al-Bukhari', labelArab: 'الإمام البخاري' },
  ],
  'tafsir-al-tabari': [
    { id: 'ibnu-abbas', label: 'Ibnu Abbas r.a.', labelArab: 'عبد الله بن عباس' },
    { id: 'umar-khattab', label: '‘Umar bin al-Khattab r.a.', labelArab: 'عمر بن الخطاب' },
    { id: 'abu-said-khudri', label: 'Abu Sa‘id al-Khudri r.a.', labelArab: 'أبو سعيد الخدري' },
    { id: 'sufyan-tsauri', label: 'Imam Sufyan al-Thauri', labelArab: 'سفيان الثوري' },
  ],
  'tafsir-al-jalalayn': [
    { id: 'ibnu-abbas', label: 'Ibnu Abbas r.a.', labelArab: 'عبد الله بن عباس' },
    { id: 'aisyah', label: '‘Aisyah Ummul Mukminin r.a.', labelArab: 'عائشة أم المؤمنين' },
    { id: 'imam-syafii', label: 'Imam Asy-Syafi‘i', labelArab: 'الإمام الشافعي' },
    { id: 'imam-muslim', label: 'Imam Muslim', labelArab: 'الإمام مسلم' },
  ],
  'tafsir-al-munir-zuhayli': [
    { id: 'ibnu-umar', label: 'Ibnu ‘Umar r.a.', labelArab: 'عبد الله بن عمر' },
    { id: 'jabir-abdullah', label: 'Jabir bin ‘Abdullah r.a.', labelArab: 'جابر بن عبد الله' },
    { id: 'abu-hurairah', label: 'Abu Hurairah r.a.', labelArab: 'أبو هريرة' },
    { id: 'imam-syafii', label: 'Imam Asy-Syafi‘i', labelArab: 'الإمام الشافعي' },
  ],
  'tafsir-al-azhar-hamka': [
    { id: 'aisyah', label: '‘Aisyah Ummul Mukminin r.a.', labelArab: 'عائشة أم المؤمنين' },
    { id: 'umar-khattab', label: '‘Umar bin al-Khattab r.a.', labelArab: 'عمر بن الخطاب' },
    { id: 'abu-hurairah', label: 'Abu Hurairah r.a.', labelArab: 'أبو هريرة' },
    { id: 'imam-bukhari', label: 'Imam Al-Bukhari', labelArab: 'الإمام البخاري' },
  ],
};

export function toMustalahReferenceBookFromTafsir(book: TafsirKitab): MustalahReferenceBook {
  return {
    id: book.id,
    urutan: book.urutan,
    group: 'mustalah-al-hadith',
    groupLabel: `Tafsir Al-Quran · ${book.kategoriTafsir}`,
    judul: book.nama,
    judulRingkas: book.namaRingkas,
    judulArab: book.namaArab,
    pengarang: book.pengarang,
    tahunWafat: book.tahunWafat,
    fokusRingkas: book.ringkasanMetodologi,
    anggaranJilidAtauBab: `${book.anggaranJilid} · ${book.cetakanAtauWilayah}`,
    metodologiKitab: book.ringkasanMetodologi,
    kedudukanIlmiah: book.biografiMufassir,
    senaraiBab: book.senaraiBab,
  };
}

export const TAFSIR_BOOKS_DATA: TafsirKitab[] = [
  {
    id: 'tafsir-ibn-kathir',
    urutan: 1,
    nama: "Tafsir al-Qur'an al-'Azim (Tafsir Ibn Kathir)",
    namaRingkas: 'Tafsir Ibn Kathir',
    namaArab: 'تَفْسِيرُ الْقُرْآنِ الْعَظِيمِ',
    pengarang: 'Al-Hafiz Imad al-Din Isma‘il bin ‘Umar Ibn Kathir',
    tahunWafat: 'w. 774 H',
    cetakanAtauWilayah: "Cetakan Dar al-Kutub al-'Ilmiyyah (Beirut)",
    kategoriTafsir: 'Tafsir bi al-Ma’thur',
    anggaranJilid: '8 Jilid · 30 Juzuk (114 Surah)',
    ringkasanMetodologi:
      'Menafsirkan Al-Quran dengan Al-Quran terlebih dahulu, diikuti Sunnah Nabawiyyah bersanad, athar para Sahabat dan Tabi’in, serta saringan kritis terhadap riwayat Isra’iliyyat.',
    biografiMufassir:
      'Al-Hafiz Ibn Kathir al-Dimasyqi ialah tokoh besar tafsir, hadis, dan sejarah Islam (murid Syeikhul Islam Ibn Taymiyyah serta sahabat ilmiah Al-Mizzi) yang karyanya menjadi rujukan utama tafsir bi al-ma’thur.',
    keistimewaan: [
      'Menghimpunkan ayat-ayat Al-Quran yang saling menafsirkan secara sistematik.',
      'Menilai kesahihan sanad hadis tafsir serta menolak riwayat mungkar dan Isra’iliyyat yang batil.',
      'Bahasa yang jelas serta rujukan fiqh dan akidah yang kukuh.',
    ],
    theme: {
      bg: '#DDEFE4',
      spine: '#5A9674',
      accent: '#417B5B',
      border: '#A9D2BA',
      text: '#193B2A',
      subtext: '#3F6551',
      motif: 'octagram',
    },
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Mukadimah Usul al-Tafsir: Menafsirkan Al-Quran Dengan Al-Quran & Sunnah',
        tajukArab: 'أَصَحُّ طُرُقِ التَّفْسِيرِ: الْقُرْآنُ بِالْقُرْآنِ ثُمَّ السُّنَّةُ النَّبَوِيَّةُ',
        petikanArab:
          'إِنَّ أَصَحَّ الطُّرُقِ فِي ذَلِكَ أَنْ يُفَسَّرَ الْقُرْآنُ بِالْقُرْآنِ، فَمَا أُجْمِلَ فِي مَكَانٍ فَإِنَّهُ قَدْ فُسِّرَ فِي مَوْضِعٍ آخَرَ، فَإِنْ أَعْيَاكَ ذَلِكَ فَعَلَيْكَ بِالسُّنَّةِ فَإِنَّهَا شَارِحَةٌ لِلْقُرْآنِ وَمُوَضِّحَةٌ لَهُ.',
        terjemahanPetikan:
          'Sesungguhnya kaedah paling sahih dalam tafsir ialah menafsirkan Al-Quran dengan Al-Quran; apa yang disebut secara ringkas di satu tempat telah dihuraikan di tempat lain. Jika tidak ditemui, hendaklah merujuk Sunnah kerana ia pensyarah dan penjelas bagi Al-Quran.',
        huraianBab:
          'Al-Hafiz Ibn Kathir menetapkan hierarki empat sumber utama tafsir bi al-ma’thur: Al-Quran, Sunnah sahih, perkataan Sahabat r.a. yang menyaksikan turunnya wahyu, dan perkataan Tabi’in yang disepakati.',
        kaedahPenilaian:
          'Wajib mendahulukan tafsir ma’thur yang sahih sanadnya berbanding ra’y semata-mata serta menyaring riwayat Isra’iliyyat.',
        contohDarjatAtauHukum: 'Sahih li-Dhatihi · Usul Tafsir bi al-Ma’thur',
        quranRef: { surahNum: 4, ayahNum: 105, label: 'Surah al-Nisa’ 4:105' },
      },
      {
        noBab: 2,
        tajukBab: 'Tafsir Surah al-Fatihah (Umm al-Kitab) & Hadis Qudsi Pembahagian Solat',
        tajukArab: 'تَفْسِيرُ سُورَةِ الْفَاتِحَةِ وَحَدِيثُ قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي',
        petikanArab:
          'قَالَ اللَّهُ تَعَالَى: «قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ وَلِعَبْدِي مَا سَأَلَ، فَإِذَا قَالَ الْعَبْدُ: ﴿الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ﴾ قَالَ اللَّهُ: حَمِدَنِي عَبْدِي». وَقُدِّمَ الْمَعْمُولُ فِي ﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾ لِلْحَصْرِ وَالِاهْتِمَامِ.',
        terjemahanPetikan:
          'Allah Taala berfirman dalam hadis Qudsi: "Aku telah membahagikan solat (al-Fatihah) antara-Ku dengan hamba-Ku kepada dua bahagian, dan bagi hamba-Ku apa yang dipohonnya." Mendahulukan kalimah "Iyyaka" dalam "Iyyaka na‘budu wa iyyaka nasta‘in" berfungsi mengkhususkan ibadah dan permohonan pertolongan hanya kepada Allah.',
        huraianBab:
          'Menghubungkan tauhid Rububiyyah (Rabb al-‘Alamin) dengan tauhid Uluhiyyah (Iyyaka na‘budu) serta membezakan golongan yang diberi nikmat daripada golongan yang dimurkai (berilmu tanpa amal) dan golongan sesat (beramal tanpa ilmu).',
        kaedahPenilaian:
          'Tafsir Nabawi melalui hadis Qudsi riwayat Imam Muslim (#395) menjadi hujah qat’i dalam memahami struktur Surah al-Fatihah.',
        contohDarjatAtauHukum: 'Sahih · Hadis Qudsi Riwayat Muslim (#395)',
        quranRef: { surahNum: 1, ayahNum: 5, label: 'Surah al-Fatihah 1:1–7' },
      },
      {
        noBab: 3,
        tajukBab: 'Tafsir Ayat al-Kursi (Al-Baqarah: 255) — Ayat Teragung Dalam Al-Quran',
        tajukArab: 'تَفْسِيرُ آيَةِ الْكُرْسِيِّ وَإِثْبَاتُ الْحَيَاةِ وَالْقَيُّومِيَّةِ وَالْعُلُوِّ',
        petikanArab:
          '﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ﴾؛ هَذِهِ آيَةُ الْكُرْسِيِّ وَلَهَا شَأْنٌ عَظِيمٌ، قَدْ صَحَّتِ السُّنَّةُ عَنْ رَسُولِ اللَّهِ ﷺ بِأَنَّهَا أَعْظَمُ آيَةٍ فِي كِتَابِ اللَّهِ، وَاشْتَمَلَتْ عَلَى عَشْرِ جُمَلٍ مُسْتَقِلَّاتٍ.',
        terjemahanPetikan:
          'Inilah Ayat al-Kursi yang mempunyai kedudukan amat agung; telah sabit dalam Sunnah yang sahih daripada Rasulullah ﷺ bahawa ia merupakan ayat paling agung dalam Kitab Allah dan merangkumi sepuluh kalimat tauhid yang berdiri sendiri.',
        huraianBab:
          'Ibn Kathir membawakan hadis Ubayy bin Ka‘ab dalam Sahih Muslim (#810) dan hadis Abu Hurairah dalam Sahih al-Bukhari (#2311), serta menghuraikan keagungan Kursi dan Arasy Allah tanpa tasybih dan tanpa ta’til.',
        kaedahPenilaian:
          'Penetapan sifat Al-Hayy, Al-Qayyum, ilmu yang meliputi segala sesuatu, serta syafaat dengan izin-Nya berdasarkan nas mutawatir.',
        contohDarjatAtauHukum: 'Sahih · Mutawatir & Riwayat Muslim (#810)',
        quranRef: { surahNum: 2, ayahNum: 255, label: 'Surah al-Baqarah 2:255' },
      },
      {
        noBab: 4,
        tajukBab: 'Ayat Muhkamat & Mutasyabihat (Ali ‘Imran: 7) Serta Ketaatan Ulil Amri (Al-Nisa’: 59)',
        tajukArab: 'رَدُّ الْمُتَشَابِهِ إِلَى الْمُحْكَمِ وَالرَّدُّ إِلَى اللَّهِ وَالرَّسُولِ عِنْدَ التَّنَازُعِ',
        petikanArab:
          '﴿مِنْهُ آيَاتٌ مُّحْكَمَاتٌ هُنَّ أُمُّ الْكِتَابِ وَأُخَرُ مُتَشَابِهَاتٌ﴾؛ فَمَنْ رَدَّ الْمُتَشَابِهَ إِلَى الْمُحْكَمِ فَقَدِ اهْتَدَى. وَقَوْلُهُ: ﴿فَإِن تَنَازَعْتُمْ فِي شَيْءٍ فَرُدُّوهُ إِلَى اللَّهِ وَالرَّسُولِ﴾ أَيْ إِلَى الْكِتَابِ وَالسُّنَّةِ.',
        terjemahanPetikan:
          'Sesiapa yang mengembalikan ayat mutasyabih kepada ayat muhkam yang jelas, maka dia telah mendapat petunjuk. Dan firman-Nya: "Jika kamu berselisih dalam sesuatu perkara, kembalikanlah ia kepada Allah dan Rasul," yakni kepada Kitab Allah dan Sunnah Rasul-Nya.',
        huraianBab:
          'Menjelaskan hadis ‘Aisyah r.a. dalam Sahihayn supaya berwaspada terhadap golongan yang memperturutkan ayat mutasyabih demi menimbulkan fitnah, serta menetapkan Al-Quran dan Sunnah sebagai pemutus segala khilaf.',
        kaedahPenilaian:
          'Kaedah induk usul tafsir dan usul fiqh: menjadikan ayat muhkam sebagai induk rujukan dan menolak takwilan batil.',
        contohDarjatAtauHukum: 'Sahih · Muttafaq ‘Alayh (Bukhari #4547, Muslim #2665)',
        quranRef: { surahNum: 3, ayahNum: 7, label: 'Surah Ali ‘Imran 3:7 & Al-Nisa’ 4:59' },
      },
      {
        noBab: 5,
        tajukBab: 'Kesempurnaan Agama (Al-Ma’idah: 3), Tathabbut Berita (Al-Hujurat: 6) & Wahyu Pertama (Al-‘Alaq)',
        tajukArab: 'إِكْمَالُ الدِّينِ يَوْمَ عَرَفَةَ وَآيَةُ التَّبَيُّنِ وَبَدْءُ الْوَحْيِ بِسُورَةِ الْعَلَقِ',
        petikanArab:
          '﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي﴾؛ هَذِهِ أَكْبَرُ نِعَمِ اللَّهِ عَلَى هَذِهِ الْأُمَّةِ. وَفِي الْحُجُرَاتِ: ﴿إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا﴾ أَصْلٌ فِي التَّثَبُّتِ مِنْ أَخْبَارِ الرُّوَاةِ.',
        terjemahanPetikan:
          'Firman Allah: "Pada hari ini Aku telah sempurnakan bagi kamu agama kamu" merupakan nikmat terbesar Allah ke atas umat ini. Manakala ayat Surah al-Hujurat: "Jika datang kepada kamu seorang fasik membawa berita, maka selidikilah" menjadi asas utama menyemak kesahihan riwayat perawi.',
        huraianBab:
          'Merangkumi riwayat ‘Umar bin al-Khattab r.a. tentang turunnya ayat 3 Surah al-Ma’idah pada petang Jumaat di Arafah, kaedah Jarh wa Ta’dil dalam Surah al-Hujurat, serta hadis ‘Aisyah r.a. mengenai permulaan wahyu Surah al-‘Alaq di Gua Hira’.',
        kaedahPenilaian:
          'Menggabungkan kesahihan tarikh nuzul, disiplin semakan sanad berita, dan kemuliaan ilmu pengetahuan dalam Islam.',
        contohDarjatAtauHukum: 'Sahih · Muttafaq ‘Alayh (Bukhari #3 & #45)',
        quranRef: { surahNum: 5, ayahNum: 3, label: 'Surah al-Ma’idah 5:3 & Al-Hujurat 49:6' },
      },
    ],
  },
  {
    id: 'tafsir-al-tabari',
    urutan: 2,
    nama: "Tafsir al-Tabari (Jami' al-Bayan 'an Ta'wil Ayi al-Qur'an)",
    namaRingkas: 'Tafsir al-Tabari',
    namaArab: 'جَامِعُ الْبَيَانِ عَنْ تَأْوِيلِ آيِ الْقُرْآنِ',
    pengarang: 'Imam Abu Ja‘far Muhammad bin Jarir al-Tabari',
    tahunWafat: 'w. 310 H',
    cetakanAtauWilayah: 'Baghdad · Turath Induk Awal',
    kategoriTafsir: 'Tafsir bi al-Ma’thur & Tarjih',
    anggaranJilid: '26 Jilid · 30 Juzuk (114 Surah)',
    ringkasanMetodologi:
      'Menghimpunkan seluruh riwayat tafsir daripada Sahabat, Tabi’in, dan Atba’ al-Tabi’in berserta sanad lengkap, analisis bahasa Arab, qira’at, dan tarjih ilmiah antara pendapat mufassirin.',
    biografiMufassir:
      'Imam Abu Ja‘far Muhammad bin Jarir al-Tabari (224–310 H) digelar Imam al-Mufassirin dan tokoh sejarawan unggul dunia Islam yang menguasai tafsir, hadis, qira’at, usul fiqh, dan syair Arab.',
    keistimewaan: [
      'Ensiklopedia tafsir tertua dan paling lengkap dengan rangkaian sanad salaf.',
      'Memperincikan perbezaan qira’at, nahu bahasa Arab, serta wacana hukum fiqh.',
      'Melakukan tarjih yang teliti bagi memilih tafsiran paling kuat di sisi bahasa dan riwayat.',
    ],
    theme: {
      bg: '#D6EBDF',
      spine: '#4E8F6C',
      accent: '#356E50',
      border: '#A4CEB6',
      text: '#163726',
      subtext: '#3A604C',
      motif: 'rosette',
    },
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Mukadimah Jami‘ al-Bayan: Bahasa Arab Al-Quran, 7 Ahruf & 4 Wajah Tafsir Ibn ‘Abbas',
        tajukArab: 'الْإِبَانَةُ عَنْ لُغَةِ الْقُرْآنِ وَالْأَحْرُفِ السَّبْعَةِ وَأَوْجُهِ التَّفْسِيرِ الْأَرْبَعَةِ',
        petikanArab:
          'عَنِ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: «التَّفْسِيرُ عَلَى أَرْبَعَةِ أَوْجُهٍ: وَجْهٌ تَعْرِفُهُ الْعَرَبُ مِنْ كَلَامِهَا، وَتَفْسِيرٌ لَا يُعْذَرُ أَحَدٌ بِجَهَالَتِهِ، وَتَفْسِيرٌ تَعْلَمُهُ الْعُلَمَاءُ، وَتَفْسِيرٌ لَا يَعْلَمُهُ إِلَّا اللَّهُ».',
        terjemahanPetikan:
          'Daripada Ibn ‘Abbas r.a. katanya: "Tafsir itu terbahagi kepada empat wajah: wajah yang diketahui bangsa Arab melalui bahasanya, tafsir yang tiada sesiapa dimaafkan kerana kejahilannya (asas tauhid dan fardu), tafsir yang diketahui para ulama, dan tafsir yang hanya diketahui Allah (hakikat perkara ghaib)."',
        huraianBab:
          'Imam al-Tabari membuka kitabnya dengan membuktikan kefasihan bahasa Al-Quran, meriwayatkan puluhan sanad hadis penurunan Al-Quran atas tujuh huruf, serta menetapkan syarat tarjih berasaskan zahir tanzil dan bahasa Arab.',
        kaedahPenilaian:
          'Menggabungkan sanad muttasil kepada Sahabat/Tabi’in dengan syawahid bahasa dan qira’at mutawatirah.',
        contohDarjatAtauHukum: 'Mutawatir & Sahih · Asas Tarjih Al-Tabari',
        quranRef: { surahNum: 26, ayahNum: 195, label: 'Surah al-Syu‘ara’ 26:195' },
      },
      {
        noBab: 2,
        tajukBab: 'Tarjih Qira’at Maliki / Malik & Makna Al-Sirat al-Mustaqim Dalam Surah al-Fatihah',
        tajukArab: 'تَوْجِيهُ قِرَاءَتَيْ (مَالِكِ وَمَلِكِ) وَالْإِجْمَاعُ فِي تَأْوِيلِ الصِّرَاطِ الْمُسْتَقِيمِ',
        petikanArab:
          'قَالَ أَبُو جَعْفَرٍ: أَجْمَعَتْ حُجَّةُ أَهْلِ التَّأْوِيلِ جَمِيعًا عَلَى أَنَّ الصِّرَاطَ الْمُسْتَقِيمَ هُوَ الطَّرِيقُ الْوَاضِحُ الَّذِي لَا اعْوِجَاجَ فِيهِ، وَالْأَوْلَى عِنْدِي أَنَّ الْمَعْنَى يَجْمَعُ كِتَابَ اللَّهِ وَالْإِسْلَامَ وَسُنَّةَ نَبِيِّهِ ﷺ.',
        terjemahanPetikan:
          'Kata Abu Ja‘far al-Tabari: Seluruh ahli tafsir telah bersepakat bahawa al-Sirat al-Mustaqim ialah jalan terang yang tiada kebengkokan padanya, dan pandangan paling tepat di sisiku ialah maknanya merangkumi Kitab Allah, agama Islam, serta petunjuk Sunnah Nabi-Nya ﷺ.',
        huraianBab:
          'Menunjukkan manhaj al-Tabari menghimpunkan pelbagai ungkapan salaf yang bersifat ikhtilaf tanawwu’ (kepelbagaian sudut pandang yang saling melengkapi) di bawah satu rumusan tarjih yang menyeluruh.',
        kaedahPenilaian:
          'Ikhtilaf tanawwu’ dalam ungkapan salaf dihimpunkan selama tidak bercanggah dengan zahir lafaz ayat.',
        contohDarjatAtauHukum: 'Mutawatir · Qira’at Sab‘ah & Ijmak Mufassirin',
        quranRef: { surahNum: 1, ayahNum: 4, label: 'Surah al-Fatihah 1:4–6' },
      },
      {
        noBab: 3,
        tajukBab: 'Ummatan Wasatan (Al-Baqarah: 143), Ayat al-Kursi (255) & La Ikraha fi al-Din (256)',
        tajukArab: 'تَأْوِيلُ الْأُمَّةِ الْوَسَطِ بِالْعَدْلِ وَتَحْقِيقُ الْقَيُّومِ وَعَدَمُ الْإِكْرَاهِ فِي الدِّينِ',
        petikanArab:
          'قَالَ أَبُو جَعْفَرٍ: إِنَّمَا وَصَفَهُمُ اللَّهُ بِأَنَّهُمْ «وَسَطٌ» لِتَوَسُّطِهِمْ فِي الدِّينِ، فَلَمْ يَكُونُوا أَهْلَ غُلُوٍّ وَلَا أَهْلَ تَقْصِيرٍ، وَقَدْ صَحَّ عَنِ النَّبِيِّ ﷺ: «وَسَطًا: عَدْلًا».',
        terjemahanPetikan:
          'Kata Abu Ja‘far: Allah menyifatkan umat ini sebagai "Wasat" kerana keseimbangan mereka dalam beragama—tidak melampau dan tidak pula cuai—sebagaimana sahih daripada Nabi ﷺ bahawa "Wasatan" bermaksud adil.',
        huraianBab:
          'Al-Tabari menyertakan sanad hadis Abu Sa‘id al-Khudri (Bukhari #4487), menghuraikan perbezaan halus bahasa antara al-sinah (mengantuk) dan al-nawm (tidur) pada Ayat al-Kursi, serta mentarjih kekalnya hukum ayat 256 tentang kebebasan menerima iman atas dasar bukti.',
        kaedahPenilaian:
          'Tarjih berasaskan hadis marfu’ sahih dan analisis semantik kosa kata Arab klasik.',
        contohDarjatAtauHukum: 'Sahih · Riwayat Bukhari (#4487) & Abu Daud (#2682)',
        quranRef: { surahNum: 2, ayahNum: 143, label: 'Surah al-Baqarah 2:143, 255–256' },
      },
      {
        noBab: 4,
        tajukBab: 'Prinsip Syura (Ali ‘Imran: 159) & Keadilan Mutlak Tanpa Mengira Permusuhan (Al-Nisa’: 135 & Al-Ma’idah: 8)',
        tajukArab: 'فِقْهُ الشُّورَى النَّبَوِيَّةِ وَالْقِيَامُ بِالْقِسْطِ مَعَ الْمُوَافِقِ وَالْمُخَالِفِ',
        petikanArab:
          '﴿وَشَاوِرْهُمْ فِي الْأَمْرِ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ﴾، وَقَوْلُهُ: ﴿وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ﴾ أَيْ لَا يَحْمِلَنَّكُمْ بُغْضُ قَوْمٍ عَلَى تَرْكِ الْعَدْلِ فِيهِمْ.',
        terjemahanPetikan:
          'Bermesyuaratlah dengan mereka dalam urusan itu, dan apabila engkau telah bertekad maka bertawakallah kepada Allah. Dan firman-Nya: Janganlah kebencian terhadap sesuatu kaum mendorong kamu meninggalkan keadilan; berlaku adillah kerana ia lebih hampir kepada takwa.',
        huraianBab:
          'Menghuraikan rahmat kepemimpinan Nabi ﷺ yang lembut dan mengutamakan syura, serta kewajipan menegakkan keadilan kehakiman dan kesaksian walaupun terhadap diri sendiri, keluarga, atau pihak yang memusuhi.',
        kaedahPenilaian:
          'Syawahid bahasa Arab pada lafaz "yajrimannakum" dan "syana’an" disokong ijmak salaf.',
        contohDarjatAtauHukum: 'Sahih · Usul Keadilan & Syura',
        quranRef: { surahNum: 5, ayahNum: 8, label: 'Surah Ali ‘Imran 3:159 & Al-Ma’idah 5:8' },
      },
      {
        noBab: 5,
        tajukBab: 'Ta’aruf Kemanusiaan (Al-Hujurat: 13), Penurunan Al-Quran Pada Lailatul Qadar & Makna Al-Samad',
        tajukArab: 'مِيزَانُ التَّقْوَى فِي الْحُجُرَاتِ وَنُزُولُ الْقُرْآنِ فِي لَيْلَةِ الْقَدْرِ وَتَفْسِيرُ الصَّمَدِ',
        petikanArab:
          '﴿إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾، وَفِي سُورَةِ الْقَدْرِ: ﴿إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ﴾ أَيْ أَنْزَلْنَا الْقُرْآنَ جُمْلَةً وَاحِدَةً إِلَى السَّمَاءِ الدُّنْيَا، وَالصَّمَدُ هُوَ السَّيِّدُ الَّذِي يُقْصَدُ فِي الْحَوَائِجِ وَلَا جَوْفَ لَهُ.',
        terjemahanPetikan:
          'Sesungguhnya orang paling mulia di sisi Allah ialah yang paling bertakwa. Dalam Surah al-Qadr: Al-Quran diturunkan sekali gus ke langit dunia pada Malam al-Qadr; manakala Al-Samad dalam Surah al-Ikhlas ialah Tuhan Yang Maha Agung tempat bergantung segala hajat serta Maha Sempurna.',
        huraianBab:
          'Al-Tabari menyatukan riwayat-riwayat salaf bersanad tentang kemuliaan takwa mengatasi nasab, sejarah penurunan Al-Quran daripada Luh Mahfuz ke Bayt al-‘Izzah, serta lima riwayat salaf mengenai makna Al-Samad.',
        kaedahPenilaian:
          'Penghimpunan riwayat sahih Ibn ‘Abbas r.a. dan para tabi’in dengan analisis bahasa Arab.',
        contohDarjatAtauHukum: 'Sahih · Riwayat Salaf Bersanad',
        quranRef: { surahNum: 49, ayahNum: 13, label: 'Surah al-Hujurat 49:13, Al-Qadr & Al-Ikhlas' },
      },
    ],
  },
  {
    id: 'tafsir-al-jalalayn',
    urutan: 3,
    nama: 'Tafsir al-Jalalayn',
    namaRingkas: 'Tafsir al-Jalalayn',
    namaArab: 'تَفْسِيرُ الْجَلَالَيْنِ',
    pengarang: 'Imam Jalal al-Din al-Mahalli & Imam Jalal al-Din al-Suyuti',
    tahunWafat: 'w. 864 H & w. 911 H',
    cetakanAtauWilayah: 'Kaherah · Mesir',
    kategoriTafsir: 'Tafsir Mukhtasar (Ringkas)',
    anggaranJilid: '1 Jilid Padat · 30 Juzuk (114 Surah)',
    ringkasanMetodologi:
      'Menghuraikan makna lafaz-lafaz Al-Quran dengan ungkapan paling ringkas, tepat, dan sepadan susunan ayat, merangkumi petunjuk qira’at masyhur dan i‘rab asas tanpa huraian meleret.',
    biografiMufassir:
      'Dimulakan oleh Imam Jalal al-Din al-Mahalli (Surah al-Kahfi hingga al-Nas serta al-Fatihah) dan disempurnakan oleh Imam Jalal al-Din al-Suyuti (Surah al-Baqarah hingga al-Isra’) dalam tempoh hanya 40 hari.',
    keistimewaan: [
      'Teks tafsir paling ringkas dan masyhur di pondok, madrasah, dan universiti Islam seluruh dunia.',
      'Menjelaskan maksud perkataan sukar secara terus di celah susunan ayat Al-Quran.',
      'Menjadi gerbang permulaan sebelum mendalami kitab-kitab tafsir mutawwalat.',
    ],
    theme: {
      bg: '#E4F3EA',
      spine: '#68A684',
      accent: '#4C8968',
      border: '#B5DBC5',
      text: '#1D3E2D',
      subtext: '#456B57',
      motif: 'lattice',
    },
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Mukadimah Al-Suyuti & Tafsir Surah al-Fatihah Oleh Imam Al-Mahalli',
        tajukArab: 'مَنْهَجُ الْجَلَالَيْنِ فِي الِاخْتِصَارِ الْمُحْكَمِ وَتَفْسِيرُ سُورَةِ الْفَاتِحَةِ',
        petikanArab:
          'سُئِلْتُ أَنْ أُكْمِلَهُ عَلَى نَمَطِهِ مِنْ تَحَرِّي أَرْجَحِ الْأَقْوَالِ وَتَرْكِ الْإِطَالَةِ وَالْإِخْلَالِ. وَفِي الْفَاتِحَةِ: ﴿إِيَّاكَ نَعْبُدُ﴾ أَيْ نَخُصُّكَ بِالْعِبَادَةِ مِنَ التَّوْحِيدِ وَغَيْرِهِ وَنَطْلُبُ الْمَعُونَةَ عَلَى الْعِبَادَةِ.',
        terjemahanPetikan:
          'Kata Imam al-Suyuti: Aku diminta menyempurnakan tafsir Imam al-Mahalli mengikut gayanya yang memilih pendapat paling rajih serta meninggalkan huraian panjang tanpa mencacatkan makna. Pada al-Fatihah: "Iyyaka na‘budu" bermaksud kami mengkhususkan ibadah tauhid hanya kepada-Mu dan memohon pertolongan atas ibadah.',
        huraianBab:
          'Menerangkan sejarah penulisan Tafsir al-Jalalayn antara dua tokoh besar mazhab Syafi‘i di Mesir serta ketepatan huraian mufradat Surah al-Fatihah.',
        kaedahPenilaian:
          'Ijaz muhkam: menggunakan perkataan sesedikit mungkin bagi menjelaskan i‘rab, qira’at, dan makna rajih.',
        contohDarjatAtauHukum: 'Sahih li-Dhatihi · Manhaj Mukhtasar',
        quranRef: { surahNum: 1, ayahNum: 1, label: 'Surah al-Fatihah 1:1–7' },
      },
      {
        noBab: 2,
        tajukBab: 'Takmilah Al-Suyuti: Awal Al-Baqarah, Ayat al-Kursi & Ayat Muhkamat (Ali ‘Imran: 7)',
        tajukArab: 'تَفْوِيضُ الْحُرُوفِ الْمُقَطَّعَةِ وَإِيجَازُ آيَةِ الْكُرْسِيِّ وَآيَةِ الْمُحْكَمَاتِ',
        petikanArab:
          '﴿الم﴾ اللَّهُ أَعْلَمُ بِمُرَادِهِ بِذَلِكَ. وَفِي آيَةِ الْكُرْسِيِّ: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ﴾ أَيْ لَا مَعْبُودَ بِحَقٍّ فِي الْوُجُودِ إِلَّا هُوَ ﴿الْحَيُّ﴾ الدَّائِمُ الْبَقَاءِ ﴿الْقَيُّومُ﴾ الْمُبَالِغُ فِي الْقِيَامِ بِتَدْبِيرِ الْخَلْقِ.',
        terjemahanPetikan:
          '"Alif Lam Mim" — Allah lebih mengetahui maksud-Nya dengan huruf tersebut. Pada Ayat al-Kursi: "La ilaha illa Huwa" bermaksud tiada Tuhan yang disembah dengan sebenar-benarnya dalam kewujudan melainkan Dia; "Al-Hayy" Yang Kekal Abadi; "Al-Qayyum" Yang Maha Sempurna mentadbir makhluk.',
        huraianBab:
          'Menonjolkan ungkapan masyhur al-Jalalayn pada huruf muqatta‘ah serta pentafsiran kalimah demi kalimah secara langsung di celah matan ayat Al-Quran.',
        kaedahPenilaian:
          'Menetapkan makna tauhid uluhiyyah ("la ma‘buda bi-haqqin") dan tafwid pada huruf muqatta‘ah.',
        contohDarjatAtauHukum: 'Sahih · Takmilah Imam Al-Suyuti',
        quranRef: { surahNum: 2, ayahNum: 255, label: 'Surah al-Baqarah 2:1–5, 255 & Ali ‘Imran 3:7' },
      },
      {
        noBab: 3,
        tajukBab: 'Amanah Kunci Kaabah (Al-Nisa’: 58), Kesempurnaan Agama (Al-Ma’idah: 3) & Birr al-Walidayn (Al-Isra’: 23)',
        tajukArab: 'أَدَاءُ الْأَمَانَاتِ وَإِكْمَالُ الدِّينِ يَوْمَ عَرَفَةَ وَبِرُّ الْوَالِدَيْنِ',
        petikanArab:
          '﴿أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا﴾ نَزَلَتْ لَمَّا رَدَّ النَّبِيُّ ﷺ مِفْتَاحَ الْكَعْبَةِ إِلَى عُثْمَانَ بْنِ طَلْحَةَ. وَفِي الْإِسْرَاءِ: ﴿وَقَضَىٰ رَبُّكَ﴾ أَمَرَ ﴿أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا﴾.',
        terjemahanPetikan:
          'Ayat menunaikan amanah turun ketika Nabi ﷺ mengembalikan kunci Kaabah kepada ‘Uthman bin Talhah. Dan pada penutup bahagian al-Suyuti dalam Surah al-Isra’: "Dan Tuhanmu telah memerintahkan supaya kamu tidak menyembah selain-Nya dan berbuat baik kepada ibu bapa."',
        huraianBab:
          'Merangkumi ringkasan asbab al-nuzul, hukum darurat dalam Surah al-Ma’idah ayat 3, larangan berpecah belah dalam Surah al-Anfal ayat 46, serta adab terhadap ibu bapa pada penghujung takmilah Imam al-Suyuti.',
        kaedahPenilaian:
          'Menyertakan sebab nuzul sahih secara ringkas bagi memperjelas konteks hukum ayat.',
        contohDarjatAtauHukum: 'Sahih · Fiqh Amanah & Adab',
        quranRef: { surahNum: 17, ayahNum: 23, label: 'Surah al-Nisa’ 4:58, Al-Ma’idah 5:3 & Al-Isra’ 17:23' },
      },
      {
        noBab: 4,
        tajukBab: 'Tafsir Imam Al-Mahalli: Surah al-Kahfi (107–110), Ayat al-Nur (24:35) & Selawat Nabi ﷺ (Al-Ahzab: 56)',
        tajukArab: 'بَدْءُ تَفْسِيرِ الْمَحَلِّيِّ مِنْ سُورَةِ الْكَهْفِ وَتَمْثِيلُ آيَةِ النُّورِ وَالصَّلَاةِ عَلَى النَّبِيِّ ﷺ',
        petikanArab:
          '﴿نُّورٌ عَلَىٰ نُورٍ﴾ أَيْ نُورُ الْوَحْيِ عَلَى نُورِ الْإِيمَانِ وَالْفِطْرَةِ. وَفِي خَاتِمَةِ الْكَهْفِ: ﴿فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا﴾ أَيْ لَا يُرَائِي بِهَا.',
        terjemahanPetikan:
          '"Cahaya di atas cahaya" bermaksud cahaya wahyu di atas cahaya iman dan fitrah. Dan pada penutup Surah al-Kahfi: "Hendaklah dia mengerjakan amal soleh dan janganlah mempersekutukan sesiapa pun dalam beribadah kepada Tuhannya," yakni tidak melakukan riak.',
        huraianBab:
          'Bahagian asal tulisan Imam Jalal al-Din al-Mahalli yang menjelaskan syarat ikhlas dalam ibadah, perincian kosa kata Misykah, Misbah, dan Zujajah dalam Ayat al-Nur, serta makna selawat dalam Surah al-Ahzab.',
        kaedahPenilaian:
          'Huraian mufradat gharib al-Quran dan balaghah tasybih secara padat dan tepat.',
        contohDarjatAtauHukum: 'Sahih · Bahagian Asal Imam Al-Mahalli',
        quranRef: { surahNum: 24, ayahNum: 35, label: 'Surah al-Kahfi 18:110, Al-Nur 24:35 & Al-Ahzab 33:56' },
      },
      {
        noBab: 5,
        tajukBab: 'Adab Ukhuwah (Al-Hujurat: 10–12), Nikmat Al-Bayan (Al-Rahman) & Tauhid Surah al-Ikhlas',
        tajukArab: 'آدَابُ الْأُخُوَّةِ فِي الْحُجُرَاتِ وَنِعْمَةُ الْبَيَانِ فِي الرَّحْمَنِ وَتَحْقِيقُ سُورَةِ الْإِخْلَاصِ',
        petikanArab:
          '﴿وَلَا يَغْتَب بَّعْضُكُم بَعْضًا﴾ لَا يَذْكُرْهُ بِمَا يَكْرَهُهُ وَإِنْ كَانَ فِيهِ. وَفِي الْإِخْلَاصِ: ﴿لَمْ يَلِدْ﴾ لِانْتِفَاءِ مُجَانَسَتِهِ ﴿وَلَمْ يُولَدْ﴾ لِاسْتِحَالَةِ حُدُوثِهِ ﴿وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾.',
        terjemahanPetikan:
          '"Janganlah sebahagian kamu mengumpat sebahagian yang lain," yakni menyebut saudaranya dengan perkara yang dibencinya walaupun benar. Dan pada Surah al-Ikhlas: "Dia tidak beranak" kerana tiada yang sejenis dengan-Nya, "dan tidak diperanakkan" kerana mustahil bersifat baharu.',
        huraianBab:
          'Merumuskan takrif ghibah yang selari dengan hadis Sahih Muslim (#2589), keadilan timbangan dalam Surah al-Rahman, perintah membaca dalam Surah al-‘Alaq, serta dalil akidah rasional dalam Surah al-Ikhlas.',
        kaedahPenilaian:
          'Kesesuaian takrif fiqh dan akidah dengan nas hadis sahih serta kaedah bahasa Arab.',
        contohDarjatAtauHukum: 'Sahih · Riwayat Muslim (#2589) & Bukhari (#5013)',
        quranRef: { surahNum: 112, ayahNum: 1, label: 'Surah al-Hujurat 49:12, Al-Rahman & Al-Ikhlas' },
      },
    ],
  },
  {
    id: 'tafsir-al-munir-zuhayli',
    urutan: 4,
    nama: "Al-Tafsir al-Munir fi al-'Aqidah wa al-Shari'ah wa al-Manhaj",
    namaRingkas: 'Al-Tafsir al-Munir',
    namaArab: 'التَّفْسِيرُ الْمُنِيرُ فِي الْعَقِيدَةِ وَالشَّرِيعَةِ وَالْمَنْهَجِ',
    pengarang: 'Prof. Dr. Wahbah al-Zuhayli',
    tahunWafat: 'w. 1436 H / 2015 M',
    cetakanAtauWilayah: 'Damsyik · Syam',
    kategoriTafsir: 'Tafsir Tahlili & Fiqh Muqaran',
    anggaranJilid: '16 / 32 Jilid · 30 Juzuk (114 Surah)',
    ringkasanMetodologi:
      'Membahagikan ayat mengikut kesatuan tema, mengemukakan pengenalan surah, sebab nuzul, mufradat bahasa, balaghah, i‘rab, tafsiran komprehensif, serta hukum fiqh dan pengajaran hidup.',
    biografiMufassir:
      'Prof. Dr. Wahbah bin Mustafa al-Zuhayli ialah ulama fiqh perbandingan, usul fiqh, dan tafsir kontemporari terkemuka dari Damsyik yang menggabungkan warisan turath klasik dengan susunan akademik moden.',
    keistimewaan: [
      'Menggabungkan tafsir bi al-ma’thur dan tafsir bi al-ra’y al-mahmud secara tersusun.',
      'Menyertakan bahagian Fiqh al-Hayah wa al-Ahkam yang amat praktikal untuk umat kontemporari.',
      'Mengaitkan akidah, syariah, dan manhaj tarbiah Al-Quran dalam setiap kelompok ayat.',
    ],
    theme: {
      bg: '#E2F1EE',
      spine: '#5A9B8E',
      accent: '#3F7D71',
      border: '#AED5CD',
      text: '#183C36',
      subtext: '#3D655E',
      motif: 'arch',
    },
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Manhaj Al-Tafsir al-Munir & Fiqh Perbandingan Mazhab Dalam Surah al-Fatihah',
        tajukArab: 'الْمَنْهَجُ الْمَوْضُوعِيُّ وَفِقْهُ الْحَيَاةِ وَأَحْكَامُ قِرَاءَةِ الْفَاتِحَةِ فِي الصَّلَاةِ',
        petikanArab:
          'إِنَّ الْمَنْهَجَ الْمُخْتَارَ فِي «التَّفْسِيرِ الْمُنِيرِ» هُوَ الرَّبْطُ الْعُضْوِيُّ بَيْنَ كِتَابِ اللَّهِ وَحَيَاةِ الْمُسْلِمِ فِي الْعَقِيدَةِ وَالشَّرِيعَةِ وَالسُّلُوكِ، مَعَ بَيَانِ اللُّغَةِ وَالْبَلَاغَةِ وَالتَّفْسِيرِ وَفِقْهِ الْحَيَاةِ أَوِ الْأَحْكَامِ.',
        terjemahanPetikan:
          'Manhaj terpilih dalam Al-Tafsir al-Munir ialah jalinan erat antara Kitab Allah dengan kehidupan Muslim pada sudut akidah, syariah, dan akhlak melalui penjelasan bahasa, balaghah, tafsir, serta fiqh kehidupan dan hukum-hakam.',
        huraianBab:
          'Membentangkan tujuh langkah sistematik Dr. Wahbah al-Zuhayli pada setiap مقطع (kelompok ayat) serta perbandingan empat mazhab mengenai hukum membaca Basmalah dan al-Fatihah di dalam solat.',
        kaedahPenilaian:
          'Integrasi tafsir bi al-ma’thur, balaghah Arab, dan fiqh muqaran (perbandingan mazhab).',
        contohDarjatAtauHukum: 'Sahih · Muttafaq ‘Alayh (Bukhari #756, Muslim #394)',
        quranRef: { surahNum: 1, ayahNum: 1, label: 'Surah al-Fatihah 1:1–7' },
      },
      {
        noBab: 2,
        tajukBab: 'Fiqh Puasa (Al-Baqarah: 183–185), Ayat al-Kursi (255) & Dokumentasi Hutang Ayat al-Dayn (282)',
        tajukArab: 'مَقَاصِدُ الصِّيَامِ وَآيَةُ الْكُرْسِيِّ وَنِظَامُ تَوْثِيقِ الدُّيُونِ وَتَحْرِيمِ الرِّبَا',
        petikanArab:
          '﴿وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا﴾، وَ﴿إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰ أَجَلٍ مُّسَمًّى فَاكْتُبُوهُ﴾؛ أَطْوَلُ آيَةٍ فِي الْقُرْآنِ تَضَعُ النِّظَامَ التَّوْثِيقِيَّ وَالْمُحَاسَبِيَّ لِلْمُعَامَلَاتِ الْمَالِيَّةِ حِفْظًا لِلْحُقُوقِ.',
        terjemahanPetikan:
          '"Allah menghalalkan jual beli dan mengharamkan riba," serta "Apabila kamu berhutang untuk tempoh tertentu maka tulislah ia" merupakan ayat terpanjang dalam Al-Quran yang meletakkan sistem dokumentasi dan perakaunan kewangan bagi memelihara hak.',
        huraianBab:
          'Menghuraikan maqasid taysir (kemudahan syarak) dalam ibadah puasa, keindahan 10 kalimat tauhid Ayat al-Kursi, pengharaman riba al-nasi’ah dan riba al-fadl, serta kewajipan tadwin kontrak kewangan.',
        kaedahPenilaian:
          'Istinbat hukum muamalat dan ibadah berasaskan nas Al-Quran, Sunnah sahih, dan maqasid syariah.',
        contohDarjatAtauHukum: 'Sahih · Riwayat Muslim (#1598) & Fiqh Muamalat',
        quranRef: { surahNum: 2, ayahNum: 282, label: 'Surah al-Baqarah 2:185, 255, 275 & 282' },
      },
      {
        noBab: 3,
        tajukBab: 'Kesatuan Umat (Ali ‘Imran: 103–104), 10 Hak Sosial (Al-Nisa’: 36) & Teori Akad (Al-Ma’idah: 1–2)',
        tajukArab: 'وَحْدَةُ الْأُمَّةِ وَالْحُقُوقُ الْعَشَرَةُ فِي النِّسَاءِ وَقَاعِدَةُ الْوَفَاءِ بِالْعُقُودِ',
        petikanArab:
          '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ﴾، وَ﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ﴾؛ أَصْلٌ كُلِّيٌّ فِي فِقْهِ الْمُعَامَلَاتِ وَالْعُهُودِ وَالتَّكَافُلِ الِاجْتِمَاعِيِّ.',
        terjemahanPetikan:
          '"Wahai orang yang beriman, penuhilah akad-akad perjanjian," dan "Bertolong-tolonganlah kamu atas kebaikan dan takwa, serta jangan bertolong-tolongan atas dosa dan permusuhan" menjadi kaedah induk dalam fiqh muamalat, perjanjian, dan solidariti sosial.',
        huraianBab:
          'Merangkumi kefarduan bersatu di atas tali Allah, sepuluh lingkaran ihsan daripada ibu bapa hingga jiran dan pekerja, serta teori ilzam al-‘uqud (kebolehan mengikat kontrak) dalam perundangan Islam.',
        kaedahPenilaian:
          'Kulliyyat fiqhiyyah berasaskan nas sarih dan hadis syarat kontrak dalam Sunan al-Tirmidzi (#1352).',
        contohDarjatAtauHukum: 'Sahih · Riwayat Muslim (#1715) & Tirmidzi (#1352)',
        quranRef: { surahNum: 5, ayahNum: 1, label: 'Surah Ali ‘Imran 3:103, Al-Nisa’ 4:36 & Al-Ma’idah 5:1–2' },
      },
      {
        noBab: 4,
        tajukBab: 'Kemuliaan Nyawa Manusia (Al-Ma’idah: 32) & Fiqh Privasi Keluarga (Al-Nur: 27–31)',
        tajukArab: 'قَدَاسَةُ النَّفْسِ الْبَشَرِيَّةِ فِي الْمَائِدَةِ وَفِقْهُ الِاسْتِئْذَانِ وَالْعِفَّةِ فِي سُورَةِ النُّورِ',
        petikanArab:
          '﴿مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾؛ مَبْدَأٌ خَالِدٌ فِي حِفْظِ النَّفْسِ وَالْوِقَايَةِ الطِّبِّيَّةِ وَالْأَمْنِيَّةِ.',
        terjemahanPetikan:
          '"Sesiapa membunuh seorang manusia bukan kerana qisas atau kerosakan di bumi, maka seolah-olah dia membunuh manusia seluruhnya; dan sesiapa yang memelihara kehidupan seorang manusia, maka seolah-olah dia memelihara kehidupan manusia seluruhnya."',
        huraianBab:
          'Dr. Wahbah mengaitkan ayat 32 Surah al-Ma’idah dengan maqasid hifz al-nafs (termasuk rawatan perubatan dan penyelamatan nyawa), serta menghuraikan adab isti’dzan (meminta izin 3 kali), menundukkan pandangan, dan menjaga maruah keluarga dalam Surah al-Nur.',
        kaedahPenilaian:
          'Maqasid al-Daruriyyat al-Khams (pemeliharaan agama, nyawa, akal, keturunan, dan harta).',
        contohDarjatAtauHukum: 'Sahih · Muttafaq ‘Alayh (Bukhari #6245, Muslim #2153)',
        quranRef: { surahNum: 5, ayahNum: 32, label: 'Surah al-Ma’idah 5:32 & Al-Nur 24:27–31' },
      },
      {
        noBab: 5,
        tajukBab: 'Piagam Etika Masyarakat (Al-Hujurat), Ihsan Amal (Al-Mulk) & Benteng Al-Mu‘awwidhat',
        tajukArab: 'دُسْتُورُ الْأَخْلَاقِ فِي الْحُجُرَاتِ وَابْتِلَاءُ أَحْسَنِ الْعَمَلِ فِي الْمُلْكِ وَخِتَامُ الْمُصْحَفِ',
        petikanArab:
          '﴿لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا﴾ أَيْ أَخْلَصُهُ وَأَصْوَبُهُ؛ وَخَتَمَ اللَّهُ الْمُصْحَفَ بِسُورَةِ الْإِخْلَاصِ وَالْمُعَوِّذَتَيْنِ لِتَحْصِينِ الْعَقِيدَةِ وَالنَّفْسِ مِنَ الشُّرُورِ الظَّاهِرَةِ وَالْخَفِيَّةِ.',
        terjemahanPetikan:
          '"Untuk menguji kamu siapakah antara kamu yang paling baik amalannya," yakni paling ikhlas dan paling menepati sunnah; dan Allah menutup mushaf dengan Surah al-Ikhlas serta al-Mu‘awwidhatayn bagi membentengi akidah dan jiwa daripada kejahatan zahir mahupun tersembunyi.',
        huraianBab:
          'Merumuskan etika maklumat dan persaudaraan dalam Surah al-Hujurat, keseimbangan antara tawakal dan usaha meneroka rezeki dalam Surah al-Mulk (67:15), falsafah ilmu dalam Surah al-‘Alaq, serta perlindungan rohani pada penutup Juzuk ‘Amma.',
        kaedahPenilaian:
          'Kesepaduan antara tazkiyah al-nafs, etika kemasyarakatan, dan sunnah perlindungan Nabawi.',
        contohDarjatAtauHukum: 'Sahih · Muttafaq ‘Alayh (Bukhari #5017, Muslim #2192)',
        quranRef: { surahNum: 67, ayahNum: 2, label: 'Surah al-Hujurat, Al-Mulk 67:2 & Al-Mu‘awwidhat' },
      },
    ],
  },
  {
    id: 'tafsir-al-azhar-hamka',
    urutan: 5,
    nama: 'Tafsir al-Azhar',
    namaRingkas: 'Tafsir al-Azhar',
    namaArab: 'تَفْسِيرُ الْأَزْهَرِ',
    pengarang: 'Prof. Dr. Haji Abdul Malik Karim Amrullah (Hamka)',
    tahunWafat: 'w. 1401 H / 1981 M',
    cetakanAtauWilayah: 'Alam Melayu Nusantara',
    kategoriTafsir: 'Tafsir Adabi Ijtima‘i (Melayu)',
    anggaranJilid: '10 / 30 Jilid · 30 Juzuk (114 Surah)',
    ringkasanMetodologi:
      'Menafsirkan Al-Quran dalam bahasa Melayu yang indah, bertenaga, dan mudah difahami masyarakat Nusantara dengan mengaitkan wahyu kepada realiti sosial, sejarah, dan pembangunan akhlak umat.',
    biografiMufassir:
      'Prof. Dr. Hamka ialah tokoh ulama, pemikir, dan sasterawan agung Alam Melayu yang menghasilkan Tafsir al-Azhar daripada kuliah Subuh di Masjid Agung al-Azhar serta penyempurnaannya semasa di dalam tahanan.',
    keistimewaan: [
      'Tafsir lengkap 30 juzuk berbahasa Melayu/Indonesia yang paling berpengaruh di Nusantara.',
      'Berteraskan Al-Quran, Sunnah, pandangan salaf, dan refleksi sosiobudaya Alam Melayu.',
      'Memelihara keaslian akidah serta menyeru kepada kesedaran dan kemajuan umat Islam.',
    ],
    theme: {
      bg: '#F4F1DF',
      spine: '#8F8454',
      accent: '#6E643A',
      border: '#D9D0AE',
      text: '#2F2A16',
      subtext: '#625A38',
      motif: 'mihrab',
    },
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Pendahuluan Tafsir al-Azhar: Manhaj Salaf & Kebangkitan Kesedaran Umat Nusantara',
        tajukArab: 'مَنْهَجُ تَفْسِيرِ الْأَزْهَرِ بَيْنَ أَصَالَةِ الْمَأْثُورِ وَإِحْيَاءِ الْمُجْتَمَعِ النُّوسَنْطَارِيِّ',
        petikanArab:
          '﴿كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ وَلِيَتَذَكَّرَ أُولُو الْأَلْبَابِ﴾ [ص: ٢٩]؛ يَجْمَعُ تَفْسِيرُ الْأَزْهَرِ بَيْنَ الرِّوَايَةِ الصَّحِيحَةِ وَالتَّدَبُّرِ الِاجْتِمَاعِيِّ بِلِسَانٍ مَلَايُوِيٍّ بَلِيغٍ.',
        terjemahanPetikan:
          '"Kitab yang Kami turunkan kepadamu penuh keberkatan agar mereka mentadabbur ayat-ayatnya dan agar orang berakal mengambil peringatan" (Surah Sad: 29); Tafsir al-Azhar menghimpunkan riwayat sahih dengan tadabbur kemasyarakatan dalam bahasa Melayu yang indah.',
        huraianBab:
          'Prof. Dr. Hamka merakamkan sejarah kuliah Subuh di Masjid Agung al-Azhar sejak 1958 dan ketabahan beliau menyiapkan tafsir 30 juzuk ini di dalam tahanan tanpa rasa dendam, berteraskan pegangan salaf serta pembebasan akal daripada taklid buta dan khurafat.',
        kaedahPenilaian:
          'Berpaksikan Al-Quran dan hadis sahih (Bukhari & Muslim) dengan pendekatan Adabi Ijtima‘i.',
        contohDarjatAtauHukum: 'Sahih li-Dhatihi · Manhaj Tafsir Nusantara',
        quranRef: { surahNum: 38, ayahNum: 29, label: 'Surah Sad 38:29 & Al-Qamar 54:17' },
      },
      {
        noBab: 2,
        tajukBab: 'Kemerdekaan Jiwa Dalam Al-Fatihah, Ciri Muttaqin & Keagungan Ayat al-Kursi',
        tajukArab: 'تَحْرِيرُ النَّفْسِ بِالتَّوْحِيدِ فِي الْفَاتِحَةِ وَطُمَأْنِينَةُ الْقَلْبِ فِي آيَةِ الْكُرْسِيِّ',
        petikanArab:
          '﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾ إِعْلَانٌ لِتَحَرُّرِ الْإِنْسَانِ مِنَ الْخَوْفِ وَالْعُبُودِيَّةِ لِغَيْرِ اللَّهِ، وَآيَةُ الْكُرْسِيِّ تَغْرِسُ الشَّجَاعَةَ وَالسَّكِينَةَ بِالِاعْتِمَادِ عَلَى الْحَيِّ الْقَيُّومِ.',
        terjemahanPetikan:
          'Lafaz "Iyyaka na‘budu wa iyyaka nasta‘in" ialah pengisytiharan kemerdekaan insan daripada ketakutan dan perhambaan kepada selain Allah, manakala Ayat al-Kursi menanamkan keberanian serta ketenteraman jiwa dengan bergantung kepada Tuhan Yang Maha Hidup lagi Maha Mengurus.',
        huraianBab:
          'Hamka menghuraikan bagaimana penghayatan tauhid dalam Surah al-Fatihah dan Surah al-Baqarah (ayat 1–5, 255–256) membina peribadi Muslim yang merdeka, rasional, dermawan, serta menolak segala bentuk taghut.',
        kaedahPenilaian:
          'Tafsir tauhid dan tazkiyah berasaskan hadis Qudsi Sahih Muslim (#395 & #810).',
        contohDarjatAtauHukum: 'Sahih · Riwayat Muslim (#395 & #810)',
        quranRef: { surahNum: 2, ayahNum: 255, label: 'Surah al-Fatihah 1:5 & Al-Baqarah 2:255–256' },
      },
      {
        noBab: 3,
        tajukBab: 'Syarat Khayra Ummah (Ali ‘Imran: 110) & Amanah Kepimpinan Adil (Al-Nisa’: 58–59)',
        tajukArab: 'شُرُوطُ خَيْرِيَّةِ الْأُمَّةِ فِي آلِ عِمْرَانَ وَأَمَانَةُ الْحُكْمِ بِالْعَدْلِ فِي النِّسَاءِ',
        petikanArab:
          '﴿كُنتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ تَأْمُرُونَ بِالْمَعْرُوفِ وَتَنْهَوْنَ عَنِ الْمُنكَرِ وَتُؤْمِنُونَ بِاللَّهِ﴾؛ خَيْرِيَّةٌ مَشْرُوطَةٌ بِالْإِيمَانِ وَالْإِصْلَاحِ لَا بِمُجَرَّدِ الدَّعْوَى.',
        terjemahanPetikan:
          '"Kamu ialah umat terbaik yang dilahirkan untuk manusia, kerana kamu menyuruh kepada yang makruf, mencegah daripada yang mungkar, dan beriman kepada Allah" — kemuliaan ini bersyaratkan iman dan usaha islah, bukan sekadar dakwaan kosong.',
        huraianBab:
          'Hamka mengingatkan masyarakat Melayu-Islam bahawa martabat umat terbaik bergantung pada keberanian menegakkan amar makruf nahi mungkar serta menyerahkan amanah kepimpinan kepada mereka yang jujur dan adil mengikut panduan Al-Quran dan Sunnah.',
        kaedahPenilaian:
          'Tafsir ijtima‘i berpandukan athar ‘Umar bin al-Khattab r.a. dan hadis ketaatan dalam perkara makruf.',
        contohDarjatAtauHukum: 'Sahih · Muttafaq ‘Alayh & Athar ‘Umar r.a.',
        quranRef: { surahNum: 3, ayahNum: 110, label: 'Surah Ali ‘Imran 3:110 & Al-Nisa’ 4:58–59' },
      },
      {
        noBab: 4,
        tajukBab: 'Kesempurnaan Islam (Al-Ma’idah: 3), Keberanian Pemuda Al-Kahfi & Falsafah Ayat al-Nur',
        tajukArab: 'تَمَامُ النِّعْمَةِ فِي الْمَائِدَةِ وَثَبَاتُ فِتْيَةِ الْكَهْفِ وَإِشْرَاقُ نُورِ الْوَحْيِ عَلَى الْفِطْرَةِ',
        petikanArab:
          '﴿إِنَّهُمْ فِتْيَةٌ آمَنُوا بِرَبِّهِمْ وَزِدْنَاهُمْ هُدًى﴾؛ وَفِي سُورَةِ النُّورِ: ﴿نُّورٌ عَلَىٰ نُورٍ﴾ تَلَاقِي نُورِ الْوَحْيِ الْإِلَهِيِّ مَعَ نُورِ الْفِطْرَةِ وَالْعَقْلِ السَّلِيمِ.',
        terjemahanPetikan:
          '"Sesungguhnya mereka itu pemuda-pemuda yang beriman kepada Tuhan mereka, lalu Kami tambahkan petunjuk kepada mereka" (Al-Kahfi: 13); dan dalam Surah al-Nur: "Cahaya di atas cahaya" ialah pertemuan cahaya wahyu Ilahi dengan cahaya fitrah serta akal yang jernih.',
        huraianBab:
          'Menghubungkan kesempurnaan syariat Islam pada hari Arafah dengan keteguhan generasi muda mempertahankan akidah dalam Surah al-Kahfi serta kejernihan hati mukmin yang disinari wahyu dalam Surah al-Nur.',
        kaedahPenilaian:
          'Syarah adabi berteraskan riwayat Sahih al-Bukhari (#45) dan Sahih Muslim (#809).',
        contohDarjatAtauHukum: 'Sahih · Riwayat Bukhari (#45) & Muslim (#809)',
        quranRef: { surahNum: 18, ayahNum: 13, label: 'Surah al-Ma’idah 5:3, Al-Kahfi 18:13 & Al-Nur 24:35' },
      },
      {
        noBab: 5,
        tajukBab: 'Uswah Hasanah (Al-Ahzab: 21), Piagam Persaudaraan Sejagat (Al-Hujurat: 13) & Tamadun Iqra’',
        tajukArab: 'الْقُدْوَةُ النَّبَوِيَّةُ وَتَعَارُفُ الشُّعُوبِ فِي الْحُجُرَاتِ وَرِسَالَةُ الْعِلْمِ وَالتَّوْحِيدِ فِي جُزْءِ عَمَّ',
        petikanArab:
          '﴿لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ﴾، وَ﴿جَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾، وَ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾.',
        terjemahanPetikan:
          '"Sesungguhnya pada diri Rasulullah itu terdapat teladan yang baik bagi kamu," "Kami jadikan kamu berbangsa-bangsa dan bersuku-suku supaya saling mengenali; sesungguhnya yang paling mulia di sisi Allah ialah yang paling bertakwa," serta "Bacalah dengan nama Tuhanmu yang menciptakan."',
        huraianBab:
          'Menyimpulkan teladan kepemimpinan Rasulullah ﷺ ketika Perang Khandaq, menolak asabiyah perkauman di Alam Melayu melalui neraca takwa, serta memartabatkan budaya ilmu (Iqra’ dan pena) yang berpaksikan tauhid Surah al-Ikhlas.',
        kaedahPenilaian:
          'Berdasarkan hadis sahih permulaan wahyu (Bukhari #3) dan khutbah Wada‘ (Ahmad #23489).',
        contohDarjatAtauHukum: 'Sahih · Riwayat Bukhari (#3, #4101) & Ahmad (#23489)',
        quranRef: { surahNum: 96, ayahNum: 1, label: 'Surah al-Ahzab 33:21, Al-Hujurat 49:13, Al-‘Alaq & Al-Ikhlas' },
      },
    ],
  },
];
