export type TauhidBookGroup =
  | 'tiga-paksi'
  | 'maturidiyyah'
  | 'asyariyyah';

export interface TauhidBookChapter {
  noBab: number;
  tajukBab: string;
  tajukArab: string;
  petikanArab: string;
  terjemahanPetikan: string;
  huraianBab: string;
  kaedahUtama: string;
  quranRef?: { surahNum: number; ayahNum: number; label: string };
}

export interface TauhidReferenceBook {
  id: string;
  urutan: number;
  group: TauhidBookGroup;
  groupLabel: string;
  judul: string;
  judulArab: string;
  pengarang: string;
  tahunWafat: string;
  fokusRingkas: string;
  anggaranJilidAtauBab: string;
  metodologiKitab: string;
  kedudukanIlmiah: string;
  linkedQuranRefs: { surahNum: number; ayahNum: number; label: string }[];
  linkedHadithIds: string[];
  senaraiBab: TauhidBookChapter[];
}

export const TAUHID_BOOKS_FULL_DATA: TauhidReferenceBook[] = [
  // ============================================================================
  // KUMPULAN 1: 5 KITAB RUJUKAN RUBUBIYYAH, ULUHIYYAH & ASMA' WA SIFAT
  // ============================================================================
  {
    id: 'tauhid-ibn-khuzaimah',
    urutan: 1,
    group: 'tiga-paksi',
    groupLabel: "Rububiyyah, Uluhiyyah & Asma' wa Sifat",
    judul: 'Kitab al-Tauhid — Ibn Khuzaimah',
    judulArab: 'كِتَابُ التَّوْحِيدِ وَإِثْبَاتِ صِفَاتِ الرَّبِّ عَزَّ وَجَلَّ',
    pengarang: 'Imamul A’immah Abu Bakar Muhammad bin Ishaq bin Khuzaimah',
    tahunWafat: 'w. 311 H',
    fokusRingkas:
      'Menghimpunkan dalil-dalil ayat Al-Quran dan hadis bersanad berkaitan sifat serta keesaan Allah.',
    anggaranJilidAtauBab: '2 Jilid · 63 Bab Bersanad (18 Poin Teras · 8 Indeks)',
    metodologiKitab:
      'Menyusun setiap bab dengan tajuk akidah yang jelas berdasarkan ayat Al-Quran, diikuti riwayat hadis lengkap dengan sanad Imam Ibn Khuzaimah sendiri serta syarah bahasa Arab bagi menolak tasybih dan ta’thil.',
    kedudukanIlmiah:
      'Antara karya akidah bersanad paling awal daripada kalangan imam hadis kurun ke-3/4 Hijrah (pengarang Sahih Ibn Khuzaimah).',
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 2, ayahNum: 255, label: 'Al-Baqarah 2:255' },
      { surahNum: 59, ayahNum: 22, label: 'Al-Hasyr 59:22–24' },
    ],
    linkedHadithIds: ['ibnu-khuzaimah-1', 'bukhari-1', 'muslim-55'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab Penetapan Sifat Hayat, Ilmu, dan Keagungan Allah (Ayat Kursi)',
        tajukArab: 'بَابُ ذِكْرِ آيَةِ الْكُرْسِيِّ وَإِثْبَاتِ حَيَاةِ اللَّهِ وَقيُّومِيَّتِهِ',
        petikanArab: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
        terjemahanPetikan:
          'Allah, tiada Tuhan (yang berhak disembah) melainkan Dia, Yang Tetap Hidup, Yang Kekal Mentadbir; tidak mengantuk dan tidak tidur.',
        huraianBab:
          'Menetapkan bahawa Allah bersifat Al-Hayy (Maha Hidup secara sempurna tanpa permulaan dan pengakhiran) serta Al-Qayyum (Berdiri Sendiri dan mentadbir seluruh makhluk), bebas daripada sifat lemah seperti mengantuk atau tidur.',
        kaedahUtama: 'Penetapan kesempurnaan hidup dan pentadbiran Allah diikuti penafian segala sifat kekurangan.',
        quranRef: { surahNum: 2, ayahNum: 255, label: 'Al-Baqarah 2:255' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab Penetapan Sifat Sama’ (Maha Mendengar) dan Basar (Maha Melihat)',
        tajukArab: 'بَابُ إِثْبَاتِ السَّمْعِ وَالْبَصَرِ لِلَّهِ عَزَّ وَجَلَّ',
        petikanArab: 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ',
        terjemahanPetikan:
          'Tiada sesuatu pun yang serupa dengan-Nya, dan Dialah Yang Maha Mendengar, lagi Maha Melihat.',
        huraianBab:
          'Imam Ibn Khuzaimah menghimpunkan ayat dan hadis yang membuktikan Allah mendengar segala suara dan melihat segala sesuatu tanpa menyerupai pendengaran atau penglihatan makhluk.',
        kaedahUtama: 'Menggabungkan tanzih (Laisa kamitslihi syai’un) dengan ithbat (wa Huwa al-Sami’ al-Basir).',
        quranRef: { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab Penetapan Sifat Kalam (Kata-Kata) Allah SWT',
        tajukArab: 'بَابُ ذِكْرِ الْبَيَانِ أَنَّ اللَّهَ عَزَّ وَجَلَّ يَتَكَلَّمُ وَأَنَّ الْقُرْآنَ كَلَامُ اللَّهِ',
        petikanArab: 'وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا',
        terjemahanPetikan: 'Dan Allah telah berkata-kata kepada Nabi Musa dengan kata-kata secara langsung.',
        huraianBab:
          'Membawakan riwayat-riwayat sahih bahawa Al-Quran adalah Kalamullah yang hakiki, bukan makhluk, dan Allah berkata-kata sesuai dengan keagungan-Nya.',
        kaedahUtama: 'Al-Quran adalah Kalam Allah yang diturunkan kepada Rasulullah ﷺ melalui Jibril a.s.',
        quranRef: { surahNum: 4, ayahNum: 164, label: 'An-Nisa’ 4:164' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab Penetapan Sifat Ilmu, Qudrah, dan Iradah (Kehendak) Allah',
        tajukArab: 'بَابُ إِثْبَاتِ الْعِلْمِ وَالْقُدْرَةِ وَالْمَشِيئَةِ لِلَّهِ تَعَالَى',
        petikanArab: 'إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَنْ يَقُولَ لَهُ كُنْ فَيَكُونُ',
        terjemahanPetikan:
          'Sesungguhnya keadaan kekuasaan-Nya apabila Dia menghendaki adanya sesuatu, hanyalah Dia berfirman kepadanya: "Jadilah!", maka menjadilah ia.',
        huraianBab:
          'Menjelaskan keluasan ilmu Allah yang meliputi segala sesuatu sebelum ia dicipta serta kekuasaan-Nya yang mutlak atas seluruh alam.',
        kaedahUtama: 'Tiada sesuatu berlaku di alam semesta melainkan dengan ilmu, kehendak, dan kekuasaan Allah.',
        quranRef: { surahNum: 36, ayahNum: 82, label: 'Yasin 36:82' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab Penetapan Sifat Rahmah, Maghfirah, dan Ihsan Allah Kepada Hamba',
        tajukArab: 'بَابُ إِثْبَاتِ الرَّحْمَةِ وَالْمَغْفِرَةِ لِلَّهِ جَلَّ وَعَلَا',
        petikanArab: 'إِنَّ اللَّهَ لَمَّا قَضَى الْخَلْقَ كَتَبَ عِنْدَهُ فَوْقَ عَرْشِهِ: إِنَّ رَحْمَتِي سَبَقَتْ غَضَبِي',
        terjemahanPetikan:
          'Sesungguhnya apabila Allah selesai menetapkan penciptaan makhluk, Dia menulis di sisi-Nya di atas Arasy-Nya: Sesungguhnya rahmat-Ku mendahului kemurkaan-Ku.',
        huraianBab:
          'Menghimpunkan hadis-hadis sahih tentang keluasan rahmat Allah yang dibahagikan satu bahagian di dunia dan disimpan sembilan puluh sembilan bahagian di akhirat.',
        kaedahUtama: 'Rahmat Allah mendahului kemurkaan-Nya dan meliputi seluruh makhluk.',
        quranRef: { surahNum: 7, ayahNum: 156, label: 'Al-A’raf 7:156' },
      },
      {
        noBab: 6,
        tajukBab: 'Bab Himpunan Nama-Nama Allah Yang Indah (Al-Asma’ Al-Husna)',
        tajukArab: 'بَابُ ذِكْرِ أَسْمَاءِ اللَّهِ الْحُسْنَى وَثَوَابِ مَنْ أَحْصَاهَا',
        petikanArab: 'إِنَّ لِلَّهِ تِسْعَةً وَتِسْعِينَ اسْمًا مِائَةً إِلَّا وَاحِدًا مَنْ أَحْصَاهَا دَخَلَ الْجَنَّةَ',
        terjemahanPetikan:
          'Sesungguhnya bagi Allah sembilan puluh sembilan nama, seratus kurang satu; sesiapa yang menghafal dan menghayatinya akan masuk syurga.',
        huraianBab:
          'Menutup kitab dengan bab-bab berkaitan keagungan Asma’ul Husna, kewajipan berdoa dengannya, serta ganjaran syurga bagi orang yang mengimani dan mengamalkan tuntutannya.',
        kaedahUtama: 'Ihsa’ al-Asma’ merangkumi menghafal lafaznya, memahami maknanya, dan beribadah kepada Allah dengannya.',
        quranRef: { surahNum: 7, ayahNum: 180, label: 'Al-A’raf 7:180' },
      },
      {
        noBab: 7,
        tajukBab: 'Bab Penetapan Ru’yatullah (Orang Mukmin Melihat Allah Di Akhirat)',
        tajukArab: 'بَابُ ذِكْرِ سُنَنٍ ثَابِتَةٍ فِي رُؤْيَةِ الْمُؤْمِنِينَ رَبَّهُمْ يَوْمَ الْقِيَامَةِ',
        petikanArab: 'إِنَّكُمْ سَتَرَوْنَ رَبَّكُمْ كَمَا تَرَوْنَ هَذَا الْقَمَرَ لَا تُضَامُّونَ فِي رُؤْيَتِهِ',
        terjemahanPetikan:
          'Sesungguhnya kamu akan melihat Tuhan kamu (pada hari kiamat) sebagaimana kamu melihat bulan purnama ini tanpa berdesak-desakan.',
        huraianBab:
          'Ibn Khuzaimah membawakan puluhan jalur sanad mutawatir daripada Jarir bin ‘Abdillah, Abu Hurairah, Abu Sa‘id al-Khudri, dan Suhaib r.a. tentang nikmat terbesar ahli syurga iaitu memandang wajah Allah SWT.',
        kaedahUtama: 'Penyerupaan dalam hadis ("kama tarawna") merujuk kepada kejelasan penglihatan tanpa kesamaran, bukan penyerupaan Dzat Allah dengan bulan.',
        quranRef: { surahNum: 75, ayahNum: 22, label: 'Al-Qiyamah 75:22–23' },
      },
      {
        noBab: 8,
        tajukBab: 'Bab Penetapan Sifat Al-‘Uluww & Istiwa’ Allah Di Atas Arasy Tanpa Tasybih',
        tajukArab: 'بَابُ ذِكْرِ اسْتِوَاءِ الرَّبِّ عَزَّ وَجَلَّ عَلَى عَرْشِهِ وَعُلُوِّهِ',
        petikanArab: 'الرَّحْمَٰنُ عَلَى الْعَرْشِ اسْتَوَىٰ',
        terjemahanPetikan: 'Tuhan Yang Maha Pemurah bersemayam (istiwa’) di atas Arasy mengikut keagungan-Nya.',
        huraianBab:
          'Menghimpunkan ayat tujuh tempat Istiwa’ dalam Al-Quran, hadis Mu‘awiyah bin al-Hakam tentang "Aina Allah?" dan hadis Al-Auw‘al berserta penjelasan kaedah salaf tanpa takyif dan tanpa ta’thil.',
        kaedahUtama: 'Allah Maha Tinggi di atas seluruh makhluk-Nya dan ilmu-Nya meliputi setiap tempat.',
        quranRef: { surahNum: 20, ayahNum: 5, label: 'Taha 20:5' },
      },
    ],
  },
  {
    id: 'tauhid-ibn-abdul-wahhab',
    urutan: 2,
    group: 'tiga-paksi',
    groupLabel: "Rububiyyah, Uluhiyyah & Asma' wa Sifat",
    judul: "Kitab al-Tauhid — Muhammad bin 'Abd al-Wahhab",
    judulArab: 'كِتَابُ التَّوْحِيدِ الَّذِي هُوَ حَقُّ اللَّهِ عَلَى الْعَبِيدِ',
    pengarang: "Syeikh Muhammad bin 'Abd al-Wahhab al-Tamimi",
    tahunWafat: 'w. 1206 H',
    fokusRingkas:
      'Menekankan tauhid dalam ibadah/uluhiyyah, keikhlasan pengabdian kepada Allah, dan bahaya syirik.',
    anggaranJilidAtauBab: '1 Jilid Matan · 67 Bab Penuh (12 Poin Induk · 9 Indeks)',
    metodologiKitab:
      'Setiap bab dimulakan dengan ayat Al-Quran, diikuti hadis-hadis Nabi ﷺ dan atsar Sahabat/Tabi’in, lalu ditutup dengan "Fihi Masa’il" (poin-poin kesimpulan ilmiah dan pengajaran daripada dalil).',
    kedudukanIlmiah:
      'Rujukan utama dalam pemurnian Tauhid Uluhiyyah (Ibadah), penolakan syirik besar dan syirik kecil (riyak, tathayyur, tangkal, sihir), serta penjagaan adab lafaz terhadap Allah.',
    linkedQuranRefs: [
      { surahNum: 51, ayahNum: 56, label: 'Adz-Dzariyat 51:56' },
      { surahNum: 16, ayahNum: 36, label: 'An-Nahl 16:36' },
      { surahNum: 4, ayahNum: 36, label: 'An-Nisa’ 4:36' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55', 'tirmidzi-2516'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab Hakikat Tauhid & Hak Allah Ke Atas Hamba-Hamba-Nya',
        tajukArab: 'بَابُ التَّوْحِيدِ وَمَا جَاءَ فِي حَقِّ اللَّهِ عَلَى الْعِبَادِ',
        petikanArab: 'وَمَا خَلَقْتُ الْجِنَّ وَالْإِنْسَ إِلَّا لِيَعْبُدُونِ',
        terjemahanPetikan:
          'Dan tidaklah Aku menciptakan jin dan manusia melainkan untuk mereka menyembah dan beribadah kepada-Ku.',
        huraianBab:
          'Menjelaskan hikmah utama penciptaan manusia dan jin serta hadis Mu’adz bin Jabal tentang hak Allah ke atas hamba (menyembah-Nya dan tidak menyekutukan-Nya) dan hak hamba ke atas Allah.',
        kaedahUtama: 'Ibadah hanya sah apabila disertai tauhid dan bebas daripada syirik.',
        quranRef: { surahNum: 51, ayahNum: 56, label: 'Adz-Dzariyat 51:56' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab Keutamaan Tauhid dan Dosa-Dosa Yang Dihapuskan Olehnya',
        tajukArab: 'بَابُ فَضْلِ التَّوْحِيدِ وَمَا يُكَفِّرُ مِنَ الذُّنُوبِ',
        petikanArab: 'الَّذِينَ آمَنُوا وَلَمْ يَلْبِسُوا إِيمَانَهُمْ بِظُلْمٍ أُولَٰئِكَ لَهُمُ الْأَمْنُ وَهُمْ مُهْتَدُونَ',
        terjemahanPetikan:
          'Orang-orang yang beriman dan tidak mencampuradukkan iman mereka dengan kezaliman (syirik), mereka itulah orang-orang yang mendapat keamanan dan merekalah orang-orang yang mendapat petunjuk.',
        huraianBab:
          'Menghuraikan hadis ‘Ubadah bin al-Samit dan hadis ‘Itban bin Malik bahawa kesempurnaan tauhid dan keikhlasan kalimah La ilaha illallah menghapuskan dosa serta menyelamatkan daripada api neraka.',
        kaedahUtama: 'Kezaliman paling besar (al-zulm al-akbar) dalam ayat ini ditafsirkan oleh Nabi ﷺ sebagai syirik (Surah Luqman 31:13).',
        quranRef: { surahNum: 6, ayahNum: 82, label: 'Al-An’am 6:82' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab Takut Kepada Syirik (Syirik Besar & Syirik Kecil)',
        tajukArab: 'بَابُ الْخَوْفِ مِنَ الشِّرْكِ',
        petikanArab: 'إِنَّ اللَّهَ لَا يَغْفِرُ أَنْ يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَنْ يَشَاءُ',
        terjemahanPetikan:
          'Sesungguhnya Allah tidak akan mengampunkan dosa syirik mempersekutukan-Nya (jika tidak bertaubat), dan akan mengampunkan dosa selain itu bagi sesiapa yang dikehendaki-Nya.',
        huraianBab:
          'Membawakan doa Nabi Ibrahim a.s. agar dijauhkan daripada syirik serta hadis Mahmud bin Labid: "Sesuatu yang paling aku takuti menimpa kamu ialah syirik kecil, iaitu riyak."',
        kaedahUtama: 'Jika para nabi dan solihin sendiri berdoa agar dijauhkan daripada syirik, maka setiap mukmin wajib lebih berwaspada.',
        quranRef: { surahNum: 4, ayahNum: 48, label: 'An-Nisa’ 4:48' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab Dakwah Kepada Syahadah La Ilaha Illallah',
        tajukArab: 'بَابُ الدُّعَاءِ إِلَى شَهَادَةِ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ',
        petikanArab: 'قُلْ هَٰذِهِ سَبِيلِي أَدْعُو إِلَى اللَّهِ ۚ عَلَىٰ بَصِيرَةٍ أَنَا وَمَنِ اتَّبَعَنِي',
        terjemahanPetikan:
          'Katakanlah (wahai Muhammad): Inilah jalanku, aku dan orang-orang yang mengikutiku mengajak manusia kepada Allah dengan basirah (ilmu dan keyakinan yang nyata).',
        huraianBab:
          'Memetik wasiat Rasulullah ﷺ ketika mengutus Mu’adz bin Jabal ke Yaman agar perkara pertama yang diserukan ialah tauhid sebelum kewajipan solat dan zakat.',
        kaedahUtama: 'Tauhid merupakan kewajipan pertama dan asas kepada seluruh amalan syariat.',
        quranRef: { surahNum: 12, ayahNum: 108, label: 'Yusuf 12:108' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab Ibadah Hati: Mahabbah (Cinta), Khauf (Takut), Raja’ (Harap) & Tawakal',
        tajukArab: 'بَابُ مَحَبَّةِ اللَّهِ وَالْخَوْفِ مِنْهُ وَالتَّوَكُّلِ عَلَيْهِ',
        petikanArab: 'وَعَلَى اللَّهِ فَتَوَكَّلُوا إِنْ كُنْتُمْ مُؤْمِنِينَ',
        terjemahanPetikan: 'Dan hanya kepada Allah hendaklah kamu bertawakal, jika benar kamu orang-orang yang beriman.',
        huraianBab:
          'Merangkum bab-bab berkaitan ibadah batin: cinta tertinggi hanya untuk Allah, takut yang bersifat pengagungan, tawakal sepenuhnya kepada Allah, serta sabar atas takdir-Nya.',
        kaedahUtama: 'Amalan hati merupakan roh kepada ibadah zahir dan kemuncak Tauhid Uluhiyyah.',
        quranRef: { surahNum: 5, ayahNum: 23, label: 'Al-Ma’idah 5:23' },
      },
      {
        noBab: 6,
        tajukBab: 'Bab Menjaga Adab Terhadap Nama, Sifat, dan Keagungan Takdir Allah',
        tajukArab: 'بَابُ تَعْظِيمِ أَسْمَاءِ اللَّهِ وَحِفْظِ الْأَلْفَاظِ وَالْأَدَبِ مَعَ الْقَدَرِ',
        petikanArab: 'وَمَا قَدَرُوا اللَّهَ حَقَّ قَدْرِهِ وَالْأَرْضُ جَمِيعًا قَبْضَتُهُ يَوْمَ الْقِيَامَةِ',
        terjemahanPetikan:
          'Dan mereka tidak mengagungkan Allah dengan pengagungan yang sewajarnya, padahal bumi seluruhnya dalam genggaman kuasa-Nya pada hari kiamat.',
        huraianBab:
          'Merangkumi bab-bab akhir Kitab al-Tauhid tentang larangan mencela masa/angin, larangan berkata "Kalau" untuk menyesali takdir, larangan bersumpah selain nama Allah, dan pengagungan terhadap kekuasaan Allah.',
        kaedahUtama: 'Kesempurnaan tauhid menuntut pemeliharaan lisan daripada sebarang ungkapan yang mengurangkan pengagungan kepada Allah.',
        quranRef: { surahNum: 39, ayahNum: 67, label: 'Az-Zumar 39:67' },
      },
      {
        noBab: 7,
        tajukBab: 'Bab Larangan Tangkal, Ruqyah Syirik, Sihir, Perdukunan & Tathayyur',
        tajukArab: 'بَابُ مَا جَاءَ فِي الرُّقَى وَالتَّمَائِمِ وَالتِّوَلَةِ وَالْكُهَّانِ وَالتَّطَيُّرِ',
        petikanArab: 'مَنْ عَلَّقَ تَمِيمَةً فَقَدْ أَشْرَكَ',
        terjemahanPetikan: 'Sesiapa yang menggantungkan tangkal azimat (dengan kepercayaan ia memberi kesan selain Allah), maka sesungguhnya dia telah berbuat syirik.',
        huraianBab:
          'Merangkumi Bab 7 hingga Bab 30 dalam Kitab al-Tauhid berkaitan penjagaan akidah daripada kebergantungan kepada tangkal, sihir, ramalan nasib, bintang (istisqa’ bi al-anwa’), dan kepercayaan sial (tathayyur).',
        kaedahUtama: 'Merawat penyakit dan menolak mudarat wajib melalui sebab syarie atau sebab tabi‘i yang sah serta tawakal penuh kepada Allah.',
        quranRef: { surahNum: 10, ayahNum: 107, label: 'Yunus 10:107' },
      },
      {
        noBab: 8,
        tajukBab: 'Bab Larangan Ghuluw Terhadap Kubur Solihin, Sumpah Selain Allah & Syafaat Syirik',
        tajukArab: 'بَابُ مَا جَاءَ فِي الْغُلُوِّ فِي الْقُبُورِ وَالْحَلِفِ بِغَيْرِ اللَّهِ وَالشَّفَاعَةِ',
        petikanArab: 'لَا تَجْعَلُوا قَبْرِي عِيدًا، وَصَلُّوا عَلَيَّ فَإِنَّ صَلَاتَكُمْ تَبْلُغُنِي حَيْثُ كُنْتُمْ',
        terjemahanPetikan: 'Janganlah kamu menjadikan kuburku sebagai tempat perayaan yang dikerumuni, dan berselawatlah ke atasku kerana selawatmu sampai kepadaku di mana jua kamu berada.',
        huraianBab:
          'Menjelaskan bab-bab pertengahan hingga akhir Kitab al-Tauhid mengenai saddu al-dzara’i’ (menutup pintu menuju syirik) seperti larangan membina binaan atas kubur, larangan bersumpah selain nama Allah, dan syarat syafaat di akhirat.',
        kaedahUtama: 'Syafaat seluruhnya milik Allah dan hanya berlaku setelah keizinan-Nya dan keredaan-Nya kepada pemberi dan penerima syafaat.',
        quranRef: { surahNum: 39, ayahNum: 44, label: 'Az-Zumar 39:44' },
      },
    ],
  },
  {
    id: 'qawaid-muthla-uthaymin',
    urutan: 3,
    group: 'tiga-paksi',
    groupLabel: "Rububiyyah, Uluhiyyah & Asma' wa Sifat",
    judul: "Al-Qawa'id al-Muthla fi Sifat Allah wa Asma'ihi al-Husna — Muhammad bin Salih al-'Uthaymin",
    judulArab: 'الْقَوَاعِدُ الْمُثْلَى فِي صِفَاتِ اللَّهِ وَأَسْمَائِهِ الْحُسْنَى',
    pengarang: "Syeikh Muhammad bin Salih al-'Uthaymin",
    tahunWafat: 'w. 1421 H',
    fokusRingkas:
      "Kaedah-kaedah utama berkaitan penetapan dan kefahaman Asma' wa Sifat Allah SWT.",
    anggaranJilidAtauBab: '1 Jilid · 4 Fasal Utama (8 Poin · 5 Indeks · 7+7+4 Kaedah)',
    metodologiKitab:
      'Menyusun disiplin Tauhid Asma’ wa Sifat dalam bentuk kaedah-kaedah usul (qawa’id kulliyyah) yang bernombor, ringkas, dan bersandarkan dalil Al-Quran serta Sunnah.',
    kedudukanIlmiah:
      'Karya metodologi moden paling sistematik untuk memahami kaedah berinteraksi dengan nama-nama dan sifat-sifat Allah tanpa tahrif, ta’thil, takyif, dan tamthil.',
    linkedQuranRefs: [
      { surahNum: 7, ayahNum: 180, label: 'Al-A’raf 7:180' },
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 17, ayahNum: 110, label: 'Al-Isra’ 17:110' },
    ],
    linkedHadithIds: ['baihaqi-21301', 'ibnu-hibban-469'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Fasal Pertama: 7 Kaedah Berkaitan Nama-Nama Allah (Al-Asma’ Al-Husna)',
        tajukArab: 'الْفَصْلُ الْأَوَّلُ: قَوَاعِدُ فِي أَسْمَاءِ اللَّهِ تَعَالَى (سَبْعُ قَوَاعِدَ)',
        petikanArab: 'وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا',
        terjemahanPetikan:
          'Dan Allah mempunyai nama-nama yang baik (yang mulia), maka serulah (dan berdoalah) kepada-Nya dengan menyebut nama-nama itu.',
        huraianBab:
          '(1) Semua nama Allah adalah Husna (puncak keindahan); (2) Nama-nama Allah bersifat tauqifiyyah (berdasarkan nas Al-Quran & Sunnah); (3) Nama Allah tidak terhad kepada bilangan tertentu sahaja; (4) Setiap nama menunjukkan Dzat, sifat yang terkandung, dan kesannya jika transitif.',
        kaedahUtama: 'Nama-nama Allah adalah "A’lam wa Awsaf" (nama khas yang sekaligus mengandungi sifat kesempurnaan).',
        quranRef: { surahNum: 7, ayahNum: 180, label: 'Al-A’raf 7:180' },
      },
      {
        noBab: 2,
        tajukBab: 'Fasal Kedua: 7 Kaedah Berkaitan Sifat-Sifat Allah SWT',
        tajukArab: 'الْفَصْلُ الثَّانِي: قَوَاعِدُ فِي صِفَاتِ اللَّهِ تَعَالَى (سَبْعُ قَوَاعِدَ)',
        petikanArab: 'وَلِلَّهِ الْمَثَلُ الْأَعْلَىٰ ۚ وَهُوَ الْعَزِيزُ الْحَكِيمُ',
        terjemahanPetikan:
          'Dan bagi Allah jualah sifat yang tertinggi (kesempurnaan mutlak); dan Dialah Yang Maha Kuasa, lagi Maha Bijaksana.',
        huraianBab:
          '(1) Semua sifat Allah adalah sifat kesempurnaan; (2) Bab sifat lebih luas daripada bab nama; (3) Sifat terbahagi kepada Thubutiyyah (penetapan) dan Salbiyyah (penafian kekurangan yang mengandungi kesempurnaan lawannya); (4) Sifat Thubutiyyah terbahagi kepada Dzatiyyah dan Fi’liyyah; (5) Wajib menjauhi Tamthil dan Takyif.',
        kaedahUtama: 'Setiap sifat penafian (salbiyyah) dalam Al-Quran bertujuan menetapkan kesempurnaan sifat lawannya bagi Allah.',
        quranRef: { surahNum: 16, ayahNum: 60, label: 'An-Nahl 16:60' },
      },
      {
        noBab: 3,
        tajukBab: 'Fasal Ketiga: 4 Kaedah Berkaitan Dalil-Dalil Asma’ wa Sifat',
        tajukArab: 'الْفَصْلُ الثَّالِثُ: قَوَاعِدُ فِي أَدِلَّةِ الْأَسْمَاءِ وَالصِّفَاتِ (أَرْبَعُ قَوَاعِدَ)',
        petikanArab: 'وَأَنْزَلْنَا إِلَيْكَ الذِّكْرَ لِتُبَيِّنَ لِلنَّاسِ مَا نُزِّلَ إِلَيْهِمْ',
        terjemahanPetikan:
          'Dan Kami turunkan kepadamu Al-Quran agar engkau menerangkan kepada manusia apa yang telah diturunkan kepada mereka.',
        huraianBab:
          '(1) Dalil penetapan nama dan sifat hanyalah Al-Quran dan Sunnah; (2) Memahami nas sifat mengikut makna zahir bahasa Arab yang layak bagi keagungan Allah tanpa tasybih; (3) Makna sifat diketahui dari sudut bahasa, manakala hakikat kaifiyatnya diserahkan kepada ilmu Allah.',
        kaedahUtama: 'Persamaan lafaz nama antara Pencipta dan makhluk tidak sekali-kali bererti persamaan hakikat.',
        quranRef: { surahNum: 16, ayahNum: 44, label: 'An-Nahl 16:44' },
      },
      {
        noBab: 4,
        tajukBab: 'Fasal Keempat: Penolakan Terhadap Tahrif, Ta’thil, Takyif & Tamthil',
        tajukArab: 'الْفَصْلُ الرَّابِعُ: تَحْقِيقُ الْمَنْهَجِ السَّدِيدِ وَدَفْعُ التَّمْثِيلِ وَالتَّعْطِيلِ',
        petikanArab: 'فَلَا تَضْرِبُوا لِلَّهِ الْأَمْثَالَ ۚ إِنَّ اللَّهَ يَعْلَمُ وَأَنْتُمْ لَا تَعْلَمُونَ',
        terjemahanPetikan:
          'Maka janganlah kamu mengadakan perbandingan-perbandingan bagi Allah; sesungguhnya Allah mengetahui sedang kamu tidak mengetahui.',
        huraianBab:
          'Menjelaskan keseimbangan pegangan Ahli Sunnah yang berada di tengah-tengah antara golongan Musyabbihah (yang menyerupakan Allah dengan makhluk) dan Mu’atthilah (yang menafikan sifat-sifat Allah).',
        kaedahUtama: 'Al-Mu’atthil menyembah ketiadaan, Al-Mumathil menyembah berhala bayangan, manakala Al-Muwahhid menyembah Tuhan Yang Maha Esa.',
        quranRef: { surahNum: 16, ayahNum: 74, label: 'An-Nahl 16:74' },
      },
      {
        noBab: 5,
        tajukBab: 'Fasal Tambahan: Tiga Jenis Dalalah Nama Allah (Muthabaqah, Tadhammun & Iltizam)',
        tajukArab: 'الْقَاعِدَةُ الثَّالِثَةُ وَالرَّابِعَةُ: دَلَالَةُ أَسْمَاءِ اللَّهِ بِالْمُطَابَقَةِ وَالتَّضَمُّنِ وَالِالْتِزَامِ',
        petikanArab: 'وَهُوَ الْغَفُورُ الْوَدُودُ * ذُو الْعَرْشِ الْمَجِيدُ * فَعَّالٌ لِمَا يُرِيدُ',
        terjemahanPetikan: 'Dan Dialah Yang Maha Pengampun, lagi Maha Pengasih; Pemilik Arasy yang mulia; Yang Berkuasa melakukan segala yang dikehendaki-Nya.',
        huraianBab:
          'Memperincikan bagaimana satu nama Allah seperti Al-Khaliq menunjukkan Dzat dan sifat mencipta (Muthabaqah), menunjukkan salah satunya secara khusus (Tadhammun), serta mewajibkan sifat Ilmu dan Qudrah (Iltizam).',
        kaedahUtama: 'Memahami tiga dalalah membuka kefahaman luas tentang kesempurnaan sifat Allah daripada satu nama yang mulia.',
        quranRef: { surahNum: 85, ayahNum: 14, label: 'Al-Buruj 85:14–16' },
      },
      {
        noBab: 6,
        tajukBab: 'Fasal Penutup: Jawapan Ilmiah Terhadap 15 Syubhat Ta’wil Nas Sifat',
        tajukArab: 'فَصْلٌ فِي دَفْعِ الشُّبُهَاتِ وَتَحْقِيقِ نُصُوصِ الْمَعِيَّةِ وَالِاسْتِوَاءِ',
        petikanArab: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ',
        terjemahanPetikan: 'Dan Dia bersama kamu di mana sahaja kamu berada; dan Allah Maha Melihat akan segala yang kamu kerjakan.',
        huraianBab:
          'Menghimpunkan penyelesaian terhadap kekeliruan ayat Ma‘iyyah (Allah bersama hamba dengan ilmu, pendengaran, penglihatan, dan pertolongan-Nya tanpa bercampur dengan makhluk), hadis Jariyah, serta hadis Nuzul.',
        kaedahUtama: 'Menggabungkan ayat Al-‘Uluww dan ayat Al-Ma‘iyyah secara serentak tanpa mempertentangkan nas wahyu.',
        quranRef: { surahNum: 57, ayahNum: 4, label: 'Al-Hadid 57:4' },
      },
    ],
  },
  {
    id: 'aqidah-wasitiyyah-ibn-taymiyyah',
    urutan: 4,
    group: 'tiga-paksi',
    groupLabel: "Rububiyyah, Uluhiyyah & Asma' wa Sifat",
    judul: "Al-'Aqidah al-Wasitiyyah — Ibn Taymiyyah",
    judulArab: 'الْعَقِيدَةُ الْوَاسِطِيَّةُ',
    pengarang: "Syeikhul Islam Taqiyyuddin Ahmad bin 'Abd al-Halim Ibn Taymiyyah",
    tahunWafat: 'w. 728 H',
    fokusRingkas:
      "Rujukan asas perbahasan Rububiyyah, Uluhiyyah, dan Asma' wa Sifat serta prinsip pertengahan (wasatiyyah) Ahli Sunnah Wal Jamaah.",
    anggaranJilidAtauBab: '1 Matan Padat · 7 Fasal Penuh (10 Poin Matan & Syarah)',
    metodologiKitab:
      'Ditulis atas permintaan seorang qadi dari daerah Wasit (Iraq) dengan menghimpunkan ayat-ayat Al-Quran, hadis-hadis sahih, serta ijmak generasi awal tentang seluruh rukun iman dan prinsip Ahli Sunnah.',
    kedudukanIlmiah:
      'Matan ringkas yang merangkum keseluruhan usul akidah: Asma’ wa Sifat, Iman & Amal, Takdir, Hari Akhirat, Karamah Wali, sikap terhadap Sahabat, serta akhlak dan amar makruf nahi mungkar.',
    linkedQuranRefs: [
      { surahNum: 112, ayahNum: 1, label: 'Al-Ikhlas 112:1–4' },
      { surahNum: 2, ayahNum: 255, label: 'Al-Baqarah 2:255' },
      { surahNum: 2, ayahNum: 143, label: 'Al-Baqarah 2:143' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55', 'tirmidzi-2516'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1: Mukadimah Manhaj Ahli Sunnah Wal Jamaah (Al-Firqah Al-Najiyah)',
        tajukArab: 'مُقَدِّمَةٌ فِي أُصُولِ أَهْلِ السُّنَّةِ وَالْجَمَاعَةِ',
        petikanArab: 'وَمِنَ الْإِيمَانِ بِاللَّهِ: الْإِيمَانُ بِمَا وَصَفَ بِهِ نَفْسَهُ فِي كِتَابِهِ، وَبِمَا وَصَفَهُ بِهِ رَسُولُهُ مُحَمَّدٌ ﷺ، مِنْ غَيْرِ تَحْرِيفٍ وَلَا تَعْطِيلٍ، وَمِنْ غَيْرِ تَكْيِيفٍ وَلَا تَمْثِيلٍ',
        terjemahanPetikan:
          'Termasuk beriman kepada Allah ialah beriman dengan segala sifat yang Allah sifatkan diri-Nya dalam Kitab-Nya dan yang disifatkan oleh Rasul-Nya ﷺ, tanpa tahrif, tanpa ta’thil, tanpa takyif, dan tanpa tamthil.',
        huraianBab:
          'Meletakkan kaedah asas dalam memahami sifat-sifat Allah serta menghimpunkan Surah Al-Ikhlas (yang menyamai sepertiga Al-Quran) dan Ayat Kursi (penghulu ayat Al-Quran) sebagai paksi tauhid.',
        kaedahUtama: 'Berpegang kepada nas wahyu dengan penyucian mutlak daripada penyerupaan makhluk.',
        quranRef: { surahNum: 112, ayahNum: 1, label: 'Al-Ikhlas 112:1–4' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2: Himpunan Dalil Sifat Ilmu, Qudrah, Hayat, Sama’, Basar, Kalam & Mahabbah',
        tajukArab: 'فَصْلٌ فِي آيَاتِ الصِّفَاتِ وَأَحَادِيثِ الرَّسُولِ ﷺ الصَّحِيحَةِ',
        petikanArab: 'وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ',
        terjemahanPetikan: 'Dan berbuat baiklah kamu, sesungguhnya Allah mencintai orang-orang yang berbuat ihsan.',
        huraianBab:
          'Menyenaraikan ayat-ayat Al-Quran mengikut kelompok sifat: Ilmu, Quwwah, Rahmah, Mahabbah (Allah mencintai orang bertakwa, bertaubat, sabar, dan adil), Ridha, serta Kalam.',
        kaedahUtama: 'Sunnah yang sahih menafsirkan dan memperincikan ketetapan Al-Quran.',
        quranRef: { surahNum: 2, ayahNum: 195, label: 'Al-Baqarah 2:195' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3: Kedudukan Pertengahan (Wasatiyyah) Ahli Sunnah Dalam 5 Bab Akidah',
        tajukArab: 'فَصْلٌ: وَأَهْلُ السُّنَّةِ وَسَطٌ فِي فِرَقِ الْأُمَّةِ كَمَا أَنَّ الْأُمَّةَ وَسَطٌ بَيْنَ الْأُمَمِ',
        petikanArab: 'وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا',
        terjemahanPetikan: 'Dan demikianlah Kami telah menjadikan kamu (umat Islam) satu umat yang pertengahan dan adil.',
        huraianBab:
          'Ahli Sunnah berada di tengah-tengah dalam 5 bab: (1) Sifat Allah: antara Jahmiyyah dan Musyabbihah; (2) Perbuatan/Qadar: antara Qadariyyah dan Jabariyyah; (3) Ancaman Dosa: antara Murji’ah dan Wa’idiyyah/Khawarij; (4) Nama Iman & Agama: antara Haruriyyah/Mu’tazilah dan Murji’ah; (5) Sahabat Nabi ﷺ: antara Rafidhah dan Khawarij.',
        kaedahUtama: 'Kebenaran sentiasa berada pada kesederhanaan ilmu antara dua kutub pelampauan.',
        quranRef: { surahNum: 2, ayahNum: 143, label: 'Al-Baqarah 2:143' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4: Beriman Kepada Hari Akhirat, Syafaat Nabi ﷺ & Melihat Allah Di Syurga',
        tajukArab: 'فَصْلٌ فِي الْإِيمَانِ بِالْيَوْمِ الْآخِرِ وَالشَّفَاعَةِ وَرُؤْيَةِ الْمُؤْمِنِينَ لِرَبِّهِمْ',
        petikanArab: 'وُجُوهٌ يَوْمَئِذٍ نَاضِرَةٌ * إِلَىٰ رَبِّهَا نَاظِرَةٌ',
        terjemahanPetikan: 'Wajah-wajah (orang mukmin) pada hari itu berseri-seri, memandang kepada Tuhannya.',
        huraianBab:
          'Merangkumi fitnah dan nikmat kubur, kebangkitan, Hisab, Mizan, Haudh (Telaga Nabi ﷺ), Sirat, tiga jenis Syafaat Rasulullah ﷺ, serta nikmat agung melihat Allah SWT di dalam syurga.',
        kaedahUtama: 'Beriman dengan seluruh peristiwa ghaib selepas kematian sebagaimana sabit dalam hadis mutawatir.',
        quranRef: { surahNum: 75, ayahNum: 22, label: 'Al-Qiyamah 75:22–23' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab 5: Beriman Kepada Qada’ dan Qadar (4 Martabat Takdir)',
        tajukArab: 'فَصْلٌ فِي الْإِيمَانِ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ وَمَرَاتِبِهِ الْأَرْبَعِ',
        petikanArab: 'إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ',
        terjemahanPetikan: 'Sesungguhnya Kami menciptakan tiap-tiap sesuatu menurut takdir (ukuran) yang telah ditentukan.',
        huraianBab:
          'Empat martabat beriman kepada takdir: (1) Al-‘Ilm (Ilmu Allah yang azali); (2) Al-Kitabah (Penulisan di Lauh Mahfuz); (3) Al-Masyi’ah (Kehendak Allah yang pasti terlaksana); (4) Al-Khalq (Penciptaan segala zat dan perbuatan), disertai penetapan ikhtiar dan usaha bagi hamba.',
        kaedahUtama: 'Hamba mempunyai kehendak dan usaha yang berada di bawah kehendak dan kekuasaan Allah SWT.',
        quranRef: { surahNum: 54, ayahNum: 49, label: 'Al-Qamar 54:49' },
      },
      {
        noBab: 6,
        tajukBab: 'Bab 6: Hakikat Iman, Kemuliaan Sahabat & Akhlak Ahli Sunnah',
        tajukArab: 'فَصْلٌ فِي حَقِيقَةِ الْإِيمَانِ وَفَضْلِ الصَّحَابَةِ وَأَخْلَاقِ أَهْلِ السُّنَّةِ',
        petikanArab: 'إِنَّمَا الْمُؤْمِنُونَ الَّذِينَ إِذَا ذُكِرَ اللَّهُ وَجِلَتْ قُلُوبُهُمْ وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا',
        terjemahanPetikan:
          'Sesungguhnya orang-orang yang beriman itu ialah mereka yang apabila disebut nama Allah gementarlah hati mereka, dan apabila dibacakan ayat-ayat-Nya bertambahlah iman mereka.',
        huraianBab:
          'Menegaskan bahawa iman ialah ucapan dan amalan yang bertambah dengan ketaatan serta berkurang dengan kemaksiatan; mencintai seluruh Sahabat dan Ahlul Bait Nabi ﷺ; membenarkan karamah para wali; serta mengajak kepada akhlak mulia, kesatuan umat, dan amar makruf nahi mungkar.',
        kaedahUtama: 'Kesempurnaan akidah dizahirkan melalui kemuliaan akhlak, keadilan, dan pemeliharaan jamaah umat Islam.',
        quranRef: { surahNum: 8, ayahNum: 2, label: 'Al-Anfal 8:2' },
      },
      {
        noBab: 7,
        tajukBab: 'Bab 7: Ahadith Sifat Yang Sahih & Prinsip Ahlul Bait Serta Karamah Wali',
        tajukArab: 'فَصْلٌ فِي أَحَادِيثِ الصِّفَاتِ وَمَوْقِفِ أَهْلِ السُّنَّةِ مِنْ آلِ الْبَيْتِ وَكَرَامَاتِ الْأَوْلِيَاءِ',
        petikanArab: 'يَنْزِلُ رَبُّنَا تَبَارَكَ وَتَعَالَى كُلَّ لَيْلَةٍ إِلَى السَّمَاءِ الدُّنْيَا حِينَ يَبْقَى ثُلُثُ اللَّيْلِ الْآخِرُ',
        terjemahanPetikan: 'Tuhan kita Yang Maha Berkat dan Maha Tinggi turun ke langit dunia pada setiap malam ketika tinggal sepertiga malam yang akhir.',
        huraianBab:
          'Ibn Taymiyyah menghimpunkan hadis-hadis sifat yang muttafaqun ‘alaih seperti hadis Nuzul, gembira dengan taubat hamba, serta menegaskan kewajipan memuliakan Ahlul Bait Nabi ﷺ dan mengiktiraf karamah wali yang berlandaskan Al-Quran dan Sunnah.',
        kaedahUtama: 'Ahli Sunnah mencintai seluruh Sahabat dan Ahlul Bait tanpa ghuluw (melampau) dan tanpa jafa’ (mengabaikan hak mereka).',
        quranRef: { surahNum: 10, ayahNum: 62, label: 'Yunus 10:62–64' },
      },
      {
        noBab: 8,
        tajukBab: 'Bab 8: Manhaj Al-I‘tisam, Taat Ulil Amri Dalam Makruf & Kesatuan Jamaah',
        tajukArab: 'فَصْلٌ فِي لُزُومِ الْجَمَاعَةِ وَطَاعَةِ وُلَاةِ الْأَمْرِ فِي الْمَعْرُوفِ وَالْأَمْرِ بِالْمَعْرُوفِ',
        petikanArab: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ',
        terjemahanPetikan: 'Dan hendaklah kamu bertolong-tolongan untuk membuat kebajikan dan bertakwa, dan janganlah kamu bertolong-tolongan pada melakukan dosa dan pencerobohan.',
        huraianBab:
          'Menutup matan Al-Wasitiyyah dengan prinsip amar makruf nahi mungkar dengan hikmah, menunaikan solat Jumaat dan jihad di bawah pemimpin Islam, sabar atas ujian, serta memelihara keadilan dan akhlak mulia dalam masyarakat.',
        kaedahUtama: 'Akidah yang sahih membuahkan kesejahteraan sosial, kesatuan ummah, dan kepatuhan kepada syariat.',
        quranRef: { surahNum: 5, ayahNum: 2, label: 'Al-Ma’idah 5:2' },
      },
    ],
  },
  {
    id: 'fiqh-asma-husna-abbad',
    urutan: 5,
    group: 'tiga-paksi',
    groupLabel: "Rububiyyah, Uluhiyyah & Asma' wa Sifat",
    judul: "Fiqh al-Asma' al-Husna — 'Abd al-Razzaq al-'Abbad al-Badr",
    judulArab: 'فِقْهُ الْأَسْمَاءِ الْحُسْنَى',
    pengarang: "Syeikh Prof. Dr. 'Abd al-Razzaq bin 'Abd al-Muhsin al-'Abbad al-Badr",
    tahunWafat: 'Ulama Kontemporari Madinah',
    fokusRingkas:
      "Kupasan mendalam nama-nama dan sifat-sifat Allah berserta kesan penghayatan ibadah (ta'abbud) dalam kehidupan mukmin.",
    anggaranJilidAtauBab: '1 Jilid Lengkap · 13 Bab Mukadimah + Asma’ul Husna (8 Poin · 6 Indeks)',
    metodologiKitab:
      'Memulakan kitab dengan 13 bab kaedah asas memahami Al-Asma’ Al-Husna, kemudian menghuraikan setiap nama Allah daripada sudut dalil Al-Quran dan Sunnah, makna bahasa, kandungan sifat, serta buah keimanan (atsar ta’abbudi) pada hati dan akhlak hamba.',
    kedudukanIlmiah:
      'Rujukan terbaik yang menghubungkan ilmu Tauhid Asma’ wa Sifat dengan penyucian jiwa (tazkiyatun nafs), kekhusyukan doa, dan ketenangan hati.',
    linkedQuranRefs: [
      { surahNum: 59, ayahNum: 22, label: 'Al-Hasyr 59:22–24' },
      { surahNum: 7, ayahNum: 180, label: 'Al-A’raf 7:180' },
      { surahNum: 20, ayahNum: 8, label: 'Taha 20:8' },
    ],
    linkedHadithIds: ['bukhari-1', 'baihaqi-21301', 'ibnu-hibban-469'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1: Kemuliaan Ilmu Asma’ul Husna & Tiga Martabat "Ihsa’" (Menghayatinya)',
        tajukArab: 'بَابُ شَرَفِ الْعِلْمِ بِأَسْمَاءِ اللَّهِ الْحُسْنَى وَمَرَاتِبِ إِحْصَائِهَا الثَّلَاثِ',
        petikanArab: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ',
        terjemahanPetikan:
          'Allah, tiada Tuhan yang berhak disembah melainkan Dia; bagi-Nyalah nama-nama yang terindah (Al-Asma’ Al-Husna).',
        huraianBab:
          'Kemuliaan sesuatu ilmu bergantung pada kemuliaan apa yang dipelajari (iaitu Allah SWT). Tiga martabat "Man Ahsaha" dalam hadis 99 nama ialah: (1) Menghafal lafaznya; (2) Memahami makna dan kandungannya; (3) Berdoa dan beribadah kepada Allah dengan tuntutan setiap nama tersebut.',
        kaedahUtama: 'Mengenal Allah melalui nama dan sifat-Nya adalah asas segala ilmu dan punca kecintaan kepada-Nya.',
        quranRef: { surahNum: 20, ayahNum: 8, label: 'Taha 20:8' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2: Kaedah Dalalah (Muthabaqah, Tadhammun & Iltizam) & Nama Berpasangan',
        tajukArab: 'بَابُ دَلَالَاتِ الْأَسْمَاءِ الْحُسْنَى وَالِاقْتِرَانِ بَيْنَ الِاسْمَيْنِ',
        petikanArab: 'وَاعْلَمُوا أَنَّ اللَّهَ غَنِيٌّ حَمِيدٌ',
        terjemahanPetikan: 'Dan ketahuilah sesungguhnya Allah Maha Kaya, lagi Maha Terpuji.',
        huraianBab:
          'Menjelaskan rahsia gandingan dua nama Allah di hujung ayat Al-Quran seperti Al-‘Aziz Al-Hakim (kekuasaan yang disertai hikmah sempurna), Al-Ghaniyy Al-Hamid (kekayaan mutlak disertai kepujian), dan Al-Ghafur Ar-Rahim.',
        kaedahUtama: 'Gabungan dua nama Allah menghasilkan makna kesempurnaan ketiga yang lebih agung.',
        quranRef: { surahNum: 2, ayahNum: 267, label: 'Al-Baqarah 2:267' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3: Kupasan Nama Induk: Allah, Ar-Rabb, Ar-Rahman & Ar-Rahim',
        tajukArab: 'بَابُ فِقْهِ اسْمِ (اللَّهِ) وَ(الرَّبِّ) وَ(الرَّحْمَٰنِ الرَّحِيمِ)',
        petikanArab: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ * الرَّحْمَٰنِ الرَّحِيمِ',
        terjemahanPetikan:
          'Segala puji tertentu bagi Allah, Tuhan yang memelihara dan mentadbirkan sekalian alam, Yang Maha Pemurah, lagi Maha Mengasihani.',
        huraianBab:
          'Lafaz "Allah" merujuk kepada Al-Ma’luh (Tuhan yang disembah dengan penuh cinta dan pengagungan); "Ar-Rabb" merujuk kepada Pencipta dan Pentadbir; manakala "Ar-Rahman Ar-Rahim" merujuk kepada keluasan rahmat-Nya yang menjadi asas hubungan Allah dengan makhluk.',
        kaedahUtama: 'Seluruh nama-nama Allah yang lain kembali kepada tiga nama induk dalam Surah Al-Fatihah ini.',
        quranRef: { surahNum: 1, ayahNum: 2, label: 'Al-Fatihah 1:2–3' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4: Kupasan Nama Keagungan & Kekuasaan: Al-Malik, Al-Quddus, As-Salam, Al-‘Aziz, Al-Jabbar',
        tajukArab: 'بَابُ أَسْمَاءِ الْعَظَمَةِ وَالْمُلْكِ وَالتَّقْدِيسِ: الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ',
        petikanArab: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ',
        terjemahanPetikan:
          'Dialah Allah, yang tiada Tuhan melainkan Dia; Yang Menguasai (Al-Malik), Yang Maha Suci (Al-Quddus), Yang Maha Sejahtera (As-Salam), Yang Melimpahkan Keamanan (Al-Mu’min), Yang Maha Memelihara (Al-Muhaimin), Yang Maha Perkasa (Al-‘Aziz), Yang Maha Berkuasa Memulihkan (Al-Jabbar), Yang Memiliki Segala Keagungan (Al-Mutakabbir).',
        huraianBab:
          'Menghuraikan bagaimana nama Al-Quddus dan As-Salam menyucikan Allah daripada segala aib, manakala Al-Jabbar juga bermaksud Yang Memulihkan hati orang yang patah semangat dan menolong orang yang lemah.',
        kaedahUtama: 'Menghayati nama-nama keagungan melahirkan rasa tawaduk, tawakal, dan bebas daripada kebergantungan kepada makhluk.',
        quranRef: { surahNum: 59, ayahNum: 23, label: 'Al-Hasyr 59:23' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab 5: Kupasan Nama Ilmu & Pengawasan: Al-‘Alim, Al-Khabir, As-Sami’, Al-Basir, Ar-Raqib',
        tajukArab: 'بَابُ أَسْمَاءِ الْعِلْمِ وَالْإِحَاطَةِ: الْعَلِيمُ الْخَبِيرُ السَّمِيعُ الْبَصِيرُ الرَّقِيبُ الشَّهِيدُ',
        petikanArab: 'أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ',
        terjemahanPetikan:
          'Tidakkah Allah yang menciptakan sekalian makhluk itu mengetahui (segala-galanya)? Sedang Dialah Yang Maha Halus urusan-Nya, lagi Maha Mendalam pengetahuan-Nya.',
        huraianBab:
          'Membentuk maqam Muraqabah dan Ihsan dalam diri mukmin kerana menyedari Allah Maha Mendengar bisikan doa, Maha Melihat gerak-geri, dan Maha Mengetahui lintasan hati.',
        kaedahUtama: 'Buah keimanan kepada nama As-Sami’, Al-Basir, dan Al-‘Alim ialah menjaga anggota zahir dan batin daripada maksiat.',
        quranRef: { surahNum: 67, ayahNum: 14, label: 'Al-Mulk 67:14' },
      },
      {
        noBab: 6,
        tajukBab: 'Bab 6: Kupasan Nama Kelembutan & Kedermawanan: Al-Halim, Al-‘Afuww, Al-Ghafur, Al-Karim, Al-Wadud',
        tajukArab: 'بَابُ أَسْمَاءِ الْجُودِ وَالْمَغْفِرَةِ: الْحَلِيمُ الْعَفُوُّ الْغَفُورُ التَّوَّابُ الْكَرِيمُ الْوَدُودُ الشَّكُورُ',
        petikanArab: 'وَاسْتَغْفِرُوا رَبَّكُمْ ثُمَّ تُوبُوا إِلَيْهِ ۚ إِنَّ رَبِّي رَحِيمٌ وَدُودٌ',
        terjemahanPetikan:
          'Dan hendaklah kamu memohon ampun kepada Tuhan kamu, kemudian bertaubatlah kepada-Nya; sesungguhnya Tuhanku Maha Mengasihani, lagi Maha Pengasih (Al-Wadud).',
        huraianBab:
          'Mengupas bagaimana nama-nama pengampunan dan kasih sayang membuka pintu harapan (raja’) kepada setiap hamba untuk sentiasa bertaubat serta mendorong mukmin bersifat pemaaf dan pemurah terhadap sesama manusia.',
        kaedahUtama: 'Berdoa dengan memilih nama Allah yang bersesuaian dengan hajat doa (contohnya: "Allahumma innaka ‘Afuwwun tuhibbul ‘afwa fa’fu ‘anni").',
        quranRef: { surahNum: 11, ayahNum: 90, label: 'Hud 11:90' },
      },
      {
        noBab: 7,
        tajukBab: 'Bab 7: Kupasan Nama Ketinggian, Kekuatan & Pemberi Hidayah: Al-‘Aliyy, Al-Qawiyy, Al-Hadi, Al-Hakim',
        tajukArab: 'بَابُ أَسْمَاءِ الْعُلُوِّ وَالْقُوَّةِ وَالْهِدَايَةِ وَالْحِكْمَةِ: الْعَلِيُّ الْقَوِيُّ الْهَادِي الْحَكِيمُ',
        petikanArab: 'وَهُوَ الْعَلِيُّ الْعَظِيمُ',
        terjemahanPetikan: 'Dan Dialah Yang Maha Tinggi (darjat kemuliaan-Nya), lagi Maha Agung.',
        huraianBab:
          'Menjelaskan ketinggian Dzat, kedudukan, dan kekuasaan Allah (Al-‘Aliyy, Al-A‘la, Al-Muta‘al), kekuatan mutlak-Nya (Al-Qawiyy Al-Matin), serta hikmah-Nya yang meletakkan segala syariat dan takdir pada tempat yang paling tepat (Al-Hakim).',
        kaedahUtama: 'Meyakini Al-Hakim membimbing hamba untuk reda dengan hikmah takdir dan hukum syariat Allah.',
        quranRef: { surahNum: 2, ayahNum: 255, label: 'Al-Baqarah 2:255' },
      },
      {
        noBab: 8,
        tajukBab: 'Bab 8: Kupasan Nama Rezeki, Kecukupan & Pertolongan: Ar-Razzaq, Al-Fattah, Al-Wakil, Al-Kafi',
        tajukArab: 'بَابُ أَسْمَاءِ الرِّزْقِ وَالْكِفَايَةِ وَالتَّوَكُّلِ: الرَّزَّاقُ الْفَتَّاحُ الْوَكِيلُ الْكَافِي',
        petikanArab: 'إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ',
        terjemahanPetikan: 'Sesungguhnya Allah Dialah sahaja Yang Maha Pemberi Rezeki, Yang Mempunyai Kekuatan, lagi Yang Amat Kukuh kekuasaan-Nya.',
        huraianBab:
          'Mengupas rezeki zahir (harta dan kesihatan) serta rezeki batin (ilmu, iman, dan ketenangan hati), serta bagaimana penghayatan nama Al-Wakil dan Al-Kafi membebaskan hati daripada ketakutan kepada makhluk.',
        kaedahUtama: 'Rezeki yang paling agung ialah taufik iman dan hati yang kaya dengan sifat qana‘ah.',
        quranRef: { surahNum: 51, ayahNum: 58, label: 'Adz-Dzariyat 51:58' },
      },
    ],
  },

  // ============================================================================
  // KUMPULAN 2: 4 KITAB INDUK MANHAJ AL-MATURIDIYYAH
  // ============================================================================
  {
    id: 'tauhid-al-maturidi',
    urutan: 6,
    group: 'maturidiyyah',
    groupLabel: 'Manhaj Al-Maturidiyyah',
    judul: 'Kitab al-Tauhid — Abu Mansur al-Maturidi',
    judulArab: 'كِتَابُ التَّوْحِيدِ لِلْإِمَامِ أَبِي مَنْصُورٍ الْمَاتُرِيدِيِّ',
    pengarang: 'Imamul Huda Abu Mansur Muhammad bin Muhammad al-Maturidi al-Samarqandi',
    tahunWafat: 'w. 333 H',
    fokusRingkas:
      'Kitab induk utama manhaj Maturidiyyah yang mengasaskan epistemologi ilmu, dalil keesaan Tuhan, kenabian, dan qadar.',
    anggaranJilidAtauBab: '1 Jilid Induk Besar · 5 Bahagian Utama (Epistemologi, Ilahiyyat, Nubuwwat, Qada’ & Iman)',
    metodologiKitab:
      'Memulakan perbahasan akidah dengan teori ilmu (asbab al-‘ilm: pancaindera, khabar mutawatir/rasul, dan akal), kemudian membuktikan kebaharuan alam (huduth al-‘alam), keesaan dan sifat-sifat Allah, hikmah perbuatan Tuhan, kenabian, serta taklif hamba.',
    kedudukanIlmiah:
      'Teks pengasas tertinggi bagi aliran Ahli Sunnah Wal Jamaah Al-Maturidiyyah di Transoxiana (Samarqand & Bukhara) yang mengembangkan warisan Al-Fiqh Al-Akbar Imam Abu Hanifah.',
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 21, ayahNum: 22, label: 'Al-Anbiya’ 21:22' },
      { surahNum: 112, ayahNum: 1, label: 'Al-Ikhlas 112:1–4' },
    ],
    linkedHadithIds: ['muslim-55', 'ibnu-abi-syaibah-29164'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1: Epistemologi Islam — Tiga Sumber Ilmu (Al-Hawas, Al-Akhbar & Al-Nazar)',
        tajukArab: 'بَابُ مَآخِذِ الْعِلْمِ وَأَسْبَابِهِ الثَّلَاثَةِ: الْعِيَانُ وَالْأَخْبَارُ وَالنَّظَرُ',
        petikanArab: 'وَاللَّهُ أَخْرَجَكُمْ مِنْ بُطُونِ أُمَّهَاتِكُمْ لَا تَعْلَمُونَ شَيْئًا وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ',
        terjemahanPetikan:
          'Dan Allah mengeluarkan kamu dari perut ibu kamu dengan keadaan tidak mengetahui sesuatu pun, dan Dia mengurniakan kepada kamu pendengaran, penglihatan, serta hati (akal fikiran).',
        huraianBab:
          'Imam al-Maturidi merupakan pelopor yang memulakan kitab akidah dengan teori pengetahuan: (1) Al-‘Iyan/Al-Hawas (pancaindera yang sihat); (2) Al-Akhbar (berita mutawatir dan khabar para Rasul yang disokong mukjizat); (3) Al-Nazar/Al-‘Aql (penaakulan akal yang waras).',
        kaedahUtama: 'Menolak fahaman Sophist (yang meragui hakikat ilmu) dan menegaskan kesepaduan antara wahyu dan akal.',
        quranRef: { surahNum: 16, ayahNum: 78, label: 'An-Nahl 16:78' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2: Pembuktian Kebaharuan Alam (Huduth al-‘Alam) & Kewujudan Pencipta',
        tajukArab: 'بَابُ الدَّلِيلِ عَلَى حَدَثِ الْأَعْيَانِ وَإِثْبَاتِ الصَّانِعِ الْقَدِيمِ',
        petikanArab: 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ',
        terjemahanPetikan:
          'Adakah mereka telah tercipta dengan tiada yang menciptakannya, atau adakah mereka yang menciptakan diri mereka sendiri?',
        huraianBab:
          'Membuktikan bahawa jirim dan sifat-sifat alam (a’radh) sentiasa berubah, terbatas, dan saling memerlukan, maka mustahil alam wujud secara qadim dengan sendirinya; ia pasti dicipta oleh Pencipta Yang Qadim (Azali).',
        kaedahUtama: 'Perubahan dan kebergantungan alam menjadi bukti nyata kewujudan Allah Yang Maha Pencipta.',
        quranRef: { surahNum: 52, ayahNum: 35, label: 'At-Tur 52:35' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3: Dalil Keesaan Allah (Wahdaniyyah) & Penafian Tasybih',
        tajukArab: 'بَابُ تَوْحِيدِ الصَّانِعِ وَنَفْيِ التَّشْبِيهِ وَإِثْبَاتِ الصِّفَاتِ الْأَزَلِيَّةِ',
        petikanArab: 'لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا',
        terjemahanPetikan:
          'Sekiranya ada di langit dan di bumi tuhan-tuhan selain Allah, nescaya rosak binasalah kedua-duanya.',
        huraianBab:
          'Menggunakan Burhan al-Tamanu’ (Surah Al-Anbiya’ 21:22): keteraturan sistem langit dan bumi yang harmoni membuktikan Pentadbirnya hanyalah Satu, serta menetapkan sifat-sifat azali Allah termasuk sifat Takwin (mencipta) tanpa menyerupai makhluk.',
        kaedahUtama: 'Keteraturan kosmos adalah bukti rasional dan wahyu atas keesaan Pencipta.',
        quranRef: { surahNum: 21, ayahNum: 22, label: 'Al-Anbiya’ 21:22' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4: Hikmah Dalam Perbuatan Allah, Qada’ & Qadar, Serta Ikhtiar Hamba',
        tajukArab: 'بَابُ الْحِكْمَةِ فِي أَفْعَالِ اللَّهِ وَالْقَضَاءِ وَالْقَدَرِ وَفِعْلِ الْعَبْدِ',
        petikanArab: 'أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ',
        terjemahanPetikan:
          'Maka adakah kamu menyangka bahawa Kami menciptakan kamu dengan sia-sia, dan bahawa kamu tidak akan dikembalikan kepada Kami?',
        huraianBab:
          'Keistimewaan utama manhaj Maturidi ialah penegasan bahawa Allah Maha Bijaksana (Al-Hakim) dan segala perbuatan-Nya tidak pernah sunyi daripada hikmah; manakala hamba mempunyai ikhtiar dan kasb (usaha) yang menjadi asas tanggungjawab pahala dan dosa di bawah ciptaan Allah.',
        kaedahUtama: 'Allah menciptakan perbuatan hamba, manakala hamba memilih dan mengusahakannya (kasb) dengan ikhtiar.',
        quranRef: { surahNum: 23, ayahNum: 115, label: 'Al-Mu’minun 23:115' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab 5: Ithbat Al-Nubuwwat (Kenabian) & Hakikat Iman',
        tajukArab: 'بَابُ إِثْبَاتِ الرِّسَالَةِ وَالنُّبُوَّةِ وَحَقِيقَةِ الْإِيمَانِ',
        petikanArab: 'رُسُلًا مُبَشِّرِينَ وَمُنْذِرِينَ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَى اللَّهِ حُجَّةٌ بَعْدَ الرُّسُلِ',
        terjemahanPetikan:
          'Rasul-rasul (yang Kami utuskan itu semuanya) pembawa khabar gembira dan pembawa amaran, supaya tidak ada bagi manusia sesuatu hujah terhadap Allah sesudah mengutuskan Rasul-rasul itu.',
        huraianBab:
          'Membuktikan keperluan akal dan manusia terhadap pengutusan para Rasul untuk membimbing ibadah dan kemaslahatan hidup, serta menghuraikan bahawa teras iman ialah Tasdiq bil-Qalb (pembenaran hati yang yakin) dan Iqrar bil-Lisan.',
        kaedahUtama: 'Pelaku dosa besar (murtakib al-kabirah) tidak keluar daripada iman dan urusannya di akhirat terserah kepada keampunan Allah.',
        quranRef: { surahNum: 4, ayahNum: 165, label: 'An-Nisa’ 4:165' },
      },
    ],
  },
  {
    id: 'tabsirah-adillah-nasafi',
    urutan: 7,
    group: 'maturidiyyah',
    groupLabel: 'Manhaj Al-Maturidiyyah',
    judul: "Tabsirah al-Adillah — Abu al-Mu'in al-Nasafi",
    judulArab: 'تَبْصِرَةُ الْأَدِلَّةِ فِي أُصُولِ الدِّينِ',
    pengarang: "Imam Abu al-Mu'in Maymun bin Muhammad al-Nasafi",
    tahunWafat: 'w. 508 H',
    fokusRingkas:
      'Antara rujukan ilmu kalam Maturidi yang paling luas, mendalam, dan terperinci dalam membela hujah Ahli Sunnah.',
    anggaranJilidAtauBab: '2 Jilid Besar (~1,200+ m/s) · 40+ Fasal Perbahasan Mendalam',
    metodologiKitab:
      'Menghuraikan dan memperjelas hujah-hujah sukar dalam Kitab al-Tauhid karya Imam al-Maturidi dengan bahasa yang lebih teratur, serta menjawab syubhat Mu’tazilah, Jahmiyyah, Karramiyyah, dan Falsafah.',
    kedudukanIlmiah:
      'Digelar oleh para ulama sebagai tiang kedua terbesar mazhab akidah Maturidiyyah selepas Imam al-Maturidi sendiri, dan menjadi sumber utama kepada kitab ‘Aqidah al-Nasafiyyah.',
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 75, ayahNum: 22, label: 'Al-Qiyamah 75:22–23' },
      { surahNum: 37, ayahNum: 96, label: 'As-Saffat 37:96' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1: Hakikat Ilmu, Definisi Nazar (Penalaran Akal) & Kewajipan Mengenal Allah',
        tajukArab: 'بَابُ حَقِيقَةِ الْعِلْمِ وَصِحَّةِ النَّظَرِ وَوُجُوبِ مَعْرِفَةِ اللَّهِ تَعَالَى',
        petikanArab: 'أَفَلَا يَنْظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ * وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ',
        terjemahanPetikan:
          'Maka tidakkah mereka memperhatikan unta bagaimana ia diciptakan? Dan langit bagaimana ia ditinggikan?',
        huraianBab:
          'Menghuraikan bukti-bukti rasional dan wahyu bahawa merenung tanda-tanda penciptaan alam menghasilkan ilmu yakin tentang kewujudan dan keagungan Pencipta.',
        kaedahUtama: 'Akal merupakan alat kurniaan Allah untuk mengenal kewujudan-Nya, manakala syariat memperincikan cara beribadah kepada-Nya.',
        quranRef: { surahNum: 88, ayahNum: 17, label: 'Al-Ghasyiyah 88:17–18' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2: Perbahasan Sifat Dzatiyyah, Sifat Ma’ani & Sifat Takwin Yang Azali',
        tajukArab: 'بَابُ الصِّفَاتِ الْأَزَلِيَّةِ وَإِثْبَاتِ صِفَةِ التَّكْوِينِ وَالْكَلَامِ النَّفْسِيِّ',
        petikanArab: 'إِنَّمَا قَوْلُنَا لِشَيْءٍ إِذَا أَرَدْنَاهُ أَنْ نَقُولَ لَهُ كُنْ فَيَكُونُ',
        terjemahanPetikan:
          'Sesungguhnya perkataan Kami kepada sesuatu apabila Kami kehendaki, hanyalah Kami berkata kepadanya: "Jadilah engkau!", maka menjadilah ia.',
        huraianBab:
          'Imam Abu al-Mu’in al-Nasafi membentangkan hujah terperinci tentang sifat-sifat azali Allah (Ilmu, Qudrah, Hayat, Sama’, Basar, Iradah, Kalam) serta mempertahankan pandangan Maturidiyyah bahawa Takwin (sifat mencipta/mewujudkan) adalah sifat azali manakala makhluk yang dicipta (mukawwan) adalah baharu.',
        kaedahUtama: 'Membezakan antara sifat mencipta (Takwin) yang qadim dengan objek ciptaan (Mukawwan) yang baharu.',
        quranRef: { surahNum: 16, ayahNum: 40, label: 'An-Nahl 16:40' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3: Keharusan & Kepastian Melihat Allah (Ru’yatullah) Di Hari Akhirat',
        tajukArab: 'بَابُ جَوَازِ رُؤْيَةِ اللَّهِ تَعَالَى بِالْأَبْصَارِ فِي الْآخِرَةِ بِلَا كَيْفٍ وَلَا جِهَةٍ',
        petikanArab: 'لِلَّذِينَ أَحْسَنُوا الْحُسْنَىٰ وَزِيَادَةٌ',
        terjemahanPetikan: 'Bagi orang-orang yang berbuat baik dikurniakan balasan terbaik (syurga) dan tambahan (melihat wajah Allah).',
        huraianBab:
          'Membuktikan dengan dalil Al-Quran, hadis mutawatir, dan hujah akal bahawa orang-orang beriman akan melihat Allah di dalam syurga dengan penglihatan mata tanpa meliputi-Nya, tanpa arah, dan tanpa kaifiyat.',
        kaedahUtama: 'Syarat sesuatu dapat dilihat ialah kewujudannya (al-wujud), bukan syarat berjisim atau bertempat.',
        quranRef: { surahNum: 10, ayahNum: 26, label: 'Yunus 10:26' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4: Penciptaan Perbuatan Hamba (Khalq Af’al al-‘Ibad) & Al-Ikhtiyar Al-Juz’i',
        tajukArab: 'بَابُ خَلْقِ أَفْعَالِ الْعِبَادِ وَإِثْبَاتِ الِاخْتِيَارِ وَالِاكْتِسَابِ لِلْعَبْدِ',
        petikanArab: 'وَاللَّهُ خَلَقَكُمْ وَمَا تَعْمَلُونَ',
        terjemahanPetikan: 'Padahal Allah yang mencipta kamu dan benda-benda yang kamu perbuat itu!',
        huraianBab:
          'Menghuraikan perbezaan halus antara gerakan terpaksa (seperti menggigil) dan gerakan pilihan (seperti berjalan ke masjid): hamba menyedari secara dharuri adanya pilihan (ikhtiyar/qasd) dalam dirinya yang menjadi sebab taklif, sedang pencipta hakiki perbuatan itu tetap Allah SWT.',
        kaedahUtama: 'Al-Fi’l khalqun lillahi ta’ala wa kasbun lil-‘abdi bil-ikhtiyar.',
        quranRef: { surahNum: 37, ayahNum: 96, label: 'As-Saffat 37:96' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab 5: Sam’iyyat, Syafaat, Karamah Auliya’ & Imamah Khulafa’ Ar-Rasyidin',
        tajukArab: 'بَابُ السَّمْعِيَّاتِ وَكَرَامَاتِ الْأَوْلِيَاءِ وَإِمَامَةِ الْخُلَفَاءِ الرَّاشِدِينَ',
        petikanArab: 'أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ',
        terjemahanPetikan:
          'Ketahuilah! Sesungguhnya wali-wali Allah, tidak ada kebimbangan terhadap mereka, dan mereka pula tidak berdukacita.',
        huraianBab:
          'Menetapkan kebenaran azab dan nikmat kubur, Mizan, Sirat, Syafaat bagi pelaku dosa besar, kebenaran karamah para wali sebagai pengukuh mukjizat Nabi mereka, serta tertib keutamaan Abu Bakar, Umar, Utsman, dan Ali r.a.',
        kaedahUtama: 'Keutamaan Khulafa’ Ar-Rasyidin mengikut urutan kekhalifahan mereka berdasarkan ijmak generasi Salaf.',
        quranRef: { surahNum: 10, ayahNum: 62, label: 'Yunus 10:62' },
      },
    ],
  },
  {
    id: 'aqidah-nasafiyyah',
    urutan: 8,
    group: 'maturidiyyah',
    groupLabel: 'Manhaj Al-Maturidiyyah',
    judul: "'Aqidah al-Nasafiyyah (bersama Syarh al-'Aqa'id oleh al-Taftazani) — Najm al-Din 'Umar al-Nasafi",
    judulArab: 'مَتْنُ الْعَقَائِدِ النَّسَفِيَّةِ (مَعَ شَرْحِ السَّعْدِ التَّفْتَازَانِيِّ)',
    pengarang: "Imam Najm al-Din Abu Hafs 'Umar bin Muhammad al-Nasafi (Syarah: Imam Sa'd al-Din al-Taftazani, w. 792 H)",
    tahunWafat: 'w. 537 H',
    fokusRingkas:
      'Matan ringkas paling masyhur yang menjadi kurikulum utama pengajian akidah Ahli Sunnah (Maturidiyyah & Asy’ariyyah) di seluruh dunia Islam bersama Syarh al-Taftazani.',
    anggaranJilidAtauBab: '1 Matan Padat + Syarah · 7 Fasal Utama',
    metodologiKitab:
      'Meringkaskan isi pati Tabsirah al-Adillah ke dalam ungkapan matan yang sangat padat, berseni, dan mudah dihafal; kemudian disyarahkan secara mendalam oleh Imam Sa’d al-Din al-Taftazani yang menggabungkan keharmonian pandangan Maturidiyyah dan Asy’ariyyah.',
    kedudukanIlmiah:
      'Teks pengajian rasmi selama berabad-abad di Universiti Al-Azhar, madrasah Uthmaniyyah, India/Deoband, Asia Tengah, dan pondok-pondok Nusantara.',
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 4, ayahNum: 48, label: 'An-Nisa’ 4:48' },
      { surahNum: 53, ayahNum: 39, label: 'An-Najm 53:39' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55', 'tirmidzi-2516'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1: Pembukaan Matan — Hakikat Kebenaran & Tiga Sebab Ilmu',
        tajukArab: 'فَصْلٌ: حَقَائِقُ الْأَشْيَاءِ ثَابِتَةٌ وَالْعِلْمُ بِهَا مُتَحَقِّقٌ',
        petikanArab: 'قَالَ أَهْلُ الْحَقِّ: حَقَائِقُ الْأَشْيَاءِ ثَابِتَةٌ، وَالْعِلْمُ بِهَا مُتَحَقِّقٌ خِلَافًا لِلسُّوفَسْطَائِيَّةِ، وَأَسْبَابُ الْعِلْمِ لِلْخَلْقِ ثَلَاثَةٌ: الْحَوَاسُّ السَّلِيمَةُ، وَالْخَبَرُ الصَّادِقُ، وَالْعَقْلُ',
        terjemahanPetikan:
          'Berkata Ahli Kebenaran (Ahli Sunnah): Hakikat segala sesuatu itu tetap wujud, dan ilmu mengenainya benar-benar tercapai berbeza dengan golongan Sufasta’iyyah. Sebab-sebab ilmu bagi makhluk ada tiga: pancaindera yang sejahtera, khabar yang benar, dan akal.',
        huraianBab:
          'Al-Taftazani mensyarahkan pembukaan terkenal ini dengan membuktikan bahawa khabar yang benar terbahagi kepada dua: khabar mutawatir dan khabar Rasul yang diperkuat dengan mukjizat.',
        kaedahUtama: 'Ilmu yang bersandar kepada khabar Rasul yang bermukjizat bersifat qat’i (pasti) setaraf ilmu dharuri.',
        quranRef: { surahNum: 16, ayahNum: 78, label: 'An-Nahl 16:78' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2: Kebaharuan Alam, Keesaan Pencipta & Sifat-Sifat-Nya Yang Azali',
        tajukArab: 'فَصْلٌ فِي حُدُوثِ الْعَالَمِ وَصِفَاتِ الصَّانِعِ الْأَزَلِيَّةِ',
        petikanArab: 'وَالْعَالَمُ بِجَمِيعِ أَجْزَائِهِ مُحْدَثٌ، وَالْمُحْدِثُ لِلْعَالَمِ هُوَ اللَّهُ تَعَالَى الْوَاحِدُ الْقَدِيمُ الْحَيُّ الْقَادِرُ الْعَلِيمُ السَّمِيعُ الْبَصِيرُ الشَّائِي الْمُرِيدُ',
        terjemahanPetikan:
          'Alam dengan seluruh bahagiannya adalah baharu (dicipta), dan Yang Menciptakan alam ialah Allah Ta’ala Yang Maha Esa, Qadim, Hidup, Berkuasa, Mengetahui, Mendengar, Melihat, dan Berkehendak.',
        huraianBab:
          'Menegaskan penyucian Allah daripada sifat jirim, a’radh, ruang, dan masa, serta menetapkan sifat-sifat azali termasuk Kalam dan Takwin.',
        kaedahUtama: 'Sifat-sifat Allah bersifat azali: la hiya Huwa wa la hiya ghairuhu (bukan zat itu sendiri secara mutlak dan bukan pula terpisah daripada zat-Nya).',
        quranRef: { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3: Al-Quran Kalamullah, Ru’yatullah & Kasb Hamba',
        tajukArab: 'فَصْلٌ فِي الْكَلَامِ وَالرُّؤْيَةِ وَأَفْعَالِ الْعِبَادِ وَالِاسْتِطَاعَةِ',
        petikanArab: 'وَالْقُرْآنُ كَلَامُ اللَّهِ تَعَالَى غَيْرُ مَخْلُوقٍ، وَرُؤْيَةُ اللَّهِ تَعَالَى جَائِزَةٌ فِي الْعَقْلِ وَاجِبَةٌ بِالنَّقْلِ',
        terjemahanPetikan:
          'Dan Al-Quran adalah Kalam Allah Ta’ala bukan makhluk; dan melihat Allah Ta’ala (di akhirat) adalah harus pada akal serta wajib (pasti berlaku) berdasarkan dalil naqli.',
        huraianBab:
          'Al-Taftazani menghuraikan keharmonian antara konsep Al-Kasb di sisi Asy’ariyyah dan Al-Ikhtiyar di sisi Maturidiyyah, serta menegaskan bahawa Allah tidak membebani hamba melebihi kemampuannya (la yukallifullahu nafsan illa wus’aha).',
        kaedahUtama: 'Kemampuan berbuat (al-istitha’ah) disertakan bersama perbuatan itu pada saat ia dilakukan.',
        quranRef: { surahNum: 2, ayahNum: 286, label: 'Al-Baqarah 2:286' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4: Hukum Dosa Besar, Syafaat, Takrif Iman & Perkara Sam’iyyat',
        tajukArab: 'فَصْلٌ فِي الْكَبِيرَةِ وَالْإِيمَانِ وَأَشْرَاطِ السَّاعَةِ',
        petikanArab: 'وَالْكَبِيرَةُ لَا تُخْرِجُ الْعَبْدَ الْمُؤْمِنَ مِنَ الْإِيمَانِ، وَالْإِيمَانُ هُوَ التَّصْدِيقُ بِمَا جَاءَ بِهِ مِنَ عِنْدِ اللَّهِ تَعَالَى وَالْإِقْرَارُ بِهِ',
        terjemahanPetikan:
          'Dan dosa besar tidak mengeluarkan hamba yang beriman daripada keimanan; dan iman ialah pembenaran hati terhadap apa yang dibawa oleh Nabi ﷺ daripada sisi Allah serta pengakuan lisan.',
        huraianBab:
          'Menjelaskan bahawa amalan soleh bertambah tetapi hakikat asal tasdiq adalah tetap; membenarkan Israk dan Mikraj secara roh dan jasad, azab/nikmat kubur, soalan Munkar dan Nakir, Mizan, Sirat, serta manfaat doa dan sedekah orang hidup kepada si mati.',
        kaedahUtama: 'Nas-nas Al-Quran dan Hadis difahami atas makna hakikinya selagi tiada halangan qat’i yang memalingkannya kepada majaz.',
        quranRef: { surahNum: 4, ayahNum: 48, label: 'An-Nisa’ 4:48' },
      },
    ],
  },
  {
    id: 'al-bidayah-sabuni',
    urutan: 9,
    group: 'maturidiyyah',
    groupLabel: 'Manhaj Al-Maturidiyyah',
    judul: 'Al-Bidayah fi Usul al-Din — Nur al-Din al-Sabuni',
    judulArab: 'الْبِدَايَةُ فِي أُصُولِ الدِّينِ (مُخْتَصَرُ الْكِفَايَةِ فِي الْهِدَايَةِ)',
    pengarang: 'Imam Nur al-Din Ahmad bin Mahmud al-Sabuni al-Bukhari',
    tahunWafat: 'w. 580 H',
    fokusRingkas:
      'Ringkasan akidah Maturidiyyah yang masyhur, tersusun rapi, dan mudah difahami oleh penuntut ilmu.',
    anggaranJilidAtauBab: '1 Jilid Ringkas · 40+ Fasal Tersusun',
    metodologiKitab:
      'Merupakan ringkasan oleh pengarang sendiri daripada kitab besarnya Al-Kifayah fi al-Hidayah; setiap fasal membentangkan pendirian Ahli Sunnah (Maturidiyyah), diikuti dalil naqli dan aqli secara ringkas serta perbandingan adil dengan aliran lain.',
    kedudukanIlmiah:
      'Rujukan pengantar terbaik untuk mengenali ciri-ciri khusus sekolah Maturidiyyah Bukhara dan perbandingannya dengan Asy’ariyyah.',
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 36, ayahNum: 82, label: 'Yasin 36:82' },
      { surahNum: 2, ayahNum: 255, label: 'Al-Baqarah 2:255' },
    ],
    linkedHadithIds: ['muslim-55', 'bukhari-1'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1: Kewajipan Mengenal Allah & Kebaharuan Alam',
        tajukArab: 'فَصْلٌ فِي وُجُوبِ مَعْرِفَةِ اللَّهِ تَعَالَى وَحُدُوثِ الْعَالَمِ',
        petikanArab: 'فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ',
        terjemahanPetikan: 'Maka ketahuilah bahawa sesungguhnya tiada Tuhan yang berhak disembah melainkan Allah.',
        huraianBab:
          'Imam al-Sabuni menjelaskan bahawa manusia yang berakal mampu menyedari kewujudan Pencipta melalui pemerhatian terhadap penciptaan dirinya dan alam semesta, dan kewajipan ini diperkukuh oleh dakwah para Rasul.',
        kaedahUtama: 'Ma’rifatullah adalah asas segala kewajipan agama.',
        quranRef: { surahNum: 47, ayahNum: 19, label: 'Muhammad 47:19' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2: Penetapan Sifat-Sifat Allah & Keistimewaan Sifat Takwin',
        tajukArab: 'فَصْلٌ فِي إِثْبَاتِ صِفَاتِ اللَّهِ تَعَالَى وَالْقَوْلِ فِي التَّكْوِينِ وَالْمُكَوَّنِ',
        petikanArab: 'ذَٰلِكُمُ اللَّهُ رَبُّكُمْ ۖ لَا إِلَٰهَ إِلَّا هُوَ ۖ خَالِقُ كُلِّ شَيْءٍ فَاعْبُدُوهُ',
        terjemahanPetikan:
          'Yang demikian sifat-sifat-Nya itulah Allah Tuhan kamu; tiada Tuhan melainkan Dia; Pencipta tiap-tiap sesuatu, maka sembahlah kamu akan Dia.',
        huraianBab:
          'Menghuraikan hujah terkenal mazhab Maturidi bahawa Allah bersifat "Al-Khaliq" (Maha Pencipta) sejak azali sebelum makhluk diciptakan, kerana sifat Takwin adalah azali manakala objek ciptaan wujud mengikut waktu yang ditetapkan dalam ilmu dan iradah-Nya.',
        kaedahUtama: 'Takwin adalah sifat azali yang dengannya Allah mewujudkan sesuatu pada waktu yang dikehendaki-Nya.',
        quranRef: { surahNum: 6, ayahNum: 102, label: 'Al-An’am 6:102' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3: Kenabian, Mukjizat, dan Syarat-Syarat Rasul',
        tajukArab: 'فَصْلٌ فِي إِثْبَاتِ النُّبُوَّاتِ وَالْمُعْجِزَاتِ وَعِصْمَةِ الْأَنْبِيَاءِ',
        petikanArab: 'اللَّهُ أَعْلَمُ حَيْثُ يَجْعَلُ رِسَالَتَهُ',
        terjemahanPetikan: 'Allah lebih mengetahui di mana (dan kepada siapa) Dia meletakkan jawatan kerasulan-Nya.',
        huraianBab:
          'Membincangkan hikmah pengutusan para Rasul, sifat ma’sum (terpelihara daripada dosa) para Nabi, mukjizat Al-Quran sebagai mukjizat kekal Nabi Muhammad ﷺ, serta penegasan bahawa kenabian adalah kurniaan pilihan Allah semata-mata.',
        kaedahUtama: 'Para Nabi terpelihara (ma’sum) daripada kekufuran dan dosa-dosa sebelum dan selepas kerasulan.',
        quranRef: { surahNum: 6, ayahNum: 124, label: 'Al-An’am 6:124' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4: Qada’ & Qadar, Al-Kasb, Ajal, Rezeki & Hidayah',
        tajukArab: 'فَصْلٌ فِي الْقَضَاءِ وَالْقَدَرِ وَالْأَجَلِ وَالرِّزْقِ وَالْهِدَايَةِ وَالْإِضْلَالِ',
        petikanArab: 'إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَٰكِنَّ اللَّهَ يَهْدِي مَنْ يَشَاءُ',
        terjemahanPetikan:
          'Sesungguhnya engkau tidak berkuasa memberi hidayah kepada sesiapa yang engkau kasihi, tetapi Allah jualah yang berkuasa memberi hidayah kepada sesiapa yang dikehendaki-Nya.',
        huraianBab:
          'Imam al-Sabuni membezakan antara Qada’ (penciptaan dan pelaksanaan hukum Allah) dengan Qadar (ketetapan ukuran sesuatu dalam ilmu-Nya), serta menegaskan bahawa ajal hanya satu dan rezeki setiap makhluk telah dijamin oleh Allah.',
        kaedahUtama: 'Hidayah pada bahasa Ahli Sunnah ialah Allah menciptakan petunjuk dalam hati hamba yang memilih jalan kebenaran.',
        quranRef: { surahNum: 28, ayahNum: 56, label: 'Al-Qasas 28:56' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab 5: Masalah Iman, Istithna’ ("Saya Mukmin Sebenar") & Hari Akhirat',
        tajukArab: 'فَصْلٌ فِي مَسَائِلِ الْإِيمَانِ وَنَفْيِ الِاسْتِثْنَاءِ فِيهِ وَأَحْوَالِ الْآخِرَةِ',
        petikanArab: 'أُولَٰئِكَ هُمُ الْمُؤْمِنُونَ حَقًّا',
        terjemahanPetikan: 'Mereka itulah orang-orang yang beriman dengan sebenar-benarnya.',
        huraianBab:
          'Menjelaskan pandangan Maturidiyyah bahawa seseorang mukmin hendaklah berkata "Ana mu’minun haqqan" (Saya beriman dengan sebenar-benarnya) tanpa rasa syak terhadap imannya ketika ini, sambil berdoa memohon husnul khatimah.',
        kaedahUtama: 'Keyakinan iman pada waktu sekarang tidak boleh dicampuri keraguan.',
        quranRef: { surahNum: 8, ayahNum: 4, label: 'Al-Anfal 8:4' },
      },
    ],
  },

  // ============================================================================
  // KUMPULAN 3: 5 KITAB INDUK MANHAJ AL-ASY'ARIYYAH
  // ============================================================================
  {
    id: 'al-ibanah-asyari',
    urutan: 10,
    group: 'asyariyyah',
    groupLabel: "Manhaj Al-Asy'ariyyah",
    judul: "Al-Ibanah 'an Usul al-Diyanah — Abu al-Hasan al-Asy'ari",
    judulArab: 'الْإِبَانَةُ عَنْ أُصُولِ الدِّيَانَةِ',
    pengarang: "Imam Abu al-Hasan 'Ali bin Isma'il al-Asy'ari",
    tahunWafat: 'w. 324 H',
    fokusRingkas:
      'Penjelasan usul akidah Ahli Sunnah Wal Jamaah berdasarkan Al-Quran, Sunnah, dan pegangan para Sahabat serta Imam Ahmad bin Hanbal.',
    anggaranJilidAtauBab: '1 Jilid · 14 Bab Utama Akidah',
    metodologiKitab:
      'Mengisytiharkan pegangan Ahli Sunnah yang berpandukan Kitabullah, Sunnah Rasulullah ﷺ, dan ijmak Sahabat, kemudian membentangkan dalil-dalil naqli dan hujah rasional dalam bab melihat Allah, Kalamullah, sifat-sifat khabariyyah, takdir, syafaat, dan keutamaan Khulafa’ Ar-Rasyidin.',
    kedudukanIlmiah:
      'Dokumen bersejarah yang merakamkan peralihan dan pembelaan tegas Imam Abu al-Hasan al-Asy’ari terhadap akidah Ahli Sunnah Wal Jamaah.',
    linkedQuranRefs: [
      { surahNum: 75, ayahNum: 22, label: 'Al-Qiyamah 75:22–23' },
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 30, ayahNum: 27, label: 'Ar-Rum 30:27' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55', 'tirmidzi-2516'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1: Bayan Qaul Ahl al-Haqq wa al-Sunnah (Ringkasan Pegangan Ahli Sunnah)',
        tajukArab: 'بَابُ إِبَانَةِ قَوْلِ أَهْلِ الْحَقِّ وَالسُّنَّةِ',
        petikanArab: 'قَوْلُنَا الَّذِي نَقُولُ بِهِ، وَدِيَانَتُنَا الَّتِي نَدِينُ بِهَا: التَّمَسُّكُ بِكِتَابِ رَبِّنَا عَزَّ وَجَلَّ، وَبِسُنَّةِ نَبِيِّنَا ﷺ، وَمَا رُوِيَ عَنِ الصَّحَابَةِ وَالتَّابِعِينَ وَأَئِمَّةِ الْحَدِيثِ',
        terjemahanPetikan:
          'Pegangan yang kami nyatakan dan agama yang kami anuti ialah berpegang teguh kepada Kitab Tuhan kami ‘Azza wa Jalla, Sunnah Nabi kami ﷺ, serta apa yang diriwayatkan daripada para Sahabat, Tabi’in, dan imam-imam hadis.',
        huraianBab:
          'Imam al-Asy’ari merumuskan lebih 20 butir teras akidah Ahli Sunnah termasuk keesaan Allah, kebenaran risalah Nabi Muhammad ﷺ, kebangkitan akhirat, melihat Allah di syurga, Al-Quran kalam Allah, dan penetapan sifat-sifat Allah tanpa takyif.',
        kaedahUtama: 'Sumber rujukan tertinggi akidah ialah Al-Quran, Sunnah, dan kefahaman generasi Sahabat.',
        quranRef: { surahNum: 4, ayahNum: 59, label: 'An-Nisa’ 4:59' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2: Dalil Melihat Allah SWT Dengan Penglihatan Di Akhirat',
        tajukArab: 'بَابُ الْكَلَامِ فِي رُؤْيَةِ اللَّهِ تَعَالَى بِالْأَبْصَارِ فِي الْآخِرَةِ',
        petikanArab: 'وُجُوهٌ يَوْمَئِذٍ نَاضِرَةٌ * إِلَىٰ رَبِّهَا نَاظِرَةٌ',
        terjemahanPetikan: 'Wajah-wajah (orang mukmin) pada hari itu berseri-seri, memandang kepada Tuhannya.',
        huraianBab:
          'Membawakan tujuh hujah daripada Al-Quran (termasuk permintaan Nabi Musa a.s. dalam Surah Al-A’raf 7:143 dan ancaman hijab terhadap orang kafir dalam Surah Al-Mutaffifin 83:15) serta hadis melihat bulan purnama untuk menolak penafian Mu’tazilah.',
        kaedahUtama: 'Nabi Musa a.s. tidak mungkin memohon sesuatu yang mustahil pada zat Allah; itu membuktikan Ru’yatullah harus dan dikurniakan kepada mukminin di akhirat.',
        quranRef: { surahNum: 75, ayahNum: 22, label: 'Al-Qiyamah 75:22–23' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3: Bahawa Al-Quran Adalah Kalam Allah Yang Bukan Makhluk',
        tajukArab: 'بَابُ الْكَلَامِ فِي أَنَّ الْقُرْآنَ كَلَامُ اللَّهِ غَيْرُ مَخْلُوقٍ',
        petikanArab: 'أَلَا لَهُ الْخَلْقُ وَالْأَمْرُ ۗ تَبَارَكَ اللَّهُ رَبُّ الْعَالَمِينَ',
        terjemahanPetikan:
          'Ingatlah! Kepada Allah jualah tertentu urusan menciptakan (al-khalq) dan urusan perintah/firman (al-amr); Maha Suci Allah Tuhan sekalian alam.',
        huraianBab:
          'Berhujah dengan pemisahan antara "Al-Khalq" (ciptaan) dan "Al-Amr" (firman perintah "Kun") dalam Surah Al-A’raf 7:54; jika firman Allah itu makhluk, nescaya ia memerlukan firman lain tanpa kesudahan (tasalsul yang mustahil).',
        kaedahUtama: 'Kalam Allah adalah sifat-Nya yang azali, bukan makhluk.',
        quranRef: { surahNum: 7, ayahNum: 54, label: 'Al-A’raf 7:54' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4: Penetapan Sifat-Sifat Allah Tanpa Takyif Dan Tanpa Tasybih',
        tajukArab: 'بَابُ إِثْبَاتِ الصِّفَاتِ السَّمْعِيَّةِ وَالذَّاتِيَّةِ بِلَا تَكْيِيفٍ وَلَا تَشْبِيهٍ',
        petikanArab: 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ',
        terjemahanPetikan:
          'Tiada sesuatu pun yang serupa dengan-Nya, dan Dialah Yang Maha Mendengar, lagi Maha Melihat.',
        huraianBab:
          'Menetapkan sifat Ilmu, Qudrah, Hayat, Sama’, Basar, Kalam, Iradah, serta sifat-sifat khabariyyah yang sabit dalam Al-Quran dan Sunnah mengikut keagungan Allah dengan menafikan sebarang penyerupaan makhluk atau jisim.',
        kaedahUtama: 'Kita menetapkan apa yang Allah tetapkan bagi diri-Nya tanpa bertanya "bagaimana" (bila kaifa).',
        quranRef: { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab 5: Perbahasan Iradah (Kehendak Allah), Qadar, Syafaat & Imamah Abu Bakar As-Siddiq',
        tajukArab: 'بَابُ الْكَلَامِ فِي الْإِرَادَةِ وَالْقَدَرِ وَالشَّفَاعَةِ وَإِمَامَةِ أَبِي بَكْرٍ الصِّدِّيقِ رَضِيَ اللَّهُ عَنْهُ',
        petikanArab: 'وَمَا تَشَاءُونَ إِلَّا أَنْ يَشَاءَ اللَّهُ رَبُّ الْعَالَمِينَ',
        terjemahanPetikan:
          'Dan kamu tidak dapat menentukan kemahuan kamu kecuali dengan cara yang diatur oleh Allah, Tuhan yang memelihara dan mentadbirkan seluruh alam.',
        huraianBab:
          'Membuktikan bahawa kehendak Allah meliputi segala yang berlaku di alam semesta, menetapkan syafaat Rasulullah ﷺ, Haudh, azab kubur, serta mengemukakan dalil-dalil kesahihan khilafah Abu Bakar, Umar, Utsman, dan Ali r.a.',
        kaedahUtama: 'Seluruh ketentuan di alam berlaku dengan qada’ dan qadar Allah, disertai usaha (kasb) hamba.',
        quranRef: { surahNum: 81, ayahNum: 29, label: 'At-Takwir 81:29' },
      },
    ],
  },
  {
    id: 'maqalat-islamiyyin-asyari',
    urutan: 11,
    group: 'asyariyyah',
    groupLabel: "Manhaj Al-Asy'ariyyah",
    judul: "Maqalat al-Islamiyyin — Abu al-Hasan al-Asy'ari",
    judulArab: 'مَقَالَاتُ الْإِسْلَامِيِّينَ وَإِخْتِلَافُ الْمُصَلِّينَ',
    pengarang: "Imam Abu al-Hasan 'Ali bin Isma'il al-Asy'ari",
    tahunWafat: 'w. 324 H',
    fokusRingkas:
      'Ensiklopedia perbandingan aliran-aliran pemikiran dalam Islam secara objektif berserta rumusan pegangan Ahli Hadis dan Ahli Sunnah.',
    anggaranJilidAtauBab: '2 Jilid · 3 Bahagian Utama (Aliran-Aliran, Pegangan Ahli Sunnah & Daqiq al-Kalam)',
    metodologiKitab:
      'Imam al-Asy’ari mengkritik tabiat sebahagian penulis yang tidak adil dalam menukilkan pendapat lawan, lalu beliau menghimpunkan pandangan semua firqah yang solat menghadap kiblat (Ahl al-Qiblah) secara amanah dan merumuskan ijmak Ahli Hadis wa al-Sunnah.',
    kedudukanIlmiah:
      'Rujukan primer paling objektif dan paling awal dalam sejarah ilmu perbandingan aliran Islam (Ilm al-Milal wa al-Nihal).',
    linkedQuranRefs: [
      { surahNum: 5, ayahNum: 8, label: 'Al-Ma’idah 5:8' },
      { surahNum: 3, ayahNum: 103, label: 'Ali ‘Imran 3:103' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1: Mukadimah Adab Ilmiah — Amanah Dalam Menukilkan Pendapat Aliran',
        tajukArab: 'مُقَدِّمَةُ الْكِتَابِ فِي الْأَمَانَةِ الْعِلْمِيَّةِ عِنْدَ حِكَايَةِ الْمَقَالَاتِ',
        petikanArab: 'وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا ۚ اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ',
        terjemahanPetikan:
          'Dan jangan sekali-kali kebencian kamu terhadap sesuatu kaum mendorong kamu kepada tidak melakukan keadilan. Hendaklah kamu berlaku adil kerana sikap adil itu lebih hampir kepada takwa.',
        huraianBab:
          'Imam al-Asy’ari menegaskan bahawa sesiapa yang ingin memahami perbezaan pendapat dalam agama wajib mengetahui pendapat setiap kumpulan dengan tepat tanpa memalsukan atau menambah tuduhan yang tidak mereka katakan.',
        kaedahUtama: 'Keadilan ilmiah adalah syarat utama dalam kajian perbandingan akidah.',
        quranRef: { surahNum: 5, ayahNum: 8, label: 'Al-Ma’idah 5:8' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2: Sejarah Kemunculan Khilaf Pertama & Peta 10 Induk Aliran',
        tajukArab: 'بَابُ أَوَّلِ مَا حَدَثَ مِنَ الِاخْتِلَافِ بَيْنَ الْمُسْلِمِينَ وَأُصُولِ الْفِرَقِ',
        petikanArab: 'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا',
        terjemahanPetikan:
          'Dan berpegang teguhlah kamu sekalian kepada tali Allah (agama Islam), dan janganlah kamu bercerai-berai.',
        huraianBab:
          'Mendokumentasikan secara kronologi perpecahan sejarah berkaitan isu Imamah, Khawarij, Murji’ah, Mu’tazilah, dan Jahmiyyah, serta bagaimana majoriti Sahabat dan Tabi’in kekal di atas jalan Al-Jama’ah.',
        kaedahUtama: 'Mengenali punca penyimpangan sejarah membantu umat memelihara kesatuan di atas Sunnah.',
        quranRef: { surahNum: 3, ayahNum: 103, label: 'Ali ‘Imran 3:103' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3: Bab Jumlat Ma ‘Alaihi Ahl al-Hadith wa Ahl al-Sunnah (Rumusan Akidah Ahli Sunnah)',
        tajukArab: 'بَابُ هَٰذِهِ حِكَايَةُ جُمْلَةِ مَا عَلَيْهِ أَهْلُ الْحَدِيثِ وَأَهْلُ السُّنَّةِ',
        petikanArab: 'جُمْلَةُ مَا عَلَيْهِ أَهْلُ الْحَدِيثِ وَالسُّنَّةِ: الْإِقْرَارُ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ، وَمَا جَاءَ مِنْ عِنْدِ اللَّهِ، وَمَا رَوَاهُ الثِّقَاتُ عَنْ رَسُولِ اللَّهِ ﷺ لَا يَرُدُّونَ مِنْ ذَٰلِكَ شَيْئًا',
        terjemahanPetikan:
          'Kesimpulan pegangan Ahli Hadis dan Ahli Sunnah ialah: Mengakui beriman kepada Allah, malaikat-Nya, kitab-kitab-Nya, rasul-rasul-Nya, apa yang datang daripada Allah, dan apa yang diriwayatkan oleh perawi-perawi thiqah daripada Rasulullah ﷺ tanpa menolak sedikit pun daripadanya.',
        huraianBab:
          'Ini merupakan antara bab paling masyhur dalam Maqalat al-Islamiyyin di mana Imam al-Asy’ari menyenaraikan lebih 40 perkara ijmak Ahli Hadis dan Ahli Sunnah dalam bab Tauhid, Sifat, Qadar, Iman, Sahabat, dan menjauhi takfir terhadap Ahl al-Qiblah.',
        kaedahUtama: 'Ahli Sunnah tidak mengkafirkan mana-mana ahli kiblat disebabkan dosa besar selagi tidak menghalalkannya.',
        quranRef: { surahNum: 2, ayahNum: 285, label: 'Al-Baqarah 2:285' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4: Bahagian Daqiq al-Kalam (Perbahasan Halus Kosmologi, Jirim, A’radh & Kuasa)',
        tajukArab: 'الْجُزْءُ الثَّانِي: فِي دَقِيقِ الْكَلَامِ وَمَسَائِلِ الْجَوَاهِرِ وَالْأَعْرَاضِ وَالْأَفْعَالِ',
        petikanArab: 'وَخَلَقَ كُلَّ شَيْءٍ فَقَدَّرَهُ تَقْدِيرًا',
        terjemahanPetikan: 'Dan Dia telah menciptakan tiap-tiap sesuatu lalu menentukan keadaan makhluk itu dengan ketentuan yang sempurna.',
        huraianBab:
          'Merakamkan perbahasan falsafah alam dan kosmologi kalam (jauhar fard, a’radh, gerak, diam, sebab-akibat, dan kebergantungan alam setiap saat kepada penciptaan Allah).',
        kaedahUtama: 'Seluruh juzuk alam bergantung secara berterusan kepada penciptaan dan pemeliharaan Allah SWT.',
        quranRef: { surahNum: 25, ayahNum: 2, label: 'Al-Furqan 25:2' },
      },
    ],
  },
  {
    id: 'al-iqtisad-ghazali',
    urutan: 12,
    group: 'asyariyyah',
    groupLabel: "Manhaj Al-Asy'ariyyah",
    judul: "Al-Iqtisad fi al-I'tiqad — Abu Hamid al-Ghazali",
    judulArab: 'الِاقْتِصَادُ فِي الِاعْتِقَادِ',
    pengarang: 'Hujjatul Islam Abu Hamid Muhammad bin Muhammad al-Ghazali',
    tahunWafat: 'w. 505 H',
    fokusRingkas:
      'Karya puncak kesederhanaan (iqtisad) yang menyusun akidah Asy’ariyyah dengan logik burhani dan dalil syarak yang seimbang.',
    anggaranJilidAtauBab: '1 Jilid · 4 Mukadimah + 4 Quthub (Paksi Utama Akidah)',
    metodologiKitab:
      'Imam al-Ghazali membahagikan seluruh perbahasan akidah kepada 4 Quthub (Paksi) yang kesemuanya berputar di sekitar pengenalan kepada Allah: (1) Zat Allah, (2) Sifat-Sifat Allah, (3) Perbuatan-Perbuatan Allah, dan (4) Utusan-Utusan Allah & Sam’iyyat.',
    kedudukanIlmiah:
      'Dipuji oleh Imam al-Ghazali sendiri dalam Ihya’ ‘Ulum al-Din dan al-Arba’in sebagai rujukan paling memadai untuk membuktikan usul akidah Ahli Sunnah.',
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 21, ayahNum: 23, label: 'Al-Anbiya’ 21:23' },
      { surahNum: 3, ayahNum: 190, label: 'Ali ‘Imran 3:190' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55', 'tirmidzi-2516'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Empat Mukadimah: Kesepaduan Akal dan Syarak Bagai Mata dan Cahaya',
        tajukArab: 'الْمُقَدِّمَاتُ الْأَرْبَعُ فِي أَهَمِّيَّةِ عِلْمِ الْعَقِيدَةِ وَتَلاَزُمِ الْعَقْلِ وَالشَّرْعِ',
        petikanArab: 'الْعَقْلُ كَالْبَصَرِ السَّلِيمِ، وَالْقُرْآنُ كَالشَّمْسِ الْمُنِيرَةِ، فَلَا يَسْتَغْنِي أَحَدُهُمَا عَنِ الْآخَرِ',
        terjemahanPetikan:
          'Akal itu umpama mata yang sihat, manakala Al-Quran itu umpama cahaya matahari yang menerangi; maka salah satunya tidak dapat meninggalkan yang lain.',
        huraianBab:
          'Imam al-Ghazali membuat perumpamaan masyhur: orang yang menolak akal umpama orang yang memejamkan mata di bawah cahaya matahari, manakala orang yang hanya bergantung kepada akal tanpa wahyu umpama orang yang membuka mata dalam kegelapan malam.',
        kaedahUtama: 'Tiada pertentangan antara dalil akal yang qat’i dengan nas wahyu yang sahih.',
        quranRef: { surahNum: 5, ayahNum: 15, label: 'Al-Ma’idah 5:15' },
      },
      {
        noBab: 2,
        tajukBab: 'Quthub Pertama (10 Da’awi): Mengenal Zat Allah — Wujud, Qidam, Baqa’, Tanzih & Wahdaniyyah',
        tajukArab: 'الْقُطْبُ الْأَوَّلُ: فِي النَّظَرِ فِي ذَاتِ اللَّهِ تَعَالَى (عَشْرُ دَعَاوَى)',
        petikanArab: 'إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ',
        terjemahanPetikan:
          'Sesungguhnya pada kejadian langit dan bumi, dan pada pertukaran malam dan siang, ada tanda-tanda bagi orang-orang yang berakal.',
        huraianBab:
          'Membuktikan 10 ketetapan tentang Zat Allah: (1) Kewujudan-Nya; (2) Qadim (tiada permulaan); (3) Baqa’ (kekal abadi); (4) Bukan jauhar/jirim; (5) Bukan jisim; (6) Bukan ‘aradh; (7) Maha Suci daripada arah dan tempat; (8) Maha Suci daripada bersemayam secara fizikal; (9) Harus dilihat di akhirat; (10) Maha Esa (Wahid).',
        kaedahUtama: 'Setiap yang baharu memerlukan Pencipta yang Qadim, Kekal, Maha Esa, dan tidak menyerupai sesuatu pun daripada ciptaan-Nya.',
        quranRef: { surahNum: 3, ayahNum: 190, label: 'Ali ‘Imran 3:190' },
      },
      {
        noBab: 3,
        tajukBab: 'Quthub Kedua: Tujuh Sifat Ma’ani Yang Azali (Qudrah, Ilmu, Hayat, Iradah, Sama’, Basar, Kalam)',
        tajukArab: 'الْقُطْبُ الثَّانِي: فِي صِفَاتِ اللَّهِ تَعَالَى السَّبْعِ وَأَحْكَامِهَا المشتركة',
        petikanArab: 'وَهُوَ الْقَاهِرُ فَوْقَ عِبَادِهِ ۚ وَهُوَ الْحَكِيمُ الْخَبِيرُ',
        terjemahanPetikan:
          'Dan Dialah yang berkuasa atas sekalian hamba-Nya; dan Dialah Yang Maha Bijaksana serta Maha Mengetahui.',
        huraianBab:
          'Menghuraikan 7 Sifat Ma’ani: kerapian penciptaan alam membuktikan Ilmu dan Qudrah; pengkhususan sesuatu makhluk dengan ukuran dan masa tertentu membuktikan Iradah; kesempurnaan Ilmu dan Qudrah membuktikan Hayat; serta ketetapan Sama’, Basar, dan Kalam yang azali.',
        kaedahUtama: 'Keteraturan dan ketepatan reka bentuk alam (al-ihkam wa al-itqan) adalah bukti nyata sifat Ilmu dan Iradah Allah.',
        quranRef: { surahNum: 6, ayahNum: 18, label: 'Al-An’am 6:18' },
      },
      {
        noBab: 4,
        tajukBab: 'Quthub Ketiga: Perbuatan-Perbuatan Allah SWT (7 المسائل)',
        tajukArab: 'الْقُطْبُ الثَّالِثُ: فِي أَفْعَالِ اللَّهِ تَعَالَى وَأَنَّهُ لَا يَجِبُ عَلَيْهِ شَيْءٌ عَقْلًا',
        petikanArab: 'لَا يُسْأَلُ عَمَّا يَفْعَلُ وَهُمْ يُسْأَلُونَ',
        terjemahanPetikan:
          'Dia tidak boleh ditanya tentang apa yang Dia lakukan, sedang merekalah yang akan ditanya kelak.',
        huraianBab:
          'Membuktikan bahawa segala kurniaan, penciptaan, dan pengutusan Rasul adalah limpah kurnia (tafaddhul) dan rahmat daripada Allah SWT, bukannya sesuatu yang wajib dipaksakan ke atas Allah sebagaimana dakwaan Mu’tazilah.',
        kaedahUtama: 'Seluruh alam adalah milik mutlak Allah; Dia bebas mentadbir kerajaan-Nya dengan keadilan dan kurnia-Nya.',
        quranRef: { surahNum: 21, ayahNum: 23, label: 'Al-Anbiya’ 21:23' },
      },
      {
        noBab: 5,
        tajukBab: 'Quthub Keempat: Kenabian, Hari Akhirat, Imamah & Larangan Bermudah-Mudah Dalam Takfir',
        tajukArab: 'الْقُطْبُ الرَّابِعُ: فِي النُّبُوَّاتِ وَالسَّمْعِيَّاتِ وَالْإِمَامَةِ وَضَبْطِ التَّكْفِيرِ',
        petikanArab: 'وَلَا تَقُولُوا لِمَنْ أَلْقَىٰ إِلَيْكُمُ السَّلَامَ لَسْتَ مُؤْمِنًا',
        terjemahanPetikan:
          'Dan janganlah kamu mengatakan kepada seseorang yang mengucapkan salam kepada kamu: "Engkau bukan seorang yang beriman."',
        huraianBab:
          'Merangkumi 4 bab akhir: (1) Kebenaran kenabian Muhammad ﷺ; (2) Kebenaran perkara Sam’iyyat (Hasyr, Nasyr, Mizan, Sirat, Syurga, Neraka); (3) Imamah & Khulafa’ Ar-Rasyidin; (4) Peringatan keras Imam al-Ghazali agar tidak bermudah-mudah mengkafirkan sesama umat Islam selagi mereka beriman kepada Allah dan Rasul-Nya.',
        kaedahUtama: 'Menjaga darah dan kehormatan muslim yang mengucap dua kalimah syahadah adalah prinsip utama syariat.',
        quranRef: { surahNum: 4, ayahNum: 94, label: 'An-Nisa’ 4:94' },
      },
    ],
  },
  {
    id: 'umm-barahin-sanusi',
    urutan: 13,
    group: 'asyariyyah',
    groupLabel: "Manhaj Al-Asy'ariyyah",
    judul: "Umm al-Barahin (Al-'Aqidah al-Sughra & Syarahnya) — Muhammad bin Yusuf al-Sanusi",
    judulArab: 'أُمُّ الْبَرَاهِينِ (الْعَقِيدَةُ الصُّغْرَى وَشَرْحُهَا لِلْإِمَامِ السَّنُوسِيِّ)',
    pengarang: "Imam Abu 'Abdillah Muhammad bin Yusuf al-Sanusi al-Tilimsani",
    tahunWafat: 'w. 895 H',
    fokusRingkas:
      'Matan induk pengajian Sifat 20 bagi Allah dan Sifat 4 bagi Rasul yang paling meluas dipelajari di Afrika Utara, Al-Azhar, dan Alam Melayu.',
    anggaranJilidAtauBab: '1 Matan & Syarah · 5 Bahagian Utama (Hukum Akal, Sifat 20, Sifat Rasul, Dalil & Kalimah Tauhid)',
    metodologiKitab:
      'Menyusun keseluruhan akidah Islam berdasarkan 3 hukum akal (Wajib, Mustahil, Ja’iz/Harus), kemudian menghuraikan 20 sifat wajib bagi Allah (Nafsiyyah, Salbiyyah, Ma’ani, Ma’nawiyyah) dan 20 sifat mustahil lawannya, 4 sifat wajib bagi Rasul, dalil-dalilnya, serta bagaimana seluruh 50 akidah ini terkumpul dalam kalimah La ilaha illallah Muhammadur Rasulullah.',
    kedudukanIlmiah:
      'Menjadi asas kepada hampir seluruh kitab Sifat 20 dalam Bahasa Melayu/Jawi seperti karya Syeikh Daud al-Fatani (Al-Durr al-Thamin & Ward al-Zawahir) dan Syeikh Zainal Abidin al-Fatani (‘Aqidah al-Najin).',
    linkedQuranRefs: [
      { surahNum: 112, ayahNum: 1, label: 'Al-Ikhlas 112:1–4' },
      { surahNum: 47, ayahNum: 19, label: 'Muhammad 47:19' },
      { surahNum: 48, ayahNum: 29, label: 'Al-Fath 48:29' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1: Tiga Bahagian Hukum Akal — Al-Wujub, Al-Istihalah & Al-Jawaz',
        tajukArab: 'فَصْلٌ فِي أَقْسَامِ الْحُكْمِ الْعَقْلِيِّ الثَّلَاثَةِ: الْوُجُوبُ وَالِاسْتِحَالَةُ وَالْجَوَازُ',
        petikanArab: 'اعْلَمْ أَنَّ الْحُكْمَ الْعَقْلِيَّ يَنْحَصِرُ فِي ثَلَاثَةِ أَقْسَامٍ: الْوُجُوبُ، وَالِاسْتِحَالَةُ، وَالْجَوَازُ. فَالْوَاجِبُ مَا لَا يُتَصَوَّرُ فِي الْعَقْلِ عَدَمُهُ، وَالْمُسْتَحِيلُ مَا لَا يُتَصَوَّرُ فِي الْعَقْلِ وُجُودُهُ، وَالْجَائِزُ مَا يَصِحُّ فِي الْعَقْلِ وُجُودُهُ وَعَدَمُهُ',
        terjemahanPetikan:
          'Ketahuilah bahawa hukum akal terbahagi kepada tiga bahagian: Wajib, Mustahil, dan Harus (Ja’iz). Wajib ialah sesuatu yang tidak tergambar pada akal ketiadaannya; Mustahil ialah sesuatu yang tidak tergambar pada akal kewujudannya; dan Harus ialah sesuatu yang sah pada akal adanya dan tiadanya.',
        huraianBab:
          'Imam al-Sanusi memulakan Umm al-Barahin dengan meletakkan kunci pemikiran rasional supaya setiap mukallaf dapat membezakan antara sifat ketuhanan yang Wajib secara azali dengan sifat makhluk yang Ja’iz (mungkin wujud dan mungkin tiada).',
        kaedahUtama: 'Memahami tiga hukum akal adalah kunci untuk memahami seluruh dalil ketuhanan dan kenabian.',
        quranRef: { surahNum: 3, ayahNum: 190, label: 'Ali ‘Imran 3:190' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2: 20 Sifat Wajib Bagi Allah SWT (Nafsiyyah, Salbiyyah, Ma’ani & Ma’nawiyyah) & 20 Lawannya',
        tajukArab: 'فَصْلٌ فِي الصِّفَاتِ الْعِشْرِينَ الْوَاجِبَةِ لِمَوْلَانَا جَلَّ وَعَزَّ وَأَضْدَادِهَا',
        petikanArab: 'فَمِمَّا يَجِبُ لِمَوْلَانَا جَلَّ وَعَزَّ عِشْرُونَ صِفَةً: الْوُجُودُ، وَالْقِدَمُ، وَالْبَقَاءُ، وَالْمُخَالَفَةُ لِلْحَوَادِثِ، وَالْقِيَامُ بِالنَّفْسِ، وَالْوَحْدَانِيَّةُ، وَالْقُدْرَةُ، وَالْإِرَادَةُ، وَالْعِلْمُ، وَالْحَيَاةُ، وَالسَّمْعُ، وَالْبَصَرُ، وَالْكَلَامُ...',
        terjemahanPetikan:
          'Maka antara sifat yang wajib bagi Tuhan kita Jalla wa ‘Azza ialah 20 sifat: Wujud, Qidam, Baqa’, Mukhalafatuhu lil-Hawadith, Qiyamuhu bi-Nafsih, Wahdaniyyah, Qudrah, Iradah, Ilmu, Hayat, Sama’, Basar, Kalam, serta 7 sifat Ma’nawiyyah (Kaunuhu Qadiran, Muridan, ‘Aliman, Hayyan, Sami’an, Basiran, Mutakalliman).',
        huraianBab:
          'Sifat 20 disusun kepada 4 kelompok: (1) Sifat Nafsiyyah: Wujud; (2) 5 Sifat Salbiyyah (menyucikan Allah daripada sifat makhluk); (3) 7 Sifat Ma’ani; (4) 7 Sifat Ma’nawiyyah, berserta 20 sifat mustahil lawannya dan 1 sifat harus (melakukan atau meninggalkan setiap perkara mumkin).',
        kaedahUtama: 'Sifat 20 bukan membataskan kesempurnaan Allah kepada 20 sahaja, tetapi merupakan induk kesempurnaan ketuhanan yang wajib diketahui oleh setiap mukallaf.',
        quranRef: { surahNum: 112, ayahNum: 1, label: 'Al-Ikhlas 112:1–4' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3: Sifat-Sifat Para Rasul a.s. — Siddiq, Amanah, Tabligh (Fathanah) & Sifat Harus',
        tajukArab: 'فَصْلٌ فِيمَا يَجِبُ وَيَسْتَحِيلُ وَيَجُوزُ فِي حَقِّ الرُّسُلِ عَلَيْهِمُ الصَّلَاةُ وَالسَّلَامُ',
        petikanArab: 'وَيَجِبُ فِي حَقِّ الرُّسُلِ عَلَيْهِمُ الصَّلَاةُ وَالسَّلَامُ: الصِّدْقُ، وَالْأَمَانَةُ، وَتَبْلِيغُ مَا أُمِرُوا بِتَبْلِيغِهِ لِلْخَلْقِ، وَيَسْتَحِيلُ فِي حَقِّهِمْ أَضْدَادُ هَٰذِهِ الصِّفَاتِ',
        terjemahanPetikan:
          'Dan wajib pada hak para Rasul a.s.: Siddiq (Benar), Amanah (Dipercayai/Ma’sum), dan Tabligh (Menyampaikan segala yang diperintahkan kepada makhluk); serta mustahil pada hak mereka lawan sifat-sifat ini (Kadzib, Khiyanah, Kitman).',
        huraianBab:
          'Menjelaskan juga sifat harus bagi para Rasul iaitu mengalami sifat-sifat kemanusiaan biasa (seperti makan, minum, sakit ringan, berkahwin) yang tidak mengurangkan martabat tinggi mereka, bahkan meninggikan darjat dan menjadi teladan buat umat.',
        kaedahUtama: 'Mukjizat yang dikurniakan Allah kepada para Rasul merupakan pengesahan Allah: "Benarlah hamba-Ku dalam segala yang disampaikannya daripada-Ku."',
        quranRef: { surahNum: 33, ayahNum: 39, label: 'Al-Ahzab 33:39' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4: Dalil Aqli & Naqli Bagi Kesemua 50 العقائد (41 Ketuhanan + 9 Kenabian)',
        tajukArab: 'فَصْلٌ فِي بَرَاهِينِ هَٰذِهِ الْعَقَائِدِ الْخَمْسِينَ',
        petikanArab: 'أَمَّا بُرْهَانُ وُجُودِهِ تَعَالَى فَحُدُوثُ الْعَالَمِ، لِأَنَّهُ لَوْ لَمْ يَكُنْ لَهُ مُحْدِثٌ بَلْ حَدَثَ بِنَفْسِهِ لَزِمَ أَنْ يَكُونَ أَحَدُ الْأَمْرَيْنِ الْمُتَسَاوِيَيْنِ مُسَاوِيًا لِصَاحِبِهِ رَاجِحًا عَلَيْهِ بِلَا سَبَبٍ، وَهُوَ مُحَالٌ',
        terjemahanPetikan:
          'Adapun bukti kewujudan Allah Ta’ala ialah kebaharuan alam; kerana sekiranya alam tiada Pencipta dan wujud dengan sendirinya, nescaya salah satu daripada dua kemungkinan yang setara (wujud dan tiada) mengatasi lawannya tanpa sebarang sebab pentarjih, dan itu adalah mustahil.',
        huraianBab:
          'Kerana kekuatan dan kejelasan dalil-dalil dalam fasal inilah kitab ini dinamakan "Umm al-Barahin" (Induk Segala Bukti/Dalil), di mana setiap sifat dibuktikan secara burhani yang mudah difahami.',
        kaedahUtama: 'Mustahil berlaku tarjih (keunggulan wujud atas tiada) tanpa adanya Murajjih (Pencipta Yang Berkuasa dan Berkehendak).',
        quranRef: { surahNum: 52, ayahNum: 35, label: 'At-Tur 52:35' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab 5: Bagaimana 50 Akidah Ini Terkandung Dalam Kalimah "La Ilaha Illallah Muhammadur Rasulullah"',
        tajukArab: 'فَصْلٌ فِي انْدِرَاجِ جَمِيعِ هَٰذِهِ الْعَقَائِدِ فِي كَلِمَةِ الشَّهَادَتَيْنِ',
        petikanArab: 'وَيَجْمَعُ مَعَانِيَ هَٰذِهِ الْعَقَائِدِ كُلِّهَا قَوْلُ: لَا إِلَٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ؛ إِذْ مَعْنَى الْأُلُوهِيَّةِ اسْتِغْنَاءُ الْإِلَٰهِ عَنْ كُلِّ مَا سِوَاهُ، وَافْتِقَارُ كُلِّ مَا سِوَاهُ إِلَيْهِ',
        terjemahanPetikan:
          'Dan terhimpun makna kesemua akidah ini dalam kalimah: La ilaha illallah Muhammadur Rasulullah; kerana makna ketuhanan (Al-Uluhiyyah) ialah terkayanya Tuhan daripada segala selain-Nya (Al-Istighna’), dan berhajatnya segala selain-Nya kepada-Nya (Al-Iftiqar).',
        huraianBab:
          'Bahagian penutup yang sangat indah dalam Umm al-Barahin: Imam al-Sanusi menghuraikan bagaimana sifat Istighna’ (Terkaya Allah daripada selain-Nya) dan sifat Iftiqar (Berhajatnya seluruh makhluk kepada Allah) merangkum kesemua 41 akidah ketuhanan, manakala syahadah kedua merangkum 9 akidah kenabian dan seluruh Rukun Iman. Oleh itu mukmin dianjurkan memperbanyakkan zikir kalimah syahadah ini dengan menghadirkan maknanya di dalam hati.',
        kaedahUtama: 'Kalimah La ilaha illallah Muhammadur Rasulullah adalah ringkasan seluruh ilmu tauhid dan kunci kebahagiaan dunia akhirat.',
        quranRef: { surahNum: 47, ayahNum: 19, label: 'Muhammad 47:19' },
      },
    ],
  },
  {
    id: 'jawharah-tauhid-laqqani',
    urutan: 14,
    group: 'asyariyyah',
    groupLabel: "Manhaj Al-Asy'ariyyah",
    judul: 'Jawharah al-Tauhid — Ibrahim al-Laqqani',
    judulArab: 'مَتْنُ جَوْهَرَةِ التَّوْحِيدِ لِلْإِمَامِ إِبْرَاهِيمَ اللَّقَانِيِّ',
    pengarang: 'Imam Burhan al-Din Ibrahim bin Ibrahim al-Laqqani al-Maliki',
    tahunWafat: 'w. 1041 H',
    fokusRingkas:
      'Matan syair (nazam Bahr al-Rajaz, 144 bait) akidah Asy’ariyyah yang masyhur dan dihafal di seluruh pusat pengajian Islam.',
    anggaranJilidAtauBab: '144 Bait Syair · 4 Bahagian (Ilahiyyat, Nubuwwat, Sam’iyyat & Khatimah Tasawuf/Akhlak)',
    metodologiKitab:
      'Menyusun keseluruhan perbahasan ilmu tauhid (Ilahiyyat, Nubuwwat, dan Sam’iyyat) dalam 144 bait syair Arab yang indah dan mudah dihafal, kemudian ditutup dengan prinsip tazkiyatun nafs (pembersihan hati dan akhlak) sebagai buah kepada akidah yang sahih.',
    kedudukanIlmiah:
      'Nazam akidah paling terkenal di Universiti Al-Azhar dan Nusantara, disyarahkan oleh pengarangnya sendiri (*Hidayat al-Murid*), anaknya ‘Abd al-Salam al-Laqqani (*Ithaf al-Murid*), dan Syeikh al-Islam Ibrahim al-Bajuri (*Tuhfat al-Murid*).',
    linkedQuranRefs: [
      { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      { surahNum: 20, ayahNum: 5, label: 'Taha 20:5' },
      { surahNum: 9, ayahNum: 119, label: 'At-Taubah 9:119' },
    ],
    linkedHadithIds: ['bukhari-1', 'muslim-55', 'tirmidzi-2516'],
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab 1 (Bait 1–19): Mukadimah Nazam, Kewajipan Ma’rifatullah & Hakikat Iman',
        tajukArab: 'الْمُقَدِّمَةُ وَوُجُوبُ الْمَعْرِفَةِ وَتَفْسِيرُ الْإِيمَانِ (الْأَبْيَاتُ ١–١٩)',
        petikanArab: 'الْحَمْدُ لِلَّهِ عَلَى صِلَاتِهِ * ثُمَّ سَلَامُ اللَّهِ مَعْ صَلَاتِهِ / عَلَى نَبِيٍّ جَاءَ بِالتَّوْحِيدِ * وَقَدْ خَلَا الدِّينُ عَنِ التَّوْحِيدِ / فَأَرْشَدَ الْخَلْقَ لِدِينِ الْحَقِّ * بِسَيْفِهِ وَهَدْيِهِ لِلْحَقِّ',
        terjemahanPetikan:
          'Segala puji bagi Allah atas kurniaan-Nya, kemudian salam dan selawat Allah ke atas Nabi yang datang membawa Tauhid ketika agama-agama telah sunyi daripada Tauhid, lalu baginda membimbing makhluk kepada agama yang benar.',
        huraianBab:
          'Menjelaskan kewajipan setiap mukallaf mengenal Allah (Bait 13: "Fa kullu man mukallafun syar’an wajab / ‘Alaihi an ya’rifa ma qad wajab / Lillahi wal-ja’iza wal-mumtani’a / Wa mithla ذا lir-rusli fastami’a"), serta takrif iman dan hubungan pertambahan iman dengan amal soleh.',
        kaedahUtama: 'Setiap mukallaf wajib mengetahui sifat yang wajib, harus, dan mustahil bagi Allah dan para Rasul.',
        quranRef: { surahNum: 47, ayahNum: 19, label: 'Muhammad 47:19' },
      },
      {
        noBab: 2,
        tajukBab: 'Bab 2 (Bait 20–57): Ilahiyyat — Sifat 20, Tanzih & Kaidah "Kullu Ma Khatara bi-Balik"',
        tajukArab: 'مَبَاحِثُ الْإِلَٰهِيَّاتِ وَالصِّفَاتِ الْعِشْرِينَ وَالتَّنْزِيهِ (الْأَبْيَاتُ ٢٠–٥٧)',
        petikanArab: 'فَوَاجِبٌ لَهُ الْوُجُودُ وَالْقِدَمْ * كَذَا بَقَاءٌ لَا يُشَابُ بِالْعَدَمْ / وَكُلُّ مَا خَطَرَ بِالْبَالِ فَمَا * حَقِيقَةٌ بِذَلِكَ الْجَلَالِ (فَاللَّهُ بِخِلَافِ ذَلِكَ)',
        terjemahanPetikan:
          'Maka wajib bagi-Nya sifat Wujud dan Qidam, demikian juga Baqa’ yang tidak dicemari ketiadaan... Dan segala apa yang terlintas di fikiran (tentang rupa makhluk), maka keagungan Allah berbeza daripada bayangan tersebut.',
        huraianBab:
          'Menghuraikan Sifat Nafsiyyah, Salbiyyah, Ma’ani, dan Ma’nawiyyah dalam bait-bait yang sangat mudah dihafal, termasuk kaedah memahami ayat-ayat mutasyabihat antara manhaj Tafwidh al-Salaf dan Ta’wil al-Khalaf untuk menolak tasybih (Bait 40: "Wa kullu nassin awhama at-tasybiha / Awwilhu aw fawwidh wa rum tanziha").',
        kaedahUtama: 'Setiap nas yang zahirnya menimbulkan sangkaan tasybih hendaklah disucikan maknanya melalui Tafwidh (menyerahkan hakikat makna kepada Allah) atau Ta’wil yang layak bagi keagungan-Nya.',
        quranRef: { surahNum: 42, ayahNum: 11, label: 'Asy-Syura 42:11' },
      },
      {
        noBab: 3,
        tajukBab: 'Bab 3 (Bait 58–83): Nubuwwat — Sifat Para Rasul, Mukjizat, Israk Mikraj & Keutamaan Sahabat',
        tajukArab: 'مَبَاحِثُ النُّبُوَّاتِ وَالْمُعْجِزَاتِ وَالْإِسْرَاءِ وَفَضْلِ الصَّحَابَةِ (الْأَبْيَاتُ ٥٨–٨٣)',
        petikanArab: 'وَأَرْسَلَ الْأَنْبِيَا ذَوِي فَطَانَهْ * بِالصِّدْقِ وَالتَّبْلِيغِ وَالْأَمَانَهْ / وَجَائِزٌ فِي حَقِّهِمْ مِنْ عَرَضِ * بِغَيْرِ نَقْصٍ كَخَفِيفِ الْمَرَضِ',
        terjemahanPetikan:
          'Dan Allah telah mengutuskan para Nabi yang memiliki sifat Fathanah (Kebijaksanaan), bersama Siddiq (Benar), Tabligh (Menyampaikan), dan Amanah; serta harus pada hak mereka sifat kemanusiaan tanpa kecacatan seperti sakit yang ringan.',
        huraianBab:
          'Dalam bait terkenal ini, Imam al-Laqqani menggabungkan keempat-empat sifat wajib bagi Rasul (Fathanah, Siddiq, Tabligh, Amanah) dalam satu bait syair, diikuti ketetapan Israk dan Mikraj, Syafaat Nabi ﷺ, serta keutamaan Khulafa’ Ar-Rasyidin, 10 Sahabat dijamin syurga, dan Ahlul Bait.',
        kaedahUtama: 'Para Nabi bersifat Fathanah, Siddiq, Tabligh, dan Amanah, serta terpelihara (ma’sum) seperti para malaikat.',
        quranRef: { surahNum: 17, ayahNum: 1, label: 'Al-Isra’ 17:1' },
      },
      {
        noBab: 4,
        tajukBab: 'Bab 4 (Bait 84–126): Sam’iyyat — Kubur, Kebangkitan, Mizan, Sirat, Syurga, Neraka & Karamah Wali',
        tajukArab: 'مَبَاحِثُ السَّمْعِيَّاتِ وَالْيَوْمِ الْآخِرِ وَكَرَامَاتِ الْأَوْلِيَاءِ (الْأَبْيَاتُ ٨٤–١٢٦)',
        petikanArab: 'وَأَثْبِتَنْ لِلْأَوْلِيَا الْكَرَامَهْ * وَمَنْ نَفَاهَا فَانْبِذَنْ كَلَامَهْ / وَواجِبٌ إِيمَانُنَا بِالْمَوْتِ * وَيَقْبِضُ الرُّوحَ رَسُولُ الْمَوْتِ',
        terjemahanPetikan:
          'Dan tetapkanlah karamah bagi para wali Allah, dan sesiapa yang menafikannya maka tolaklah perkataannya. Dan wajib keimanan kita terhadap kematian, di mana roh dicabut oleh Malaikat Maut.',
        huraianBab:
          'Menghimpunkan seluruh perkara ghaib dan Hari Akhirat: kematian mengikut ajal, soalan kubur, nikmat dan azab kubur, Ba’th (kebangkitan), Hasyr, Hisab, Mizan, Sirat, Haudh (Telaga Nabi ﷺ), kekalnya Syurga dan Neraka, serta kewajipan bertaubat dan menjauhi dosa besar.',
        kaedahUtama: 'Beriman dengan seluruh perkara Sam’iyyat sebagaimana warid dalam Al-Quran dan Sunnah yang sahih.',
        quranRef: { surahNum: 99, ayahNum: 7, label: 'Az-Zalzalah 99:7–8' },
      },
      {
        noBab: 5,
        tajukBab: 'Bab 5 (Bait 127–144): Khatimah — Buah Akidah Dalam Akhlak, Tazkiyatun Nafs & Doa Penutup',
        tajukArab: 'خَاتِمَةٌ فِي تَزْكِيَةِ النَّفْسِ وَالْأَخْلَاقِ وَأَمْرَاضِ الْقُلُوبِ (الْأَبْيَاتُ ١٢٧–١٤٤)',
        petikanArab: 'وَأَمَرُوا بِالْعُرْفِ وَاجْتِنَابِ * نَمِيمَةٍ وَغِيبَةٍ وَعَابِ / وَالْعُجْبَ وَالْكِبْرَ وَدَاءَ الْحَسَدِ * كَذَا الْمِرَاءَ وَالْجَدَلْ فَاعْتَمِدِ',
        terjemahanPetikan:
          'Dan mereka memerintahkan kebaikan serta menjauhi adu domba (namimah), mengumpat (ghibah), dan mencela; serta jauhi sifat ujub, takabbur, penyakit hasad, dan perdebatan yang sia-sia.',
        huraianBab:
          'Keistimewaan agung Jawharah al-Tauhid ialah penutupnya yang menyatukan Ilmu Tauhid dengan Ilmu Akhlak/Tasawuf: memerintahkan amar makruf nahi mungkar, membersihkan hati daripada ujub, takabbur, hasad, ghibah, dan namimah, serta berhias dengan sifat qana’ah, zuhud, dan ikhlas kerana Allah.',
        kaedahUtama: 'Akidah yang sahih wajib membuahkan kebersihan hati dan kemuliaan akhlak.',
        quranRef: { surahNum: 26, ayahNum: 88, label: 'Asy-Syu’ara’ 26:88–89' },
      },
    ],
  },
];
