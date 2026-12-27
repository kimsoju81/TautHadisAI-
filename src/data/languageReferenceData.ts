import type { Hadith, MatanPinpointToken, Rijal } from '../types/hadith';

export interface ArabicLexiconRef {
  book: string;
  note: string;
}

export interface LanguageReferenceEntry {
  id: string;
  termArabic: string;
  termMalay: string;
  hadithIds?: string[];
  topicFallback?: Hadith['topik'];
  tokenIds?: string[];
  perawiSpellingCheck: {
    canonical: string;
    variantsNote: string;
  };
  nusantaraTraditions: {
    arabMelayu: string;
    arabIndonesia: string;
    arabFatani: string;
  };
  arabicLexiconRefs: ArabicLexiconRef[];
  dialectAndNuanceNote: string;
}

export interface PerawiSpellingInfo {
  canonical: string;
  variants: string[];
  variantsNote: string;
}

export const languageReferenceData: LanguageReferenceEntry[] = [
  {
    id: 'lang_niat_intent',
    termArabic: 'النِّيَّةُ / الْعَمَلُ',
    termMalay: 'Niat & Amalan',
    hadithIds: ['bukhari-1'],
    tokenIds: ['niat', 'hijrah'],
    topicFallback: 'Iman',
    perawiSpellingCheck: {
      canonical: 'Umar bin Al-Khattab al-Adawi (عمر بن الخطاب العدوي)',
      variantsNote:
        'Diseragamkan ejaan nama perawi secara konsisten merentas rujukan Arab–Melayu (Umar al-Khattab), Arab–Indonesia (Umar bin Khaththab), dan Arab–Fatani (Saidina ‘Umar al-Khattab) agar tidak bercampur dengan perawi lain yang mirip namanya.',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Diterjemahkan dengan istilah 'niat' dan 'amalan' secara jelas serta mengekalkan maksud kehendak hati yang tertuju kepada sesuatu perbuatan ibadah.",
      arabIndonesia:
        'Selaras dengan istilah umum dalam kitab fiqah dan hadis berbahasa Indonesia yang menekankan maksud/tujuan batin (qashd) yang menyertai perbuatan mukallaf.',
      arabFatani:
        "Menghubungkan makna 'niat' dengan tradisi perbahasan turath/Jawi Patani (seperti Matla’ al-Badrain & Sabil al-Muhtadin) iaitu qasad hati yang disertai perbuatan serta ketertiban maksud ibadah.",
    },
    arabicLexiconRefs: [
      {
        book: "Lisan al-'Arab — Ibnu Manzur",
        note: 'Menjelaskan akar kata niyyah (ن-و-ي) sebagai maksud, haluan, atau tujuan yang dituju oleh hati seseorang.',
      },
      {
        book: 'Al-Nihayah fi Gharib al-Hadith wa al-Athar — Ibnu al-Athir',
        note: 'Menghuraikan penggunaan istilah dalam hadis serta kaitan antara niat, qasad, dan kesempurnaan amal di sisi syarak.',
      },
      {
        book: "Mu'jam Maqayis al-Lughah — Ahmad bin Faris",
        note: 'Menegaskan makna asas lafaz yang berpusat pada ketetapan arah dan tujuan sesuatu perkara sebelum dilaksanakan.',
      },
      {
        book: 'Mughni al-Labib — Ibnu Hisyam',
        note: "Menjelaskan fungsi partikel 'innama' (إِنَّمَا) sebagai alat pembatasan hukum (adat al-hasr) yang mengikat keabsahan amal kepada niat.",
      },
    ],
    dialectAndNuanceNote:
      "Dari sudut lughah dan balaghah, pembukaan hadis dengan 'innama' (إِنَّمَا) berfungsi sebagai ungkapan pembatasan (hasr) yang menguatkan bahawa nilai syarie amalan terikat kepada niat. Lafaz jamak 'al-niyyat' (riwayat Al-Bukhari) dan mufrad 'al-niyyah' (wajah lughah lain) saling melengkapi: jamak menunjukkan kepelbagaian jenis niat, manakala mufrad merujuk hakikat jenis niat.",
  },
  {
    id: 'lang_alquran_ilmu',
    termArabic: 'الْعِلْمُ / تَعَلَّمَ وَعَلَّمَ',
    termMalay: 'Ilmu, Mempelajari & Mengajar Al-Quran',
    hadithIds: ['bukhari-5027', 'abu-daud-3641', 'darimi-227', 'ibnu-majah-224'],
    tokenIds: ['alquran', 'menuntut-ilmu'],
    topicFallback: 'Ilmu',
    perawiSpellingCheck: {
      canonical: 'Utsman bin Affan Al-Umawi (عثمان بن عفان الأموي) & Abu Ad-Darda’ Uwaimir Al-Ansari',
      variantsNote:
        'Menyelaraskan variasi ejaan Nusantara seperti Utsman / Othman / Usman serta Abu Ad-Darda’ / Abu Darda agar carian merentas kitab Melayu, Indonesia, dan Jawi Fatani kekal tepat.',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Menggunakan frasa 'mempelajari' dan 'mengajarkan' bagi membezakan wazan tafa’ala (usaha tekun menerima ilmu) dan fa’ala (menyampaikan ilmu secara berterusan).",
      arabIndonesia:
        "Padanan 'menuntut ilmu' dan 'mengajarkan Al-Quran' mengekalkan makna taklif fardu ain dan fardu kifayah sebagaimana kitab tarbiyah Indonesia.",
      arabFatani:
        "Dalam tradisi kitab Jawi Patani (seperti Hidayah al-Salikin), kata 'ilmu' diterjemah sebagai pengetahuan syar’i yang membuahkan amal dan takut kepada Allah (khasyah).",
    },
    arabicLexiconRefs: [
      {
        book: 'Al-Qamus al-Muhith — Al-Fairuzabadi',
        note: 'Menjelaskan akar kata (ع-ل-م) bermaksud mengenal hakikat sesuatu dengan yakin serta bebas daripada keraguan.',
      },
      {
        book: "Taj al-'Arus — Al-Zabidi",
        note: 'Membezakan antara ta’allum (usaha bertahap menguasai ilmu) dengan ta’lim (proses mendidik dan memindahkan kefahaman secara beradab).',
      },
      {
        book: "Al-Khasha'is — Ibnu Jinni",
        note: 'Menghuraikan rahsia sarf wazan ta’allama (تَعَلَّمَ) yang membawa erti kesungguhan berperingkat dalam memperoleh kemahiran ilmu.',
      },
    ],
    dialectAndNuanceNote:
      "Penggunaan isim tafdil 'khairukum' (خَيْرُكُمْ — sebaik-baik kamu) dalam lughah Quraisy yang fasih menggunakan gaya ringkas tanpa hamzah istifham; gandingan kata kerja 'ta’allama' dan 'allama' menunjukkan kesempurnaan diri (lazim) dan kesempurnaan masyarakat (muta’addi).",
  },
  {
    id: 'lang_nasihah_iman',
    termArabic: 'النَّصِيحَةُ / الدِّينُ',
    termMalay: 'An-Nasihah (Ketulusan) & Agama',
    hadithIds: ['muslim-55', 'tirmidzi-2516'],
    tokenIds: ['nasihah'],
    perawiSpellingCheck: {
      canonical: 'Tamim bin Aus Ad-Dari (تميم بن أوس الداري)',
      variantsNote:
        'Nisbah Ad-Dari (الداري) merujuk keturunan Dar bin Hani’ daripada kabilah Lakhm; diseragamkan supaya tidak tertukar dengan nisbah Ad-Darimi (الدارمي).',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Lafaz 'An-Nasihah' bukan sekadar teguran, tetapi diterjemahkan sebagai ketulusan, kesetiaan, dan menghendaki kebaikan menyeluruh dalam agama.",
      arabIndonesia:
        "Sering dijelaskan sebagai 'nasihat dan ketulusan hati' bagi mengelakkan salah faham masyarakat yang menyempitkan maksudnya kepada ceramah lisan semata-mata.",
      arabFatani:
        "Dalam ungkapan ulama Patani, makna 'nasihah' dihuraikan sebagai bersih hati daripada tipu daya (ghisy) serta menunaikan hak Allah, Rasul, pemimpin, dan awam.",
    },
    arabicLexiconRefs: [
      {
        book: 'Al-Nihayah fi Gharib al-Hadith wa al-Athar — Ibnu al-Athir',
        note: 'Menerangkan asal kata nasaha merujuk madu tulen yang ditapis daripada lilin (nasaha al-‘asal) dan jahitan kain yang kemas (nasaha al-tsaub).',
      },
      {
        book: "Lisan al-'Arab — Ibnu Manzur",
        note: 'Menguatkan bahawa nasihat bermakna memurnikan hati dan menyatukan kebaikan untuk pihak yang dinasihati.',
      },
      {
        book: "Mu'jam Maqayis al-Lughah — Ahmad bin Faris",
        note: 'Menetapkan dua paksi makna akar (ن-ص-ح): kesesuaian/rapat dan kemurnian tanpa campuran.',
      },
    ],
    dialectAndNuanceNote:
      "Struktur mubtada’ dan khabar ma’rifah 'Al-Dinu al-Nasihah' (الدِّينُ النَّصِيحَةُ) dalam ilmu balaghah menghasilkan qasr (penekanan utama), serupa gaya bahasa 'Al-Hajju ‘Arafah' yang menunjukkan tiang seri paling penting dalam agama.",
  },
  {
    id: 'lang_solat_jemaah',
    termArabic: 'صَلَاةُ الْجَمَاعَةِ / الطَّهُورُ',
    termMalay: 'Solat Berjemaah & Taharah',
    hadithIds: ['malik-431', 'syafii-15', 'ibnu-khuzaimah-1', 'daraquthni-40'],
    tokenIds: ['solat-jemaah'],
    topicFallback: 'Solat',
    perawiSpellingCheck: {
      canonical: 'Abdullah bin Umar bin Al-Khattab (عبد الله بن عمر) & Imam Malik bin Anas Al-Asbahi',
      variantsNote:
        'Dikekalkan ejaan piawai Bahasa Malaysia (Solat, Taharah, Ibnu Umar) sambil mengekalkan keselarasan makna dengan istilah Arab–Indonesia (Shalat, Thaharah) dan Jawi Fatani (Sembahyang Berjemaah).',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Menggunakan ejaan baku 'solat' dan 'berjemaah' serta 'darjat' mengikut piawaian Dewan Bahasa dan Pustaka serta JAKIM Malaysia.",
      arabIndonesia:
        "Bersamaan dengan istilah 'shalat jamaah' dan 'derajat' dalam rujukan fikah Indonesia tanpa mengubah maksud hukum dan fadhilat.",
      arabFatani:
        "Dalam kitab Jawi tradisi Patani seperti Munyatul Musolli (Syeikh Daud al-Fatani), turut dikenali dengan ungkapan 'sembahyang berjemaah' dan 'suci menyucikan' bagi lafaz tahur.",
    },
    arabicLexiconRefs: [
      {
        book: "Lisan al-'Arab — Ibnu Manzur",
        note: "Membezakan wazan 'tahur' (طَهُور — berbaris fathah: zat air yang suci lagi menyucikan) dengan 'tuhur' (طُهُور — berbaris dhammah: perbuatan bersuci).",
      },
      {
        book: 'Al-Qamus al-Muhith — Al-Fairuzabadi',
        note: "Menghuraikan lafaz 'fadh' (فَذّ) sebagai orang yang bersendirian, manakala 'jama’ah' ialah perhimpunan yang bersatu di bawah seorang imam.",
      },
      {
        book: 'Mughni al-Labib — Ibnu Hisyam',
        note: "Membincangkan penggunaan huruf jar 'bi' dalam ungkapan 'bi sab’in wa ‘isyrina darajah' untuk menunjukkan kadar lebihan yang nyata.",
      },
    ],
    dialectAndNuanceNote:
      "Perbezaan baris antara lughah 'tuhur' dan 'tahur' sangat penting dalam fiqah taharah; begitu juga perbezaan riwayat '25 darjat' dan '27 darjat' dalam hadis solat berjemaah merupakan variasi wajah riwayat sahih yang saling melengkapi menurut kondisi jemaah.",
  },
  {
    id: 'lang_infak_sedekah',
    termArabic: 'الْيَدُ الْعُلْيَا / الصَّدَقَةُ',
    termMalay: 'Tangan Di Atas (Infak & Sedekah)',
    hadithIds: ['baihaqi-7452'],
    tokenIds: ['infak-sedekah'],
    topicFallback: 'Puasa & Zakat',
    perawiSpellingCheck: {
      canonical: 'Imam Abu Bakr Ahmad bin Al-Husain Al-Baihaqi (أبو بكر البيهقي)',
      variantsNote:
        'Ejaan Al-Baihaqi diseragamkan (selaras variasi Bayhaqi / Al-Bayhaqiy dalam indeks antarabangsa dan Jawi).',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Metafora 'tangan di atas' diterjemahkan bersama penjelasan literal Nabi ﷺ iaitu tangan yang memberi/berinfak agar maksud kinayah mudah difahami.",
      arabIndonesia:
        "Selari dengan ungkapan 'tangan di atas lebih baik daripada tangan di bawah' dalam kajian fikah zakat dan infak Indonesia.",
      arabFatani:
        "Tradisi turath Patani menghuraikan 'al-yad al-‘ulya' sebagai golongan pemurah yang mendahulukan sedekah fardu (zakat) dan sunat demi menjaga maruah diri daripada meminta-minta.",
    },
    arabicLexiconRefs: [
      {
        book: 'Al-Nihayah fi Gharib al-Hadith wa al-Athar — Ibnu al-Athir',
        note: "Menjelaskan 'al-yad al-‘ulya' sebagai kiasan balaghah bagi sifat memberi (al-munfiqah) dan 'al-sufla' bagi sifat meminta (al-sa’ilah).",
      },
      {
        book: "Taj al-'Arus — Al-Zabidi",
        note: "Menghuraikan akar kata 'sadaqah' (ص-د-ق) yang berpunca daripada kejujuran iman pemberinya kepada janji Allah.",
      },
      {
        book: "Mu'jam Maqayis al-Lughah — Ahmad bin Faris",
        note: 'Menegaskan kaitan kukuh antara keteguhan makna sidq (benar) dan pengorbanan harta di jalan kebaikan.',
      },
    ],
    dialectAndNuanceNote:
      "Penggunaan kinayah dan muqabalah (kontras) antara 'al-‘ulya' (atas) dan 'al-sufla' (bawah) dalam balaghah Arab menanam rasa izzah (maruah diri) serta keutamaan berdikari dalam masyarakat.",
  },
  {
    id: 'lang_puasa_junnah',
    termArabic: 'الصِّيَامُ جُنَّةٌ / السَّحُورُ',
    termMalay: 'Puasa Sebagai Perisai & Sahur',
    hadithIds: ['nasai-2221', 'ibnu-khuzaimah-1938'],
    tokenIds: ['puasa-perisai'],
    perawiSpellingCheck: {
      canonical: 'Abu Hurairah Abdurrahman bin Sakhr Ad-Dausi (أبو هريرة الدوسي) & Imam Ahmad bin Syu’aib An-Nasa’i',
      variantsNote:
        'Ejaan An-Nasa’i (النَّسَائِي) mengekalkan hamzah di akhir nisbah kota Nasa di Khurasan; variasi Nasai / An-Nasaiy turut dikenal pasti.',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Lafaz 'junnah' diterjemahkan sebagai 'perisai' atau benteng pelindung daripada perbuatan maksiat dan azab neraka.",
      arabIndonesia:
        "Selaras dengan padanan 'puasa adalah perisai/tameng' serta perbezaan istilah 'sahur' (waktu/perbuatan) dan 'suhur' (makanan).",
      arabFatani:
        "Dalam kitab Jawi Fatani, istilah 'siyam' dijelaskan sebagai menahan diri daripada perkara membatalkan puasa berserta adab menjaga pancaindera daripada rafath (kata keji).",
    },
    arabicLexiconRefs: [
      {
        book: "Lisan al-'Arab — Ibnu Manzur",
        note: "Menjelaskan 'junnah' (جُنَّة — baris dhammah pada jim) bermaksud perisai yang menutupi dan melindungi pemakainya daripada bahaya.",
      },
      {
        book: 'Al-Nihayah fi Gharib al-Hadith wa al-Athar — Ibnu al-Athir',
        note: "Menghuraikan perbezaan 'sahur' (سَحُور — makanan sahur) dan 'suhur' (سُحُور — perbuatan bersahur) serta makna 'rafath' dan 'sakhab'.",
      },
      {
        book: 'Al-Qamus al-Muhith — Al-Fairuzabadi',
        note: 'Menerangkan makna akar (ج-ن-ن) yang semuanya berkisar pada makna tersembunyi, terlindung, dan tertutup rapi.',
      },
    ],
    dialectAndNuanceNote:
      "Perbezaan harakat pada perkataan 'jannah' (syurga), 'jinnah' (jin/kegilaan), dan 'junnah' (perisai) ialah contoh klasik ketelitian lughah Arab yang wajib dijaga barisnya dalam pembacaan hadis.",
  },
  {
    id: 'lang_istiqamah_dawam',
    termArabic: 'أَدْوَمُهَا وَإِنْ قَلَّ / الذِّكْرُ',
    termMalay: 'Istiqamah (Dawam) & Zikir Hati',
    hadithIds: ['ibnu-abi-syaibah-29164', 'ibnu-hibban-842', 'abu-daud-1522'],
    tokenIds: ['istiqamah', 'zikir-hati'],
    topicFallback: 'Doa & Zikir',
    perawiSpellingCheck: {
      canonical: 'Ummul Mukminin Aisyah binti Abi Bakr As-Siddiq (عائشة بنت أبي بكر) & Abu Musa Al-Asy’ari',
      variantsNote:
        'Menyelaraskan ejaan Aisyah / ‘Aisyah serta Al-Asy’ari / Al-Ash’ari supaya konsisten antara sanad hadis, direktori Rijal, dan Fasal Tauhid.',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Lafaz 'adwamuha' diterjemahkan sebagai 'yang paling berterusan (istiqamah)' agar makna kelangsungan amal mudah difahami pembaca Malaysia.",
      arabIndonesia:
        "Padanan 'yang paling langgeng/kontinu meskipun sedikit' mengekalkan makna konsistensi amalan tanpa jemu.",
      arabFatani:
        "Dalam tradisi tasawwuf dan wirid Patani, konsep 'dawam' disebut sebagai berkekalan atas taat (mudawamah) yang menghidupkan hati bersama zikrullah.",
    },
    arabicLexiconRefs: [
      {
        book: "Taj al-'Arus — Al-Zabidi",
        note: "Menghuraikan akar (د-و-م) bermakna tetap, tenang, dan berpanjangan tanpa terputus.",
      },
      {
        book: "Al-Khasha'is — Ibnu Jinni",
        note: "Menerangkan daya retorik tasybih (perumpamaan) antara 'orang hidup' dan 'orang mati' bagi orang berzikir versus orang lalai.",
      },
      {
        book: 'Mughni al-Labib — Ibnu Hisyam',
        note: "Menjelaskan gaya syarat 'wa in qalla' (وَإِنْ قَلَّ) sebagai ungkapan wasliyyah yang menegaskan nilai kualiti melampaui kuantiti.",
      },
    ],
    dialectAndNuanceNote:
      "Ungkapan 'wa in qalla' menggunakan struktur syarat yang ringkas (ijaz) dalam balaghah nabawiyyah, menyampaikan motivasi besar bahawa amalan ringan yang konsisten mengatasi amalan berat yang terhenti.",
  },
  {
    id: 'lang_manfaat_akhlak',
    termArabic: 'أَنْفَعُهُمْ لِلنَّاسِ / الرِّفْقُ',
    termMalay: 'Manfaat Kepada Manusia, Akhlak & Kelembutan',
    hadithIds: ['thabrani-13646', 'hakim-7310', 'muslim-2577', 'ahmad-23489'],
    tokenIds: ['manfaat-manusia'],
    topicFallback: 'Akhlak',
    perawiSpellingCheck: {
      canonical: 'Imam Sulaiman bin Ahmad Ath-Thabrani (سليمان بن أحمد الطبراني)',
      variantsNote:
        'Nisbah Ath-Thabrani (merujuk kota Tabariyyah di Syam) diseragamkan berbanding variasi At-Tabarani / Thabarani agar tidak keliru dengan Imam At-Tabari (mufassir dari Tabaristan).',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Menterjemahkan 'anfa’uhum lin-nas' sebagai 'yang paling bermanfaat bagi manusia' dan 'al-rifq' sebagai kelembutan serta hikmah dalam pergaulan.",
      arabIndonesia:
        "Selaras dengan ungkapan 'sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lain' dalam literatur akhlak Indonesia.",
      arabFatani:
        "Ulama Patani menggandingkan makna 'manfaat bagi manusia' dengan konsep ihsan dan rahmat sesama makhluk tanpa membezakan darjat keturunan.",
    },
    arabicLexiconRefs: [
      {
        book: "Lisan al-'Arab — Ibnu Manzur",
        note: "Menghuraikan 'al-rifq' (الرِّفْق) sebagai lawan kepada kekasaran ('unf), merangkumi kelunakan tutur kata dan kebijaksanaan bertindak.",
      },
      {
        book: 'Al-Nihayah fi Gharib al-Hadith wa al-Athar — Ibnu al-Athir',
        note: "Menerangkan keluasan lafaz 'al-nas' (النَّاس) dalam hadis khidmat sosial yang merangkumi seluruh manusia secara umum.",
      },
      {
        book: 'Al-Qamus al-Muhith — Al-Fairuzabadi',
        note: "Menjelaskan makna 'nafa’a' (ن-ف-ع) sebagai segala kebaikan yang sampai kesannya dan menolak mudarat daripada orang lain.",
      },
    ],
    dialectAndNuanceNote:
      "Penggunaan lafaz umum 'al-nas' (manusia) bukannya 'al-muslimin' sahaja dalam matan Ath-Thabrani merupakan kehalusan pilihan lafaz (intikhab al-lafz) yang menonjolkan rahmat Islam sejagat.",
  },
  {
    id: 'lang_halal_muamalat',
    termArabic: 'الْحَلَالُ بَيِّنٌ / لَا ضَرَرَ وَلَا ضِرَارَ',
    termMalay: 'Halal Jelas, Muamalat & Larangan Mudarat',
    hadithIds: ['ibnu-majah-2341', 'malik-1609', 'bukhari-2076', 'daraquthni-3079'],
    topicFallback: 'Muamalat',
    perawiSpellingCheck: {
      canonical: 'Imam Ali bin Umar Ad-Daraquthni (علي بن عمر الدارقطني) & Imam Ibnu Majah Al-Qazwini',
      variantsNote:
        'Ejaan Ad-Daraquthni merujuk kawasan Dar al-Qutn di Baghdad; variasi Daraqutni / Ad-Daraqutniy turut diselaraskan.',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Membezakan 'darar' (kemudaratan awal) dan 'dirar' (tindak balas memudaratkan) dengan istilah jelas dalam kaedah fikah muamalat Bahasa Malaysia.",
      arabIndonesia:
        "Selaras dengan kaedah fikah 'tidak boleh menimbulkan bahaya dan tidak boleh membalas bahaya dengan bahaya' dalam kitab muamalat Indonesia.",
      arabFatani:
        "Dalam kitab Jawi Fatani (bab buyu’ dan syubhat), kata 'samhan' diterjemah sebagai bertolak ansur dan bermurah hati ketika berjual beli dan menuntut hutang.",
    },
    arabicLexiconRefs: [
      {
        book: 'Al-Nihayah fi Gharib al-Hadith wa al-Athar — Ibnu al-Athir',
        note: "Memperincikan perbezaan halus antara 'darar' (مضرة — mengenakan mudarat tanpa sebab) dan 'dirar' (مفاعلة — saling membalas mudarat).",
      },
      {
        book: "Mu'jam Maqayis al-Lughah — Ahmad bin Faris",
        note: "Menghuraikan akar (س-م-ح) pada lafaz 'samhan' sebagai kelapangan dada, kemudahan, dan tiada kesempitan dalam urus niaga.",
      },
      {
        book: "Al-Khasha'is — Ibnu Jinni",
        note: "Menjelaskan kekuatan larangan mutlak melalui 'la al-nafiyah lil-jins' (لَا ضَرَرَ) yang menafikan keseluruhan jenis kemudaratan dalam syarak.",
      },
    ],
    dialectAndNuanceNote:
      "Gandingan dua wazan berbeza 'darar' dan 'dirar' merupakan mukjizat keringkasan bahasa (jawami’ al-kalim) yang melahirkan salah satu daripada lima kaedah fiqah terbesar: Al-Dararu Yuzal.",
  },
  {
    id: 'lang_adab_sosial',
    termArabic: 'الْأَدَبُ / حَقُّ الْجَارِ وَالضَّيْفِ',
    termMalay: 'Adab Sosial, Jiran & Memanfaatkan Masa',
    hadithIds: ['hakim-7846', 'syafii-890'],
    topicFallback: 'Adab & Keluarga',
    perawiSpellingCheck: {
      canonical: 'Imam Muhammad bin Idris Asy-Syafi’i (الشافعي) & Imam Al-Hakim An-Naisaburi',
      variantsNote:
        'Menyelaraskan ejaan Asy-Syafi’i / Syafie / Al-Shafi’i serta An-Naisaburi / An-Nisaburi supaya konsisten di semua modul.',
    },
    nusantaraTraditions: {
      arabMelayu:
        "Menggunakan istilah 'menyantuni', 'memuliakan tetamu', dan 'adab kejiranan' sesuai laras bahasa sopan Malaysia.",
      arabIndonesia:
        "Selari dengan ungkapan 'menghormati tamu dan memuliakan tetangga' dalam terjemahan hadis adab Indonesia.",
      arabFatani:
        "Tradisi Jawi Patani menekankan istilah 'berbudi bahasa' dan 'memelihara hak jiran tetangga' sebagai tanda kesempurnaan iman kepada Allah dan Hari Akhirat.",
    },
    arabicLexiconRefs: [
      {
        book: "Lisan al-'Arab — Ibnu Manzur",
        note: "Menjelaskan akar kata 'adab' (أ-د-ب) berasal daripada ajakan kepada kebaikan dan himpunan budi pekerti mulia.",
      },
      {
        book: "Taj al-'Arus — Al-Zabidi",
        note: "Menghuraikan istilah 'ightanim' (اغْتَنِمْ) daripada kata ghanimah yang bermaksud merebut peluang berharga sebelum terlepas.",
      },
    ],
    dialectAndNuanceNote:
      "Ungkapan syarat 'man kana yu’minu billahi...' dalam gaya bahasa Arab berfungsi sebagai dorongan iman yang kuat (targhib) dan amaran lembut terhadap pengabaian adab sosial.",
  },
];

// Canonical Perawi spelling registry across Arab-Melayu, Arab-Indonesia, and Arab-Fatani traditions
export const PERAWI_SPELLING_REGISTRY: Record<string, PerawiSpellingInfo> = {
  'umar-khattab': {
    canonical: 'Umar bin Al-Khattab al-Adawi (عمر بن الخطاب العدوي)',
    variants: ['Umar bin Khaththab', 'Umar al-Khattab', 'Saidina Umar', 'Omar'],
    variantsNote:
      'Diseragamkan ejaan nama perawi secara konsisten merentas rujukan Arab–Melayu (Umar al-Khattab), Arab–Indonesia (Umar bin Khaththab), dan Arab–Fatani (Saidina ‘Umar al-Khattab).',
  },
  'abu-hurairah': {
    canonical: 'Abu Hurairah Abdurrahman bin Sakhr Ad-Dausi (أبو هريرة الدوسي)',
    variants: ['Abu Hurayrah', 'Abdurrahman bin Shakhr', 'Abu Hurairah r.a.'],
    variantsNote:
      'Ejaan piawai Melayu/Indonesia menggunakan Abu Hurairah; variasi transliterasi antarabangsa ialah Abu Hurayrah.',
  },
  'utsman-affan': {
    canonical: 'Utsman bin Affan Al-Umawi (عثمان بن عفان الأموي)',
    variants: ['Othman bin Affan', 'Usman bin Affan', 'Saidina Uthman'],
    variantsNote:
      'Dalam rujukan Melayu lazim disebut Uthman/Othman, manakala tradisi Indonesia/transliterasi Arab menulis Utsman/Usman; merujuk tokoh Khalifah ke-3 yang sama.',
  },
  aisyah: {
    canonical: 'Aisyah binti Abi Bakr As-Siddiq (عائشة بنت أبي بكر)',
    variants: ["'Aisyah", 'Aishah', 'Siti Aisyah', 'Saidatina Aisyah'],
    variantsNote:
      'Konsisten antara ejaan Arab–Melayu (Aisyah/Aishah), Arab–Indonesia (‘Aisyah), dan Jawi Fatani (Saidatina ‘Aisyah r.a.).',
  },
  'ibnu-umar': {
    canonical: 'Abdullah bin Umar bin Al-Khattab (عبد الله بن عمر)',
    variants: ['Ibnu Umar', 'Ibn Umar', 'Abdullah ibn Umar'],
    variantsNote:
      'Dibezakan dengan tegas daripada Abdullah bin ‘Amr bin Al-‘As supaya rantaian sanad tidak terkeliru.',
  },
  'imam-bukhari': {
    canonical: 'Imam Muhammad bin Ismail Al-Bukhari (الإمام البخاري)',
    variants: ['Bukhori', 'Al-Bukhary', 'Imam Bukhari'],
    variantsNote:
      'Nisbah kepada kota Bukhara; diseragamkan sebagai Al-Bukhari merentas rujukan Melayu, Indonesia (kadangkala Bukhori), dan Jawi Fatani.',
  },
  'imam-muslim': {
    canonical: 'Imam Muslim bin Al-Hajjaj An-Naisaburi (الإمام مسلم النيسابوري)',
    variants: ['Imam Muslim', 'An-Nisaburi', 'Al-Qusyairi'],
    variantsNote:
      'Nisbah An-Naisaburi (kota Naisabur di Khurasan) diseragamkan agar selari dengan tokoh Imam Al-Hakim An-Naisaburi.',
  },
  'imam-abu-daud': {
    canonical: 'Imam Abu Daud Sulaiman bin Al-Asy’ats As-Sijistani (أبو داود السجستاني)',
    variants: ['Abu Dawud', 'Abu Daud', 'As-Sijistani'],
    variantsNote:
      'Ejaan Arab–Melayu menggunakan Abu Daud manakala sebahagian rujukan Arab–Indonesia menggunakan Abu Dawud; kedua-duanya merujuk pengarang Sunan Abu Daud.',
  },
  'imam-tirmidzi': {
    canonical: 'Imam Abu Isa Muhammad bin Isa At-Tirmidzi (الترمذي)',
    variants: ['At-Tirmizi', 'At-Turmudzi', 'Tirmidzi', 'Tirmizi'],
    variantsNote:
      'Nisbah kepada kota Tirmidz; terdapat tiga lafaz masyhur dalam kamus lughah (Tirmidzi, Tirmizi, Turmudzi) dengan sebutan piawai At-Tirmidzi.',
  },
  'imam-nasai': {
    canonical: "Imam Ahmad bin Syu'aib An-Nasa'i (النسائي)",
    variants: ['An-Nasai', 'An-Nasa’iy', 'Nasai'],
    variantsNote:
      'Nisbah kepada kota Nasa di Khurasan; mengekalkan tanda hamzah (An-Nasa’i) bagi ketepatan sebutan Arab.',
  },
  'imam-syafii': {
    canonical: "Imam Muhammad bin Idris Asy-Syafi'i (الإمام الشافعي)",
    variants: ['Al-Syafie', 'Asy-Syafii', 'Syafie', "Al-Shafi'i"],
    variantsNote:
      'Diseragamkan sebagai Asy-Syafi’i (turut dikenali sebagai Imam Syafie dalam ejaan Melayu tradisional dan Jawi Fatani).',
  },
  'imam-baihaqi': {
    canonical: 'Imam Abu Bakr Ahmad bin Al-Husain Al-Baihaqi (الإمام البيهقي)',
    variants: ['Al-Bayhaqi', 'Baihaqi', 'Al-Baihaqiy'],
    variantsNote:
      'Nisbah kepada kawasan Baihaq di Khurasan; konsisten di seluruh rujukan Melayu, Indonesia, dan Fatani.',
  },
  'imam-thabrani': {
    canonical: 'Imam Sulaiman bin Ahmad Ath-Thabrani (الإمام الطبراني)',
    variants: ['At-Tabarani', 'Ath-Thabarani', 'Thabrani', 'Tabarani'],
    variantsNote:
      'Nisbah kepada kota Tabariyyah di Syam; dibezakan daripada Imam Ibnu Jarir At-Tabari (ahli tafsir).',
  },
  'imam-daraquthni': {
    canonical: 'Imam Ali bin Umar Ad-Daraquthni (الإمام الدارقطني)',
    variants: ['Ad-Daraqutni', 'Daraquthni', 'Daraqutni'],
    variantsNote:
      'Nisbah kepada perkampungan Dar al-Qutn di Baghdad; mengekalkan huruf tha’ (th) bagi ketepatan transliterasi Arab.',
  },
  'abu-musa': {
    canonical: "Abu Musa Abdullah bin Qais Al-Asy'ari (أبو موسى الأشعري)",
    variants: ["Al-Ash'ari", 'Abu Musa Asyari', 'Al-Asy’ari'],
    variantsNote:
      'Nisbah kabilah Al-Asy’ar dari Yaman (juga leluhur Imam Abu Al-Hasan Al-Asy’ari); diseragamkan ejaannya di seluruh aplikasi.',
  },
};

export function getPerawiSpellingInfo(rijal: Rijal): PerawiSpellingInfo {
  if (PERAWI_SPELLING_REGISTRY[rijal.id]) {
    return PERAWI_SPELLING_REGISTRY[rijal.id];
  }
  return {
    canonical: `${rijal.nama} (${rijal.namaArab})`,
    variants: [rijal.nama, rijal.kunyah].filter(Boolean),
    variantsNote: `Ejaan nama, kunyah (${rijal.kunyah}), dan nisbah ${rijal.negeri} diseragamkan secara konsisten merentas rujukan Arab–Melayu, Arab–Indonesia, dan Arab–Fatani berdasarkan kitab Rijal muktabar.`,
  };
}

export function getLanguageReferenceForHadith(
  hadith: Hadith,
  perawi?: Rijal
): LanguageReferenceEntry {
  const byHadith = languageReferenceData.find((entry) =>
    entry.hadithIds?.includes(hadith.id)
  );
  if (byHadith) {
    return byHadith;
  }

  const byTopic =
    languageReferenceData.find((entry) => entry.topicFallback === hadith.topik) ??
    languageReferenceData[0];

  const perawiCanonical = perawi
    ? `${perawi.nama} (${perawi.namaArab})`
    : hadith.sanadChain[hadith.sanadChain.length - 1]
    ? `${hadith.sanadChain[hadith.sanadChain.length - 1].nama} (${hadith.sanadChain[hadith.sanadChain.length - 1].namaArab})`
    : byTopic.perawiSpellingCheck.canonical;

  return {
    ...byTopic,
    perawiSpellingCheck: {
      canonical: perawiCanonical,
      variantsNote: perawi
        ? getPerawiSpellingInfo(perawi).variantsNote
        : byTopic.perawiSpellingCheck.variantsNote,
    },
  };
}

export function getLanguageReferenceForToken(
  hadith: Hadith,
  token: MatanPinpointToken,
  perawi?: Rijal
): LanguageReferenceEntry {
  const byToken = languageReferenceData.find((entry) =>
    entry.tokenIds?.includes(token.id)
  );
  if (byToken) return byToken;
  return getLanguageReferenceForHadith(hadith, perawi);
}

export interface SighahLinguisticNote {
  sighah: string;
  meaningMs: string;
  count: number;
}

export interface HadithLanguageAuditResult {
  honorificPreserved: boolean;
  taraddhiDetected: string[];
  honorificAuditNote: string;
  sighahBreakdown: SighahLinguisticNote[];
  kinshipAndDualNotes: string[];
  narrativeSeparationNotes: string[];
  malaysianBakuNote: string;
  kunaDistinctionNote: string;
}

const SIGHAH_MEANING_MS: Record<string, string> = {
  haddathana: 'حَدَّثَنَا / حَدَّثَنِي — Tasrih bi al-sama’ (mendengar secara langsung daripada guru; darjat penyampaian tertinggi)',
  akhbarana: 'أَخْبَرَنَا / أَخْبَرَنِي — Pengkhabaran langsung melalui bacaan di hadapan guru atau talaqqi muttasil',
  "sami'tu": 'سَمِعْتُ — Pengakuan pendengaran langsung yang menolak syubhah tadlis',
  "'an": 'عَنْ — Lafaz mu’an’an (daripada); sah bersambung apabila perawi bebas tadlis serta sabit liqa’/mu’asarah',
  anna: 'أَنَّ — Lafaz mu’annan (bahawa); dinilai mengikut kaedah liqa’ dan ketiadaan tadlis',
  qala: 'قَالَ — Lafaz penyampaian/nukilan; disemak bersama konteks guru-murid dan bukti sama’',
};

export function analyzeHadithLanguageAudit(
  hadith: Hadith,
  sanadEval: {
    resolvedNarrators: Array<{
      sighah_ada: string;
      kinshipRelation?: string;
      kinshipResolvedVia?: string;
      splitFromDual?: string;
      profile: { nasab: string };
    }>;
    separatedNarrativeClauses?: Array<{ rawClause: string; cleanedNarrator?: string; isStoryParticipant: boolean }>;
  }
): HadithLanguageAuditResult {
  const fullArabic = `${hadith.sanadArab ?? ''} ${hadith.matanArab ?? ''}`;
  const fullMalay = `${hadith.sanadTerjemahan ?? ''} ${hadith.terjemahan ?? ''}`;

  const taraddhiMatches = Array.from(
    new Set(
      (
        fullArabic.match(
          /ر[\u064B-\u065F\u0670\u0640]*ض[\u064B-\u065F\u0670\u0640]*ي[\u064B-\u065F\u0670\u0640]*\s+ا[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ل[\u064B-\u065F\u0670\u0640]*ه[\u064B-\u065F\u0670\u0640]*\s+ع[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*(?:ه[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*ا|ه[\u064B-\u065F\u0670\u0640]*م[\u064B-\u065F\u0670\u0640]*|ه[\u064B-\u065F\u0670\u0640]*ن[\u064B-\u065F\u0670\u0640]*|ه[\u064B-\u065F\u0670\u0640]*ا|ه[\u064B-\u065F\u0670\u0640]*)/g
        ) ?? []
      ).map((m) => m.trim())
    )
  );

  const hasProphetHonorific =
    /Rasulullah\s*ﷺ|Nabi\s*ﷺ|ﷺ/.test(fullMalay) || /ﷺ|\uFDFA/.test(fullArabic);

  const honorificAuditNote =
    taraddhiMatches.length > 0
      ? `Gelaran hormat Rasulullah ﷺ serta lafaz taraddhi Arab asal (${taraddhiMatches.join(' · ')}) dipelihara tepat mengikut dhamir jamak/mu’annath/mufrad tanpa pemotongan sewenang-wenangnya.`
      : 'Gelaran hormat Rasulullah ﷺ dan struktur lafaz Arab asal dipelihara utuh mengikut adab periwayatan hadis dan piawaian Bahasa Melayu Malaysia.';

  const sighahCounts = new Map<string, number>();
  const kinshipAndDualNotes: string[] = [];

  for (const n of sanadEval.resolvedNarrators) {
    sighahCounts.set(n.sighah_ada, (sighahCounts.get(n.sighah_ada) ?? 0) + 1);
    if (n.kinshipRelation) {
      kinshipAndDualNotes.push(
        `Rujukan kekeluargaan "${n.kinshipRelation}" diselesaikan kepada ${n.profile.nasab} (${
          n.kinshipResolvedVia === 'explicit_name' ? 'Langkah A — Nama Eksplisit' : 'Langkah B — Susur Galur Sanad'
        }).`
      );
    }
    if (n.splitFromDual) {
      kinshipAndDualNotes.push(
        `Lafaz dwi-perawi "كِلَاهُمَا" (kedua-duanya) dipecahkan kepada entiti bebas ${n.profile.nasab} bagi penilaian sanad berasingan.`
      );
    }
  }

  const sighahBreakdown: SighahLinguisticNote[] = Array.from(sighahCounts.entries()).map(
    ([sighah, count]) => ({
      sighah,
      meaningMs: SIGHAH_MEANING_MS[sighah] ?? 'Lafaz penyampaian sanad Arab muktabar',
      count,
    })
  );

  const narrativeSeparationNotes = (sanadEval.separatedNarrativeClauses ?? []).map((c) =>
    c.cleanedNarrator
      ? `Pemisahan lafaz pengenalan/kata kerja (“${c.rawClause}”) → nama perawi bersih: ${c.cleanedNarrator}.`
      : c.isStoryParticipant
      ? `Pemisahan watak kisah matan (“${c.rawClause}”) daripada rantaian perawi sanad.`
      : `Pemisahan frasa keadaan/naratif Sahabat (“${c.rawClause}”) daripada senarai perawi.`
  );

  return {
    honorificPreserved: hasProphetHonorific,
    taraddhiDetected: taraddhiMatches,
    honorificAuditNote,
    sighahBreakdown,
    kinshipAndDualNotes,
    narrativeSeparationNotes,
    malaysianBakuNote:
      'Piawaian Bahasa Melayu Malaysia (DBP & JAKIM): menggunakan istilah baku seperti solat, wuduk, hadis, sahih, da’if, fikah, daripada, dan kerana — mengelakkan campuran istilah tidak piawai sambil mengekalkan rujukan silang tradisi Arab–Melayu, Arab–Indonesia dan Jawi Fatani.',
    kunaDistinctionNote:
      'Semakan 5 Kitab Al-Kuna membezakan secara tegas antara dua tokoh Al-Hakim: Abu Ahmad al-Hakim al-Kabir (w. 378 H, pengarang Al-Kuna wa al-Asma’) dan muridnya Imam al-Hakim al-Naisaburi Abu ‘Abdillah (w. 405 H, pengarang Al-Kuna & Al-Mustadrak).',
  };
}

