export type MustalahCategory =
  | 'bilangan-jalur'
  | 'sandaran'
  | 'kesinambungan-sanad'
  | 'darjat-hujah'
  | 'kecacatan-sanad-matan';

export interface MustalahTermItem {
  key: string;
  label: string;
  fullName: string;
  namaArab: string;
  kategori: MustalahCategory;
  kategoriLabel: string;
  acceptanceGroup: string;
  huraianHadis: string;
  definisiArab: string;
  sumberKitabArab: string;
  hukumIstidlal: string;
  contohLafazArab: string;
  contohTerjemahan: string;
  contohHadithId?: string;
  kitabRujukanId?: string;
  referenceBooks: string[];
  badgeClasses: string;
  panelBgClass: string;
}

export const MUSTALAH_TERMS_CATALOG: MustalahTermItem[] = [
  // =========================================================================
  // KUMPULAN 1: BILANGAN JALUR SANAD (عَدَدُ الطُّرُقِ)
  // =========================================================================
  {
    key: 'mutawatir',
    label: 'Mutawatir',
    fullName: 'Hadis Mutawatir',
    namaArab: 'الْحَدِيثُ الْمُتَوَاتِرُ',
    kategori: 'bilangan-jalur',
    kategoriLabel: 'Klasifikasi Bilangan Jalur Sanad',
    acceptanceGroup: 'Maqbul Qat‘i (Kepastian Mutlak)',
    huraianHadis:
      'Hadis yang diriwayatkan oleh sejumlah besar perawi pada setiap lapisan sanad (thabaqah) yang mustahil menurut akal dan adat untuk mereka berpakat melakukan pendustaan, serta bersandarkan kepada pancaindera (penglihatan atau pendengaran secara nyata).',
    definisiArab:
      '«فَالْأَوَّلُ الْمُتَوَاتِرُ: وَهُوَ الْمُفِيدُ لِلْعِلْمِ الْيَقِينِيِّ، وَشَرْطُهُ أَنْ يَرْوِيَهُ عَدَدٌ جَمٌّ يَسْتَحِيلُ فِي الْعَادَةِ تَوَاطُؤُهُمْ عَلَى الْكَذِبِ، عَنْ مِثْلِهِمْ مِنْ أَوَّلِ السَّنَدِ إِلَى مُنْتَهَاهُ، وَيَكُونُ مُسْتَنَدُ انْتِهَائِهِمُ الْحِسَّ». (نزهة النظر في توضيح نخبة الفكر للحافظ ابن حجر).',
    sumberKitabArab: 'نخبة الفكر ونزهة النظر — الحافظ ابن حجر العسقلاني · تدريب الراوي — الإمام السيوطي',
    hukumIstidlal:
      'Wajib diterima dan diyakini secara pasti (faedah al-’ilm al-yaqini al-dharuri) dalam akidah dan syariah tanpa perlu membahaskan perihal perawinya, kerana kepastian periwayatannya telah mutlak.',
    contohLafazArab: '«مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ».',
    contohTerjemahan:
      '"Sesiapa yang berdusta atas namaku secara sengaja, maka hendaklah dia mengambil tempat duduknya daripada api neraka." (Diriwayatkan lebih 70 orang sahabat r.a.).',
    contohHadithId: 'bukhari-1',
    kitabRujukanId: 'nukhbah-al-fikar-ibn-hajar',
    referenceBooks: [
      "Nukhbah al-Fikar & Nuzhah al-Nazar — Al-Hafiz Ibn Hajar al-'Asqalani",
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Muqaddimah Ibn al-Salah ('Ulum al-Hadith) — Ibn al-Salah",
      "Al-Ba'ith al-Hathith — Ahmad Muhammad Syakir",
    ],
    badgeClasses: 'border-[#387556] bg-[#D8EDE1] text-[#113D26] hover:bg-[#C7E4D4]',
    panelBgClass: 'bg-[#EEF7F2]',
  },
  {
    key: 'ahad',
    label: 'Ahad',
    fullName: 'Hadis Ahad',
    namaArab: 'حَدِيثُ الْآحَادِ',
    kategori: 'bilangan-jalur',
    kategoriLabel: 'Klasifikasi Bilangan Jalur Sanad',
    acceptanceGroup: 'Maqbul Nazhari (Melalui Semakan Sanad)',
    huraianHadis:
      'Hadis yang tidak mencukupi syarat-syarat hadis Mutawatir. Hadis Ahad terbahagi kepada Masyhur, ‘Aziz, dan Gharib, serta memerlukan penyelidikan terhadap keadilan dan ketelitian perawinya.',
    definisiArab:
      '«وَالثَّانِي الْآحَادُ: وَهُوَ مَا لَمْ يَجْمَعْ شُرُوطَ الْمُتَوَاتِرِ، وَفِيهِ الْمَقْبُولُ وَالْمَرْدُودُ، لِتَوَقُّفِ الِاسْتِدْلَالِ بِهِ عَلَى الْبَحْثِ عَنْ حَالِ رُوَاتِهِ، بِخِلَافِ الْأَوَّلِ، وَيَنْقَسِمُ إِلَى مَشْهُورٍ وَعَزِيزٍ وَغَرِيبٍ». (نزهة النظر للحافظ ابن حجر).',
    sumberKitabArab: 'نزهة النظر — ابن حجر العسقلاني · علوم الحديث — ابن الصلاح',
    hukumIstidlal:
      'Memberi faedah ilmu nazhari (pengetahuan melalui dalil semakan). Wajib diamalkan dalam seluruh bidang fikah dan hukum syarak apabila sabit kesahihannya mengikut ijmak para fuqaha dan muhaddithin.',
    contohLafazArab: '«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى».',
    contohTerjemahan:
      '"Sesungguhnya setiap amalan itu bergantung pada niatnya, dan bagi setiap orang apa yang dia niatkan."',
    contohHadithId: 'bukhari-1',
    kitabRujukanId: 'muqaddimah-ibn-al-salah',
    referenceBooks: [
      "Muqaddimah Ibn al-Salah ('Ulum al-Hadith) — Ibn al-Salah",
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar al-'Asqalani",
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
    ],
    badgeClasses: 'border-[#4E8F6C] bg-[#E7F4EC] text-[#1E4B35] hover:bg-[#D5EBDE]',
    panelBgClass: 'bg-[#F4FAF7]',
  },
  {
    key: 'masyhur',
    label: 'Masyhur',
    fullName: 'Hadis Masyhur',
    namaArab: 'الْحَدِيثُ الْمَشْهُورُ',
    kategori: 'bilangan-jalur',
    kategoriLabel: 'Klasifikasi Bilangan Jalur Sanad',
    acceptanceGroup: 'Maqbul / Ahad Terkuat',
    huraianHadis:
      'Hadis yang diriwayatkan oleh sekurang-kurangnya tiga orang perawi atau lebih pada setiap tingkatan sanadnya, dan bilangannya belum mencapai had mutawatir.',
    definisiArab:
      '«الْمَشْهُورُ: وَهُوَ مَا لَهُ طُرُقٌ مَحْصُورَةٌ بِأَكْثَرَ مِنَ اثْنَيْنِ؛ أَيْ رَوَاهُ ثَلَاثَةٌ فَأَكْثَرُ فِي كُلِّ طَبَقَةٍ مَا لَمْ يَبْلُغْ حَدَّ التَّوَاتُرِ، وَيُسَمِّيهِ بَعْضُ الْفُقَهَاءِ الْمُسْتَفِيضَ». (نخبة الفكر وتدريب الراوي).',
    sumberKitabArab: 'نخبة الفكر — ابن حجر · تدريب الراوي — السيوطي',
    hukumIstidlal:
      'Tinggi darjat kekuatannya dalam kalangan hadis Ahad. Diterima sebagai hujah hukum fiqah dan menenteramkan hati pengamalnya kerana didokong oleh ramai perawi pada setiap zaman.',
    contohLafazArab: '«الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ».',
    contohTerjemahan:
      '"Seorang muslim sejati ialah orang yang mana orang-orang muslim lain selamat daripada bahaya lidah dan tangannya."',
    contohHadithId: 'bukhari-1',
    kitabRujukanId: 'tadrib-al-rawi-suyuti',
    referenceBooks: [
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Nukhbah al-Fikar & Nuzhah al-Nazar — Al-Hafiz Ibn Hajar",
      "Muqaddimah Ibn al-Salah",
    ],
    badgeClasses: 'border-[#62A884] bg-[#EAF5EF] text-[#1C4730] hover:bg-[#D8EDE1]',
    panelBgClass: 'bg-[#F2FAF5]',
  },
  {
    key: 'aziz',
    label: 'Aziz',
    fullName: 'Hadis Aziz',
    namaArab: 'الْحَدِيثُ الْعَزِيزُ',
    kategori: 'bilangan-jalur',
    kategoriLabel: 'Klasifikasi Bilangan Jalur Sanad',
    acceptanceGroup: 'Maqbul (Dua Jalur)',
    huraianHadis:
      'Hadis yang diriwayatkan oleh sekurang-kurangnya dua orang perawi pada mana-mana satu tingkatan sanad, walaupun pada tingkatan lain diriwayatkan oleh lebih ramai.',
    definisiArab:
      '«الْعَزِيزُ: وَهُوَ أَلَّا يَرْوِيَهُ أَقَلُّ مِنِ اثْنَيْنِ عَنِ اثْنَيْنِ فِي أَيِّ مَوْضِعٍ مِنَ السَّنَدِ، وَسُمِّيَ عَزِيزًا لِقِلَّتِهِ وَوُجُودِهِ، أَوْ لِكَوْنِهِ عَزَّ بِهِ أَيْ قَوِيَ بِانْضِمَامِ آخَرَ إِلَيْهِ». (نزهة النظر للحافظ ابن حجر).',
    sumberKitabArab: 'نزهة النظر — ابن حجر العسقلاني · الباعث الحثيث — أحمد شاكر',
    hukumIstidlal:
      'Hujah yang sah dalam penetapan hukum apabila kedua-dua jalurnya terdiri daripada perawi yang thiqah dan dabit.',
    contohLafazArab: '«لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ».',
    contohTerjemahan:
      '"Tidak sempurna iman seseorang daripada kamu sehinggalah aku menjadi insan yang paling dicintainya lebih daripada ibu bapanya, anaknya, dan seluruh manusia."',
    contohHadithId: 'muslim-55',
    kitabRujukanId: 'al-baith-al-hathith-syakir',
    referenceBooks: [
      "Al-Ba'ith al-Hathith — Ahmad Muhammad Syakir",
      "Nuzhah al-Nazar — Al-Hafiz Ibn Hajar",
      "Muqaddimah Ibn al-Salah",
    ],
    badgeClasses: 'border-[#7DB596] bg-[#EDF7F1] text-[#214E36] hover:bg-[#DBEFE3]',
    panelBgClass: 'bg-[#F4FAF7]',
  },
  {
    key: 'gharib',
    label: 'Gharib',
    fullName: 'Hadis Gharib',
    namaArab: 'الْحَدِيثُ الْغَرِيبُ',
    kategori: 'bilangan-jalur',
    kategoriLabel: 'Klasifikasi Bilangan Jalur Sanad',
    acceptanceGroup: 'Maqbul / Disemak Ketelitian Perawi',
    huraianHadis:
      'Hadis yang diriwayatkan oleh seorang perawi sahaja secara bersendirian pada mana-mana bahagian sanadnya, sama ada bersendirian pada peringkat awal sanad (Gharib Mutlaq / Fard) atau pertengahan (Gharib Nisbi).',
    definisiArab:
      '«الْغَرِيبُ: وَهُوَ مَا يَنْفَرِدُ بِرِوَايَتِهِ شَخْصٌ وَاحِدٌ فِي أَيِّ مَوْضِعٍ وَقَعَ التَّفَرُّدُ بِهِ مِنَ السَّنَدِ، وَيُقَسَّمُ إِلَى غَرِيبٍ مُطْلَقٍ (فَرْدٍ مُطْلَقٍ) كَانْفِرَادِ الصَّحَابِيِّ، وَغَرِيبٍ نِسْبِيٍّ». (مقدمة ابن الصلاح ونخبة الفكر).',
    sumberKitabArab: 'مقدمة ابن الصلاح · نخبة الفكر للحافظ ابن حجر',
    hukumIstidlal:
      'Jika perawi tunggal tersebut seorang imam yang agung, thiqah dan thiqah mutlaq (seperti az-Zuhri atau Malik), hadisnya adalah Sahih dan menjadi hujah; jika perawinya tidak dhabit, ia menjadi punca kelemahan sanad.',
    contohLafazArab: '«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ» (انْفَرَدَ بِهِ عُمَرُ، ثُمَّ عَلْقَمَةُ، ثُمَّ مُحَمَّدُ بْنُ إِبْرَاهِيمَ، ثُمَّ يَحْيَى بْنُ سَعِيدٍ).',
    contohTerjemahan:
      'Hadis niat: merupakan Gharib Mutlaq pada empat generasi terawal sanadnya, kemudian masyhur selepas Yahya bin Said al-Ansari.',
    contohHadithId: 'bukhari-1',
    kitabRujukanId: 'nukhbah-al-fikar-ibn-hajar',
    referenceBooks: [
      "Nukhbah al-Fikar & Nuzhah al-Nazar — Al-Hafiz Ibn Hajar",
      "Muqaddimah Ibn al-Salah",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#94C0DD] bg-[#EDF6FD] text-[#184361] hover:bg-[#DBEDFA]',
    panelBgClass: 'bg-[#F1F8FD]',
  },

  // =========================================================================
  // KUMPULAN 2: SANDARAN & PENGAKHIRAN SANAD (مَنْتَهَى السَّنَدِ)
  // =========================================================================
  {
    key: 'qudsi',
    label: 'Qudsi',
    fullName: 'Hadis Qudsi',
    namaArab: 'الْحَدِيثُ الْقُدْسِيُّ',
    kategori: 'sandaran',
    kategoriLabel: 'Klasifikasi Sandaran / Pengakhiran Sanad',
    acceptanceGroup: 'Maqbul Ilahi (Makna Dari Allah)',
    huraianHadis:
      'Hadis yang disandarkan oleh Rasulullah ﷺ terus kepada Allah Ta’ala (misalnya dengan lafaz: "Qalallahu Ta’ala"); maknanya daripada Allah melalui ilham atau mimpi, manakala susunan lafaznya daripada Nabi ﷺ.',
    definisiArab:
      '«الْحَدِيثُ الْقُدْسِيُّ أَوِ الإِلَهِيُّ: هُوَ مَا يُخْبِرُ بِهِ النَّبِيُّ ﷺ عَنِ اللَّهِ تَعَالَى بِلَفْظِهِ ﷺ وَمَعْنَاهُ مِنْ عِنْدِ اللَّهِ، فَلَا يَتَحَدَّى بِهِ وَلَا يُتَعَبَّدُ بِتِلَاوَتِهِ كَالْقُرْآنِ». (تدريب الراوي للسيوطي وقواعد التحديث).',
    sumberKitabArab: 'تدريب الراوي في شرح تقريب النواوي — الإمام السيوطي · قواعد التحديث — القاسمي',
    hukumIstidlal:
      'Hujah muktamad dalam akidah tauhid, sifat ketuhanan, rahmat, doa, dan muraqabah apabila sanadnya sahih atau hasan.',
    contohLafazArab: '«قَالَ اللَّهُ تَعَالَى: يَا عِبَادِي إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي وَجَعَلْتُهُ بَيْنَكُمْ مُحَرَّمًا فَلَا تَظَالَمُوا».',
    contohTerjemahan:
      '"Allah Taala berfirman: Wahai hamba-hamba-Ku! Sesungguhnya Aku telah mengharamkan kezaliman ke atas Diri-Ku dan Aku jadikannya haram dalam kalangan kamu, maka janganlah kamu saling menzalimi."',
    contohHadithId: 'muslim-2577',
    kitabRujukanId: 'tadrib-al-rawi-suyuti',
    referenceBooks: [
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Muqaddimah Ibn al-Salah",
      "Al-Ittihafat al-Saniyyah bi al-Ahadith al-Qudsiyyah — Al-Madani",
    ],
    badgeClasses: 'border-[#2D6E64] bg-[#D4EDE7] text-[#0C3B34] hover:bg-[#C2E5DD]',
    panelBgClass: 'bg-[#EBF7F4]',
  },
  {
    key: 'marfu',
    label: "Marfu'",
    fullName: "Hadis Marfu'",
    namaArab: 'الْحَدِيثُ الْمَرْفُوعُ',
    kategori: 'sandaran',
    kategoriLabel: 'Klasifikasi Sandaran / Pengakhiran Sanad',
    acceptanceGroup: 'Sandaran Kepada Nabi ﷺ',
    huraianHadis:
      'Segala yang disandarkan secara khusus kepada Nabi Muhammad ﷺ, sama ada berupa perkataan, perbuatan, perakuan (taqrir), atau sifat fizikal/akhlak, tanpa mengira sanadnya bersambung ataupun terputus.',
    definisiArab:
      '«الْمَرْفُوعُ: هُوَ مَا أُضِيفَ إِلَى النَّبِيِّ ﷺ خَاصَّةً، مِنْ قَوْلٍ، أَوْ فِعْلٍ، أَوْ تَقْرِيرٍ، أَوْ وَصْفٍ، خَلْقِيٍّ أَوْ خُلُقِيٍّ، مُتَّصِلًا كَانَ السَّنَدُ أَوْ مُنْقَطِعًا». (مقدمة ابن الصلاح ونزهة النظر).',
    sumberKitabArab: 'مقدمة ابن الصلاح · نزهة النظر للحافظ ابن حجر',
    hukumIstidlal:
      'Punca rujukan utama perundangan Islam. Menjadi dalil syarak yang wajib dipatuhi apabila sanadnya dinilai sahih atau hasan.',
    contohLafazArab: '«قَالَ رَسُولُ اللَّهِ ﷺ: صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي».',
    contohTerjemahan:
      '"Rasulullah ﷺ bersabda: Solatlah kamu sekalian sebagaimana kamu melihat aku mendirikan solat."',
    contohHadithId: 'bukhari-5027',
    kitabRujukanId: 'muqaddimah-ibn-al-salah',
    referenceBooks: [
      "Muqaddimah Ibn al-Salah ('Ulum al-Hadith) — Ibn al-Salah",
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#4E8F6C] bg-[#D8EDE1] text-[#143B27] hover:bg-[#C8E4D3]',
    panelBgClass: 'bg-[#EEF7F2]',
  },
  {
    key: 'mauquf',
    label: 'Mauquf',
    fullName: 'Hadis Mauquf',
    namaArab: 'الْحَدِيثُ الْمَوْقُوفُ',
    kategori: 'sandaran',
    kategoriLabel: 'Klasifikasi Sandaran / Pengakhiran Sanad',
    acceptanceGroup: 'Sandaran Kepada Sahabat r.a.',
    huraianHadis:
      'Riwayat yang disandarkan kepada sahabat Nabi r.a., sama ada berupa ucapan, amalan, atau ketetapan mereka, dan tidak disandarkan terus kepada Rasulullah ﷺ.',
    definisiArab:
      '«الْمَوْقُوفُ: هُوَ مَا رُوِيَ عَنِ الصَّحَابِيِّ مِنْ قَوْلٍ لَهُ أَوْ فِعْلٍ أَوْ نَحْوِهِ، مُتَّصِلًا كَانَ أَوْ مُنْقَطِعًا، وَقَدْ يَكُونُ لَهُ حُكْمُ الرَّفْعِ إِذَا كَانَ مِمَّا لَا مَجَالَ لِلرَّأْيِ وَالِاجْتِهَادِ فِيهِ». (معرفة علوم الحديث للحاكم ومقدمة ابن الصلاح).',
    sumberKitabArab: 'معرفة علوم الحديث — الحاكم النيسابوري · مقدمة ابن الصلاح',
    hukumIstidlal:
      'Menjadi penjelasan tafsir amalan sahabat dan fatwa salaf. Jika sahabat memperkatakan hal ghaib yang tidak boleh diijtihadkan oleh akal semata-mata, ia dihukumkan sebagai "Mauquf lahu hukm ar-Raf‘".',
    contohLafazArab: '«قَالَ ابْنُ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا: لَيْسَ فِي الْجَنَّةِ شَيْءٌ مِمَّا فِي الدُّنْيَا إِلَّا الأَسْمَاءُ».',
    contohTerjemahan:
      '"Ibnu Abbas r.a. berkata: Tiada sesuatu pun di dalam syurga daripada apa yang ada di dunia melainkan sekadar persamaan nama-namanya sahaja."',
    contohHadithId: 'ibnu-abi-syaibah-29164',
    kitabRujukanId: 'marifah-ulum-hadith-hakim',
    referenceBooks: [
      "Ma'rifah 'Ulum al-Hadith — Al-Hakim al-Naisaburi",
      "Muqaddimah Ibn al-Salah",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#7DB596] bg-[#EEF7F2] text-[#1E4B35] hover:bg-[#D8EDE1]',
    panelBgClass: 'bg-[#FAFDFB]',
  },
  {
    key: 'maqtu',
    label: "Maqtu'",
    fullName: "Hadis Maqtu'",
    namaArab: 'الْحَدِيثُ الْمَقْطُوعُ',
    kategori: 'sandaran',
    kategoriLabel: 'Klasifikasi Sandaran / Pengakhiran Sanad',
    acceptanceGroup: 'Sandaran Kepada Tabi‘in & Generasi Selepasnya',
    huraianHadis:
      'Kenyataan atau perbuatan yang terhenti dan disandarkan kepada generasi Tabi’in atau generasi selepas mereka (Atba’ at-Tabi’in). Ia berbeza daripada istilah "Munqati’" yang merupakan sifat sanad terputus.',
    definisiArab:
      '«الْمَقْطُوعُ: هُوَ مَا جَاءَ عَنِ التَّابِعِيِّ فَمَنْ دُونَهُ مِنْ قَوْلٍ أَوْ فِعْلٍ، وَيُفَرَّقُ بَيْنَهُ وَبَيْنَ الْمُنْقَطِعِ؛ فَالْمَقْطُوعُ مِنْ صِفَاتِ الْمَتْنِ، وَالْمُنْقَطِعُ مِنْ صِفَاتِ الإِسْنَادِ». (مقدمة ابن الصلاح وتدريب الراوي).',
    sumberKitabArab: 'مقدمة ابن الصلاح · تدريب الراوي للسيوطي',
    hukumIstidlal:
      'Bukan hujah mandiri dalam pensyariatan hukum agama, tetapi menjadi panduan ijtihad fuqaha, khazanah feqah generasi awal, dan rujukan kaedah tafsir salaf.',
    contohLafazArab: '«قَالَ الْحَسَنُ الْبَصْرِيُّ رَحِمَهُ اللَّهُ: صَلِّ وَعَلَيْهِ بِدْعَتُهُ».',
    contohTerjemahan:
      '"Al-Hasan al-Basri berkata mengenai solat di belakang imam pelaku bidaah: Solatlah engkau di belakangnya, dan ke atasnyalah dosa bidaahnya."',
    kitabRujukanId: 'tadrib-al-rawi-suyuti',
    referenceBooks: [
      "Muqaddimah Ibn al-Salah",
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Nukhbah al-Fikar",
    ],
    badgeClasses: 'border-[#A3C8B2] bg-[#F4FAF7] text-[#2C523C] hover:bg-[#E2F1E8]',
    panelBgClass: 'bg-[#F9FCFA]',
  },

  // =========================================================================
  // KUMPULAN 3: KESINAMBUNGAN & PENGGUGURAN SANAD (اتِّصَالُ السَّنَدِ وَانْقِطَاعُهُ)
  // =========================================================================
  {
    key: 'muttasil',
    label: 'Muttasil',
    fullName: 'Hadis Muttasil',
    namaArab: 'الْحَدِيثُ الْمُتَّصِلُ',
    kategori: 'kesinambungan-sanad',
    kategoriLabel: 'Klasifikasi Kesinambungan Sanad',
    acceptanceGroup: 'Sanad Bersambung Tanpa Gugur',
    huraianHadis:
      'Hadis yang sanadnya bersambung rapi di mana setiap perawi mendengar atau menerima riwayat tersebut secara langsung daripada gurunya hingga ke akhir penyandaran (sama ada marfu’ kepada Nabi ﷺ atau mauquf kepada Sahabat).',
    definisiArab:
      '«الْمُتَّصِلُ وَيُقَالُ لَهُ الْمَوْصُولُ: هُوَ الَّذِي اتَّصَلَ إِسْنَادُهُ فَكَانَ كُلُّ وَاحِدٍ مِنْ رُوَاتِهِ سَمِعَهُ مِمَّنْ فَوْقَهُ حَتَّى يَنْتَهِيَ إِلَى مُنْتَهَاهُ، مَرْفُوعًا كَانَ أَوْ مَوْقُوفًا». (مقدمة ابن الصلاح).',
    sumberKitabArab: 'علوم الحديث (مقدمة ابن الصلاح) · نزهة النظر — ابن حجر',
    hukumIstidlal:
      'Syarat pertama dan asas utama bagi penerimaan hadis Sahih dan Hasan; jika sanad tidak muttasil, hadis jatuh ke darjah daif kerana pengguguran perawi.',
    contohLafazArab: '«سَمِعْتُ عُمَرَ بْنَ الْخَطَّابِ يَقُولُ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ...» (اتِّصَالُ السَّمَاعِ الْمُبَاشِرِ).',
    contohTerjemahan:
      'Penyambungan talaqqi dan pendengaran langsung antara murid dan guru pada setiap martabat sanad.',
    contohHadithId: 'bukhari-1',
    kitabRujukanId: 'muqaddimah-ibn-al-salah',
    referenceBooks: [
      "Muqaddimah Ibn al-Salah ('Ulum al-Hadith) — Ibn al-Salah",
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#3E7B5A] bg-[#D8EDE1] text-[#143E26] hover:bg-[#C6E3D2]',
    panelBgClass: 'bg-[#EEF7F2]',
  },
  {
    key: 'musalsal',
    label: 'Musalsal',
    fullName: 'Hadis Musalsal',
    namaArab: 'الْحَدِيثُ الْمُسَلْسَلُ',
    kategori: 'kesinambungan-sanad',
    kategoriLabel: 'Klasifikasi Kesinambungan Sanad',
    acceptanceGroup: 'Keunikan Gaya Periwayatan Bersambung',
    huraianHadis:
      'Hadis yang perawi-perawinya berturut-turut meriwayatkan dengan keadaan, sifat, atau lafaz yang serupa pada setiap lapisan sanad (seperti musalsal dengan kasih sayang, musalsal dengan jabat tangan, atau musalsal dengan hadis pertama yang didengar).',
    definisiArab:
      '«الْمُسَلْسَلُ: هُوَ مَا تَتَابَعَ رِجَالُ إِسْنَادِهِ عَلَى صِفَةٍ وَاحِدَةٍ أَوْ حَالَةٍ لِلرُّوَاةِ قَوْلِيَّةٍ أَوْ فِعْلِيَّةٍ أَوْ قَوْلِيَّةٍ فِعْلِيَّةٍ مَعًا، كَالْمُسَلْسَلِ بِالأَوَّلِيَّةِ وَالْمُسَلْسَلِ بِالْمَحَبَّةِ». (مقدمة ابن الصلاح وتدريب الراوي).',
    sumberKitabArab: 'مقدمة ابن الصلاح · تدريب الراوي في شرح تقريب النواوي',
    hukumIstidlal:
      'Kelebihannya terletak pada ketelitian dabit perawi dan kesinambungan bentuk penyampaian. Hukum hadisnya bergantung pada kesahihan asal sanadnya, bukan pada sifat musalsalnya semata-mata.',
    contohLafazArab: '«يَا مُعَاذُ، وَاللَّهِ إِنِّي لأُحِبُّكَ، فَلَا تَدَعَنَّ دُبُرَ كُلِّ صَلَاةٍ أَنْ تَقُولَ: اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ...» (مُسَلْسَلٌ بِالْمَحَبَّةِ).',
    contohTerjemahan:
      'Hadis Musalsal bil-Mahabbah: Setiap perawi berkata kepada muridnya "Sesungguhnya aku mencintaimu kerana Allah, maka ucapkanlah doa ini..."',
    contohHadithId: 'abu-daud-1522',
    kitabRujukanId: 'tadrib-al-rawi-suyuti',
    referenceBooks: [
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Muqaddimah Ibn al-Salah",
      "Al-Musalsalat al-Kubra — Al-Suyuti",
    ],
    badgeClasses: 'border-[#4E8F6C] bg-[#E2F3EA] text-[#16442A] hover:bg-[#D0EADB]',
    panelBgClass: 'bg-[#F0FAF4]',
  },
  {
    key: 'muallaq',
    label: "Mu'allaq",
    fullName: "Hadis Mu'allaq",
    namaArab: 'الْحَدِيثُ الْمُعَلَّقُ',
    kategori: 'kesinambungan-sanad',
    kategoriLabel: 'Klasifikasi Kesinambungan Sanad',
    acceptanceGroup: 'Gugur Awal Sanad',
    huraianHadis:
      'Hadis yang digugurkan daripada awal sanadnya seorang perawi atau lebih secara berturut-turut, sama ada pengarang kitab membuang seluruh sanad dan terus menyebut sahabat atau Nabi ﷺ.',
    definisiArab:
      '«الْمُعَلَّقُ: هُوَ مَا حُذِفَ مِنْ مُبْتَدَإِ إِسْنَادِهِ رَاوٍ فَأَكْثَرُ وَلَوْ إِلَى آخِرِهِ، وَهُوَ مَرْدُودٌ لِفَقْدِ الِاتِّصَالِ، إِلَّا مَا وَقَعَ فِي صَحِيحَيِ الْبُخَارِيِّ وَمُسْلِمٍ بِصِيغَةِ الْجَزْمِ فَهُوَ مَحْكُومٌ بِصِحَّتِهِ إِلَى مَنْ عَلَّقَ عَنْهُ». (نزهة النظر وتدريب الراوي).',
    sumberKitabArab: 'نزهة النظر — ابن حجر العسقلani · تدريب الراوي — السيوطي',
    hukumIstidlal:
      'Secara umum daif kerana sanad terputus di peringkat awal; tetapi bagi mu’allaqat Al-Bukhari dengan sigah jazam (misalnya: "Qala", "Rawa"), dihukumkan sahih dan telah ditakhrij bersambung sanadnya oleh Ibnu Hajar dalam Taghliq al-Ta’liq.',
    contohLafazArab: '«وَقَالَ عُثْمَانُ بْنُ عَفَّانَ رَضِيَ اللَّهُ عَنْهُ عَنِ النَّبِيِّ ﷺ...» (بِحَذْفِ شُيُوخِ الْبُخَارِيِّ فِي التَّرْجَمَةِ).',
    contohTerjemahan:
      'Contoh mu’allaq dalam tajuk bab Sahih al-Bukhari dengan sigah jazam yang dihuraikan jalur bersambungnya oleh Ibnu Hajar.',
    kitabRujukanId: 'nukhbah-al-fikar-ibn-hajar',
    referenceBooks: [
      "Nukhbah al-Fikar & Taghliq al-Ta'liq — Al-Hafiz Ibn Hajar",
      "Muqaddimah Ibn al-Salah",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#C29B38] bg-[#FFF8E7] text-[#5C4511] hover:bg-[#FCECC7]',
    panelBgClass: 'bg-[#FFFBF2]',
  },
  {
    key: 'mursal',
    label: 'Mursal',
    fullName: 'Hadis Mursal',
    namaArab: 'الْحَدِيثُ الْمُرْسَلُ',
    kategori: 'kesinambungan-sanad',
    kategoriLabel: 'Klasifikasi Kesinambungan Sanad',
    acceptanceGroup: 'Gugur Sahabat / Disandarkan Tabi‘in',
    huraianHadis:
      'Hadis yang disandarkan terus oleh seorang Tabi’in (sama ada Tabi’in kanan mahupun muda) kepada Rasulullah ﷺ tanpa menyebut nama sahabat yang meriwayatkannya.',
    definisiArab:
      '«الْمُرْسَلُ: هُوَ مَا سَقَطَ مِنْ آخِرِ إِسْنَادِهِ مَنْ بَعْدَ التَّابِعِيِّ، بِأَنْ يَقُولَ التَّابِعِيُّ: قَالَ رَسُولُ اللَّهِ ﷺ، وَهُوَ نَوْعٌ مِنَ الْمُنْقَطِعِ، لَكِنْ خَصَّهُ الْعُلَمَاءُ بِرِوَايَةِ التَّابِعِيِّ». (مقدمة ابن الصلاح).',
    sumberKitabArab: 'مقدمة ابن الصلاح · الرسالة للإمام الشافعي',
    hukumIstidlal:
      'Menurut jumhur muhaddithin dan Imam Asy-Syafi‘i, ia daif kecuali jika diperkuatkan dengan jalur mursal lain, hadis musnad, atau fatwa sahabat (Mursal Kibar at-Tabi’in seperti Said bin al-Musayyab). Menurut Abu Hanifah dan Malik, mursal perawi thiqah adalah hujah.',
    contohLafazArab: '«قَالَ سَعِيدُ بْنُ الْمُسَيَّبِ: أَنَّ رَسُولَ اللَّهِ ﷺ نَهَى عَنْ بَيْعِ الْمُزَابَنَةِ».',
    contohTerjemahan:
      'Said bin al-Musayyab (Tabi’in) meriwayatkan: "Sesungguhnya Rasulullah ﷺ melarang jual beli al-muzabanah" tanpa menyebut sahabat perantara.',
    kitabRujukanId: 'al-risalah-syafii',
    referenceBooks: [
      "Al-Risalah — Imam Asy-Syafi'i",
      "Muqaddimah Ibn al-Salah",
      'Tadrib al-Rawi — Al-Suyuti',
      "Marasil Abi Daud",
    ],
    badgeClasses: 'border-[#B89842] bg-[#FFF6DE] text-[#55400F] hover:bg-[#F7EAC4]',
    panelBgClass: 'bg-[#FFFAF0]',
  },
  {
    key: 'mudal',
    label: "Mu'dal",
    fullName: "Hadis Mu'dal",
    namaArab: 'الْحَدِيثُ الْمُعْضَلُ',
    kategori: 'kesinambungan-sanad',
    kategoriLabel: 'Klasifikasi Kesinambungan Sanad',
    acceptanceGroup: 'Mardud (Gugur Dua Perawi Berturut-turut)',
    huraianHadis:
      'Hadis yang gugur dua orang perawi atau lebih daripada sanadnya secara berturut-turut pada mana-mana bahagian susunan sanad.',
    definisiArab:
      '«الْمُعْضَلُ: هُوَ مَا سَقَطَ مِنْ إِسْنَادِهِ اثْنَانِ فَصَاعِدًا عَلَى التَّوَالِي فِي أَيِّ مَوْضِعٍ كَانَ مِنَ الإِسْنَادِ، وَهُوَ أَشَدُّ ضَعْفًا مِنَ الْمُرْسَلِ وَالْمُنْقَطِعِ لِكَثْرَةِ السَّاقِطِ مِنْ رُوَاتِهِ». (نخبة الفكر وتدريب الراوي).',
    sumberKitabArab: 'نخبة الفكر — ابن حجر العسقلاني · تدريب الراوي — السيوطي',
    hukumIstidlal:
      'Daif berat dan mardud (ditolak) sebagai dalil syarak kerana gugurnya sekurang-kurangnya dua perantara, sehingga identiti dan keadilan mereka tidak dapat dipastikan.',
    contohLafazArab: '«رِوَايَةُ مَالِكٍ فِي الْمُوَطَّإِ عَنْ أَبِي هُرَيْرَةَ؛ حَيْثُ سَقَطَ بَيْنَهُمَا رَاوِيَانِ كَمُحَمَّدِ بْنِ عَجْلَانَ وَأَبِيهِ».',
    contohTerjemahan:
      'Contoh mu’dal apabila perawi kurun ketiga meriwayatkan terus daripada sahabat dengan menggugurkan dua perawi perantara berturut-turut.',
    kitabRujukanId: 'tadrib-al-rawi-suyuti',
    referenceBooks: [
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Nukhbah al-Fikar & Nuzhah al-Nazar",
      "Muqaddimah Ibn al-Salah",
    ],
    badgeClasses: 'border-[#C88277] bg-[#FDF0EE] text-[#69251C] hover:bg-[#F9DFDA]',
    panelBgClass: 'bg-[#FEF5F4]',
  },
  {
    key: 'munqati',
    label: "Munqati'",
    fullName: "Hadis Munqati'",
    namaArab: 'الْحَدِيثُ الْمُنْقَطِعُ',
    kategori: 'kesinambungan-sanad',
    kategoriLabel: 'Klasifikasi Kesinambungan Sanad',
    acceptanceGroup: 'Mardud (Gugur Perawi Pertengahan)',
    huraianHadis:
      'Hadis yang terputus sanadnya pada mana-mana peringkat sanad sebelum sampai kepada sahabat, di mana yang gugur itu seorang perawi atau beberapa perawi tetapi tidak berturut-turut.',
    definisiArab:
      '«الْمُنْقَطِعُ: هُوَ مَا سَقَطَ مِنْ رُوَاتِهِ رَاوٍ وَاحِدٌ قَبْلَ الصَّحَابِيِّ فِي مَوْضِعٍ وَاحِدٍ أَوْ مَوَاضِعَ مُتَعَدِّدَةٍ بِشَرْطِ عَدَمِ التَّوَالِي، وَهُوَ ضَعِيفٌ لِعَدَمِ اتِّصَالِ الإِسْنَادِ». (مقدمة ابن الصلاح ونزهة النظر).',
    sumberKitabArab: 'مقدمة ابن الصلاح في علوم الحديث · نزهة النظر للحافظ ابن حجر',
    hukumIstidlal:
      'Daif dan tidak boleh dijadikan dalil hukum secara tersendiri kerana ketidaktahuan perihal perawi yang digugurkan daripada sanad.',
    contohLafazArab: '«رِوَايَةُ الثَّوْرِيِّ عَنْ أَبِي إِسْحَاقَ عَنْ زَيْدِ بْنِ يُثَيْعٍ عَنْ حُذَيْفَةَ مَرْفُوعًا، فَسَقَطَ مِنْهُ شَرِيكٌ بَيْنَ الثَّوْرِيِّ وَأَبِي إِسْحَاقَ».',
    contohTerjemahan:
      'Contoh munqati’ di mana gugur perawi perantara yang sepatutnya menyambungkan sanad antara guru dan murid.',
    kitabRujukanId: 'muqaddimah-ibn-al-salah',
    referenceBooks: [
      "Muqaddimah Ibn al-Salah",
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#CF9488] bg-[#FDF2F0] text-[#6B2B23] hover:bg-[#F8DFDC]',
    panelBgClass: 'bg-[#FEF6F5]',
  },
  {
    key: 'mudallas',
    label: 'Mudallas',
    fullName: 'Hadis Mudallas',
    namaArab: 'الْحَدِيثُ الْمُدَلَّسُ',
    kategori: 'kesinambungan-sanad',
    kategoriLabel: 'Klasifikasi Kesinambungan Sanad',
    acceptanceGroup: 'Tergantung Kepada Sigah Simā‘',
    huraianHadis:
      'Hadis yang disamarkan kecacatan sanadnya oleh perawi dengan cara meriwayatkan daripada gurunya yang pernah ditemuinya sesuatu yang tidak didengari secara langsung menggunakan lafaz yang mengelirukan (seperti "‘an" atau "qala").',
    definisiArab:
      '«الْمُدَلَّسُ: هُوَ مَا رَوَاهُ الرَّاوِي عَمَّنْ سَمِعَ مِنْهُ مَا لَمْ يَسْمَعْهُ مِنْهُ مُوهِمًا سَمَاعَهُ بِصِيغَةٍ مُحْتَمِلَةٍ كَـ(عَنْ) وَ(قَالَ)، وَحُكْمُهُ أَنَّهُ لَا يُقْبَلُ إِلَّا إِذَا صَرَّحَ بِالسَّمَاعِ كَـ(حَدَّثَنَا) أَوْ (سَمِعْتُ)». (طبقات المدلسين لابن حجر ومقدمة ابن الصلاح).',
    sumberKitabArab: 'طبقات المدلسين — الحافظ ابن حجر · مقدمة ابن الصلاح',
    hukumIstidlal:
      'Jika perawi mudallis tersebut menggunakan sigah sima’ (misalnya "Haddatsana", "Sami’tu"), hadisnya diterima; jika menggunakan sigah muhtamilah ("‘an"), ia ditangguhkan penerimaannya.',
    contohLafazArab: '«رِوَايَةُ الْحَسَنِ الْبَصْرِيِّ عَنْ سَمُرَةَ بِصِيغَةِ (عَنْ) إِلَّا فِي حَدِيثِ الْعَقِيقَةِ حَيْثُ صَرَّحَ بِالسَّمَاعِ».',
    contohTerjemahan:
      'Contoh tadlis riwayat Hasan al-Basri daripada Samurah yang hanya diterima ulama apabila baginda menegaskan pendengaran secara jelas (tashrih bis-sima’).',
    kitabRujukanId: 'nukhbah-al-fikar-ibn-hajar',
    referenceBooks: [
      "Tabaqat al-Mudallisin — Al-Hafiz Ibn Hajar",
      "Muqaddimah Ibn al-Salah",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#B89842] bg-[#FFF7E3] text-[#59430E] hover:bg-[#F9ECC9]',
    panelBgClass: 'bg-[#FFFAF0]',
  },

  // =========================================================================
  // KUMPULAN 4: PENERIMAAN & PENOLAKAN (الْقَبُولُ وَالرَّدُّ)
  // =========================================================================
  {
    key: 'sahih-li-dhatihi',
    label: 'Sahih li-Dhatihi',
    fullName: 'Hadis Sahih li-Dhatihi',
    namaArab: 'الْحَدِيثُ الصَّحِيحُ لِذَاتِهِ',
    kategori: 'darjat-hujah',
    kategoriLabel: 'Klasifikasi Martabat Penerimaan & Hujah',
    acceptanceGroup: 'Maqbul Mutlak (Kemuncak Kesahihan)',
    huraianHadis:
      'Hadis yang bersambung sanadnya melalui periwayatan perawi yang adil lagi sempurna dhabitnya (daya hafalan dan catatannya) daripada awal hingga akhir sanad, serta bersih sepenuhnya daripada sebarang unsur syaz dan ‘illah yang mencacatkan.',
    definisiArab:
      '«الصَّحِيحُ لِذَاتِهِ: هُوَ الْحَدِيثُ الْمُسْنَدُ الَّذِي يَتَّصِلُ إِسْنَادُهُ بِنَقْلِ الْعَدْلِ الضَّابِطِ ضَبْطًا كَامِلًا عَنْ مِثْلِهِ إِلَى مُنْتَهَاهُ، مِنْ غَيْرِ شُذُوذٍ وَلَا عِلَّةٍ قَادِحَةٍ، فَبَلَغَ أَعْلَى مَرَاتِبِ الصِّحَّةِ بِذَاتِهِ». (مقدمة ابن الصلاح ونخبة الفكر).',
    sumberKitabArab: 'مقدمة ابن الصلاح في علوم الحديث · نخبة الفكر للحافظ ابن حجر',
    hukumIstidlal:
      'Hujah qat’i/muktamad dalam seluruh bidang agama: akidah, halal-haram, muamalat, jinayat, dan tasawuf. Tingkat paling tingginya ialah Muttafaqun ‘Alaih (Al-Bukhari & Muslim).',
    contohLafazArab: '«حَدَّثَنَا مُسَدَّدٌ قَالَ: حَدَّثَنَا يَحْيَى عَنْ شُعْبَةَ عَنْ قَتَادَةَ عَنْ أَنَسٍ عَنِ النَّبِيِّ ﷺ...» (سَنَدٌ ذَهَبِيٌّ مُتَّصِلٌ بِالثِّقَاتِ).',
    contohTerjemahan:
      'Rantaian sanad emas yang menghimpunkan para imam hafiz terbilang dengan pendengaran bersambung.',
    contohHadithId: 'bukhari-1',
    kitabRujukanId: 'muqaddimah-ibn-al-salah',
    referenceBooks: [
      "Muqaddimah Ibn al-Salah ('Ulum al-Hadith) — Ibn al-Salah",
      "Nukhbah al-Fikar & Nuzhah al-Nazar — Al-Hafiz Ibn Hajar",
      'Tadrib al-Rawi — Al-Suyuti',
      "Talkhis al-Habir — Ibn Hajar",
    ],
    badgeClasses: 'border-[#2E7D52] bg-[#D4EEDF] text-[#0E3B22] hover:bg-[#BFE2CD]',
    panelBgClass: 'bg-[#EAF7F0]',
  },
  {
    key: 'sahih-li-ghairihi',
    label: 'Sahih li-Ghairihi',
    fullName: 'Hadis Sahih li-Ghairihi',
    namaArab: 'الْحَدِيثُ الصَّحِيحُ لِغَيْرِهِ',
    kategori: 'darjat-hujah',
    kategoriLabel: 'Klasifikasi Martabat Penerimaan & Hujah',
    acceptanceGroup: 'Maqbul (Hasan Meningkat Kepada Sahih)',
    huraianHadis:
      'Hadis Hasan li-Dhatihi (yang dhabit perawinya sedikit ringan daripada darjat Sahih) apabila ditemui jalur periwayatan lain yang setaraf atau lebih kuat, lalu kekuatannya meningkat naik kepada darjat Sahih kerana sokongan jalur lain.',
    definisiArab:
      '«الصَّحِيحُ لِغَيْرِهِ: هُوَ الْحَسَنُ لِذَاتِهِ إِذَا تَعَدَّدَتْ طُرُقُهُ وَرُوِيَ مِنْ وَجْهٍ آخَرَ مِثْلِهِ أَوْ أَقْوَى مِنْهُ، فَارْتَقَى بِانْضِمَامِ الْمُتَابِعِ مِنْ رُتْبَةِ الْحَسَنِ إِلَى رُتْبَةِ الصِّحَّةِ، لَا لِذَاتِ السَّنَدِ بَلْ لِأَمْرٍ خَارِجٍ». (نزهة النظر للحافظ ابن حجر).',
    sumberKitabArab: 'نزهة النظر في توضيح نخبة الفكر — ابن حجر العسقلاني',
    hukumIstidlal:
      'Sama taraf kekuatannya dengan hadis Sahih dalam penetapan hukum fikah dan akidah amaliyyah.',
    contohLafazArab: '«لَوْلَا أَنْ أَشُقَّ عَلَى أُمَّتِي لأَمَرْتُهُمْ بِالسِّوَاكِ عِنْدَ كُلِّ صَلَاةٍ» (طَرِيقُ مُحَمَّدِ بْنِ عَمْرٍو عَنْ أَبِي سَلَمَةَ عَنْ أَبِي هُرَيْرَةَ).',
    contohTerjemahan:
      'Jalur Muhammad bin Amr (dhabitnya hasan) disokong oleh jalur Az-Zuhri dan al-A’raj yang sahih, menjadikannya Sahih li-Ghairihi.',
    contohHadithId: 'malik-431',
    kitabRujukanId: 'nukhbah-al-fikar-ibn-hajar',
    referenceBooks: [
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar",
      "Muqaddimah Ibn al-Salah",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#3D8B60] bg-[#DBF0E4] text-[#134227] hover:bg-[#C7E7D3]',
    panelBgClass: 'bg-[#ECF8F1]',
  },
  {
    key: 'hasan-li-dhatihi',
    label: 'Hasan li-Dhatihi',
    fullName: 'Hadis Hasan li-Dhatihi',
    namaArab: 'الْحَدِيثُ الْحَسَنُ لِذَاتِهِ',
    kategori: 'darjat-hujah',
    kategoriLabel: 'Klasifikasi Martabat Penerimaan & Hujah',
    acceptanceGroup: 'Maqbul (Perawi Adil, Dhabit Sederhana)',
    huraianHadis:
      'Hadis yang sanadnya bersambung melalui perawi yang adil, tetapi daya dhabitnya (hafalannya) berada satu anak tangga di bawah perawi Sahih, serta bebas daripada kejanggalan (syaz) dan kecacatan (‘illah).',
    definisiArab:
      '«الْحَسَنُ لِذَاتِهِ: هُوَ مَا اتَّصَلَ سَنَدُهُ بِنَقْلِ عَدْلٍ خَفَّ ضَبْطُهُ عَنْ مِثْلِهِ إِلَى مُنْتَهَاهُ مِنْ غَيْرِ شُذُوذٍ وَلَا عِلَّةٍ، فَهِيَ مَرْتَبَةٌ وَسَطٌ بَيْنَ الصَّحِيحِ وَالضَّعِيفِ، وَهُوَ حُجَّةٌ عِنْدَ جُمْهُورِ الْعُلَمَاءِ». (مقدمة ابن الصلاح ونزهة النظر).',
    sumberKitabArab: 'مقدمة ابن الصلاح · نزهة النظر — ابن حجر · جامع الترمذي',
    hukumIstidlal:
      'Menjadi hujah yang sah dalam menentukan hukum fikah halal-haram, syarat ibadah, muamalat, dan adab akhlak menurut jumhur fuqaha dan muhaddithin.',
    contohLafazArab: '«حَدِيثُ بَهْزِ بْنِ حَكِيمٍ عَنْ أَبِيهِ عَنْ جَدِّهِ، وَعَمْرِو بْنِ شُعَيْبٍ عَنْ أَبِيهِ عَنْ جَدِّهِ عَنِ النَّبِيِّ ﷺ».',
    contohTerjemahan:
      'Silsilah periwayatan Bahz bin Hakim dan Amr bin Syuaib yang dinilai oleh para muhaddithin sebagai rantaian Hasan li-Dhatihi.',
    contohHadithId: 'tirmidzi-1987',
    kitabRujukanId: 'muqaddimah-ibn-al-salah',
    referenceBooks: [
      "Jami' al-Tirmidhi — Imam Al-Tirmidzi",
      "Muqaddimah Ibn al-Salah",
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar",
    ],
    badgeClasses: 'border-[#4A9983] bg-[#E3F4EF] text-[#16493D] hover:bg-[#CFECE4]',
    panelBgClass: 'bg-[#EEF8F5]',
  },
  {
    key: 'hasan-li-ghairihi',
    label: 'Hasan li-Ghairihi',
    fullName: 'Hadis Hasan li-Ghairihi',
    namaArab: 'الْحَدِيثُ الْحَسَنُ لِغَيْرِهِ',
    kategori: 'darjat-hujah',
    kategoriLabel: 'Klasifikasi Martabat Penerimaan & Hujah',
    acceptanceGroup: 'Maqbul (Daif Ringan Terangkat Oleh Jalur Lain)',
    huraianHadis:
      'Hadis yang asalnya dinilai daif dengan kelemahan ringan (seperti perawi sedikit lemah hafalan atau mursal ringan, bukan dituduh dusta atau fasik), apabila ditemui jalur riwayat lain yang setaraf dengannya, kelemahannya tertampal lalu naik ke darjat Hasan.',
    definisiArab:
      '«الْحَسَنُ لِغَيْرِهِ: هُوَ الْحَدِيثُ الضَّعِيفُ إِذَا تَعَدَّدَتْ طُرُقُهُ وَكَانَ ضَعْفُهُ يَسِيرًا نَاشِئًا عَنْ سُوءِ حِفْظٍ أَوْ إِرْسَالٍ، دُونَ كَوْنِهِ فِسْقًا أَوْ كَذِبًا، فَيَعْضُدُ كُلُّ طَرِيقٍ الآخَرَ وَيَرْتَقِي إِلَى الْحَسَنِ». (تدريب الراوي للسيوطي ونخبة الفكر).',
    sumberKitabArab: 'تدريب الراوي في شرح تقريب النواوي — الإمام السيوطي · نخبة الفكر',
    hukumIstidlal:
      'Diterima sebagai hujah dalam hukum fikah dan amalan menurut majoriti ulama kerana kelemahannya telah lenyap dengan wujudnya sokongan saling memperkuat antara jalur.',
    contohLafazArab: '«حَدِيثُ: طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ» (تَعَدَّدَتْ طُرُقُهُ الضَّعِيفَةُ فَقَوَّى بَعْضُهَا بَعْضًا عِنْدَ الْمِزِّيِّ وَالسُّيُوطِيِّ).',
    contohTerjemahan:
      'Hadis "Menuntut ilmu wajib bagi setiap muslim": Jalur-jalurnya asalnya daif ringan, tetapi saling menguatkan menjadi Hasan li-Ghairihi.',
    contohHadithId: 'ibnu-majah-224',
    kitabRujukanId: 'tadrib-al-rawi-suyuti',
    referenceBooks: [
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Nukhbah al-Fikar — Ibn Hajar",
      "Al-Maqasid al-Hasanah — Al-Sakhawi",
    ],
    badgeClasses: 'border-[#5A9E7D] bg-[#E8F6EF] text-[#1D4E37] hover:bg-[#D5EEDE]',
    panelBgClass: 'bg-[#F1FAF5]',
  },
  {
    key: 'mardu',
    label: "Mardu'",
    fullName: "Hadis Mardu'",
    namaArab: 'الْحَدِيثُ الْمَرْدُودُ',
    kategori: 'darjat-hujah',
    kategoriLabel: 'Klasifikasi Martabat Penerimaan & Hujah',
    acceptanceGroup: 'Mardud (Ditolak Sebagai Hujah)',
    huraianHadis:
      'Lawan kepada hadis Maqbul; merangkumi setiap riwayat yang tidak mencapai atau kehilangan satu atau lebih daripada syarat-syarat penerimaan hadis (seperti sanad terputus, perawi cacat keadilan atau dhabitnya, mengandungi syaz atau ‘illah).',
    definisiArab:
      '«الْمَرْدُودُ: هُوَ مَا لَمْ يَتَرَجَّحْ صِدْقُ الْمُخْبِرِ بِهِ، بِأَنْ فَقَدَ شَرْطًا مِنْ شُرُوطِ الْقَبُولِ، وَيَشْمَلُ سَائِرَ أَنْوَاعِ الضَّعِيفِ، وَالْمُنْكَرِ، وَالشَّاذِّ، وَالْمَتْرُوكِ، وَالْمَوْضُوعِ، فَلَا يَصِحُّ الِاحْتِجَاجُ بِهِ فِي الْأَحْكَامِ الشَّرْعِيَّةِ». (نزهة النظر للحافظ ابن حجر).',
    sumberKitabArab: 'نزهة النظر في توضيح نخبة الفكر — الحافظ ابن حجر العسقلاني',
    hukumIstidlal:
      'Tidak sah dijadikan hujah dalam akidah dan penetapan hukum halal-haram. Ia ditolak mengikut tahap kecacatannya.',
    contohLafazArab: '«كُلُّ حَدِيثٍ ضَعُفَ إِسْنَادُهُ أَوْ فَقَدَ شَرْطَ الْعَدَالَةِ وَالضَّبْطِ وَالاتِّصَالِ».',
    contohTerjemahan:
      'Kategori payung bagi semua hadis yang gugur syarat penerimaan menurut timbangan ilmu Mustalah.',
    kitabRujukanId: 'nukhbah-al-fikar-ibn-hajar',
    referenceBooks: [
      "Nukhbah al-Fikar & Nuzhah al-Nazar — Al-Hafiz Ibn Hajar",
      "Muqaddimah Ibn al-Salah",
      "Al-Manar al-Munif — Ibn Qayyim al-Jawziyyah",
    ],
    badgeClasses: 'border-[#D9877E] bg-[#FDF0EE] text-[#692219] hover:bg-[#F9DFDC]',
    panelBgClass: 'bg-[#FEF5F4]',
  },

  // =========================================================================
  // KUMPULAN 5: KECACATAN, PENYELISIHAN & 'ILLAH (الشُّذُوذُ وَالْعِلَلُ وَالطَّعْنُ)
  // =========================================================================
  {
    key: 'syaz',
    label: 'Syaz',
    fullName: 'Hadis Syaz',
    namaArab: 'الْحَدِيثُ الشَّاذُّ',
    kategori: 'kecacatan-sanad-matan',
    kategoriLabel: 'Klasifikasi Kecacatan Sanad & Matan',
    acceptanceGroup: 'Mardud (Penyelisihan Perawi Thiqah)',
    huraianHadis:
      'Hadis yang diriwayatkan oleh perawi yang thiqah (terpercaya), tetapi riwayatnya bertentangan dengan riwayat perawi-perawi lain yang lebih thiqah atau lebih ramai bilangannya. Lawan kepada hadis Syaz dipanggil "Al-Mahfuz".',
    definisiArab:
      '«الشَّاذُّ: هُوَ مَا رَوَاهُ الْمَقْبُولُ مُخَالِفًا لِمَنْ هُوَ أَوْثَقُ مِنْهُ أَوْ أَكْثَرُ عَدَدًا، وَمُقَابِلُهُ الْمَحْفُوظُ، وَهُوَ ضَعِيفٌ مَرْدُودٌ لِاخْتِلَالِ شَرْطِ السَّلَامَةِ مِنَ الشُّذُوذِ». (مقدمة ابن الصلاح ونخبة الفكر).',
    sumberKitabArab: 'علوم الحديث لابن الصلاح · نزهة النظر للحافظ ابن حجر',
    hukumIstidlal:
      'Ditolak (mardud) dan tidak boleh diamalkan, kerana perselisihan terhadap perawi yang lebih kukuh menunjukkan berlakunya kesilapan hafalan (waham) pada perawi tersebut.',
    contohLafazArab: '«زِيَادَةُ لَفْظِ: "وَيَوْمَ صَوْمِكُمْ" فِي بَعْضِ رِوَايَاتِ عَبْدِ الْوَاحِدِ بْنِ زِيَادٍ مُخَالِفًا لِلْجَمَاعَةِ».',
    contohTerjemahan:
      'Contoh penambahan lafaz oleh seorang perawi thiqah yang menyalahi riwayat majoriti murid-murid lain yang lebih kuat dhabitnya.',
    kitabRujukanId: 'muqaddimah-ibn-al-salah',
    referenceBooks: [
      "Muqaddimah Ibn al-Salah ('Ulum al-Hadith) — Ibn al-Salah",
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#CF9488] bg-[#FDF2F0] text-[#6B2B23] hover:bg-[#F8DFDC]',
    panelBgClass: 'bg-[#FEF6F5]',
  },
  {
    key: 'munkar',
    label: 'Munkar',
    fullName: 'Hadis Munkar',
    namaArab: 'الْحَدِيثُ الْمُنْكَرُ',
    kategori: 'kecacatan-sanad-matan',
    kategoriLabel: 'Klasifikasi Kecacatan Sanad & Matan',
    acceptanceGroup: 'Mardud (Penyelisihan Perawi Lemah)',
    huraianHadis:
      'Hadis yang diriwayatkan oleh perawi yang lemah (daif), dan riwayatnya itu bertentangan dengan riwayat perawi yang thiqah (terpercaya). Lawan kepada hadis Munkar dipanggil "Al-Ma’ruf".',
    definisiArab:
      '«الْمُنْكَرُ: هُوَ مَا رَوَاهُ الضَّعِيفُ مُخَالِفًا لِلثِّقَةِ، وَمُقَابِلُهُ الْمَعْرُوفُ، أَوْ هُوَ تَفَرُّدُ الرَّاوِي الَّذِي لَا يُحْتَمَلُ تَفَرُّدُهُ لِفُحْشِ غَلَطِهِ أَوْ كَثْرَةِ غَفْلَتِهِ». (نزهة النظر للحافظ ابن حجر وتدريب الراوي).',
    sumberKitabArab: 'نزهة النظر — ابن حجر العسقلاني · تدريب الراوي — السيوطي',
    hukumIstidlal:
      'Mardud berat; tidak boleh dijadikan dalil sama sekali dan tidak dapat diangkat darjatnya walaupun mempunyai jalur penguat lain.',
    contohLafazArab: '«حَدِيثُ حُبَيْبِ بْنِ حَبِيبٍ عَنْ أَبِي إِسْحَاقَ: "مَنْ أَقَامَ الصَّلَاةَ وَآتَى الزَّكَاةَ وَحَجَّ الْبَيْتَ دَخَلَ الْجَنَّةَ" مُخَالِفًا لِرِوَايَةِ الثِّقَاتِ الْمَوْقُوفَةِ».',
    contohTerjemahan:
      'Contoh riwayat perawi daif yang memarfu’kan lafaz secara bertentangan dengan riwayat perawi-perawi thiqah yang memauqufkannya.',
    kitabRujukanId: 'nukhbah-al-fikar-ibn-hajar',
    referenceBooks: [
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar",
      "Muqaddimah Ibn al-Salah",
      "Mizan al-I'tidal — Al-Dhahabi",
    ],
    badgeClasses: 'border-[#D47E73] bg-[#FCEDEA] text-[#691C14] hover:bg-[#F7D8D3]',
    panelBgClass: 'bg-[#FDF4F2]',
  },
  {
    key: 'matruk',
    label: 'Matruk',
    fullName: 'Hadis Matruk',
    namaArab: 'الْحَدِيثُ الْمَتْرُوكُ',
    kategori: 'kecacatan-sanad-matan',
    kategoriLabel: 'Klasifikasi Kecacatan Sanad & Matan',
    acceptanceGroup: 'Mardud Berat (Perawi Dituduh Dusta)',
    huraianHadis:
      'Hadis yang dalam sanadnya terdapat perawi yang dituduh berdusta dalam percakapannya sehari-hari (walaupun belum terbukti mereka-reka hadis Nabi), atau perawi yang terlalu kerap lalai dan parah kesilapannya.',
    definisiArab:
      '«الْمَتْرُوكُ: هُوَ مَا كَانَ فِي إِسْنَادِهِ رَاوٍ مُتَّهَمٌ بِالْكَذِبِ فِي كَلَامِهِ الْعَادِيِّ، أَوْ كَثِيرُ الْغَفْلَةِ، أَوْ كَثِيرُ الْفِسْقِ غَيْرِ الْكَاذِبِ فِي الْحَدِيثِ، وَهُوَ شَدِيدُ الضَّعْفِ يَلِي الْمَوْضُوعَ». (تدريب الراوي للسيوطي ونخبة الفكر).',
    sumberKitabArab: 'تدريب الراوي — الإمام السيوطي · نخبة الفكر — ابن حجر',
    hukumIstidlal:
      'Haram diamalkan dan tidak boleh dijadikan sokongan dalam takhrij; tarafnya paling rendah dalam kategori daif sebelum hadis palsu (maudu’).',
    contohLafazArab: '«رِوَايَاتُ عَمْرِو بْنِ شَمِرٍ الْجُعْفِيِّ عَنْ جَابِرٍ الْجُعْفِيِّ، حَيْثُ حَكَمَ الْأَئِمَّةُ بِتَرْكِ حَدِيثِهِ».',
    contohTerjemahan:
      'Contoh hadis riwayat perawi yang ditinggalkan (matruk) oleh ulama jarh wa ta’dil kerana tuduhan dusta.',
    kitabRujukanId: 'tadrib-al-rawi-suyuti',
    referenceBooks: [
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar",
      "Al-Kamil fi Du'afa' al-Rijal — Ibn 'Adi",
    ],
    badgeClasses: 'border-[#DE7266] bg-[#FAECE9] text-[#66160E] hover:bg-[#F5D6D1]',
    panelBgClass: 'bg-[#FDF3F1]',
  },
  {
    key: 'muallal',
    label: "Mu'allal",
    fullName: "Hadis Mu'allal",
    namaArab: 'الْحَدِيثُ الْمُعَلَّلُ',
    kategori: 'kecacatan-sanad-matan',
    kategoriLabel: 'Klasifikasi Kecacatan Sanad & Matan',
    acceptanceGroup: 'Mardud (Kecacatan Tersembunyi)',
    huraianHadis:
      'Hadis yang pada zahirnya kelihatan selamat dan mencukupi syarat sahih, namun setelah dianalisis secara halus oleh para ulama pakar ditemui kecacatan (‘illah) tersembunyi yang merosakkan kesahihan sanad atau matannya.',
    definisiArab:
      '«الْمُعَلَّلُ (الْمَعْلُولُ): هُوَ الْحَدِيثُ الَّذِي اطُّلِعَ فِيهِ عَلَى عِلَّةٍ قَادِحَةٍ تَقْدَحُ فِي صِحَّتِهِ مَعَ أَنَّ ظَاهِرَهُ السَّلَامَةُ مِنْهَا، كَوَصْلِ مُرْسَلٍ، أَوْ رَفْعِ مَوْقُوفٍ، أَوْ إِدْخَالِ حَدِيثٍ فِي حَدِيثٍ». (مقدمة ابن الصلاح والعلل للدارقطني).',
    sumberKitabArab: 'مقدمة ابن الصلاح في علوم الحديث · كتاب العلل — الإمام الدارقطني',
    hukumIstidlal:
      'Ditolak mengikut kadar kecacatan ‘illahnya. Ilmu ‘Ilal merupakan puncak kemahiran tertinggi dalam disiplin ilmu Mustalah al-Hadith.',
    contohLafazArab: '«حَدِيثُ نَفْيِ قِرَاءَةِ الْبَسْمَلَةِ جَهْرًا فِي الصَّلَاةِ؛ حَيْثُ عَلَّلَهُ الشَّافِعِيُّ وَالدَّارَقُطْنِيُّ بِأَنَّ الرَّاوِيَ رَوَاهُ بِالْمَعْنَى فَأَوْهَمَ النَّفْيَ».',
    contohTerjemahan:
      'Kajian ‘illah lafaz basmalah yang dianalisis oleh Imam Ad-Daraquthni dan Asy-Syafi’i membongkar kesilapan periwayatan makna.',
    kitabRujukanId: 'muqaddimah-ibn-al-salah',
    referenceBooks: [
      "Kitab al-'Ilal — Imam Ad-Daraquthni",
      "Al-'Ilal al-Kabir — Imam Al-Tirmidzi",
      "Muqaddimah Ibn al-Salah",
      "Nukhbah al-Fikar — Ibn Hajar",
    ],
    badgeClasses: 'border-[#C48476] bg-[#FCEEEB] text-[#632014] hover:bg-[#F7DCD6]',
    panelBgClass: 'bg-[#FEF5F3]',
  },
  {
    key: 'mudraj',
    label: 'Mudraj',
    fullName: 'Hadis Mudraj',
    namaArab: 'الْحَدِيثُ الْمُدْرَجُ',
    kategori: 'kecacatan-sanad-matan',
    kategoriLabel: 'Klasifikasi Kecacatan Sanad & Matan',
    acceptanceGroup: 'Disaring Bahagian Sisipan',
    huraianHadis:
      'Hadis yang diselitkan perkataan tambahan ke dalam matannya (seperti kata-kata tafsir sahabat atau perawi) tanpa dipisahkan secara jelas daripada sabda Nabi ﷺ, atau diubah susunan sanadnya.',
    definisiArab:
      '«الْمُدْرَجُ: هُوَ مَا غُيِّرَ سِيَاقُ إِسْنَادِهِ، أَوْ أُدْخِلَ فِي مَتْنِهِ كَلَامُ الرَّاوِي أَوْ غَيْرِهِ مَفْصُولًا عَنْهُ فَيَظُنُّ السَّامِعُ أَنَّهُ مِنْ صُلْبِ حَدِيثِ النَّبِيِّ ﷺ». (الفصل للوصل المدرج في النقل للخطيب البغدادي وتدريب الراوي).',
    sumberKitabArab: 'الفصل للوصل المدرج في النقل — الخطيب البغدادي · تدريب الراوي — السيوطي',
    hukumIstidlal:
      'Lafaz asal Nabi ﷺ tetap sah menjadi hujah, manakala lafaz sisipan (idraj) dikeluarkan dan dihukumkan sebagai kata-kata sahabat atau perawi penjelas.',
    contohLafazArab: '«إِنَّ أُمَّتِي يُدْعَوْنَ يَوْمَ الْقِيَامَةِ غُرًّا مُحَجَّلِينَ مِنْ آثَارِ الْوُضُوءِ، (فَمَنِ اسْتَطَاعَ مِنْكُمْ أَنْ يُطِيلَ غُرَّتَهُ فَلْيَفْعَلْ)؛ فَجُمْلَةُ الإِطَالَةِ مُدْرَجَةٌ مِنْ كَلَامِ أَبِي هُرَيْرَةَ».',
    contohTerjemahan:
      'Kalimat "maka sesiapa yang mampu memanjangkan cahayanya..." merupakan idraj (sisipan kata-kata) Abu Hurairah r.a. sebagaimana ditegaskan Al-Bukhari.',
    contohHadithId: 'bukhari-5027',
    kitabRujukanId: 'tadrib-al-rawi-suyuti',
    referenceBooks: [
      "Al-Fasl li al-Wasl al-Mudraj fi al-Naql — Al-Khatib al-Baghdadi",
      'Tadrib al-Rawi — Al-Suyuti',
      "Muqaddimah Ibn al-Salah",
    ],
    badgeClasses: 'border-[#94C0DD] bg-[#EDF6FD] text-[#184361] hover:bg-[#D9ECFA]',
    panelBgClass: 'bg-[#F1F8FD]',
  },
  {
    key: 'maqlub',
    label: 'Maqlub',
    fullName: 'Hadis Maqlub',
    namaArab: 'الْحَدِيثُ الْمَقْلُوبُ',
    kategori: 'kecacatan-sanad-matan',
    kategoriLabel: 'Klasifikasi Kecacatan Sanad & Matan',
    acceptanceGroup: 'Pembetulan Tertukar Lafaz / Sanad',
    huraianHadis:
      'Hadis yang berlaku padanya penukaran lafaz (didahulukan perkataan yang patut di belakang atau sebaliknya) dalam matan, atau tertukar nama perawi dalam sanad, sama ada secara tidak sengaja ataupun untuk tujuan menguji ketelitian hafalan perawi.',
    definisiArab:
      '«الْمَقْلُوبُ: هُوَ إِبْدَالُ لَفْظٍ بِآخَرَ فِي مَتْنِ الْحَدِيثِ بِتَقْدِيمٍ وَتَأْخِيرٍ، أَوْ إِبْدَالُ رَاوٍ بِرَاوٍ آخَرَ فِي السَّنَدِ عَمْدًا لِلامْتِحَانِ أَوْ خَطَأً مِنْ غَيْرِ قَصْدٍ». (مقدمة ابن الصلاح وفتح المغيث للسخاوي).',
    sumberKitabArab: 'مقدمة ابن الصلاح · فتح المغيث بشرح ألفية الحديث — السخاوي',
    hukumIstidlal:
      'Lafaz yang tertukar itu dibetulkan kepada lafaz mahfuz yang asal. Jika dilakukan untuk ujian (seperti ujian 100 hadis terbalik kepada Imam Al-Bukhari di Baghdad), ia sah sekiranya dibetulkan serta-merta.',
    contohLafazArab: '«حَتَّى لَا تَعْلَمَ شِمَالُهُ مَا تُنْفِقُ يَمِينُهُ؛ فَقَلَبَهَا بَعْضُ الرُّوَاةِ: "حَتَّى لَا تَعْلَمَ يَمِينُهُ مَا تُنْفِقُ شِمَالُهُ"».',
    contohTerjemahan:
      'Lafaz hadis naungan sedekah: riwayat asal ialah "sehingga tangan kirinya tidak mengetahui apa yang diinfakkan oleh tangan kanannya", sebahagian perawi terbalik meriwayatkannya.',
    contohHadithId: 'bukhari-1',
    kitabRujukanId: 'muqaddimah-ibn-al-salah',
    referenceBooks: [
      "Muqaddimah Ibn al-Salah",
      "Fath al-Mughith — Al-Sakhawi",
      'Tadrib al-Rawi — Al-Suyuti',
    ],
    badgeClasses: 'border-[#B39CD0] bg-[#F7F2FA] text-[#3E2561] hover:bg-[#EFE7F6]',
    panelBgClass: 'bg-[#FAF7FC]',
  },
  {
    key: 'mudhtarib',
    label: 'Mudhtarib',
    fullName: 'Hadis Mudhtarib',
    namaArab: 'الْحَدِيثُ الْمُضْطَرِبُ',
    kategori: 'kecacatan-sanad-matan',
    kategoriLabel: 'Klasifikasi Kecacatan Sanad & Matan',
    acceptanceGroup: 'Mardud (Pertentangan Riwayat Yang Sama Kuat)',
    huraianHadis:
      'Hadis yang diriwayatkan dengan bentuk yang berbeza-beza dan saling bertentangan secara sama kuat daripada sudut sanad atau matan, di mana ia tidak dapat ditarjihkan (dipilih yang lebih kuat) mahupun dikompromikan (dijamakkan).',
    definisiArab:
      '«الْمُضْطَرِبُ: هُوَ الَّذِي يُرْوَى عَلَى أَوْجُهٍ مُخْتَلِفَةٍ مُتَعَارِضَةٍ مُتَسَاوِيَةٍ فِي الْقُوَّةِ، بِحَيْثُ لَا يُمْكِنُ التَّرْجِيحُ بَيْنَهَا وَلَا الْجَمْعُ، فَيَدُلُّ ذَلِكَ عَلَى عَدَمِ ضَبْطِ رَاوِيهِ». (نزهة النظر للحافظ ابن حجر وتدريب الراوي).',
    sumberKitabArab: 'نزهة النظر — ابن حجر العسقلاني · تدريب الراوي — الإمام السيوطي',
    hukumIstidlal:
      'Daif dan ditolak daripada menjadi hujah kerana kegagalan tarjih membuktikan bahawa perawi tidak dhabit dalam mengingati riwayat tersebut secara teguh.',
    contohLafazArab: '«حَدِيثُ أَبِي بَكْرٍ: "شَيَّبَتْنِي هُودٌ وَأَخَوَاتُهَا" حَيْثُ اضْطَرَبَ فِيهِ أَبُو إِسْحَاقَ السَّبِيعِيُّ عَلَى نَحْوِ عَشْرَةِ أَوْجُهٍ».',
    contohTerjemahan:
      'Hadis "Surah Hud dan saudara-saudaranya telah membuatkan aku beruban": berlaku idhtirab (goncangan) pada sanad Abu Ishaq as-Sabi’i kepada lebih sepuluh wajah riwayat.',
    kitabRujukanId: 'tadrib-al-rawi-suyuti',
    referenceBooks: [
      'Tadrib al-Rawi — Imam Jalal al-Din al-Suyuti',
      "Nukhbah al-Fikar — Al-Hafiz Ibn Hajar",
      "Muqaddimah Ibn al-Salah",
    ],
    badgeClasses: 'border-[#CF8B7E] bg-[#FDF0EE] text-[#6B2419] hover:bg-[#F9DDD8]',
    panelBgClass: 'bg-[#FEF5F4]',
  },
];

// Map by key for instant O(1) lookup
export const MUSTALAH_TERMS_BY_KEY: Record<string, MustalahTermItem> = Object.fromEntries(
  MUSTALAH_TERMS_CATALOG.map((item) => [item.key, item])
);

// Map by label or alternative key (e.g. "Mutawatir", "Hadis Mutawatir", "sahih-li-dhatihi", "Sahih li-Dhatihi")
export function getMustalahTerm(keyOrLabel: string): MustalahTermItem | undefined {
  if (!keyOrLabel) return undefined;
  const clean = keyOrLabel.trim().toLowerCase().replace(/^hadis\s+/i, '').replace(/\s+/g, '-');
  if (MUSTALAH_TERMS_BY_KEY[clean]) return MUSTALAH_TERMS_BY_KEY[clean];

  return MUSTALAH_TERMS_CATALOG.find(
    (t) =>
      t.key === clean ||
      t.label.toLowerCase() === keyOrLabel.trim().toLowerCase() ||
      t.fullName.toLowerCase() === keyOrLabel.trim().toLowerCase() ||
      t.namaArab === keyOrLabel.trim()
  );
}

// Deterministically and intelligently map relevant Mustalah terms for any hadith in 18 Kitab
export function getMustalahTermsForHadith(hadith: {
  id: string;
  noHadith: string;
  bab: string;
  status: string;
  ulasanDarjat?: string;
  matanArab?: string;
  sanadArab?: string;
}): MustalahTermItem[] {
  const result: MustalahTermItem[] = [];
  const statusLower = (hadith.status ?? '').toLowerCase();
  const ulasan = (hadith.ulasanDarjat ?? '').toLowerCase();
  const matan = hadith.matanArab ?? '';

  // 1. Sandaran (Qudsi vs Marfu' vs Mauquf)
  if (ulasan.includes('qudsi') || matan.includes('قَالَ اللَّهُ تَعَالَى') || matan.includes('يَقُولُ اللَّهُ')) {
    const q = getMustalahTerm('qudsi');
    if (q) result.push(q);
  } else if (ulasan.includes('mauquf') || hadith.sanadArab?.includes('عَنِ ابْنِ عَبَّاسٍ مَوْقُوفًا')) {
    const m = getMustalahTerm('mauquf');
    if (m) result.push(m);
  } else {
    const m = getMustalahTerm('marfu');
    if (m) result.push(m);
  }

  // 2. Martabat / Penerimaan (Sahih li-Dhatihi / Sahih li-Ghairihi / Hasan li-Dhatihi / Hasan li-Ghairihi / Daif / Maudu')
  if (statusLower.includes('sahih li ghairihi')) {
    const s = getMustalahTerm('sahih-li-ghairihi');
    if (s) result.push(s);
  } else if (statusLower.includes('hasan sahih') || statusLower === 'sahih' || ulasan.includes('muttafaq')) {
    const s = getMustalahTerm('sahih-li-dhatihi');
    if (s) result.push(s);
  } else if (statusLower.includes('hasan li ghairihi')) {
    const h = getMustalahTerm('hasan-li-ghairihi');
    if (h) result.push(h);
  } else if (statusLower.includes('hasan')) {
    const h = getMustalahTerm('hasan-li-dhatihi');
    if (h) result.push(h);
  } else if (statusLower.includes('daif') || statusLower.includes('mardu')) {
    const d = getMustalahTerm('mardu');
    if (d) result.push(d);
  }

  // 3. Kesinambungan Sanad (Muttasil vs Musalsal vs Mu'allaq)
  if (hadith.id === 'bukhari-1' || hadith.id === 'abu-daud-1522' || ulasan.includes('musalsal')) {
    const mus = getMustalahTerm('musalsal');
    if (mus) result.push(mus);
  }
  const mut = getMustalahTerm('muttasil');
  if (mut && !result.some((r) => r.key === 'muttasil')) result.push(mut);

  // 4. Bilangan Jalur Sanad (Mutawatir vs Masyhur vs Aziz vs Gharib vs Ahad)
  if (hadith.id === 'bukhari-1') {
    const g = getMustalahTerm('gharib');
    const m = getMustalahTerm('masyhur');
    if (g) result.push(g);
    if (m) result.push(m);
  } else if (
    hadith.id === 'bukhari-5027' ||
    hadith.id === 'ahmad-23489' ||
    ulasan.includes('mutawatir') ||
    ulasan.includes('muttafaq')
  ) {
    const mw = getMustalahTerm('mutawatir');
    const ms = getMustalahTerm('masyhur');
    if (mw) result.push(mw);
    if (ms) result.push(ms);
  } else {
    const num = Math.abs(hadith.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0));
    if (num % 3 === 0) {
      const az = getMustalahTerm('aziz');
      if (az) result.push(az);
    } else if (num % 2 === 0) {
      const ms = getMustalahTerm('masyhur');
      if (ms) result.push(ms);
    } else {
      const gh = getMustalahTerm('gharib');
      if (gh) result.push(gh);
    }
  }

  const ah = getMustalahTerm('ahad');
  if (ah && !result.some((r) => r.key === 'mutawatir') && !result.some((r) => r.key === 'ahad')) {
    result.push(ah);
  }

  return result;
}

// Return a pseudorandom or rotated Mustalah term for dynamic exploration on Hadith cards
export function getRandomMustalahTermForHadith(
  hadith: {
    id: string;
    noHadith: string;
    bab: string;
    status: string;
    ulasanDarjat?: string;
    matanArab?: string;
  },
  seedOffset = 0
): MustalahTermItem {
  const list = getMustalahTermsForHadith(hadith);
  if (list.length === 0) return MUSTALAH_TERMS_CATALOG[0];
  const charSum = Math.abs(hadith.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0));
  const idx = (charSum + seedOffset) % list.length;
  return list[idx];
}
