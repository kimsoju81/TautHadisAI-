export type MustalahBookGroup =
  | 'mustalah-al-hadith'
  | 'hadis-daif-maudu'
  | 'kitab-takhrij-penilaian';

export interface MustalahBookChapter {
  noBab: number;
  tajukBab: string;
  tajukArab: string;
  petikanArab: string;
  terjemahanPetikan: string;
  huraianBab: string;
  kaedahPenilaian: string;
  contohDarjatAtauHukum: string;
}

export interface MustalahReferenceBook {
  id: string;
  urutan: number;
  group: MustalahBookGroup;
  groupLabel: string;
  judul: string;
  judulRingkas: string;
  judulArab: string;
  pengarang: string;
  tahunWafat: string;
  fokusRingkas: string;
  anggaranJilidAtauBab: string;
  metodologiKitab: string;
  kedudukanIlmiah: string;
  senaraiBab: MustalahBookChapter[];
}

export const MUSTALAH_BOOKS_FULL_DATA: MustalahReferenceBook[] = [
  // ============================================================================
  // KUMPULAN 1: MUSTALAH AL-HADITH (5 KITAB)
  // ============================================================================
  {
    id: 'marifah-ulum-al-hadith-al-hakim',
    urutan: 1,
    group: 'mustalah-al-hadith',
    groupLabel: 'Mustalah al-Hadith',
    judul: "Ma'rifah 'Ulum al-Hadith — Al-Hakim al-Naisaburi",
    judulRingkas: "Ma'rifah 'Ulum al-Hadith (Al-Hakim)",
    judulArab: 'مَعْرِفَةُ عُلُومِ الْحَدِيثِ لِلْحَاكِمِ النَّيْسَابُورِيِّ',
    pengarang: 'Imam Abu ‘Abdillah Muhammad bin ‘Abdillah al-Hakim al-Naisaburi',
    tahunWafat: 'w. 405 H',
    fokusRingkas:
      'Antara kitab asas terawal menyusun kategori dan cabang ilmu hadis secara sistematik.',
    anggaranJilidAtauBab:
      '52 Nau’ · 680 Poin & Riwayat Penuh (Rujukan Dar Ibn Hazm / Al-Salum 2003)',
    metodologiKitab:
      'Membahagikan ilmu Mustalah al-Hadith kepada 52 kategori (nau’) bermula daripada sifat hadis sahih, mursal, munqati’, musalsal, hingga tabaqat perawi dan ‘ilal hadis, lengkap dengan contoh sanad.',
    kedudukanIlmiah:
      'Rujukan perintis kurun ke-4/5 Hijrah yang menjadi jambatan utama antara karya Al-Ramahurmuzi dengan Muqaddimah Ibn al-Salah.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Nau’ Pertama: Mengenal Hadis Sahih dan Martabatnya (معرفة الصحيح من السقيم)',
        tajukArab: 'النَّوْعُ الْأَوَّلُ: مَعْرِفَةُ الصَّحِيحِ مِنَ السَّقِيمِ',
        petikanArab:
          'الصَّحِيحُ مَا يَرْوِيهِ الصَّحَابِيُّ الْمَشْهُورُ عَنْ رَسُولِ اللَّهِ ﷺ ثُمَّ التَّابِعِيُّ الثِّقَةُ حَتَّى يَنْتَهِيَ إِلَى الْمُخَرِّجِ',
        terjemahanPetikan:
          'Hadis sahih ialah apa yang diriwayatkan oleh sahabat yang masyhur daripada Rasulullah ﷺ, kemudian tabi’in yang thiqah sehingga sampai kepada pengumpul hadis.',
        huraianBab:
          'Imam al-Hakim menyusun 10 bahagian hadis sahih: 5 bahagian yang disepakati (seperti riwayat al-Bukhari dan Muslim) dan 5 bahagian yang diperselisihkan oleh sebahagian huffaz.',
        kaedahPenilaian:
          'Kesahihan sanad menuntut perawi thiqah yang terkenal dengan periwayatan serta bebas daripada tadlis dan ‘illah.',
        contohDarjatAtauHukum: 'Martabat Tertinggi: Muttafaqun ‘Alaih (Riwayat Syaikhain).',
      },
      {
        noBab: 2,
        tajukBab: 'Nau’ Ke-8 & Ke-9: Mengenal Hadis Mursal dan Munqati’',
        tajukArab: 'مَعْرِفَةُ الْمُرْسَلِ وَالْمُنْقَطِعِ وَالْمُعْضَلِ',
        petikanArab:
          'الْمُرْسَلُ مَا يَرْوِيهِ التَّابِعِيُّ الْكَبِيرُ عَنْ رَسُولِ اللَّهِ ﷺ مِنْ غَيْرِ ذِكْرِ الصَّحَابِيِّ',
        terjemahanPetikan:
          'Hadis Mursal ialah apa yang diriwayatkan oleh Tabi’in besar secara terus daripada Rasulullah ﷺ tanpa menyebut nama Sahabat.',
        huraianBab:
          'Membezakan antara Mursal (gugur sahabat di hujung sanad selepas tabi’in), Munqati’ (gugur seorang perawi di tengah sanad), dan Mu’dal (gugur dua perawi berturut-turut).',
        kaedahPenilaian:
          'Mursal tabi’in kibar seperti Sa’id bin al-Musayyab mempunyai kedudukan khas apabila dikuatkan oleh jalur lain.',
        contohDarjatAtauHukum: 'Klasifikasi Sanad Terputus (Mursal, Munqati’, Mu’dal).',
      },
      {
        noBab: 3,
        tajukBab: 'Nau’ Ke-18: Mengenal ‘Ilal al-Hadith (Kecacatan Tersembunyi)',
        tajukArab: 'مَعْرِفَةُ عِلَلِ الْحَدِيثِ وَأَجْنَاسِهَا',
        petikanArab:
          'إِنَّمَا يُعَلَّلُ الْحَدِيثُ مِنْ أَوْجُهٍ لَيْسَ لِلْجَرْحِ فِيهَا مَدْخَلٌ، فَإِنَّ حَدِيثَ الْمَجْرُوحِ سَاقِطٌ وَاهٍ',
        terjemahanPetikan:
          'Sesungguhnya sesuatu hadis itu dikesan mempunyai ‘illah daripada pelbagai sudut yang bukan semata-mata jarh perawi, kerana hadis perawi majruh memang sudah gugur.',
        huraianBab:
          'Al-Hakim membentangkan 10 jenis ‘illah hadis berserta contoh praktikal bagaimana sanad yang zahirnya tampak bersambung rupa-rupanya mursal atau tersilap nama perawi.',
        kaedahPenilaian:
          '‘Illah dikesan melalui pengumpulan seluruh jalur sanad dan perbandingan hafalan para huffaz.',
        contohDarjatAtauHukum: 'Hadis Mu’allal (Mardud kerana kecacatan tersembunyi).',
      },
      {
        noBab: 4,
        tajukBab: 'Nau’ Ke-21: Mengenal Nasikh dan Mansukh Hadis',
        tajukArab: 'مَعْرِفَةُ النَّاسِخِ وَالْمَنْسُوخِ مِنَ الْحَدِيثِ',
        petikanArab:
          'كُنْتُ نَهَيْتُكُمْ عَنْ زِيَارَةِ الْقُبُورِ أَلَا فَزُورُوهَا',
        terjemahanPetikan:
          'Dahulu aku melarang kamu daripada menziarahi kubur, ketahuilah sekarang ziarahilah ia.',
        huraianBab:
          'Menjelaskan cara mengenali hadis yang mansukh melalui penegasan Nabi ﷺ sendiri, keterangan sahabat, atau tarikh sejarah periwayatan.',
        kaedahPenilaian:
          'Hadis sahih yang telah mansukh tidak lagi diamalkan hukumnya kerana digantikan dengan hukum nasikh.',
        contohDarjatAtauHukum: 'Syarat Istidlal: Hadis Maqbul mestilah Ghair Mansukh.',
      },
      {
        noBab: 5,
        tajukBab: 'Nau’ Ke-26 & Ke-27: Mengenal Hadis Syaz dan Hadis Mudraj',
        tajukArab: 'مَعْرِفَةُ الشَّاذِّ وَالْمُدْرَجِ فِي الْمَتْنِ وَالْإِسْنَادِ',
        petikanArab:
          'الشَّاذُّ حَدِيثٌ يَتَفَرَّدُ بِهِ ثِقَةٌ مِنْ الثِّقَاتِ وَلَيْسَ لِلْحَدِيثِ أَصْلٌ مُتَابِعٌ لِذَلِكَ الثِّقَةِ',
        terjemahanPetikan:
          'Syaz menurut Al-Hakim ialah hadis yang diriwayatkan secara bersendirian oleh seorang thiqah tanpa ada asal mutaba’ah baginya.',
        huraianBab:
          'Menghuraikan takrif Syaz serta Mudraj (sisipan kata-kata sahabat atau perawi ke dalam matan hadis tanpa pemisah yang jelas).',
        kaedahPenilaian:
          'Lafaz tambahan perawi yang disisipkan (idraj) hendaklah diasingkan daripada sabda asal Rasulullah ﷺ.',
        contohDarjatAtauHukum: 'Pemisahan Matan Nabawi daripada Lafaz Mudraj.',
      },
    ],
  },
  {
    id: 'muqaddimah-ibn-al-salah',
    urutan: 2,
    group: 'mustalah-al-hadith',
    groupLabel: 'Mustalah al-Hadith',
    judul: "Muqaddimah Ibn al-Salah ('Ulum al-Hadith) — Ibn al-Salah",
    judulRingkas: 'Muqaddimah Ibn al-Salah',
    judulArab: 'مُقَدِّمَةُ ابْنِ الصَّلَاحِ فِي عُلُومِ الْحَدِيثِ',
    pengarang: 'Al-Hafiz Abu ‘Amr ‘Uthman bin ‘Abd al-Rahman Ibn al-Salah al-Syahrazuri',
    tahunWafat: 'w. 643 H',
    fokusRingkas:
      'Kitab induk rujukan klasifikasi sahih, hasan, da’if, dan 65 istilah ilmu hadis.',
    anggaranJilidAtauBab:
      '65 Nau’ · 944 Halaman Penuh & 697 Nota Kaki (Tahqiq Bint al-Shati’, Dar al-Ma‘arif)',
    metodologiKitab:
      'Menghimpunkan, menyaring, dan memuktamadkan takrif-takrif ilmu hadis daripada kitab-kitab terdahulu (Al-Khatib al-Baghdadi, Al-Hakim, Ibn ‘Abd al-Barr) ke dalam 65 bab (nau’) yang tersusun.',
    kedudukanIlmiah:
      'Paksi utama seluruh karya Mustalah al-Hadith selepas kurun ke-7 Hijrah; diringkaskan oleh Al-Nawawi, Ibn Kathir, dan disyarahkan oleh Al-‘Iraqi serta Ibn Hajar.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Nau’ Ke-1: Takrif Muktamad Hadis Sahih & 7 Martabatnya',
        tajukArab: 'النَّوْعُ الْأَوَّلُ: مَعْرِفَةُ الصَّحِيحِ مِنْ الْحَدِيثِ وَأَقْسَامِهِ',
        petikanArab:
          'الْحَدِيثُ الصَّحِيحُ: هُوَ الْمُسْنَدُ الَّذِي يَتَّصِلُ إِسْنَادُهُ بِنَقْلِ الْعَدْلِ الضَّابِطِ عَنِ الْعَدْلِ الضَّابِطِ إِلَى مُنْتَهَاهُ، وَلَا يَكُونُ شَاذًّا وَلَا مُعَلَّلًا',
        terjemahanPetikan:
          'Hadis Sahih ialah hadis musnad yang bersambung sanadnya melalui nukilan perawi yang adil lagi dabit daripada perawi adil lagi dabit hingga ke penghujungnya, serta tidak syaz dan tidak mu’allal.',
        huraianBab:
          'Takrif Ibn al-Salah ini menjadi definisi standard seluruh ulama hadis kerana merangkumi 5 syarat: bersambung sanad, adil perawi, dabit perawi, tiada syaz, dan tiada ‘illah.',
        kaedahPenilaian:
          'Martabat tertinggi ialah Muttafaqun ‘Alaih, diikuti riwayat Bukhari sahaja, Muslim sahaja, syarat keduanya, syarat Bukhari, syarat Muslim, dan sahih di sisi imam lain.',
        contohDarjatAtauHukum: '5 Syarat Asas Hadis Sahih & 7 Martabat Sahih.',
      },
      {
        noBab: 2,
        tajukBab: 'Nau’ Ke-2: Mengenal Hadis Hasan (Li Dzatihi & Li Ghairihi)',
        tajukArab: 'النَّوْعُ الثَّانِي: مَعْرِفَةُ الْحَدِيثِ الْحَسَنِ',
        petikanArab:
          'الْحَسَنُ قِسْمَانِ: أَحَدُهُمَا مَا لَا يَخْلُو إِسْنَادُهُ مِنْ مَسْتُورٍ لَمْ تَتَحَقَّقْ أَهْلِيَّتُهُ... وَالثَّانِي أَنْ يَكُونَ رَاوِيهِ مَشْهُورًا بِالصِّدْقِ وَالْأَمَانَةِ غَيْرَ أَنَّهُ لَمْ يَبْلُغْ دَرَجَةَ رِجَالِ الصَّحِيحِ',
        terjemahanPetikan:
          'Hadis Hasan terbahagi kepada dua bahagian: pertama yang dikuatkan melalui jalur lain (Hasan li Ghairihi), dan kedua yang perawinya masyhur dengan kejujuran tetapi hafalannya sedikit di bawah perawi Sahih (Hasan li Dzatihi).',
        huraianBab:
          'Ibn al-Salah menyatukan takrif Al-Khattabi, Al-Tirmidzi, dan Ibn al-Jawzi dengan memisahkan secara jelas antara Hasan li Dzatihi dan Hasan li Ghairihi.',
        kaedahPenilaian:
          'Hadis Hasan diterima sebagai hujah dalam hukum syarak sama seperti hadis Sahih walaupun martabat kekuatannya di bawah Sahih.',
        contohDarjatAtauHukum: 'Maqbul: Hasan li Dzatihi & Hasan li Ghairihi.',
      },
      {
        noBab: 3,
        tajukBab: 'Nau’ Ke-3: Mengenal Hadis Da’if dan Cabang-Cabangnya',
        tajukArab: 'النَّوْعُ الثَّالِثُ: مَعْرِفَةُ الضَّعِيفِ مِنَ الْحَدِيثِ',
        petikanArab:
          'كُلُّ حَدِيثٍ لَمْ يَجْتَمِعْ فِيهِ صِفَاتُ الْحَدِيثِ الصَّحِيحِ وَلَا صِفَاتُ الْحَدِيثِ الْحَسَنِ فَهُوَ حَدِيثٌ ضَعِيفٌ',
        terjemahanPetikan:
          'Setiap hadis yang tidak terkumpul padanya sifat-sifat hadis Sahih dan tidak pula sifat-sifat hadis Hasan, maka ia adalah hadis Da’if.',
        huraianBab:
          'Menghuraikan bagaimana kehilangan satu syarat, dua syarat, atau lebih daripada syarat kesahihan melahirkan pelbagai kategori hadis da’if mengikut tahap kelemahannya.',
        kaedahPenilaian:
          'Kelemahan ringan kerana hafalan perawi boleh terangkat dengan mutaba’ah, manakala kelemahan berat kerana dusta atau tuduhan dusta tidak boleh terangkat.',
        contohDarjatAtauHukum: 'Mardud: Pembahagian Da’if Ringan & Da’if Berat.',
      },
      {
        noBab: 4,
        tajukBab: 'Nau’ Ke-14 & Ke-15: Mengenal Hadis Munkar, Matruk, dan Mutaba’ah',
        tajukArab: 'مَعْرِفَةُ الْمُنْكَرِ وَالِاعْتِبَارِ وَالْمُتَابَعَاتِ وَالشَّوَاهِدِ',
        petikanArab:
          'الِاعْتِبَارُ هُوَ النَّظَرُ فِي طُرُقِ الْحَدِيثِ لِيُعْرَفَ هَلْ شَارَكَ الرَّاوِيَ غَيْرُهُ أَمْ تَفَرَّدَ',
        terjemahanPetikan:
          'Al-I’tibar ialah proses memeriksa jalur-jalur hadis untuk mengetahui sama ada perawi tersebut disertai oleh perawi lain (mutaba’ah/syahid) atau bersendirian.',
        huraianBab:
          'Menjelaskan kaedah praktikal mengkaji jalur sanad (i’tibar) bagi membezakan mutaba’ah tammah (sokongan pada guru yang sama), mutaba’ah qasirah, dan syahid (sokongan daripada sahabat berbeza).',
        kaedahPenilaian:
          'Perawi da’if yang menyalahi perawi thiqah melahirkan hadis Munkar yang tertolak.',
        contohDarjatAtauHukum: 'Kaedah I’tibar, Mutaba’at, dan Syawahid.',
      },
      {
        noBab: 5,
        tajukBab: 'Nau’ Ke-23: Lafaz-Lafaz Jarh wa Ta’dil dan Martabatnya',
        tajukArab: 'مَعْرِفَةُ أَلْفَاظِ الْجَرْحِ وَالتَّعْدِيلِ وَمَرَاتِبِهَا',
        petikanArab:
          'أَعْلَى مَرَاتِبِ التَّعْدِيلِ: ثِقَةٌ، أَوْ حُجَّةٌ، أَوْ ثَبْتٌ، أَوْ ضَابِطٌ',
        terjemahanPetikan:
          'Martabat tertinggi dalam ta’dil ialah lafaz: Thiqah, Hujjah, Thabt, atau Dabit.',
        huraianBab:
          'Menyusun 4 tingkatan lafaz Ta’dil (pujian) dan 4 tingkatan lafaz Jarh (kritikan) berdasarkan karya Ibn Abi Hatim al-Razi sebagai kayu ukur menilai status perawi.',
        kaedahPenilaian:
          'Jarh Mufassar (kritikan yang dijelaskan sebabnya) didahulukan ke atas Ta’dil umum menurut jumhur muhaqqiqin.',
        contohDarjatAtauHukum: '4 Tingkatan Ta’dil & 4 Tingkatan Jarh.',
      },
    ],
  },
  {
    id: 'nukhbah-al-fikar-ibn-hajar',
    urutan: 3,
    group: 'mustalah-al-hadith',
    groupLabel: 'Mustalah al-Hadith',
    judul: "Nukhbah al-Fikar & syarahnya Nuzhah al-Nazar — Al-Hafiz Ibn Hajar al-'Asqalani",
    judulRingkas: 'Nukhbah al-Fikar & Nuzhah al-Nazar',
    judulArab: 'نُخْبَةُ الْفِكَرِ وَشَرْحُهَا نُزْهَةُ النَّظَرِ فِي تَوْضِيحِ نُخْبَةِ الْفِكَرِ',
    pengarang: 'Al-Hafiz Syihab al-Din Ahmad bin ‘Ali bin Hajar al-‘Asqalani',
    tahunWafat: 'w. 852 H',
    fokusRingkas:
      'Ringkasan sistematik pembahagian darjat hadis mengikut jumlah jalur (Mutawatir/Ahad) serta status penerimaan (Maqbul/Mardud).',
    anggaranJilidAtauBab:
      'Matan Nukhbah + Syarah Penuh Nuzhah al-Nazar (223 Bahagian, 161 Nota Kaki & 120 Indeks)',
    metodologiKitab:
      'Menyusun ilmu Mustalah menggunakan kaedah pembahagian logik bercabang (al-sabr wa al-taqsim): bermula dengan pembahagian khabar mengikut bilangan jalur, kemudian Maqbul (4 jenis) dan Mardud (disebabkan gugur sanad atau celaan pada perawi).',
    kedudukanIlmiah:
      'Matan dan syarah Mustalah al-Hadith paling masyhur di seluruh dunia Islam kerana ketepatan definisi dan susunan klasifikasinya.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Fasal 1: Pembahagian Khabar Mengikut Jalur — Mutawatir, Masyhur, ‘Aziz, dan Gharib',
        tajukArab: 'تَقْسِيمُ الْخَبَرِ بِاعْتِبَارِ وُصُولِهِ إِلَيْنَا: الْمُتَوَاتِرُ وَالْآحَادُ',
        petikanArab:
          'فَالْخَبَرُ إِمَّا أَنْ يَكُونَ لَهُ طُرُقٌ بِلَا عَدَدٍ مُعَيَّنٍ، أَوْ مَعَ حَصْرٍ بِمَا فَوْقَ الِاثْنَيْنِ، أَوْ بِهِمَا، أَوْ بِوَاحِدٍ',
        terjemahanPetikan:
          'Khabar itu sama ada mempunyai banyak jalur tanpa bilangan tertentu (Mutawatir), atau terbatas lebih daripada dua jalur (Masyhur), atau dua jalur (‘Aziz), atau satu jalur (Gharib).',
        huraianBab:
          'Ibn Hajar merupakan tokoh yang memantapkan pengintegrasian perbahasan Mutawatir dan Ahad (Masyhur, ‘Aziz, Gharib) ke dalam pembukaan kitab Mustalah al-Hadith.',
        kaedahPenilaian:
          'Hadis Mutawatir memberi ilmu yakin (daruri) tanpa perlu dikaji perawinya, manakala hadis Ahad memberi ilmu nazari selepas disemak syarat kesahihannya.',
        contohDarjatAtauHukum: 'Mutawatir vs Ahad (Masyhur · ‘Aziz · Gharib).',
      },
      {
        noBab: 2,
        tajukBab: 'Fasal 2: Empat Kategori Hadis Maqbul (Sahih & Hasan)',
        tajukArab: 'أَقْسَامُ الْمَقْبُولِ الْأَرْبَعَةُ: الصَّحِيحُ لِذَاتِهِ وَلِغَيْرِهِ، وَالْحَسَنُ لِذَاتِهِ وَلِغَيْرِهِ',
        petikanArab:
          'فَإِنْ خَفَّ الضَّبْطُ فَالْحَسَنُ لِذَاتِهِ، وَبِكَثْرَةِ طُرُقِهِ يُصَحَّحُ',
        terjemahanPetikan:
          'Jika tahap dabit (ketepatan hafalan) sedikit ringan maka ia adalah Hasan li Dzatihi, dan dengan banyaknya jalur ia naik menjadi Sahih (li Ghairihi).',
        huraianBab:
          'Memperincikan bagaimana hadis Maqbul terbahagi kepada 4 darjat: (1) Sahih li Dzatihi, (2) Sahih li Ghairihi, (3) Hasan li Dzatihi, dan (4) Hasan li Ghairihi.',
        kaedahPenilaian:
          'Semua 4 kategori Maqbul wajib diamalkan apabila menjadi Muhkam, atau dapat dijamakkan (diselaraskan), atau menjadi Nasikh, atau Rajih.',
        contohDarjatAtauHukum: '4 Darjat Maqbul & Kaedah Jamak/Tarjih.',
      },
      {
        noBab: 3,
        tajukBab: 'Fasal 3: Sebab Mardud Pertama — Gugur Sanad (Saqt min al-Isnad)',
        tajukArab: 'الْمَرْدُودُ بِسَبَبِ سَقْطٍ مِنَ الْإِسْنَادِ: الظَّاهِرُ وَالْخَفِيُّ',
        petikanArab:
          'وَالسَّقْطُ إِمَّا أَنْ يَكُونَ مِنْ مَبَادِئِ السَّنَدِ (الْمُعَلَّقُ)، أَوْ مِنْ آخِرِهِ (الْمُرْسَلُ)، أَوْ بِاثْنَيْنِ فَأَكْثَرَ تَوَالِيًا (الْمُعْضَلُ)، أَوْ لَا (الْمُنْقَطِعُ)',
        terjemahanPetikan:
          'Gugur sanad sama ada di awal sanad (Mu’allaq), di akhir sanad selepas tabi’in (Mursal), dua perawi berturut-turut (Mu’dal), atau tidak berturut-turut (Munqati’).',
        huraianBab:
          'Membahagikan keguguran sanad kepada dua: gugur zahir (Mu’allaq, Mursal, Mu’dal, Munqati’) dan gugur tersembunyi (Mudallas dan Mursal Khafi).',
        kaedahPenilaian:
          'Gugur sanad menjadikan hadis Da’if kerana kejahilan terhadap status perawi yang gugur.',
        contohDarjatAtauHukum: '6 Jenis Gugur Sanad (Zahir & Khafi).',
      },
      {
        noBab: 4,
        tajukBab: 'Fasal 4: Sebab Mardud Kedua — Celaan Pada Perawi (10 Punca Ta’n fi al-Rawi)',
        tajukArab: 'الْمَرْدُودُ بِسَبَبِ الطَّعْنِ فِي الرَّاوِي (عَشَرَةُ أَسْبَابٍ)',
        petikanArab:
          'وَالطَّعْنُ إِمَّا أَنْ يَكُونَ لِكَذِبِ الرَّاوِي (الْمَوْضُوعُ)، أَوْ تُهْمَتِهِ بِذَلِكَ (الْمَتْرُوكُ)، أَوْ فُحْشِ غَلَطِهِ (الْمُنْكَرُ)...',
        terjemahanPetikan:
          'Celaan pada perawi sama ada kerana dustanya (Maudu’), dituduh berdusta (Matruk), terlalu banyak silap (Munkar), lalai, fasik, waham (Mu’allal), menyalahi thiqah (Mudraj/Maqlub/Syaz), jahalah, bid’ah, atau lemah hafalan.',
        huraianBab:
          'Ibn Hajar menyusun 10 punca celaan perawi mengikut urutan daripada paling berat kepada paling ringan: 5 berkaitan keadilan (‘adalah) dan 5 berkaitan hafalan (dabt).',
        kaedahPenilaian:
          'Urutan 10 ta’n ini menjadi neraca emas untuk menentukan sama ada sesuatu hadis da’if boleh dikuatkan dengan jalur lain atau tidak.',
        contohDarjatAtauHukum: '10 Punca Ta’n: 5 pada ‘Adalah & 5 pada Dabt.',
      },
    ],
  },
  {
    id: 'tadrib-al-rawi-al-suyuti',
    urutan: 4,
    group: 'mustalah-al-hadith',
    groupLabel: 'Mustalah al-Hadith',
    judul: 'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
    judulRingkas: 'Tadrib al-Rawi (Al-Suyuti)',
    judulArab: 'تَدْرِيبُ الرَّاوِي فِي شَرْحِ تَقْرِيبِ النَّوَاوِي',
    pengarang: 'Imam Jalal al-Din ‘Abd al-Rahman bin Abi Bakr al-Suyuti',
    tahunWafat: 'w. 911 H',
    fokusRingkas:
      'Syarah luas kepada Taqrib al-Nawawi yang menghuraikan kaedah penetapan darjat hadis secara terperinci.',
    anggaranJilidAtauBab:
      '2 Jilid · 65 Nau’ · 925 Halaman Penuh (Rujukan Dar al-Minhaj / Syeikh Muhammad ‘Awwamah)',
    metodologiKitab:
      'Mensyarahkan setiap perkataan matan Al-Taqrib wa al-Taisir karya Imam al-Nawawi sambil menghimpunkan nukilan kritikal daripada Al-Zarkasyi, Al-Bulqini, Al-‘Iraqi, dan Ibn Hajar.',
    kedudukanIlmiah:
      'Ensiklopedia syarah Mustalah al-Hadith yang paling lengkap menghimpunkan perdebatan dan kesimpulan para huffaz muta’akhkhirin.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab Kaedah Tashih & Tahsin Pada Zaman Muta’akhkhirin',
        tajukArab: 'حُكْمُ التَّصْحِيحِ وَالتَّحْسِينِ فِي الْأَعْصَارِ الْمُتَأَخِّرَةِ',
        petikanArab:
          'مَنْ وَجَدَ حَدِيثًا فِي جُزْءٍ أَوْ مُسْنَدٍ بِإِسْنَادٍ صَحِيحٍ جَازَ لَهُ تَصْحِيحُهُ إِنْ كَانَ مُتَأَهِّلًا لِذَلِكَ',
        terjemahanPetikan:
          'Sesiapa yang menemui hadis dalam sesuatu juzuk atau musnad dengan sanad yang sahih, harus baginya menilai sahih jika dia mempunyai keahlian dalam bidang tersebut.',
        huraianBab:
          'Imam al-Suyuti membela pandangan Ibn Hajar dan Al-Zarkasyi (berbeza dengan pandangan Ibn al-Salah) bahawa pintu menilai sahih dan hasan masih terbuka bagi ulama yang menguasai ilmu rijal dan ‘ilal.',
        kaedahPenilaian:
          'Penilaian darjat hadis oleh huffaz muta’akhkhirin yang memenuhi syarat ijtihad hadis adalah muktabar.',
        contohDarjatAtauHukum: 'Keharusan Tashih & Tahsin Bagi Ahli Hadis.',
      },
      {
        noBab: 2,
        tajukBab: 'Bab Kedudukan Hadis Sahih al-Bukhari dan Sahih Muslim',
        tajukArab: 'مَرْتَبَةُ الصَّحِيحَيْنِ وَتَقْدِيمُ الْبُخَارِيِّ عَلَى مُسْلِمٍ',
        petikanArab:
          'أَصَحُّ الْكُتُبِ بَعْدَ الْقُرْآنِ الْعَزِيزِ الصَّحِيحَانِ: الْبُخَارِيُّ وَمُسْلِمٌ، وَالْبُخَارِيُّ أَصَحُّهُمَا وَأَكْثَرُهُمَا فَوَائِدَ',
        terjemahanPetikan:
          'Kitab paling sahih selepas Al-Quran al-‘Aziz ialah Sahihain: Al-Bukhari dan Muslim, dan Al-Bukhari lebih sahih serta lebih banyak faedah fikahnya.',
        huraianBab:
          'Menjelaskan sebab Sahih al-Bukhari mengatasi Sahih Muslim dari sudut syarat perjumpaan perawi (liqa’) pada hadis mu’an’an serta ketelitian pemilihan rijal.',
        kaedahPenilaian:
          'Al-Bukhari mensyaratkan thubut al-liqa’ (terbukti pernah bertemu), manakala Muslim mencukupkan dengan al-mu’asarah ma’a imkan al-liqa’.',
        contohDarjatAtauHukum: 'Perbandingan Syarat Al-Bukhari & Muslim.',
      },
      {
        noBab: 3,
        tajukBab: 'Bab Syarat Beramal Dengan Hadis Da’if Dalam Fadilat Amal',
        tajukArab: 'شُرُوطُ الْعَمَلِ بِالْحَدِيثِ الضَّعِيفِ فِي فَضَائِلِ الْأَعْمَالِ',
        petikanArab:
          'أَنْ يَكُونَ الضَّعْفُ غَيْرَ شَدِيدٍ، وَأَنْ يَنْدَرِجَ تَحْتَ أَصْلٍ مَعْمُولٍ بِهِ، وَأَلَّا يُعْتَقَدَ عِنْدَ الْعَمَلِ بِهِ ثُبُوتُهُ',
        terjemahanPetikan:
          'Syaratnya: (1) kelemahannya tidak berat, (2) bernaung di bawah asal syarak yang diamalkan, dan (3) tidak diyakini sabitnya secara pasti ketika beramal.',
        huraianBab:
          'Al-Suyuti menukilkan tiga syarat emas yang digariskan oleh Al-Hafiz Ibn Hajar bagi mengharmonikan pandangan Imam al-Nawawi dengan ketegasan ulama hadis.',
        kaedahPenilaian:
          'Hadis da’if tidak boleh sama sekali mencipta hukum baharu atau digunakan dalam akidah dan halal-haram.',
        contohDarjatAtauHukum: '3 Syarat Ketat Riwayat Da’if Dalam Targhib.',
      },
      {
        noBab: 4,
        tajukBab: 'Bab Mengenal Tadlis dan Hukum Riwayat Perawi Mudallis',
        tajukArab: 'مَعْرِفَةُ الْمُدَلَّسِ وَأَقْسَامِ التَّدْلِيسِ وَحُكْمِهِ',
        petikanArab:
          'تَدْلِيسُ الْإِسْنَادِ: أَنْ يَرْوِيَ عَمَّنْ لَقِيَهُ مَا لَمْ يَسْمَعْ مِنْهُ مُوهِمًا أَنَّهُ سَمِعَهُ',
        terjemahanPetikan:
          'Tadlis al-Isnad ialah perawi meriwayatkan daripada guru yang pernah ditemuinya sesuatu yang tidak didengarinya dengan lafaz yang memberi sangkaan dia mendengarnya.',
        huraianBab:
          'Menghuraikan jenis-jenis tadlis: Tadlis al-Isnad, Tadlis al-Taswiyah (paling buruk), dan Tadlis al-Syuyukh.',
        kaedahPenilaian:
          'Riwayat perawi mudallis dengan lafaz ‘an (‘an’anah) tidak diterima melainkan apabila dia menyatakan tasrih bi al-sama’ (haddathana / sami’tu).',
        contohDarjatAtauHukum: 'Kaedah Menyemak ‘An’anah Perawi Mudallis.',
      },
    ],
  },
  {
    id: 'al-baith-al-hathith-ahmad-syakir',
    urutan: 5,
    group: 'mustalah-al-hadith',
    groupLabel: 'Mustalah al-Hadith',
    judul: "Al-Ba'ith al-Hathith — Ahmad Muhammad Syakir",
    judulRingkas: "Al-Ba'ith al-Hathith (Ahmad Syakir)",
    judulArab: 'الْبَاعِثُ الْحَثِيثُ شَرْحُ اخْتِصَارِ عُلُومِ الْحَدِيثِ لِابْنِ كَثِيرٍ',
    pengarang: 'Al-Hafiz Ibn Kathir (w. 774 H) & Syarah Syeikh Ahmad Muhammad Syakir',
    tahunWafat: 'w. 1377 H / 1958 M',
    fokusRingkas:
      'Ringkasan dan komentar ilmiah kepada Ikhtisar ‘Ulum al-Hadith oleh Al-Hafiz Ibn Kathir.',
    anggaranJilidAtauBab:
      '65 Nau’ · 468 Halaman Penuh & 420 Nota Kaki (Syarah Ahmad Syakir + Nota Syeikh al-Albani)',
    metodologiKitab:
      'Menghidangkan matan Ikhtisar ‘Ulum al-Hadith karya Ibn Kathir bersama ta’liq, tahqiq, dan analisis perbandingan moden oleh Syeikh Ahmad Muhammad Syakir.',
    kedudukanIlmiah:
      'Rujukan utama pengajian Mustalah al-Hadith di universiti-universiti Islam kerana menggabungkan ketajaman Ibn Kathir sebagai ahli tafsir dan hadis dengan ketelitian tahqiq Ahmad Syakir.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab Penilaian Terhadap Kitab-Kitab Sunan yang Empat & Musnad Ahmad',
        tajukArab: 'الْكَلَامُ عَلَى السُّنَنِ الْأَرْبَعَةِ وَمُسْنَدِ الْإِمَامِ أَحْمَدَ',
        petikanArab:
          'مَا سَكَتَ عَنْهُ أَبُو دَاوُدَ فِي سُنَنِهِ فَهُوَ صَالِحٌ لِلِاحْتِجَاجِ بِهِ مَا لَمْ يَظْهَرْ فِيهِ عِلَّةٌ',
        terjemahanPetikan:
          'Hadis yang didiamkan oleh Imam Abu Daud dalam Sunannya adalah layak dijadikan hujah selagi tidak zahir padanya kecacatan (‘illah).',
        huraianBab:
          'Ibn Kathir dan Ahmad Syakir mengupas metodologi Imam Abu Daud, Al-Tirmidzi, Al-Nasa’i, Ibn Majah, dan Imam Ahmad dalam menyaring hadis.',
        kaedahPenilaian:
          'Istilah Al-Tirmidzi seperti "Hasan Sahih" dan diamnya Abu Daud hendaklah disemak bersama sanad hadis tersebut.',
        contohDarjatAtauHukum: 'Metodologi Kutub al-Sunan & Musnad Ahmad.',
      },
      {
        noBab: 2,
        tajukBab: 'Bab Kritikan Terhadap Mustadrak Al-Hakim & Tahqiq Al-Dzahabi',
        tajukArab: 'مَنْهَجُ الْحَاكِمِ فِي الْمُسْتَدْرَكِ وَتَعَقُّبَاتُ الذَّهَبِيِّ عَلَيْهِ',
        petikanArab:
          'الْحَاكِمُ مُتَسَاهِلٌ فِي التَّصْحِيحِ، وَلَكِنَّ الْقِسْمَ الْأَكْبَرَ مِنْ مُسْتَدْرَكِهِ صَحِيحٌ أَوْ حَسَنٌ',
        terjemahanPetikan:
          'Al-Hakim agak longgar (mutasahil) dalam menilai sahih, namun bahagian terbesar daripada Mustadraknya adalah sahih atau hasan sebagaimana ditapis oleh Al-Dzahabi.',
        huraianBab:
          'Menjelaskan bagaimana memanfaatkan Talkhis al-Mustadrak oleh Imam al-Dzahabi dalam menapis hadis-hadis Al-Mustadrak.',
        kaedahPenilaian:
          'Apabila Al-Hakim menilai sahih dan disepakati oleh Al-Dzahabi, ia menjadi petunjuk kuat kesahihan kecuali jika ditemui ‘illah.',
        contohDarjatAtauHukum: 'Kaedah Semakan Al-Mustadrak & Talkhis Al-Dzahabi.',
      },
      {
        noBab: 3,
        tajukBab: 'Bab Ziyadah al-Thiqah (Tambahan Perawi Thiqah) & Hukumnya',
        tajukArab: 'حُكْمُ زِيَادَةِ الثِّقَةِ فِي الْمَتْنِ وَالْإِسْنَادِ',
        petikanArab:
          'زِيَادَةُ الثِّقَةِ مَقْبُولَةٌ مَا لَمْ تُنَافِ رِوَايَةَ مَنْ هُوَ أَوْثَقُ مِنْهُ أَوْ أَكْثَرُ عَدَدًا',
        terjemahanPetikan:
          'Tambahan daripada perawi thiqah diterima selagi ia tidak bercanggah dengan riwayat perawi yang lebih thiqah atau lebih ramai.',
        huraianBab:
          'Membincangkan neraca para huffaz dalam membezakan antara Ziyadah al-Thiqah yang diterima (maqbulah) dengan tambahan yang bersifat syaz.',
        kaedahPenilaian:
          'Keputusan menerima atau menolak tambahan bergantung kepada qarain (petunjuk) dalam setiap hadis secara khusus.',
        contohDarjatAtauHukum: 'Ziyadah al-Thiqah vs Syudzudz.',
      },
      {
        noBab: 4,
        tajukBab: 'Bab Kaedah Mengenal Sahabat dan Keadilan Seluruh Sahabat Nabi ﷺ',
        tajukArab: 'مَعْرِفَةُ الصَّحَابَةِ وَأَنَّهُمْ كُلُّهُمْ عُدُولٌ',
        petikanArab:
          'الصَّحَابَةُ كُلُّهُمْ عُدُولٌ عِنْدَ أَهْلِ السُّنَّةِ وَالْجَمَاعَةِ لِثَنَاءِ اللَّهِ وَرَسُولِهِ عَلَيْهِمْ',
        terjemahanPetikan:
          'Para Sahabat semuanya adalah adil di sisi Ahli Sunnah Wal Jamaah kerana pujian Allah dan Rasul-Nya ke atas mereka.',
        huraianBab:
          'Menetapkan prinsip ijmak ahli hadis bahawa semua sahabat Nabi ﷺ bersifat adil, maka kejahilan nama sahabat dalam sanad (seperti "daripada seorang sahabat") tidak mencacatkan kesahihan hadis.',
        kaedahPenilaian:
          'Jahalah al-Sahabi la tadurr (tidak diketahuinya nama sahabat secara spesifik tidak memudaratkan kesahihan sanad).',
        contohDarjatAtauHukum: 'Keadilan Mutlak Sahabat (‘Adalah al-Sahabah).',
      },
    ],
  },

  // ============================================================================
  // KUMPULAN 2: HADIS DA'IF & MAUDU' (5 KITAB)
  // ============================================================================
  {
    id: 'al-mauduat-ibn-al-jawzi',
    urutan: 6,
    group: 'hadis-daif-maudu',
    groupLabel: "Hadis Da'if & Maudu'",
    judul: "Al-Maudu'at — Ibn al-Jawzi",
    judulRingkas: "Al-Maudu'at (Ibn al-Jawzi)",
    judulArab: 'كِتَابُ الْمَوْضُوعَاتِ مِنَ الْأَحَادِيثِ الْمَرْفُوعَاتِ',
    pengarang: 'Al-Hafiz جمال الدين Abu al-Faraj ‘Abd al-Rahman bin ‘Ali Ibn al-Jawzi',
    tahunWafat: 'w. 597 H',
    fokusRingkas:
      'Himpunan ensiklopedia terawal hadis-hadis palsu (maudu’) mengikut bab akidah dan fikah berserta pendedahan perawi pendusta.',
    anggaranJilidAtauBab: '3–4 Jilid · 1,850 Hadis Penuh (Shamela #882)',
    metodologiKitab:
      'Menyusun riwayat-riwayat yang dihukum palsu mengikut bab ilmu (Tauhid, Iman, Ilmu, Solat, Zakat, Puasa, Fadilat, dan Akhirat), membawakan sanadnya penuh, lalu mendedahkan nama perawi pendusta (wadda’/kadzdzab) dalam sanad tersebut.',
    kedudukanIlmiah:
      'Kitab induk paling masyhur dalam bidang hadis Maudu’, walaupun sebahagian kecil hukumnya dikritik agak tegas (mutasyaddid) dan disemak semula oleh Ibn Hajar serta Al-Suyuti.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Muqaddimah: Punca Kemunculan Pemalsuan Hadis & Golongan Wadda’in',
        tajukArab: 'مُقَدِّمَةٌ فِي أَسْبَابِ وَضْعِ الْحَدِيثِ وَأَصْنَافِ الْوَضَّاعِينَ',
        petikanArab:
          'إِنَّ قَوْمًا نَسَبُوا إِلَى رَسُولِ اللَّهِ ﷺ مَا لَمْ يَقُلْهُ، إِمَّا لِإِفْسَادِ الشَّرِيعَةِ أَوْ نُصْرَةً لِمَذْهَبٍ أَوْ تَرْغِيبًا لِلْعَوَامِّ',
        terjemahanPetikan:
          'Sesungguhnya segolongan manusia telah menisbahkan kepada Rasulullah ﷺ apa yang tidak baginda sabdakan, sama ada untuk merosakkan syariat, membela mazhab taksub, atau kononnya menggalakkan orang awam beramal.',
        huraianBab:
          'Ibn al-Jawzi memperincikan kategori pemalsu hadis: golongan Zindiq, pentaksub politik/aliran, tukang cerita (qussas), dan ahli zuhud jahil yang mereka hadis fadilat surah.',
        kaedahPenilaian:
          'Pemalsuan hadis adalah dosa besar walaupun dilakukan atas alasan menggalakkan manusia berbuat kebaikan (targhib).',
        contohDarjatAtauHukum: 'Maudu’ (Haram Diriwayatkan Tanpa Penjelasan).',
      },
      {
        noBab: 2,
        tajukBab: 'Kitab al-Tauhid & al-Sunnah: Saringan Riwayat Palsu Berkaitan Sifat dan Akal',
        tajukArab: 'كِتَابُ التَّوْحِيدِ وَذِكْرِ الْأَحَادِيثِ الْمَوْضُوعَةِ فِي الْعَقْلِ',
        petikanArab:
          'أَوَّلُ مَا خَلَقَ اللَّهُ الْعَقْلُ، قَالَ لَهُ أَقْبِلْ فَأَقْبَلَ... (قَالَ ابْنُ الْجَوْزِيِّ: هَذَا حَدِيثٌ مَوْضُوعٌ لَا يَصِحُّ)',
        terjemahanPetikan:
          'Riwayat: "Perkara pertama yang Allah ciptakan ialah akal..." (Ibn al-Jawzi menegaskan: Ini adalah hadis maudu’ yang tidak sahih sama sekali daripada Nabi ﷺ).',
        huraianBab:
          'Membuktikan bahawa seluruh jalur hadis keutamaan akal yang berbunyi "Awwalu ma khalaqallahu al-‘aql" adalah palsu dan bercanggah dengan hadis sahih penciptaan Qalam dan Arasy.',
        kaedahPenilaian:
          'Kesemua jalur riwayat ini melalui perawi-perawi matruk dan kadzdzab seperti Maysarah bin ‘Abdih.',
        contohDarjatAtauHukum: 'Maudu’ (Palsu Pada Semua Jalurnya).',
      },
      {
        noBab: 3,
        tajukBab: 'Kitab al-‘Ilm: Semakan Riwayat "Tuntutlah Ilmu Walaupun Sampai Ke China"',
        tajukArab: 'كِتَابُ الْعِلْمِ: حَدِيثُ اطْلُبُوا الْعِلْمَ وَلَوْ بِالصِّينِ',
        petikanArab:
          'اطْلُبُوا الْعِلْمَ وَلَوْ بِالصِّينِ (قَالَ ابْنُ حِبَّانَ وَابْنُ الْجَوْزِيِّ: بَاطِلٌ لَا أَصْلَ لَهُ، فِي إِسْنَادِهِ أَبُو عَاتِكَةَ طَرِيفُ بْنُ سُلَيْمَانَ)',
        terjemahanPetikan:
          '"Tuntutlah ilmu walaupun sampai ke negeri China." (Dinilai batil tiada asal oleh Ibn Hibban dan Ibn al-Jawzi kerana dalam sanadnya terdapat Abu ‘Atikah Tarif bin Sulaiman).',
        huraianBab:
          'Ibn al-Jawzi mendedahkan bahawa Abu ‘Atikah dikenal pasti oleh Imam al-Bukhari sebagai munkar al-hadith dan oleh Al-Sulaimani sebagai pemalsu hadis.',
        kaedahPenilaian:
          'Keutamaan menuntut ilmu telah sabit melalui puluhan hadis sahih tanpa memerlukan riwayat palsu ini.',
        contohDarjatAtauHukum: 'Maudu’ / Batil.',
      },
      {
        noBab: 4,
        tajukBab: 'Kitab Fada’il al-Quran: Pendedahan Hadis Palsu Fadilat Surah Demi Surah',
        tajukArab: 'بَابُ الْأَحَادِيثِ الْمَوْضُوعَةِ فِي فَضَائِلِ السُّوَرِ سُورَةً سُورَةً',
        petikanArab:
          'اعْتَرَفَ نُوحُ بْنُ أَبِي مَرْيَمَ أَنَّهُ وَضَعَ أَحَادِيثَ فِي فَضَائِلِ الْقُرْآنِ سُورَةً سُورَةً لِيَشْغَلَ النَّاسَ بِالْقُرْآنِ',
        terjemahanPetikan:
          'Nuh bin Abi Maryam mengaku bahawa dia telah mereka-reka hadis palsu tentang kelebihan Al-Quran surah demi surah kononnya untuk menyibukkan manusia dengan Al-Quran.',
        huraianBab:
          'Mengingatkan para pentafsir dan penceramah supaya menjauhi riwayat fadilat surah demi surah yang direka oleh Nuh al-Jami’ dan Maysarah bin ‘Abdih.',
        kaedahPenilaian:
          'Pengakuan perawi sendiri (iqrar al-wadda’) adalah bukti paling kuat kepalsuan sesuatu riwayat.',
        contohDarjatAtauHukum: 'Maudu’ Dengan Pengakuan Pereka.',
      },
    ],
  },
  {
    id: 'al-laali-al-masnuah-al-suyuti',
    urutan: 7,
    group: 'hadis-daif-maudu',
    groupLabel: "Hadis Da'if & Maudu'",
    judul: "Al-La'ali' al-Masnu'ah fi al-Ahadith al-Maudu'ah — Imam Jalal al-Din al-Suyuti",
    judulRingkas: "Al-La'ali' al-Masnu'ah (Al-Suyuti)",
    judulArab: 'اللَّآلِئُ الْمَصْنُوعَةُ فِي الْأَحَادِيثِ الْمَوْضُوعَةِ',
    pengarang: 'Imam Jalal al-Din ‘Abd al-Rahman bin Abi Bakr al-Suyuti',
    tahunWafat: 'w. 911 H',
    fokusRingkas:
      'Ringkasan dan semakan kritikal (ta’aqqubat) terhadap Al-Maudu’at karya Ibn al-Jawzi bagi memisahkan hadis yang benar-benar palsu daripada hadis yang hanya da’if atau mempunyai syawahid.',
    anggaranJilidAtauBab: '2 Jilid + Al-Zayl · 1,850 Hadis Penuh (Shamela #6062)',
    metodologiKitab:
      'Meringkaskan sanad Ibn al-Jawzi, mengesahkan hadis yang memang benar-benar maudu’, dan membantah (ta’aqqub) penilaian Ibn al-Jawzi pada hadis-hadis yang mempunyai jalur penguat dalam Musnad atau Sunan.',
    kedudukanIlmiah:
      'Rujukan penyimbang paling penting kepada Al-Maudu’at Ibn al-Jawzi; disusuli pula dengan kitab Al-Zayl oleh Al-Suyuti untuk hadis palsu yang tidak disebut oleh Ibn al-Jawzi.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Bab Semakan Kritikal (Ta’aqqubat) Terhadap Ketegasan Ibn al-Jawzi',
        tajukArab: 'بَيَانُ مَا تَعَقَّبَهُ الْحُفَّاظُ عَلَى ابْنِ الْجَوْزِيِّ فِي الْمَوْضُوعَاتِ',
        petikanArab:
          'أَوْرَدَ ابْنُ الْجَوْزِيِّ فِي الْمَوْضُوعَاتِ أَحَادِيثَ هِيَ مِنَ الضَّعِيفِ الَّذِي لَا يَبْلُغُ الْوَضْعَ، بَلْ فِيهَا مَا هُوَ حَسَنٌ أَوْ صَحِيحٌ',
        terjemahanPetikan:
          'Ibn al-Jawzi telah memasukkan ke dalam Al-Maudu’at sejumlah hadis yang sebenarnya hanya bertaraf da’if yang tidak sampai ke tahap palsu, bahkan ada yang hasan atau sahih.',
        huraianBab:
          'Al-Suyuti menjelaskan bahawa apabila Ibn al-Jawzi melihat satu jalur sanad yang mempunyai perawi pendusta, beliau terus menghukum hadis itu maudu’ tanpa menyemak jalur-jalur lain yang bersih.',
        kaedahPenilaian:
          'Kepalsuan satu jalur sanad tidak semestinya bermakna matan hadis itu palsu jika terdapat jalur lain yang sahih atau hasan.',
        contohDarjatAtauHukum: 'Pemisahan Antara Sanad Maudu’ & Matan Yang Mempunyai Asal.',
      },
      {
        noBab: 2,
        tajukBab: 'Bab Pengesahan Riwayat Palsu Dalam Bab Iman, Ilmu & Fadilat',
        tajukArab: 'تَقْرِيرُ الْأَحَادِيثِ الْمَوْضُوعَةِ فِي كِتَابِ الْإِيمَانِ وَالْعِلْمِ',
        petikanArab:
          'أَقَرَّ الْمُصَنِّفُ ابْنَ الْجَوْزِيِّ عَلَى مَا ثَبَتَ وَضْعُهُ بِاتِّفَاقِ النُّقَّادِ',
        terjemahanPetikan:
          'Pengarang (Al-Suyuti) memperakui ketetapan Ibn al-Jawzi pada hadis-hadis yang terbukti kepalsuannya menurut kesepakatan pengkritik hadis.',
        huraianBab:
          'Menyenaraikan ratusan riwayat yang disepakati kepalsuannya oleh Ibn al-Jawzi, Al-Dzahabi, Ibn Hajar, dan Al-Suyuti sendiri.',
        kaedahPenilaian:
          'Kesepakatan Ibn al-Jawzi dan Al-Suyuti ke atas kepalsuan sesuatu riwayat adalah hujah muktamad bahawa riwayat itu maudu’.',
        contohDarjatAtauHukum: 'Maudu’ Bi al-Ittifaq (Disepakati Kepalsuannya).',
      },
      {
        noBab: 3,
        tajukBab: 'Bab Semakan Hadis Solat & Puasa Yang Mempunyai Syawahid',
        tajukArab: 'تَعَقُّبَاتُ كِتَابِ الصَّلَاةِ وَالصِّيَامِ وَبَيَانُ شَوَاهِدِهَا',
        petikanArab:
          'قُلْتُ: لَهُ طَرِيقٌ آخَرُ عِنْدَ الطَّبَرَانِيِّ وَالْبَيْهَقِيِّ يَخْرُجُ بِهِ عَنْ حَدِّ الْوَضْعِ',
        terjemahanPetikan:
          'Aku (Al-Suyuti) berkata: Hadis ini mempunyai jalur lain di sisi Al-Tabarani dan Al-Baihaqi yang mengeluarkannya daripada batas kepalsuan.',
        huraianBab:
          'Al-Suyuti membawakan jalur-jalur tambahan daripada Mu’jam al-Tabarani, Sunan al-Baihaqi, dan Musnad al-Bazzar bagi menyelamatkan hadis yang hanya bertaraf Da’if daripada dihukum Maudu’.',
        kaedahPenilaian:
          'Ketelitian takhrij luas mencegah seseorang daripada tergesa-gesa menghukum maudu’ tanpa meliputi keseluruhan sumber.',
        contohDarjatAtauHukum: 'Naik Daripada Maudu’ Kepada Da’if / Hasan Li Ghairihi.',
      },
      {
        noBab: 4,
        tajukBab: 'Bab Riwayat Palsu Berkaitan Makanan, Terung (Al-Badhinjan), Perubatan & Kelebihan Negeri',
        tajukArab: 'بَابُ الْمَوْضُوعَاتِ فِي الْأَطْعِمَةِ وَالْبَاذِنْجَانِ وَالطِّبِّ وَفَضَائِلِ الْبُلْدَانِ',
        petikanArab:
          'أَحَادِيثُ فَضْلِ الْبَاذِنْجَانِ نحو: «الْبَاذِنْجَانُ شِفَاءٌ مِنْ كُلِّ دَاءٍ» و«الْبَاذِنْجَانُ لِمَا أُكِلَ لَهُ» وَالْعَدَسِ وَالْبِطِّيخِ كُلُّهَا مَوْضُوعَةٌ بَاطِلَةٌ لَا يَصِحُّ مِنْهَا شَيْءٌ',
        terjemahanPetikan:
          'Riwayat-riwayat tentang kelebihan terung seperti lafaz: "Terung itu penawar (ubat) bagi setiap penyakit" dan "Terung itu mengikut niat untuk apa ia dimakan", serta kelebihan kacang adas dan tembikai semuanya adalah palsu (maudu’) lagi batil, tiada satu pun yang sahih daripadanya.',
        huraianBab:
          'Imam al-Suyuti, Ibn al-Jawzi (dalam Al-Maudu’at), Ibn al-Qayyim (dalam Al-Manar al-Munif), dan Al-Albani (dalam Al-Silsilah al-Da’ifah) menegaskan bahawa riwayat "Al-Badhinjan syifa’ min kulli da’" (Terung itu ubat segala penyakit) dan "Al-Badhinjan lima ukila lahu" adalah hadis palsu (maudu’) yang direka oleh golongan zindiq dan peniaga makanan. Ia direkodkan dalam kitab-kitab Maudu’at semata-mata sebagai bahan pelajaran, semakan ilmiah, dan amaran agar umat Islam tidak menyandarkannya kepada Rasulullah ﷺ.',
        kaedahPenilaian:
          'Tanda kepalsuan jelas pada matan yang memuji jenis sayur seperti terung sebagai ubat segala penyakit atau menyamai lafaz hadis sahih Air Zamzam ("Ma’u Zamzam lima syuriba lahu").',
        contohDarjatAtauHukum: 'Maudu’ / Palsu (Direkodkan Sebagai Bahan Pelajaran & Amaran Ilmu Hadis).',
      },
    ],
  },
  {
    id: 'silsilah-al-daifah-al-albani',
    urutan: 8,
    group: 'hadis-daif-maudu',
    groupLabel: "Hadis Da'if & Maudu'",
    judul: "Silsilah al-Ahadith al-Da'ifah wa al-Maudu'ah — Muhammad Nasiruddin al-Albani",
    judulRingkas: "Silsilah al-Da'ifah (Al-Albani)",
    judulArab: 'سِلْسِلَةُ الْأَحَادِيثِ الضَّعِيفَةِ وَالْمَوْضُوعَةِ وَأَثَرُهَا السَّيِّئُ فِي الْأُمَّةِ',
    pengarang: 'Syeikh Muhammad Nasiruddin al-Albani',
    tahunWafat: 'w. 1420 H / 1999 M',
    fokusRingkas:
      'Ensiklopedia takhrij terperinci 7,000+ hadis da’if dan maudu’ yang tersebar dalam kitab, khutbah, dan masyarakat berserta analisis sanad setiap perawi.',
    anggaranJilidAtauBab: '14 Jilid Besar · 7,057 Hadis Penuh (Shamela #12762)',
    metodologiKitab:
      'Menyebut teks hadis, menetapkan darjatnya dengan tepat (Da’if, Da’if Jiddan, Munkar, Batil, Maudu’, atau La Asla Lahu), kemudian menghuraikan sumber takhrij dan biografi setiap perawi yang bermasalah dalam sanad.',
    kedudukanIlmiah:
      'Karya takhrij kontemporari paling luas dalam menyaring riwayat lemah dan palsu yang masyhur di lidah masyarakat.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Kategori 1: Hadis "La Asla Lahu" (Tiada Asal Sanad Sama Sekali)',
        tajukArab: 'الْأَحَادِيثُ الَّتِي لَا أَصْلَ لَهَا فِي كُتُبِ السُّنَّةِ',
        petikanArab:
          'حَدِيثُ: "جَاهِدُوا أَهْوَاءَكُمْ كَمَا تُجَاهِدُونَ أَعْدَاءَكُمْ" — لَا أَصْلَ لَهُ مَرْفُوعًا',
        terjemahanPetikan:
          'Ungkapan: "Berjihadlah melawan hawa nafsu kamu sebagaimana kamu berjihad melawan musuh kamu" — Tiada asal baginya sebagai hadis marfu’.',
        huraianBab:
          'Mengumpulkan ungkapan-ungkapan yang masyhur disebut di mimbar sebagai sabda Nabi ﷺ padahal ia langsung tidak mempunyai sebarang sanad dalam mana-mana kitab hadis.',
        kaedahPenilaian:
          'Ungkapan "La Asla Lahu" lebih rendah daripada hadis da’if bersanad kerana tiada sebarang rantaian perawi.',
        contohDarjatAtauHukum: 'La Asla Lahu (Tiada Sanad Dalam Kitab Hadis).',
      },
      {
        noBab: 2,
        tajukBab: 'Kategori 2: Pemisahan Tepat Antara Da’if, Da’if Jiddan, Munkar & Maudu’',
        tajukArab: 'التَّفْرِيقُ الدَّقِيقُ بَيْنَ مَرَاتِبِ الضَّعْفِ: ضَعِيفٌ، ضَعِيفٌ جِدًّا، مُنْكَرٌ، مَوْضُوعٌ',
        petikanArab:
          'الْحَدِيثُ الضَّعِيفُ لِسُوءِ حِفْظِ رَاوِيهِ قَدْ يَنْجَبِرُ بِالشَّوَاهِدِ، أَمَّا الضَّعِيفُ جِدًّا وَالْمَوْضُوعُ فَلَا يَتَقَوَّى أَبَدًا',
        terjemahanPetikan:
          'Hadis Da’if kerana sedikit lemah hafalan perawinya boleh terangkat dengan syawahid, manakala Da’if Jiddan dan Maudu’ tidak akan sesekali menjadi kuat.',
        huraianBab:
          'Menunjukkan kepentingan membezakan tahap kelemahan sanad supaya pengkaji tidak tersilap menguatkan hadis yang mengandungi perawi matruk.',
        kaedahPenilaian:
          'Himpunan jalur yang semuanya terdiri daripada perawi pendusta atau matruk tidak boleh menaikkan darjat hadis.',
        contohDarjatAtauHukum: 'Da’if Ringan vs Da’if Jiddan / Matruk.',
      },
      {
        noBab: 3,
        tajukBab: 'Kategori 3: Semakan Hadis-Hadis Masyhur Dalam Kitab Tafsir & Tasawuf',
        tajukArab: 'تَخْرِيجُ الْأَحَادِيثِ الْمُشْتَهِرَةِ فِي كُتُبِ الْوَعْظِ وَالتَّفْسِيرِ',
        petikanArab:
          'حَدِيثُ: "كُنْتُ كَنْزًا مَخْفِيًّا فَأَحْبَبْتُ أَنْ أُعْرَفَ فَخَلَقْتُ الْخَلْقَ" — لَا أَصْلَ لَهُ عِنْدَ الْمُحَدِّثِينَ',
        terjemahanPetikan:
          'Riwayat: "Aku adalah perbendaharaan yang tersembunyi, lalu Aku suka untuk dikenali maka Aku ciptakan makhluk" — Tiada asal baginya di sisi ahli hadis (sebagaimana ditegaskan oleh Ibn Taymiyyah, Al-Zarkasyi, dan Ibn Hajar).',
        huraianBab:
          'Meneruskan tradisi Al-Hafiz al-‘Iraqi dan Al-Sakhawi dalam meneliti riwayat-riwayat yang tersebar dalam kitab nasihat dan kerohanian.',
        kaedahPenilaian:
          'Makna yang baik sekalipun tidak menghalalkan penyandaran lafaz kepada Rasulullah ﷺ tanpa sanad yang sahih.',
        contohDarjatAtauHukum: 'Maudu’ / La Asla Lahu.',
      },
      {
        noBab: 4,
        tajukBab: 'Kategori 4: Kesan Buruk Penyebaran Hadis Da’if & Palsu Terhadap Umat',
        tajukArab: 'أَثَرُ الْأَحَادِيثِ الضَّعِيفَةِ وَالْمَوْضُوعَةِ فِي إِفْسَادِ الْعَقِيدَةِ وَالْعِبَادَةِ',
        petikanArab:
          'إِنَّ الِاسْتِغْنَاءَ بِالْأَحَادِيثِ الضَّعِيفَةِ وَالْمَوْضُوعَةِ يَصْرِفُ النَّاسَ عَنِ السُّنَنِ الصَّحِيحَةِ الثَّابِتَةِ',
        terjemahanPetikan:
          'Sesungguhnya bergantung kepada hadis-hadis da’if dan maudu’ akan memalingkan manusia daripada sunnah-sunnah yang sahih lagi sabit.',
        huraianBab:
          'Menjelaskan bagaimana setiap bid’ah atau khurafat dalam masyarakat lazimnya berpunca daripada berpegang dengan riwayat palsu dan meninggalkan hadis sahih.',
        kaedahPenilaian:
          'Dalam setiap bab ibadah dan akhlak, hadis sahih dan hasan sudah mencukupi tanpa memerlukan riwayat palsu.',
        contohDarjatAtauHukum: 'Kewajipan Mencukupkan Diri Dengan Sunnah Sahihah.',
      },
    ],
  },
  {
    id: 'al-manar-al-munif-ibn-qayyim',
    urutan: 9,
    group: 'hadis-daif-maudu',
    groupLabel: "Hadis Da'if & Maudu'",
    judul: "Al-Manar al-Munif fi al-Sahih wa al-Da'if — Ibn Qayyim al-Jawziyyah",
    judulRingkas: 'Al-Manar al-Munif (Ibn Qayyim)',
    judulArab: 'الْمَنَارُ الْمُنِيفُ فِي الصَّحِيحِ وَالضَّعِيفِ',
    pengarang: 'Imam Syams al-Din Muhammad bin Abi Bakr Ibn Qayyim al-Jawziyyah',
    tahunWafat: 'w. 751 H',
    fokusRingkas:
      'Kitab induk kaedah Naqd al-Matn (kritikan matan) yang menggariskan 50 fasal tanda-tanda hadis palsu, lemah, dan sahih tanpa bergantung kepada penelitian sanad semata-mata.',
    anggaranJilidAtauBab: '50 Fasal · 350 Entri (Tahqiq Abu Ghuddah · Shamela #8566)',
    metodologiKitab:
      'Menghuraikan kaedah kulliyyah (ضوابط نقد المتن) seperti kerapuhan lafaz, janji pahala melampau bagi amalan kecil, percanggahan dengan Al-Quran, deria, dan sejarah, serta menyenaraikan bab-bab yang tiada satu pun hadis sahih di dalamnya.',
    kedudukanIlmiah:
      'Rujukan utama dalam ilmu kritikan matan (Naqd al-Matn) dan saringan riwayat sahih, da’if, serta maudu’ yang menjadi sandaran para muhaddithin selepas kurun ke-8 Hijrah.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Fasal 1: Perbahasan Hadis Fadhilat Siwak & Gandaan 70 Kali Solat',
        tajukArab: 'فَصْلٌ فِي بَيَانِ حَدِيثِ تَضْعِيفِ الصَّلَاةِ بِالسِّوَاكِ سَبْعِينَ ضِعْفًا',
        petikanArab:
          'سُئِلْتُ عَنْ حَدِيثِ "صَلاةٌ بِسِوَاكٍ أَفْضَلُ مِنْ سَبْعِينَ صَلاةً بِغَيْرِ سِوَاكٍ" وَكَيْفَ يَكُونُ هَذَا التَّضْعِيفُ؟',
        terjemahanPetikan:
          'Aku ditanya mengenai hadis: "Solat dengan bersiwak lebih utama daripada tujuh puluh solat tanpa siwak" — bagaimanakah status kelemahan dan maksud gandaan pahala ini?',
        huraianBab:
          'Ibn Qayyim memulakan kitab dengan membezakan antara kelemahan sanad riwayat gandaan 70 kali pahala dengan kesahihan mutlak tuntutan bersiwak dalam Sahih al-Bukhari dan Sahih Muslim.',
        kaedahPenilaian:
          'Hadis gandaan 70 kali dinilai lemah kerana tadlis Ibn Ishaq, namun tuntutan bersiwak tetap sabit dengan hadis sahih.',
        contohDarjatAtauHukum: 'Pemisahan Antara Asal Ibadah Sahih & Riwayat Gandaan Da’if.',
      },
      {
        noBab: 2,
        tajukBab: 'Fasal Induk: Kaedah Mengenali Hadis Palsu Tanpa Melihat Sanad (Dawabit Naqd al-Matn)',
        tajukArab: 'فَصْلٌ فِي ضَوَابِطِ مَعْرِفَةِ الْحَدِيثِ الْمَوْضُوعِ مِنْ غَيْرِ نَظَرٍ فِي سَنَدِهِ',
        petikanArab:
          'إِنَّ هَذَا سُؤَالٌ عَظِيمُ الْقَدْرِ، وَإِنَّمَا يَعْلَمُ ذَلِكَ مَنْ تَضَلَّعَ فِي مَعْرِفَةِ السُّنَنِ الصَّحِيحَةِ وَاخْتَلَطَتْ بِلَحْمِهِ وَدَمِهِ؛ وَمِنَ الضَّوَابِطِ الْكُلِّيَّةِ لِلْمَوْضُوعِ: رَكَاكَةُ اللَّفْظِ وَمُجَازَفَتُهُ كَالْوَعْدِ بِثَوَابٍ هَائِلٍ عَلَى فِعْلٍ حَقِيرٍ.',
        terjemahanPetikan:
          'Persoalan ini amat besar nilainya; ia hanya dikuasai oleh ulama yang telah sebati ilmunya dengan Sunnah sahih. Antara tanda kepalsuan pada matan ialah kerapuhan lafaz dan janji pahala melampau atas amalan kecil, bercanggah dengan deria, serta menyalahi Al-Quran.',
        huraianBab:
          'Merupakan teras kitab Al-Manar al-Munif (hlm. 44–115, Shamela #8566) yang menetapkan neraca objektif bagi mengesan hadis rekaan melalui ciri-ciri dalaman teks matan.',
        kaedahPenilaian:
          'Qarinah lafaz ganjil, bercanggah dengan Al-Quran, atau ganjaran melampau membuktikan kepalsuan riwayat di samping penelitian sanad.',
        contohDarjatAtauHukum: 'Maudu’ (Kaedah Kulliyyah Naqd al-Matn).',
      },
      {
        noBab: 3,
        tajukBab: 'Fasal Riwayat Palsu Dalam Bab Kelebihan Makanan, Terung & Perubatan',
        tajukArab: 'فَصْلٌ فِي الْأَحَادِيثِ الْمَوْضُوعَةِ فِي الْأَطْعِمَةِ وَالْبَاذِنْجَانِ وَالْعَدَسِ',
        petikanArab:
          'أَحَادِيثُ الْبَاذِنْجَانِ وَفَضْلِهِ وَأَنَّهُ شِفَاءٌ مِنْ كُلِّ دَاءٍ — كُلُّهَا كَذِبٌ مَوْضُوعٌ، وَكَذَا أَحَادِيثُ الْعَدَسِ وَالْأَرُزِّ وَالْبِطِّيخِ.',
        terjemahanPetikan:
          'Riwayat-riwayat tentang kelebihan terung dan kononnya ia penawar bagi segala penyakit semuanya adalah dusta yang direka-reka (maudu’), begitu juga riwayat kelebihan kacang adas, beras, dan tembikai.',
        huraianBab:
          'Ibn Qayyim menegaskan bahawa para ahli hadis bersepakat bahawa riwayat pujian melampau terhadap jenis sayur dan makanan tertentu bukan sabda Nabi ﷺ, melainkan rekaan peniaga atau tukang cerita.',
        kaedahPenilaian:
          'Matan yang meniru lafaz hadis sahih Air Zamzam lalu diganti dengan nama sayur atau makanan adalah tanda kepalsuan yang nyata.',
        contohDarjatAtauHukum: 'Maudu’ / Dusta (Rekaan Pada Matan).',
      },
      {
        noBab: 4,
        tajukBab: 'Fasal Saringan Hadis Fadilat Bulan Rejab, Nisfu Syaaban & Solat Ragha’ib',
        tajukArab: 'فَصْلٌ فِي أَحَادِيثِ فَضَائِلِ رَجَبٍ وَصَلَاةِ الرَّغَائِبِ وَنِصْفِ شَعْبَانَ',
        petikanArab:
          'كُلُّ حَدِيثٍ فِي ذِكْرِ صَوْمِ رَجَبٍ وَصَلَاةِ بَعْضِ اللَّيَالِي فِيهِ كَصَلَاةِ الرَّغَائِبِ فَهُوَ كَذِبٌ مُفْتَرًى.',
        terjemahanPetikan:
          'Setiap hadis yang menyebut pengkhususan puasa Rejab dan solat malam tertentu di dalamnya seperti Solat Ragha’ib adalah dusta yang diada-adakan.',
        huraianBab:
          'Menjelaskan pendirian muktamad ulama hadis dalam membersihkan ibadah amalan fardhu dan sunnah daripada solat dan zikir rekaan mengikut hari/bulan tertentu.',
        kaedahPenilaian:
          'Ibadah bermusim yang disandarkan kepada hadis bertaraf maudu’ tidak boleh disebarkan sebagai sunnah Nabi ﷺ.',
        contohDarjatAtauHukum: 'Maudu’ (Ditolak Dalam Penetapan Ibadah Khusus).',
      },
    ],
  },
  {
    id: 'al-fawaid-al-majmuah-al-syawkani',
    urutan: 10,
    group: 'hadis-daif-maudu',
    groupLabel: "Hadis Da'if & Maudu'",
    judul: "Al-Fawa'id al-Majmu'ah fi al-Ahadith al-Maudu'ah — Imam al-Syawkani",
    judulRingkas: "Al-Fawa'id al-Majmu'ah (Al-Syawkani)",
    judulArab: 'الْفَوَائِدُ الْمَجْمُوعَةُ فِي الْأَحَادِيثِ الْمَوْضُوعَةِ',
    pengarang: 'Imam Muhammad bin ‘Ali bin Muhammad al-Syawkani',
    tahunWafat: 'w. 1250 H / 1834 M',
    fokusRingkas:
      'Himpunan komprehensif hadis-hadis palsu mengikut bab fikah dan akidah yang merumuskan kajian Ibn al-Jawzi, Al-Saghani, Al-Suyuti, Ibn ‘Iraq, dan Al-Fattani.',
    anggaranJilidAtauBab: '1 Jilid Besar · 1,414 Hadis Penuh Mengikut Bab Fikah (Shamela #2671)',
    metodologiKitab:
      'Menyusun hadis-hadis maudu’ mengikut tertib bab fikah (Thaharah, Solat, Zakat, Puasa, Haji, Jual Beli, Nikah, Jinayat, Jihad, Tafsir, Fadilat, dan Manaqib) dengan bahasa yang ringkas, padat, dan tegas.',
    kedudukanIlmiah:
      'Antara rujukan paling praktikal bagi fuqaha dan pendakwah kerana susunan bab fikahnya yang sangat kemas serta merangkumkan hasil saringan 6 abad ulama sebelumnya.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Kitab al-Thaharah & al-Solat: Saringan Riwayat Palsu Dalam Bab Bersuci & Solat',
        tajukArab: 'كِتَابُ الطَّهَارَةِ وَالصَّلَاةِ مِنَ الْأَحَادِيثِ الْمَوْضُوعَةِ',
        petikanArab:
          'حَدِيثُ: "مَنْ تَكَلَّمَ فِي الْوَضُوءِ لَمْ تُقْبَلْ صَلَاتُهُ" — مَوْضُوعٌ لَا أَصْلَ لَهُ',
        terjemahanPetikan:
          'Riwayat: "Sesiapa bercakap-cakap ketika berwuduk maka tidak diterima solatnya" — Maudu’ tiada asal baginya.',
        huraianBab:
          'Imam al-Syawkani membersihkan bab thaharah dan solat daripada puluhan riwayat rekaan seperti doa-doa khusus basuhan setiap anggota wuduk yang tiada asal daripada Nabi ﷺ.',
        kaedahPenilaian:
          'Doa basuhan anggota wuduk satu persatu tidak sabit dalam mana-mana hadis sahih; yang sabit ialah basmalah di awal dan syahadah selepas selesai wuduk.',
        contohDarjatAtauHukum: 'Maudu’ Dalam Bab Ibadah Khusus.',
      },
      {
        noBab: 2,
        tajukBab: 'Kitab al-Buyu’ & al-Nikah: Saringan Riwayat Palsu Dalam Muamalat & Kekeluargaan',
        tajukArab: 'كِتَابُ الْبُيُوعِ وَالنِّكَاحِ وَالْأَقْضِيَةِ',
        petikanArab:
          'حَدِيثُ: "شَاوِرُوهُنَّ وَخَالِفُوهُنَّ" — بَاطِلٌ لَا أَصْلَ لَهُ، بَلْ شَاوَرَ النَّبِيُّ ﷺ أُمَّ سَلَمَةَ يَوْمَ الْحُدَيْبِيَةِ وَأَخَذَ بِرَأْيِهَا',
        terjemahanPetikan:
          'Riwayat: "Bermesyuaratlah dengan kaum wanita dan selisihilah pandangan mereka" — Batil tiada asal, bahkan Nabi ﷺ bermesyuarat dengan Ummu Salamah pada hari Hudaibiyah dan menerima pandangannya.',
        huraianBab:
          'Menolak riwayat palsu yang merendahkan martabat wanita kerana ia bercanggah dengan sunnah amaliyyah Rasulullah ﷺ sendiri dalam Sahih al-Bukhari.',
        kaedahPenilaian:
          'Percanggahan dengan sirah sahihah Rasulullah ﷺ membuktikan kebatilan riwayat tersebut.',
        contohDarjatAtauHukum: 'Batil (Bercanggah Dengan Sunnah Sahihah).',
      },
      {
        noBab: 3,
        tajukBab: 'Kitab al-Manaqib: Saringan Riwayat Palsu Ketaksuban Puak & Kabilah',
        tajukArab: 'كِتَابُ الْمَنَاقِبِ وَمَا وُضِعَ تَعَصُّبًا لِلْفِرَقِ وَالْأَشْخَاصِ',
        petikanArab:
          'وَضَعَ الْمُتَعَصِّبُونَ أَحَادِيثَ كَثِيرَةً فِي فَضَائِلِ الْأَشْخَاصِ وَذَمِّ الْمُخَالِفِينَ، وَكُلُّهَا مَكْذُوبَةٌ',
        terjemahanPetikan:
          'Golongan pentaksub telah mereka-reka banyak hadis dalam memuji tokoh tertentu secara melampau dan mencela pihak lawan, dan semuanya adalah dusta.',
        huraianBab:
          'Al-Syawkani memisahkan antara hadis-hadis sahih tentang keutamaan Khulafa’ al-Rasyidin dan Ahlul Bait daripada riwayat-riwayat ghuluw (melampau) yang direka oleh golongan pelampau.',
        kaedahPenilaian:
          'Hadis yang menyebut nama aliran atau tokoh kurun kemudian secara spesifik dengan pujian/celaan melampau adalah maudu’.',
        contohDarjatAtauHukum: 'Maudu’ (Rekaan Taksub Firqah).',
      },
      {
        noBab: 4,
        tajukBab: 'Kitab al-Zuhd wa al-Raqa’iq: Pembersihan Bab Nasihat Daripada Hadis Rekaan',
        tajukArab: 'كِتَابُ الزُّهْدِ وَالرَّقَائِقِ وَالْمَوَاعِظِ',
        petikanArab:
          'حَدِيثُ: "حُبُّ الدُّنْيَا رَأْسُ كُلِّ خَطِيئَةٍ" — لَيْسَ بِحَدِيثٍ مَرْفُوعٍ، وَإِنَّمَا هُوَ مِنْ كَلَامِ بَعْضِ السَّلَفِ',
        terjemahanPetikan:
          'Ungkapan: "Cinta dunia adalah kepala segala kesalahan" — Bukan hadis marfu’ daripada Nabi ﷺ, sebaliknya ia adalah kata-kata sebahagian ulama salaf.',
        huraianBab:
          'Membezakan dengan teliti antara sabda Rasulullah ﷺ yang marfu’ dengan kata-kata hikmah tabi’in atau ahli zuhud supaya tidak berlaku pendustaan atas nama Nabi ﷺ.',
        kaedahPenilaian:
          'Kata-kata ulama salaf (athar/hikmah) tidak boleh disandarkan sebagai "Sabda Rasulullah ﷺ".',
        contohDarjatAtauHukum: 'Bukan Hadis Marfu’ (Athar / Kalam Hikmah).',
      },
    ],
  },

  // ============================================================================
  // KUMPULAN 3: KITAB TAKHRIJ & PENILAIAN (4 KITAB)
  // ============================================================================
  {
    id: 'talkhis-al-habir-ibn-hajar',
    urutan: 11,
    group: 'kitab-takhrij-penilaian',
    groupLabel: 'Kitab Takhrij & Penilaian',
    judul: "Talkhis al-Habir — Al-Hafiz Ibn Hajar al-'Asqalani",
    judulRingkas: 'Talkhis al-Habir (Ibn Hajar)',
    judulArab: 'التَّلْخِيصُ الْحَبِيرُ فِي تَخْرِيجِ أَحَادِيثِ الرَّافِعِيِّ الْكَبِيرِ',
    pengarang: 'Al-Hafiz Syihab al-Din Ahmad bin ‘Ali bin Hajar al-‘Asqalani',
    tahunWafat: 'w. 852 H',
    fokusRingkas:
      "Takhrij induk hadis-hadis fiqh Mazhab Syafi’i dalam Al-Syarh al-Kabir karya Imam al-Rafi’i (Cetakan Dar al-Kutub al-'Ilmiyyah, 1419H, 4 Jilid).",
    anggaranJilidAtauBab: "Dar al-Kutub al-'Ilmiyyah 1419H · 4 Jilid · 44 Poin & 11 Indeks Bab",
    metodologiKitab:
      "Meringkaskan dan menyempurnakan Al-Badr al-Munir karya Ibn al-Mulaqqin beserta karya Al-Zarkasyi dan Ibn al-Salah (edisi Dar al-Kutub al-'Ilmiyyah 1419H); menyebut setiap hadis dalil fiqh Syafi’i, sumber pengeluarannya, kritikan perawi, jawapan ‘ilal dan status kesahihannya.",
    kedudukanIlmiah:
      "Puncak kitab takhrij hadis-hadis fiqh Syafi’i dan rujukan utama bagi kesemua fuqaha mazhab dalam menyemak kekuatan dalil hukum dari Thaharah hingga Al-‘Itq.",
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Kitab al-Thaharah: Takhrij Hadis Air Dua Qullah & Air Laut',
        tajukArab: 'كِتَابُ الطَّهَارَةِ: تَخْرِيجُ حَدِيثِ الْقُلَّتَيْنِ وَطَهُورِيَّةِ مَاءِ الْبَحْرِ',
        petikanArab:
          'حَدِيثُ: "إِذَا بَلَغَ الْمَاءُ قُلَّتَيْنِ لَمْ يَحْمِلِ الْخَبَثَ" — رَوَاهُ الْأَرْبَعَةُ وَصَحَّحَهُ ابْنُ خُزَيْمَةَ وَابْنُ حِبَّانَ وَالْحَاكِمُ',
        terjemahanPetikan:
          'Hadis: "Apabila air mencapai dua qullah, ia tidak menanggung najis" — Diriwayatkan oleh Imam Empat (Abu Daud, Tirmidzi, Nasa’i, Ibn Majah) dan disahihkan oleh Ibn Khuzaimah, Ibn Hibban, serta Al-Hakim.',
        huraianBab:
          'Ibn Hajar membentangkan kesemua jalur hadis Dua Qullah, menjawab kritikan idtirab yang dibangkitkan oleh Ibn ‘Abd al-Barr, dan mengukuhkan kesahihannya sebagai dalil utama Mazhab Syafi’i.',
        kaedahPenilaian:
          'Kepelbagaian jalur yang saling menguatkan menafikan dakwaan idtirab yang mencacatkan.',
        contohDarjatAtauHukum: 'Sahih (Dalil Asas Thaharah Fiqh Syafi’i).',
      },
      {
        noBab: 2,
        tajukBab: 'Kitab al-Solat: Takhrij Hadis Bacaan Basmalah, Al-Fatihah & Qunut Subuh',
        tajukArab: 'كِتَابُ الصَّلَاةِ: تَخْرِيجُ أَحَادِيثِ الْبَسْمَلَةِ وَالْفَاتِحَةِ وَالْقُنُوتِ',
        petikanArab:
          'حَدِيثُ: "لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ" — مُتَّفَقٌ عَلَيْهِ مِنْ حَدِيثِ عُبَادَةَ بْنِ الصَّامِتِ',
        terjemahanPetikan:
          'Hadis: "Tiada solat bagi sesiapa yang tidak membaca Fatihatul Kitab" — Muttafaqun ‘Alaih daripada hadis ‘Ubadah bin al-Samit.',
        huraianBab:
          'Memperincikan jalur-jalur hadis rukun dan sunat solat, termasuk analisis mendalam ke atas jalur hadis Qunut Subuh daripada Anas bin Malik r.a. serta doa Iftitah dan rukuk.',
        kaedahPenilaian:
          'Mengumpulkan seluruh riwayat marfu’ dan mauquf bagi memberikan gambaran menyeluruh kepada mujtahid mazhab.',
        contohDarjatAtauHukum: 'Takhrij Komparatif Dalil Solat.',
      },
      {
        noBab: 3,
        tajukBab: 'Kitab al-Jana’iz & al-Zakat: Takhrij Solat Jenazah, Nisab Zakat & Zakat Fitrah',
        tajukArab: 'كِتَابُ الْجَنَائِزِ وَالزَّكَاةِ: تَخْرِيجُ صَلَاةِ الْجَنَازَةِ وَنِصَابِ الزَّكَاةِ',
        petikanArab:
          'حَدِيثُ: "أَسْرِعُوا بِالْجِنَازَةِ فَإِنْ تَكُ صَالِحَةً فَخَيْرٌ تُقَدِّمُونَهَا إِلَيْهِ" — مُتَّفَقٌ عَلَيْهِ، وَحَدِيثُ: "لَيْسَ فِيمَا دُونَ خَمْسِ ذَوْدٍ صَدَقَةٌ"',
        terjemahanPetikan:
          'Hadis: "Segerakanlah pengurusan jenazah..." dan hadis: "Tiada zakat pada kurang daripada lima ekor unta, lima awaq perak dan lima wasaq hasil tanaman." — Muttafaqun ‘Alaih.',
        huraianBab:
          'Menjelaskan takhrij empat takbir jenazah, talqin, keutamaan menyegerakan jenazah, serta hadis-hadis induk nisab emas, perak, tanaman dan zakat fitrah.',
        kaedahPenilaian:
          'Menyemak keselarasan lafaz fiqh dengan riwayat Sahihain dan menilai hadis gharib dalam kitab fiqh.',
        contohDarjatAtauHukum: 'Sahih Muttafaqun ‘Alaih (Jilid 2, Dar al-Kutub al-‘Ilmiyyah).',
      },
      {
        noBab: 4,
        tajukBab: 'Kitab al-Siyam & al-Hajj: Takhrij Niat Puasa Sebelum Fajar & Rukun Haji',
        tajukArab: 'كِتَابُ الصِّيَامِ وَالْحَجِّ: تَخْرِيجُ حَدِيثِ تَبْيِيتِ النِّيَّةِ وَالْحَجُّ عَرَفَةُ',
        petikanArab:
          'حَدِيثُ حَفْصَةَ: "مَنْ لَمْ يُجْمِعِ الصِّيَامَ قَبْلَ الْفَجْرِ فَلَا صِيَامَ لَهُ" — وَحَدِيثُ عَبْدِ الرَّحْمَنِ بْنِ يَعْمَرَ: "الْحَجُّ عَرَفَةُ"',
        terjemahanPetikan:
          'Hadis Hafsah: "Sesiapa tidak membulatkan niat puasa sebelum fajar maka tiada puasa baginya" dan hadis: "Haji itu adalah wukuf di Arafah."',
        huraianBab:
          'Membentangkan khilaf huffaz antara marfu’ dan mauquf pada hadis niat puasa, serta mensahihkan hadis al-Hajju ‘Arafah dan kewajipan ihram di miqat.',
        kaedahPenilaian:
          'Apabila riwayat marfu’ dan mauquf kedua-duanya daripada perawi thiqah, hukum marfu’ tetap kuat sebagai hujah.',
        contohDarjatAtauHukum: 'Sahih (Analisis Marfu’ vs Mauquf).',
      },
      {
        noBab: 5,
        tajukBab: 'Kitab al-Buyu’ & al-Mu’amalat: Takhrij Khiyar Majlis, Riba & Mudarabah',
        tajukArab: 'كِتَابُ الْبُيُوعِ وَالْمُعَامَلَاتِ: تَخْرِيجُ خِيَارِ الْمَجْلِسِ وَالنَّهْيِ عَنْ بَيْعِ الْغَرَرِ',
        petikanArab:
          'حَدِيثُ حَكِيمِ بْنِ حِزَامٍ: "الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا" — مُتَّفَقٌ عَلَيْهِ، وَحَدِيثُ: "لَا ضَرَرَ وَلَا ضِرَارَ"',
        terjemahanPetikan:
          'Hadis Hakim bin Hizam: "Penjual dan pembeli mempunyai hak khiyar selagi belum berpisah" — Muttafaqun ‘Alaih, serta hadis: "Tiada kemudaratan dan tidak boleh membalas kemudaratan."',
        huraianBab:
          'Ibn Hajar membela kesahihan kaedah La Darar wa La Dirar melalui himpunan jalur riwayat mursal dan musnad, serta mentakhrij hadis enam komoditi riba dan larangan jual beli gharar.',
        kaedahPenilaian:
          'Hadis mursal atau lemah ringan naik taraf kepada Hasan li-Ghairihi dengan himpunan syawahid.',
        contohDarjatAtauHukum: 'Sahih & Hasan li-Ghairihi (Jilid 3).',
      },
      {
        noBab: 6,
        tajukBab: 'Kitab al-Nikah, al-Sadaq & al-Talaq: Takhrij Syarat Wali & Mahar Nikah',
        tajukArab: 'كِتَابُ النِّكَاحِ وَالصَّدَاقِ وَالطَّلَاقِ: تَخْرِيجُ حَدِيثِ لَا نِكَاحَ إِلَّا بِوَلِيٍّ',
        petikanArab:
          'حَدِيثُ أَبِي مُوسَى: "لَا نِكَاحَ إِلَّا بِوَلِيٍّ" — رَوَاهُ أَحْمَدُ وَالْأَرْبَعَةُ، وَصَحَّحَهُ عَلِيُّ بْنُ الْمَدِينِيِّ وَالتِّرْمِذِيُّ وَابْنُ حِبَّانَ',
        terjemahanPetikan:
          'Hadis Abu Musa: "Tiada pernikahan melainkan dengan wali" — Diriwayatkan oleh Ahmad dan Imam Empat, serta disahihkan oleh ‘Ali bin al-Madini, Al-Tirmidzi, dan Ibn Hibban.',
        huraianBab:
          'Ibn Hajar mengupas perbahasan sanad Abu Ishaq al-Sabi’i dalam hadis wali nikah, membawakan syawahid daripada ‘Aisyah dan Ibn ‘Abbas r.a., serta mentakhrij hadis rukun mahar dan talak.',
        kaedahPenilaian:
          'Pengumpulan syawahid daripada pelbagai sahabat mengukuhkan kesahihan hadis secara qat’i.',
        contohDarjatAtauHukum: 'Sahih (Jilid 3 · Dalil Perundangan Keluarga).',
      },
      {
        noBab: 7,
        tajukBab: 'Kitab al-Jinayat, al-Hudud & al-Siyar: Takhrij Diyat, Tolak Hudud & Jihad',
        tajukArab: 'كِتَابُ الْجِنَايَاتِ وَالْحُدُودِ وَالسِّيَرِ: تَخْرِيجُ دَرْءِ الْحُدُودِ بِالشُّبُهَاتِ',
        petikanArab:
          'حَدِيثُ: "ادْرَءُوا الْحُدُودَ عَنِ الْمُسْلِمِينَ مَا اسْتَطَعْتُمْ" — وَحَدِيثُ: "لَا يَحِلُّ دَمُ امْرِئٍ مُسْلِمٍ إِلَّا بِإِحْدَى ثَلَاثٍ"',
        terjemahanPetikan:
          'Hadis: "Tolaklah hukuman hudud daripada kaum Muslimin sedaya upaya kamu apabila terdapat kesamaran" dan hadis tiga sebab halal darah seorang Muslim.',
        huraianBab:
          'Meneliti darjat riwayat marfu’ dan mauquf bagi kaedah Idra’u al-Hudud bi al-Syubuhat serta mentakhrij hadis qisas, hukum arak, murtad dan etika peperangan.',
        kaedahPenilaian:
          'Membezakan antara lafaz yang sabit secara marfu’ dengan ungkapan fuqaha yang lebih tepat sebagai athar sahabat.',
        contohDarjatAtauHukum: 'Sahih & Hasan (Jilid 4 · Hukum Jenayah).',
      },
      {
        noBab: 8,
        tajukBab: 'Kitab al-Qada’, al-Syahadat & al-‘Itq: Takhrij Pembuktian & Ijtihad Hakim',
        tajukArab: 'كِتَابُ الْقَضَاءِ وَالشَّهَادَاتِ وَالْعِتْقِ: تَخْرِيجُ الْبَيِّنَةِ وَالْيَمِينِ',
        petikanArab:
          'حَدِيثُ ابْنِ عَبَّاسٍ: "الْبَيِّنَةُ عَلَى الْمُدَّعِي وَالْيَمِينُ عَلَى مَنْ أَنْكَرَ" — رَوَاهُ الْبَيْهَقِيُّ بِإِسْنَادٍ صَحِيحٍ وَأَصْلُهُ فِي الصَّحِيحَيْنِ',
        terjemahanPetikan:
          'Hadis Ibn ‘Abbas: "Pembuktian terletak atas pihak pendakwa dan sumpah atas pihak yang menafikan" — Diriwayatkan oleh Al-Baihaqi dengan sanad sahih.',
        huraianBab:
          'Menutup jilid keempat dengan takhrij kaedah kehakiman, ijtihad Mu’adz bin Jabal, syarat saksi adil, pembebasan hamba serta penafian hadis yang tidak berasas dalam Al-Syarh al-Kabir.',
        kaedahPenilaian:
          'Penilaian menyeluruh memastikan kitab fiqh bersih daripada hadis batil yang disangkakan sahih.',
        contohDarjatAtauHukum: 'Sahih & Penutupan Takhrij 4 Jilid.',
      },
    ],
  },
  {
    id: 'nasb-al-rayah-al-zaylai',
    urutan: 12,
    group: 'kitab-takhrij-penilaian',
    groupLabel: 'Kitab Takhrij & Penilaian',
    judul: "Nasb al-Rayah — Al-Zayla'i",
    judulRingkas: "Nasb al-Rayah (Al-Zayla'i)",
    judulArab: 'نَصْبُ الرَّايَةِ لِأَحَادِيثِ الْهِدَايَةِ',
    pengarang: 'Al-Hafiz Jamal al-Din Abu Muhammad ‘Abdullah bin Yusuf al-Zayla’i al-Hanafi',
    tahunWafat: 'w. 762 H',
    fokusRingkas:
      "Takhrij induk hadis-hadis fiqh Mazhab Hanafi dalam kitab Al-Hidayah karya Imam al-Marghinani (Cetakan Dar al-Hadith / Dar Ihya' al-Turath al-'Arabi, 4 Jilid).",
    anggaranJilidAtauBab: "Dar al-Hadith / Dar Ihya' al-Turath · 4 Jilid · 25 Poin & 6 Indeks Bab",
    metodologiKitab:
      "Mentakhrij hadis-hadis dalil Mazhab Hanafi dalam Al-Hidayah (cetakan Dar al-Hadith / Dar Ihya' al-Turath al-'Arabi beserta Munyah al-Alma'i), diikuti dengan takhrij hadis-hadis dalil mazhab lain (Syafi’i, Maliki, Hanbali) secara adil dan objektif.",
    kedudukanIlmiah:
      'Dipuji tinggi oleh Al-Hafiz Ibn Hajar (yang mengarang Al-Dirayah fi Talkhis Nasb al-Rayah) kerana keinsafan ilmiah dan keluasan carian sumber hadisnya.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Kitab al-Thaharah: Takhrij Hadis Menyapu Kepala & Air Musta’mal',
        tajukArab: 'كِتَابُ الطَّهَارَةِ: تَخْرِيجُ أَحَادِيثِ مَسْحِ الرَّأْسِ وَالْمَاءِ الْمُسْتَعْمَلِ',
        petikanArab:
          'أَنَّ النَّبِيَّ ﷺ مَسَحَ بِنَاصِيَتِهِ وَعَلَى الْعِمَامَةِ — رَوَاهُ مُسْلِمٌ مِنْ حَدِيثِ الْمُغِيرَةِ بْنِ شُعْبَةَ',
        terjemahanPetikan:
          'Bahawa Nabi ﷺ menyapu bahagian ubun-ubun kepalanya dan ke atas serbannya — Diriwayatkan oleh Muslim daripada hadis Al-Mughirah bin Syu’bah.',
        huraianBab:
          'Al-Zayla’i membentangkan dalil Mazhab Hanafi tentang kadar sapuan kepala (seperempat kepala) berserta dalil mazhab lain dengan sanad dan penilaian huffaz.',
        kaedahPenilaian:
          'Menyebut lafaz penuh hadis daripada sumber asal tanpa menyembunyikan hujah mazhab lawan.',
        contohDarjatAtauHukum: 'Sahih (Riwayat Muslim · Takhrij Fiqh Muqaran).',
      },
      {
        noBab: 2,
        tajukBab: 'Kaedah "Gharib" & "Lam Ajidhu" Pada Hadis Air & Najis',
        tajukArab: 'مَنْهَجُ الزَّيْلَعِيِّ فِي قَوْلِهِ: "غَرِيبٌ" أَوْ "لَمْ أَجِدْهُ مَرْفُوعًا"',
        petikanArab:
          'حَدِيثُ: "الْمَاءُ طَهُورٌ لَا يُنَجِّسُهُ شَيْءٌ إِلَّا مَا غَيَّرَ لَوْنَهُ أَوْ طَعْمَهُ أَوْ رِيحَهُ" — قَالَ الزَّيْلَعِيُّ: غَرِيبٌ بِهَذَا التَّمَامِ وَأَصْلُهُ فِي السُّنَنِ',
        terjemahanPetikan:
          'Hadis kesucian air dengan tambahan tiga sifat perubahan: Al-Zayla’i menjelaskan lafaz tambahan itu "Gharib" secara marfu’ walaupun asas hadis Bi’r Buda’ah terdapat dalam kitab Sunan.',
        huraianBab:
          'Menjelaskan istilah teknikal Al-Zayla’i apabila beliau menyebut "Gharib" supaya pembaca memahami ia merujuk kepada ketiadaan lafaz spesifik tersebut secara marfu’.',
        kaedahPenilaian:
          'Memahami istilah khusus pengarang kitab takhrij adalah kunci ketepatan menukilkan hukum hadis.',
        contohDarjatAtauHukum: 'Istilah Khas Al-Zayla’i: "Gharib" / "Gharib Jiddan".',
      },
      {
        noBab: 3,
        tajukBab: 'Kitab al-Solat: Takhrij Hadis Raf’ al-Yadain, Membaca Amin Perlahan & Witir',
        tajukArab: 'كِتَابُ الصَّلَاةِ: تَخْرِيجُ أَحَادِيثِ رَفْعِ الْيَدَيْنِ وَالتَّأْمِينِ وَالْوِتْرِ',
        petikanArab:
          'حَدِيثُ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ: "أَلَا أُصَلِّي بِكُمْ صَلَاةَ رَسُولِ اللَّهِ ﷺ؟ فَصَلَّى فَلَمْ يَرْفَعْ يَدَيْهِ إِلَّا فِي أَوَّلِ مَرَّةٍ" — رَوَاهُ أَبُو دَاوُدَ وَالتِّرْمِذِيُّ وَحَسَّنَهُ',
        terjemahanPetikan:
          'Hadis ‘Abdullah bin Mas’ud: "Mahukah aku solat bersama kamu seperti solat Rasulullah ﷺ? Lalu beliau solat dan tidak mengangkat kedua tangannya melainkan pada kali pertama" — Diriwayatkan oleh Abu Daud dan Al-Tirmidzi.',
        huraianBab:
          'Al-Zayla’i membawakan hadis Ibn Mas’ud (dalil Hanafi) dengan segala penilaiannya, kemudian membawakan pula hadis Ibn ‘Umar dan Malik bin al-Huwairith dalam Sahihain (dalil Jumhur).',
        kaedahPenilaian:
          'Kejujuran ilmiah Al-Zayla’i menjadi teladan tertinggi dalam takhrij hadis perbandingan mazhab.',
        contohDarjatAtauHukum: 'Perbandingan Sanad Ibn Mas’ud & Ibn ‘Umar.',
      },
      {
        noBab: 4,
        tajukBab: 'Kitab al-Zakat & al-Siyam: Takhrij Zakat Tanaman (‘Usyr) & Kaffarah Puasa',
        tajukArab: 'كِتَابُ الزَّكَاةِ وَالصِّيَامِ: تَخْرِيجُ أَحَادِيثِ الْعُشْرِ وَالنِّصَابِ وَكَفَّارَةِ الْجِمَاعِ',
        petikanArab:
          'حَدِيثُ: "فِيمَا سَقَتِ السَّمَاءُ وَالْعُيُونُ الْعُشْرُ" — رَوَاهُ الْبُخَارِيُّ، وَحَدِيثُ: "لَيْسَ فِيمَا دُونَ خَمْسَةِ أَوْسُقٍ صَدَقَةٌ" — مُتَّفَقٌ عَلَيْهِ',
        terjemahanPetikan:
          'Hadis: "Pada tanaman yang disirami hujan dan mata air zakatnya satu persepuluh" (Riwayat Bukhari), dan hadis: "Tiada zakat pada tanaman yang kurang daripada lima wasaq" (Muttafaqun ‘Alaih).',
        huraianBab:
          'Menghimpunkan keseluruhan hadis umum dan khusus dalam bab zakat pertanian dan puasa bagi menjelaskan sudut istinbat Imam Abu Hanifah serta Abu Yusuf dan Muhammad al-Syaibani.',
        kaedahPenilaian:
          'Menghubungkan ilmu takhrij hadis dengan kaedah Usul Fiqh (Pertembungan ‘Am dan Khas).',
        contohDarjatAtauHukum: 'Sahih Muttafaqun ‘Alaih (Takhrij & Istinbat Usuli).',
      },
      {
        noBab: 5,
        tajukBab: 'Kitab al-Hajj & al-Nikah: Takhrij Haji Qiran, Syarat Wali & Mahar Sepuluh Dirham',
        tajukArab: 'كِتَابُ الْحَجِّ وَالنِّكَاحِ: تَخْرِيجُ أَحَادِيثِ الْقِرَانِ وَالْوَلِيِّ وَأَقَلِّ الصَّدَاقِ',
        petikanArab:
          'حَدِيثُ جَابِرٍ وَابْنِ عَبَّاسٍ فِي نِكَاحِ الْبِكْرِ وَالثَّيِّبِ: "الْأَيِّمُ أَحَقُّ بِنَفْسِهَا مِنْ وَلِيِّهَا" — رَوَاهُ مُسْلِمٌ',
        terjemahanPetikan:
          'Hadis Muslim: "Wanita janda lebih berhak ke atas dirinya berbanding walinya, manakala anak dara diminta izin daripadanya..."',
        huraianBab:
          'Membentangkan hadis-hadis keutamaan haji Qiran bagi mazhab Hanafi serta analisis mendalam hadis mahar minimum sepuluh dirham dan hak wanita dalam akad nikah.',
        kaedahPenilaian:
          'Menilai darjat perawi secara telus termasuk melemahkan riwayat Abu Hanifah/Jabir al-Ju’fi jika bercanggah dengan riwayat Sahihain.',
        contohDarjatAtauHukum: 'Sahih & Kritikan Rijal Telus (Jilid 3).',
      },
      {
        noBab: 6,
        tajukBab: 'Kitab al-Buyu’, al-Muzara’ah & al-Hudud: Takhrij Jual Beli, Sewaan Tanah & Hudud',
        tajukArab: 'كِتَابُ الْبُيُوعِ وَالْمُزَارَعَةِ وَالْحُدُودِ: تَخْرِيجُ بَيْعِ الصَّرْفِ وَالْمُزَارَعَةِ',
        petikanArab:
          'حَدِيثُ عُبَادَةَ بْنِ الصَّامِتِ: "الذَّهَبُ بِالذَّهَبِ وَالْفِضَّةُ بِالْفِضَّةِ مِثْلًا بِمِثْلٍ يَدًا بِيَدٍ" — رَوَاهُ مُسْلِمٌ',
        terjemahanPetikan:
          'Hadis ‘Ubadah bin al-Samit: "Emas dengan emas, perak dengan perak sama timbangan dan secara tunai (tangan ke tangan)" — Riwayat Muslim.',
        huraianBab:
          'Mengupas perbezaan Abu Hanifah dengan dua sahabatnya dalam isu Muzara’ah melalui hadis Rafi’ bin Khadij dan kisah tanah Khaibar serta mentakhrij hadis hudud.',
        kaedahPenilaian:
          'Menyelaraskan dalil-dalil yang kelihatan bercanggah melalui pentarjihan sanad dan penjelasan makna gharib.',
        contohDarjatAtauHukum: 'Sahih (Jilid 3–4 · Takhrij Muamalat Hanafi).',
      },
      {
        noBab: 7,
        tajukBab: 'Kitab al-Jana’iz & al-Ta’min: Takhrij Solat Jenazah & Bacaan Amin Perlahan',
        tajukArab: 'كِتَابُ الْجَنَائِزِ وَالتَّأْمِينِ: تَخْرِيجُ أَحَادِيثِ التَّكْبِيرِ وَإِخْفَاءِ التَّأْمِينِ',
        petikanArab:
          'حَدِيثُ شُعْبَةَ عَنْ سَلَمَةَ بْنِ كُهَيْلٍ عَنْ حُجْرٍ أَبِي الْعَنْبَسِ عَنْ عَلْقَمَةَ بْنِ وَائِلٍ عَنْ أَبِيهِ: "أَنَّ النَّبِيَّ ﷺ قَرَأَ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ فَقَالَ: آمِينَ وَخَفَضَ بِهَا صَوْتَهُ"',
        terjemahanPetikan:
          'Hadis Wa’il bin Hujr riwayat Syu’bah: Bahawa Nabi ﷺ membaca Amin selepas Al-Fatihah dan merendahkan suaranya — dibanding dengan riwayat Sufyan al-Thauri yang menyebut mengeraskan suara.',
        huraianBab:
          'Menampilkan kepakaran Al-Zayla’i membandingkan riwayat Syu’bah dan Sufyan al-Thauri pada sanad Salamah bin Kuhail serta menghukum sanad solat jenazah atas nabi dan para syuhada.',
        kaedahPenilaian:
          'Perbandingan antara thabat dua imam besar (Syu’bah vs Al-Thauri) dalam ilmu ‘Ilal al-Hadith.',
        contohDarjatAtauHukum: 'Kajian ‘Ilal Sanad & Tarjih Riwayat.',
      },
      {
        noBab: 8,
        tajukBab: 'Kitab al-Siyar, al-Adab & al-Fara’id: Takhrij Jihad, Adab & Pembahagian Pusaka',
        tajukArab: 'كِتَابُ السِّيَرِ وَالْأَدَبِ وَالْفَرَائِضِ: تَخْرِيجُ تَوْرِيثِ ذَوِي الْأَرْحَامِ وَأَخْذِ الْقَوَدِ',
        petikanArab:
          'حَدِيثُ: "لَا يَرِثُ الْمُسْلِمُ الْكَافِرَ وَلَا الْكَافِرُ الْمُسْلِمَ" — مُتَّفَقٌ عَلَيْهِ، وَحَدِيثُ: "الْخَالُ وَارِثُ مَنْ لَا وَارِثَ لَهُ"',
        terjemahanPetikan:
          'Hadis Muttafaqun ‘Alaih tentang halangan pusaka berbeza agama, dan hadis: "Bapa saudara sebelah ibu menjadi pewaris bagi sesiapa yang tiada waris lain."',
        huraianBab:
          'Melengkapkan jilid keempat dengan takhrij hadis hubungan antarabangsa (al-Siyar), jizyah, etika hakim dan pusaka Dzawi al-Arham dalam Mazhab Hanafi.',
        kaedahPenilaian:
          'Disempurnakan dengan catatan Munyah al-Alma’i karya Ibn Qutlubugha dalam cetakan Dar al-Hadith.',
        contohDarjatAtauHukum: 'Sahih & Hasan (Jilid 4 Penuh).',
      },
    ],
  },
  {
    id: 'majma-al-zawaid-al-haythami',
    urutan: 13,
    group: 'kitab-takhrij-penilaian',
    groupLabel: 'Kitab Takhrij & Penilaian',
    judul: "Majma' al-Zawa'id wa Manba' al-Fawa'id — Nur al-Din al-Haythami",
    judulRingkas: "Majma' al-Zawa'id (Al-Haythami)",
    judulArab: 'مَجْمَعُ الزَّوَائِدِ وَمَنْبَعُ الْفَوَائِدِ',
    pengarang: 'Al-Hafiz Nur al-Din ‘Ali bin Abi Bakr al-Haythami',
    tahunWafat: 'w. 807 H',
    fokusRingkas:
      'Menghimpunkan hadis-hadis tambahan (zawa’id) daripada 6 kitab induk ke atas Kutub al-Sittah beserta penilaian status perawi setiap hadis (Cetakan Maktabat al-Qudsi, Kaherah, 10 Jilid).',
    anggaranJilidAtauBab: 'Maktabat al-Qudsi (Kaherah) · 10 Jilid · 25 Poin & 7 Indeks Bab',
    metodologiKitab:
      'Menghimpunkan zawa’id Musnad Ahmad, Abu Ya’la, Al-Bazzar, dan tiga Mu’jam Al-Tabarani dalam cetakan 10 jilid Maktabat al-Qudsi Kaherah; membuang sanad bagi memudahkan rujukan, menyusun mengikut bab fiqh, dan menutup setiap hadis dengan penilaian rijal.',
    kedudukanIlmiah:
      'Ensiklopedia hadis zawa’id terbesar dalam sejarah Islam yang diusahakan atas saranan guru dan bapa mertuanya, Al-Hafiz Zain al-Din al-‘Iraqi.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Muqaddimah & Metodologi 6 Kitab Sumber Zawa’id (Jilid 1, Maktabat al-Qudsi)',
        tajukArab: 'مَنْهَجُ الْهَيْثَمِيِّ فِي جَمْعِ زَوَائِدِ الْمَسَانِيدِ الثَّلَاثَةِ وَالْمَعَاجِمِ الثَّلَاثَةِ',
        petikanArab:
          'جَمَعْتُ فِيهِ زَوَائِدَ مُسْنَدِ أَحْمَدَ وَأَبِي يَعْلَى وَالْبَزَّارِ وَمَعَاجِمِ الطَّبَرَانِيِّ الثَّلَاثَةِ عَلَى الْكُتُبِ السِّتَّةِ',
        terjemahanPetikan:
          'Aku menghimpunkan di dalamnya hadis-hadis tambahan daripada Musnad Ahmad, Musnad Abu Ya’la, Musnad al-Bazzar, dan tiga Mu’jam al-Tabarani (Al-Kabir, Al-Awsat, Al-Saghir) yang tiada dalam Kutub al-Sittah.',
        huraianBab:
          'Membuka akses mudah kepada hampir 19,000 hadis dalam 10 jilid Maktabat al-Qudsi yang sebelum itu tersimpan mengikut susunan nama sahabat dalam kitab Musnad dan Mu’jam.',
        kaedahPenilaian:
          'Ilmu al-Zawa’id menjimatkan masa pengkaji untuk menemukan hadis tambahan di luar Kutub al-Sittah mengikut bab fiqh.',
        contohDarjatAtauHukum: '10 Jilid Maktabat al-Qudsi · Jilid 1.',
      },
      {
        noBab: 2,
        tajukBab: 'Kitab al-Iman & al-‘Ilm: Zawa’id Keutamaan Iman & Penuntut Ilmu',
        tajukArab: 'كِتَابُ الْإِيمَانِ وَالْعِلْمِ: مَا جَاءَ فِي فَضْلِ طَلَبِ الْعِلْمِ وَأَهْلِ الْقُرْآنِ',
        petikanArab:
          'عَنْ أَبِي الدَّرْدَاءِ: "مَنْ سَلَكَ طَرِيقًا يَبْتَغِي فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ" — رَوَاهُ أَحْمَدُ وَالطَّبَرَانِيُّ وَرِجَالُهُ رِجَالُ الصَّحِيحِ',
        terjemahanPetikan:
          'Hadis zawa’id keutamaan menuntut ilmu dan menjaga kemuliaan iman daripada Musnad Ahmad dan Al-Tabarani dengan para perawi yang dinilai thiqah.',
        huraianBab:
          'Memperlihatkan ketelitian Al-Haythami menyebut sumber secara tepat (Ahmad, Abu Ya’la, Al-Bazzar, atau salah satu Mu’jam Al-Tabarani) dan menilai para perawinya.',
        kaedahPenilaian:
          'Ungkapan "Rijaluhu rijal al-Sahih" menunjukkan kesemua perawi dalam sanad itu digunakan oleh Al-Bukhari atau Muslim.',
        contohDarjatAtauHukum: 'Rijal al-Sahih (Jilid 1, Maktabat al-Qudsi).',
      },
      {
        noBab: 3,
        tajukBab: 'Kitab al-Thaharah & al-Solat: Zawa’id Solat Berjemaah, Qiamullail & Sujud',
        tajukArab: 'كِتَابُ الطَّهَارَةِ وَالصَّلَاةِ: زَوَائِدُ الْوُضُوءِ وَصَلَاةِ اللَّيْلِ وَالْجَمَاعَةِ',
        petikanArab:
          'رَوَاهُ أَحْمَدُ وَالطَّبَرَانِيُّ فِي الْكَبِيرِ، وَرِجَالُ أَحْمَدَ ثِقَاتٌ، وَفِي إِسْنَادِ الطَّبَرَانِيِّ فُلَانٌ وَثَّقَهُ ابْنُ حِبَّانَ',
        terjemahanPetikan:
          '"Diriwayatkan oleh Ahmad dan Al-Tabarani dalam Al-Kabir; para perawi Ahmad adalah thiqah, manakala pada sanad Al-Tabarani terdapat perawi yang dita’dilkan oleh Ibn Hibban."',
        huraianBab:
          'Menghimpunkan zawa’id wuduk, azan, saf solat, khusyuk, dan tahajjud dalam Jilid 1 dan Jilid 2 dengan perbezaan jelas antara "Thiqat" dan "Muwaththaq".',
        kaedahPenilaian:
          'Hadis dengan perawi "Muwaththaqun" lazimnya dinilai Hasan atau Da’if ringan yang layak dijadikan syahid.',
        contohDarjatAtauHukum: 'Sahih / Hasan (Jilid 1–2).',
      },
      {
        noBab: 4,
        tajukBab: 'Kitab al-Zakat, al-Siyam & al-Hajj: Zawa’id Sedekah, Puasa & Manasik',
        tajukArab: 'كِتَابُ الزَّكَاةِ وَالصِّيَامِ وَالْحَجِّ: زَوَائِدُ فَضْلِ الصَّدَقَةِ وَمَنَاسِكِ الْحَجِّ',
        petikanArab:
          'حَدِيثُ عُقْبَةَ بْنِ عَامِرٍ: "إِنَّ الصَّدَقَةَ لَتُطْفِئُ عَنْ أَهْلِهَا حَرَّ الْقُبُورِ" — رَوَاهُ الطَّبَرَانِيُّ فِي الْكَبِيرِ وَفِيهِ ابْنُ لَهِيعَةَ',
        terjemahanPetikan:
          'Hadis zawa’id tentang sedekah yang memadamkan kepanasan kubur bagi pengamalnya — Al-Haythami menyebut dengan jujur kewujudan Ibn Lahi’ah dalam sanad.',
        huraianBab:
          'Menunjukkan kejujuran ilmiah Al-Haythami dalam Jilid 3 apabila mendiagnosis punca kelemahan sanad zawa’id (seperti Ibn Lahi’ah atau perawi majhul) sambil menghimpunkan jalur penguat.',
        kaedahPenilaian:
          'Menamakan perawi yang menjadi punca kelemahan sanad memudahkan semakan silang dalam kitab Rijal.',
        contohDarjatAtauHukum: 'Diagnosis Tepat Sanad Zawa’id (Jilid 3).',
      },
      {
        noBab: 5,
        tajukBab: 'Kitab al-Buyu’, al-Nikah & al-Jihad: Zawa’id Muamalat, Keluarga & Siyar',
        tajukArab: 'كِتَابُ الْبُيُوعِ وَالنِّكَاحِ وَالْجِهَادِ: زَوَائِدُ الْحَلَالِ وَالْحَرَامِ وَالسِّيَرِ',
        petikanArab:
          'حَدِيثُ عَمْرِو بْنِ شُعَيْبٍ عَنْ أَبِيهِ عَنْ جَدِّهِ فِي التَّحْذِيرِ مِنَ الرِّبَا وَالْخِيَانَةِ فِي الْأَسْوَاقِ — رَوَاهُ أَحْمَدُ وَإِسْنَادُهُ حَسَنٌ',
        terjemahanPetikan:
          'Hadis zawa’id dalam Jilid 4–5 mengenai amanah perniagaan, hak suami isteri, larangan kezaliman dalam jual beli, serta adab peperangan dan kepahlawanan sahabat.',
        huraianBab:
          'Jilid 4 dan 5 cetakan Maktabat al-Qudsi mengandungi ratusan riwayat muamalat dan jihad yang tidak terdapat dalam Kutub al-Sittah.',
        kaedahPenilaian:
          'Memeriksa tarikh pertemuan dan kethiqahan sanad keluarga seperti ‘Amr bin Syu’aib daripada bapanya dan datuknya.',
        contohDarjatAtauHukum: 'Hasan & Sahih Zawa’id (Jilid 4–5).',
      },
      {
        noBab: 6,
        tajukBab: 'Kitab al-Tafsir & al-Adab wa al-Birr: Zawa’id Tafsir Ma’thur & Akhlak Mulia',
        tajukArab: 'كِتَابُ التَّفْسِيرِ وَالْأَدَبِ وَالْبِرِّ وَالصِّلَةِ (الْجُزْءُ السَّادِسُ وَالثَّامِنُ)',
        petikanArab:
          'حَدِيثُ عَبْدِ اللَّهِ بْنِ عَمْرٍو: "لَيْسَ مِنَّا مَنْ لَمْ يَرْحَمْ صَغِيرَنَا وَيَعْرِفْ حَقَّ كَبِيرِنَا" — رَوَاهُ أَحْمَدُ وَإِسْنَادُهُ حَسَنٌ',
        terjemahanPetikan:
          'Hadis: "Bukan daripada kalangan kami sesiapa yang tidak menyayangi anak kecil kami dan tidak menghormati hak orang tua kami" — Riwayat Ahmad dengan sanad hasan.',
        huraianBab:
          'Merangkumi Jilid 6–8 (Tafsir Surah demi Surah, Adab, Birr al-Walidain dan Silaturahim) yang sarat dengan hadis tarbawi berkualiti tinggi.',
        kaedahPenilaian:
          'Menggabungkan zawa’id asbabun nuzul dan adab dengan tapisan kritikan sanad yang telus.',
        contohDarjatAtauHukum: 'Hasan (Jilid 6–8 Maktabat al-Qudsi).',
      },
      {
        noBab: 7,
        tajukBab: 'Kitab al-Manaqib & al-Fitan: Zawa’id Keutamaan Sahabat & Akhir Zaman (Jilid 9–10)',
        tajukArab: 'كِتَابُ الْمَنَاقِبِ وَالْفِتَنِ وَصِفَةِ الْجَنَّةِ وَالنَّارِ (الْجُزْءُ التَّاسِعُ وَالْعَاشِرُ)',
        petikanArab:
          'أَحَادِيثُ مَنَاقِبِ الْخُلَفَاءِ الرَّاشِدِينَ وَأَهْلِ الْبَيْتِ وَالْأَنْصَارِ، وَأَحَادِيثُ الْفِتَنِ وَأَشْرَاطِ السَّاعَةِ — ج ٩–١٠',
        terjemahanPetikan:
          'Zawa’id keutamaan para Khulafa’ al-Rasyidin, Ahl al-Bait, Muhajirin dan Ansar, serta hadis fitnah akhir zaman dan gambaran syurga dalam Jilid 9–10.',
        huraianBab:
          'Dalam Jilid 9 dan 10, Al-Haythami mengasingkan hadis manaqib yang sabit daripada riwayat Syi’ah yang keterlaluan atau perawi pendusta, menjadikannya benteng aqidah Ahlus Sunnah.',
        kaedahPenilaian:
          'Menilai perawi matruk dan kadzdzab dengan tegas agar kelebihan sahabat tidak dicemari riwayat palsu.',
        contohDarjatAtauHukum: 'Saringan Ketat Manaqib & Fitan (Jilid 9–10).',
      },
    ],
  },
  {
    id: 'al-targhib-wa-al-tarhib-al-mundhiri',
    urutan: 14,
    group: 'kitab-takhrij-penilaian',
    groupLabel: 'Kitab Takhrij & Penilaian',
    judul: 'Al-Targhib wa al-Tarhib — Al-Mundhiri',
    judulRingkas: 'Al-Targhib wa al-Tarhib (Al-Mundhiri)',
    judulArab: 'التَّرْغِيبُ وَالتَّرْهِيبُ مِنَ الْحَدِيثِ الشَّرِيفِ',
    pengarang: 'Al-Hafiz Zakiy al-Din Abu Muhammad ‘Abd al-‘Azim bin ‘Abd al-Qawi al-Mundhiri',
    tahunWafat: 'w. 656 H',
    fokusRingkas:
      "Disusun dengan tanda dan penjelasan darjat yang sistematik pada permulaan serta penghujung setiap hadis berkaitan galakan amal soleh dan ancaman dosa (Dar al-Hadith, Kaherah, tahqiq Farid 'Abd al-'Aziz).",
    anggaranJilidAtauBab: "Dar al-Hadith Kaherah (Tahqiq Farid 'Abd al-'Aziz) · 4 Jilid · 25 Poin",
    metodologiKitab:
      "Cetakan Dar al-Hadith, Kaherah tahqiq Farid 'Abd al-'Aziz al-Jundi: memulakan dengan '‘An' (عن) bagi hadis yang sahih, hasan, atau mendekati keduanya, dan 'Ruwiya' (رُوِيَ) bagi hadis yang da’if, diikuti penjelasan sumber, nota kaki tahqiq serta penilaian perawi di penghujung hadis.",
    kedudukanIlmiah:
      'Kitab rujukan paling berautoriti dalam bab fadilat amal, akhlak, dan nasihat kerana menggabungkan kandungan tarbawi dengan disiplin penilaian darjat hadis yang ketat.',
    senaraiBab: [
      {
        noBab: 1,
        tajukBab: 'Muqaddimah Metodologi: Sistem Isyarat "‘An" (عن) vs "Ruwiya" (رُوِيَ)',
        tajukArab: 'مُقَدِّمَةُ الْمُنْذِرِيِّ فِي الرَّمْزِ بِـ (عَنْ) لِلصَّحِيحِ وَالْحَسَنِ وَبِـ (رُوِيَ) لِلضَّعِيفِ',
        petikanArab:
          'إِذَا كَانَ إِسْنَادُ الْحَدِيثِ صَحِيحًا أَوْ حَسَنًا أَوْ مَا قَارَبَهُمَا صَدَّرْتُهُ بِقَوْلِي: (عَنْ)، وَإِذَا كَانَ فِي إِسْنَادِهِ ضَعْفٌ صَدَّرْتُهُ بِقَوْلِي: (رُوِيَ)',
        terjemahanPetikan:
          'Apabila sanad hadis itu sahih, hasan, atau mendekati keduanya, aku memulakannya dengan perkataanku: "‘An" (Daripada...). Dan apabila pada sanadnya terdapat kelemahan, aku memulakannya dengan: "Ruwiya" (Diriwayatkan...).',
        huraianBab:
          'Sistem tanda Al-Mundhiri pada permulaan hadis membolehkan pembaca mengenali status hadis sejak perkataan pertama lagi sebelum membaca penilaian penuh di hujung hadis.',
        kaedahPenilaian:
          'Sigah Jazm ("‘An / Qala") digunakan untuk hadis Maqbul, manakala Sigah Tamrid ("Ruwiya / Yuqalu") digunakan untuk hadis Da’if.',
        contohDarjatAtauHukum: 'Kod Pembukaan: "‘An" (Maqbul) vs "Ruwiya" (Da’if).',
      },
      {
        noBab: 2,
        tajukBab: 'Penjelasan Darjat Pada Penghujung Hadis & Tahqiq Farid ‘Abd al-‘Aziz',
        tajukArab: 'بَيَانُ دَرَجَةِ الْحَدِيثِ وَحَالِ رُوَاتِهِ وَحَوَاشِي التَّحْقِيقِ فِي خَاتِمَةِ كُلِّ حَدِيثٍ',
        petikanArab:
          'رَوَاهُ الطَّبَرَانِيُّ بِأَسَانِيدَ أَحَدُهَا جَيِّدٌ، أَوْ إِسْنَادُهُ حَسَنٌ، أَوْ لَا بَأْسَ بِهِ فِي الشَّوَاهِدِ',
        terjemahanPetikan:
          '"Diriwayatkan oleh Al-Tabarani dengan beberapa sanad, salah satunya jayyid (baik)", atau "Sanadnya hasan", atau "Tidak mengapa dengannya pada bab syawahid."',
        huraianBab:
          "Edisi Dar al-Hadith Kaherah tahqiq Farid 'Abd al-'Aziz melengkapkan komentar Al-Mundhiri di hujung hadis dengan rujukan silang nombor kitab-kitab Sunan serta semakan perawi.",
        kaedahPenilaian:
          'Jika hadis diriwayatkan oleh Al-Bukhari atau Muslim, penyebutan nama mereka di hujung hadis sudah memadai sebagai tanda kesahihan tertinggi.',
        contohDarjatAtauHukum: 'Penilaian Penghujung: Sahih · Jayyid · Hasan · Muqarib.',
      },
      {
        noBab: 3,
        tajukBab: 'Kitab al-Ikhlas & al-‘Ilm: Galakan Niat Tulus, Ancaman Riya’ & Keutamaan Ilmu',
        tajukArab: 'كِتَابُ الْإِخْلَاصِ وَالْعِلْمِ: إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَالتَّرْهِيبُ مِنَ الرِّيَاءِ',
        petikanArab:
          'عَنْ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ: إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ — رَوَاهُ الْبُخَارِيُّ وَمُسْلِمٌ',
        terjemahanPetikan:
          'Daripada ‘Umar bin al-Khattab r.a. katanya: Aku mendengar Rasulullah ﷺ bersabda: "Sesungguhnya setiap amalan itu bergantung pada niat..." — Diriwayatkan oleh Al-Bukhari dan Muslim.',
        huraianBab:
          'Al-Mundhiri memulakan kitabnya dengan Bab Ikhlas dan Niat, diikuti hadis syirik kecil (riya’) serta keutamaan mengajarkan dan menyebarkan ilmu bermanfaat.',
        kaedahPenilaian:
          'Mendahulukan hadis Sahihain di awal bab memastikan setiap topik targhib berpaksikan dalil yang qat’i.',
        contohDarjatAtauHukum: 'Sahih (Susunan Hierarki Awal Bab).',
      },
      {
        noBab: 4,
        tajukBab: 'Kitab al-Solat: Targhib Azan, Saf Pertama, Rawatib, Tahajjud & Solat Jumaat',
        tajukArab: 'كِتَابُ الصَّلَاةِ: التَّرْغِيبُ فِي الْأَذَانِ وَالصَّفِّ الْأَوَّلِ وَالرَّوَاتِبِ وَالتَّهَجُّدِ وَالْجُمُعَةِ',
        petikanArab:
          'عَنْ أَبِي هُرَيْرَةَ: "لَوْ يَعْلَمُ النَّاسُ مَا فِي النِّدَاءِ وَالصَّفِّ الْأَوَّلِ ثُمَّ لَمْ يَجِدُوا إِلَّا أَنْ يَسْتَهِمُوا عَلَيْهِ لَاسْتَهَمُوا" — مُتَّفَقٌ عَلَيْهِ',
        terjemahanPetikan:
          'Hadis Abu Hurairah: "Sekiranya manusia mengetahui ganjaran pada azan dan saf pertama lalu tiada jalan selain mengundi, nescaya mereka akan mengundinya" — Muttafaqun ‘Alaih.',
        huraianBab:
          'Menghimpunkan galakan menjaga wuduk, solat berjemaah, solat sunat rawatib 12 rakaat, tahajjud dan adab hari Jumaat serta amaran keras meninggalkan solat.',
        kaedahPenilaian:
          'Mengasingkan hadis sahih solat daripada riwayat targhib yang lemah (seperti riwayat yang didahului sigah Ruwiya).',
        contohDarjatAtauHukum: 'Sahih & Hasan (Jilid 1–2 Dar al-Hadith).',
      },
      {
        noBab: 5,
        tajukBab: 'Kitab al-Zakat, al-Siyam & al-Hajj: Keutamaan Sedekah, Ramadhan & Haji Mabrur',
        tajukArab: 'كِتَابُ الزَّكَاةِ وَالصِّيَامِ وَالْحَجِّ: التَّرْغِيبُ فِي الصَّدَقَةِ وَالصِّيَامِ وَالْحَجِّ الْمَبْرُورِ',
        petikanArab:
          'عَنْ أَبِي هُرَيْرَةَ: "الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا، وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلَّا الْجَنَّةُ" — رَوَاهُ الْبُخَارِيُّ وَمُسْلِمٌ',
        terjemahanPetikan:
          'Hadis Abu Hurairah: "Umrah ke umrah menjadi penghapus dosa antara keduanya, dan haji mabrur tiada balasan baginya selain syurga" — Muttafaqun ‘Alaih.',
        huraianBab:
          'Menyentuh galakan bersedekah secara rahsia, bahaya menahan zakat, kelebihan puasa Ramadhan serta Lailatul Qadar dan ganjaran haji mabrur.',
        kaedahPenilaian:
          'Kesesuaian ayat Al-Quran sebagai pembuka bab diikuti hadis Sahihain dan Sunan.',
        contohDarjatAtauHukum: 'Sahih (Jilid 2 Dar al-Hadith).',
      },
      {
        noBab: 6,
        tajukBab: 'Kitab al-Buyu’ & al-Mu’amalat: Ancaman Riba, Rasuah & Ketidakadilan Timbangan',
        tajukArab: 'كِتَابُ الْبُيُوعِ وَالْمُعَامَلَاتِ: التَّرْهِيبُ مِنَ الرِّبَا وَالرِّشْوَةِ وَأَكْلِ السُّحْتِ',
        petikanArab:
          'عَنْ جَابِرٍ: "لَعَنَ رَسُولُ اللَّهِ ﷺ آكِلَ الرِّبَا وَمُؤْكِلَهُ وَكَاتِبَهُ وَشَاهِدَيْهِ" — رَوَاهُ مُسْلِمٌ، وَحَدِيثُ: "لَعْنَةُ اللَّهِ عَلَى الرَّاشِي وَالْمُرْتَشِي"',
        terjemahanPetikan:
          'Hadis Muslim bahawa Rasulullah ﷺ melaknat pemakan riba, pemberi, pencatat dan dua saksinya; serta laknat Allah ke atas pemberi dan penerima rasuah dalam hukuman.',
        huraianBab:
          'Memberikan penekanan tarhib terhadap kerosakan ekonomi umat melalui riba, rasuah, penipuan jual beli dan harta haram.',
        kaedahPenilaian:
          'Riwayat sahih dan hasan dikemukakan secara jelas tanpa menakut-nakutkan dengan hadis maudu’.',
        contohDarjatAtauHukum: 'Sahih & Hasan Sahih (Jilid 3).',
      },
      {
        noBab: 7,
        tajukBab: 'Kitab al-Adab, al-Birr & al-Tarhib Min al-Ghibah: Akhlak Mulia & Bahaya Lisan',
        tajukArab: 'كِتَابُ الْأَدَبِ وَالْبِرِّ وَالصِّلَةِ وَالتَّرْهِيبِ مِنَ الْغِيبَةِ وَالنَّمِيمَةِ',
        petikanArab:
          'عَنْ أَبِي الدَّرْدَاءِ: "مَا مِنْ شَيْءٍ أَثْقَلُ فِي مِيزَانِ الْمُؤْمِنِ يَوْمَ الْقِيَامَةِ مِنْ حُسْنِ الْخُلُقِ" — وَحَدِيثُ: "لَا يَدْخُلُ الْجَنَّةَ قَتَّاتٌ"',
        terjemahanPetikan:
          'Hadis Abu al-Darda’: "Tiada sesuatu yang lebih berat dalam timbangan amal seorang mukmin daripada akhlak mulia" dan hadis Muslim: "Tidak masuk syurga penyebar adu domba (namimah)."',
        huraianBab:
          'Menghimpunkan hadis-hadis targhib (berbakti kepada ibu bapa, silaturahim, akhlak mulia) dan tarhib (ancaman ghibah, namimah, memutuskan silaturahim) lengkap dengan darjatnya.',
        kaedahPenilaian:
          'Disempurnakan oleh Tahqiq Farid ‘Abd al-‘Aziz serta rujukan silang Ibn Hajar dan Al-Albani.',
        contohDarjatAtauHukum: 'Sahih & Hasan Sahih (Jilid 3–4).',
      },
      {
        noBab: 8,
        tajukBab: 'Kitab al-Tawbah, al-Zuhd & Sifat al-Jannah: Pintu Taubat & Balasan Akhirat',
        tajukArab: 'كِتَابُ التَّوْبَةِ وَالزُّهْدِ وَصِفَةِ الْجَنَّةِ وَالنَّارِ',
        petikanArab:
          'عَنْ أَنَسٍ: "لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ حِينَ يَتُوبُ إِلَيْهِ مِنْ أَحَدِكُمْ..." — مُتَّفَقٌ عَلَيْهِ',
        terjemahanPetikan:
          'Hadis Muttafaqun ‘Alaih tentang kegembiraan Allah menerima taubat hamba-Nya serta hadis targhib kepada syurga dan peringatan daripada azab neraka.',
        huraianBab:
          'Menutup jilid keempat Al-Targhib wa al-Tarhib dengan harapan rahmat Allah melalui taubat nasuha, istighfar dan kesungguhan beramal.',
        kaedahPenilaian:
          'Penilaian penutup yang seimbang antara targhib (harapan) dan tarhib (ketakutan) berpaksikan hadis sahih.',
        contohDarjatAtauHukum: 'Sahih Muttafaqun ‘Alaih (Penutup Jilid 4).',
      },
    ],
  },
];
