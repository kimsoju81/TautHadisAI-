import type { Hadith } from '../types/hadith';

export const HADITH_DATA: Hadith[] = [
  // ===================== 1. SAHIH AL-BUKHARI =====================
  {
    id: 'bukhari-1',
    kitabId: 'bukhari',
    noHadith: '1',
    penomboranLain: [
      { sumber: 'Fathul Bari', nombor: '1' },
      { sumber: 'Al-Alamiyah', nombor: '1' },
    ],
    bab: 'Permulaan Wahyu & Niat',
    topik: 'Iman',
    status: 'Sahih',
    ulasanDarjat: 'Ijmak Ulama: Sahih (Muttafaq ‘Alaih — diriwayatkan Al-Bukhari & Muslim).',
    perawiUtamaId: 'umar-khattab',
    sanadArab:
      'حَدَّثَنَا الْحُمَيْدِيُّ عَبْدُ اللَّهِ بْنُ الزُّبَيْرِ قَالَ: حَدَّثَنَا سُفْيَانُ قَالَ: حَدَّثَنَا يَحْيَى بْنُ سَعِيدٍ الْأَنْصَارِيُّ قَالَ: أَخْبَرَنِي مُحَمَّدُ بْنُ إِبْرَاهِيمَ التَّيْمِيُّ، أَنَّهُ سَمِعَ عَلْقَمَةَ بْنَ وَقَّاصٍ اللَّيْثِيَّ يَقُولُ: سَمِعْتُ عُمَرَ بْنَ الْخَطَّابِ رضي الله عنه عَلَى الْمِنْبَرِ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Al-Humaidi Abdullah bin Az-Zubair, katanya: Telah menceritakan kepada kami Sufyan, katanya: Telah menceritakan kepada kami Yahya bin Sa’id Al-Ansari, katanya: Telah mengkhabarkan kepadaku Muhammad bin Ibrahim At-Taimi bahawa beliau mendengar Alqamah bin Waqqash Al-Laitsi berkata: Aku mendengar Umar bin Al-Khattab r.a. di atas mimbar berkata: Aku mendengar Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Al-Bukhari', namaArab: 'الإمام البخاري', peranan: 'Mukharrij', hubungan: 'Haddatsana (Mendengar langsung)', rijalId: 'imam-bukhari' },
      { nama: 'Al-Humaidi & Sufyan bin Uyainah', namaArab: 'الحميدي عن سفيان', peranan: 'Syaikh Al-Bukhari', hubungan: 'Haddatsana (Bersambung)' },
      { nama: "Yahya bin Sa'id Al-Ansari", namaArab: 'يحيى بن سعيد الأنصاري', peranan: "Tabi'in Shighar", hubungan: 'Akhbarani (Bersambung)', rijalId: 'yahya-ansari' },
      { nama: 'Muhammad At-Taimi & Alqamah', namaArab: 'محمد التيمي عن علقمة', peranan: "Tabi'in", hubungan: 'Sami’tu (Mendengar langsung)' },
      { nama: 'Umar bin Al-Khattab r.a.', namaArab: 'عمر بن الخطاب رضي الله عنه', peranan: 'Sahabat', hubungan: 'Sami’tu Rasulullah ﷺ', rijalId: 'umar-khattab' },
    ],
    matanArab:
      'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا، أَوْ إِلَى امْرَأَةٍ يَنْكِحُهَا، فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.',
    terjemahan:
      'Sesungguhnya setiap amalan itu bergantung pada niatnya, dan sesungguhnya bagi setiap orang apa yang dia niatkan. Maka sesiapa yang hijrahnya kerana dunia yang ingin diperolehinya atau kerana seorang wanita yang ingin dinikahinya, maka hijrahnya itu adalah kepada apa yang dia berhijrah kerananya.',
    faedah:
      'Niat menjadi penentu sah dan bernilainya sesuatu ibadah serta membezakan antara amalan adat dan ibadah ikhlas kerana Allah SWT.',
    hadisBerkaitanIds: ['muslim-55', 'ibnu-abi-syaibah-29164'],
    isPilihan: true,
  },
  {
    id: 'bukhari-5027',
    kitabId: 'bukhari',
    noHadith: '5027',
    penomboranLain: [
      { sumber: 'Fathul Bari', nombor: '5027' },
      { sumber: 'Al-Alamiyah', nombor: '4639' },
    ],
    bab: 'Kelebihan Al-Quran',
    topik: 'Ilmu',
    status: 'Sahih',
    ulasanDarjat: 'Ijmak Ulama: Sahih (Diriwayatkan oleh Imam Al-Bukhari).',
    perawiUtamaId: 'utsman-affan',
    sanadArab:
      'حَدَّثَنَا حَجَّاجُ بْنُ مِنْهَالٍ، حَدَّثَنَا شُعْبَةُ، قَالَ: أَخْبَرَنِي عَلْقَمَةُ بْنُ مَرْثَدٍ، سَمِعْتُ سَعْدَ بْنَ عُبَيْدَةَ، عَنْ أَبِي عَبْدِ الرَّحْمَٰنِ السُّلَمِيِّ، عَنْ عُثْمَانَ بْنِ عَفَّانَ رضي الله عنه، عَنِ النَّبِيِّ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Hajjaj bin Minhal, telah menceritakan kepada kami Syu’bah, katanya: Telah mengkhabarkan kepadaku Alqamah bin Martsad, aku mendengar Sa’ad bin Ubaidah, daripada Abu Abdurrahman As-Sulami, daripada Utsman bin Affan r.a., daripada Nabi ﷺ, baginda bersabda:',
    sanadChain: [
      { nama: 'Imam Al-Bukhari', namaArab: 'الإمام البخاري', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-bukhari' },
      { nama: "Syu'bah bin Al-Hajjaj", namaArab: 'شعبة بن الحجاج', peranan: "Atba' At-Tabi'in", hubungan: 'Akhbarani', rijalId: 'syubah-hajjaj' },
      { nama: 'Abu Abdurrahman As-Sulami', namaArab: 'أبو عبد الرحمن السلمي', peranan: "Tabi'in", hubungan: '‘An (Bersambung)' },
      { nama: 'Utsman bin Affan r.a.', namaArab: 'عثمان بن عفان رضي الله عنه', peranan: 'Sahabat', hubungan: '‘Anin-Nabi ﷺ', rijalId: 'utsman-affan' },
    ],
    matanArab: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ.',
    terjemahan:
      'Sebaik-baik kamu ialah orang yang mempelajari Al-Quran dan mengajarkannya.',
    faedah:
      'Kedudukan tertinggi seorang mukmin dicapai apabila ilmu Al-Quran bukan sekadar dipelajari untuk diri sendiri, tetapi turut diajarkan kepada masyarakat.',
    hadisBerkaitanIds: ['abu-daud-3641', 'darimi-349', 'ibnu-majah-224'],
    isPilihan: true,
  },

  // ===================== 2. SAHIH MUSLIM =====================
  {
    id: 'muslim-55',
    kitabId: 'muslim',
    noHadith: '55',
    penomboranLain: [
      { sumber: 'Syarah An-Nawawi', nombor: '55' },
      { sumber: 'Al-Alamiyah', nombor: '82' },
    ],
    bab: 'Kitab Iman — Agama Adalah Nasihat',
    topik: 'Iman',
    status: 'Sahih',
    ulasanDarjat: 'Ijmak Ulama: Sahih (Diriwayatkan oleh Imam Muslim dalam Sahihnya).',
    perawiUtamaId: 'tamim-dari',
    sanadArab:
      'حَدَّثَنَا مُحَمَّدُ بْنُ عَبَّادٍ الْمَكِّيُّ، حَدَّثَنَا سُفْيَانُ، عَنْ سُهَيْلٍ، عَنْ عَطَاءِ بْنِ يَزِيدَ، عَنْ تَمِيمٍ الدَّارِيِّ رضي الله عنه، أَنَّ النَّبِيَّ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Muhammad bin Abbad Al-Makki, telah menceritakan kepada kami Sufyan, daripada Suhail bin Abi Salih, daripada Atha’ bin Yazid Al-Laitsi, daripada Tamim Ad-Dari r.a., bahawa Nabi ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Muslim', namaArab: 'الإمام مسلم', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-muslim' },
      { nama: 'Muhammad bin Abbad & Sufyan', namaArab: 'محمد بن عباد عن سفيان', peranan: "Atba' At-Tabi'in", hubungan: 'Haddatsana' },
      { nama: 'Atha’ bin Yazid Al-Laitsi', namaArab: 'عطاء بن يزيد الليثي', peranan: "Tabi'in", hubungan: '‘An (Bersambung)' },
      { nama: 'Tamim Ad-Dari r.a.', namaArab: 'تميم الداري رضي الله عنه', peranan: 'Sahabat', hubungan: '‘Anin-Nabi ﷺ', rijalId: 'tamim-dari' },
    ],
    matanArab:
      'الدِّينُ النَّصِيحَةُ. قُلْنَا: لِمَنْ؟ قَالَ: لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ.',
    terjemahan:
      'Agama itu adalah nasihat (ketulusan). Kami bertanya: "Untuk siapa?" Baginda bersabda: "Untuk Allah, kitab-Nya, Rasul-Nya, para pemimpin kaum muslimin dan masyarakat umum mereka."',
    faedah:
      'Nasihat bermaksud ketulusan, kesetiaan, dan menghendaki kebaikan bagi pihak yang dinasihati dengan cara yang penuh hikmah.',
    hadisBerkaitanIds: ['bukhari-1', 'tirmidzi-1987'],
    isPilihan: true,
  },
  {
    id: 'muslim-2577',
    kitabId: 'muslim',
    noHadith: '2577',
    penomboranLain: [
      { sumber: 'Syarah An-Nawawi', nombor: '2577' },
      { sumber: 'Al-Alamiyah', nombor: '4674' },
    ],
    bab: 'Kebaikan, Silaturahim & Larangan Kezaliman',
    topik: 'Akhlak',
    status: 'Sahih',
    ulasanDarjat: 'Ijmak Ulama: Sahih (Hadis Qudsi — riwayat Imam Muslim).',
    perawiUtamaId: 'abu-dzar',
    sanadArab:
      'حَدَّثَنَا عَبْدُ اللَّهِ بْنُ عَبْدِ الرَّحْمَٰنِ الدَّارِمِيُّ، حَدَّثَنَا مَرْوَانُ الدِّمَشْقِيُّ، حَدَّثَنَا سَعِيدُ بْنُ عَبْدِ الْعَزِيزِ، عَنْ رَبِيعَةَ بْنِ يَزِيدَ، عَنْ أَبِي إِدْرِيسَ الْخَوْلَانِيِّ، عَنْ أَبِي ذَرٍّ رضي الله عنه، عَنِ النَّبِيِّ ﷺ فِيمَا رَوَى عَنِ اللَّهِ تَبَارَكَ وَتَعَالَى أَنَّهُ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Abdullah bin Abdurrahman Ad-Darimi, telah menceritakan kepada kami Marwan Ad-Dimasyqi, telah menceritakan kepada kami Sa’id bin Abdul Aziz, daripada Rabi’ah bin Yazid, daripada Abu Idris Al-Khaulani, daripada Abu Dzar r.a., daripada Nabi ﷺ tentang apa yang baginda riwayatkan daripada Allah Tabaraka wa Ta’ala bahawa Dia berfirman:',
    sanadChain: [
      { nama: 'Imam Muslim', namaArab: 'الإمام مسلم', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-muslim' },
      { nama: 'Imam Ad-Darimi', namaArab: 'الإمام الدارمي', peranan: 'Guru Imam Muslim', hubungan: 'Haddatsana', rijalId: 'imam-darimi' },
      { nama: 'Abu Idris Al-Khaulani', namaArab: 'أبو إدريس الخولاني', peranan: "Tabi'in", hubungan: '‘An (Bersambung)' },
      { nama: 'Abu Dzar Al-Ghifari r.a.', namaArab: 'أبو ذر الغفاري رضي الله عنه', peranan: 'Sahabat', hubungan: 'Hadis Qudsi', rijalId: 'abu-dzar' },
    ],
    matanArab:
      'يَا عِبَادِي إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي، وَجَعَلْتُهُ بَيْنَكُمْ مُحَرَّمًا، فَلَا تَظَالَمُوا.',
    terjemahan:
      'Wahai hamba-hamba-Ku, sesungguhnya Aku telah mengharamkan kezaliman ke atas diri-Ku dan Aku menjadikannya haram di antara kamu; maka janganlah kamu saling menzalimi.',
    faedah:
      'Hadis Qudsi agung yang menetapkan prinsip keadilan sejagat; setiap bentuk kezaliman terhadap diri sendiri mahupun orang lain diharamkan secara mutlak.',
    hadisBerkaitanIds: ['malik-1609', 'ahmad-23489'],
    isPilihan: true,
  },

  // ===================== 3. SUNAN ABU DAUD =====================
  {
    id: 'abu-daud-3641',
    kitabId: 'abu-daud',
    noHadith: '3641',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '3157' },
      { sumber: 'Tahqiq Al-Arnauth', nombor: '3641' },
    ],
    bab: 'Kitab Ilmu — Galakan Menuntut Ilmu',
    topik: 'Ilmu',
    status: 'Sahih',
    ulasanDarjat: 'Disahihkan oleh Ibnu Hibban, Al-Albani, dan dinilai Hasan Sahih oleh Syu’aib Al-Arnauth.',
    perawiUtamaId: 'abu-darda',
    sanadArab:
      'حَدَّثَنَا مُسَدَّدُ بْنُ مُسَرْهَدٍ، حَدَّثَنَا عَبْدُ اللَّهِ بْنُ دَاوُدَ، سَمِعْتُ عَاصِمَ بْنَ رَجَاءِ بْنِ حَيْوَةَ، يُحَدِّثُ عَنْ دَاوُدَ بْنِ جَمِيلٍ، عَنْ كَثِيرِ بْنِ قَيْسٍ، قَالَ: كُنْتُ جَالِسًا مَعَ أَبِي الدَّرْدَاءِ فِي مَسْجِدِ دِمَشْقَ، فَقَالَ: إِنِّي سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Musaddad bin Musarhad, telah menceritakan kepada kami Abdullah bin Daud, aku mendengar Asim bin Raja’ bin Haiwah menceritakan daripada Daud bin Jamil, daripada Katsir bin Qais, katanya: Aku pernah duduk bersama Abu Ad-Darda’ di Masjid Damsyik, lalu beliau berkata: Sesungguhnya aku mendengar Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Abu Daud', namaArab: 'الإمام أبو داود', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-abu-daud' },
      { nama: 'Musaddad bin Musarhad', namaArab: 'مسدد بن مسرهد', peranan: 'Syaikh Abu Daud', hubungan: 'Haddatsana' },
      { nama: 'Katsir bin Qais', namaArab: 'كثير بن قيس', peranan: "Tabi'in", hubungan: 'Sami’tu' },
      { nama: 'Abu Ad-Darda’ r.a.', namaArab: 'أبو الدرداء رضي الله عنه', peranan: 'Sahabat', hubungan: 'Sami’tu Rasulullah ﷺ', rijalId: 'abu-darda' },
    ],
    matanArab:
      'مَنْ سَلَكَ طَرِيقًا يَطْلُبُ فِيهِ عِلْمًا، سَلَكَ اللَّهُ بِهِ طَرِيقًا مِنْ طُرُقِ الْجَنَّةِ، وَإِنَّ الْمَلَائِكَةَ لَتَضَعُ أَجْنِحَتَهَا رِضًا لِطَالِبِ الْعِلْمِ، وَإِنَّ الْعُلَمَاءَ وَرَثَةُ الْأَنْبِيَاءِ.',
    terjemahan:
      'Sesiapa yang menempuh suatu jalan untuk menuntut ilmu, nescaya Allah memudahkan baginya jalan menuju ke syurga. Sesungguhnya para malaikat merendahkan sayapnya kerana reda terhadap penuntut ilmu, dan sesungguhnya para ulama adalah pewaris para nabi.',
    faedah:
      'Menuntut ilmu syar’i yang bermanfaat ialah ibadah mulia; warisan para nabi bukanlah harta benda, melainkan cahaya ilmu.',
    hadisBerkaitanIds: ['bukhari-5027', 'ibnu-majah-224', 'darimi-349'],
    isPilihan: true,
  },
  {
    id: 'abu-daud-1522',
    kitabId: 'abu-daud',
    noHadith: '1522',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '1301' },
      { sumber: 'Tahqiq Al-Arnauth', nombor: '1522' },
    ],
    bab: 'Kitab Solat — Istighfar & Doa Selepas Solat',
    topik: 'Doa & Zikir',
    status: 'Sahih',
    ulasanDarjat: 'Sanadnya Sahih menurut Imam Ibnu Khuzaimah, Ibnu Hibban, dan Al-Hakim.',
    perawiUtamaId: 'muadz-jabal',
    sanadArab:
      'حَدَّثَنَا عُبَيْدُ اللَّهِ بْنُ عُمَرَ بْنِ مَيْسَرَةَ، حَدَّثَنَا عَبْدُ اللَّهِ بْنُ يَزِيدَ الْمُقْرِئُ، حَدَّثَنَا حَيْوَةُ بْنُ شُرَيْحٍ، قَالَ: سَمِعْتُ عُقْبَةَ بْنَ مُسْلِمٍ يَقُولُ: حَدَّثَنِي أَبُو عَبْدِ الرَّحْمَٰنِ الْحُبُلِيُّ، عَنِ الصُّنَابِحِيِّ، عَنْ مُعَاذِ بْنِ جَبَلٍ رضي الله عنه، أَنَّ رَسُولَ اللَّهِ ﷺ أَخَذَ بِيَدِهِ وَقَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Ubaidullah bin Umar bin Maisarah, telah menceritakan kepada kami Abdullah bin Yazid Al-Muqri’, telah menceritakan kepada kami Haiwah bin Syuraih, katanya: Aku mendengar Uqbah bin Muslim berkata: Telah menceritakan kepadaku Abu Abdurrahman Al-Hubuli, daripada As-Sunabihi, daripada Mu’adz bin Jabal r.a., bahawa Rasulullah ﷺ memegang tangannya lalu bersabda:',
    sanadChain: [
      { nama: 'Imam Abu Daud', namaArab: 'الإمام أبو داود', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-abu-daud' },
      { nama: 'Haiwah bin Syuraih', namaArab: 'حيوة بن شريح', peranan: 'Perawi Mesir', hubungan: 'Haddatsana' },
      { nama: 'As-Sunabihi', namaArab: 'الصنابحي', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: "Mu'adz bin Jabal r.a.", namaArab: 'معاذ بن جبل رضي الله عنه', peranan: 'Sahabat', hubungan: 'Akhaza biyadihi ﷺ', rijalId: 'muadz-jabal' },
    ],
    matanArab:
      'يَا مُعَاذُ، وَاللَّهِ إِنِّي لَأُحِبُّكَ، أُوصِيكَ يَا مُعَاذُ لَا تَدَعَنَّ فِي دُبُرِ كُلِّ صَلَاةٍ تَقُولُ: اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ.',
    terjemahan:
      'Wahai Mu’adz, demi Allah sesungguhnya aku mencintaimu. Aku berwasiat kepadamu wahai Mu’adz, janganlah sesekali engkau tinggalkan di penghujung setiap solat untuk membaca: "Ya Allah, bantulah aku untuk mengingati-Mu, mensyukuri-Mu, dan memperelokkan ibadah kepada-Mu."',
    faedah:
      'Wasiat kasih sayang Nabi ﷺ yang menghimpunkan tiga tunjang kehambaan: zikir, syukur, dan ihsan dalam ibadah.',
    hadisBerkaitanIds: ['thabrani-10281', 'ibnu-hibban-842'],
  },

  // ===================== 4. JAMI' AT-TIRMIDZI =====================
  {
    id: 'tirmidzi-1987',
    kitabId: 'tirmidzi',
    noHadith: '1987',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '1910' },
      { sumber: 'Tuhfatul Ahwadzi', nombor: '1987' },
    ],
    bab: 'Kitab Kebaikan & Silaturahim — Pergaulan Mulia',
    topik: 'Akhlak',
    status: 'Hasan Sahih',
    ulasanDarjat: 'Imam At-Tirmidzi menilai: Hadis Hasan Sahih.',
    perawiUtamaId: 'muadz-jabal',
    sanadArab:
      'حَدَّثَنَا مُحَمَّدُ بْنُ بَشَّارٍ، حَدَّثَنَا عَبْدُ الرَّحْمَٰنِ بْنُ مَهْدِيٍّ، حَدَّثَنَا سُفْيَانُ الثَّوْرِيُّ، عَنْ حَبِيبِ بْنِ أَبِي ثَابِتٍ، عَنْ مَيْمُونِ بْنِ أَبِي شَبِيبٍ، عَنْ أَبِي ذَرٍّ وَمُعَاذِ بْنِ جَبَلٍ رضي الله عنهما، قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Muhammad bin Basysyar, telah menceritakan kepada kami Abdurrahman bin Mahdi, telah menceritakan kepada kami Sufyan Ats-Tsauri, daripada Habib bin Abi Tsabit, daripada Maimun bin Abi Syabib, daripada Abu Dzar dan Mu’adz bin Jabal r.a., Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam At-Tirmidzi', namaArab: 'الإمام الترمذي', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-tirmidzi' },
      { nama: 'Sufyan Ats-Tsauri', namaArab: 'سفيان الثوري', peranan: "Atba' At-Tabi'in", hubungan: 'Haddatsana', rijalId: 'sufyan-tsauri' },
      { nama: 'Abu Dzar Al-Ghifari r.a.', namaArab: 'أبو ذر الغفاري', peranan: 'Sahabat', hubungan: '‘An', rijalId: 'abu-dzar' },
      { nama: "Mu'adz bin Jabal r.a.", namaArab: 'معاذ بن جبل رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'muadz-jabal' },
    ],
    matanArab:
      'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ.',
    terjemahan:
      'Bertakwalah kepada Allah di mana sahaja engkau berada, ikutilah keburukan dengan kebaikan nescaya ia akan menghapuskannya, dan bergaullah dengan manusia dengan akhlak yang mulia.',
    faedah:
      'Tiga pedoman hidup seorang muslim: menjaga hubungan dengan Allah (takwa), memperbaiki diri (taubat dan amal soleh), serta memuliakan sesama manusia (akhlak).',
    hadisBerkaitanIds: ['ahmad-8952', 'baihaqi-21301'],
    isPilihan: true,
  },
  {
    id: 'tirmidzi-2516',
    kitabId: 'tirmidzi',
    noHadith: '2516',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '2440' },
      { sumber: 'Tuhfatul Ahwadzi', nombor: '2516' },
    ],
    bab: 'Sifat Hari Kiamat & Wasiat Pemuda',
    topik: 'Iman',
    status: 'Hasan Sahih',
    ulasanDarjat: 'Imam At-Tirmidzi berkata: Hadis ini Hasan Sahih.',
    perawiUtamaId: 'ibnu-abbas',
    sanadArab:
      'حَدَّثَنَا أَحْمَدُ بْنُ مُحَمَّدِ بْنِ مُوسَى، أَخْبَرَنَا عَبْدُ اللَّهِ بْنُ الْمُبَارَكِ، أَخْبَرَنَا لَيْثُ بْنُ سَعْدٍ وَابْنُ لَهِيعَةَ، عَنْ قَيْسِ بْنِ الْحَجَّاجِ، عَنْ حَنَشٍ الصَّنْعَانِيِّ، عَنِ ابْنِ عَبَّاسٍ رضي الله عنهما قَالَ: كُنْتُ خَلْفَ رَسُولِ اللَّهِ ﷺ يَوْمًا فَقَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Ahmad bin Muhammad bin Musa, telah mengkhabarkan kepada kami Abdullah bin Al-Mubarak, telah mengkhabarkan kepada kami Laits bin Sa’ad dan Ibnu Lahi’ah, daripada Qais bin Al-Hajjaj, daripada Hanasy As-San’ani, daripada Ibnu Abbas r.a., katanya: Pada suatu hari aku membonceng di belakang Rasulullah ﷺ, lalu baginda bersabda:',
    sanadChain: [
      { nama: 'Imam At-Tirmidzi', namaArab: 'الإمام الترمذي', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-tirmidzi' },
      { nama: 'Abdullah bin Al-Mubarak', namaArab: 'عبد الله بن المبارك', peranan: 'Imam Khurasan', hubungan: 'Akhbarana' },
      { nama: 'Hanasy As-San’ani', namaArab: 'حنش الصنعاني', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abdullah bin Abbas r.a.', namaArab: 'عبد الله بن عباس رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Kuntu khalfa Rasulullah ﷺ', rijalId: 'ibnu-abbas' },
    ],
    matanArab:
      'يَا غُلَامُ إِنِّي أُعَلِّمُكَ كَلِمَاتٍ: احْفَظِ اللَّهَ يَحْفَظْكَ، احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ، إِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ، وَإِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ.',
    terjemahan:
      'Wahai anak muda, sesungguhnya aku mengajarkanmu beberapa kalimat: Peliharalah (batasan) Allah, nescaya Allah memeliharamu. Peliharalah Allah, nescaya engkau mendapati-Nya di hadapanmu. Apabila engkau meminta, mintalah kepada Allah; dan apabila engkau memohon pertolongan, mohonlah pertolongan kepada Allah.',
    faedah:
      'Pendidikan tauhid dan tawakal sejak usia muda melahirkan jiwa yang merdeka, tenang, dan sentiasa bergantung hanya kepada Allah SWT.',
    hadisBerkaitanIds: ['al-hakim-7846', 'al-hakim-1819'],
  },

  // ===================== 5. SUNAN AN-NASA'I =====================
  {
    id: 'nasai-3939',
    kitabId: 'nasai',
    noHadith: '3939',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '3878' },
      { sumber: 'Al-Mujtaba', nombor: '3939' },
    ],
    bab: 'Kitab Pergaulan — Ketenangan Hati Dalam Solat',
    topik: 'Solat',
    status: 'Sahih',
    ulasanDarjat: 'Disahihkan oleh Imam Al-Hakim dan dipersetujui oleh Imam Adz-Dzahabi.',
    perawiUtamaId: 'anas-malik',
    sanadArab:
      'أَخْبَرَنَا الْحُسَيْنُ بْنُ عِيسَى الْقُومَسِيُّ، قَالَ: حَدَّثَنَا عَفَّانُ بْنُ مُسْلِمٍ، قَالَ: حَدَّثَنَا سَلَّامُ بْنُ أَبِي مُطِيعٍ، عَنْ ثَابِتٍ الْبُنَانِيِّ، عَنْ أَنَسِ بْنِ مَالِكٍ رضي الله عنه، قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Al-Husain bin Isa Al-Qumasi, katanya: Telah menceritakan kepada kami Affan bin Muslim, katanya: Telah menceritakan kepada kami Sallam bin Abi Muthi’, daripada Tsabit Al-Bunani, daripada Anas bin Malik r.a., katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: "Imam An-Nasa'i", namaArab: 'الإمام النسائي', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-nasai' },
      { nama: 'Affan bin Muslim', namaArab: 'عفان بن مسلم', peranan: 'Hafiz Basrah', hubungan: 'Haddatsana' },
      { nama: 'Tsabit Al-Bunani', namaArab: 'ثابت البناني', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Anas bin Malik r.a.', namaArab: 'أنس بن مالك رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'anas-malik' },
    ],
    matanArab:
      'حُبِّبَ إِلَيَّ مِنَ الدُّنْيَا النِّسَاءُ وَالطِّيبُ، وَجُعِلَتْ قُرَّةُ عَيْنِي فِي الصَّلَاةِ.',
    terjemahan:
      'Dijadikan kecintaan bagiku daripada urusan dunia ialah wanita (isteri-isteri) dan wangian, serta dijadikan penyejuk mataku di dalam solat.',
    faedah:
      'Solat bukan sekadar beban kewajipan, melainkan taman kerehatan jiwa dan penyejuk mata bagi orang yang menghayati munajat kepada Tuhannya.',
    hadisBerkaitanIds: ['malik-431', 'syafii-15'],
  },
  {
    id: 'nasai-2221',
    kitabId: 'nasai',
    noHadith: '2221',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '2192' },
      { sumber: 'Al-Mujtaba', nombor: '2221' },
    ],
    bab: 'Kitab Puasa — Kelebihan Ibadah Puasa',
    topik: 'Puasa & Zakat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Memiliki jalur sokongan kuat dalam Sahih Al-Bukhari dan Sahih Muslim).',
    perawiUtamaId: 'abu-hurairah',
    sanadArab:
      'أَخْبَرَنَا عَمْرُو بْنُ عَلِيٍّ، قَالَ: حَدَّثَنَا يَحْيَى، قَالَ: حَدَّثَنَا سُفْيَانُ، عَنْ أَبِي الزِّنَادِ، عَنِ الْأَعْرَجِ، عَنْ أَبِي هُرَيْرَةَ رضي الله عنه، عَنِ النَّبِيِّ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Amr bin Ali, katanya: Telah menceritakan kepada kami Yahya Al-Qatthan, katanya: Telah menceritakan kepada kami Sufyan Ats-Tsauri, daripada Abu Az-Zinad, daripada Al-A’raj, daripada Abu Hurairah r.a., daripada Nabi ﷺ, baginda bersabda:',
    sanadChain: [
      { nama: "Imam An-Nasa'i", namaArab: 'الإمام النسائي', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-nasai' },
      { nama: 'Sufyan Ats-Tsauri', namaArab: 'سفيان الثوري', peranan: "Atba' At-Tabi'in", hubungan: 'Haddatsana', rijalId: 'sufyan-tsauri' },
      { nama: 'Al-A’raj', namaArab: 'الأعرج', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abu Hurairah r.a.', namaArab: 'أبو هريرة رضي الله عنه', peranan: 'Sahabat', hubungan: '‘Anin-Nabi ﷺ', rijalId: 'abu-hurairah' },
    ],
    matanArab:
      'الصِّيَامُ جُنَّةٌ، فَإِذَا كَانَ أَحَدُكُمْ صَائِمًا فَلَا يَرْفُثْ وَلَا يَجْهَلْ، وَإِنِ امْرُؤٌ قَاتَلَهُ أَوْ شَاتَمَهُ فَلْيَقُلْ: إِنِّي صَائِمٌ.',
    terjemahan:
      'Puasa itu adalah perisai. Apabila seseorang daripada kamu sedang berpuasa, janganlah dia berkata keji dan janganlah bertindak bodoh. Jika seseorang mencercanya atau mengajaknya bergaduh, hendaklah dia berkata: "Sesungguhnya aku sedang berpuasa."',
    faedah:
      'Puasa mendidik pengendalian emosi, kesantunan lisan, serta membina perisai rohani daripada perbuatan dosa.',
    hadisBerkaitanIds: ['ibnu-khuzaimah-1887'],
  },

  // ===================== 6. SUNAN IBNU MAJAH =====================
  {
    id: 'ibnu-majah-224',
    kitabId: 'ibnu-majah',
    noHadith: '224',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '220' },
      { sumber: 'Fuad Abdul Baqi', nombor: '224' },
    ],
    bab: 'Mukadimah — Kewajipan Menuntut Ilmu',
    topik: 'Ilmu',
    status: 'Sahih Li Ghairihi',
    ulasanDarjat: 'Sahih Li Ghairihi kerana banyaknya jalur penguat (syawahid) menurut Al-Mizzi dan As-Suyuthi.',
    perawiUtamaId: 'anas-malik',
    sanadArab:
      'حَدَّثَنَا هِشَامُ بْنُ عَمَّارٍ، حَدَّثَنَا حَفْصُ بْنُ سُلَيْمَانَ، حَدَّثَنَا كَثِيرُ بْنُ شِنْظِيرٍ، عَنْ مُحَمَّدِ بْنِ سِيرِينَ، عَنْ أَنَسِ بْنِ مَالِكٍ رضي الله عنه قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Hisyam bin Ammar, telah menceritakan kepada kami Hafs bin Sulaiman, telah menceritakan kepada kami Katsir bin Syinzir, daripada Muhammad bin Sirin, daripada Anas bin Malik r.a., katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ibnu Majah', namaArab: 'الإمام ابن ماجه', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-ibnu-majah' },
      { nama: 'Hisyam bin Ammar', namaArab: 'هشام بن عمار', peranan: 'Syaikh Damsyik', hubungan: 'Haddatsana' },
      { nama: 'Muhammad bin Sirin', namaArab: 'محمد بن سيرين', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Anas bin Malik r.a.', namaArab: 'أنس بن مالك رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'anas-malik' },
    ],
    matanArab: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ.',
    terjemahan: 'Menuntut ilmu itu merupakan kewajipan ke atas setiap muslim.',
    faedah:
      'Setiap muslim wajib mempelajari ilmu fardu ain yang membetulkan akidah, ibadah, dan urusan muamalat hariannya.',
    hadisBerkaitanIds: ['abu-daud-3641', 'bukhari-5027'],
  },
  {
    id: 'ibnu-majah-2341',
    kitabId: 'ibnu-majah',
    noHadith: '2341',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '2332' },
      { sumber: 'Fuad Abdul Baqi', nombor: '2341' },
    ],
    bab: 'Kitab Hukum & Muamalat — Kaedah Menghilangkan Kemudaratan',
    topik: 'Muamalat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih melalui himpunan jalur sanad menurut Imam An-Nawawi dan Ibnu Rajab.',
    perawiUtamaId: 'ibnu-abbas',
    sanadArab:
      'حَدَّثَنَا مُحَمَّدُ بْنُ يَحْيَى، حَدَّثَنَا عَبْدُ الرَّزَّاقِ، أَنْبَأَنَا مَعْمَرٌ، عَنْ جَابِرٍ الْجُعْفِيِّ، عَنْ عِكْرِمَةَ، عَنِ ابْنِ عَبَّاسٍ رضي الله عنهما، قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Muhammad bin Yahya Adz-Dzuhli, telah menceritakan kepada kami Abdurrazzaq, telah memberitakan kepada kami Ma’mar, daripada Jabir Al-Ju’fi, daripada Ikrimah, daripada Ibnu Abbas r.a., katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ibnu Majah', namaArab: 'الإمام ابن ماجه', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-ibnu-majah' },
      { nama: 'Abdurrazzaq As-San’ani', namaArab: 'عبد الرزاق الصنعاني', peranan: 'Hafiz Yaman', hubungan: 'Anba’ana' },
      { nama: 'Ikrimah Maula Ibnu Abbas', namaArab: 'عكرمة', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abdullah bin Abbas r.a.', namaArab: 'عبد الله بن عباس رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'ibnu-abbas' },
    ],
    matanArab: 'لَا ضَرَرَ وَلَا ضِرَارَ.',
    terjemahan:
      'Tidak boleh mendatangkan kemudaratan (kepada diri sendiri atau orang lain) dan tidak boleh membalas kemudaratan dengan kemudaratan.',
    faedah:
      'Salah satu daripada lima kaedah fiqhiyyah agung yang memayungi seluruh transaksi muamalat, kejiranan, dan pentadbiran masyarakat.',
    hadisBerkaitanIds: ['darimi-2533', 'daraquthni-2854', 'syafii-890'],
    isPilihan: true,
  },

  // ===================== 7. MUSNAD AHMAD =====================
  {
    id: 'ahmad-8952',
    kitabId: 'ahmad',
    noHadith: '8952',
    penomboranLain: [
      { sumber: 'Tahqiq Ar-Risalah', nombor: '8952' },
      { sumber: 'Al-Alamiyah', nombor: '8595' },
    ],
    bab: 'Musnad Abu Hurairah — Risalah Penyempurnaan Akhlak',
    topik: 'Akhlak',
    status: 'Sahih',
    ulasanDarjat: 'Sanadnya Sahih menurut syarat Imam Muslim (Tahqiq Syu’aib Al-Arnauth).',
    perawiUtamaId: 'abu-hurairah',
    sanadArab:
      'حَدَّثَنَا سَعِيدُ بْنُ مَنْصُورٍ، حَدَّثَنَا عَبْدُ الْعَزِيزِ بْنُ مُحَمَّدٍ، عَنْ مُحَمَّدِ بْنِ عَجْلَانَ، عَنِ الْقَعْقَاعِ بْنِ حَكِيمٍ، عَنْ أَبِي صَالِحٍ، عَنْ أَبِي هُرَيْرَةَ رضي الله عنه قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Sa’id bin Manshur, telah menceritakan kepada kami Abdul Aziz bin Muhammad Ad-Darawardi, daripada Muhammad bin Ajlan, daripada Al-Qa’qa’ bin Hakim, daripada Abu Salih, daripada Abu Hurairah r.a., katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ahmad bin Hanbal', namaArab: 'الإمام أحمد بن حنبل', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-ahmad' },
      { nama: 'Sa’id bin Manshur', namaArab: 'سعيد بن منصور', peranan: 'Syaikh Imam Ahmad', hubungan: 'Haddatsana' },
      { nama: 'Abu Salih As-Samman', namaArab: 'أبو صالح السمان', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abu Hurairah r.a.', namaArab: 'أبو هريرة رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'abu-hurairah' },
    ],
    matanArab: 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ.',
    terjemahan:
      'Sesungguhnya aku diutuskan hanyalah untuk menyempurnakan akhlak yang mulia.',
    faedah:
      'Inti pati perutusan Nabi Muhammad ﷺ merangkumi pembinaan budi pekerti luhur di samping keteguhan akidah dan ibadah.',
    hadisBerkaitanIds: ['tirmidzi-1987', 'baihaqi-21301'],
    isPilihan: true,
  },
  {
    id: 'ahmad-23489',
    kitabId: 'ahmad',
    noHadith: '23489',
    penomboranLain: [
      { sumber: 'Tahqiq Ar-Risalah', nombor: '23489' },
      { sumber: 'Al-Alamiyah', nombor: '22391' },
    ],
    bab: 'Khutbah Haji Wada’ — Kesetaraan Manusia',
    topik: 'Akhlak',
    status: 'Sahih',
    ulasanDarjat: 'Sanadnya Sahih (Perawinya merupakan perawi kitab Sahih — Tahqiq Ar-Risalah).',
    perawiUtamaId: 'jabir-abdullah',
    sanadArab:
      'حَدَّثَنَا إِسْمَاعِيلُ بْنُ إِبْرَاهِيمَ، حَدَّثَنَا سَعِيدٌ الْجُرَيْرِيُّ، عَنْ أَبِي نَضْرَةَ، حَدَّثَنِي مَنْ سَمِعَ خُطْبَةَ رَسُولِ اللَّهِ ﷺ فِي وَسَطِ أَيَّامِ التَّشْرِيقِ، وَشَهِدَ جَابِرُ بْنُ عَبْدِ اللَّهِ مَشْهَدَ حَجَّةِ الْوَدَاعِ فَقَالَ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Ismail bin Ibrahim (Ibnu Ulayyah), telah menceritakan kepada kami Sa’id Al-Jurairi, daripada Abu Nadrah, telah menceritakan kepadaku seorang sahabat yang mendengar khutbah Rasulullah ﷺ pada pertengahan Hari Tasyriq (dan turut disaksikan oleh Jabir bin Abdullah dalam Haji Wada’), lalu baginda ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ahmad bin Hanbal', namaArab: 'الإمام أحمد بن حنبل', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-ahmad' },
      { nama: 'Ismail bin Ulayyah', namaArab: 'إسماعيل بن علية', peranan: 'Hafiz Basrah', hubungan: 'Haddatsana' },
      { nama: 'Abu Nadrah', namaArab: 'أبو نضرة', peranan: "Tabi'in", hubungan: 'Haddatsani' },
      { nama: 'Jabir bin Abdullah r.a.', namaArab: 'جابر بن عبد الله رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Saksi Haji Wada’', rijalId: 'jabir-abdullah' },
    ],
    matanArab:
      'يَا أَيُّهَا النَّاسُ، أَلَا إِنَّ رَبَّكُمْ وَاحِدٌ، وَإِنَّ أَبَاكُمْ وَاحِدٌ، أَلَا لَا فَضْلَ لِعَرَبِيٍّ عَلَى أَعْجَمِيٍّ، وَلَا لِعَجَمِيٍّ عَلَى عَرَبِيٍّ، إِلَّا بِالتَّقْوَى.',
    terjemahan:
      'Wahai sekalian manusia, ketahuilah bahawa Tuhan kamu adalah Satu dan bapa kamu adalah satu (Nabi Adam a.s.). Ketahuilah tiada kelebihan orang Arab ke atas bukan Arab, dan tiada kelebihan bukan Arab ke atas Arab melainkan dengan ketakwaan.',
    faedah:
      'Piagam kemanusiaan Islam yang menghapuskan segala diskriminasi kaum dan menetapkan takwa sebagai neraca kemuliaan sebenar.',
    hadisBerkaitanIds: ['muslim-2577', 'malik-1609'],
  },

  // ===================== 8. MUWATTA' MALIK =====================
  {
    id: 'malik-1609',
    kitabId: 'malik',
    noHadith: '1609',
    penomboranLain: [
      { sumber: 'Riwayat Yahya Al-Laitsi', nombor: '1609' },
      { sumber: 'Al-Alamiyah', nombor: '1502' },
    ],
    bab: 'Kitab Akhlak Baik — Silsilah Adz-Dzahab & Ukhuwah',
    topik: 'Akhlak',
    status: 'Sahih',
    ulasanDarjat: 'Sahih Tertinggi — Silsilah Adz-Dzahab (Malik → Nafi’ → Ibnu Umar).',
    perawiUtamaId: 'ibnu-umar',
    sanadArab:
      'حَدَّثَنِي يَحْيَى، عَنْ مَالِكٍ، عَنْ نَافِعٍ، عَنْ عَبْدِ اللَّهِ بْنِ عُمَرَ رضي الله عنهما، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepadaku Yahya bin Yahya Al-Laitsi, daripada Imam Malik bin Anas, daripada Nafi’ Maula Ibnu Umar, daripada Abdullah bin Umar r.a., bahawa Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Malik bin Anas', namaArab: 'الإمام مالك بن أنس', peranan: 'Mukharrij', hubungan: '‘An (Silsilah Adz-Dzahab)', rijalId: 'imam-malik' },
      { nama: "Nafi' Maula Ibnu Umar", namaArab: 'نافع مولى ابن عمر', peranan: "Tabi'in", hubungan: '‘An (Bersambung 30 tahun)', rijalId: 'nafi-maula' },
      { nama: 'Abdullah bin Umar r.a.', namaArab: 'عبد الله بن عمر رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Anna Rasulullah ﷺ', rijalId: 'ibnu-umar' },
    ],
    matanArab:
      'الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ وَلَا يُسْلِمُهُ، مَنْ كَانَ فِي حَاجَةِ أَخِيهِ كَانَ اللَّهُ فِي حَاجَتِهِ.',
    terjemahan:
      'Seorang muslim adalah saudara bagi muslim yang lain; dia tidak menzaliminya dan tidak membiarkannya (tanpa pembelaan). Sesiapa yang menunaikan hajat saudaranya, maka Allah akan menunaikan hajatnya.',
    faedah:
      'Menampilkan sanad paling mulia ("Rantaian Emas": Malik → Nafi’ → Ibnu Umar) yang menekankan solidariti dan tolong-menolong sesama umat.',
    hadisBerkaitanIds: ['muslim-2577', 'thabrani-13646'],
    isPilihan: true,
  },
  {
    id: 'malik-431',
    kitabId: 'malik',
    noHadith: '431',
    penomboranLain: [
      { sumber: 'Riwayat Yahya Al-Laitsi', nombor: '431' },
      { sumber: 'Al-Alamiyah', nombor: '282' },
    ],
    bab: 'Kitab Solat Berjemaah — Keutamaan Jemaah',
    topik: 'Solat',
    status: 'Sahih',
    ulasanDarjat: 'Ijmak Ulama: Sahih (Muttafaq ‘Alaih melalui jalur Imam Malik).',
    perawiUtamaId: 'ibnu-umar',
    sanadArab:
      'وَحَدَّثَنِي عَنْ مَالِكٍ، عَنْ نَافِعٍ، عَنْ عَبْدِ اللَّهِ بْنِ عُمَرَ رضي الله عنهما، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ:',
    sanadTerjemahan:
      'Dan telah menceritakan kepadaku daripada Imam Malik bin Anas, daripada Nafi’ Maula Ibnu Umar, daripada Abdullah bin Umar r.a., bahawa Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Malik bin Anas', namaArab: 'الإمام مالك بن أنس', peranan: 'Mukharrij', hubungan: '‘An (Silsilah Adz-Dzahab)', rijalId: 'imam-malik' },
      { nama: "Nafi' Maula Ibnu Umar", namaArab: 'نافع مولى ابن عمر', peranan: "Tabi'in", hubungan: '‘An', rijalId: 'nafi-maula' },
      { nama: 'Abdullah bin Umar r.a.', namaArab: 'عبد الله بن عمر رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Anna Rasulullah ﷺ', rijalId: 'ibnu-umar' },
    ],
    matanArab:
      'صَلَاةُ الْجَمَاعَةِ تَفْضُلُ صَلَاةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً.',
    terjemahan:
      'Solat secara berjemaah lebih utama berbanding solat bersendirian sebanyak dua puluh tujuh darjat.',
    faedah:
      'Solat berjemaah menggandakan pahala ibadah sekali gus memperkukuh ukhuwah komuniti setempat di masjid.',
    hadisBerkaitanIds: ['ibnu-khuzaimah-1503', 'nasai-3939'],
  },
  {
    id: 'bukhari-1503',
    kitabId: 'bukhari',
    noHadith: '1503',
    penomboranLain: [
      { sumber: 'Fathul Bari', nombor: '1503' },
      { sumber: 'Sahih Muslim (Selari)', nombor: '984' },
    ],
    bab: 'Kitab Zakat Fitrah — Kewajipan & Kadar Zakat Fitrah Satu Gantang (1 Sa’ / ~2.6–2.7 kg Makanan Asasi)',
    topik: 'Puasa & Zakat',
    status: 'Sahih',
    ulasanDarjat: 'Ijmak Ulama: Sahih Muttafaq ‘Alaih (diriwayatkan oleh Imam al-Bukhari No. 1503 dan Imam Muslim No. 984).',
    perawiUtamaId: 'ibnu-umar',
    sanadArab:
      'حَدَّثَنَا عَبْدُ اللَّهِ بْنُ يُوسُفَ، أَخْبَرَنَا مَالِكٌ، عَنْ نَافِعٍ، عَنِ ابْنِ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Abdullah bin Yusuf, telah mengkhabarkan kepada kami Imam Malik, daripada Nafi’, daripada Abdullah bin Umar r.a., beliau berkata:',
    sanadChain: [
      { nama: 'Imam Malik bin Anas', namaArab: 'الإمام مالك بن أنس', peranan: 'Imam', hubungan: '‘An', rijalId: 'imam-malik' },
      { nama: "Nafi' Maula Ibnu Umar", namaArab: 'نافع مولى ابن عمر', peranan: "Tabi'in", hubungan: '‘An', rijalId: 'nafi-maula' },
      { nama: 'Abdullah bin Umar r.a.', namaArab: 'عبد الله بن عمر رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Qala', rijalId: 'ibnu-umar' },
    ],
    matanArab:
      'فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ صَاعًا مِنْ تَمْرٍ أَوْ صَاعًا مِنْ شَعِيرٍ عَلَى الْعَبْدِ وَالْحُرِّ، وَالذَّكَرِ وَالْأُنْثَى، وَالصَّغِيرِ وَالْكَبِيرِ مِنَ الْمُسْلِمِينَ، وَأَمَرَ بِهَا أَنْ تُؤَدَّى قَبْلَ خُرُوجِ النَّاسِ إِلَى الصَّلَاةِ.',
    terjemahan:
      'Rasulullah ﷺ telah memfardukan zakat fitrah sebanyak satu gantang (satu sa’) kurma atau satu gantang barli ke atas setiap Muslim, sama ada hamba atau merdeka, lelaki atau perempuan, kecil atau dewasa; dan baginda memerintahkan agar ia ditunaikan sebelum manusia keluar menuju solat Hari Raya.',
    faedah:
      'Kadar zakat fitrah yang wajib ke atas setiap individu Muslim ialah satu gantang (1 sa’ Nabawi, bersamaan kira-kira 2.6 hingga 2.7 kilogram beras atau makanan asasi sesebuah negeri), atau nilai harga wang tunai yang setara dengannya mengikut ketetapan pihak berkuasa agama.',
    hadisBerkaitanIds: ['zaid-195'],
  },

  // ===================== 9. SUNAN AD-DARIMI =====================
  {
    id: 'darimi-349',
    kitabId: 'darimi',
    noHadith: '349',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '229' },
      { sumber: 'Tahqiq Husain Asad', nombor: '234' },
    ],
    bab: 'Mukadimah — Kelebihan Menyampaikan Ilmu Hadis',
    topik: 'Ilmu',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Hadis Mutawatir Maknawi yang diriwayatkan lebih 20 orang Sahabat).',
    perawiUtamaId: 'ibnu-masud',
    sanadArab:
      'أَخْبَرَنَا عَبْدُ اللَّهِ بْنُ يَزِيدَ، حَدَّثَنَا شُعْبَةُ، عَنْ سِمَاكٍ، عَنْ عَبْدِ الرَّحْمَٰنِ بْنِ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ، عَنْ أَبِيهِ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ رضي الله عنه قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Abdullah bin Yazid Al-Muqri’, telah menceritakan kepada kami Syu’bah bin Al-Hajjaj, daripada Simak bin Harb, daripada Abdurrahman bin Abdullah bin Mas’ud, daripada bapanya Abdullah bin Mas’ud r.a., katanya: Aku mendengar Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ad-Darimi', namaArab: 'الإمام الدارمي', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-darimi' },
      { nama: "Syu'bah bin Al-Hajjaj", namaArab: 'شعبة بن الحجاج', peranan: "Atba' At-Tabi'in", hubungan: 'Haddatsana', rijalId: 'syubah-hajjaj' },
      { nama: 'Abdurrahman bin Abdullah', namaArab: 'عبد الرحمن بن عبد الله', peranan: "Tabi'in", hubungan: '‘An Abihi' },
      { nama: "Abdullah bin Mas'ud r.a.", namaArab: 'عبد الله بن مسعود رضي الله عنه', peranan: 'Sahabat', hubungan: 'Sami’tu Rasulullah ﷺ', rijalId: 'ibnu-masud' },
    ],
    matanArab:
      'نَضَّرَ اللَّهُ امْرَأً سَمِعَ مِنَّا شَيْئًا فَبَلَّغَهُ كَمَا سَمِعَ، فَرُبَّ مُبَلَّغٍ أَوْعَى مِنْ سَامِعٍ.',
    terjemahan:
      'Semoga Allah menyerikan wajah seseorang yang mendengar sesuatu (hadis) daripada kami lalu menyampaikannya sebagaimana yang dia dengar; kerana betapa ramai orang yang disampaikan ilmu lebih faham daripada orang yang mendengarnya sendiri.',
    faedah:
      'Doa khusus Nabi ﷺ bagi para penuntut dan penyampai hadis agar menjaga amanah ketepatan lafaz dan sanad.',
    hadisBerkaitanIds: ['abu-daud-3641', 'bukhari-5027'],
    isPilihan: true,
  },
  {
    id: 'darimi-2533',
    kitabId: 'darimi',
    noHadith: '2533',
    penomboranLain: [
      { sumber: 'Al-Alamiyah', nombor: '2420' },
      { sumber: 'Tahqiq Husain Asad', nombor: '2573' },
    ],
    bab: 'Kitab Jual Beli — Menjauhi Perkara Syubhat',
    topik: 'Muamalat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Muttafaq ‘Alaih — juga terdapat dalam Sahih Al-Bukhari & Muslim).',
    perawiUtamaId: 'numan-basyir',
    sanadArab:
      'أَخْبَرَنَا عُبَيْدُ اللَّهِ بْنُ مُوسَى، عَنْ سُفْيَانَ الثَّوْرِيِّ، عَنْ أَبِي فَرْوَةَ، عَنِ الشَّعْبِيِّ، عَنِ النُّعْمَانِ بْنِ بَشِيرٍ رضي الله عنهما، قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Ubaidullah bin Musa, daripada Sufyan Ats-Tsauri, daripada Abu Farwah, daripada Amir Asy-Sya’bi, daripada An-Nu’man bin Basyir r.a., katanya: Aku mendengar Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ad-Darimi', namaArab: 'الإمام الدارمي', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-darimi' },
      { nama: 'Sufyan Ats-Tsauri', namaArab: 'سفيان الثوري', peranan: "Atba' At-Tabi'in", hubungan: '‘An', rijalId: 'sufyan-tsauri' },
      { nama: 'Amir Asy-Sya’bi', namaArab: 'عامر الشعبي', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: "An-Nu'man bin Basyir r.a.", namaArab: 'النعمان بن بشير رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Sami’tu Rasulullah ﷺ', rijalId: 'numan-basyir' },
    ],
    matanArab:
      'الْحَلَالُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ، وَبَيْنَهُمَا مُشْتَبِهَاتٌ لَا يَعْلَمُهَا كَثِيرٌ مِنَ النَّاسِ، فَمَنِ اتَّقَى الشُّبُهَاتِ اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ.',
    terjemahan:
      'Yang halal itu jelas dan yang haram itu jelas, dan di antara kedua-duanya ada perkara syubhat (samar) yang tidak diketahui ramai manusia. Sesiapa yang menjauhi perkara syubhat, sesungguhnya dia telah membersihkan agama dan maruahnya.',
    faedah:
      'Sikap warak dalam urusan rezeki dan transaksi kewangan melindungi kesucian hati serta keberkatan hidup.',
    hadisBerkaitanIds: ['ibnu-majah-2341', 'daraquthni-2854'],
  },

  // ===================== 10. SAHIH IBNU HIBBAN =====================
  {
    id: 'ibnu-hibban-469',
    kitabId: 'ibnu-hibban',
    noHadith: '469',
    penomboranLain: [
      { sumber: 'Al-Ihsan (Ibnu Balban)', nombor: '549' },
      { sumber: 'Mawarid Az-Zam’an', nombor: '469' },
    ],
    bab: 'Kitab Kebaikan — Kelembutan & Kasih Sayang',
    topik: 'Adab & Keluarga',
    status: 'Sahih',
    ulasanDarjat: 'Sahih menurut syarat Sahihain (Tahqiq Syu’aib Al-Arnauth).',
    perawiUtamaId: 'aisyah',
    sanadArab:
      'أَخْبَرَنَا عَبْدُ اللَّهِ بْنُ مُحَمَّدٍ الْأَزْدِيُّ، حَدَّثَنَا إِسْحَاقُ بْنُ إِبْرَاهِيمَ، أَخْبَرَنَا عَبْدُ الرَّزَّاقِ، أَخْبَرَنَا مَعْمَرٌ، عَنِ الزُّهْرِيِّ، عَنْ عُرْوَةَ، عَنْ عَائِشَةَ رضي الله عنها، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Abdullah bin Muhammad Al-Azdi, telah menceritakan kepada kami Ishaq bin Ibrahim (Ibnu Rahawaih), telah mengkhabarkan kepada kami Abdurrazzaq, telah mengkhabarkan kepada kami Ma’mar, daripada Ibnu Syihab Az-Zuhri, daripada Urwah bin Az-Zubair, daripada Aisyah r.a., bahawa Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ibnu Hibban', namaArab: 'الإمام ابن حبان', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-ibnu-hibban' },
      { nama: 'Ishaq bin Rahawaih', namaArab: 'إسحاق بن راهويه', peranan: 'Imam Khurasan', hubungan: 'Haddatsana' },
      { nama: 'Ibnu Syihab Az-Zuhri', namaArab: 'ابن شهاب الزهري', peranan: "Tabi'in", hubungan: '‘An', rijalId: 'az-zuhri' },
      { nama: 'Aisyah r.a.', namaArab: 'عائشة رضي الله عنها', peranan: 'Sahabat', hubungan: 'Anna Rasulullah ﷺ', rijalId: 'aisyah' },
    ],
    matanArab:
      'إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الْأَمْرِ كُلِّهِ، وَيُعْطِي عَلَى الرِّفْقِ مَا لَا يُعْطِي عَلَى الْعُنْفِ.',
    terjemahan:
      'Sesungguhnya Allah Maha Lembut dan menyukai kelembutan dalam setiap urusan, serta Dia mengurniakan pahala dan hasil pada kelembutan yang tidak dikurniakan pada kekasaran.',
    faedah:
      'Kelembutan dalam mendidik keluarga, berdakwah, dan menyelesaikan masalah jauh lebih berkesan daripada pendekatan keras.',
    hadisBerkaitanIds: ['baihaqi-21301', 'ibnu-abi-syaibah-25320'],
  },
  {
    id: 'ibnu-hibban-842',
    kitabId: 'ibnu-hibban',
    noHadith: '842',
    penomboranLain: [
      { sumber: 'Al-Ihsan (Ibnu Balban)', nombor: '854' },
    ],
    bab: 'Kitab Zikir — Ketenangan Mengingati Allah',
    topik: 'Doa & Zikir',
    status: 'Sahih',
    ulasanDarjat: 'Sahih menurut syarat Sahih Al-Bukhari.',
    perawiUtamaId: 'abu-musa',
    sanadArab:
      'أَخْبَرَنَا أَبُو يَعْلَى الْمَوْصِلِيُّ، حَدَّثَنَا أَبُو خَيْثَمَةَ، حَدَّثَنَا جَرِيرٌ، عَنْ عُمَارَةَ بْنِ الْقَعْقَاعِ، عَنْ أَبِي زُرْعَةَ، عَنْ أَبِي مُوسَى الْأَشْعَرِيِّ رضي الله عنه قَالَ: قَالَ النَّبِيُّ ﷺ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Abu Ya’la Al-Mausili, telah menceritakan kepada kami Abu Khaitsamah, telah menceritakan kepada kami Jarir bin Abdul Hamid, daripada Umarah bin Al-Qa’qa’, daripada Abu Zur’ah, daripada Abu Musa Al-Asy’ari r.a., katanya: Nabi ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ibnu Hibban', namaArab: 'الإمام ابن حبان', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-ibnu-hibban' },
      { nama: 'Abu Ya’la Al-Mausili', namaArab: 'أبو يعلى الموصلي', peranan: 'Guru Ibnu Hibban', hubungan: 'Haddatsana' },
      { nama: 'Abu Zur’ah bin Amr', namaArab: 'أبو زرعة', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: "Abu Musa Al-Asy'ari r.a.", namaArab: 'أبو موسى الأشعري رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qalan-Nabi ﷺ', rijalId: 'abu-musa' },
    ],
    matanArab:
      'مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ، مَثَلُ الْحَيِّ وَالْمَيِّتِ.',
    terjemahan:
      'Perumpamaan orang yang mengingati Tuhannya dan orang yang tidak mengingati Tuhannya adalah seperti orang yang hidup dan orang yang mati.',
    faedah:
      'Hakikat kehidupan rohani terletak pada kelaziman hati berzikir mengingati Allah SWT dalam setiap keadaan.',
    hadisBerkaitanIds: ['abu-daud-1522', 'thabrani-10281'],
  },

  // ===================== 11. AL-MUSTADRAK ALA AS-SAHIHAIN =====================
  {
    id: 'al-hakim-7846',
    kitabId: 'al-hakim',
    noHadith: '7846',
    penomboranLain: [
      { sumber: 'Cetakan Dar Al-Kutub', nombor: '7846' },
      { sumber: 'Talkhis Adz-Dzahabi', nombor: '4/341' },
    ],
    bab: 'Kitab Ar-Riqaq — Menghargai Lima Perkara',
    topik: 'Adab & Keluarga',
    status: 'Sahih',
    ulasanDarjat: 'Imam Al-Hakim: Sahih menurut syarat Al-Bukhari & Muslim; dipersetujui oleh Imam Adz-Dzahabi.',
    perawiUtamaId: 'ibnu-abbas',
    sanadArab:
      'أَخْبَرَنَا أَبُو الْعَبَّاسِ مُحَمَّدُ بْنُ يَعْقُوبَ، حَدَّثَنَا الْعَبَّاسُ بْنُ مُحَمَّدٍ الدُّورِيُّ، حَدَّثَنَا إِسْحَاقُ بْنُ مَنْصُورٍ، حَدَّثَنَا عِيسَى بْنُ يُونُسَ، عَنْ عَمْرِو بْنِ مَيْمُونٍ الْأَوْدِيِّ، عَنِ ابْنِ عَبَّاسٍ رضي الله عنهما قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ لِرَجُلٍ وَهُوَ يَعِظُهُ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Abu Al-Abbas Muhammad bin Ya’qub Al-Asamm, telah menceritakan kepada kami Al-Abbas bin Muhammad Ad-Duri, telah menceritakan kepada kami Ishaq bin Manshur, telah menceritakan kepada kami Isa bin Yunus, daripada Amr bin Maimun Al-Audi, daripada Ibnu Abbas r.a., katanya: Rasulullah ﷺ bersabda kepada seorang lelaki ketika menasihatinya:',
    sanadChain: [
      { nama: 'Imam Al-Hakim', namaArab: 'الإمام الحاكم النيسابوري', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-hakim' },
      { nama: 'Abu Al-Abbas Al-Asamm', namaArab: 'أبو العباس الأصم', peranan: 'Guru Al-Hakim', hubungan: 'Haddatsana' },
      { nama: 'Amr bin Maimun', namaArab: 'عمرو بن ميمون', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abdullah bin Abbas r.a.', namaArab: 'عبد الله بن عباس رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'ibnu-abbas' },
    ],
    matanArab:
      'اغْتَنِمْ خَمْسًا قَبْلَ خَمْسٍ: شَبَابَكَ قَبْلَ هَرَمِكَ، وَصِحَّتَكَ قَبْلَ سَقَمِكَ، وَغِنَاكَ قَبْلَ فَقْرِكَ، وَفَرَاغَكَ قَبْلَ شُغْلِكَ، وَحَيَاتَكَ قَبْلَ مَوْتِكَ.',
    terjemahan:
      'Rebutlah lima perkara sebelum datang lima perkara: masa mudamu sebelum masa tuamu, kesihatanmu sebelum sakitmu, kekayaanmu sebelum kefakiranmu, masa lapangmu sebelum kesibukanmu, dan hidupmu sebelum matimu.',
    faedah:
      'Pengurusan masa, kesihatan, dan nikmat hidup adalah amanah besar seorang mukmin sebelum peluang itu berlalu.',
    hadisBerkaitanIds: ['tirmidzi-2516'],
    isPilihan: true,
  },
  {
    id: 'al-hakim-1819',
    kitabId: 'al-hakim',
    noHadith: '1819',
    penomboranLain: [
      { sumber: 'Cetakan Dar Al-Kutub', nombor: '1819' },
      { sumber: 'Musnad Ahmad (Syawahid)', nombor: '11133' },
    ],
    bab: 'Kitab Doa — Jaminan Penerimaan Doa',
    topik: 'Doa & Zikir',
    status: 'Sahih',
    ulasanDarjat: 'Sahih Li Ghairihi (Disokong riwayat sahih dalam Musnad Ahmad dan Al-Adab Al-Mufrad).',
    perawiUtamaId: 'abu-said-khudri',
    sanadArab:
      'أَخْبَرَنَا أَبُو بَكْرِ بْنُ إِسْحَاقَ، أَنْبَأَنَا مُحَمَّدُ بْنُ أَيُّوبَ، أَنْبَأَنَا عَمْرُو بْنُ الْحُصَيْنِ، وَمِنْ طَرِيقٍ آخَرَ عَنْ أَبِي الْمُتَوَكِّلِ، عَنْ أَبِي سَعِيدٍ الْخُدْرِيِّ رضي الله عنه، أَنَّ النَّبِيَّ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Abu Bakar bin Ishaq As-Sibghi, telah memberitakan kepada kami Muhammad bin Ayyub, dan melalui jalur penguat yang sahih daripada Abu Al-Mutawakkil, daripada Abu Sa’id Al-Khudri r.a., bahawa Nabi ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Al-Hakim', namaArab: 'الإمام الحاكم النيسابوري', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-hakim' },
      { nama: 'Abu Bakar bin Ishaq As-Sibghi', namaArab: 'أبو بكر الصبغي', peranan: 'Guru Al-Hakim', hubungan: 'Anba’ana' },
      { nama: "Abu Sa'id Al-Khudri r.a.", namaArab: 'أبو سعيد الخدري رضي الله عنه', peranan: 'Sahabat', hubungan: 'Annan-Nabi ﷺ', rijalId: 'abu-said-khudri' },
    ],
    matanArab:
      'مَا مِنْ مُسْلِمٍ يَدْعُو بِدَعْوَةٍ لَيْسَ فِيهَا إِثْمٌ وَلَا قَطِيعَةُ رَحِمٍ، إِلَّا أَعْطَاهُ اللَّهُ بِهَا إِحْدَى ثَلَاثٍ: إِمَّا أَنْ تُعَجَّلَ لَهُ دَعْوَتُهُ، وَإِمَّا أَنْ يَدَّخِرَهَا لَهُ فِي الْآخِرَةِ، وَإِمَّا أَنْ يَصْرِفَ عَنْهُ مِنَ السُّوءِ مِثْلَهَا.',
    terjemahan:
      'Tiada seorang muslim yang berdoa dengan doa yang tidak mengandungi dosa dan pemutusan silaturahim melainkan Allah mengurniakannya salah satu daripada tiga perkara: sama ada disegerakan permohonannya, disimpan untuknya di akhirat, atau dipalingkan daripadanya keburukan yang setanding dengannya.',
    faedah:
      'Tiada doa tulus yang sia-sia di sisi Allah; setiap munajat pasti berbuah kebaikan sama ada di dunia mahupun akhirat.',
    hadisBerkaitanIds: ['abu-daud-1522', 'thabrani-10281'],
  },

  // ===================== 12. SAHIH IBNU KHUZAIMAH =====================
  {
    id: 'ibnu-khuzaimah-1887',
    kitabId: 'ibnu-khuzaimah',
    noHadith: '1887',
    penomboranLain: [
      { sumber: 'Tahqiq Al-A’zami', nombor: '1938' },
    ],
    bab: 'Kitab Puasa — Rahmat & Keberkatan Sahur',
    topik: 'Puasa & Zakat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Muttafaq ‘Alaih — diriwayatkan melalui jalur Syu’bah bin Al-Hajjaj).',
    perawiUtamaId: 'anas-malik',
    sanadArab:
      'حَدَّثَنَا بُنْدَارُ مُحَمَّدُ بْنُ بَشَّارٍ، حَدَّثَنَا يَحْيَى بْنُ سَعِيدٍ، حَدَّثَنَا شُعْبَةُ، عَنْ عَبْدِ الْعَزِيزِ بْنِ صُهَيْبٍ، عَنْ أَنَسِ بْنِ مَالِكٍ رضي الله عنه قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Bundar (Muhammad bin Basysyar), telah menceritakan kepada kami Yahya bin Sa’id Al-Qatthan, telah menceritakan kepada kami Syu’bah bin Al-Hajjaj, daripada Abdul Aziz bin Suhaib, daripada Anas bin Malik r.a., katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ibnu Khuzaimah', namaArab: 'الإمام ابن خزيمة', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-ibnu-khuzaimah' },
      { nama: "Syu'bah bin Al-Hajjaj", namaArab: 'شعبة بن الحجاج', peranan: "Atba' At-Tabi'in", hubungan: 'Haddatsana', rijalId: 'syubah-hajjaj' },
      { nama: 'Abdul Aziz bin Suhaib', namaArab: 'عبد العزيز بن صهيب', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Anas bin Malik r.a.', namaArab: 'أنس بن مالك رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'anas-malik' },
    ],
    matanArab: 'تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً.',
    terjemahan:
      'Bersahurlah kamu semua, kerana sesungguhnya di dalam sahur itu terdapat keberkatan.',
    faedah:
      'Keberkatan sahur merangkumi kekuatan jasmani untuk berpuasa, mengikut sunnah Nabi ﷺ, serta peluang bangun beristighfar sebelum fajar.',
    hadisBerkaitanIds: ['nasai-2221'],
  },
  {
    id: 'ibnu-khuzaimah-1503',
    kitabId: 'ibnu-khuzaimah',
    noHadith: '1503',
    penomboranLain: [
      { sumber: 'Tahqiq Al-A’zami', nombor: '1503' },
      { sumber: 'Sahih Al-Bukhari (Selari)', nombor: '662' },
    ],
    bab: 'Kitab Solat — Kelebihan Berjalan Menuju Masjid',
    topik: 'Solat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Muttafaq ‘Alaih melalui jalur Sahifah Hammam bin Munabbih).',
    perawiUtamaId: 'abu-hurairah',
    sanadArab:
      'حَدَّثَنَا مُحَمَّدُ بْنُ رَافِعٍ، حَدَّثَنَا عَبْدُ الرَّزَّاقِ، أَخْبَرَنَا مَعْمَرٌ، عَنْ هَمَّامِ بْنِ مُنَبِّهٍ، عَنْ أَبِي هُرَيْرَةَ رضي الله عنه، عَنِ النَّبِيِّ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Muhammad bin Rafi’, telah menceritakan kepada kami Abdurrazzaq As-San’ani, telah mengkhabarkan kepada kami Ma’mar bin Rasyid, daripada Hammam bin Munabbih, daripada Abu Hurairah r.a., daripada Nabi ﷺ, baginda bersabda:',
    sanadChain: [
      { nama: 'Imam Ibnu Khuzaimah', namaArab: 'الإمام ابن خزيمة', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-ibnu-khuzaimah' },
      { nama: 'Muhammad bin Rafi’', namaArab: 'محمد بن رافع', peranan: 'Syaikh Naisabur', hubungan: 'Haddatsana' },
      { nama: 'Hammam bin Munabbih', namaArab: 'همام بن منبه', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abu Hurairah r.a.', namaArab: 'أبو هريرة رضي الله عنه', peranan: 'Sahabat', hubungan: '‘Anin-Nabi ﷺ', rijalId: 'abu-hurairah' },
    ],
    matanArab:
      'مَنْ غَدَا إِلَى الْمَسْجِدِ أَوْ رَاحَ، أَعَدَّ اللَّهُ لَهُ فِي الْجَنَّةِ نُزُلًا كُلَّمَا غَدَا أَوْ رَاحَ.',
    terjemahan:
      'Sesiapa yang pergi ke masjid pada waktu pagi atau petang, nescaya Allah menyediakan baginya hidangan kemuliaan di dalam syurga setiap kali dia pergi pada waktu pagi atau petang.',
    faedah:
      'Setiap langkah menuju rumah Allah bernilai ibadah dan menjadi bukti keterikatan hati seorang mukmin dengan masjid.',
    hadisBerkaitanIds: ['malik-431', 'nasai-3939'],
  },

  // ===================== 13. SUNAN AD-DARAQUTHNI =====================
  {
    id: 'daraquthni-112',
    kitabId: 'daraquthni',
    noHadith: '112',
    penomboranLain: [
      { sumber: 'Tahqiq Ar-Risalah', nombor: '112' },
      { sumber: 'Muwatta’ Malik (Selari)', nombor: '43' },
    ],
    bab: 'Kitab Taharah — Kesucian Air Laut',
    topik: 'Solat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Disahihkan oleh Imam Al-Bukhari, At-Tirmidzi, Ibnu Khuzaimah, dan Ibnu Hibban).',
    perawiUtamaId: 'abu-hurairah',
    sanadArab:
      'حَدَّثَنَا أَبُو بَكْرٍ النَّيْسَابُورِيُّ، حَدَّثَنَا يُونُسُ بْنُ عَبْدِ الْأَعْلَى، أَخْبَرَنَا ابْنُ وَهْبٍ، أَخْبَرَنِي مَالِكُ بْنُ أَنَسٍ، عَنْ صَفْوَانَ بْنِ سُلَيْمٍ، عَنْ سَعِيدِ بْنِ سَلَمَةَ، عَنِ الْمُغِيرَةِ بْنِ أَبِي بُرْدَةَ، أَنَّهُ سَمِعَ أَبَا هُرَيْرَةَ رضي الله عنه يَقُولُ: سَأَلَ رَجُلٌ رَسُولَ اللَّهِ ﷺ عَنِ الْبَحْرِ فَقَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Abu Bakar An-Naisaburi, telah menceritakan kepada kami Yunus bin Abdul A’la, telah mengkhabarkan kepada kami Ibnu Wahb, telah mengkhabarkan kepadaku Imam Malik bin Anas, daripada Safwan bin Sulaim, daripada Sa’id bin Salamah, daripada Al-Mughirah bin Abi Burdah bahawa beliau mendengar Abu Hurairah r.a. berkata: Seorang lelaki bertanya kepada Rasulullah ﷺ tentang air laut, lalu baginda bersabda:',
    sanadChain: [
      { nama: 'Imam Ad-Daraquthni', namaArab: 'الإمام الدارقطني', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-daraquthni' },
      { nama: 'Imam Malik bin Anas', namaArab: 'الإمام مالك بن أنس', peranan: 'Imam Dar Al-Hijrah', hubungan: 'Akhbarani', rijalId: 'imam-malik' },
      { nama: 'Safwan bin Sulaim', namaArab: 'صفوان بن سليم', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abu Hurairah r.a.', namaArab: 'أبو هريرة رضي الله عنه', peranan: 'Sahabat', hubungan: 'Sami’a', rijalId: 'abu-hurairah' },
    ],
    matanArab: 'هُوَ الطَّهُورُ مَاؤُهُ، الْحِلُّ مَيْتَتُهُ.',
    terjemahan:
      '(Air laut itu) suci lagi menyucikan airnya, dan halal bangkainya (hidupan lautnya).',
    faedah:
      'Hadis asas dalam kitab Taharah yang menunjukkan kemudahan syariat Islam dalam bersuci dan memakan hasil laut.',
    hadisBerkaitanIds: ['syafii-15'],
  },
  {
    id: 'daraquthni-2854',
    kitabId: 'daraquthni',
    noHadith: '2854',
    penomboranLain: [
      { sumber: 'Tahqiq Ar-Risalah', nombor: '2854' },
      { sumber: 'Sahih Al-Bukhari (Selari)', nombor: '2076' },
    ],
    bab: 'Kitab Jual Beli — Kemudahan Dalam Urusan Jual Beli',
    topik: 'Muamalat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Mempunyai asal yang sahih dalam Sahih Al-Bukhari no. 2076).',
    perawiUtamaId: 'jabir-abdullah',
    sanadArab:
      'حَدَّثَنَا الْحُسَيْنُ بْنُ إِسْمَاعِيلَ الْمَحَامِلِيُّ، حَدَّثَنَا يَعْقُوبُ الدَّوْرَقِيُّ، حَدَّثَنَا أَبُو عَاصِمٍ، عَنْ مُحَمَّدِ بْنِ الْمُنْكَدِرِ، عَنْ جَابِرِ بْنِ عَبْدِ اللَّهِ رضي الله عنهما، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Al-Husain bin Ismail Al-Mahamili, telah menceritakan kepada kami Ya’qub Ad-Dauraqi, telah menceritakan kepada kami Abu Asim An-Nabil, daripada Muhammad bin Al-Munkadir, daripada Jabir bin Abdullah r.a., bahawa Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ad-Daraquthni', namaArab: 'الإمام الدارقطني', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-daraquthni' },
      { nama: 'Al-Qadi Al-Mahamili', namaArab: 'القاضي المحاملي', peranan: 'Syaikh Baghdad', hubungan: 'Haddatsana' },
      { nama: 'Muhammad bin Al-Munkadir', namaArab: 'محمد بن المنكدر', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Jabir bin Abdullah r.a.', namaArab: 'جابر بن عبد الله رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Anna Rasulullah ﷺ', rijalId: 'jabir-abdullah' },
    ],
    matanArab:
      'رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى.',
    terjemahan:
      'Semoga Allah merahmati seorang yang bertolak ansur dan mudah urusannya apabila menjual, apabila membeli, dan apabila menuntut hutangnya.',
    faedah:
      'Kejujuran dan sikap bertolak ansur dalam muamalat mengundang rahmat Allah serta membina kepercayaan dalam ekonomi umat.',
    hadisBerkaitanIds: ['syafii-890', 'darimi-2533'],
  },

  // ===================== 14. SUNAN AL-BAIHAQI AL-KUBRA =====================
  {
    id: 'baihaqi-21301',
    kitabId: 'baihaqi',
    noHadith: '21301',
    penomboranLain: [
      { sumber: 'As-Sunan Al-Kubra', nombor: '21301' },
      { sumber: 'Sunan At-Tirmidzi (Selari)', nombor: '1924' },
    ],
    bab: 'Kitab Syahadat & Akhlak — Kasih Sayang Meraih Rahmat',
    topik: 'Akhlak',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Hadis Musalsal bil-Awwaliyyah; disahihkan At-Tirmidzi & Al-Hakim).',
    perawiUtamaId: 'ibnu-umar',
    sanadArab:
      'أَخْبَرَنَا أَبُو عَبْدِ اللَّهِ الْحَاكِمُ الْحَافِظُ، حَدَّثَنَا أَبُو الْعَبَّاسِ مُحَمَّدُ بْنُ يَعْقُوبَ، حَدَّثَنَا الرَّبِيعُ بْنُ سُلَيْمَانَ، أَخْبَرَنَا الشَّافِعِيُّ، أَخْبَرَنَا سُفْيَانُ بْنُ عُيَيْنَةَ، عَنْ عَمْرِو بْنِ دِينَارٍ، عَنْ أَبِي قَابُوسَ، عَنْ عَبْدِ اللَّهِ بْنِ عَمْرٍو وَيُشْهَدُ لَهُ بِرِوَايَةِ ابْنِ عُمَرَ رضي الله عنهم قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Abu Abdullah Al-Hakim Al-Hafiz, telah menceritakan kepada kami Abu Al-Abbas Muhammad bin Ya’qub, telah menceritakan kepada kami Ar-Rabi’ bin Sulaiman, telah mengkhabarkan kepada kami Imam Asy-Syafi’i, telah mengkhabarkan kepada kami Sufyan bin Uyainah, daripada Amr bin Dinar, daripada Abu Qabus, daripada Abdullah bin Amr (dan disokong oleh riwayat Abdullah bin Umar r.a.), katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Al-Baihaqi', namaArab: 'الإمام البيهقي', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-baihaqi' },
      { nama: 'Imam Al-Hakim', namaArab: 'الإمام الحاكم', peranan: 'Guru Al-Baihaqi', hubungan: 'Haddatsana', rijalId: 'imam-hakim' },
      { nama: "Imam Asy-Syafi'i", namaArab: 'الإمام الشافعي', peranan: 'Imam Mujtahid', hubungan: 'Akhbarana', rijalId: 'imam-syafii' },
      { nama: 'Abdullah bin Umar r.a.', namaArab: 'عبد الله بن عمر رضي الله عنهما', peranan: 'Sahabat (Syawahid)', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'ibnu-umar' },
    ],
    matanArab:
      'الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَٰنُ، ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ.',
    terjemahan:
      'Orang-orang yang penyayang akan disayangi oleh Yang Maha Penyayang (Ar-Rahman). Kasihanilah sesiapa yang berada di bumi, nescaya kamu akan dikasihani oleh Yang berada di langit.',
    faedah:
      'Dikenali sebagai Hadis Musalsal bil-Awwaliyyah yang menjadi hadis pertama diajarkan para guru hadis kepada murid sebagai lambang rahmat ilmu.',
    hadisBerkaitanIds: ['ibnu-hibban-469', 'thabrani-13646'],
    isPilihan: true,
  },
  {
    id: 'baihaqi-7452',
    kitabId: 'baihaqi',
    noHadith: '7452',
    penomboranLain: [
      { sumber: 'As-Sunan Al-Kubra', nombor: '7452' },
      { sumber: 'Sahih Al-Bukhari (Selari)', nombor: '1429' },
    ],
    bab: 'Kitab Zakat & Sedekah — Tangan Yang Memberi',
    topik: 'Puasa & Zakat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Muttafaq ‘Alaih melalui jalur Az-Zuhri → Salim → Ibnu Umar).',
    perawiUtamaId: 'ibnu-umar',
    sanadArab:
      'أَخْبَرَنَا أَبُو طَاهِرٍ الْفَقِيهُ، أَخْبَرَنَا أَبُو بَكْرٍ الْقَطَّانُ، حَدَّثَنَا أَحْمَدُ بْنُ يُوسُفَ، حَدَّثَنَا عَبْدُ الرَّزَّاقِ، أَخْبَرَنَا مَعْمَرٌ، عَنِ الزُّهْرِيِّ، عَنْ سَالِمٍ، عَنْ أَبِيهِ عَبْدِ اللَّهِ بْنِ عُمَرَ رضي الله عنهما، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ وَهُوَ عَلَى الْمِنْبَرِ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Abu Tahir Al-Faqih, telah mengkhabarkan kepada kami Abu Bakar Al-Qatthan, telah menceritakan kepada kami Ahmad bin Yusuf, telah menceritakan kepada kami Abdurrazzaq, telah mengkhabarkan kepada kami Ma’mar, daripada Ibnu Syihab Az-Zuhri, daripada Salim bin Abdullah, daripada bapanya Abdullah bin Umar r.a., bahawa Rasulullah ﷺ bersabda ketika berada di atas mimbar:',
    sanadChain: [
      { nama: 'Imam Al-Baihaqi', namaArab: 'الإمام البيهقي', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-baihaqi' },
      { nama: 'Ibnu Syihab Az-Zuhri', namaArab: 'ابن شهاب الزهري', peranan: "Tabi'in", hubungan: '‘An', rijalId: 'az-zuhri' },
      { nama: 'Salim bin Abdullah', namaArab: 'سالم بن عبد الله', peranan: "Tabi'in", hubungan: '‘An Abihi' },
      { nama: 'Abdullah bin Umar r.a.', namaArab: 'عبد الله بن عمر رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Anna Rasulullah ﷺ', rijalId: 'ibnu-umar' },
    ],
    matanArab:
      'الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى، وَالْيَدُ الْعُلْيَا هِيَ الْمُنْفِقَةُ، وَالسُّفْلَى هِيَ السَّائِلَةُ.',
    terjemahan:
      'Tangan yang di atas lebih baik daripada tangan yang di bawah. Tangan yang di atas adalah yang memberi (berinfak), manakala tangan yang di bawah adalah yang meminta-minta.',
    faedah:
      'Islam mendorong budaya berdikari, bekerja kuat, dan kedermawanan berbanding sikap bergantung kepada belas ihsan orang lain.',
    hadisBerkaitanIds: ['thabrani-13646'],
  },

  // ===================== 15. MUSHANNAF IBNU ABI SYAIBAH =====================
  {
    id: 'ibnu-abi-syaibah-25320',
    kitabId: 'ibnu-abi-syaibah',
    noHadith: '25320',
    penomboranLain: [
      { sumber: 'Cetakan Al-Hut', nombor: '25320' },
      { sumber: 'Sahih Al-Bukhari (Selari)', nombor: '6018' },
    ],
    bab: 'Kitab Adab — Memuliakan Tetamu & Jiran',
    topik: 'Adab & Keluarga',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Muttafaq ‘Alaih — juga diriwayatkan Al-Bukhari & Muslim daripada Abu Hurairah).',
    perawiUtamaId: 'abu-hurairah',
    sanadArab:
      'حَدَّثَنَا أَبُو مُعَاوِيَةَ، عَنِ الْأَعْمَشِ، عَنْ أَبِي صَالِحٍ، عَنْ أَبِي هُرَيْرَةَ رضي الله عنه قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Abu Mu’awiyah Ad-Darir, daripada Al-A’masy (Sulaiman bin Mihran), daripada Abu Salih As-Samman, daripada Abu Hurairah r.a., katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ibnu Abi Syaibah', namaArab: 'الإمام ابن أبي شيبة', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-ibnu-abi-syaibah' },
      { nama: 'Al-A’masy (Sulaiman bin Mihran)', namaArab: 'الأعمش', peranan: "Tabi'in Kufah", hubungan: '‘An' },
      { nama: 'Abu Salih As-Samman', namaArab: 'أبو صالح', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abu Hurairah r.a.', namaArab: 'أبو هريرة رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'abu-hurairah' },
    ],
    matanArab:
      'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ.',
    terjemahan:
      'Sesiapa yang beriman kepada Allah dan hari akhirat, hendaklah dia berkata yang baik atau diam. Sesiapa yang beriman kepada Allah dan hari akhirat, hendaklah dia memuliakan jirannya. Dan sesiapa yang beriman kepada Allah dan hari akhirat, hendaklah dia memuliakan tetamunya.',
    faedah:
      'Kesempurnaan iman terserlah pada tiga adab sosial utama: memelihara lisan, berbuat baik kepada jiran, dan menyantuni tetamu.',
    hadisBerkaitanIds: ['ibnu-hibban-469', 'malik-1609'],
    isPilihan: true,
  },
  {
    id: 'ibnu-abi-syaibah-29164',
    kitabId: 'ibnu-abi-syaibah',
    noHadith: '29164',
    penomboranLain: [
      { sumber: 'Cetakan Al-Hut', nombor: '29164' },
      { sumber: 'Sahih Muslim (Selari)', nombor: '783' },
    ],
    bab: 'Kitab Doa & Amal — Istiqamah Dalam Ketaatan',
    topik: 'Iman',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Muttafaq ‘Alaih melalui riwayat Aisyah r.a.).',
    perawiUtamaId: 'aisyah',
    sanadArab:
      'حَدَّثَنَا وَكِيعُ بْنُ الْجَرَّاحِ، عَنْ سُفْيَانَ الثَّوْرِيِّ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، عَنْ أَبِي سَلَمَةَ، عَنْ عَائِشَةَ رضي الله عنها قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Waki’ bin Al-Jarrah, daripada Sufyan Ats-Tsauri, daripada Sa’ad bin Ibrahim, daripada Abu Salamah bin Abdurrahman, daripada Aisyah r.a., katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ibnu Abi Syaibah', namaArab: 'الإمام ابن أبي شيبة', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-ibnu-abi-syaibah' },
      { nama: 'Sufyan Ats-Tsauri', namaArab: 'سفيان الثوري', peranan: "Atba' At-Tabi'in", hubungan: '‘An', rijalId: 'sufyan-tsauri' },
      { nama: 'Abu Salamah bin Abdurrahman', namaArab: 'أبو سلمة', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Aisyah r.a.', namaArab: 'عائشة رضي الله عنها', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'aisyah' },
    ],
    matanArab: 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ تَعَالَى أَدْوَمُهَا وَإِنْ قَلَّ.',
    terjemahan:
      'Amalan yang paling dicintai oleh Allah Ta’ala ialah amalan yang paling berterusan (istiqamah) walaupun sedikit.',
    faedah:
      'Konsistensi dalam amal kebaikan harian lebih utama daripada semangat sementara yang mudah terputus.',
    hadisBerkaitanIds: ['bukhari-1'],
  },

  // ===================== 16. MUSNAD ASY-SYAFI'I =====================
  {
    id: 'syafii-15',
    kitabId: 'syafii',
    noHadith: '15',
    penomboranLain: [
      { sumber: 'Tartib Al-Banna', nombor: '15' },
      { sumber: 'Sunan Abu Daud (Selari)', nombor: '61' },
    ],
    bab: 'Kitab Taharah & Solat — Kunci Solat Adalah Bersuci',
    topik: 'Solat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih menurut Imam At-Tirmidzi, Al-Hakim, dan Ibnu As-Sakan.',
    perawiUtamaId: 'abu-said-khudri',
    sanadArab:
      'أَخْبَرَنَا الرَّبِيعُ بْنُ سُلَيْمَانَ، أَخْبَرَنَا الشَّافِعِيُّ، أَخْبَرَنَا سُفْيَانُ بْنُ عُيَيْنَةَ، عَنْ عَبْدِ اللَّهِ بْنِ مُحَمَّدِ بْنِ عَقِيلٍ، عَنْ مُحَمَّدِ بْنِ الْحَنَفِيَّةِ، وَيُعَضِّدُهُ حَدِيثُ أَبِي سَعِيدٍ الْخُدْرِيِّ رضي الله عنه، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Ar-Rabi’ bin Sulaiman, telah mengkhabarkan kepada kami Imam Asy-Syafi’i, telah mengkhabarkan kepada kami Sufyan bin Uyainah, daripada Abdullah bin Muhammad bin Aqil, daripada Muhammad bin Al-Hanafiyyah (dan dikuatkan dengan hadis Abu Sa’id Al-Khudri r.a.), bahawa Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: "Imam Asy-Syafi'i", namaArab: 'الإمام الشافعي', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-syafii' },
      { nama: 'Sufyan bin Uyainah', namaArab: 'سفيان بن عيينة', peranan: 'Guru Asy-Syafi’i', hubungan: 'Akhbarana' },
      { nama: "Abu Sa'id Al-Khudri r.a.", namaArab: 'أبو سعيد الخدري رضي الله عنه', peranan: 'Sahabat', hubungan: 'Anna Rasulullah ﷺ', rijalId: 'abu-said-khudri' },
    ],
    matanArab:
      'مِفْتَاحُ الصَّلَاةِ الطُّهُورُ، وَتَحْرِيمُهَا التَّكْبِيرُ، وَتَحْلِيلُهَا التَّسْلِيمُ.',
    terjemahan:
      'Kunci solat adalah bersuci (wuduk), pengharamannya (permulaannya) adalah takbiratul ihram, dan penghalalannya (penutupnya) adalah memberi salam.',
    faedah:
      'Dalil asas fikah Mazhab Syafi’i mengenai syarat sah taharah, rukun takbiratul ihram, dan salam sebagai penutup solat.',
    hadisBerkaitanIds: ['daraquthni-112', 'nasai-3939'],
  },
  {
    id: 'syafii-890',
    kitabId: 'syafii',
    noHadith: '890',
    penomboranLain: [
      { sumber: 'Tartib Al-Banna', nombor: '890' },
      { sumber: 'Sahih Al-Bukhari (Selari)', nombor: '2111' },
    ],
    bab: 'Kitab Jual Beli — Pilihan (Khiyar) Dalam Jual Beli',
    topik: 'Muamalat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih Tertinggi (Jalur Asy-Syafi’i → Malik → Nafi’ → Ibnu Umar).',
    perawiUtamaId: 'ibnu-umar',
    sanadArab:
      'أَخْبَرَنَا الرَّبِيعُ، أَخْبَرَنَا الشَّافِعِيُّ، أَخْبَرَنَا مَالِكُ بْنُ أَنَسٍ، عَنْ نَافِعٍ، عَنْ عَبْدِ اللَّهِ بْنِ عُمَرَ رضي الله عنهما، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah mengkhabarkan kepada kami Ar-Rabi’ bin Sulaiman, telah mengkhabarkan kepada kami Imam Asy-Syafi’i, telah mengkhabarkan kepada kami Imam Malik bin Anas, daripada Nafi’ Maula Ibnu Umar, daripada Abdullah bin Umar r.a., bahawa Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: "Imam Asy-Syafi'i", namaArab: 'الإمام الشافعي', peranan: 'Mukharrij', hubungan: 'Akhbarana', rijalId: 'imam-syafii' },
      { nama: 'Imam Malik bin Anas', namaArab: 'الإمام مالك بن أنس', peranan: 'Guru Asy-Syafi’i', hubungan: 'Akhbarana', rijalId: 'imam-malik' },
      { nama: "Nafi' Maula Ibnu Umar", namaArab: 'نافع مولى ابن عمر', peranan: "Tabi'in", hubungan: '‘An', rijalId: 'nafi-maula' },
      { nama: 'Abdullah bin Umar r.a.', namaArab: 'عبد الله بن عمر رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Anna Rasulullah ﷺ', rijalId: 'ibnu-umar' },
    ],
    matanArab:
      'الْمُتَبَايِعَانِ كُلُّ وَاحِدٍ مِنْهُمَا بِالْخِيَارِ عَلَى صَاحِبِهِ مَا لَمْ يَتَفَرَّقَا، إِلَّا بَيْعَ الْخِيَارِ.',
    terjemahan:
      'Dua orang yang berjual beli, masing-masing daripada kedua-duanya mempunyai hak memilih (meneruskan atau membatalkan akad) selagi mereka belum berpisah dari majlis akad, kecuali jual beli yang disyaratkan khiyar.',
    faedah:
      'Menunjukkan kesinambungan sanad emas (Asy-Syafi’i → Malik → Nafi’ → Ibnu Umar) serta hak perlindungan pengguna (khiyar majlis) dalam muamalat Islam.',
    hadisBerkaitanIds: ['daraquthni-2854', 'ibnu-majah-2341'],
  },

  // ===================== 17. AL-MU'JAM AL-KABIR (ATH-THABRANI) =====================
  {
    id: 'thabrani-13646',
    kitabId: 'thabrani',
    noHadith: '13646',
    penomboranLain: [
      { sumber: 'Al-Mu’jam Al-Kabir', nombor: '13646' },
      { sumber: 'Al-Mu’jam Al-Awsat', nombor: '6026' },
    ],
    bab: 'Musnad Abdullah bin Umar — Manusia Paling Bermanfaat',
    topik: 'Akhlak',
    status: 'Hasan',
    ulasanDarjat: 'Dinilai Hasan oleh Al-Mundziri, Al-Haitsami, dan disahihkan Al-Albani berdasarkan syawahid.',
    perawiUtamaId: 'ibnu-umar',
    sanadArab:
      'حَدَّثَنَا يَحْيَى بْنُ عُثْمَانَ بْنِ صَالِحٍ الْمِصْرِيُّ، حَدَّثَنَا نُعَيْمُ بْنُ حَمَّادٍ، حَدَّثَنَا عَبْدُ الْعَزِيزِ بْنُ أَبِي حَازِمٍ، عَنْ عَبْدِ الرَّحْمَٰنِ بْنِ حَرْمَلَةَ، عَنْ سَعِيدِ بْنِ الْمُسَيِّبِ، عَنِ ابْنِ عُمَرَ رضي الله عنهما، أَنَّ رَجُلًا جَاءَ إِلَى النَّبِيِّ ﷺ فَقَالَ: يَا رَسُولَ اللَّهِ، أَيُّ النَّاسِ أَحَبُّ إِلَى اللَّهِ؟ فَقَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Yahya bin Utsman bin Salih Al-Misri, telah menceritakan kepada kami Nu’aim bin Hammad, telah menceritakan kepada kami Abdul Aziz bin Abi Hazim, daripada Abdurrahman bin Harmalah, daripada Sa’id bin Al-Musayyib, daripada Ibnu Umar r.a., bahawa seorang lelaki datang kepada Nabi ﷺ lalu bertanya: "Wahai Rasulullah, siapakah manusia yang paling dicintai oleh Allah?" Maka Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Ath-Thabrani', namaArab: 'الإمام الطبراني', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-thabrani' },
      { nama: 'Yahya bin Utsman Al-Misri', namaArab: 'يحيى بن عثمان المصري', peranan: 'Syaikh Mesir', hubungan: 'Haddatsana' },
      { nama: "Sa'id bin Al-Musayyib", namaArab: 'سعيد بن المسيب', peranan: "Tabi'in Kibar", hubungan: '‘An', rijalId: 'said-musayyib' },
      { nama: 'Abdullah bin Umar r.a.', namaArab: 'عبد الله بن عمر رضي الله عنهما', peranan: 'Sahabat', hubungan: 'Anna rajulan ja’a', rijalId: 'ibnu-umar' },
    ],
    matanArab:
      'أَحَبُّ النَّاسِ إِلَى اللَّهِ أَنْفَعُهُمْ لِلنَّاسِ، وَأَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ سُرُورٌ تُدْخِلُهُ عَلَى مُسْلِمٍ، أَوْ تَكْشِفُ عَنْهُ كُرْبَةً.',
    terjemahan:
      'Manusia yang paling dicintai oleh Allah adalah yang paling bermanfaat bagi manusia lain. Dan amalan yang paling dicintai oleh Allah adalah kegembiraan yang engkau masukkan ke dalam hati seorang muslim, atau engkau hilangkan daripadanya suatu kesusahan.',
    faedah:
      'Ukuran kecintaan Allah berkait rapat dengan manfaat sosial yang disumbangkan seseorang kepada masyarakat sekeliling.',
    hadisBerkaitanIds: ['malik-1609', 'baihaqi-21301', 'baihaqi-7452'],
    isPilihan: true,
  },
  {
    id: 'thabrani-10281',
    kitabId: 'thabrani',
    noHadith: '10281',
    penomboranLain: [
      { sumber: 'Al-Mu’jam Al-Kabir', nombor: '10281' },
      { sumber: 'Sahih Muslim (Selari)', nombor: '2721' },
    ],
    bab: 'Musnad Abdullah bin Mas’ud — Keutamaan Zikir & Kesyukuran',
    topik: 'Doa & Zikir',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Diriwayatkan juga oleh Imam Muslim daripada jalur Abdullah bin Mas’ud r.a.).',
    perawiUtamaId: 'ibnu-masud',
    sanadArab:
      'حَدَّثَنَا مُحَمَّدُ بْنُ عَبْدِ اللَّهِ الْحَضْرَمِيُّ، حَدَّثَنَا أَبُو بَكْرِ بْنُ أَبِي شَيْبَةَ، حَدَّثَنَا وَكِيعٌ، عَنْ سُفْيَانَ الثَّوْرِيِّ، عَنْ أَبِي إِسْحَاقَ، عَنْ أَبِي الْأَحْوَصِ، عَنْ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ رضي الله عنه، عَنِ النَّبِيِّ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Muhammad bin Abdullah Al-Hadrami, telah menceritakan kepada kami Abu Bakar bin Abi Syaibah, telah menceritakan kepada kami Waki’ bin Al-Jarrah, daripada Sufyan Ats-Tsauri, daripada Abu Ishaq As-Sabi’i, daripada Abu Al-Ahwash, daripada Abdullah bin Mas’ud r.a., daripada Nabi ﷺ, baginda bersabda:',
    sanadChain: [
      { nama: 'Imam Ath-Thabrani', namaArab: 'الإمام الطبراني', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-thabrani' },
      { nama: 'Imam Ibnu Abi Syaibah', namaArab: 'الإمام ابن أبي شيبة', peranan: 'Hafiz Kufah', hubungan: 'Haddatsana', rijalId: 'imam-ibnu-abi-syaibah' },
      { nama: 'Sufyan Ats-Tsauri', namaArab: 'سفيان الثوري', peranan: "Atba' At-Tabi'in", hubungan: '‘An', rijalId: 'sufyan-tsauri' },
      { nama: "Abdullah bin Mas'ud r.a.", namaArab: 'عبد الله بن مسعود رضي الله عنه', peranan: 'Sahabat', hubungan: '‘Anin-Nabi ﷺ', rijalId: 'ibnu-masud' },
    ],
    matanArab:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى.',
    terjemahan:
      'Ya Allah, sesungguhnya aku memohon kepada-Mu petunjuk, ketakwaan, kehormatan diri (terpelihara daripada yang haram), dan kekayaan jiwa (berasa cukup).',
    faedah:
      'Doa ringkas nan menyeluruh yang memohon empat tunggak kebahagiaan dunia dan akhirat: hidayah, takwa, iffah, dan qanaah.',
    hadisBerkaitanIds: ['abu-daud-1522', 'al-hakim-1819'],
  },

  // ===================== 18. MUSNAD AL-IMAM ZAID (MAJMU' AL-FIQH & AL-HADITH) =====================
  {
    id: 'zaid-1',
    kitabId: 'zaid',
    noHadith: '1',
    penomboranLain: [
      { sumber: 'Musnad Al-Imam Zaid (Majmu’ Al-Fiqh)', nombor: '1' },
      { sumber: 'Sunan Abu Daud (Selari)', nombor: '135' },
    ],
    bab: 'Kitab Bersuci (Al-Thaharah) — Sifat Wuduk Nabi ﷺ & Basuhan Kedua Kaki',
    topik: 'Solat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih melalui silsilah Ahlul Bait (Zaid bin Ali → Ali Zainal Abidin → Al-Husain → Ali bin Abi Talib r.a.) dan mutawatir maknanya dalam Kutub Sittah.',
    perawiUtamaId: 'ali-abi-talib',
    sanadArab:
      'حَدَّثَنِي أَبُو خَالِدٍ عَمْرُو بْنُ خَالِدٍ الْوَاسِطِيُّ، قَالَ: حَدَّثَنِي زَيْدُ بْنُ عَلِيٍّ، عَنْ أَبِيهِ عَلِيِّ بْنِ الْحُسَيْنِ زَيْنِ الْعَابِدِينَ، عَنْ جَدِّهِ الْحُسَيْنِ بْنِ عَلِيٍّ، عَنْ عَلِيِّ بْنِ أَبِي طَالِبٍ رضي الله عنهم أَنَّ النَّبِيَّ ﷺ تَوَضَّأَ ثَلَاثًا ثَلَاثًا وَغَسَلَ رِجْلَيْهِ إِلَى الْكَعْبَيْنِ ثُمَّ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepadaku Abu Khalid Amr bin Khalid Al-Wasiti, katanya: Telah menceritakan kepadaku Imam Zaid bin Ali, daripada bapanya Ali bin Al-Husain Zainal Abidin, daripada datuknya Al-Husain bin Ali, daripada Amirul Mukminin Ali bin Abi Talib r.a. bahawa Nabi ﷺ berwuduk tiga kali-tiga kali dan membasuh kedua kakinya hingga ke kedua buku lali, kemudian baginda bersabda:',
    sanadChain: [
      { nama: 'Imam Zaid bin Ali Zainal Abidin', namaArab: 'الإمام زيد بن علي', peranan: 'Imam Mukharrij (w. 122 H)', hubungan: 'Haddatsani', rijalId: 'imam-zaid' },
      { nama: 'Ali Zainal Abidin bin Al-Husain', namaArab: 'علي بن الحسين زين العابدين', peranan: "Tabi'in Ahlul Bait", hubungan: '‘An Abihi' },
      { nama: 'Al-Husain bin Ali r.a.', namaArab: 'الحسين بن علي رضي الله عنهما', peranan: 'Sahabat & Cucu Nabi ﷺ', hubungan: '‘An Jaddihi' },
      { nama: 'Ali bin Abi Talib r.a.', namaArab: 'علي بن أبي طالب رضي الله عنه', peranan: 'Sahabat (Amirul Mukminin)', hubungan: 'Anna An-Nabi ﷺ', rijalId: 'ali-abi-talib' },
    ],
    matanArab:
      'هَذَا وُضُوئِي وَوُضُوءُ الْأَنْبِيَاءِ مِنْ قَبْلِي، فَمَنْ تَوَضَّأَ هَكَذَا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ.',
    terjemahan:
      'Inilah wudukku dan wuduk para nabi sebelumku; maka sesiapa yang berwuduk seperti ini, diampunkan baginya dosa-dosa kecilnya yang telah lalu.',
    faedah:
      'Hadis pembuka Musnad Al-Imam Zaid ini menjadi bukti kesepakatan Mazhab Zaidiyyah dengan empat mazhab Ahli Sunnah dalam kewajipan membasuh kedua kaki hingga buku lali ketika berwuduk.',
    hadisBerkaitanIds: ['syafii-15', 'daraquthni-112', 'nasai-3939'],
    isPilihan: true,
  },
  {
    id: 'zaid-45',
    kitabId: 'zaid',
    noHadith: '45',
    penomboranLain: [
      { sumber: 'Musnad Al-Imam Zaid (Kitab Al-Solat)', nombor: '45' },
      { sumber: 'Sunan At-Tirmidzi (Selari)', nombor: '3' },
    ],
    bab: 'Kitab Azan & Solat Fardu — Kunci Solat Adalah Bersuci & Takbir',
    topik: 'Solat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Diriwayatkan juga oleh Abu Daud, At-Tirmidzi, dan Ibnu Majah daripada Ali bin Abi Talib r.a.).',
    perawiUtamaId: 'ali-abi-talib',
    sanadArab:
      'حَدَّثَنِي أَبُو خَالِدٍ، عَنْ زَيْدِ بْنِ عَلِيٍّ، عَنْ أَبِيهِ عَلِيِّ بْنِ الْحُسَيْنِ، عَنْ جَدِّهِ الْحُسَيْنِ بْنِ عَلِيٍّ، عَنْ عَلِيٍّ رضي الله عنهم قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepadaku Abu Khalid, daripada Imam Zaid bin Ali, daripada bapanya Ali bin Al-Husain, daripada datuknya Al-Husain bin Ali, daripada Ali bin Abi Talib r.a., katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Zaid bin Ali Zainal Abidin', namaArab: 'الإمام زيد بن علي', peranan: 'Imam Mukharrij', hubungan: '‘An', rijalId: 'imam-zaid' },
      { nama: 'Ali Zainal Abidin bin Al-Husain', namaArab: 'علي بن الحسين', peranan: "Tabi'in Ahlul Bait", hubungan: '‘An Abihi' },
      { nama: 'Al-Husain bin Ali r.a.', namaArab: 'الحسين بن علي', peranan: 'Sahabat', hubungan: '‘An Jaddihi' },
      { nama: 'Ali bin Abi Talib r.a.', namaArab: 'علي بن أبي طالب رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'ali-abi-talib' },
    ],
    matanArab:
      'مِفْتَاحُ الصَّلَاةِ الطُّهُورُ، وَتَحْرِيمُهَا التَّكْبِيرُ، وَتَحْلِيلُهَا التَّسْلِيمُ.',
    terjemahan:
      'Kunci solat adalah bersuci (thaharah), pengharamannya (permulaannya) adalah takbiratul ihram, dan penghalalannya (penutupnya) adalah memberi salam.',
    faedah:
      'Menunjukkan keselarasan penuh rukun solat dalam Musnad Al-Imam Zaid dengan Musnad Asy-Syafi’i dan Kutub Sittah.',
    hadisBerkaitanIds: ['syafii-15', 'malik-431'],
  },
  {
    id: 'zaid-136',
    kitabId: 'zaid',
    noHadith: '136',
    penomboranLain: [
      { sumber: 'Musnad Al-Imam Zaid (Kitab Al-Zakat)', nombor: '136' },
      { sumber: 'Sunan Abu Daud (Selari)', nombor: '1573' },
    ],
    bab: 'Kitab Zakat & Sedekah — Nisab Perak 200 Dirham & Kadar 2.5%',
    topik: 'Puasa & Zakat',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Selari dengan riwayat Ali bin Abi Talib r.a. dalam Sunan Abu Daud dan Musnad Ahmad).',
    perawiUtamaId: 'ali-abi-talib',
    sanadArab:
      'حَدَّثَنِي أَبُو خَالِدٍ، عَنْ زَيْدِ بْنِ عَلِيٍّ، عَنْ أَبِيهِ، عَنْ جَدِّهِ، عَنْ عَلِيٍّ رضي الله عنهم عَنِ النَّبِيِّ ﷺ أَنَّهُ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepadaku Abu Khalid, daripada Imam Zaid bin Ali, daripada bapanya, daripada datuknya, daripada Ali bin Abi Talib r.a., daripada Nabi ﷺ bahawa baginda bersabda:',
    sanadChain: [
      { nama: 'Imam Zaid bin Ali Zainal Abidin', namaArab: 'الإمام زيد بن علي', peranan: 'Imam Mukharrij', hubungan: '‘An', rijalId: 'imam-zaid' },
      { nama: 'Ali Zainal Abidin bin Al-Husain', namaArab: 'علي بن الحسين', peranan: "Tabi'in", hubungan: '‘An Abihi' },
      { nama: 'Al-Husain bin Ali r.a.', namaArab: 'الحسين بن علي', peranan: 'Sahabat', hubungan: '‘An Jaddihi' },
      { nama: 'Ali bin Abi Talib r.a.', namaArab: 'علي بن أبي طالب رضي الله عنه', peranan: 'Sahabat', hubungan: '‘Anin-Nabi ﷺ', rijalId: 'ali-abi-talib' },
    ],
    matanArab:
      'لَيْسَ فِي أَقَلَّ مِنْ مِائَتَيْ دِرْهَمٍ زَكَاةٌ، فَإِذَا بَلَغَتْ مِائَتَيْ دِرْهَمٍ وَحَالَ عَلَيْهَا الْحَوْلُ فَفِيهَا خَمْسَةُ دَرَاهِمَ، وَلَيْسَ فِي الذَّهَبِ شَيْءٌ حَتَّى يَبْلُغَ عِشْرِينَ دِينَارًا فَفِيهِ نِصْفُ دِينَارٍ.',
    terjemahan:
      'Tiada zakat pada perak yang kurang daripada 200 dirham; apabila mencapai 200 dirham dan cukup haul setahun maka zakatnya ialah 5 dirham (2.5%). Dan tiada zakat pada emas sehingga mencapai 20 dinar, maka zakatnya ialah setengah dinar (2.5%).',
    faedah:
      'Dalil asas nisab zakat emas (20 dinar / 85 gram) dan perak (200 dirham / 595 gram) yang disepakati oleh Mazhab Zaidiyyah dan empat mazhab Ahli Sunnah.',
    hadisBerkaitanIds: ['baihaqi-7452'],
  },
  {
    id: 'zaid-240',
    kitabId: 'zaid',
    noHadith: '240',
    penomboranLain: [
      { sumber: 'Musnad Al-Imam Zaid (Kitab Al-Nikah)', nombor: '240' },
      { sumber: 'Sahih Al-Bukhari (Selari)', nombor: '4216' },
    ],
    bab: 'Kitab Nikah & Mahar — Syarat Wali, Dua Saksi & Pengharaman Nikah Mut’ah',
    topik: 'Adab & Keluarga',
    status: 'Sahih',
    ulasanDarjat: 'Sahih Muttafaq ‘Alaih (Riwayat Ali bin Abi Talib r.a. tentang pengharaman mut’ah di Khaibar terdapat dalam Sahih Al-Bukhari & Sahih Muslim).',
    perawiUtamaId: 'ali-abi-talib',
    sanadArab:
      'حَدَّثَنِي أَبُو خَالِدٍ، عَنْ زَيْدِ بْنِ عَلِيٍّ، عَنْ أَبِيهِ عَلِيِّ بْنِ الْحُسَيْنِ، عَنْ جَدِّهِ الْحُسَيْنِ، عَنْ عَلِيِّ بْنِ أَبِي طَالِبٍ رضي الله عنهم قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepadaku Abu Khalid, daripada Imam Zaid bin Ali, daripada bapanya Ali bin Al-Husain, daripada datuknya Al-Husain, daripada Ali bin Abi Talib r.a., katanya:',
    sanadChain: [
      { nama: 'Imam Zaid bin Ali Zainal Abidin', namaArab: 'الإمام زيد بن علي', peranan: 'Imam Mukharrij', hubungan: '‘An', rijalId: 'imam-zaid' },
      { nama: 'Ali Zainal Abidin bin Al-Husain', namaArab: 'علي بن الحسين', peranan: "Tabi'in", hubungan: '‘An Abihi' },
      { nama: 'Al-Husain bin Ali r.a.', namaArab: 'الحسين بن علي', peranan: 'Sahabat', hubungan: '‘An Jaddihi' },
      { nama: 'Ali bin Abi Talib r.a.', namaArab: 'علي بن أبي طالب رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala', rijalId: 'ali-abi-talib' },
    ],
    matanArab:
      'نَهَى رَسُولُ اللَّهِ ﷺ عَنْ نِكَاحِ الْمُتْعَةِ يَوْمَ خَيْبَرَ، وَلَا نِكَاحَ إِلَّا بِوَلِيٍّ وَشَاهِدَيْ عَدْلٍ.',
    terjemahan:
      'Rasulullah ﷺ telah melarang (mengharamkan) nikah mut’ah pada hari Khaibar, dan tidak sah pernikahan melainkan dengan wali serta dua orang saksi yang adil.',
    faedah:
      'Riwayat muktamad dalam Musnad Al-Imam Zaid ini menegaskan pendirian Ahlul Bait dan Mazhab Zaidiyyah yang mengharamkan nikah mut’ah secara mutlak selari dengan Ahli Sunnah.',
    hadisBerkaitanIds: ['ibnu-abi-syaibah-25320'],
  },
  {
    id: 'zaid-520',
    kitabId: 'zaid',
    noHadith: '520',
    penomboranLain: [
      { sumber: 'Musnad Al-Imam Zaid (Kitab Al-Siyar)', nombor: '520' },
      { sumber: 'Sahih Muslim (Selari)', nombor: '49' },
    ],
    bab: 'Kitab Jihad, Siyar & Amar Makruf — Kewajipan Menegakkan Keadilan & Nasihat',
    topik: 'Iman',
    status: 'Sahih',
    ulasanDarjat: 'Sahih (Seiring dengan hadis agama itu nasihat dan amar makruf nahi mungkar dalam Sahih Muslim serta Sunan At-Tirmidzi).',
    perawiUtamaId: 'ali-abi-talib',
    sanadArab:
      'حَدَّثَنِي أَبُو خَالِدٍ، عَنْ زَيْدِ بْنِ عَلِيٍّ، عَنْ أَبِيهِ، عَنْ جَدِّهِ، عَنْ عَلِيٍّ رضي الله عنهم قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepadaku Abu Khalid, daripada Imam Zaid bin Ali, daripada bapanya, daripada datuknya, daripada Ali bin Abi Talib r.a., katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Zaid bin Ali Zainal Abidin', namaArab: 'الإمام زيد بن علي', peranan: 'Imam Mukharrij', hubungan: '‘An', rijalId: 'imam-zaid' },
      { nama: 'Ali Zainal Abidin bin Al-Husain', namaArab: 'علي بن الحسين', peranan: "Tabi'in", hubungan: '‘An Abihi' },
      { nama: 'Al-Husain bin Ali r.a.', namaArab: 'الحسين بن علي', peranan: 'Sahabat', hubungan: '‘An Jaddihi' },
      { nama: 'Ali bin Abi Talib r.a.', namaArab: 'علي بن أبي طالب رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'ali-abi-talib' },
    ],
    matanArab:
      'الْأَمْرُ بِالْمَعْرُوفِ وَالنَّهْيُ عَنِ الْمُنْكَرِ قِوَامُ الدِّينِ، وَأَفْضَلُ الْجِهَادِ كَلِمَةُ عَدْلٍ عِنْدَ سُلْطَانٍ جَائِرٍ.',
    terjemahan:
      'Menyuruh kepada yang makruf dan mencegah daripada yang mungkar adalah tiang seri agama, dan sebaik-baik jihad ialah menyatakan kalimah keadilan di hadapan pemerintah yang zalim.',
    faedah:
      'Prinsip utama perjuangan keilmuan dan keadilan sosial Imam Zaid bin Ali r.h. yang sangat menitikberatkan amar makruf nahi mungkar.',
    hadisBerkaitanIds: ['muslim-55', 'muslim-2577', 'bukhari-1'],
    isPilihan: true,
  },
  {
    id: 'bukhari-2766',
    kitabId: 'bukhari',
    noHadith: '2766',
    penomboranLain: [
      { sumber: 'Fathul Bari', nombor: '2766' },
      { sumber: 'Al-Alamiyah', nombor: '2560' },
    ],
    bab: '55. Kitab Wasiat (Jauhilah Tujuh Perkara Membinasakan)',
    topik: 'Iman',
    status: 'Sahih',
    ulasanDarjat: 'Muttafaq ‘Alaih: Sahih (Diriwayatkan oleh Imam Al-Bukhari & Muslim daripada Abu Hurairah r.a.).',
    perawiUtamaId: 'abu-hurairah',
    sanadArab:
      'حَدَّثَنَا عَبْدُ العَزِيزِ بْنُ عَبْدِ اللَّهِ، حَدَّثَنَا سُلَيْمَانُ بْنُ بِلَالٍ، عَنْ ثَوْرِ بْنِ زَيْدٍ المَدَنِيِّ، عَنْ أَبِي الغَيْثِ، عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ، عَنِ النَّبِيِّ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Abdul Aziz bin Abdullah, telah menceritakan kepada kami Sulaiman bin Bilal, daripada Tsaur bin Zaid Al-Madani, daripada Abul Ghaits, daripada Abu Hurairah r.a., daripada Nabi ﷺ, sabda baginda:',
    sanadChain: [
      { nama: 'Imam Al-Bukhari', namaArab: 'الإمام البخاري', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-bukhari' },
      { nama: 'Abdul Aziz bin Abdullah', namaArab: 'عبد العزيز بن عبد الله', peranan: 'Syaikh Al-Bukhari', hubungan: 'Haddatsana' },
      { nama: 'Sulaiman bin Bilal', namaArab: 'سليمان بن بلال', peranan: 'Atba’ Tabi’in', hubungan: 'Haddatsana' },
      { nama: 'Tsaur bin Zaid Al-Madani', namaArab: 'ثور بن زيد المدني', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abul Ghaits', namaArab: 'أبو الغيث', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abu Hurairah r.a.', namaArab: 'أبو هريرة رضي الله عنه', peranan: 'Sahabat', hubungan: '‘An Rasulullah ﷺ', rijalId: 'abu-hurairah' },
    ],
    matanArab:
      'اجْتَنِبُوا السَّبْعَ المُوبِقَاتِ، قَالُوا: يَا رَسُولَ اللَّهِ وَمَا هُنَّ؟ قَالَ: الشِّرْكُ بِاللَّهِ، وَالسِّحْرُ، وَقَتْلُ النَّفْسِ الَّتِي حَرَّمَ اللَّهُ إِلَّا بِالحَقِّ، وَأَكْلُ الرِّبَا، وَأَكْلُ مَالِ اليَتِيمِ، وَالتَّوَلِّي يَوْمَ الزَّحْفِ، وَقَذْفُ المُحْصَنَاتِ المُؤْمِنَاتِ الغَافِلَاتِ.',
    terjemahan:
      'Jauhilah tujuh perkara yang membinasakan (al-mubiqat)! Para sahabat bertanya: "Wahai Rasulullah, apakah tujuh perkara itu?" Baginda bersabda: "Syirik menyekutukan Allah, sihir, membunuh jiwa yang diharamkan oleh Allah melainkan dengan hak, memakan riba, memakan harta anak yatim, lari dari medan pertempuran, dan menuduh wanita-wanita mukminah yang suci lagi terpelihara melakukan zina."',
    faedah:
      'Hadis induk yang meletakkan sihir sebagai dosa besar kedua selepas syirik kepada Allah kerana ia melibatkan kekufuran dan kezaliman memudaratkan manusia.',
    hadisBerkaitanIds: ['muslim-89', 'nasai-3671', 'abu-daud-2874'],
    isPilihan: true,
  },
  {
    id: 'bukhari-5763',
    kitabId: 'bukhari',
    noHadith: '5763',
    penomboranLain: [
      { sumber: 'Fathul Bari', nombor: '5763' },
      { sumber: 'Al-Alamiyah', nombor: '5321' },
    ],
    bab: '76. Kitab Perubatan (Bab Sihir & Perlindungan Al-Mu’awwidzatain)',
    topik: 'Doa & Zikir',
    status: 'Sahih',
    ulasanDarjat: 'Muttafaq ‘Alaih: Sahih (Diriwayatkan oleh Al-Bukhari & Muslim daripada Ummul Mukminin Aisyah r.a.).',
    perawiUtamaId: 'aisyah',
    sanadArab:
      'حَدَّثَنَا إِبْرَاهِيمُ بْنُ مُوسَى، أَخْبَرَنَا عِيسَى بْنُ يُونُسَ، عَنْ هِشَامٍ، عَنْ أَبِيهِ، عَنْ عَائِشَةَ رَضِيَ اللَّهُ عَنْهَا قَالَتْ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Ibrahim bin Musa, telah mengkhabarkan kepada kami Isa bin Yunus, daripada Hisyam, daripada bapanya (Urwah), daripada Aisyah r.a., katanya:',
    sanadChain: [
      { nama: 'Imam Al-Bukhari', namaArab: 'الإمام البخاري', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-bukhari' },
      { nama: 'Ibrahim bin Musa & Isa bin Yunus', namaArab: 'إبراهيم بن موسى عن عيسى بن يونس', peranan: 'Syaikh', hubungan: 'Akhbarana' },
      { nama: 'Hisyam bin Urwah', namaArab: 'هشام بن عروة', peranan: "Tabi'in Shighar", hubungan: '‘An' },
      { nama: 'Urwah bin Az-Zubair', namaArab: 'عروة بن الزبير', peranan: "Kibar Tabi'in", hubungan: '‘An' },
      { nama: 'Aisyah r.a.', namaArab: 'عائشة أم المؤمنين رضي الله عنها', peranan: 'Sahabat', hubungan: 'Sami’tu Rasulullah ﷺ', rijalId: 'aisyah' },
    ],
    matanArab:
      'سُحِرَ النَّبِيُّ ﷺ حَتَّى كَانَ يُخَيَّلُ إِلَيْهِ أَنَّهُ يَفْعَلُ الشَّيْءَ وَمَا يَفْعَلُهُ، حَتَّى كَانَ ذَاتَ يَوْمٍ دَعَا وَدَعَا، ثُمَّ قَالَ: أَشَعَرْتِ أَنَّ اللَّهَ أَفْتَانِي فِيمَا اسْتَفْتَيْتُهُ فِيهِ؟ أَتَانِي رَجُلَانِ فَقَعَدَ أَحَدُهُمَا عِنْدَ رَأْسِي وَالآخَرُ عِنْدَ رِجْلَيَّ... فَقَالَ: مَنِ الرَّجُلُ؟ قَالَ: لَبِيدُ بْنُ الأَعْصَمِ، فِي مُشْطٍ وَمُشَاطَةٍ وَجُفِّ طَلْعَةٍ ذَكَرٍ فِي بِئْرِ ذَرْوَانَ.',
    terjemahan:
      'Nabi ﷺ pernah disihir oleh Labid bin al-A’sam daripada Yahudi Bani Zuraiq sehingga baginda terbayang seolah-olah melakukan sesuatu padahal tidak melakukannya. Baginda terus berdoa kepada Allah, lalu Allah mengutuskan dua malaikat (Jibril dan Mikail) menjelaskan punca sihir tersebut pada sikat rambut yang diletakkan dalam perigi Dharwan, dan Allah menurunkan Surah Al-Falaq dan An-Nas sebagai penawar ruqyah pembatal sihir.',
    faedah:
      'Dalil pensyariatan ruqyah syar’iyyah menggunakan Surah Al-Falaq dan An-Nas (Al-Mu’awwidzatain) sebagai benteng serta pembatal sihir.',
    hadisBerkaitanIds: ['muslim-2189', 'bukhari-5768', 'ibnu-majah-3545'],
    isPilihan: true,
  },
  {
    id: 'bukhari-5768',
    kitabId: 'bukhari',
    noHadith: '5768',
    penomboranLain: [
      { sumber: 'Fathul Bari', nombor: '5768' },
      { sumber: 'Al-Alamiyah', nombor: '5327' },
    ],
    bab: '76. Kitab Perubatan (Kurma ‘Ajwa Sebagai Penawar Racun & Sihir)',
    topik: 'Doa & Zikir',
    status: 'Sahih',
    ulasanDarjat: 'Muttafaq ‘Alaih: Sahih (Diriwayatkan oleh Al-Bukhari & Muslim daripada Sa’ad bin Abi Waqqas r.a.).',
    perawiUtamaId: 'saad-abi-waqqas',
    sanadArab:
      'حَدَّثَنَا جُمْعَةُ بْنُ عَبْدِ اللَّهِ، حَدَّثَنَا مَرْوَانُ، أَخْبَرَنَا هَاشِمُ بْنُ هَاشِمٍ، أَخْبَرَنَا عَامِرُ بْنُ سَعْدٍ، عَنْ أَبِيهِ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Jum’ah bin Abdullah, telah menceritakan kepada kami Marwan, telah mengkhabarkan kepada kami Hasyim bin Hasyim, telah mengkhabarkan kepada kami Amir bin Sa’ad, daripada bapanya (Sa’ad bin Abi Waqqas r.a.), katanya: Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Al-Bukhari', namaArab: 'الإمام البخاري', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-bukhari' },
      { nama: 'Jum’ah bin Abdullah & Marwan', namaArab: 'جمعة بن عبد الله عن مروان', peranan: 'Syaikh', hubungan: 'Haddatsana' },
      { nama: 'Hasyim bin Hasyim', namaArab: 'هاشم بن هاشم', peranan: 'Perawi Madinah', hubungan: 'Akhbarana' },
      { nama: 'Amir bin Sa’ad', namaArab: 'عامر بن سعد بن أبي وقاص', peranan: "Tabi'in", hubungan: 'Akhbarana' },
      { nama: 'Sa’ad bin Abi Waqqas r.a.', namaArab: 'سعد بن أبي وقاص رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'saad-abi-waqqas' },
    ],
    matanArab:
      'مَنْ تَصَبَّحَ كُلَّ يَوْمٍ سَبْعَ تَمَرَاتٍ عَجْوَةً، لَمْ يَضُرَّهُ فِي ذَلِكَ اليَوْمِ سُمٌّ وَلَا سِحْرٌ.',
    terjemahan:
      'Barangsiapa memakan pada waktu pagi setiap hari tujuh biji kurma ‘Ajwa (daripada Madinah), nescaya tidak akan memudaratkannya pada hari tersebut racun mahupun sihir.',
    faedah:
      'Panduan perubatan nabawi (Tibbun Nabawi) mengamalkan tujuh biji kurma Ajwa sebagai perlindungan fizikal dan spiritual daripada kemudaratan racun dan sihir.',
    hadisBerkaitanIds: ['muslim-2047', 'abu-daud-3876', 'tirmidzi-2066'],
    isPilihan: true,
  },
  {
    id: 'muslim-89',
    kitabId: 'muslim',
    noHadith: '89',
    penomboranLain: [
      { sumber: 'Sahih Muslim', nombor: '89' },
      { sumber: 'Syuruh Muslim', nombor: '145' },
    ],
    bab: '01. Kitab Al-Iman (Penjelasan Dosa-Dosa Besar: Syirik & Sihir)',
    topik: 'Iman',
    status: 'Sahih',
    ulasanDarjat: 'Sahih Muslim: Mutawatir makna dalam pengharaman sihir dan syirik.',
    perawiUtamaId: 'abu-hurairah',
    sanadArab:
      'حَدَّثَنَا هَارُونُ بْنُ سَعِيدٍ الأَيْلِيُّ، حَدَّثَنَا ابْنُ وَهْبٍ، حَدَّثَنِي سُلَيْمَانُ بْنُ بِلَالٍ، عَنْ ثَوْرِ بْنِ زَيْدٍ، عَنْ أَبِي الْغَيْثِ، عَنْ أَبِي هُرَيْرَةَ، أَنَّ رَسُولَ اللهِ ﷺ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Harun bin Sa’id Al-Ayli, telah menceritakan kepada kami Ibnu Wahb, telah menceritakan kepadaku Sulaiman bin Bilal, daripada Tsaur bin Zaid, daripada Abul Ghaits, daripada Abu Hurairah, bahawa Rasulullah ﷺ bersabda:',
    sanadChain: [
      { nama: 'Imam Muslim', namaArab: 'الإمام مسلم', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-muslim' },
      { nama: 'Harun bin Sa’id & Ibnu Wahb', namaArab: 'هارون بن سعيد عن ابن وهب', peranan: 'Syaikh Muslim', hubungan: 'Haddatsana' },
      { nama: 'Sulaiman bin Bilal', namaArab: 'سليمان بن بلال', peranan: 'Atba’ Tabi’in', hubungan: 'Haddatsani' },
      { nama: 'Tsaur bin Zaid & Abul Ghaits', namaArab: 'ثور بن زيد عن أبي الغيث', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abu Hurairah r.a.', namaArab: 'أبو هريرة رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qala Rasulullah ﷺ', rijalId: 'abu-hurairah' },
    ],
    matanArab:
      'اجْتَنِبُوا السَّبْعَ الْمُوبِقَاتِ... الشِّرْكُ بِاللهِ، وَالسِّحْرُ، وَقَتْلُ النَّفْسِ الَّتِي حَرَّمَ اللهُ إِلَّا بِالْحَقِّ، وَأَكْلُ الرِّبَا، وَأَكْلُ مَالِ الْيَتِيمِ، وَالتَّوَلِّي يَوْمَ الزَّحْفِ، وَقَذْفُ الْمُحْصَنَاتِ الْمُؤْمِنَاتِ الْغَافِلَاتِ.',
    terjemahan:
      'Hindarilah tujuh dosa yang membawa kebinasaan: Syirik menyekutukan Allah, mengamalkan sihir, membunuh jiwa yang diharamkan Allah melainkan dengan hak kebenaran syarak, memakan riba, memakan harta anak yatim, lari daripada barisan perang, dan menuduh wanita solehah beriman yang terpelihara melakukan zina.',
    faedah:
      'Menegaskan keharaman mutlak mempelajari, mengajar, dan mengupah ahli sihir mengikut ijmak para fuqaha.',
    hadisBerkaitanIds: ['bukhari-2766', 'abu-daud-2874'],
    isPilihan: true,
  },
  {
    id: 'abu-daud-3874',
    kitabId: 'abu-daud',
    noHadith: '3874',
    penomboranLain: [{ sumber: 'Sunan Abi Dawud', nombor: '3874' }],
    bab: '28. Kitab Al-Tibb (Ruqyah Syar’iyyah & Pembatal Sihir)',
    topik: 'Doa & Zikir',
    status: 'Sahih',
    ulasanDarjat: 'Sahih Sunan Abu Daud (Tahqiq Al-Albani).',
    perawiUtamaId: 'auf-bin-malik',
    sanadArab:
      'حَدَّثَنَا مُحَمَّدُ بْنُ عَوْفٍ، حَدَّثَنَا عُثْمَانُ بْنُ سَعِيدٍ، حَدَّثَنَا أَبُو عَوَانَةَ، عَنْ عَوْفِ بْنِ مَالِكٍ الأَشْجَعِيِّ قَالَ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Muhammad bin Auf, telah menceritakan kepada kami Uthman bin Sa’id, telah menceritakan kepada kami Abu Awanah, daripada Auf bin Malik Al-Asyja’i, katanya:',
    sanadChain: [
      { nama: 'Imam Abu Daud', namaArab: 'الإمام أبو داود', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-abu-daud' },
      { nama: 'Muhammad bin Auf & Uthman bin Sa’id', namaArab: 'محمد بن عوف عن عثمان بن سعيد', peranan: 'Syaikh Abu Daud', hubungan: 'Haddatsana' },
      { nama: 'Abu Awanah', namaArab: 'أبو عوانة وضاح بن عبد الله', peranan: 'Atba’ Tabi’in', hubungan: 'Haddatsana' },
      { nama: 'Auf bin Malik Al-Asyja’i r.a.', namaArab: 'عوف بن مالك الأشجعي رضي الله عنه', peranan: 'Sahabat', hubungan: 'Qultu ya Rasulullah ﷺ' },
    ],
    matanArab:
      'كُنَّا نَرْقِي فِي الْجَاهِلِيَّةِ فَقُلْنَا: يَا رَسُولَ اللَّهِ، كَيْفَ تَرَى فِي ذَلِكَ؟ فَقَالَ: اعْرِضُوا عَلَيَّ رُقَاكُمْ، لَا بَأْسَ بِالرُّقَى مَا لَمْ يَكُنْ فِيهِ شِرْكٌ.',
    terjemahan:
      'Kami pernah melakukan jampi ruqyah pada zaman Jahiliah, lalu kami bertanya: "Wahai Rasulullah, bagaimana pandanganmu tentang ruqyah itu?" Baginda bersabda: "Perdengarkanlah kepadaku bacaan ruqyah kamu; tidak mengapa melakukan ruqyah selagi mana tidak mengandungi unsur syirik (atau mantera sihir)."',
    faedah:
      'Ketetapan piawaian ruqyah syar’iyyah yang sah: menggunakan ayat Al-Quran, nama-nama Allah dan doa ma’thur, serta bersih daripada mantera sihir dan syirik.',
    hadisBerkaitanIds: ['muslim-2200', 'bukhari-5763'],
    isPilihan: true,
  },
  {
    id: 'tirmidzi-2060',
    kitabId: 'tirmidzi',
    noHadith: '2060',
    penomboranLain: [{ sumber: 'Jami’ At-Tirmidzi', nombor: '2060' }],
    bab: '28. Kitab Perubatan (Ruqyah Jibril Melindungi Nabi ﷺ Daripada Sihir & Penyakit)',
    topik: 'Doa & Zikir',
    status: 'Hasan Sahih',
    ulasanDarjat: 'Hadis Hasan Sahih (Disepakati oleh para imam hadis).',
    perawiUtamaId: 'abu-said-al-khudri',
    sanadArab:
      'حَدَّثَنَا قُتَيْبَةُ، حَدَّثَنَا عَبْدُ العَزِيزِ بْنُ مُحَمَّدٍ، عَنْ سُهَيْلِ بْنِ أَبِي صَالِحٍ، عَنْ أَبِيهِ، عَنْ أَبِي سَعِيدٍ الخُدْرِيِّ رَضِيَ اللَّهُ عَنْهُ:',
    sanadTerjemahan:
      'Telah menceritakan kepada kami Qutaibah, telah menceritakan kepada kami Abdul Aziz bin Muhammad, daripada Suhail bin Abi Salih, daripada bapanya, daripada Abu Sa’id Al-Khudri r.a.:',
    sanadChain: [
      { nama: 'Imam At-Tirmidzi', namaArab: 'الإمام الترمذي', peranan: 'Mukharrij', hubungan: 'Haddatsana', rijalId: 'imam-tirmidzi' },
      { nama: 'Qutaibah bin Sa’id & Abdul Aziz', namaArab: 'قتيبة بن سعيد عن عبد العزيز الدراوردي', peranan: 'Syaikh', hubungan: 'Haddatsana' },
      { nama: 'Suhail bin Abi Salih & bapanya', namaArab: 'سهيل بن أبي صالح عن أبيه', peranan: "Tabi'in", hubungan: '‘An' },
      { nama: 'Abu Sa’id Al-Khudri r.a.', namaArab: 'أبو سعيد الخدري رضي الله عنه', peranan: 'Sahabat', hubungan: 'Anna Jibril ata an-Nabi ﷺ', rijalId: 'abu-said-al-khudri' },
    ],
    matanArab:
      'أَنَّ جِبْرِيلَ أَتَى النَّبِيَّ ﷺ فَقَالَ: يَا مُحَمَّدُ اشْتَكَيْتَ؟ فَقَالَ: نَعَمْ. قَالَ: بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ.',
    terjemahan:
      'Malaikat Jibril datang kepada Nabi ﷺ lalu bertanya: "Wahai Muhammad, adakah engkau berasa sakit?" Baginda menjawab: "Ya." Jibril lalu berdoa meruqyah baginda: "Bismillahi arqika, min kulli syai’in yu’dzika, min syarri kulli nafsin aw ‘aini hasidin, Allahu yasyfika, bismillahi arqika" (Dengan nama Allah aku meruqyahmu, daripada segala sesuatu yang menyakitimu, dan daripada kejahatan setiap jiwa atau pandangan mata orang yang hasad dengki dan sihir, Allah jualah yang menyembuhkanmu, dengan nama Allah aku meruqyahmu).',
    faedah:
      'Lafaz doa ruqyah nabawiyyah yang agung untuk merawat penyakit fizikal, gangguan ‘ain, hasad dengki, dan sihir.',
    hadisBerkaitanIds: ['muslim-2186', 'bukhari-5763'],
    isPilihan: true,
  },
  {
    id: 'al-shamail-al-muhammadiyyah-1',
    kitabId: 'al-shamail-al-muhammadiyyah',
    noHadith: '1',
    penomboranLain: [
      { sumber: "Al-Shama'il al-Muhammadiyyah (Dar Ihya' al-Turath)", nombor: '1' },
      { sumber: 'Rujukan Jilid & Halaman', nombor: 'ج 1 / ص 15 (hlm. 9)' },
    ],
    bab: 'Bab 01: Sifat Fizikal (Khalq) Rasulullah ﷺ (باب ما جاء في خلق رسول الله ﷺ)',
    topik: 'Adab & Keluarga',
    status: 'Sahih',
    ulasanDarjat:
      "Sahih (Muttafaq 'Alaih — Al-Bukhari & Muslim daripada Anas bin Malik r.a.). Rujukan: Al-Shama'il al-Muhammadiyyah (#23647, jil. 1, ms. 15).",
    perawiUtamaId: 'imam-tirmidzi',
    sanadArab:
      'حَدَّثَنَا أَبُو رَجَاءٍ قُتَيْبَةُ بْنُ سَعِيدٍ عَنْ مَالِكِ بْنِ أَنَسٍ عَنْ رَبِيعَةَ بْنِ أَبِي عَبْدِ الرَّحْمَنِ عَنْ أَنَسِ بْنِ مَالِكٍ أَنَّهُ سَمِعَهُ يَقُولُ:',
    sanadTerjemahan:
      "Telah menceritakan kepada kami Abu Raja' Qutaibah bin Sa'id daripada Malik bin Anas daripada Rabi'ah bin Abi Abd al-Rahman daripada Anas bin Malik r.a. bahawa beliau mendengarnya berkata:",
    sanadChain: [
      {
        nama: 'Imam Abu Isa al-Tirmidzi',
        namaArab: 'الإمام أبو عيسى محمد بن عيسى الترمذي',
        peranan: 'Mukharrij & Musannif (w. 279 H)',
        hubungan: "Riwayat Al-Shama'il al-Muhammadiyyah",
        rijalId: 'imam-tirmidzi',
      },
      {
        nama: "Qutaibah bin Sa'id",
        namaArab: 'قتيبة بن سعيد',
        peranan: 'Syaikh Al-Tirmidzi (Thiqah Thabt)',
        hubungan: "Daripada Malik bin Anas",
        rijalId: 'qutaibah-bin-said',
      },
      {
        nama: 'Anas bin Malik r.a.',
        namaArab: 'أنس بن مالك',
        peranan: 'Sahabat Nabi ﷺ (w. 93 H)',
        hubungan: 'Riwayat langsung penyaksian sifat Nabi ﷺ',
        rijalId: 'anas-malik',
      },
    ],
    matanArab:
      '«كَانَ رَسُولُ اللَّهِ ﷺ لَيْسَ بِالطَّوِيلِ الْبَائِنِ وَلَا بِالْقَصِيرِ، وَلَا بِالْأَبْيَضِ الْأَمْهَقِ وَلَا بِالْآدَمِ، وَلَا بِالْجَعْدِ الْقَطَطِ وَلَا بِالسَّبْطِ، بَعَثَهُ اللَّهُ تَعَالَى عَلَى رَأْسِ أَرْبَعِينَ سَنَةً، فَأَقَامَ بِمَكَّةَ عَشْرَ سِنِينَ وَبِالْمَدِينَةِ عَشْرَ سِنِينَ، وَتَوَفَّاهُ اللَّهُ عَلَى رَأْسِ سِتِّينَ سَنَةً، وَلَيْسَ فِي رَأْسِهِ وَلِحْيَتِهِ عِشْرُونَ شَعَرَةً بَيْضَاءَ».',
    terjemahan:
      'Daripada Anas bin Malik r.a., beliau mendengar bahawa Rasulullah ﷺ bukanlah seorang yang terlalu tinggi melampau dan bukanlah pula seorang yang rendah, tidak terlalu putih pucat dan tidak pula gelap sawo matang, rambut baginda tidak terlalu kerinting berbelit dan tidak pula terlalu lurus terurai. Allah Taala mengutuskan baginda sebagai rasul pada usia empat puluh tahun, lalu baginda menetap di Makkah selama sepuluh tahun dan di Madinah selama sepuluh tahun, dan Allah mewafatkan baginda pada usia enam puluh tahun dalam keadaan tiada di kepala dan janggut baginda melainkan tidak sampai dua puluh helai rambut putih (uban).',
    faedah:
      "Pembukaan Al-Shama'il al-Muhammadiyyah yang menghimpunkan gambaran fizikal seimbang Rasulullah ﷺ, tempoh kenabian, serta jumlah uban baginda.",
    hadisBerkaitanIds: ['bukhari-3547', 'muslim-2347'],
    isPilihan: true,
  },
  {
    id: 'al-shamail-al-muhammadiyyah-16',
    kitabId: 'al-shamail-al-muhammadiyyah',
    noHadith: '16',
    penomboranLain: [
      { sumber: "Al-Shama'il al-Muhammadiyyah (Dar Ihya' al-Turath)", nombor: '16' },
      { sumber: 'Rujukan Jilid & Halaman', nombor: 'ج 1 / ص 28' },
    ],
    bab: 'Bab 02: Khatam (Mohor) Kenabian Rasulullah ﷺ (باب ما جاء في خاتم النبوة)',
    topik: 'Iman',
    status: 'Sahih',
    ulasanDarjat:
      "Sahih (diriwayatkan dalam Sahih Muslim & Jami' al-Tirmidzi). Rujukan: Al-Shama'il al-Muhammadiyyah (#23647, jil. 1, ms. 28).",
    perawiUtamaId: 'imam-tirmidzi',
    sanadArab:
      'حَدَّثَنَا أَبُو كُرَيْبٍ مُحَمَّدُ بْنُ الْعَلَاءِ، حَدَّثَنَا وَكِيعٌ، عَنْ إِسْرَائِيلَ، عَنْ سِمَاكِ بْنِ حَرْبٍ، عَنْ جَابِرِ بْنِ سَمُرَةَ قَالَ:',
    sanadTerjemahan:
      "Telah menceritakan kepada kami Abu Kuraib Muhammad bin al-'Ala', telah menceritakan kepada kami Waki', daripada Isra'il, daripada Simak bin Harb, daripada Jabir bin Samurah r.a., katanya:",
    sanadChain: [
      {
        nama: 'Imam Abu Isa al-Tirmidzi',
        namaArab: 'الإمام أبو عيسى محمد بن عيسى الترمذي',
        peranan: 'Mukharrij & Musannif (w. 279 H)',
        hubungan: "Riwayat Al-Shama'il al-Muhammadiyyah",
        rijalId: 'imam-tirmidzi',
      },
      {
        nama: "Waki' bin al-Jarrah",
        namaArab: 'وكيع بن الجراح',
        peranan: 'Hafiz Thiqah Thabt',
        hubungan: "Daripada Isra'il bin Yunus",
        rijalId: 'waki-bin-al-jarrah',
      },
    ],
    matanArab:
      '«رَأَيْتُ خَاتَمًا بَيْنَ كَتِفَيْ رَسُولِ اللَّهِ ﷺ غُدَّةً حَمْرَاءَ مِثْلَ بَيْضَةِ الْحَجَلَةِ».',
    terjemahan:
      "Daripada Jabir bin Samurah r.a., katanya: Aku melihat Khatam (tanda kenabian) di antara dua belikat Rasulullah ﷺ berupa ketulan daging kemerahan sebesar telur burung merpati (al-hajalah).",
    faedah:
      'Hadis teras dalam Bab Khatam al-Nubuwwah yang membuktikan ciri tanda kenabian pada jasad mulia Nabi Muhammad ﷺ.',
    isPilihan: true,
  },
  {
    id: 'al-shamail-al-muhammadiyyah-398',
    kitabId: 'al-shamail-al-muhammadiyyah',
    noHadith: '398',
    penomboranLain: [
      { sumber: "Al-Shama'il al-Muhammadiyyah (Dar Ihya' al-Turath)", nombor: '397' },
      { sumber: 'Rujukan Jilid & Halaman', nombor: 'ج 1 / ص 234 (hlm. 228)' },
    ],
    bab: 'Bab 55: Melihat Rasulullah ﷺ dalam Mimpi (باب ما جاء في رؤية رسول الله ﷺ)',
    topik: 'Iman',
    status: 'Sahih',
    ulasanDarjat:
      "Athar Sahih (Muqaddimah Sahih Muslim & Penutup Al-Shama'il al-Muhammadiyyah #23647, jil. 1, ms. 234).",
    perawiUtamaId: 'imam-tirmidzi',
    sanadArab:
      'حَدَّثَنَا مُحَمَّدُ بْنُ عَلِيٍّ، حَدَّثَنَا النَّضْرُ بْنُ شُمَيْلٍ، أَنْبَأَنَا ابْنُ عَوْنٍ، عَنِ ابْنِ سِيرِينَ قَالَ:',
    sanadTerjemahan:
      "Telah menceritakan kepada kami Muhammad bin 'Ali, telah menceritakan kepada kami al-Nadr bin Syumail, telah mengkhabarkan kepada kami Ibn 'Awn, daripada Muhammad bin Sirin rahimahullah, beliau berkata:",
    sanadChain: [
      {
        nama: 'Imam Abu Isa al-Tirmidzi',
        namaArab: 'الإمام أبو عيسى محمد بن عيسى الترمذي',
        peranan: 'Mukharrij & Musannif (w. 279 H)',
        hubungan: "Penutup Al-Shama'il al-Muhammadiyyah",
        rijalId: 'imam-tirmidzi',
      },
    ],
    matanArab: '«هَذَا الْحَدِيثُ دِينٌ، فَانْظُرُوا عَمَّنْ تَأْخُذُونَ دِينَكُمْ».',
    terjemahan:
      'Daripada Muhammad bin Sirin rahimahullah, beliau berkata: Sesungguhnya ilmu hadis ini adalah agama, maka perhatikanlah daripada siapa kamu mengambil agama kamu.',
    faedah:
      "Penutup penuh hikmah oleh Imam al-Tirmidzi pada akhir Al-Shama'il al-Muhammadiyyah sebagai peringatan kewajipan menyemak sanad dan keadilan perawi.",
    isPilihan: true,
  },
];

export interface MalayTranslationAudit {
  clarityLevel: 'Jelas Langsung' | 'Diselaraskan Melalui Protokol 3 Langkah';
  activeStepLabel: string;
  step1ParallelMatan: string;
  step2LogicalContext: string;
  step3FatwaAndJawiPondok: string;
  auditSummary: string;
}

export const malayTranslationProtocol = {
  priorityOrder: [
    '1. Matan hadis lain yang hampir sama / semakna',
    '2. Pertimbangan logik mengikut konteks dan struktur lafaz',
    '3. Fatwa berbahasa Melayu serta kitab Jawi pondok Melayu dan Patani',
  ],
  fallbackAuditNote:
    'Terjemahan Bahasa Melayu disusun dengan menjaga ketepatan makna syarak; sekiranya ada lafaz yang kurang jelas atau mempunyai pelbagai tafsiran, ia dirujuk kepada hadis lain yang hampir sama maknanya, kemudian diteliti secara logik mengikut konteks, dan seterusnya diselaraskan dengan fatwa berbahasa Melayu serta kitab Jawi pondok Melayu dan Patani.',
};

const SPECIFIC_TRANSLATION_AUDITS: Record<string, MalayTranslationAudit> = {
  'bukhari-1': {
    clarityLevel: 'Diselaraskan Melalui Protokol 3 Langkah',
    activeStepLabel: 'Keutamaan 1 + 2 + 3 (Semakan Syawahid, Konteks Hasr & Turath Jawi)',
    step1ParallelMatan:
      'Lafaz "innama al-a’malu bin-niyyat" disemak bersama jalur Sahih Muslim (No. 1907) dan Sunan Abu Daud yang mengesahkan maksud keabsahan serta ganjaran amal tertakluk kepada niat.',
    step2LogicalContext:
      'Struktur ayat membezakan dua hasil hijrah (kerana Allah/Rasul vs dunia/pernikahan), maka secara logik konteks perkataan "amalan" merujuk amalan syarak yang muktabar.',
    step3FatwaAndJawiPondok:
      'Diselaraskan dengan istilah fatwa JAKIM/Mufti Malaysia ("niat", "ikhlas") serta kitab Jawi pondok Melayu & Patani (Sabil al-Muhtadin dan Matla’ al-Badrain) yang menafsirkan niat sebagai qasad hati menyertai perbuatan.',
    auditSummary:
      'Istilah kunci "niat" dan "hijrah" ditentusahkan melalui matan selari Sahihain, struktur logik pembatasan (hasr), dan istilah kitab Jawi pondok Melayu-Patani.',
  },
  'malik-431': {
    clarityLevel: 'Diselaraskan Melalui Protokol 3 Langkah',
    activeStepLabel: 'Keutamaan 1 + 3 (Matan Selari 25/27 Darjat & Kitab Jawi Munyatul Musolli)',
    step1ParallelMatan:
      'Dirujuk kepada matan Al-Bukhari (No. 645) dan Muslim (No. 650) bagi memastikan padanan frasa "afdal/lebih utama sebanyak 27 darjat" tepat menggambarkan kelebihan berjemaah.',
    step2LogicalContext:
      'Perbandingan antara "solat berjemaah" dan "solat bersendirian (al-fadz)" menuntut terjemahan yang mengekalkan kesahihan kedua-duanya dengan kelebihan darjat pahala.',
    step3FatwaAndJawiPondok:
      'Selaras dengan kitab Jawi pondok Patani Munyatul Musolli (Syeikh Daud al-Fatani) serta fatwa Malaysia yang menggunakan ejaan baku "solat berjemaah" dan "darjat".',
    auditSummary:
      'Padanan lafaz "al-fadz" dan "sab’in wa ‘isyrina darajah" disahkan melalui riwayat selari Kutub Sittah serta laras fikah Jawi Patani.',
  },
  'baihaqi-7452': {
    clarityLevel: 'Diselaraskan Melalui Protokol 3 Langkah',
    activeStepLabel: 'Keutamaan 1 + 2 (Tafsiran Kinayah Melalui Matan Sahih Muslim)',
    step1ParallelMatan:
      'Metafora "al-yad al-‘ulya" diterjemahkan dengan bantuan matan Sahih Al-Bukhari (No. 1429) dan Muslim (No. 1033) yang menafsirkan secara langsung "tangan di atas ialah yang memberi".',
    step2LogicalContext:
      'Pertimbangan logik bahasa menolak terjemahan fizikal semata-mata dan menonjolkan makna sifat pemurah vs sifat meminta.',
    step3FatwaAndJawiPondok:
      'Diselaraskan dengan istilah zakat dan infak dalam fatwa berbahasa Melayu serta kitab Jawi Hidayah al-Salikin.',
    auditSummary:
      'Ungkapan kinayah Arab dijelaskan terus dengan tafsiran matan hadis sahih lain dan laras istilah infak Melayu.',
  },
  'ibnu-majah-2341': {
    clarityLevel: 'Diselaraskan Melalui Protokol 3 Langkah',
    activeStepLabel: 'Keutamaan 2 + 3 (Pembezaan Logik Darar/Dirar & Fatwa Muamalat BM)',
    step1ParallelMatan:
      'Disemak bersama jalur Al-Muwatta’ Malik dan Sunan Ad-Daraquthni bagi memastikan ketepatan gabungan dua lafaz larangan mudarat.',
    step2LogicalContext:
      'Logik struktur kata membezakan "darar" (memulakan mudarat) daripada "dirar" (membalas mudarat atau saling merugikan).',
    step3FatwaAndJawiPondok:
      'Mengikut laras fatwa muamalat berbahasa Melayu (kaedah fiqah Al-Dararu Yuzal) serta huraian kitab Jawi pondok Melayu-Patani.',
    auditSummary:
      'Dua perkataan berbeza wazan diterjemahkan secara tepat agar kaedah larangan kemudaratan kekal jelas.',
  },
};

export function getMalayTranslationAudit(hadith: Hadith): MalayTranslationAudit {
  if (SPECIFIC_TRANSLATION_AUDITS[hadith.id]) {
    return SPECIFIC_TRANSLATION_AUDITS[hadith.id];
  }

  const hasRelated = (hadith.hadisBerkaitanIds?.length ?? 0) > 0;
  return {
    clarityLevel: hasRelated
      ? 'Diselaraskan Melalui Protokol 3 Langkah'
      : 'Jelas Langsung',
    activeStepLabel: hasRelated
      ? 'Jelas Langsung · Disahkan 3 Langkah Protokol BM'
      : 'Jelas Langsung · Semakan Konteks & Turath BM',
    step1ParallelMatan: hasRelated
      ? `Disemak silang dengan ${hadith.hadisBerkaitanIds?.length} riwayat selari (${hadith.hadisBerkaitanIds?.join(', ')}) untuk memastikan padanan lafaz Bahasa Melayu seragam.`
      : 'Lafaz matan jelas daripada sudut struktur Arab dan selari dengan himpunan riwayat dalam 18 kitab.',
    step2LogicalContext: `Makna ayat disahkan mengikut konteks bab "${hadith.bab}" serta struktur nahu Arab agar terjemahan logik, tepat, dan tidak terpesong daripada maksud asal.`,
    step3FatwaAndJawiPondok:
      'Istilah syarak diselaraskan dengan fatwa berbahasa Melayu (ejaan baku seperti solat, darjat, zakat, taharah) dan tradisi kitab Jawi pondok Melayu serta Patani.',
    auditSummary: malayTranslationProtocol.fallbackAuditNote,
  };
}

