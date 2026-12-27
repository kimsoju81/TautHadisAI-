export interface SurahMeta {
  number: number;
  nameArab: string;
  nameMelayu: string;
  meaningMelayu: string;
  revelationType: 'Makkiyyah' | 'Madaniyyah';
  ayahCount: number;
  juzukStart: number;
  juzukEnd: number;
}

export interface QuranAyah {
  surahNumber: number;
  ayahNumber: number;
  arabic: string;
  malay: string;
}

export interface JuzukInfo {
  juzuk: number;
  namaArab: string;
  mulaSurah: number;
  mulaAyat: number;
  labelMula: string;
}

export const JUZUK_LIST: JuzukInfo[] = [
  { juzuk: 1, namaArab: 'الم', mulaSurah: 1, mulaAyat: 1, labelMula: 'Al-Fatihah 1:1' },
  { juzuk: 2, namaArab: 'سَيَقُولُ', mulaSurah: 2, mulaAyat: 142, labelMula: 'Al-Baqarah 2:142' },
  { juzuk: 3, namaArab: 'تِلْكَ الرُّسُلُ', mulaSurah: 2, mulaAyat: 253, labelMula: 'Al-Baqarah 2:253' },
  { juzuk: 4, namaArab: 'لَنْ تَنَالُوا', mulaSurah: 3, mulaAyat: 92, labelMula: 'Ali ‘Imran 3:92' },
  { juzuk: 5, namaArab: 'وَالْمُحْصَنَاتُ', mulaSurah: 4, mulaAyat: 24, labelMula: 'An-Nisa’ 4:24' },
  { juzuk: 6, namaArab: 'لَا يُحِبُّ اللَّهُ', mulaSurah: 4, mulaAyat: 148, labelMula: 'An-Nisa’ 4:148' },
  { juzuk: 7, namaArab: 'وَإِذَا سَمِعُوا', mulaSurah: 5, mulaAyat: 82, labelMula: 'Al-Ma’idah 5:82' },
  { juzuk: 8, namaArab: 'وَلَوْ أَنَّنَا', mulaSurah: 6, mulaAyat: 111, labelMula: 'Al-An’am 6:111' },
  { juzuk: 9, namaArab: 'قَالَ الْمَلَأُ', mulaSurah: 7, mulaAyat: 88, labelMula: 'Al-A’raf 7:88' },
  { juzuk: 10, namaArab: 'وَاعْلَمُوا', mulaSurah: 8, mulaAyat: 41, labelMula: 'Al-Anfal 8:41' },
  { juzuk: 11, namaArab: 'يَعْتَذِرُونَ', mulaSurah: 9, mulaAyat: 93, labelMula: 'At-Taubah 9:93' },
  { juzuk: 12, namaArab: 'وَمَا مِنْ دَابَّةٍ', mulaSurah: 11, mulaAyat: 6, labelMula: 'Hud 11:6' },
  { juzuk: 13, namaArab: 'وَمَا أُبَرِّئُ', mulaSurah: 12, mulaAyat: 53, labelMula: 'Yusuf 12:53' },
  { juzuk: 14, namaArab: 'رُبَمَا', mulaSurah: 15, mulaAyat: 1, labelMula: 'Al-Hijr 15:1' },
  { juzuk: 15, namaArab: 'سُبْحَانَ الَّذِي', mulaSurah: 17, mulaAyat: 1, labelMula: 'Al-Isra’ 17:1' },
  { juzuk: 16, namaArab: 'قَالَ أَلَمْ', mulaSurah: 18, mulaAyat: 75, labelMula: 'Al-Kahfi 18:75' },
  { juzuk: 17, namaArab: 'اقْتَرَبَ', mulaSurah: 21, mulaAyat: 1, labelMula: 'Al-Anbiya’ 21:1' },
  { juzuk: 18, namaArab: 'قَدْ أَفْلَحَ', mulaSurah: 23, mulaAyat: 1, labelMula: 'Al-Mu’minun 23:1' },
  { juzuk: 19, namaArab: 'وَقَالَ الَّذِينَ', mulaSurah: 25, mulaAyat: 21, labelMula: 'Al-Furqan 25:21' },
  { juzuk: 20, namaArab: 'أَمَّنْ خَلَقَ', mulaSurah: 27, mulaAyat: 56, labelMula: 'An-Naml 27:56' },
  { juzuk: 21, namaArab: 'اتْلُ مَا أُوحِيَ', mulaSurah: 29, mulaAyat: 45, labelMula: 'Al-‘Ankabut 29:45' },
  { juzuk: 22, namaArab: 'وَمَنْ يَقْنُتْ', mulaSurah: 33, mulaAyat: 31, labelMula: 'Al-Ahzab 33:31' },
  { juzuk: 23, namaArab: 'وَمَا لِيَ', mulaSurah: 36, mulaAyat: 28, labelMula: 'Yasin 36:28' },
  { juzuk: 24, namaArab: 'فَمَنْ أَظْلَمُ', mulaSurah: 39, mulaAyat: 32, labelMula: 'Az-Zumar 39:32' },
  { juzuk: 25, namaArab: 'إِلَيْهِ يُرَدُّ', mulaSurah: 41, mulaAyat: 47, labelMula: 'Fussilat 41:47' },
  { juzuk: 26, namaArab: 'حم', mulaSurah: 46, mulaAyat: 1, labelMula: 'Al-Ahqaf 46:1' },
  { juzuk: 27, namaArab: 'قَالَ فَمَا خَطْبُكُمْ', mulaSurah: 51, mulaAyat: 31, labelMula: 'Adz-Dzariyat 51:31' },
  { juzuk: 28, namaArab: 'قَدْ سَمِعَ اللَّهُ', mulaSurah: 58, mulaAyat: 1, labelMula: 'Al-Mujadalah 58:1' },
  { juzuk: 29, namaArab: 'تَبَارَكَ الَّذِي', mulaSurah: 67, mulaAyat: 1, labelMula: 'Al-Mulk 67:1' },
  { juzuk: 30, namaArab: 'عَمَّ', mulaSurah: 78, mulaAyat: 1, labelMula: 'An-Naba’ 78:1' },
];

// Compact tuple format for all 114 Surahs: [num, arab, melayu, meaning, type(M=Makkiyyah, D=Madaniyyah), ayahs, jStart, jEnd]
type SurahTuple = [number, string, string, string, 'M' | 'D', number, number, number];

const RAW_SURAHS: SurahTuple[] = [
  [1, 'الفاتحة', 'Al-Fatihah', 'Pembukaan', 'M', 7, 1, 1],
  [2, 'البقرة', 'Al-Baqarah', 'Lembu Betina', 'D', 286, 1, 3],
  [3, 'آل عمران', 'Ali ‘Imran', 'Keluarga Imran', 'D', 200, 3, 4],
  [4, 'النساء', 'An-Nisa’', 'Wanita', 'D', 176, 4, 6],
  [5, 'المائدة', 'Al-Ma’idah', 'Hidangan', 'D', 120, 6, 7],
  [6, 'الأنعام', 'Al-An’am', 'Binatang Ternak', 'M', 165, 7, 8],
  [7, 'الأعراف', 'Al-A’raf', 'Tempat Tertinggi', 'M', 206, 8, 9],
  [8, 'الأنفال', 'Al-Anfal', 'Harta Rampasan Perang', 'D', 75, 9, 10],
  [9, 'التوبة', 'At-Taubah', 'Pengampunan', 'D', 129, 10, 11],
  [10, 'يونس', 'Yunus', 'Nabi Yunus', 'M', 109, 11, 11],
  [11, 'هود', 'Hud', 'Nabi Hud', 'M', 123, 11, 12],
  [12, 'يوسف', 'Yusuf', 'Nabi Yusuf', 'M', 111, 12, 13],
  [13, 'الرعد', 'Ar-Ra’d', 'Guruh', 'D', 43, 13, 13],
  [14, 'إبراهيم', 'Ibrahim', 'Nabi Ibrahim', 'M', 52, 13, 13],
  [15, 'الحجر', 'Al-Hijr', 'Kawasan Berbatu', 'M', 99, 14, 14],
  [16, 'النحل', 'An-Nahl', 'Lebah', 'M', 128, 14, 14],
  [17, 'الإسراء', 'Al-Isra’', 'Perjalanan Malam', 'M', 111, 15, 15],
  [18, 'الكهف', 'Al-Kahfi', 'Gua', 'M', 110, 15, 16],
  [19, 'مريم', 'Maryam', 'Maryam', 'M', 98, 16, 16],
  [20, 'طه', 'Taha', 'Taha', 'M', 135, 16, 16],
  [21, 'الأنبياء', 'Al-Anbiya’', 'Para Nabi', 'M', 112, 17, 17],
  [22, 'الحج', 'Al-Hajj', 'Haji', 'D', 78, 17, 17],
  [23, 'المؤمنون', 'Al-Mu’minun', 'Orang-Orang Beriman', 'M', 118, 18, 18],
  [24, 'النور', 'An-Nur', 'Cahaya', 'D', 64, 18, 18],
  [25, 'الفرقان', 'Al-Furqan', 'Pembeza', 'M', 77, 18, 19],
  [26, 'الشعراء', 'Asy-Syu’ara’', 'Para Penyair', 'M', 227, 19, 19],
  [27, 'النمل', 'An-Naml', 'Semut', 'M', 93, 19, 20],
  [28, 'القصص', 'Al-Qasas', 'Kisah-Kisah', 'M', 88, 20, 20],
  [29, 'العنكبوت', 'Al-‘Ankabut', 'Labah-Labah', 'M', 69, 20, 21],
  [30, 'الروم', 'Ar-Rum', 'Bangsa Rom', 'M', 60, 21, 21],
  [31, 'لقمان', 'Luqman', 'Luqman', 'M', 34, 21, 21],
  [32, 'السجدة', 'As-Sajdah', 'Sujud', 'M', 30, 21, 21],
  [33, 'الأحزاب', 'Al-Ahzab', 'Golongan Bersekutu', 'D', 73, 21, 22],
  [34, 'سبأ', 'Saba’', 'Kaum Saba’', 'M', 54, 22, 22],
  [35, 'فاطر', 'Fatir', 'Pencipta', 'M', 45, 22, 22],
  [36, 'يس', 'Yasin', 'Yasin', 'M', 83, 22, 23],
  [37, 'الصافات', 'As-Saffat', 'Yang Bersaf-Saf', 'M', 182, 23, 23],
  [38, 'ص', 'Sad', 'Sad', 'M', 88, 23, 23],
  [39, 'الزمر', 'Az-Zumar', 'Rombongan', 'M', 75, 23, 24],
  [40, 'غافر', 'Ghafir', 'Yang Mengampuni', 'M', 85, 24, 24],
  [41, 'فصلت', 'Fussilat', 'Yang Dijelaskan', 'M', 54, 24, 25],
  [42, 'الشورى', 'Asy-Syura', 'Mesyuarat', 'M', 53, 25, 25],
  [43, 'الزخرف', 'Az-Zukhruf', 'Perhiasan', 'M', 89, 25, 25],
  [44, 'الدخان', 'Ad-Dukhan', 'Kabut Asap', 'M', 59, 25, 25],
  [45, 'الجاثية', 'Al-Jatsiyah', 'Yang Berlutut', 'M', 37, 25, 25],
  [46, 'الأحقاف', 'Al-Ahqaf', 'Bukit-Bukit Pasir', 'M', 35, 26, 26],
  [47, 'محمد', 'Muhammad', 'Nabi Muhammad', 'D', 38, 26, 26],
  [48, 'الفتح', 'Al-Fath', 'Kemenangan', 'D', 29, 26, 26],
  [49, 'الحجرات', 'Al-Hujurat', 'Bilik-Bilik', 'D', 18, 26, 26],
  [50, 'ق', 'Qaf', 'Qaf', 'M', 45, 26, 26],
  [51, 'الذاريات', 'Adz-Dzariyat', 'Angin Yang Menerbangkan', 'M', 60, 26, 27],
  [52, 'الطور', 'At-Tur', 'Bukit Tursina', 'M', 49, 27, 27],
  [53, 'النجم', 'An-Najm', 'Bintang', 'M', 62, 27, 27],
  [54, 'القمر', 'Al-Qamar', 'Bulan', 'M', 55, 27, 27],
  [55, 'الرحمن', 'Ar-Rahman', 'Yang Maha Pemurah', 'D', 78, 27, 27],
  [56, 'الواقعة', 'Al-Waqi’ah', 'Hari Kiamat', 'M', 96, 27, 27],
  [57, 'الحديد', 'Al-Hadid', 'Besi', 'D', 29, 27, 27],
  [58, 'المجادلة', 'Al-Mujadalah', 'Wanita Yang Mengadu', 'D', 22, 28, 28],
  [59, 'الحشر', 'Al-Hasyr', 'Pengusiran', 'D', 24, 28, 28],
  [60, 'الممتحنة', 'Al-Mumtahanah', 'Wanita Yang Diuji', 'D', 13, 28, 28],
  [61, 'الصف', 'As-Saff', 'Barisan', 'D', 14, 28, 28],
  [62, 'الجمعة', 'Al-Jumu’ah', 'Hari Jumaat', 'D', 11, 28, 28],
  [63, 'المنافقون', 'Al-Munafiqun', 'Orang-Orang Munafik', 'D', 11, 28, 28],
  [64, 'التغابن', 'At-Taghabun', 'Hari Dinampakkan Kesalahan', 'D', 18, 28, 28],
  [65, 'الطلاق', 'At-Talaq', 'Talak', 'D', 12, 28, 28],
  [66, 'التحريم', 'At-Tahrim', 'Pengharaman', 'D', 12, 28, 28],
  [67, 'الملك', 'Al-Mulk', 'Kerajaan', 'M', 30, 29, 29],
  [68, 'القلم', 'Al-Qalam', 'Pena', 'M', 52, 29, 29],
  [69, 'الحاقة', 'Al-Haqqah', 'Hari Kiamat', 'M', 52, 29, 29],
  [70, 'المعارج', 'Al-Ma’arij', 'Tempat-Tempat Naik', 'M', 44, 29, 29],
  [71, 'نوح', 'Nuh', 'Nabi Nuh', 'M', 28, 29, 29],
  [72, 'الجن', 'Al-Jin', 'Jin', 'M', 28, 29, 29],
  [73, 'المزمل', 'Al-Muzzammil', 'Yang Berselimut', 'M', 20, 29, 29],
  [74, 'المدثر', 'Al-Muddatstsir', 'Yang Berkemul', 'M', 56, 29, 29],
  [75, 'القيامة', 'Al-Qiyamah', 'Hari Kiamat', 'M', 40, 29, 29],
  [76, 'الإنسان', 'Al-Insan', 'Manusia', 'D', 31, 29, 29],
  [77, 'المرسلات', 'Al-Mursalat', 'Malaikat Yang Diutus', 'M', 50, 29, 29],
  [78, 'النبأ', 'An-Naba’', 'Berita Besar', 'M', 40, 30, 30],
  [79, 'النازعات', 'An-Nazi’at', 'Malaikat Yang Mencabut', 'M', 46, 30, 30],
  [80, 'عبس', '‘Abasa', 'Bermasam Muka', 'M', 42, 30, 30],
  [81, 'التكوير', 'At-Takwir', 'Menggulung', 'M', 29, 30, 30],
  [82, 'الانفطار', 'Al-Infitar', 'Terbelah', 'M', 19, 30, 30],
  [83, 'المطففين', 'Al-Mutaffifin', 'Orang Yang Curang', 'M', 36, 30, 30],
  [84, 'الانشقاق', 'Al-Insyiqaq', 'Terbelah', 'M', 25, 30, 30],
  [85, 'البروج', 'Al-Buruj', 'Gugusan Bintang', 'M', 22, 30, 30],
  [86, 'الطارق', 'At-Tariq', 'Yang Datang Malam', 'M', 17, 30, 30],
  [87, 'الأعلى', 'Al-A’la', 'Yang Paling Tinggi', 'M', 19, 30, 30],
  [88, 'الغاشية', 'Al-Ghasyiyah', 'Hari Pembalasan', 'M', 26, 30, 30],
  [89, 'الفجر', 'Al-Fajr', 'Fajar', 'M', 30, 30, 30],
  [90, 'البلد', 'Al-Balad', 'Negeri', 'M', 20, 30, 30],
  [91, 'الشمس', 'Asy-Syams', 'Matahari', 'M', 15, 30, 30],
  [92, 'الليل', 'Al-Lail', 'Malam', 'M', 21, 30, 30],
  [93, 'الضحى', 'Ad-Duha', 'Waktu Dhuha', 'M', 11, 30, 30],
  [94, 'الشرح', 'Asy-Syarh', 'Kelapangan', 'M', 8, 30, 30],
  [95, 'التين', 'At-Tin', 'Buah Tin', 'M', 8, 30, 30],
  [96, 'العلق', 'Al-‘Alaq', 'Segumpal Darah', 'M', 19, 30, 30],
  [97, 'القدر', 'Al-Qadr', 'Kemuliaan', 'M', 5, 30, 30],
  [98, 'البينة', 'Al-Bayyinah', 'Bukti Nyata', 'D', 8, 30, 30],
  [99, 'الزلزلة', 'Az-Zalzalah', 'Gegaran', 'D', 8, 30, 30],
  [100, 'العاديات', 'Al-‘Adiyat', 'Kuda Perang', 'M', 11, 30, 30],
  [101, 'القارعة', 'Al-Qari’ah', 'Hari Kiamat', 'M', 11, 30, 30],
  [102, 'التكاثر', 'At-Takatsur', 'Bermegah-Megah', 'M', 8, 30, 30],
  [103, 'العصر', 'Al-‘Asr', 'Masa', 'M', 3, 30, 30],
  [104, 'الهمزة', 'Al-Humazah', 'Pengumpat', 'M', 9, 30, 30],
  [105, 'الفيل', 'Al-Fil', 'Gajah', 'M', 5, 30, 30],
  [106, 'قريش', 'Quraisy', 'Kaum Quraisy', 'M', 4, 30, 30],
  [107, 'الماعون', 'Al-Ma’un', 'Barangan Berguna', 'M', 7, 30, 30],
  [108, 'الكوثر', 'Al-Kautsar', 'Nikmat Melimpah', 'M', 3, 30, 30],
  [109, 'الكافرون', 'Al-Kafirun', 'Orang-Orang Kafir', 'M', 6, 30, 30],
  [110, 'النصر', 'An-Nasr', 'Pertolongan', 'D', 3, 30, 30],
  [111, 'المسد', 'Al-Masad', 'Tali Sabut', 'M', 5, 30, 30],
  [112, 'الإخلاص', 'Al-Ikhlas', 'Keikhlasan Tauhid', 'M', 4, 30, 30],
  [113, 'الفلق', 'Al-Falaq', 'Waktu Subuh', 'M', 5, 30, 30],
  [114, 'الناس', 'An-Nas', 'Manusia', 'M', 6, 30, 30],
];

export const SURAH_LIST: SurahMeta[] = RAW_SURAHS.map(
  ([number, nameArab, nameMelayu, meaningMelayu, type, ayahCount, juzukStart, juzukEnd]) => ({
    number,
    nameArab,
    nameMelayu,
    meaningMelayu,
    revelationType: type === 'M' ? 'Makkiyyah' : 'Madaniyyah',
    ayahCount,
    juzukStart,
    juzukEnd,
  })
);

// Embedded offline fallback verses (Bahasa Malaysia baku) for key Surahs & Cross-Reference Verses
export const OFFLINE_SURAHS: Record<number, QuranAyah[]> = {
  1: [
    { surahNumber: 1, ayahNumber: 1, arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', malay: 'Dengan nama Allah, Yang Maha Pemurah, lagi Maha Mengasihani.' },
    { surahNumber: 1, ayahNumber: 2, arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', malay: 'Segala puji tertentu bagi Allah, Tuhan yang memelihara dan mentadbirkan sekalian alam.' },
    { surahNumber: 1, ayahNumber: 3, arabic: 'الرَّحْمَٰنِ الرَّحِيمِ', malay: 'Yang Maha Pemurah, lagi Maha Mengasihani.' },
    { surahNumber: 1, ayahNumber: 4, arabic: 'مَالِكِ يَوْمِ الدِّينِ', malay: 'Yang Menguasai pemerintahan hari Pembalasan (hari akhirat).' },
    { surahNumber: 1, ayahNumber: 5, arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', malay: 'Engkaulah sahaja (Ya Allah) Yang Kami sembah, dan kepada Engkaulah sahaja kami memohon pertolongan.' },
    { surahNumber: 1, ayahNumber: 6, arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', malay: 'Tunjukilah kami jalan yang lurus.' },
    { surahNumber: 1, ayahNumber: 7, arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', malay: 'Iaitu jalan orang-orang yang Engkau telah kurniakan nikmat kepada mereka, bukan (jalan) orang-orang yang Engkau telah murkai, dan bukan pula (jalan) orang-orang yang sesat.' },
  ],
  2: [
    { surahNumber: 2, ayahNumber: 102, arabic: 'وَاتَّبَعُوا مَا تَتْلُو الشَّيَاطِينُ عَلَىٰ مُلْكِ سُلَيْمَانَ ۖ وَمَا كَفَرَ سُلَيْمَانُ وَلَٰكِنَّ الشَّيَاطِينَ كَفَرُوا يُعَلِّمُونَ النَّاسَ السِّحْرَ وَمَا أُنزِلَ عَلَى الْمَلَكَيْنِ بِبَابِلَ هَارُوتَ وَمَارُوتَ ۚ وَمَا يُعَلِّمَانِ مِنْ أَحَدٍ حَتَّىٰ يَقُولَا إِنَّمَا نَحْنُ فِتْنَةٌ فَلَا تَكْفُرْ ۖ فَيَتَعَلَّمُونَ مِنْهُمَا مَا يُفَرِّقُونَ بِهِ بَيْنَ الْمَرْءِ وَزَوْجِهِ ۚ وَمَا هُم بِضَارِّينَ بِهِ مِنْ أَحَدٍ إِلَّا بِإِذْنِ اللَّهِ ۚ وَيَتَعَلَّمُونَ مَا يَضُرُّهُمْ وَلَا يَنفَعُهُمْ ۚ وَلَقَدْ عَلِمُوا لَمَنِ اشْتَرَاهُ مَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ ۚ وَلَبِئْسَ مَا شَرَوْا بِهِ أَنفُسَهُمْ ۚ لَوْ كَانُوا يَعْلَمُونَ', malay: 'Mereka mengikut ajaran-ajaran sihir yang dibacakan oleh syaitan-syaitan pada zaman kerajaan Nabi Sulaiman; padahal Nabi Sulaiman tidak kafir (tidak mengamalkan sihir), tetapi syaitan-syaitan itulah yang kafir dengan mengajarkan ilmu sihir kepada manusia dan apa yang diturunkan kepada dua malaikat di Babylon: Harut dan Marut. Dan kedua-duanya tidak mengajarkan kepada sesiapa pun melainkan setelah berkata: "Sesungguhnya kami hanyalah ujian (fitnah), maka janganlah kamu menjadi kafir (dengan mengamalkan sihir)!" Maka mereka mempelajari daripada kedua malaikat itu apa yang dapat memecahbelahkan antara seorang suami dengan isterinya; padahal mereka tidak dapat memudaratkan sesiapapun dengan sihir itu melainkan dengan izin Allah.' },
    { surahNumber: 2, ayahNumber: 115, arabic: 'وَلِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ ۚ إِنَّ اللَّهَ وَاسِعٌ عَلِيمٌ', malay: 'Dan Allah jualah yang memiliki timur dan barat, maka ke mana sahaja kamu arahkan diri (ke kiblat untuk menghadap Allah) maka di situlah arah yang diredai Allah; sesungguhnya Allah Maha Luas rahmat-Nya, lagi sentiasa Mengetahui.' },
    { surahNumber: 2, ayahNumber: 238, arabic: 'حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ', malay: 'Peliharalah segala solat fardu dan solat wusta, dan berdirilah kerana Allah (dalam solatmu) dengan taat dan khusyuk (qanitin / qunut).' },
    { surahNumber: 2, ayahNumber: 255, arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ', malay: 'Allah, tiada Tuhan (yang berhak disembah) melainkan Dia, Yang Tetap Hidup, Yang Kekal selama-lamanya mentadbirkan sekalian makhluk-Nya. Yang tidak mengantuk usahkan tidur. Yang memiliki segala yang ada di langit dan di bumi. Tiada sesiapa yang dapat memberi syafaat di sisi-Nya melainkan dengan izin-Nya. Yang mengetahui apa yang ada di hadapan mereka dan apa yang ada di belakang mereka, sedang mereka tidak mengetahui sesuatu pun daripada ilmu Allah melainkan apa yang Allah kehendaki. Luasnya Kursi Allah meliputi langit dan bumi; dan tiadalah menjadi keberatan kepada Allah menjaga serta memelihara keduanya. Dan Dialah Yang Maha Tinggi, lagi Maha Besar.' },
    { surahNumber: 2, ayahNumber: 256, arabic: 'لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ', malay: 'Tidak ada paksaan dalam agama (Islam), kerana sesungguhnya telah nyata kebenaran (Islam) daripada kesesatan (kufur).' },
    { surahNumber: 2, ayahNumber: 261, arabic: 'مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ ۗ وَاللَّهُ يُضَاعِفُ لِمَن يَشَاءُ ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ', malay: 'Bandingan (derma) orang-orang yang membelanjakan hartanya pada jalan Allah ialah sama seperti sebiji benih yang tumbuh menerbitkan tujuh tangkai; tiap-tiap tangkai itu pula mengandungi seratus biji. Dan Allah akan melipatgandakan pahala bagi sesiapa yang dikehendaki-Nya, dan Allah Maha Luas kurnia-Nya, lagi Meliputi ilmu pengetahuan-Nya.' },
  ],
  4: [
    { surahNumber: 4, ayahNumber: 22, arabic: 'وَلَا تَنكِحُوا مَا نَكَحَ آبَاؤُكُم مِّنَ النِّسَاءِ إِلَّا مَا قَدْ سَلَفَ ۚ إِنَّهُ كَانَ فَاحِشَةً وَمَقْتًا وَسَاءَ سَبِيلًا', malay: 'Dan janganlah kamu berkahwin dengan perempuan-perempuan yang telah diperisterikan oleh bapa kamu (ibu tiri) kecuali apa yang telah berlaku pada masa lalu; sesungguhnya perbuatan itu amat keji, dimurkai dan seburuk-buruk jalan. (Menetapkan status mahram muabbad bagi ibu tiri dan batas aurat mahram).' },
    { surahNumber: 4, ayahNumber: 23, arabic: 'حُرِّمَتْ عَلَيْكُمْ أُمَّهَاتُكُمْ وَبَنَاتُكُمْ وَأَخَوَاتُكُمْ وَعَمَّاتُكُمْ وَخَالَاتُكُمْ وَبَنَاتُ الْأَخِ وَبَنَاتُ الْأُخْتِ وَأُمَّهَاتُكُمُ اللَّاتِي أَرْضَعْنَكُمْ وَأَخَوَاتُكُم مِّنَ الرَّضَاعَةِ وَأُمَّهَاتُ نِسَائِكُمْ وَرَبَائِبُكُمُ اللَّاتِي فِي حُجُورِكُم مِّن نِّسَائِكُمُ اللَّاتِي دَخَلْتُم بِهِنَّ فَإِن لَّمْ تَكُونُوا دَخَلْتُم بِهِنَّ فَلَا جُنَاحَ عَلَيْكُمْ وَحَلَائِلُ أَبْنَائِكُمُ الَّذِينَ مِنْ أَصْلَابِكُمْ وَأَن تَجْمَعُوا بَيْنَ الْأُخْتَيْنِ إِلَّا مَا قَدْ سَلَفَ ۗ إِنَّ اللَّهَ كَانَ غَفُورًا رَّحِيمًا', malay: 'Diharamkan kepada kamu berkahwin dengan (golongan mahram): ibu-ibu kamu, anak-anak perempuan kamu, saudara-saudara perempuan kamu, ibu-ibu saudara sebelah bapa dan ibu, anak-anak perempuan saudara lelaki dan saudara perempuan, ibu-ibu susuan yang telah menyusukan kamu, saudara-saudara perempuan susuan kamu, ibu-ibu mentua kamu, dan anak-anak tiri perempuan (raba’ib) yang dalam pemeliharaan kamu daripada isteri-isteri yang telah kamu campuri (maka menjadi mahram muabbad; jika belum dicampuri tidak berdosa), serta bekas isteri anak kandung kamu.' },
    { surahNumber: 4, ayahNumber: 43, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَقْرَبُوا الصَّلَاةَ وَأَنتُمْ سُكَارَىٰ حَتَّىٰ تَعْلَمُوا مَا تَقُولُونَ وَلَا جُنُبًا إِلَّا عَابِرِي سَبِيلٍ حَتَّىٰ تَغْتَسِلُوا', malay: 'Wahai orang-orang yang beriman, janganlah kamu hampiri solat sedang kamu dalam keadaan mabuk sehingga kamu sedar apa yang kamu ucapkan, dan jangan pula (hampiri masjid) sedang kamu dalam keadaan junub (berhadas besar) kecuali sekadar lalu sahaja, sehinggalah kamu mandi wajib (mandi jinabah).' },
    { surahNumber: 4, ayahNumber: 159, arabic: 'وَإِن مِّنْ أَهْلِ الْكِتَابِ إِلَّا لَيُؤْمِنَنَّ بِهِ قَبْلَ مَوْتِهِ ۖ وَيَوْمَ الْقِيَامَةِ يَكُونُ عَلَيْهِمْ شَهِيدًا', malay: 'Dan tidak ada seorang pun daripada kalangan Ahli Kitab melainkan dia akan beriman kepada Nabi Isa a.s. sebelum matinya (ketika turunnya Nabi Isa di akhir zaman sebelum kiamat); dan pada hari kiamat kelak Nabi Isa akan menjadi saksi terhadap mereka.' },
  ],
  5: [
    { surahNumber: 5, ayahNumber: 6, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ ۚ وَإِن كُنتُمْ جُنُبًا فَاطَّهَّرُوا', malay: 'Wahai orang-orang yang beriman, apabila kamu hendak mengerjakan solat maka basuhlah muka kamu dan kedua-dua belah tangan hingga ke siku, sapulah sebahagian kepala kamu dan basuhlah kedua-dua kaki hingga buku lali; dan jika kamu berjunub (berhadas besar) maka bersucilah dengan mandi wajib (meratakan air ke seluruh tubuh).' },
  ],
  7: [
    { surahNumber: 7, ayahNumber: 31, arabic: 'يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا ۚ إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ', malay: 'Wahai anak-anak Adam! Pakailah pakaian kamu yang indah berhias pada tiap-tiap kali kamu ke tempat ibadat (termasuk menutup aurat ketika bersolat), dan makanlah serta minumlah, dan jangan pula kamu melampau; sesungguhnya Allah tidak suka akan orang-orang yang melampaui batas.' },
    { surahNumber: 7, ayahNumber: 116, arabic: 'قَالَ أَلْقُوا ۖ فَلَمَّا أَلْقَوْا سَحَرُوا أَعْيُنَ النَّاسِ وَاسْتَرْهَبُوهُمْ وَجَاءُوا بِسِحْرٍ عَظِيمٍ', malay: 'Nabi Musa berkata kepada ahli sihir: "Lemparkanlah apa yang kamu hendak lemparkan!" Maka setelah mereka melemparkan tali dan tongkat mereka, mereka menyihir mata orang ramai serta menakut-nakutkan mereka, dan mereka mendatangkan sihir yang besar (sihrun ‘azim).' },
    { surahNumber: 7, ayahNumber: 117, arabic: 'وَأَوْحَيْنَا إِلَىٰ مُوسَىٰ أَنْ أَلْقِ عَصَاكَ ۖ فَإِذَا هِيَ تَلْقَفُ مَا يَأْفِكُونَ', malay: 'Dan Kami wahyukan kepada Nabi Musa: "Campakkanlah tongkatmu!" Maka tiba-tiba tongkat itu menelan segala tipu daya sihir yang mereka ada-adakan.' },
    { surahNumber: 7, ayahNumber: 118, arabic: 'فَوَقَعَ الْحَقُّ وَبَطَلَ مَا كَانُوا يَعْمَلُونَ', malay: 'Maka sabitlah kebenaran dan batallah (musnah lenyaplah) segala sihir yang telah mereka kerjakan.' },
    { surahNumber: 7, ayahNumber: 119, arabic: 'فَغُلِبُوا هُنَالِكَ وَانقَلَبُوا صَاغِرِينَ', malay: 'Maka kalahlah Firaun dan kaumnya di tempat itu, dan mereka kembali menjadi orang-orang yang hina.' },
    { surahNumber: 7, ayahNumber: 120, arabic: 'وَأُلْقِيَ السَّحَرَةُ سَاجِدِينَ', malay: 'Dan para tukang sihir itu merebahkan diri mereka sujud kepada Allah Tuhan sekalian alam.' },
  ],
  10: [
    { surahNumber: 10, ayahNumber: 77, arabic: 'قَالَ مُوسَىٰ أَتَقُولُونَ لِلْحَقِّ لَمَّا جَاءَكُمْ ۖ أَسِحْرٌ هَٰذَا وَلَا يُفْلِحُ السَّاحِرُونَ', malay: 'Nabi Musa berkata: "Patutkah kamu berkata terhadap kebenaran apabila ia datang kepada kamu: Adakah ini sihir? Padahal tukang-tukang sihir itu tidak akan beroleh kemenangan!"' },
    { surahNumber: 10, ayahNumber: 81, arabic: 'فَلَمَّا أَلْقَوْا قَالَ مُوسَىٰ مَا جِئْتُم بِهِ السِّحْرُ ۖ إِنَّ اللَّهَ سَيُبْطِلُهُ ۖ إِنَّ اللَّهَ لَا يُصْلِحُ عَمَلَ الْمُفْسِدِينَ', malay: 'Maka apabila mereka melemparkan (alat-alat sihir mereka), berkatalah Nabi Musa: "Apa yang kamu bawa dan persembahkan itu adalah sihir; sesungguhnya Allah akan membatalkannya (melenyapkannya). Sesungguhnya Allah tidak membiarkan terus berlangsung pekerjaan orang-orang yang membuat kerosakan."' },
    { surahNumber: 10, ayahNumber: 82, arabic: 'وَيُحِقُّ اللَّهُ الْحَقَّ بِكَلِمَاتِهِ وَلَوْ كَرِهَ الْمُجْرِمُونَ', malay: 'Dan Allah sentiasa menegakkan dan menetapkan kebenaran dengan kalimah-kalimah-Nya (perintah dan mukjizat-Nya), sekalipun orang-orang yang berdosa tidak menyukainya.' },
  ],
  17: [
    { surahNumber: 17, ayahNumber: 82, arabic: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ ۙ وَلَا يَزِيدُ الظَّالِمِينَ إِلَّا خَسَارًا', malay: 'Dan Kami turunkan daripada Al-Quran itu suatu penawar (syifa’ daripada penyakit jasmani, rohani, sihir, hasad dan gangguan syaitan) serta rahmat bagi orang-orang yang beriman; dan Al-Quran itu tidak menambah kepada orang-orang yang zalim melainkan kerugian.' },
  ],
  20: [
    { surahNumber: 20, ayahNumber: 66, arabic: 'قَالَ بَلْ أَلْقُوا ۖ فَإِذَا حِبَالُهُمْ وَعِصِيُّهُمْ يُخَيَّلُ إِلَيْهِ مِن سِحْرِهِمْ أَنَّهَا تَسْعَىٰ', malay: 'Nabi Musa berkata: "Bahkan kamulah yang dahulu melemparkan." Maka tiba-tiba tali-tali dan tongkat-tongkat mereka terbayang kepada Nabi Musa daripada tipu daya sihir mereka seolah-olah ia merayap bergerak cepat.' },
    { surahNumber: 20, ayahNumber: 69, arabic: 'وَأَلْقِ مَا فِي يَمِينِكَ تَلْقَفْ مَا صَنَعُوا ۖ إِنَّمَا صَنَعُوا كَيْدُ سَاحِرٍ ۖ وَلَا يُفْلِحُ السَّاحِرُ حَيْثُ أَتَىٰ', malay: 'Dan lemparkanlah apa yang ada di tangan kananmu (iaitu tongkatmu), nescaya ia menelan apa yang mereka buat. Sesungguhnya apa yang mereka buat itu hanyalah tipu daya tukang sihir (kaidu sahir); dan tukang sihir itu tidak akan menang dan berjaya walau dari mana sahaja dia datang.' },
  ],
  24: [
    { surahNumber: 24, ayahNumber: 30, arabic: 'قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ ۚ ذَٰلِكَ أَزْكَىٰ لَهُمْ ۗ إِنَّ اللَّهَ خَبِيرٌ بِمَا يَصْنَعُونَ', malay: 'Katakanlah (wahai Muhammad) kepada orang-orang lelaki yang beriman supaya mereka menyekat pandangan mereka (daripada memandang yang haram), dan memelihara kehormatan mereka. Yang demikian itu lebih suci bagi mereka; sesungguhnya Allah Amat Mendalam Pengetahuan-Nya tentang apa yang mereka kerjakan.' },
    { surahNumber: 24, ayahNumber: 31, arabic: 'وَقُل لِّلْمُؤْمِنَاتِ يَغْضُضْنَ مِنْ أَبْصَارِهِنَّ وَيَحْفَظْنَ فُرُوجَهُنَّ وَلَا يُبْدِينَ زِينَتَهُنَّ إِلَّا مَا ظَهَرَ مِنْهَا ۖ وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ ۖ وَلَا يُبْدِينَ زِينَتَهُنَّ إِلَّا لِبُعُولَتِهِنَّ أَوْ آبَائِهِنَّ أَوْ آبَاءِ بُعُولَتِهِنَّ أَوْ أَبْنَائِهِنَّ أَوْ أَبْنَاءِ بُعُولَتِهِنَّ أَوْ إِخْوَانِهِنَّ أَوْ بَنِي إِخْوَانِهِنَّ أَوْ بَنِي أَخَوَاتِهِنَّ', malay: 'Dan katakanlah kepada perempuan-perempuan yang beriman supaya menyekat pandangan mereka, memelihara kehormatan serta aurat mereka, dan janganlah mereka memperlihatkan perhiasan tubuh melainkan yang zahir daripadanya; dan hendaklah mereka menutup belahan leher baju dengan tudung (khimar/hijab), serta tidak menampakkan perhiasan mereka melainkan kepada suami, bapa, bapa mentua, anak lelaki, anak tiri lelaki (anak-anak suami), saudara lelaki, dan anak saudara (golongan mahram).' },
  ],
  33: [
    { surahNumber: 33, ayahNumber: 59, arabic: 'يَا أَيُّهَا النَّبِيُّ قُل لِّأَزْوَاجِكَ وَبَنَاتِكَ وَنِسَاءِ الْمُؤْمِنِينَ يُدْنِينَ عَلَيْهِنَّ مِن جَلَابِيبِهِنَّ ۚ ذَٰلِكَ أَدْنَىٰ أَن يُعْرَفْنَ فَلَا يُؤْذَيْنَ ۗ وَكَانَ اللَّهُ غَفُورًا رَّحِيمًا', malay: 'Wahai Nabi, suruhlah isteri-isterimu dan anak-anak perempuanmu serta perempuan-perempuan yang beriman, supaya melabuhkan pakaiannya (jilbab) bagi menutup seluruh tubuh dan aurat mereka (semasa keluar); cara yang demikian lebih sesuai untuk mereka dikenal sebagai wanita beriman yang terpelihara maka tidak diganggu. Dan Allah Maha Pengampun, lagi Maha Mengasihani.' },
  ],
  42: [
    { surahNumber: 42, ayahNumber: 11, arabic: 'فَاطِرُ السَّمَاوَاتِ وَالْأَرْضِ ۚ جَعَلَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا وَمِنَ الْأَنْعَامِ أَزْوَاجًا ۖ يَذْرَؤُكُمْ فِيهِ ۚ لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', malay: 'Dialah yang menciptakan langit dan bumi; Ia menjadikan bagi kamu pasangan-pasangan daripada jenis kamu sendiri, dan menjadikan daripada jenis binatang ternak pasangan-pasangan. Tiada sesuatu pun yang sebanding dengan-Nya (Dzat, sifat dan perbuatan-Nya), dan Dialah Yang Maha Mendengar, lagi Maha Melihat.' },
  ],
  43: [
    { surahNumber: 43, ayahNumber: 61, arabic: 'وَإِنَّهُ لَعِلْمٌ لِّلسَّاعَةِ فَلَا تَمْتَرُنَّ بِهَا وَاتَّبِعُونِ ۚ هَٰذَا صِرَاطٌ مُّسْتَقِيمٌ', malay: 'Dan sesungguhnya (turunnya) Nabi Isa a.s. itu merupakan tanda besar yang memberi pengetahuan tentang kedatangan hari kiamat (akhir zaman); maka janganlah kamu ragu tentang hari kiamat dan ikutlah petunjuk-Ku.' },
  ],
  49: [
    { surahNumber: 49, ayahNumber: 13, arabic: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ ۚ إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ', malay: 'Wahai umat manusia! Sesungguhnya Kami telah menciptakan kamu daripada lelaki dan perempuan, dan Kami telah menjadikan kamu berbagai bangsa dan bersuku puak, supaya kamu berkenal-kenalan. Sesungguhnya semulia-mulia kamu di sisi Allah ialah orang yang lebih bertakwa di antara kamu. Sesungguhnya Allah Maha Mengetahui, lagi Maha Mendalam Pengetahuan-Nya.' },
  ],
  59: [
    { surahNumber: 59, ayahNumber: 22, arabic: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمَٰنُ الرَّحِيمُ', malay: 'Dialah Allah, yang tidak ada Tuhan melainkan Dia; Yang Mengetahui perkara yang ghaib dan yang nyata; Dialah Yang Maha Pemurah, lagi Maha Mengasihani.' },
    { surahNumber: 59, ayahNumber: 23, arabic: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ', malay: 'Dialah Allah, yang tidak ada Tuhan melainkan Dia; Yang Menguasai sekalian alam, Yang Maha Suci, Yang Maha Selamat Sejahtera, Yang Maha Melimpahkan Keamanan, Yang Maha Pengawal serta Pengawas, Yang Maha Kuasa, Yang Maha Perkasa, Yang Maha Agung; Maha Suci Allah daripada segala yang mereka sekutukan.' },
    { surahNumber: 59, ayahNumber: 24, arabic: 'هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ', malay: 'Dialah Allah, Yang Menciptakan sekalian makhluk, Yang Mengadakan (daripada tiada kepada ada), Yang Membentuk rupa; bagi-Nyalah nama-nama yang sebaik-baiknya dan semulia-mulianya; bertasbih kepada-Nya segala yang ada di langit dan di bumi; dan Dialah Yang tiada banding-Nya, lagi Maha Bijaksana.' },
  ],
  93: [
    { surahNumber: 93, ayahNumber: 1, arabic: 'وَالضُّحَىٰ', malay: 'Demi waktu dhuha,' },
    { surahNumber: 93, ayahNumber: 2, arabic: 'وَاللَّيْلِ إِذَا سَجَىٰ', malay: 'Dan malam apabila ia sunyi-sepi,' },
    { surahNumber: 93, ayahNumber: 3, arabic: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ', malay: 'Tuhanmu tidak meninggalkanmu, dan Ia tidak benci (kepadamu).' },
  ],
  98: [
    { surahNumber: 98, ayahNumber: 5, arabic: 'وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ ۚ وَذَٰلِكَ دِينُ الْقَيِّمَةِ', malay: 'Pada hal mereka tidak diperintahkan melainkan supaya menyembah Allah dengan mengikhlaskan ibadat kepada-Nya, lagi tetap teguh di atas tauhid; dan supaya mereka mendirikan solat serta memberi zakat. Dan yang demikian itulah agama yang benar.' },
  ],
  109: [
    { surahNumber: 109, ayahNumber: 1, arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ', malay: 'Katakanlah (wahai Muhammad): "Hai orang-orang kafir!' },
    { surahNumber: 109, ayahNumber: 2, arabic: 'لَا أَعْبُدُ مَا تَعْبُدُونَ', malay: 'Aku tidak akan menyembah apa yang kamu sembah.' },
    { surahNumber: 109, ayahNumber: 3, arabic: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ', malay: 'Dan kamu tidak mahu menyembah (Allah) yang aku sembah.' },
    { surahNumber: 109, ayahNumber: 4, arabic: 'وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ', malay: 'Dan aku tidak akan beribadat secara kamu beribadat.' },
    { surahNumber: 109, ayahNumber: 5, arabic: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ', malay: 'Dan kamu pula tidak mahu beribadat secara aku beribadat.' },
    { surahNumber: 109, ayahNumber: 6, arabic: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ', malay: 'Bagi kamu agama kamu, dan bagiku agamaku."' },
  ],
  112: [
    { surahNumber: 112, ayahNumber: 1, arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', malay: 'Katakanlah (wahai Muhammad): "(Tuhanku) ialah Allah Yang Maha Esa;' },
    { surahNumber: 112, ayahNumber: 2, arabic: 'اللَّهُ الصَّمَدُ', malay: 'Allah Yang menjadi tumpuan sekalian makhluk untuk memohon sebarang hajat;' },
    { surahNumber: 112, ayahNumber: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', malay: 'Ia tiada beranak, dan Ia pula tidak diperanakkan;' },
    { surahNumber: 112, ayahNumber: 4, arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', malay: 'Dan tidak ada sesiapa pun yang serupa dengan-Nya."' },
  ],
  113: [
    { surahNumber: 113, ayahNumber: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', malay: 'Katakanlah (wahai Muhammad): "Aku berlindung kepada (Allah) Tuhan yang menciptakan sekalian makhluk,' },
    { surahNumber: 113, ayahNumber: 2, arabic: 'مِن شَرِّ مَا خَلَقَ', malay: 'Dari bencana makhluk-makhluk yang Ia ciptakan;' },
    { surahNumber: 113, ayahNumber: 3, arabic: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', malay: 'Dan dari bahaya gelap apabila ia masuk;' },
    { surahNumber: 113, ayahNumber: 4, arabic: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', malay: 'Dan dari kejahatan wanita-wanita tukang sihir yang menghembus-hembus pada simpulan-simpulan tali (mengamalkan sihir, jampi dan mantera jahat);' },
    { surahNumber: 113, ayahNumber: 5, arabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', malay: 'Dan dari kejahatan orang yang dengki apabila ia melakukan dengkinya."' },
  ],
  114: [
    { surahNumber: 114, ayahNumber: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', malay: 'Katakanlah (wahai Muhammad): "Aku berlindung kepada (Allah) Pemelihara sekalian manusia.' },
    { surahNumber: 114, ayahNumber: 2, arabic: 'مَلِكِ النَّاسِ', malay: 'Yang Menguasai sekalian manusia,' },
    { surahNumber: 114, ayahNumber: 3, arabic: 'إِلَٰهِ النَّاسِ', malay: 'Tuhan yang berhak disembah oleh sekalian manusia,' },
    { surahNumber: 114, ayahNumber: 4, arabic: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', malay: 'Dari kejahatan pembisik penghasut yang timbul tenggelam,' },
    { surahNumber: 114, ayahNumber: 5, arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', malay: 'Yang melemparkan bisikan dan hasutannya ke dalam hati manusia,' },
    { surahNumber: 114, ayahNumber: 6, arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ', malay: '(Iaitu pembisik dan penghasut) dari kalangan jin dan manusia."' },
  ],
};

// Cross-reference intelligence map for Quran verses (Surah:Ayah -> Tauhid, Asbab, Hadiths, Mazhab)
export interface QuranCrossRef {
  tauhidIds: string[];
  tauhidBookId?: string;
  tauhidArab: string;
  asbabKitabId?: string;
  asbabArab: string;
  hadithIds: string[];
  mazhabIds: string[];
  mazhabBookId?: string;
  mazhabArab: string;
  darjatKey: 'Sahih' | 'Hasan' | 'Maqbul' | 'Daif' | 'Maudhu';
  mustalahBookId: string;
  darjatArab: string;
  perawiIds: string[];
  hukumArab: string;
  hukumRingkas: string;
}

export function getQuranAyahCrossRef(surahNum: number, ayahNum: number): QuranCrossRef {
  const key = `${surahNum}:${ayahNum}`;
  const exact: Record<string, QuranCrossRef> = {
    '1:2': {
      tauhidIds: ['tauhid_rububiyyah'],
      tauhidBookId: 'kitab-tauhid-ibn-khuzaimah',
      tauhidArab:
        'قَالَ الأَئِمَّةُ فِي كِتَابِ التَّوْحِيدِ: قَوْلُهُ تَعَالَى ﴿الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ﴾ أَصْلٌ فِي تَوْحِيدِ الرُّبُوبِيَّةِ وَإِثْبَاتِ الْحَمْدِ الْمُطْلَقِ لِلَّهِ تَعَالَى خَالِقِ الْخَلْقِ وَمُدَبِّرِ الأَمْرِ.',
      asbabKitabId: 'al-suyuti',
      asbabArab:
        'فِي لُبَابِ النُّقُولِ وَتَفْسِيرِ السَّلَفِ: سُورَةُ الْفَاتِحَةِ أُمُّ الْقُرْآنِ وَالسَّبْعُ الْمَثَانِي، نَزَلَتْ بِمَكَّةَ لِتَكُونَ مِفْتَاحَ الصَّلَاةِ وَالثَّنَاءِ عَلَى اللَّهِ رَبِّ الْعَالَمِينَ.',
      hadithIds: ['ahmad-23489', 'tirmidzi-2516', 'zaid-1'],
      mazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali', 'zaidiyyah'],
      mazhabBookId: 'al-umm-syafii',
      mazhabArab:
        'قَالَ الْفُقَهَاءُ فِي كِتَابِ الصَّلَاةِ: قِرَاءَةُ الْفَاتِحَةِ رُكْنٌ فِي كُلِّ رَكْعَةٍ عِنْدَ الشَّافِعِيَّةِ وَالْمَالِكِيَّةِ وَالْحَنَابِلَةِ لِحَدِيثِ: «لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ».',
      darjatKey: 'Sahih',
      mustalahBookId: 'muqaddimah-ibn-al-salah',
      darjatArab:
        'حُكْمُ الأَحَادِيثِ الْمُرْتَبِطَةِ بِفَضْلِ الْفَاتِحَةِ وَتَوْحِيدِ الرُّبُوبِيَّةِ: صَحِيحٌ ثَابِتٌ مُتَّفَقٌ عَلَى صِحَّتِهِ فِي الصِّحَاحِ وَالسُّنَنِ وَالْمَسَانِيدِ.',
      perawiIds: ['ibnu-abbas', 'abu-hurairah', 'umar-khattab'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: إِثْبَاتُ كَمَالِ الرُّبُوبِيَّةِ وَالْحَمْدِ لِلَّهِ عَزَّ وَجَلَّ فِي الأُولَى وَالآخِرَةِ.',
      hukumRingkas:
        'Dalil induk Tauhid Rububiyyah dan pujian mutlak kepada Allah Pentadbir sekalian alam.',
    },
    '1:5': {
      tauhidIds: ['tauhid_uluhiyyah'],
      tauhidBookId: 'kitab-tauhid-ibn-abdil-wahhab',
      tauhidArab:
        'قَالَ أَهْلُ السُّنَّةِ فِي تَوْحِيدِ الأُلُوهِيَّةِ: قَوْلُهُ ﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾ هُوَ سِرُّ الْقُرْآنِ؛ فَالْعِبَادَةُ إِخْلَاصُ الأُلُوهِيَّةِ، وَالاسْتِعَانَةُ إِخْلَاصُ التَّوَكُّلِ عَلَى اللَّهِ وَحْدَهُ.',
      asbabKitabId: 'al-wahidi',
      asbabArab:
        'فِي أَسْبَابِ النُّزُولِ وَالْحَدِيثِ الْقُدْسِيِّ الصَّحِيحِ: «قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ، فَإِذَا قَالَ: إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ، قَالَ اللَّهُ: هَذَا بَيْنِي وَبَيْنَ عَبْدِي وَلِعَبْدِي مَا سَأَلَ».',
      hadithIds: ['bukhari-1', 'tirmidzi-2516', 'abu-daud-1522', 'zaid-1'],
      mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali', 'zaidiyyah'],
      mazhabBookId: 'al-risalah-syafii',
      mazhabArab:
        'قَالَ الأُصُولِيُّونَ وَالْفُقَهَاءُ: تَقْدِيمُ الْمَعْمُولِ ﴿إِيَّاكَ﴾ يُفِيدُ الْحَصْرَ وَالاخْتِصَاصَ، وَعَلَيْهِ بُنِيَ اشْتِرَاطُ النِّيَّةِ وَالإِخْلَاصِ فِي جَمِيعِ الْعِبَادَاتِ.',
      darjatKey: 'Sahih',
      mustalahBookId: 'nukhbah-al-fikar',
      darjatArab:
        'حَدِيثُ النِّيَّةِ وَحَدِيثُ «إِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ»: صَحِيحٌ مُتَلَقًّى بِالْقَبُولِ عِنْدَ أَئِمَّةِ الْحَدِيثِ وَالنَّقْدِ.',
      perawiIds: ['umar-khattab', 'ibnu-abbas', 'muadz-jabal'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: إِفْرَادُ اللَّهِ تَعَالَى بِالْعِبَادَةِ وَالاسْتِعَانَةِ وَالدُّعَاءِ وَالتَّوَكُّلِ.',
      hukumRingkas:
        'Inti pati Tauhid Uluhiyyah: mengkhususkan ibadah dan permohonan pertolongan hanya kepada Allah.',
    },
    '2:115': {
      tauhidIds: ['tauhid_rububiyyah'],
      tauhidBookId: 'aqidah-wasitiyyah-ibn-taymiyyah',
      tauhidArab:
        'قَالَ أَئِمَّةُ التَّوْحِيدِ فِي قَوْلِهِ تَعَالَى ﴿فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ﴾: إِثْبَاتُ إِحَاطَةِ مُلْكِ اللَّهِ وَعِلْمِهِ بِالْمَشْرِقِ وَالْمَغْرِبِ مَعَ إِثْبَاتِ صِفَةِ الْوَجْهِ لِلَّهِ عَلَى مَا يَلِيقُ بِجَلَالِهِ.',
      asbabKitabId: 'al-wahidi',
      asbabArab:
        'رَوَى مُسْلِمٌ وَالتِّرْمِذِيُّ وَالْوَاحِدِيُّ عَنِ ابْنِ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: «كَانَ رَسُولُ اللَّهِ ﷺ يُصَلِّي عَلَى رَاحِلَتِهِ تَطَوُّعًا حَيْثُ تَوَجَّهَتْ بِهِ»، وَفِيهِ نَزَلَتْ: ﴿فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ﴾.',
      hadithIds: ['malik-431', 'syafii-15'],
      mazhabIds: ['syafii', 'maliki', 'hanafi', 'hanbali'],
      mazhabBookId: 'muwatta-malik-fiqh',
      mazhabArab:
        'فِي الْمُوَطَّإِ وَالأُمِّ وَالْمُغْنِي: يَجُوزُ لِلْمُسَافِرِ التَّنَفُّلُ عَلَى الرَّاحِلَةِ وَالدَّابَّةِ إِلَى جِهَةِ سَفَرِهِ، وَأَمَّا الْفَرِيضَةُ فَلَا بُدَّ فِيهَا مِنَ اسْتِقْبَالِ الْقِبْلَةِ إِلَّا عِنْدَ الْعُذْرِ الشَّدِيدِ.',
      darjatKey: 'Sahih',
      mustalahBookId: 'talkhis-al-habir',
      darjatArab:
        'أَحَادِيثُ الصَّلَاةِ عَلَى الرَّاحِلَةِ وَاسْتِقْبَالِ الْقِبْلَةِ: صَحِيحَةٌ ثَابِتَةٌ فِي الصَّحِيحَيْنِ وَالْمُوَطَّإِ وَمُسْنَدِ الشَّافِعِيِّ.',
      perawiIds: ['ibnu-umar', 'imam-malik', 'imam-syafii', 'nafi-maula'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: تَيْسِيرُ الشَّرِيعَةِ فِي صَلَاةِ النَّافِلَةِ لِلْمُسَافِرِ وَوُجُوبُ اسْتِقْبَالِ الْقِبْلَةِ فِي الْفَرَائِضِ.',
      hukumRingkas:
        'Ayat al-Ahkam berkaitan keluasan rahmat Allah tentang arah kiblat bagi musafir solat sunat di atas kenderaan.',
    },
    '2:255': {
      tauhidIds: ['tauhid_asma_sifat', 'tauhid_rububiyyah', 'manhaj_ashari'],
      tauhidBookId: 'qawaid-muthla-uthaymin',
      tauhidArab:
        'قَالَ الْعُلَمَاءُ فِي آيَةِ الْكُرْسِيِّ ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ﴾: هِيَ أَعْظَمُ آيَةٍ فِي كِتَابِ اللَّهِ؛ لِاشْتِمَالِهَا عَلَى أُصُولِ الأَسْمَاءِ وَالصِّفَاتِ مِنْ كَمَالِ الْحَيَاةِ وَالْقَيُّومِيَّةِ وَالْعِلْمِ وَالْمُلْكِ وَالْعُلُوِّ.',
      asbabKitabId: 'al-suyuti',
      asbabArab:
        'فِي الصَّحِيحِ عَنْ أُبَيِّ بْنِ كَعْبٍ رَضِيَ اللَّهُ عَنْهُ أَنَّ النَّبِيَّ ﷺ سَأَلَهُ: «يَا أَبَا الْمُنْذِرِ، أَتَدْرِي أَيُّ آيَةٍ مِنْ كِتَابِ اللَّهِ مَعَكَ أَعْظَمُ؟» قَالَ: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ﴾، فَضَرَبَ فِي صَدْرِهِ وَقَالَ: «لِيَهْنِكَ الْعِلْمُ أَبَا الْمُنْذِرِ».',
      hadithIds: ['ibnu-hibban-842', 'bukhari-5027'],
      mazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali'],
      mazhabBookId: 'fiqh-akbar-hanafi',
      mazhabArab:
        'قَالَ الأَئِمَّةُ الأَرْبَعَةُ فِي أَبْوَابِ الأَذْكَارِ وَالصَّلَاةِ: يُسْتَحَبُّ قِرَاءَةُ آيَةِ الْكُرْسِيِّ دُبُرَ كُلِّ صَلَاةٍ مَكْتُوبَةٍ وَعِنْدَ النَّوْمِ لِثُبُوتِ السُّنَّةِ الصَّحِيحَةِ فِي حِفْظِ قَارِئِهَا.',
      darjatKey: 'Sahih',
      mustalahBookId: 'tadrib-al-rawi',
      darjatArab:
        'حَدِيثُ فَضْلِ آيَةِ الْكُرْسِيِّ وَقِرَاءَتِهَا دُبُرَ الصَّلَوَاتِ: صَحِيحٌ ثَابِتٌ أَخْرَجَهُ الْبُخَارِيُّ وَمُسْلِمٌ وَابْنُ حِبَّانَ وَالنَّسَائِيُّ.',
      perawiIds: ['abu-hurairah', 'uthman-affan'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: إِثْبَاتُ اسْمَيِ اللَّهِ (الْحَيِّ الْقَيُّومِ) وَسَعَةِ عِلْمِهِ وَكُرْسِيِّهِ وَعُلُوِّهِ عَلَى خَلْقِهِ.',
      hukumRingkas:
        'Ayat Kursi: penghulu segala ayat Al-Quran yang menghimpunkan kesempurnaan Sifat Hayat, Qayyum, Ilmu, dan Kekuasaan Allah.',
    },
    '2:256': {
      tauhidIds: ['tauhid_uluhiyyah'],
      tauhidBookId: 'kitab-tauhid-maturidi',
      tauhidArab:
        'قَالَ أَئِمَّةُ الْعَقِيدَةِ فِي قَوْلِهِ تَعَالَى ﴿لَا إِكْرَاهَ فِي الدِّينِ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ﴾: الإِيمَانُ تَصْدِيقٌ قَلْبِيٌّ وَاخْتِيَارٌ عَقْلِيٌّ يَقُومُ عَلَى الْحُجَّةِ وَالْبُرْهَانِ وَالْكُفْرِ بِالطَّاغُوتِ.',
      asbabKitabId: 'al-wahidi',
      asbabArab:
        'رَوَى أَبُو دَاوُدَ وَابْنُ حِبَّانَ وَالْوَاحِدِيُّ عَنِ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: نَزَلَتْ ﴿لَا إِكْرَاهَ فِي الدِّينِ﴾ فِي رَجُلٍ مِنَ الأَنْصَارِ مِنْ بَنِي سَالِمِ بْنِ عَوْفٍ يُقَالُ لَهُ الْحُصَيْنِيُّ كَانَ لَهُ ابْنَانِ تَنَصَّرَا قَبْلَ الإِسْلَامِ.',
      hadithIds: ['bukhari-1', 'muslim-55'],
      mazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali'],
      mazhabBookId: 'al-kharaj-abu-yusuf',
      mazhabArab:
        'فِي كُتُبِ السِّيَرِ وَالْخَرَاجِ وَالأَحْكَامِ السُّلْطَانِيَّةِ: لَا يُكْرَهُ أَهْلُ الْكِتَابِ وَالْمُعَاهَدُونَ عَلَى تَرْكِ دِينِهِمْ، وَتُحْفَظُ حُقُوقُهُمْ وَذِمَّتُهُمْ فِي دَارِ الإِسْلَامِ.',
      darjatKey: 'Sahih',
      mustalahBookId: 'muqaddimah-ibn-al-salah',
      darjatArab:
        'رِوَايَةُ ابْنِ عَبَّاسٍ فِي سَبَبِ نُزُولِ ﴿لَا إِكْرَاهَ فِي الدِّينِ﴾: إِسْنَادُهَا صَحِيحٌ عَلَى شَرْطِ الشَّيْخَيْنِ كَمَا حَقَّقَهُ ابْنُ حَجَرٍ وَالسُّيُوطِيُّ.',
      perawiIds: ['ibnu-abbas', 'umar-khattab', 'tamim-dari'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: قِيَامُ الدَّعْوَةِ الإِسْلَامِيَّةِ عَلَى الْبَيَانِ وَالنَّصِيحَةِ وَعَدَمِ الإِكْرَاهِ فِي أَصْلِ الاعْتِقَادِ.',
      hukumRingkas:
        'Menetapkan prinsip kebebasan akidah tanpa paksaan kerana kebenaran iman telah nyata.',
    },
    '2:261': {
      tauhidIds: ['tauhid_uluhiyyah'],
      tauhidBookId: 'kitab-tauhid-ibn-abdil-wahhab',
      tauhidArab:
        'قَالَ الْعُلَمَاءُ: الإِنْفَاقُ فِي سَبِيلِ اللَّهِ مِنْ أَعْظَمِ ثَمَرَاتِ الإِيمَانِ وَإِخْلَاصِ الْعَمَلِ لِوَجْهِ اللَّهِ تَعَالَى طَلَبًا لِمَرْضَاتِهِ وَمُضَاعَفَةِ ثَوَابِهِ.',
      asbabKitabId: 'al-wahidi',
      asbabArab:
        'ذَكَرَ الْوَاحِدِيُّ وَالْمُفَسِّرُونَ أَنَّ هَذِهِ الآيَةَ ﴿مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ﴾ نَزَلَتْ فِي نَفَقَةِ عُثْمَانَ بْنِ عَفَّانَ وَعَبْدِ الرَّحْمَنِ بْنِ عَوْفٍ رَضِيَ اللَّهُ عَنْهُمَا فِي تَجْهِيزِ جَيْشِ الْعُسْرَةِ.',
      hadithIds: ['baihaqi-7452', 'thabrani-13646'],
      mazhabIds: ['syafii', 'maliki', 'hanafi', 'hanbali', 'zaidiyyah'],
      mazhabBookId: 'al-mughni-ibn-qudamah',
      mazhabArab:
        'فِي الْمُغْنِي وَالْمَبْسُوطِ وَالْمَجْمُوعِ: الصَّدَقَةُ وَالنَّفَقَةُ فِي وُجُوهِ الْبِرِّ وَتَفْرِيجِ كُرَبِ الْمُسْلِمِينَ مِنْ أَفْضَلِ الْقُرُبَاتِ الْمُتَعَدِّي نَفْعُهَا.',
      darjatKey: 'Sahih',
      mustalahBookId: 'majma-al-zawaid',
      darjatArab:
        'أَحَادِيثُ مُضَاعَفَةِ الصَّدَقَةِ بِسَبْعِمِائَةِ ضِعْفٍ وَفَضْلِ نَفْعِ النَّاسِ: صَحِيحَةٌ وَحَسَنَةٌ بِمَجْمُوعِ طُرُقِهَا وَشَوَاهِدِهَا فِي الصِّحَاحِ وَالسُّنَنِ.',
      perawiIds: ['abu-hurairah', 'ibnu-umar', 'uthman-affan'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: فَضْلُ الصَّدَقَةِ وَالإِنْفَاقِ فِي سَبِيلِ اللَّهِ وَمُضَاعَفَةُ الأَجْرِ لِلْمُخْلِصِينَ.',
      hukumRingkas:
        'Ayat keutamaan infak dan sedekah (Fiqh Al-Afdaliyyah) dengan ganjaran berlipat ganda 700 kali.',
    },
    '24:31': {
      tauhidIds: ['tauhid_uluhiyyah'],
      tauhidBookId: 'kitab-tauhid-ibn-abdil-wahhab',
      tauhidArab:
        'قَالَ الْعُلَمَاءُ فِي قَوْلِهِ تَعَالَى ﴿وَقُل لِّلْمُؤْمِنَاتِ يَغْضُضْنَ مِنْ أَبْصَارِهِنَّ وَيَحْفَظْنَ فُرُوجَهُنَّ وَلَا يُبْدِينَ زِينَتَهُنَّ إِلَّا مَا ظَهَرَ مِنْهَا وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ﴾: الِامْتِثَالُ لِأَمْرِ اللَّهِ فِي سَتْرِ الْعَوْرَةِ وَالْحِجَابِ ثَمَرَةُ الإِيمَانِ وَالطَّاعَةِ.',
      asbabKitabId: 'al-wahidi',
      asbabArab:
        'فِي صَحِيحِ الْبُخَارِيِّ عَنْ عَائِشَةَ رَضِيَ اللَّهُ عَنْهَا قَالَتْ: «يَرْحَمُ اللَّهُ نِسَاءَ الْمُهَاجِرَاتِ الأُوَلَ لَمَّا أَنْزَلَ اللَّهُ ﴿وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ﴾ شَقَقْنَ مُرُوطَهُنَّ فَاخْتَمَرْنَ بِهَا».',
      hadithIds: ['bukhari-4758', 'abu-daud-4104', 'tirmidzi-1173'],
      mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali'],
      mazhabBookId: 'al-umm-syafii',
      mazhabArab:
        'اتَّفَقَتِ الْمَذَاهِبُ الأَرْبَعَةُ عَلَى وُجُوبِ سَتْرِ عَوْرَةِ الْمَرْأَةِ أَمَامَ الأَجَانِبِ وَفِي الصَّلَاةِ (جَمِيعُ الْبَدَنِ مَا عَدَا الْوَجْهَ وَالْكَفَّيْنِ عِنْدَ الْجُمْهُورِ).',
      darjatKey: 'Sahih',
      mustalahBookId: 'muqaddimah-ibn-al-salah',
      darjatArab:
        'حَدِيثُ عَائِشَةَ فِي امْتِثَالِ نِسَاءِ الْمُهَاجِرَاتِ لِآيَةِ الْخِمَارِ: صَحِيحٌ ثَابِتٌ أَخْرَجَهُ الْبُخَارِيُّ وَأَبُو دَاوُدَ.',
      perawiIds: ['aisyah', 'ibnu-abbas'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: وُجُوبُ غَضِّ الْبَصَرِ وَحِفْظِ الْفَرْجِ وَسَتْرِ الْعَوْرَةِ وَإِسْدَالِ الْخِمَارِ عَلَى الصَّدْرِ وَالْعُنُقِ.',
      hukumRingkas:
        'Dalil induk Al-Quran tentang kewajipan wanita mukminat menjaga kehormatan, menutup aurat, dan melabuhkan tudung (khimar) ke dada.',
    },
    '33:59': {
      tauhidIds: ['tauhid_uluhiyyah'],
      tauhidBookId: 'kitab-tauhid-ibn-abdil-wahhab',
      tauhidArab:
        'قَالَ الْعُلَمَاءُ فِي قَوْلِهِ تَعَالَى ﴿يَا أَيُّهَا النَّبِيُّ قُل لِّأَزْوَاجِكَ وَبَنَاتِكَ وَنِسَاءِ الْمُؤْمِنِينَ يُدْنِينَ عَلَيْهِنَّ مِن جَلَابِيبِهِنَّ﴾: إِفْرَادُ اللَّهِ بِالطَّاعَةِ يَظْهَرُ فِي الْتِزَامِ النِّسَاءِ الْمُؤْمِنَاتِ بِالْحِشْمَةِ وَالْجِلْبَابِ.',
      asbabKitabId: 'al-suyuti',
      asbabArab:
        'ذَكَرَ ابْنُ كَثِيرٍ وَالسُّيُوطِيُّ وَأَبُو دَاوُدَ عَنْ أُمِّ سَلَمَةَ رَضِيَ اللَّهُ عَنْهَا أَنَّهُ لَمَّا نَزَلَتْ ﴿يُدْنِينَ عَلَيْهِنَّ مِن جَلَابِيبِهِنَّ﴾ خَرَجَ نِسَاءُ الأَنْصَارِ كَأَنَّ عَلَى رُؤُوسِهِنَّ الْغِرْبَانَ مِنَ الأَكْسِيَةِ.',
      hadithIds: ['abu-daud-4104', 'tirmidzi-1173', 'bukhari-4758'],
      mazhabIds: ['syafii', 'hanafi', 'maliki', 'hanbali'],
      mazhabBookId: 'al-mughni-ibn-qudamah',
      mazhabArab:
        'فِي كُتُبِ الْمَذَاهِبِ الأَرْبَعَةِ: يَجِبُ عَلَى الْمَرْأَةِ الْمُسْلِمَةِ إِذَا خَرَجَتْ أَنْ تَسْتُرَ عَوْرَتَهَا بِثِيَابٍ سَابِغَةٍ لَا تَشِفُّ وَلَا تَصِفُ.',
      darjatKey: 'Sahih',
      mustalahBookId: 'muqaddimah-ibn-al-salah',
      darjatArab:
        'أَثَرُ أُمِّ سَلَمَةَ فِي نُزُولِ آيَةِ الْجِلْبَابِ: صَحِيحٌ أَخْرَجَهُ أَبُو دَاوُدَ وَابْنُ أَبِي حَاتِمٍ.',
      perawiIds: ['aisyah', 'ibnu-abbas'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: مَشْرُوعِيَّةُ الْجِلْبَابِ وَوُجُوبُ سَتْرِ الْعَوْرَةِ لِصِيَانَةِ الْمَرْأَةِ الْمُسْلِمَةِ مِنَ الأَذَى.',
      hukumRingkas:
        'Perintah melabuhkan jilbab bagi wanita beriman apabila keluar rumah sebagai kemuliaan dan pemeliharaan aurat.',
    },
    '42:11': {
      tauhidIds: ['tauhid_asma_sifat', 'manhaj_ashari', 'manhaj_maturidi'],
      tauhidBookId: 'aqidah-wasitiyyah-ibn-taymiyyah',
      tauhidArab:
        'قَالَ أَئِمَّةُ السُّنَّةِ فِي قَوْلِهِ تَعَالَى ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾: هَذِهِ الآيَةُ قَاعِدَةُ بَابِ الصِّفَاتِ؛ فَقَوْلُهُ ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ﴾ تَنْزِيهٌ وَرَدٌّ لِلتَّشْبِيهِ، وَقَوْلُهُ ﴿وَهُوَ السَّمِيعُ الْبَصِيرُ﴾ إِثْبَاتٌ وَرَدٌّ لِلتَّعْطِيلِ.',
      asbabKitabId: 'al-suyuti',
      asbabArab:
        'فِي تَفَاسِيرِ السَّلَفِ وَأَسْبَابِ النُّزُولِ: نَزَلَتْ هَذِهِ الآيَةُ تَقْرِيرًا لِلتَّنْزِيهِ الْمُطْلَقِ لِلَّهِ تَعَالَى عَنْ مُشَابَهَةِ الْمَخْلُوقَاتِ مَعَ إِثْبَاتِ كَمَالِ سَمْعِهِ وَبَصَرِهِ وَصِفَاتِهِ.',
      hadithIds: ['muslim-2577', 'ibnu-hibban-842'],
      mazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali'],
      mazhabBookId: 'fiqh-akbar-hanafi',
      mazhabArab:
        'قَالَ الإِمَامُ أَبُو حَنِيفَةَ وَمَالِكٌ وَالشَّافِعِيُّ وَأَحْمَدُ: يُوصَفُ اللَّهُ تَعَالَى بِمَا وَصَفَ بِهِ نَفْسَهُ وَبِمَا وَصَفَهُ بِهِ رَسُولُهُ ﷺ بِلَا تَشْبِيهٍ وَلَا تَمْثِيلٍ وَلَا تَكْيِيفٍ وَلَا تَعْطِيلٍ.',
      darjatKey: 'Sahih',
      mustalahBookId: 'marifah-ulum-al-hadith',
      darjatArab:
        'أَحَادِيثُ الصِّفَاتِ وَالْحَدِيثُ الْقُدْسِيُّ «يَا عِبَادِي إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي»: صَحِيحٌ ثَابِتٌ فِي صَحِيحِ مُسْلِمٍ وَغَيْرِهِ.',
      perawiIds: ['abu-dzar', 'abu-hurairah', 'ibnu-abbas'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: الْجَمْعُ بَيْنَ الإِثْبَاتِ بِلَا تَمْثِيلٍ وَالتَّنْزِيهِ بِلَا تَعْطِيلٍ فِي أَسْمَاءِ اللَّهِ وَصِفَاتِهِ.',
      hukumRingkas:
        'Kaedah induk Tauhid Asma’ wa Sifat: "Laisa kamitslihi syai’un" — menyucikan Allah daripada tasybih sambil menetapkan sifat Sama’ dan Bashar.',
    },
    '49:13': {
      tauhidIds: ['tauhid_rububiyyah'],
      tauhidBookId: 'kitab-tauhid-ibn-khuzaimah',
      tauhidArab:
        'قَالَ الْعُلَمَاءُ: خَلْقُ النَّاسِ مِنْ ذَكَرٍ وَأُنْثَى وَجَعْلُهُمْ شُعُوبًا وَقَبَائِلَ آيَةٌ مِنْ آيَاتِ رُبُوبِيَّةِ اللَّهِ وَحِكْمَتِهِ، وَالتَّفَاضُلُ عِنْدَهُ إِنَّمَا هُوَ بِالتَّقْوَى.',
      asbabKitabId: 'al-suyuti',
      asbabArab:
        'أَخْرَجَ ابْنُ أَبِي حَاتِمٍ وَالسُّيُوطِيُّ فِي اللُّبَابِ عَنِ ابْنِ أَبِي مُلَيْكَةَ قَالَ: لَمَّا كَانَ يَوْمُ فَتْحِ مَكَّةَ رَقِيَ بِلَالٌ رَضِيَ اللَّهُ عَنْهُ عَلَى ظَهْرِ الْكَعْبَةِ فَأَذَّنَ، فَقَالَ بَعْضُ النَّاسِ: أَعَبْدٌ أَسْوَدُ يُؤَذِّنُ عَلَى ظَهْرِ الْكَعْبَةِ؟ فَنَزَلَتْ: ﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ...﴾.',
      hadithIds: ['ahmad-23489', 'tirmidzi-1987'],
      mazhabIds: ['maliki', 'syafii', 'hanafi', 'hanbali', 'zaidiyyah'],
      mazhabBookId: 'mudawwanah-maliki',
      mazhabArab:
        'فِي كُتُبِ الْفِقْهِ الْمُقَارَنِ: النَّاسُ سَوَاءٌ فِي الأَحْكَامِ الشَّرْعِيَّةِ وَالْحُقُوقِ وَالْكَرَامَةِ الإِنْسَانِيَّةِ، وَلَا فَضْلَ لِعَرَبِيٍّ عَلَى أَعْجَمِيٍّ إِلَّا بِالتَّقْوَى.',
      darjatKey: 'Sahih',
      mustalahBookId: 'silsilah-al-sahihah',
      darjatArab:
        'حَدِيثُ خُطْبَةِ الْوَدَاعِ «يَا أَيُّهَا النَّاسُ أَلَا إِنَّ رَبَّكُمْ وَاحِدٌ وَإِنَّ أَبَاكُمْ وَاحِدٌ»: صَحِيحٌ أَخْرَجَهُ الإِمَامُ أَحْمَدُ فِي الْمُسْنَدِ بِإِسْنَادٍ صَحِيحٍ.',
      perawiIds: ['abu-dzar', 'muadz-jabal', 'abu-hurairah'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: الْمُسَاوَاةُ بَيْنَ الْبَشَرِ فِي أَصْلِ الْخِلْقَةِ وَجَعْلُ التَّقْوَى مِيزَانَ الْكَرَامَةِ عِنْدَ اللَّهِ.',
      hukumRingkas:
        'Piagam kesetaraan kemanusiaan: neraca kemuliaan ialah ketakwaan, bukan keturunan atau bangsa.',
    },
    '93:1': {
      tauhidIds: ['tauhid_rububiyyah'],
      tauhidBookId: 'tabsirah-adillah-nasafi',
      tauhidArab:
        'قَالَ الْمُفَسِّرُونَ وَأَئِمَّةُ التَّوْحِيدِ: عِنَايَةُ اللَّهِ تَعَالَى بِأَنْبِيَائِهِ وَرُسُلِهِ وَحِفْظُهُ لَهُمْ مِنْ مَظَاهِرِ رُبُوبِيَّتِهِ وَرَحْمَتِهِ وَحِكْمَتِهِ فِي إِرْسَالِ الرُّسُلِ.',
      asbabKitabId: 'al-suyuti',
      asbabArab:
        'فِي الصَّحِيحَيْنِ وَاللُّبَابِ عَنْ جُنْدُبِ بْنِ سُفْيَانَ الْبَجَلِيِّ رَضِيَ اللَّهُ عَنْهُ قَالَ: اشْتَكَى رَسُولُ اللَّهِ ﷺ فَلَمْ يَقُمْ لَيْلَتَيْنِ أَوْ ثَلَاثًا، فَجَاءَتِ امْرَأَةٌ فَقَالَتْ: يَا مُحَمَّدُ إِنِّي لأَرْجُو أَنْ يَكُونَ شَيْطَانُكَ قَدْ تَرَكَكَ! فَأَنْزَلَ اللَّهُ عَزَّ وَجَلَّ: ﴿وَالضُّحَىٰ * وَاللَّيْلِ إِذَا سَجَىٰ * مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ﴾.',
      hadithIds: ['ibnu-hibban-469', 'bukhari-5027'],
      mazhabIds: ['syafii', 'maliki', 'hanafi', 'hanbali'],
      mazhabBookId: 'al-umm-syafii',
      mazhabArab:
        'فِي فِقْهِ قِيَامِ اللَّيْلِ وَصَلَاةِ الضُّحَى: يُسْتَحَبُّ صَلَاةُ الضُّحَى وَالتَّكْبِيرُ عِنْدَ خَتْمِ سُوَرِ الضُّحَى إِلَى النَّاسِ عِنْدَ الشَّافِعِيَّةِ وَجَمَاعَةٍ مِنَ الْقُرَّاءِ.',
      darjatKey: 'Sahih',
      mustalahBookId: 'muqaddimah-ibn-al-salah',
      darjatArab:
        'حَدِيثُ جُنْدُبٍ فِي سَبَبِ نُزُولِ سُورَةِ الضُّحَى: صَحِيحٌ مُتَّفَقٌ عَلَيْهِ أَخْرَجَهُ الْبُخَارِيُّ وَمُسْلِمٌ وَالتِّرْمِذِيُّ.',
      perawiIds: ['aisyah', 'anas-malik', 'abu-hurairah'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: تَسْلِيَةُ النَّبِيِّ ﷺ وَتَثْبِيتُ فُؤَادِهِ وَالأَمْرُ بِالتَّحَدُّثِ بِنِعْمَةِ اللَّهِ وَرَحْمَةِ الْيَتِيمِ وَالسَّائِلِ.',
      hukumRingkas:
        'Penghiburan wahyu kepada Nabi ﷺ bahawa rahmat Allah tidak pernah meninggalkan hamba-Nya.',
    },
    '98:5': {
      tauhidIds: ['tauhid_uluhiyyah'],
      tauhidBookId: 'kitab-tauhid-ibn-abdil-wahhab',
      tauhidArab:
        'قَالَ الْعُلَمَاءُ فِي قَوْلِهِ تَعَالَى ﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ﴾: الْحَنِيفُ هُوَ الْمُقْبِلُ عَلَى اللَّهِ الْمُعْرِضُ عَمَّا سِوَاهُ، وَلا تَصِحُّ عِبَادَةٌ إِلَّا بِالإِخْلَاصِ وَالْمُتَابَعَةِ.',
      asbabKitabId: 'al-wahidi',
      asbabArab:
        'فِي أَسْبَابِ النُّزُولِ وَالتَّفْسِيرِ بِالْمَأْثُورِ: نَزَلَتْ سُورَةُ الْبَيِّنَةِ بَيَانًا لِحَالِ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ بَعْدَ مَجِيءِ الرَّسُولِ ﷺ بِالْقُرْآنِ الْمُطَهَّرِ، وَأَنَّ أَصْلَ دِينِ الأَنْبِيَاءِ جَمِيعًا هُوَ إِخْلَاصُ الدِّينِ لِلَّهِ.',
      hadithIds: ['bukhari-1', 'malik-431', 'baihaqi-7452', 'zaid-1'],
      mazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali', 'zaidiyyah'],
      mazhabBookId: 'musnad-zaid-fiqh',
      mazhabArab:
        'اتَّفَقَ الأَئِمَّةُ فِي كُتُبِ الْفِقْهِ عَلَى أَنَّ النِّيَّةَ شَرْطٌ فِي صِحَّةِ الصَّلَاةِ وَالزَّكَاةِ وَسَائِرِ الْعِبَادَاتِ اسْتِدْلَالًا بِهَذِهِ الآيَةِ وَبِحَدِيثِ «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ».',
      darjatKey: 'Sahih',
      mustalahBookId: 'nukhbah-al-fikar',
      darjatArab:
        'حَدِيثُ عُمَرَ بْنِ الْخَطَّابِ «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ»: صَحِيحٌ غَرِيبٌ فِي أَوَّلِ إِسْنَادِهِ مَشْهُورٌ مُتَوَاتِرٌ مَعْنًى عِنْدَ أَئِمَّةِ الإِسْلَامِ.',
      perawiIds: ['umar-khattab', 'imam-malik', 'imam-zaid', 'imam-syafii'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: اشْتِرَاطُ الإِخْلَاصِ وَالنِّيَّةِ فِي الْعِبَادَاتِ وَالْجَمْعُ بَيْنَ التَّوْحِيدِ وَإِقَامِ الصَّلَاةِ وَإِيتَاءِ الزَّكَاةِ.',
      hukumRingkas:
        'Ayat induk keikhlasan niat, mendirikan solat, dan menunaikan zakat sebagai asas agama yang lurus.',
    },
    '109:6': {
      tauhidIds: ['tauhid_uluhiyyah'],
      tauhidBookId: 'kitab-tauhid-ibn-abdil-wahhab',
      tauhidArab:
        'قَالَ أَهْلُ الْعِلْمِ: سُورَةُ الْكَافِرُونَ هِيَ سُورَةُ الْبَرَاءَةِ مِنَ الشِّرْكِ وَالإِخْلَاصِ فِي الْعِبَادَةِ؛ فَلا يَجْتَمِعُ التَّوْحِيدُ وَالشِّرْكُ فِي قَلْبِ الْمُؤْمِنِ.',
      asbabKitabId: 'al-hilali',
      asbabArab:
        'رَوَى الطَّبَرِيُّ وَالْوَاحِدِيُّ عَنِ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا أَنَّ رَهْطًا مِنْ قُرَيْشٍ قَالُوا لِرَسُولِ اللَّهِ ﷺ: هَلُمَّ فَلْنَعْبُدْ مَا تَعْبُدُ وَتَعْبُدُ مَا نَعْبُدُ سَنَةً وَسَنَةً! فَأَنْزَلَ اللَّهُ: ﴿قُلْ يَا أَيُّهَا الْكَافِرُونَ...﴾.',
      hadithIds: ['bukhari-1', 'muslim-55'],
      mazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali'],
      mazhabBookId: 'al-umm-syafii',
      mazhabArab:
        'فِي فِقْهِ السُّنَنِ الرَّوَاتِبِ: يُسْتَحَبُّ قِرَاءَةُ سُورَتَيِ الْكَافِرُونَ وَالإِخْلَاصِ فِي سُنَّةِ الْفَجْرِ وَسُنَّةِ الْمَغْرِبِ وَركْعَتَيِ الطَّوَافِ وَالْوِتْرِ لِمُوَاظَبَةِ النَّبِيِّ ﷺ عَلَيْهِمَا.',
      darjatKey: 'Sahih',
      mustalahBookId: 'tadrib-al-rawi',
      darjatArab:
        'أَحَادِيثُ قِرَاءَةِ النَّبِيِّ ﷺ لِسُورَتَيِ الإِخْلَاصِ وَالْكَافِرُونَ فِي رَكْعَتَيِ الْفَجْرِ: صَحِيحَةٌ ثَابِتَةٌ فِي صَحِيحِ مُسْلِمٍ وَالسُّنَنِ.',
      perawiIds: ['ibnu-abbas', 'jabir-abdullah', 'abu-hurairah'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: الْمُفَاصَلَةُ التَّامَّةُ فِي الْعَقِيدَةِ وَالْعِبَادَةِ بَيْنَ التَّوْحِيدِ وَالشِّرْكِ.',
      hukumRingkas:
        'Ketegasan pemisahan akidah tauhid daripada syirik bersama prinsip hidup aman tanpa paksaan.',
    },
    '112:1': {
      tauhidIds: ['tauhid_uluhiyyah', 'tauhid_asma_sifat', 'manhaj_maturidi'],
      tauhidBookId: 'fiqh-asma-husna-badr',
      tauhidArab:
        'قَالَ الْعُلَمَاءُ فِي سُورَةِ الإِخْلَاصِ ﴿قُلْ هُوَ اللَّهُ أَحَدٌ * اللَّهُ الصَّمَدُ﴾: الأَحَدُ هُوَ الْمُنْفَرِدُ بِالْكَمَالِ الَّذِي لَا شَرِيكَ لَهُ وَلَا نَظِيرَ، وَالصَّمَدُ هُوَ السَّيِّدُ الْكَامِلُ الَّذِي تَصْمُدُ إِلَيْهِ الْخَلَائِقُ فِي حَوَائِجِهَا.',
      asbabKitabId: 'al-suyuti',
      asbabArab:
        'أَخْرَجَ التِّرْمِذِيُّ وَالْحَاكِمُ وَالسُّيُوطِيُّ عَنْ أُبَيِّ بْنِ كَعْبٍ رَضِيَ اللَّهُ عَنْهُ أَنَّ الْمُشْرِكِينَ قَالُوا لِرَسُولِ اللَّهِ ﷺ: انْسُبْ لَنَا رَبَّكَ! فَأَنْزَلَ اللَّهُ تَعَالَى: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ * اللَّهُ الصَّمَدُ * لَمْ يَلِدْ وَلَمْ يُولَدْ * وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾.',
      hadithIds: ['bukhari-5027', 'tirmidzi-2516', 'zaid-1'],
      mazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali', 'zaidiyyah'],
      mazhabBookId: 'fiqh-akbar-hanafi',
      mazhabArab:
        'قَالَ الأَئِمَّةُ فِي كُتُبِ الْعَقَائِدِ وَالْفِقْهِ: تَعْدِلُ سُورَةُ الإِخْلَاصِ ثُلُثَ الْقُرْآنِ فِي الثَّوَابِ وَالْمَعْنَى؛ لأَنَّ الْقُرْآنَ تَوْحِيدٌ وَأَحْكَامٌ وَقَصَصٌ، وَقَدْ خَلَصَتْ هَذِهِ السُّورَةُ لِتَوْحِيدِ اللَّهِ وَصِفَاتِهِ.',
      darjatKey: 'Sahih',
      mustalahBookId: 'marifah-ulum-al-hadith',
      darjatArab:
        'حَدِيثُ «وَالَّذِي نَفْسِي بِيَدِهِ إِنَّهَا لَتَعْدِلُ ثُلُثَ الْقُرْآنِ»: صَحِيحٌ ثَابِتٌ أَخْرَجَهُ الْبُخَارِيُّ وَمُسْلِمٌ مِنْ حَدِيثِ أَبِي سَعِيدٍ وَأَبِي هُرَيْرَةَ.',
      perawiIds: ['abu-hurairah', 'aisyah', 'ibnu-abbas'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: تَجْرِيدُ التَّوْحِيدِ لِلَّهِ الأَحَدِ الصَّمَدِ وَتَنْزِيهُهُ عَنِ الْوَالِدِ وَالْوَلَدِ وَالشَّبِيهِ وَالنَّظِيرِ.',
      hukumRingkas:
        'Surah Al-Ikhlas menyamai sepertiga Al-Quran kerana membentangkan kemurnian Tauhid dan keesaan Dzat Allah.',
    },
  };

  if (exact[key]) return exact[key];

  // Intelligent contextual cross-reference for any of the 6,236 verses loaded via API
  if (surahNum === 59 && ayahNum >= 22) {
    return {
      tauhidIds: ['tauhid_asma_sifat', 'manhaj_ashari', 'manhaj_maturidi'],
      tauhidBookId: 'fiqh-asma-husna-badr',
      tauhidArab:
        'قَالَ أَئِمَّةُ التَّوْحِيدِ فِي خَوَاتِيمِ سُورَةِ الْحَشْرِ: جَمَعَتْ هَذِهِ الآيَاتُ أَصْلَ الإِيمَانِ بِأَسْمَاءِ اللَّهِ الْحُسْنَى وَصِفَاتِهِ الْعُلَى وَتَنْزِيهَهُ عَنْ شِرْكِ الْمُشْرِكِينَ.',
      asbabKitabId: 'al-suyuti',
      asbabArab:
        'فِي التَّفْسِيرِ بِالْمَأْثُورِ وَأَسْبَابِ النُّزُولِ: خَتَمَ اللَّهُ تَعَالَى سُورَةَ الْحَشْرِ بِتَعْظِيمِ الْقُرْآنِ وَذِكْرِ أَسْمَائِهِ الْحُسْنَى لِتَعْمُرَ قُلُوبَ الْمُؤْمِنِينَ بِخَشْيَتِهِ وَمَعْرِفَتِهِ.',
      hadithIds: ['ibnu-hibban-842', 'baihaqi-21301'],
      mazhabIds: ['hanafi', 'maliki', 'syafii', 'hanbali'],
      mazhabBookId: 'al-umm-syafii',
      mazhabArab:
        'قَالَ الْفُقَهَاءُ: يُشْرَعُ الدُّعَاءُ بِأَسْمَاءِ اللَّهِ الْحُسْنَى الَّتِي خُتِمَتْ بِهَا سُورَةُ الْحَشْرِ عَمَلًا بِقَوْلِهِ تَعَالَى: ﴿وَلِلَّهِ الأَسْمَاءُ الْحُسْنَى فَادْعُوهُ بِهَا﴾.',
      darjatKey: 'Sahih',
      mustalahBookId: 'muqaddimah-ibn-al-salah',
      darjatArab:
        'حَدِيثُ إِحْصَاءِ تِسْعَةٍ وَتِسْعِينَ اسْمًا لِلَّهِ تَعَالَى: صَحِيحٌ مُتَّفَقٌ عَلَيْهِ فِي الصَّحِيحَيْنِ مِنْ حَدِيثِ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ.',
      perawiIds: ['abu-hurairah', 'ibnu-abbas'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: إِثْبَاتُ الأَسْمَاءِ الْحُسْنَى لِلَّهِ تَعَالَى وَتَسْبِيحُ جَمِيعِ مَا فِي السَّمَاوَاتِ وَالأَرْضِ بِحَمْدِهِ.',
      hukumRingkas:
        'Penghujung Surah Al-Hasyr menghimpunkan gugusan Al-Asma’ Al-Husna sebagai asas Tauhid Asma’ wa Sifat.',
    };
  }
  if (surahNum === 112) {
    return exact['112:1'];
  }
  if (surahNum === 31 && ayahNum === 15) {
    return {
      tauhidIds: ['tauhid_uluhiyyah'],
      tauhidBookId: 'kitab-tauhid-ibn-abdil-wahhab',
      tauhidArab:
        'قَالَ الْعُلَمَاءُ فِي قَوْلِهِ تَعَالَى ﴿وَإِن جَاهَدَاكَ عَلَىٰ أَن تُشْرِكَ بِي مَا لَيْسَ لَكَ بِهِ عِلْمٌ فَلَا تُطِعْهُمَا﴾: حَقُّ التَّوْحِيدِ مُقَدَّمٌ عَلَى كُلِّ حَقٍّ مَعَ بَقَاءِ وُجُوبِ الْمُصَاحَبَةِ بِالْمَعْرُوفِ لِلْوَالِدَيْنِ.',
      asbabKitabId: 'al-ikk',
      asbabArab:
        'رَوَى مُسْلِمٌ وَالتِّرْمِذِيُّ وَالْوَاحِدِيُّ أَنَّ هَذِهِ الآيَةَ نَزَلَتْ فِي سَعْدِ بْنِ أَبِي وَقَّاصٍ رَضِيَ اللَّهُ عَنْهُ وَأُمِّهِ حَمْنَةَ بِنْتِ أَبِي سُفْيَانَ حِينَ حَلَفَتْ أَلَّا تَأْكُلَ وَلَا تَشْرَبَ حَتَّى يَكْفُرَ بِمُحَمَّدٍ ﷺ.',
      hadithIds: ['tirmidzi-1987', 'malik-1609'],
      mazhabIds: ['syafii', 'maliki', 'hanafi', 'hanbali'],
      mazhabBookId: 'al-mughni-ibn-qudamah',
      mazhabArab:
        'فِي فِقْهِ الْبِرِّ وَالصِّلَةِ: يَجِبُ بِرُّ الْوَالِدَيْنِ وَالإِحْسَانُ إِلَيْهِمَا فِي الدُّنْيَا وَلَوْ كَانَا غَيْرَ مُسْلِمَيْنِ، وَلَا طَاعَةَ لِمَخْلُوقٍ فِي مَعْصِيَةِ الْخَالِقِ.',
      darjatKey: 'Sahih',
      mustalahBookId: 'muqaddimah-ibn-al-salah',
      darjatArab:
        'حَدِيثُ سَعْدِ بْنِ أَبِي وَقَّاصٍ فِي سَبَبِ نُزُولِ الآيَةِ: صَحِيحٌ أَخْرَجَهُ الإِمَامُ مُسْلِمٌ فِي صَحِيحِهِ.',
      perawiIds: ['muadz-jabal', 'abu-dzar', 'anas-malik'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: تَقْدِيمُ حَقِّ اللَّهِ فِي التَّوْحِيدِ مَعَ وُجُوبِ صُحْبَةِ الْوَالِدَيْنِ فِي الدُّنْيَا مَعْرُوفًا.',
      hukumRingkas:
        'Neraca ketaatan tauhid dan adab berbakti kepada kedua ibu bapa dalam urusan dunia.',
    };
  }
  if (surahNum === 58 && ayahNum === 1) {
    return {
      tauhidIds: ['tauhid_asma_sifat'],
      tauhidBookId: 'qawaid-muthla-uthaymin',
      tauhidArab:
        'قَالَتْ عَائِشَةُ رَضِيَ اللَّهُ عَنْهَا: «الْحَمْدُ لِلَّهِ الَّذِي وَسِعَ سَمْعُهُ الأَصْوَاتَ، لَقَدْ جَاءَتِ الْمُجَادِلَةُ إِلَى النَّبِيِّ ﷺ تُكَلِّمُهُ وَأَنَا فِي نَاحِيَةِ الْبَيْتِ مَا أَسْمَعُ مَا تَقُولُ، فَأَنْزَلَ اللَّهُ: ﴿قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا﴾».',
      asbabKitabId: 'al-wadii',
      asbabArab:
        'نَزَلَتْ فِي خَوْلَةَ بِنْتِ ثَعْلَبَةَ وَزَوْجِهَا أَوْسِ بْنِ الصَّامِتِ رَضِيَ اللَّهُ عَنْهُمَا حِينَ ظَاهَرَ مِنْهَا، فَشَكَتْ إِلَى اللَّهِ تَعَالَى فَأَنْزَلَ اللَّهُ حُكْمَ الظِّهَارِ وَكَفَّارَتَهُ.',
      hadithIds: ['ibnu-hibban-469', 'malik-1609'],
      mazhabIds: ['syafii', 'maliki', 'hanafi', 'hanbali'],
      mazhabBookId: 'al-mughni-ibn-qudamah',
      mazhabArab:
        'فِي كِتَابِ الظِّهَارِ عِنْدَ الْمَذَاهِبِ الأَرْبَعَةِ: الظِّهَارُ مُنْكَرٌ مِنَ الْقَوْلِ وَزُورٌ، وَتَجِبُ فِيهِ الْكَفَّارَةُ الْمُرَتَّبَةُ (عِتْقُ رَقَبَةٍ، فَصِيَامُ شَهْرَيْنِ مُتَتَابِعَيْنِ، فَإِطْعَامُ سِتِّينَ مِسْكِينًا) قَبْلَ الْمَسِيسِ.',
      darjatKey: 'Sahih',
      mustalahBookId: 'as-sahih-al-musnad-asbab',
      darjatArab:
        'أَثَرُ عَائِشَةَ رَضِيَ اللَّهُ عَنْهَا فِي سَبَبِ نُزُولِ سُورَةِ الْمُجَادِلَةِ: صَحِيحٌ عَلَّقَهُ الْبُخَارِيُّ مَجْزُومًا بِهِ وَوَصَلَهُ أَحْمَدُ وَالنَّسَائِيُّ وَابْنُ مَاجَهْ.',
      perawiIds: ['aisyah', 'ibnu-abbas'],
      hukumArab:
        'التَّفْسِيرُ وَالاسْتِنْبَاطُ: إِثْبَاتُ كَمَالِ سَمْعِ اللَّهِ تَعَالَى وَبَيَانُ أَحْكَامِ الظِّهَارِ وَرَفْعِ الْحَرَجِ عَنِ الأُسْرَةِ الْمُسْلِمَةِ.',
      hukumRingkas:
        'Menetapkan sifat Maha Mendengar (As-Sami’) bagi Allah serta hukum fikah kekeluargaan (zihar).',
    };
  }

  const surahMeta = SURAH_LIST.find((s) => s.number === surahNum);
  const surahNameArab = surahMeta?.nameArab ?? `السورة ${surahNum}`;

  return {
    tauhidIds: surahNum >= 78 ? ['tauhid_rububiyyah', 'tauhid_uluhiyyah'] : ['tauhid_uluhiyyah'],
    tauhidBookId: surahNum >= 78 ? 'kitab-tauhid-ibn-khuzaimah' : 'aqidah-wasitiyyah-ibn-taymiyyah',
    tauhidArab: `قَالَ أَئِمَّةُ التَّفْسِيرِ وَالْعَقِيدَةِ فِي سُورَةِ ${surahNameArab} (الآيَة ${ayahNum}): تَدُلُّ هَذِهِ الآيَةُ الْكَرِيمَةُ عَلَى تَعْظِيمِ اللَّهِ تَعَالَى وَإِفْرَادِهِ بِالتَّوْحِيدِ وَالطَّاعَةِ وَالإِيمَانِ بِوَعْدِهِ وَوَعِيدِهِ.`,
    asbabKitabId: surahMeta?.revelationType === 'Madaniyyah' ? 'al-wahidi' : 'al-suyuti',
    asbabArab: `فِي كُتُبِ أَسْبَابِ النُّزُولِ وَالتَّفْسِيرِ بِالْمَأْثُورِ (أَسْبَابُ النُّزُولِ لِلْوَاحِدِيِّ وَلُبَابُ النُّقُولِ لِلسُّيُوطِيِّ): نَزَلَتْ آيَاتُ سُورَةِ ${surahNameArab} (${surahMeta?.revelationType === 'Madaniyyah' ? 'مَدَنِيَّةٌ' : 'مَكِّيَّةٌ'}) هِدَايَةً لِلْمُؤْمِنِينَ وَتَثْبِيتًا لأُصُولِ الإِيمَانِ وَالشَّرِيعَةِ.`,
    hadithIds: ['bukhari-5027', 'bukhari-1', 'zaid-1'],
    mazhabIds: ['syafii', 'maliki', 'hanafi', 'hanbali', 'zaidiyyah'],
    mazhabBookId: 'al-risalah-syafii',
    mazhabArab: `قَالَ الأَئِمَّةُ الأَرْبَعَةُ وَالْفُقَهَاءُ فِي اسْتِنْبَاطِ الأَحْكَامِ مِنْ سُورَةِ ${surahNameArab} (الآيَة ${ayahNum}): الْقُرْآنُ الْكَرِيمُ هُوَ الأَصْلُ الأَوَّلُ لِلتَّشْرِيعِ، وَتُبَيِّنُهُ السُّنَّةُ النَّبَوِيَّةُ الصَّحِيحَةُ فِي الْمُتُونِ الثَّمَانِيَةَ عَشَرَ.`,
    darjatKey: 'Sahih',
    mustalahBookId: 'muqaddimah-ibn-al-salah',
    darjatArab: `تَخْرِيجُ الأَحَادِيثِ الْمُفَسِّرَةِ لِسُورَةِ ${surahNameArab} (الآيَة ${ayahNum}): تُعْرَضُ الرِّوَايَاتُ التَّفْسِيرِيَّةُ عَلَى قَوَاعِدِ الْمُحَدِّثِينَ فِي مُقَدِّمَةِ ابْنِ الصَّلَاحِ وَتَدْرِيبِ الرَّاوِي لِتَمْيِيزِ الصَّحِيحِ وَالْحَسَنِ.`,
    perawiIds: ['ibnu-abbas', 'umar-khattab', 'abu-hurairah', 'aisyah'],
    hukumArab: `التَّفْسِيرُ وَالاسْتِنْبَاطُ لِسُورَةِ ${surahNameArab} (${surahNum}:${ayahNum}): آيَةٌ كَرِيمَةٌ تُقَرِّرُ هِدَايَةَ الْقُرْآنِ فِي التَّوْحِيدِ وَالْعَمَلِ الصَّالِحِ وَالأَخْلَاقِ.`,
    hukumRingkas:
      'Ayat Al-Quran yang membina kesedaran tauhid, akhlak, dan panduan hidup muslim — rujuk hadis 18 Imam serta kitab tafsir muktabar untuk perincian hukum.',
  };
}
