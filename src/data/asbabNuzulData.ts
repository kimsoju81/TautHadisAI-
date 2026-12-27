import { ASBAB_EXTRA_WAHIDI } from './asbabExtraWahidi';
import { ASBAB_EXTRA_SUYUTI } from './asbabExtraSuyuti';
import {
  ASBAB_EXTRA_NISABURI,
  ASBAB_EXTRA_IKK,
  ASBAB_EXTRA_WADII,
  ASBAB_EXTRA_HILALI,
} from './asbabExtraFourBooks';

export interface AsbabEntry {
  id: string;
  surah: string;
  noAyat: string;
  tema?: string;
  statusRiwayat?: 'Sahih' | 'Hasan' | 'Tahqiq Ulama';
  ayatArab: string;
  terjemahanAyat: string;
  ringkasanAsbab: string;
  sumberRiwayat: string;
}

export interface AsbabKitab {
  id: string;
  urutan: number;
  nama: string;
  namaArab: string;
  pengarang: string;
  tahunWafat: string;
  cakupan?: string;
  metodologi: string;
  keistimewaan: string;
  warnaLencana: string;
  entri: AsbabEntry[];
}

export const ASBAB_NUZUL_DATA: AsbabKitab[] = [
  {
    id: 'al-wahidi',
    urutan: 1,
    nama: 'Asbab al-Nuzul',
    namaArab: 'أسباب النزول للواحدي',
    pengarang: "Imam Abu al-Hasan 'Ali bin Ahmad al-Wahidi",
    tahunWafat: 'w. 468 H',
    cakupan: 'Al-Baqarah hingga An-Nas (84 Surah)',
    metodologi:
      'Karya terawal dan paling masyhur yang mengkhususkan penghimpunan riwayat sebab turun ayat Al-Quran mengikut tertib mushaf berserta sanad lengkap.',
    keistimewaan:
      'Menjadi sumber rujukan asas kepada hampir seluruh karya Asbab al-Nuzul yang datang selepasnya dengan penekanan bahawa sebab nuzul hanya diambil melalui riwayat yang sahih daripada saksi zaman wahyu.',
    warnaLencana: '#D8EDE1',
    entri: [
      {
        id: 'wahidi-1',
        surah: 'Al-Baqarah',
        noAyat: '2:115',
        tema: 'Ibadah & Kiblat',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَلِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ ۚ إِنَّ اللَّهَ وَاسِعٌ عَلِيمٌ',
        terjemahanAyat:
          'Dan Allah jualah yang memiliki timur dan barat, maka ke mana sahaja kamu arahkan diri (ke kiblat untuk menghadap Allah) maka di situlah arah yang diredai Allah; sesungguhnya Allah Maha Luas (rahmat-Nya dan limpah kurnia-Nya), lagi sentiasa Mengetahui.',
        ringkasanAsbab:
          'Diriwayatkan daripada Ibnu Umar r.a. bahawa ayat ini turun berkaitan solat sunat yang dilakukan musafir di atas tunggangan mengikut arah perjalanannya. Dalam riwayat lain daripada Amir bin Rabi’ah, para sahabat pernah bersolat pada malam gelap gelita tanpa mengetahui arah kiblat yang tepat lalu didapati arahnya sedikit tersasar selepas subuh, maka turunlah ayat ini sebagai rahmat dan kelonggaran.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Jami’ At-Tirmidzi (dinukil Al-Wahidi).',
      },
      {
        id: 'wahidi-2',
        surah: 'Al-Baqarah',
        noAyat: '2:256',
        tema: 'Akidah & Kebebasan Beragama',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ',
        terjemahanAyat:
          'Tidak ada paksaan dalam agama (Islam), kerana sesungguhnya telah nyata kebenaran (Islam) daripada kesesatan (kufur).',
        ringkasanAsbab:
          'Diriwayatkan daripada Ibnu Abbas r.a. bahawa sebelum Islam, sebahagian wanita Ansar yang anak-anaknya sering meninggal dunia bernazar menyerahkan anak yang hidup untuk dibesarkan dalam komuniti Yahudi Bani Nadhir. Apabila Bani Nadhir diusir dari Madinah dan kaum Ansar ingin memaksa anak-anak mereka memeluk Islam, turunlah ayat ini melarang paksaan dalam memilih akidah.',
        sumberRiwayat: 'Riwayat Sunan Abu Daud & Ibnu Jarir At-Tabari.',
      },
      {
        id: 'wahidi-3',
        surah: 'Al-Baqarah',
        noAyat: '2:144',
        tema: 'Ibadah & Kiblat',
        statusRiwayat: 'Sahih',
        ayatArab:
          'قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ ۖ فَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَاهَا ۚ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ',
        terjemahanAyat:
          'Kerap kali Kami melihat engkau (wahai Muhammad) berulang-ulang menengadah ke langit, maka Kami benarkan engkau berpaling menghadap kiblat yang engkau sukai. Oleh itu palingkanlah mukamu ke arah Masjidil Haram (tempat letaknya Kaabah).',
        ringkasanAsbab:
          'Setelah berhijrah ke Madinah, Nabi ﷺ bersolat menghadap Baitulmaqdis selama sekitar enam belas atau tujuh belas bulan sedangkan hati baginda sangat merindui kiblat Nabi Ibrahim a.s. iaitu Kaabah di Makkah. Baginda sering menengadah ke langit menanti wahyu, lalu turun ayat ini mengarahkan pertukaran kiblat ke Masjidil Haram.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim daripada Al-Bara’ bin Azib r.a.',
      },
      {
        id: 'wahidi-4',
        surah: 'Al-Baqarah',
        noAyat: '2:158',
        tema: 'Haji & Umrah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَن يَطَّوَّفَ بِهِمَا',
        terjemahanAyat:
          'Sesungguhnya Safa dan Marwah itu adalah sebahagian daripada syiar (lambang) agama Allah; maka sesiapa yang menunaikan ibadat Haji ke Baitullah atau mengerjakan Umrah, maka tiadalah menjadi salah ia bersa’i (berjalan dengan berulang-alik) di antara keduanya.',
        ringkasanAsbab:
          'Urwah bin Az-Zubair bertanya kepada Ummul Mukminin Aisyah r.a. mengenai firman "tiada dosa bersa’i antara keduanya", menyangka sa’i tidak wajib. Aisyah menjelaskan bahawa pada zaman jahiliyyah kaum Ansar pernah menyembah berhala Manat di Musyallal dan berasa berdosa apabila bersa’i antara Safa dan Marwah setelah memeluk Islam, maka Allah menurunkan ayat ini mengesahkan sa’i sebagai syiar Allah yang disyariatkan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wahidi-5',
        surah: 'Al-Baqarah',
        noAyat: '2:187',
        tema: 'Puasa Ramadan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'أُحِلَّ لَكُمْ لَيْلَةَ الصِّيَامِ الرَّفَثُ إِلَىٰ نِسَائِكُمْ ۚ هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ',
        terjemahanAyat:
          'Dihalalkan bagi kamu pada malam hari puasa bercampur (bersetubuh) dengan isteri-isteri kamu. Isteri-isteri kamu itu adalah sebagai pakaian bagi kamu dan kamu pula sebagai pakaian bagi mereka.',
        ringkasanAsbab:
          'Pada peringkat awal pensyariatan puasa, seseorang yang tertidur selepas berbuka atau selepas solat Isyak tidak lagi dibenarkan makan, minum, atau bersama isterinya hingga malam berikutnya. Suatu hari Qais bin Sirmah Al-Ansari pengsan kerana keletihan bekerja tanpa sempat berbuka dan tertidur hingga keesokan harinya, manakala Umar bin Al-Khattab r.a. pula pernah bersama isterinya selepas Isyak lalu mengadu kepada Nabi ﷺ. Maka turunlah ayat ini memberikan kelonggaran sepanjang malam hingga terbit fajar.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari daripada Al-Bara’ bin Azib r.a.',
      },
      {
        id: 'wahidi-6',
        surah: "An-Nisa'",
        noAyat: '4:43',
        tema: 'Solat & Pengharaman Arak',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَقْرَبُوا الصَّلَاةَ وَأَنتُمْ سُكَارَىٰ حَتَّىٰ تَعْلَمُوا مَا تَقُولُونَ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman, janganlah kamu hampiri solat (mengerjakannya) sedang kamu dalam keadaan mabuk, hingga kamu sedar dan mengetahui akan apa yang kamu katakan.',
        ringkasanAsbab:
          'Diriwayatkan oleh Al-Wahidi daripada Ali bin Abi Talib r.a. bahawa sebelum pengharaman mutlak arak, Abdurrahman bin Auf r.a. pernah menjamu sahabat-sahabatnya makan dan minum arak. Apabila masuk waktu Maghrib dan seorang daripada mereka menjadi imam, bacaan Surah Al-Kafirun tersilap kerana kesan mabuk. Ayat ini turun melarang solat ketika mabuk sebelum turunnya ayat pengharaman mutlak khamar dalam Surah Al-Ma’idah.',
        sumberRiwayat: 'Riwayat Sunan Abu Daud, Jami’ At-Tirmidzi & Mustadrak Al-Hakim.',
      },
      {
        id: 'wahidi-7',
        surah: "Al-Ma'idah",
        noAyat: '5:3',
        tema: 'Kesempurnaan Syariat',
        statusRiwayat: 'Sahih',
        ayatArab:
          'الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا',
        terjemahanAyat:
          'Pada hari ini, Aku telah sempurnakan bagi kamu agama kamu, dan Aku telah cukupkan nikmat-Ku kepada kamu, dan Aku telah redakan Islam itu menjadi agama untuk kamu.',
        ringkasanAsbab:
          'Seorang lelaki Yahudi berkata kepada Umar bin Al-Khattab r.a.: "Wahai Amirul Mukminin, ada satu ayat dalam Kitab kamu yang sekiranya diturunkan kepada kami kaum Yahudi, nescaya hari turunnya kami jadikan hari perayaan." Umar menjawab bahawa beliau mengetahui hari dan tempat turunnya: ia turun kepada Rasulullah ﷺ pada petang hari Jumaat di Padang Arafah ketika Haji Wada’ (tahun 10 Hijrah).',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wahidi-8',
        surah: "Al-Isra'",
        noAyat: '17:85',
        tema: 'Ilmu & Hakikat Roh',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَيَسْأَلُونَكَ عَنِ الرُّوحِ ۖ قُلِ الرُّوحُ مِنْ أَمْرِ رَبِّي وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا',
        terjemahanAyat:
          'Dan mereka bertanya kepadamu tentang roh. Katakanlah: "Roh itu daripada perkara urusan Tuhanku; dan kamu tidak diberikan ilmu pengetahuan melainkan sedikit sahaja."',
        ringkasanAsbab:
          'Abdullah bin Mas’ud r.a. meriwayatkan bahawa beliau berjalan bersama Nabi ﷺ di kawasan kebun Madinah lalu sekumpulan orang Yahudi mencabar satu sama lain supaya bertanya baginda mengenai roh. Baginda diam sejenak bersandar pada pelepah tamar sementara wahyu turun, lalu baginda membacakan ayat ini yang menegaskan hakikat roh berada dalam urusan ilmu Allah.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wahidi-9',
        surah: 'Al-Masad',
        noAyat: '111:1–5',
        tema: 'Dakwah & Ujian Awal',
        statusRiwayat: 'Sahih',
        ayatArab:
          'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ ﴿١﴾ مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ ﴿٢﴾',
        terjemahanAyat:
          'Binasalah kedua-dua tangan Abu Lahab, dan binasalah ia bersama! Hartanya dan segala yang diusahakannya tidak dapat menolongnya.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa ketika turun perintah memberi peringatan kepada kaum kerabat, Nabi ﷺ naik ke Bukit Safa lalu menyeru suku-suku Quraisy dan mengingatkan mereka tentang azab Allah yang dahsyat. Bapa saudara baginda, Abu Lahab, mencemuh baginda dengan berkata: "Celakalah engkau sepanjang hari, apakah hanya kerana ini engkau mengumpulkan kami?" Maka turunlah Surah Al-Masad.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wahidi-10',
        surah: 'Al-Ikhlas',
        noAyat: '112:1–4',
        tema: 'Tauhid Murni',
        statusRiwayat: 'Hasan',
        ayatArab:
          'قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ﴿٤﴾',
        terjemahanAyat:
          'Katakanlah (wahai Muhammad): "(Tuhanku) ialah Allah Yang Maha Esa; Allah Yang menjadi tumpuan sekalian makhluk untuk memohon sebarang hajat; Ia tiada beranak, dan Ia pula tidak diperanakkan; dan tidak ada sesiapa pun yang serupa dengan-Nya."',
        ringkasanAsbab:
          'Diriwayatkan daripada Ubay bin Ka’ab r.a. bahawa kaum musyrikin berkata kepada Nabi ﷺ: "Wahai Muhammad, nyatakanlah kepada kami salasilah keturunan Tuhanmu." Maka Allah menurunkan Surah Al-Ikhlas untuk menegaskan keesaan Allah, kesempurnaan sifat As-Samad, serta kesucian-Nya daripada sebarang penyerupaan atau keturunan.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi, Musnad Ahmad & Al-Hakim.',
      },
      {
        id: 'wahidi-11',
        surah: 'Al-Baqarah',
        noAyat: '2:198',
        tema: 'Haji & Muamalat',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَيْسَ عَلَيْكُمْ جُنَاحٌ أَن تَبْتَغُوا فَضْلًا مِّن رَّبِّكُمْ',
        terjemahanAyat:
          'Tidaklah menjadi salah kamu mencari limpah kurnia (rezeki perniagaan) daripada Tuhan kamu (pada musim haji).',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa pasar-pasar jahiliyyah seperti ‘Ukaz, Majannah, dan Zul Majaz dibuka ketika musim haji. Setelah memeluk Islam, para sahabat berasa berdosa untuk berniaga semasa menunaikan haji sehingga turunlah ayat ini membenarkan urusan jual beli yang halal sepanjang musim haji.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sunan Abu Daud (dinukil Al-Wahidi).',
      },
      {
        id: 'wahidi-12',
        surah: 'Al-Baqarah',
        noAyat: '2:207',
        tema: 'Pengorbanan & Hijrah',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَمِنَ النَّاسِ مَن يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ ۗ وَاللَّهُ رَءُوفٌ بِالْعِبَادِ',
        terjemahanAyat:
          'Dan di antara manusia ada yang mengorbankan dirinya kerana mencari keredaan Allah semata-mata; dan Allah pula amat belas kasihan akan hamba-hamba-Nya.',
        ringkasanAsbab:
          'Ketika Suhaib bin Sinan Ar-Rumi r.a. hendak berhijrah ke Madinah, kaum musyrikin Quraisy menghalangnya daripada membawa harta kekayaan hasil penat lelahnya di Makkah. Suhaib sanggup menyerahkan seluruh simpanan emas dan hartanya asalkan dibenarkan berhijrah menyertai Rasulullah ﷺ. Apabila tiba di Madinah, Nabi ﷺ menyambutnya sambil bersabda: "Untung jual beli engkau wahai Abu Yahya!" lalu turun ayat ini.',
        sumberRiwayat: 'Riwayat Al-Hakim & Ibnu Abi Hatim daripada Sa’id bin Al-Musayyab.',
      },
      {
        id: 'wahidi-13',
        surah: 'Al-Baqarah',
        noAyat: '2:274',
        tema: 'Sedekah & Kebajikan',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'الَّذِينَ يُنفِقُونَ أَمْوَالَهُم بِاللَّيْلِ وَالنَّهَارِ سِرًّا وَعَلَانِيَةً فَلَهُمْ أَجْرُهُمْ عِندَ رَبِّهِمْ',
        terjemahanAyat:
          'Orang-orang yang membelanjakan (mendermakan) hartanya pada waktu malam dan siang, dengan cara sulit atau terbuka, maka mereka beroleh pahala di sisi Tuhan mereka.',
        ringkasanAsbab:
          'Al-Wahidi menukilkan riwayat daripada Ibnu Abbas r.a. berkaitan Saidina Ali bin Abi Talib r.a. yang hanya memiliki empat dirham; lalu beliau menyedekahkan satu dirham pada waktu malam, satu dirham pada waktu siang, satu dirham secara sembunyi, dan satu dirham secara terang-terangan, serta riwayat lain mengenai para sahabat yang membiayai kuda perang di jalan Allah.',
        sumberRiwayat: 'Riwayat Al-Wahidi, At-Tabari & Al-Mu’jam Al-Kabir Ath-Thabrani.',
      },
      {
        id: 'wahidi-14',
        surah: "Ali 'Imran",
        noAyat: '3:61',
        tema: 'Akidah & Dialog Antara Agama',
        statusRiwayat: 'Sahih',
        ayatArab:
          'فَمَنْ حَاجَّكَ فِيهِ مِن بَعْدِ مَا جَاءَكَ مِنَ الْعِلْمِ فَقُلْ تَعَالَوْا نَدْعُ أَبْنَاءَنَا وَأَبْنَاءَكُمْ وَنِسَاءَنَا وَنِسَاءَكُمْ وَأَنفُسَنَا وَأَنفُسَكُمْ ثُمَّ نَبْتَهِلْ',
        terjemahanAyat:
          'Kemudian sesiapa yang membantahmu (wahai Muhammad) mengenainya sesudah engkau beroleh pengetahuan yang benar, maka katakanlah kepada mereka: "Marilah kita menyeru anak-anak kami serta anak-anak kamu, dan perempuan-perempuan kami serta perempuan-perempuan kamu, dan diri kami serta diri kamu, kemudian kita bermohon kepada Allah dengan bersungguh-sungguh (bermubahalah)."',
        ringkasanAsbab:
          'Rombongan pendeta Nasrani Najran datang berdebat dengan Rasulullah ﷺ di Madinah mengenai kedudukan Nabi Isa a.s. Setelah hujah kebenaran dibentangkan namun mereka tetap berdegil, turunlah ayat perintah *mubahalah*. Keesokannya Nabi ﷺ keluar bersama Ali, Fatimah, Hasan, dan Husain r.a., menyebabkan rombongan Najran gentar lalu memilih perjanjian damai (*jizyah*).',
        sumberRiwayat: 'Riwayat Sahih Muslim & Jami’ At-Tirmidzi daripada Sa’ad bin Abi Waqqash r.a.',
      },
      {
        id: 'wahidi-15',
        surah: "Ali 'Imran",
        noAyat: '3:188',
        tema: 'Kejujuran & Riyak',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَا تَحْسَبَنَّ الَّذِينَ يَفْرَحُونَ بِمَا أَتَوا وَّيُحِبُّونَ أَن يُحْمَدُوا بِمَا لَمْ يَفْعَلُوا فَلَا تَحْسَبَنَّهُم بِمَفَازَةٍ مِّنَ الْعَذَابِ',
        terjemahanAyat:
          'Jangan sekali-kali engkau menyangka (wahai Muhammad) orang-orang yang bergembira dengan apa yang mereka telah lakukan, dan mereka pula suka dipuji dengan apa yang mereka tidak lakukan — jangan sekali-kali engkau menyangka mereka akan selamat daripada seksa.',
        ringkasanAsbab:
          'Abu Sa’id Al-Khudri r.a. meriwayatkan bahawa sekumpulan kaum munafik sengaja tinggal di Madinah apabila Rasulullah ﷺ keluar berperang, malah bergembira dengan kepayahan tentera Islam. Apabila baginda pulang, mereka mengemukakan alasan palsu serta bersumpah supaya tetap dipuji seolah-olah bersama perjuangan. Dalam riwayat Ibnu Abbas pula, ia turut merangkumi pendeta yang menyembunyikan sifat Nabi ﷺ namun tetap ingin disanjung sebagai ahli ilmu.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wahidi-16',
        surah: "An-Nisa'",
        noAyat: '4:19',
        tema: 'Hak Wanita & Kekeluargaan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا يَحِلُّ لَكُمْ أَن تَرِثُوا النِّسَاءَ كَرْهًا ۖ وَلَا تَعْضُلُوهُنَّ لِتَذْهَبُوا بِبَعْضِ مَا آتَيْتُمُوهُنَّ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman, tidak halal bagi kamu mewarisi perempuan-perempuan dengan jalan paksaan, dan janganlah kamu menyakiti mereka (dengan menahan dan menyusahkan mereka) kerana hendak mengambil balik sebahagian daripada apa yang kamu telah berikan kepadanya.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa pada zaman jahiliyyah, apabila seorang lelaki meninggal dunia, para waris lelakinya menganggap diri mereka lebih berhak ke atas balu si mati daripada keluarga wanita itu sendiri—sama ada mengahwininya tanpa mahar, mengahwinkannya kepada orang lain, atau menghalangnya berkahwin hingga merampas hartanya. Maka turunlah ayat ini membebaskan maruah wanita daripada adat zalim tersebut.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sunan Abu Daud.',
      },
      {
        id: 'wahidi-17',
        surah: "An-Nisa'",
        noAyat: '4:105',
        tema: 'Keadilan Kehakiman',
        statusRiwayat: 'Hasan',
        ayatArab:
          'إِنَّا أَنزَلْنَا إِلَيْكَ الْكِتَابَ بِالْحَقِّ لِتَحْكُمَ بَيْنَ النَّاسِ بِمَا أَرَاكَ اللَّهُ ۚ وَلَا تَكُن لِّلْخَائِنِينَ خَصِيمًا',
        terjemahanAyat:
          'Sesungguhnya Kami menurunkan kepadamu (wahai Muhammad) Kitab (Al-Quran) dengan membawa kebenaran, supaya engkau menghukum di antara manusia menurut apa yang Allah telah tunjukkan kepadamu; dan janganlah engkau menjadi pembela bagi orang-orang yang khianat.',
        ringkasanAsbab:
          'Qatadah bin An-Nu’man r.a. meriwayatkan kisah Tu’mah bin Ubairiq yang mencuri baju besi di Madinah lalu menyembunyikannya di rumah seorang lelaki Yahudi bernama Zaid bin As-Samin setelah terhidu jejak tepung. Kaum Tu’mah cuba membela Tu’mah di hadapan Rasulullah ﷺ dan menuduh lelaki Yahudi tersebut. Turunlah wahyu mendedahkan pengkhianatan Tu’mah serta membersihkan nama lelaki Yahudi yang tidak bersalah itu.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi & Mustadrak Al-Hakim.',
      },
      {
        id: 'wahidi-18',
        surah: "Al-Ma'idah",
        noAyat: '5:67',
        tema: 'Perlindungan Dakwah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الرَّسُولُ بَلِّغْ مَا أُنزِلَ إِلَيْكَ مِن رَّبِّكَ ۖ وَإِن لَّمْ تَفْعَلْ فَمَا بَلَّغْتَ رِسَالَتَهُ ۚ وَاللَّهُ يَعْصِمُكَ مِنَ النَّاسِ',
        terjemahanAyat:
          'Wahai Rasul Allah! Sampaikanlah apa yang telah diturunkan kepadamu daripada Tuhanmu; dan jika engkau tidak melakukannya, maka bermakna tiadalah engkau menyampaikan perutusan-Nya; dan Allah jualah akan memeliharamu daripada (kejahatan) manusia.',
        ringkasanAsbab:
          'Ummul Mukminin Aisyah r.a. meriwayatkan bahawa sebelum turun ayat ini, Nabi ﷺ sentiasa dikawal pada waktu malam kerana ancaman bunuh daripada musuh. Setelah turun ayat "Dan Allah jualah akan memeliharamu daripada manusia", baginda menjenguk kepala keluar dari khemah dan bersabda kepada para pengawal: "Wahai sekalian manusia, pulanglah kamu kerana sesungguhnya Allah telah menjamin pemeliharaanku."',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi & Mustadrak Al-Hakim.',
      },
      {
        id: 'wahidi-19',
        surah: 'Al-Anfal',
        noAyat: '8:17',
        tema: 'Pertolongan Allah di Badar',
        statusRiwayat: 'Hasan',
        ayatArab:
          'فَلَمْ تَقْتُلُوهُمْ وَلَٰكِنَّ اللَّهَ قَتَلَهُمْ ۚ وَمَا رَمَيْتَ إِذْ رَمَيْتَ وَلَٰكِنَّ اللَّهَ رَمَىٰ',
        terjemahanAyat:
          'Maka bukanlah kamu yang membunuh mereka, akan tetapi Allah jualah yang menyebabkan pembunuhan mereka. Dan bukanlah engkau (wahai Muhammad) yang melempar ketika engkau melempar, akan tetapi Allah jualah yang melempar.',
        ringkasanAsbab:
          'Ketika Perang Badar memuncak, Nabi ﷺ mengambil segenggam pasir atau batu kecil lalu melontarkannya ke arah tentera musyrikin sambil bersabda: "Syahatil wujuh!" (Buruklah wajah-wajah mereka!). Dengan izin Allah, debu lontaran itu masuk mengenai mata seluruh barisan tentera Quraisy sehingga kucar-kacir pertahanan mereka.',
        sumberRiwayat: 'Riwayat At-Tabari, Al-Baihaqi & Ibnu Abi Hatim daripada Ibnu Abbas r.a.',
      },
      {
        id: 'wahidi-20',
        surah: 'At-Taubah',
        noAyat: '9:79',
        tema: 'Keikhlasan Infak Orang Susah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'الَّذِينَ يَلْمِزُونَ الْمُطَّوِّعِينَ مِنَ الْمُؤْمِنِينَ فِي الصَّدَقَاتِ وَالَّذِينَ لَا يَجِدُونَ إِلَّا جُهْدَهُمْ فَيَسْخَرُونَ مِنْهُمْ',
        terjemahanAyat:
          'Orang-orang (munafik) yang mencela sebahagian daripada orang-orang yang beriman mengenai sedekah-sedekah yang mereka berikan dengan sukarela, dan mencela orang-orang yang tidak dapat (mengadakan apa-apa untuk disedekahkan) melainkan sedikit sekadar kemampuannya, serta mereka mengejek-ejeknya.',
        ringkasanAsbab:
          'Abu Mas’ud Al-Ansari r.a. meriwayatkan apabila Rasulullah ﷺ menyeru sedekah untuk Perang Tabuk, Abdurrahman bin Auf membawa separuh hartanya (4,000 dirham) lalu diejek kaum munafik sebagai riyak. Kemudian datang Abu ‘Aqil r.a. yang mengambil upah menimba air semalaman demi menyedekahkan satu sha’ (segantang) kurma, lalu diejek pula bahawa Allah tidak memerlukan kurma yang sedikit itu. Turunlah ayat ini membela keikhlasan kedua-duanya.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wahidi-21',
        surah: 'Hud',
        noAyat: '11:114',
        tema: 'Kafarah Dosa dengan Solat',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَأَقِمِ الصَّلَاةَ طَرَفَيِ النَّهَارِ وَزُلَفًا مِّنَ اللَّيْلِ ۚ إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ',
        terjemahanAyat:
          'Dan dirikanlah solat pada dua bahagian siang (pagi dan petang), dan pada waktu-waktu yang berhampiran dengannya daripada waktu malam. Sesungguhnya amal-amal kebajikan itu menghapuskan kejahatan.',
        ringkasanAsbab:
          'Abdullah bin Mas’ud r.a. meriwayatkan seorang lelaki telah mencium seorang wanita bukan mahram lalu berasa sangat menyesal dan mengaku kesilapannya kepada Rasulullah ﷺ. Ketika lelaki itu menunaikan solat berjemaah bersama baginda, turun ayat ini. Apabila lelaki itu bertanya adakah ia khusus untuk dirinya sahaja, Nabi ﷺ menjawab: "Bahkan untuk seluruh umatku yang melakukannya."',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wahidi-22',
        surah: "Al-Isra'",
        noAyat: '17:110',
        tema: 'Adab Bacaan Solat',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَلَا تَجْهَرْ بِصَلَاتِكَ وَلَا تُخَافِتْ بِهَا وَابْتَغِ بَيْنَ ذَٰلِكَ سَبِيلًا',
        terjemahanAyat:
          'Dan janganlah engkau nyaringkan bacaan doa atau solatmu, juga janganlah engkau perlahankannya, dan gunakanlah sahaja satu cara yang sederhana antara kedua-duanya.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan ketika Rasulullah ﷺ bersembunyi bersama para sahabat di Makkah dan baginda membaca Al-Quran dengan suara lantang semasa solat, kaum musyrikin yang mendengarnya mencaci Al-Quran dan Yang menurunkannya. Maka Allah memerintahkan agar bacaan tidak terlalu lantang sehingga mengundang cercaan musyrik, dan tidak pula terlalu perlahan sehingga tidak didengari para sahabat yang ingin menghafal.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wahidi-23',
        surah: 'Al-Hajj',
        noAyat: '22:19',
        tema: 'Sejarah Badar & Keteguhan Iman',
        statusRiwayat: 'Sahih',
        ayatArab:
          'هَٰذَانِ خَصْمَانِ اخْتَصَمُوا فِي رَبِّهِمْ ۖ فَالَّذِينَ كَفَرُوا قُطِّعَتْ لَهُمْ ثِيَابٌ مِّن نَّارٍ',
        terjemahanAyat:
          'Inilah dua golongan (mukmin dan kafir) yang berbantah-bantahan tentang Tuhan mereka; maka orang-orang yang kafir akan disediakan untuk mereka pakaian daripada api neraka.',
        ringkasanAsbab:
          'Abu Dzar Al-Ghifari r.a. bersumpah bahawa ayat ini turun berkaitan enam tokoh yang bertarung satu lawan satu sebelum Perang Badar bermula: Saidina Hamzah bin Abdul Muttalib, Ali bin Abi Talib, dan ‘Ubaidah bin Al-Harits r.a. daripada pihak mukminin berhadapan dengan ‘Utbah bin Rabi’ah, Syaibah bin Rabi’ah, dan Al-Walid bin ‘Utbah daripada pihak Quraisy.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wahidi-24',
        surah: "Al-Mu'minun",
        noAyat: '23:1–11',
        tema: 'Kejayaan Mukmin & Khusyuk',
        statusRiwayat: 'Hasan',
        ayatArab:
          'قَدْ أَفْلَحَ الْمُؤْمِنُونَ ﴿١﴾ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ ﴿٢﴾',
        terjemahanAyat:
          'Sesungguhnya berjayalah orang-orang yang beriman, iaitu mereka yang khusyuk dalam solatnya.',
        ringkasanAsbab:
          'Saidina Umar bin Al-Khattab r.a. meriwayatkan bahawa ketika wahyu turun kepada Nabi ﷺ, terdengar bunyi seperti dengungan lebah di sisi wajah baginda. Setelah selesai, baginda menghadap kiblat sambil berdoa agar Allah menambah nikmat dan kemuliaan umat Islam, lalu bersabda: "Telah diturunkan kepadaku sepuluh ayat; sesiapa yang melaksanakannya pasti masuk Syurga," lalu baginda membacakan permulaan Surah Al-Mu’minun.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi, Musnad Ahmad & Al-Hakim.',
      },
      {
        id: 'wahidi-25',
        surah: 'Al-Falaq',
        noAyat: '113:1–5',
        tema: 'Perlindungan & Ruqyah Syar’iyyah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِن شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾',
        terjemahanAyat:
          'Katakanlah (wahai Muhammad): "Aku berlindung kepada (Allah) Tuhan yang menciptakan sekalian makhluk, daripada bencana makhluk-makhluk yang Ia ciptakan... dan daripada kejahatan makhluk-makhluk yang menghembus-hembus pada simpulan-simpulan."',
        ringkasanAsbab:
          'Al-Wahidi dan para ahli hadis meriwayatkan peristiwa seorang Yahudi bernama Labid bin Al-A’sham yang menyihir Nabi ﷺ menggunakan sikat dan rambut yang disimpul pada mayang kurma lalu diletakkan di perigi Dzarwan. Allah mengutuskan Malaikat Jibril dan Mikail memberitahu lokasi simpulan itu serta menurunkan Surah Al-Falaq dan An-Nas; setiap kali baginda membaca satu ayat, terhurailah satu simpulan hingga baginda sembuh sepenuhnya.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim (berserta syarah Al-Wahidi).',
      },
      ...ASBAB_EXTRA_WAHIDI,
    ],
  },
  {
    id: 'al-suyuti',
    urutan: 2,
    nama: 'Lubab al-Nuqul fi Asbab al-Nuzul',
    namaArab: 'لباب النقول في أسباب النزول',
    pengarang: 'Imam Jalal al-Din al-Suyuti',
    tahunWafat: 'w. 911 H',
    cakupan: 'Al-Fatihah hingga An-Nas (90+ Surah)',
    metodologi:
      'Menyaring, meringkaskan, dan melengkapkan karya Al-Wahidi dengan membuang riwayat tidak berkaitan, menambah riwayat daripada Kutub Sittah, Musnad, dan kitab tafsir bil-ma’tsur serta menilai darjat sebahagian riwayat.',
    keistimewaan:
      'Sangat tersusun, padat, dan membezakan dengan jelas antara riwayat yang sahih, hasan, dan daif serta menyertakan sumber takhrij kitab hadis muktabar.',
    warnaLencana: '#E2F1E8',
    entri: [
      {
        id: 'suyuti-1',
        surah: 'Ad-Duha',
        noAyat: '93:1–3',
        tema: 'Wahyu & Pujukan Ilahi',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَالضُّحَىٰ ﴿١﴾ وَاللَّيْلِ إِذَا سَجَىٰ ﴿٢﴾ مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ ﴿٣﴾',
        terjemahanAyat:
          'Demi waktu dhuha. Dan malam apabila ia sunyi-sepi. Tuhanmu tidak meninggalkanmu, dan Ia tidak benci (kepadamu, sebagaimana yang dituduh oleh kaum musyrik).',
        ringkasanAsbab:
          'Diriwayatkan oleh Imam Al-Bukhari dan Muslim daripada Jundub bin Sufyan r.a. bahawa Nabi ﷺ pernah berasa kurang sihat sehingga tidak bangun solat malam dua atau tiga malam. Seorang wanita musyrik mengejek baginda dengan menyangka wahyu telah terputus, maka Allah menurunkan Surah Ad-Duha untuk menenangkan hati baginda.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-2',
        surah: 'Al-Hujurat',
        noAyat: '49:13',
        tema: 'Persaudaraan & Takwa',
        statusRiwayat: 'Hasan',
        ayatArab:
          'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ',
        terjemahanAyat:
          'Wahai umat manusia! Sesungguhnya Kami telah menciptakan kamu daripada lelaki dan perempuan, dan Kami telah menjadikan kamu berbagai bangsa dan bersuku puak supaya kamu berkenal-kenalan. Sesungguhnya semulia-mulia kamu di sisi Allah ialah orang yang lebih bertakwa di antara kamu.',
        ringkasanAsbab:
          'Imam As-Suyuti menukilkan riwayat Ibnu Abi Hatim bahawa pada hari Pembukaan Kota Makkah, Nabi ﷺ menyuruh Bilal bin Rabah r.a. naik ke atas Kaabah untuk melaungkan azan. Sebahagian penduduk Makkah memperlekehkan keturunan Bilal, lalu turun ayat ini menegaskan bahawa kemuliaan manusia hanya diukur melalui ketakwaan.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim & Al-Baihaqi.',
      },
      {
        id: 'suyuti-3',
        surah: 'Al-Baqarah',
        noAyat: '2:219',
        tema: 'Hukum Sosial & Kehidupan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَسْأَلُونَكَ عَنِ الْخَمْرِ وَالْمَيْسِرِ ۖ قُلْ فِيهِمَا إِثْمٌ كَبِيرٌ وَمَنَافِعُ لِلنَّاسِ وَإِثْمُهُمَا أَكْبَرُ مِن نَّفْعِهِمَا',
        terjemahanAyat:
          'Mereka bertanya kepadamu (wahai Muhammad) mengenai arak dan judi. Katakanlah: "Pada keduanya ada dosa besar dan ada pula beberapa manfaat bagi manusia tetapi dosa keduanya lebih besar daripada manfaatnya."',
        ringkasanAsbab:
          'Saidina Umar bin Al-Khattab r.a., Mu’adz bin Jabal, dan sekumpulan sahabat datang mengadu kepada Rasulullah ﷺ tentang kerosakan akal dan harta yang berpunca daripada arak dan judi, sambil berdoa: "Ya Allah, jelaskanlah kepada kami hukum arak dengan penjelasan yang memuaskan." Lalu turun ayat ini sebagai langkah awal mendidik masyarakat meninggalkan keduanya.',
        sumberRiwayat: 'Riwayat Sunan Abu Daud, At-Tirmidzi & An-Nasa’i.',
      },
      {
        id: 'suyuti-4',
        surah: "Ali 'Imran",
        noAyat: '3:103',
        tema: 'Kesatuan Ummah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا ۚ وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ كُنتُمْ أَعْدَاءً فَأَلَّفَ بَيْنَ قُلُوبِكُمْ',
        terjemahanAyat:
          'Dan berpegang teguhlah kamu sekalian kepada tali Allah (agama Islam), dan janganlah kamu bercerai-berai; dan kenanglah nikmat Allah kepada kamu ketika kamu bermusuh-musuhan (semasa jahiliyyah dahulu), lalu Allah menyatukan di antara hati kamu.',
        ringkasanAsbab:
          'Seorang Yahudi bernama Syas bin Qais berasa iri hati melihat kemesraan suku Aus dan Khazraj di bawah Islam. Beliau mengupah seorang pemuda membacakan syair-syair Perang Bu’ats sehingga kedua-dua suku hampir bertempur semula. Nabi ﷺ segera datang menasihati mereka agar tidak kembali kepada seruan jahiliyyah, lalu mereka berpelukan sambil menangis dan turunlah ayat ini.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Ibnu Abi Hatim daripada Zaid bin Aslam.',
      },
      {
        id: 'suyuti-5',
        surah: 'At-Taubah',
        noAyat: '9:118',
        tema: 'Taubat & Kejujuran',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَعَلَى الثَّلَاثَةِ الَّذِينَ خُلِّفُوا حَتَّىٰ إِذَا ضَاقَتْ عَلَيْهِمُ الْأَرْضُ بِمَا رَحُبَتْ وَضَاقَتْ عَلَيْهِمْ أَنفُسُهُمْ',
        terjemahanAyat:
          'Dan (Allah menerima pula taubat) tiga orang yang ditangguhkan (penerimaan taubat mereka) hingga apabila bumi yang luas ini terasa sempit kepada mereka, dan hati mereka pun merasa sempit.',
        ringkasanAsbab:
          'Ka’ab bin Malik r.a. menceritakan bahawa beliau, Murarah bin Ar-Rabi’, dan Hilal bin Umayyah r.a. berkata benar kepada Rasulullah ﷺ bahawa mereka tidak mempunyai alasan munasabah atas kelewatan menyertai Perang Tabuk. Setelah 50 malam dipulaukan sehingga bumi terasa sempit, Allah menurunkan ayat penerimaan taubat mereka sebelum Subuh.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim daripada Ka’ab bin Malik r.a.',
      },
      {
        id: 'suyuti-6',
        surah: 'Al-Ahzab',
        noAyat: '33:35',
        tema: 'Kemuliaan Mukmin & Mukminat',
        statusRiwayat: 'Hasan',
        ayatArab:
          'إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ ... أَعَدَّ اللَّهُ لَهُم مَّغْفِرَةً وَأَجْرًا عَظِيمًا',
        terjemahanAyat:
          'Sesungguhnya orang-orang Islam yang lelaki dan perempuan, dan orang-orang yang beriman lelaki dan perempuan... Allah telah menyediakan bagi mereka keampunan dan pahala yang besar.',
        ringkasanAsbab:
          'Imam As-Suyuti meriwayatkan daripada Ummu Salamah r.a. dan beberapa wanita Ansar yang bertanya: "Mengapa hanya kaum lelaki disebut secara zahir dalam Al-Quran sedangkan kami tidak disebut secara berasingan?" Maka Allah menurunkan ayat 35 Surah Al-Ahzab yang menyenaraikan sepuluh sifat mulia secara berpasangan bagi lelaki dan perempuan.',
        sumberRiwayat: 'Riwayat Musnad Ahmad, Jami’ At-Tirmidzi & An-Nasa’i.',
      },
      {
        id: 'suyuti-7',
        surah: 'Al-Hasyr',
        noAyat: '59:9',
        tema: 'Akhlak & Itsar',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَيُؤْثِرُونَ عَلَىٰ أَنفُسِهِمْ وَلَوْ كَانَ بِهِمْ خَصَاصَةٌ ۚ وَمَن يُوقَ شُحَّ نَفْسِهِ فَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ',
        terjemahanAyat:
          'Dan mereka juga mengutamakan orang-orang yang berhijrah itu lebih daripada diri mereka sendiri, sekalipun mereka dalam keadaan kekurangan dan amat memerlukan. Dan sesiapa yang menjaga serta memelihara dirinya daripada dipengaruhi oleh tabiat bakhilnya, maka merekalah orang-orang yang berjaya.',
        ringkasanAsbab:
          'Abu Hurairah r.a. meriwayatkan seorang lelaki datang kepada Nabi ﷺ dalam keadaan lapar. Seorang sahabat Ansar (Abu Talhah r.a.) membawanya pulang walaupun makanan di rumah hanya cukup untuk anak-anak kecil. Beliau meminta isterinya menidurkan anak-anak dan memadamkan pelita seolah-olah mereka makan bersama tetamu tersebut. Keesokannya Nabi ﷺ bersabda bahawa Allah kagum dengan perbuatan mereka lalu turun ayat ini.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-8',
        surah: "Al-Jumu'ah",
        noAyat: '62:11',
        tema: 'Adab Jumaat & Rezeki',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَإِذَا رَأَوْا تِجَارَةً أَوْ لَهْوًا انفَضُّوا إِلَيْهَا وَتَرَكُوكَ قَائِمًا ۚ قُلْ مَا عِندَ اللَّهِ خَيْرٌ مِّنَ اللَّهْوِ وَمِنَ التِّجَارَةِ',
        terjemahanAyat:
          'Dan apabila mereka mengetahui kedatangan barang-barang dagangan (yang baharu tiba) atau (mendengar) sesuatu hiburan, mereka bersurai menuju kepadanya dengan meninggalkan engkau berdiri (berkhutbah). Katakanlah: "Pahala dan balasan di sisi Allah lebih baik daripada hiburan dan barang-barang dagangan itu."',
        ringkasanAsbab:
          'Jabir bin Abdullah r.a. meriwayatkan ketika Nabi ﷺ sedang menyampaikan khutbah Jumaat pada suatu waktu kesempitan makanan, tiba kafilah dagang dari Syam sambil memalu gendang tanda ketibaan barang. Ramai jemaah bergegas keluar mendapatkan bekalan makanan sehingga hanya dua belas orang tinggal bersama Nabi ﷺ, lalu turun ayat teguran dan pengajaran adab majlis ilmu ini.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-9',
        surah: "Al-'Alaq",
        noAyat: '96:1–5',
        tema: 'Wahyu Pertama & Ilmu',
        statusRiwayat: 'Sahih',
        ayatArab:
          'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ﴿١﴾ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ ﴿٢﴾ اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ﴿٣﴾',
        terjemahanAyat:
          'Bacalah (wahai Muhammad) dengan nama Tuhanmu yang menciptakan (sekalian makhluk), Ia menciptakan manusia daripada sebuku darah beku; Bacalah, dan Tuhanmu Yang Maha Pemurah.',
        ringkasanAsbab:
          'Ummul Mukminin Aisyah r.a. menceritakan permulaan wahyu di Gua Hira’ apabila Malaikat Jibril a.s. mendatangi Rasulullah ﷺ dan memeluk baginda sebanyak tiga kali sambil menyuruh: "Iqra’!" Setelah baginda menyatakan tidak pandai membaca, Jibril membacakan lima ayat pertama Surah Al-‘Alaq sebagai permulaan risalah kenabian.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-10',
        surah: 'Al-Kautsar',
        noAyat: '108:1–3',
        tema: 'Kemuliaan Nabi ﷺ',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ﴿١﴾ فَصَلِّ لِرَبِّكَ وَانْحَرْ ﴿٢﴾ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ ﴿٣﴾',
        terjemahanAyat:
          'Sesungguhnya Kami telah mengurniakan kepadamu (wahai Muhammad) kebaikan yang banyak (di dunia dan di akhirat). Oleh itu, kerjakanlah solat kerana Tuhanmu semata-mata, dan sembelihlah korban (sebagai tanda bersyukur). Sesungguhnya orang yang bencikan engkau, dialah yang terputus (daripada mendapat sebarang perkara yang diingininya).',
        ringkasanAsbab:
          'Apabila putera Rasulullah ﷺ wafat ketika kecil, Al-‘Ash bin Wa’il As-Sahmi mengejek baginda dengan gelaran "abtar" (orang yang terputus zuriat dan sebutannya). Allah menurunkan Surah Al-Kautsar sebagai jaminan bahawa nikmat syafaat, telaga Al-Kautsar, dan sebutan nama baginda kekal abadi, manakala pembencinya yang terputus daripada rahmat.',
        sumberRiwayat: 'Riwayat Al-Bazzar & Ibnu Abi Hatim (disahihkan As-Suyuti & Ibnu Katsir).',
      },
      {
        id: 'suyuti-11',
        surah: 'Al-Baqarah',
        noAyat: '2:104',
        tema: 'Adab Bahasa & Hormat Nabi ﷺ',
        statusRiwayat: 'Hasan',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَقُولُوا رَاعِنَا وَقُولُوا انظُرْنَا وَاسْمَعُوا',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Janganlah kamu mengatakan (kepada Nabi Muhammad): "Ra’ina" (pandanglah/berilah perhatian kepada kami), sebaliknya katakanlah: "Unzurna" (perhatikanlah kami) dan dengarlah dengan sungguh-sungguh.',
        ringkasanAsbab:
          'Imam As-Suyuti menukilkan daripada Ibnu Abbas r.a. bahawa apabila kaum muslimin meminta Nabi ﷺ mengulangi pengajaran dengan lafaz "Ra’ina", sebahagian orang Yahudi Madinah mengambil kesempatan mengejek menggunakan perkataan yang bunyinya serupa tetapi bermaksud cacian dalam bahasa Ibrani. Maka Allah melarang lafaz tersebut dan menggantikannya dengan "Unzurna" yang bersih daripada salah tafsir.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim, Abu Nu’aim & At-Tabari.',
      },
      {
        id: 'suyuti-12',
        surah: 'Al-Baqarah',
        noAyat: '2:177',
        tema: 'Hakikat Kebajikan Menyeluruh',
        statusRiwayat: 'Hasan',
        ayatArab:
          'لَّيْسَ الْبِرَّ أَن تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ وَلَٰكِنَّ الْبِرَّ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ',
        terjemahanAyat:
          'Bukanlah perkara kebajikan itu hanya kamu menghadapkan muka ke pihak timur dan barat, tetapi kebajikan itu ialah berimannya seseorang kepada Allah dan hari akhirat.',
        ringkasanAsbab:
          'Selepas kiblat ditukar daripada Baitulmaqdis ke Kaabah, timbul perdebatan antara kaum Yahudi yang berpegang ke barat/utara dengan kaum Nasrani ke timur, masing-masing mendakwa arah mereka sahaja yang benar. Turun ayat ini merumuskan bahawa inti kebajikan sebenar ialah gabungan akidah yang sahih, infak kepada kerabat dan fakir miskin, mendirikan solat, menunaikan zakat, menepati janji, dan sabar dalam ujian.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim & Ibnu Jarir daripada Qatadah.',
      },
      {
        id: 'suyuti-13',
        surah: "Ali 'Imran",
        noAyat: '3:92',
        tema: 'Wakaf & Harta Tersayang',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَن تَنَالُوا الْبِرَّ حَتَّىٰ تُنفِقُوا مِمَّا تُحِبُّونَ ۚ وَمَا تُنفِقُوا مِن شَيْءٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ',
        terjemahanAyat:
          'Kamu tidak sekali-kali akan dapat mencapai (hakikat) kebajikan dan kebaktian (yang sempurna) sebelum kamu dermakan sebahagian daripada apa yang kamu sayangi.',
        ringkasanAsbab:
          'Anas bin Malik r.a. meriwayatkan apabila ayat ini turun, Abu Talhah Al-Ansari r.a.—seorang sahabat paling kaya di Madinah dengan kebun kurma—datang menemui Rasulullah ﷺ dan mewakafkan kebun Bairuha’ yang paling disayanginya berhadapan Masjid Nabawi. Nabi ﷺ memuji wakaf itu dan menyarankan beliau membahagikan manfaatnya kepada kaum kerabat terdekat.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-14',
        surah: "An-Nisa'",
        noAyat: '4:32',
        tema: 'Keredaan & Keadilan Syariat',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَلَا تَتَمَنَّوْا مَا فَضَّلَ اللَّهُ بِهِ بَعْضَكُمْ عَلَىٰ بَعْضٍ ۚ لِّلرِّجَالِ نَصِيبٌ مِّمَّا اكْتَسَبُوا وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا اكْتَسَبْنَ',
        terjemahanAyat:
          'Dan janganlah kamu terlalu mengharapkan (iri hati terhadap) limpah kurnia yang Allah telah berikan kepada sebahagian daripada kamu melebihi sebahagian yang lain. Bagi orang lelaki ada bahagian daripada apa yang mereka usahakan, dan bagi orang perempuan pula ada bahagian daripada apa yang mereka usahakan.',
        ringkasanAsbab:
          'Ummu Salamah r.a. bertanya: "Wahai Rasulullah, kaum lelaki keluar berjihad sedangkan kami tidak berperang, dan kami menerima separuh bahagian pusaka." Maka turunlah ayat ini menjelaskan bahawa setiap peranan lelaki dan wanita dinilai mengikut usaha dan taklif masing-masing, sambil menganjurkan agar hamba memohon limpah kurnia Allah secara langsung.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi & Mustadrak Al-Hakim.',
      },
      {
        id: 'suyuti-15',
        surah: "Al-Ma'idah",
        noAyat: '5:93',
        tema: 'Kemuliaan Sahabat Terdahulu',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَيْسَ عَلَى الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ جُنَاحٌ فِيمَا طَعِمُوا إِذَا مَا اتَّقَوا وَّآمَنُوا وَعَمِلُوا الصَّالِحَاتِ',
        terjemahanAyat:
          'Tidak ada dosa bagi orang-orang yang beriman serta mengerjakan amal yang soleh pada apa yang telah mereka makan (dan minum) dahulu, apabila mereka bertakwa dan beriman serta mengerjakan amal yang soleh.',
        ringkasanAsbab:
          'Anas bin Malik dan Al-Bara’ bin Azib r.a. meriwayatkan apabila ayat pengharaman mutlak arak turun, sebahagian sahabat berasa risau lalu bertanya: "Bagaimanakah nasib saudara-saudara kami yang telah gugur syahid di Perang Badar dan Uhud yang sempat meminumnya sebelum ia diharamkan?" Maka Allah menurunkan ayat ini menenangkan hati mereka bahawa perbuatan sebelum pengharaman diampunkan bagi golongan yang bertakwa.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-16',
        surah: "Al-An'am",
        noAyat: '6:121',
        tema: 'Halal Haram & Sembelihan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَلَا تَأْكُلُوا مِمَّا لَمْ يُذْكَرِ اسْمُ اللَّهِ عَلَيْهِ وَإِنَّهُ لَفِسْقٌ',
        terjemahanAyat:
          'Dan janganlah kamu makan daripada (sembelihan binatang-binatang halal) yang tidak disebut nama Allah ketika menyembelihnya, kerana sesungguhnya yang sedemikian itu adalah perbuatan fasik (berdosa).',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa kaum musyrikin Quraisy berhujah secara memperdaya dengan kaum muslimin: "Mengapa kamu makan binatang yang kamu bunuh sendiri (sembelih), tetapi kamu mengharamkan bangkai yang dimatikan oleh Allah?" Allah menurunkan ayat ini supaya umat Islam tidak terpedaya dengan bisikan syaitan tersebut dan tetap berpegang pada hukum sembelihan syarie.',
        sumberRiwayat: 'Riwayat Sunan Abu Daud, At-Tirmidzi & An-Nasa’i.',
      },
      {
        id: 'suyuti-17',
        surah: "Al-A'raf",
        noAyat: '7:31',
        tema: 'Adab Pakaian & Masjid',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا',
        terjemahanAyat:
          'Wahai anak-anak Adam! Pakailah pakaian kamu yang indah berhias pada tiap-tiap kali kamu ke tempat ibadat (atau mengerjakan solat), dan makanlah serta minumlah, dan jangan pula kamu melampau.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa pada zaman jahiliyyah kabilah Arab selain golongan *Hums* (Quraisy) dilarang tawaf mengelilingi Kaabah dengan pakaian biasa mereka melainkan meminjam pakaian Quraisy atau bertawaf tanpa pakaian. Islam memansuhkan kezaliman adat jahiliyyah itu dan memerintahkan seluruh manusia menutup aurat serta memakai pakaian yang bersih indah setiap kali beribadah.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Sunan An-Nasa’i.',
      },
      {
        id: 'suyuti-18',
        surah: "Al-Isra'",
        noAyat: '17:73–75',
        tema: 'Keteguhan Prinsip Dakwah',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَإِن كَادُوا لَيَفْتِنُونَكَ عَنِ الَّذِي أَوْحَيْنَا إِلَيْكَ لِتَفْتَرِيَ عَلَيْنَا غَيْرَهُ ۖ وَلَوْلَا أَن ثَبَّتْنَاكَ لَقَدْ كِدتَّ تَرْكَنُ إِلَيْهِمْ شَيْئًا قَلِيلًا',
        terjemahanAyat:
          'Dan sesungguhnya mereka hampir-hampir memesongkanmu daripada apa yang Kami telah wahyukan kepadamu, supaya engkau mengada-adakan atas nama Kami perkara yang lain daripada itu... Dan kalaulah tidak Kami menetapkan pendirianmu, tentulah engkau hampir-hampir cenderung kepada mereka sedikit.',
        ringkasanAsbab:
          'As-Suyuti menghimpunkan riwayat daripada Ibnu Abbas r.a. mengenai rombongan kabilah Tsaqif / pembesar Quraisy yang cuba memujuk Nabi ﷺ agar memberi kelonggaran berhala mereka buat tempoh setahun sebagai syarat mereka memeluk Islam. Allah meneguhkan hati baginda supaya tidak sekali-kali berkompromi walau sedikit dengan kebatilan.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim, Abu Asy-Syaikh & Al-Baihaqi.',
      },
      {
        id: 'suyuti-19',
        surah: 'Al-Furqan',
        noAyat: '25:27–29',
        tema: 'Pengaruh Rakan & Akidah',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَيَوْمَ يَعَضُّ الظَّالِمُ عَلَىٰ يَدَيْهِ يَقُولُ يَا لَيْتَنِي اتَّخَذْتُ مَعَ الرَّسُولِ سَبِيلًا ﴿٢٧﴾ يَا وَيْلَتَىٰ لَيْتَنِي لَمْ أَتَّخِذْ فُلَانًا خَلِيلًا ﴿٢٨﴾',
        terjemahanAyat:
          'Dan (ingatkanlah) perihal hari orang-orang yang zalim menggigit kedua-dua tangannya (menyesal) sambil berkata: "Alangkah baiknya kalau aku dahulu mengambil jalan yang benar bersama-sama Rasul! Wahai celakanya aku, alangkah baiknya kalau aku tidak mengambil si anu itu menjadi sahabat karib!"',
        ringkasanAsbab:
          'Ibnu Abbas r.a. menceritakan bahawa Uqbah bin Abi Mu’ith pernah menjemput Nabi ﷺ ke jamuannya dan baginda hanya sudi makan jika Uqbah mengucap syahadah, lalu Uqbah mengucapkannya. Namun sahabat karibnya Ubay bin Khalaf berang dan memaksanya murtad semula serta menghina Nabi ﷺ; maka turunlah ayat peringatan tentang bahaya sahabat yang menyesatkan.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Al-Baihaqi dalam Dala’il an-Nubuwwah.',
      },
      {
        id: 'suyuti-20',
        surah: 'As-Sajdah',
        noAyat: '32:16',
        tema: 'Qiyamullail & Zikir',
        statusRiwayat: 'Hasan',
        ayatArab:
          'تَتَجَافَىٰ جُنُوبُهُمْ عَنِ الْمَضَاجِعِ يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ',
        terjemahanAyat:
          'Mereka merenggangkan diri daripada tempat tidur (sedikit sangat tidur, kerana mengerjakan solat tahajud dan amal-amal soleh); mereka sentiasa berdoa kepada Tuhan mereka dengan perasaan takut serta penuh harap.',
        ringkasanAsbab:
          'Anas bin Malik dan Mu’adz bin Jabal r.a. meriwayatkan bahawa ayat ini memuji amalan para sahabat Ansar yang sanggup meninggalkan tempat tidur mereka untuk mendirikan solat sunat di antara waktu Maghrib dan Isyak serta bangun pada pertengahan malam memohon keampunan dan rahmat Allah.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi, Sunan Abu Daud & Mustadrak Al-Hakim.',
      },
      {
        id: 'suyuti-21',
        surah: 'Al-Ahzab',
        noAyat: '33:23',
        tema: 'Kejujuran Janji & Keberanian',
        statusRiwayat: 'Sahih',
        ayatArab:
          'مِّنَ الْمُؤْمِنِينَ رِجَالٌ صَدَقُوا مَا عَاهَدُوا اللَّهَ عَلَيْهِ ۖ فَمِنْهُم مَّن قَضَىٰ نَحْبَهُ وَمِنْهُم مَّن يَنتَظِرُ',
        terjemahanAyat:
          'Di antara orang-orang yang beriman itu, ada yang bersikap benar menunaikan apa yang telah dijanjikannya kepada Allah (untuk berjuang membela Islam); maka di antara mereka ada yang telah selesai menjalankan janjinya itu (gugur syahid), dan di antara mereka ada yang menunggu giliran.',
        ringkasanAsbab:
          'Anas bin Malik r.a. meriwayatkan kisah bapa saudaranya Anas bin An-Nadhar r.a. yang terlepas daripada Perang Badar lalu berikrar kepada Allah akan menunjukkan kesungguhan sebenar jika berpeluang menyertai peperangan lain. Ketika Perang Uhud berkecamuk, beliau mara ke hadapan hingga syahid dengan lebih lapan puluh kesan tetakan dan panahan; hanya adiknya yang mengecam jasadnya melalui hujung jarinya, lalu turunlah ayat kemuliaan ini.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-22',
        surah: 'Al-Hujurat',
        noAyat: '49:1–2',
        tema: 'Adab Majlis & Sunnah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَرْفَعُوا أَصْوَاتَكُمْ فَوْقَ صَوْتِ النَّبِيِّ وَلَا تَجْهَرُوا لَهُ بِالْقَوْلِ كَجَهْرِ بَعْضِكُمْ لِبَعْضٍ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Janganlah kamu mengangkat suara kamu melebihi suara Nabi, dan janganlah kamu menyaringkan suara (dengan lantang) semasa bercakap dengannya sebagaimana setengah kamu menyaringkan suaranya semasa bercakap dengan setengahnya yang lain.',
        ringkasanAsbab:
          'Ibnu Abi Mulaikah meriwayatkan ketika rombongan Bani Tamim tiba di Madinah, berlaku perdebatan suara agak tinggi di sisi Nabi ﷺ antara Saidina Abu Bakar dan Umar r.a. mengenai pelantikan pemimpin kabilah itu. Setelah turun ayat ini, kedua-duanya terus merendahkan suara, manakala Tsabit bin Qais bin Syammas r.a. yang memang bersuara lantang mengurung diri di rumah kerana bimbang amalnya gugur sehingga Nabi ﷺ mengkhabarkan bahawa beliau tergolong ahli Syurga.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-23',
        surah: 'Al-Mumtahanah',
        noAyat: '60:1',
        tema: 'Keselamatan Negara & Kesetiaan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّخِذُوا عَدُوِّي وَعَدُوَّكُمْ أَوْلِيَاءَ تُلْقُونَ إِلَيْهِم بِالْمَوَدَّةِ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Janganlah kamu mengambil musuh-Ku dan musuh kamu menjadi teman rapat, dengan cara kamu menyampaikan kepada mereka (berita-berita rahsia orang-orang mukmin) dengan sebab hubungan baik dan kasih mesra.',
        ringkasanAsbab:
          'Saidina Ali bin Abi Talib r.a. meriwayatkan kisah Hatib bin Abi Balta’ah r.a. (seorang ahli Badar) yang menghantar surat rahsia melalui seorang wanita ke Makkah bagi memaklumkan pergerakan tentera Islam menjelang Fathul Makkah demi melindungi ahli keluarganya di sana. Wahyu memberitahu Nabi ﷺ lokasi surat itu; apabila Hatib menjelaskan beliau tidak murtad tetapi sekadar bimbang nasib keluarganya, Umar meminta izin menghukumnya namun Nabi ﷺ memaafkannya kerana beliau ahli Badar dan turunlah ayat ini sebagai peringatan tegas.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-24',
        surah: 'Al-Jinn',
        noAyat: '72:1–2',
        tema: 'Alam Ghaib & Tarikan Al-Quran',
        statusRiwayat: 'Sahih',
        ayatArab:
          'قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِّنَ الْجِنِّ فَقَالُوا إِنَّا سَمِعْنَا قُرْآنًا عَجَبًا ﴿١﴾ يَهْدِي إِلَى الرُّشْدِ فَآمَنَّا بِهِ ﴿٢﴾',
        terjemahanAyat:
          'Katakanlah (wahai Muhammad): "Telah diwahyukan kepadaku bahawa sesungguhnya: satu rombongan jin telah mendengar (Al-Quran yang aku bacakan), lalu mereka (menyampaikan hal itu kepada kaumnya dengan) berkata: Sesungguhnya kami telah mendengar Al-Quran yang sangat menakjubkan, yang memberi panduan ke jalan yang benar, lalu kami beriman kepadanya."',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan ketika Nabi ﷺ dalam perjalanan menuju pasar ‘Ukaz bersama para sahabat dan berhenti menunaikan solat Subuh di Lembah Nakhlah, sekumpulan jin yang sedang menyiasat sebab mereka dihalang daripada mencuri dengar berita langit terdengar bacaan Al-Quran baginda. Mereka berhenti menghayati ayat suci tersebut lalu beriman dan pulang menyeru kaum mereka.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'suyuti-25',
        surah: 'Al-Bayyinah',
        noAyat: '98:1–8',
        tema: 'Keutamaan Ahli Al-Quran',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ',
        terjemahanAyat:
          'Orang-orang yang kafir daripada ahli kitab (Yahudi dan Nasrani) serta orang-orang musyrik tidak akan terlepas (daripada kepercayaan dan amalan masing-masing) sehingga datang kepada mereka bukti yang jelas nyata.',
        ringkasanAsbab:
          'Anas bin Malik r.a. meriwayatkan bahawa selepas turun Surah Al-Bayyinah, Rasulullah ﷺ memanggil Ubay bin Ka’ab r.a. dan bersabda: "Sesungguhnya Allah memerintahkanku membacakan kepadamu Surah Lam Yakunillazina Kafaru." Ubay terharu lalu bertanya: "Adakah Allah menyebut namaku di sisi-Nya?" Apabila Nabi ﷺ mengiyakan, Ubay menangis kesyukuran.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      ...ASBAB_EXTRA_SUYUTI,
    ],
  },
  {
    id: 'ibnu-hajar',
    urutan: 3,
    nama: "Al-'Ujab fi Bayan al-Asbab",
    namaArab: 'العجاب في بيان الأسباب',
    pengarang: "Al-Hafiz Ibnu Hajar al-'Asqalani",
    tahunWafat: 'w. 852 H',
    cakupan: 'Semua 4 Surah Berkaitan: Al-Fatihah, Al-Baqarah, Ali ‘Imran & An-Nisa’',
    metodologi:
      'Kajian kritis amat mendalam terhadap sanad dan matan riwayat sebab turun ayat, membandingkan pelbagai jalur riwayat serta menolak riwayat lemah dengan kaedah ilmu mustalah hadis yang ketat.',
    keistimewaan:
      'Mempamerkan kepakaran luar biasa pengarang Fathul Bari dalam menapis kesahihan riwayat asbab al-nuzul (walaupun kitab ini tidak sempat disiapkan sepenuhnya hingga akhir mushaf sebelum kewafatan beliau).',
    warnaLencana: '#E3F2FD',
    entri: [
      {
        id: 'ibnuhajar-1',
        surah: 'Ali ‘Imran',
        noAyat: '3:195',
        tema: 'Amal Soleh & Hijrah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'فَاسْتَجَابَ لَهُمْ رَبُّهُمْ أَنِّي لَا أُضِيعُ عَمَلَ عَامِلٍ مِّنكُم مِّن ذَكَرٍ أَوْ أُنثَىٰ ۖ بَعْضُكُم مِّن بَعْضٍ',
        terjemahanAyat:
          'Maka Tuhan mereka perkenankan doa mereka (dengan firman-Nya): "Sesungguhnya Aku tidak akan sia-siakan amal orang-orang yang beramal daripada kalangan kamu, sama ada lelaki atau perempuan, (kerana) setengah kamu (adalah keturunan) daripada setengahnya yang lain."',
        ringkasanAsbab:
          'Ummul Mukminin Ummu Salamah r.a. bertanya kepada Rasulullah ﷺ: "Wahai Rasulullah, aku tidak mendengar Allah menyebut kaum wanita dalam peristiwa hijrah." Maka turunlah ayat ini mengiktiraf kesetaraan ganjaran amal soleh serta pengorbanan antara lelaki dan wanita.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi & Al-Mustadrak Al-Hakim (ditahkik Ibnu Hajar).',
      },
      {
        id: 'ibnuhajar-2',
        surah: 'Al-Baqarah',
        noAyat: '2:62',
        tema: 'Iman & Hari Akhirat',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'إِنَّ الَّذِينَ آمَنُوا وَالَّذِينَ هَادُوا وَالنَّصَارَىٰ وَالصَّابِئِينَ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَعَمِلَ صَالِحًا فَلَهُمْ أَجْرُهُمْ عِندَ رَبِّهِمْ',
        terjemahanAyat:
          'Sesungguhnya orang-orang yang beriman, dan orang-orang Yahudi, dan orang-orang Nasrani, dan orang-orang Sabi’in, sesiapa di antara mereka itu beriman kepada Allah dan hari akhirat serta beramal soleh, maka bagi mereka pahala balasannya di sisi Tuhan mereka.',
        ringkasanAsbab:
          'Salman Al-Farisi r.a. menceritakan kepada Nabi ﷺ tentang ahli-ahli ibadah yang soleh dan berpegang pada ajaran tauhid Nabi Isa a.s. yang ditemuinya sebelum kebangkitan Islam serta bertanya tentang nasib mereka. Ibnu Hajar menghimpunkan jalur-jalur riwayat daripada Mujahid dan As-Suddi yang menjelaskan bahawa ayat ini mengiktiraf keimanan umat terdahulu yang beriman secara benar pada zaman risalah mereka sebelum diutusnya Nabi Muhammad ﷺ.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim, At-Tabari & Al-Wahidi (ditahkik sanadnya oleh Ibnu Hajar).',
      },
      {
        id: 'ibnuhajar-3',
        surah: 'Al-Baqarah',
        noAyat: '2:189',
        tema: 'Takwim Hijri & Ibadah',
        statusRiwayat: 'Hasan',
        ayatArab:
          'يَسْأَلُونَكَ عَنِ الْأَهِلَّةِ ۖ قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ وَالْحَجِّ',
        terjemahanAyat:
          'Mereka bertanya kepadamu (wahai Muhammad) mengenai (peredaran) anak-anak bulan. Katakanlah: "(Peredaran) anak-anak bulan itu menandakan waktu-waktu (urusan dan amalan) manusia, khasnya ibadat Haji."',
        ringkasanAsbab:
          'Mu’adz bin Jabal dan Tsa’labah bin Ghanamah bertanya mengapa bentuk bulan bermula halus seperti benang, membesar menjadi purnama, kemudian menyusut semula. Al-Hafiz Ibnu Hajar menilai jalur-jalur riwayat pertanyaan ini dan menegaskan hikmah jawapan Al-Quran yang terus memfokuskan fungsi praktikal peredaran bulan sebagai penentu waktu puasa, idah, hutang, dan ibadat haji.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim & Abu Nu’aim (dibahaskan jalur sanadnya dalam Al-‘Ujab).',
      },
      {
        id: 'ibnuhajar-4',
        surah: 'Al-Baqarah',
        noAyat: '2:195',
        tema: 'Pengorbanan & Infak',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَأَنفِقُوا فِي سَبِيلِ اللَّهِ وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ ۛ وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ',
        terjemahanAyat:
          'Dan belanjakanlah (harta benda kamu) di jalan Allah, dan janganlah kamu sengaja mencampakkan diri kamu ke dalam bahaya kebinasaan; dan berbuat baiklah, kerana sesungguhnya Allah mengasihi orang-orang yang berusaha memperbaiki amalannya.',
        ringkasanAsbab:
          'Dalam Pengepungan Constantinople, apabila seorang tentera Muslim menyerbu barisan musuh, sebahagian orang menyebut beliau mencampakkan diri ke dalam kebinasaan. Abu Ayyub Al-Ansari r.a. membetulkan salah faham itu: ayat ini sebenarnya turun kepada kaum Ansar ketika Islam sudah kukuh dan mereka berhasrat meninggalkan jihad serta fokus menjaga kebun dan harta sahaja—kerana meninggalkan perjuangan dan infak itulah kebinasaan sebenar.',
        sumberRiwayat: 'Riwayat Sunan Abu Daud, Jami’ At-Tirmidzi & Ibnu Hibban.',
      },
      {
        id: 'ibnuhajar-5',
        surah: 'Al-Baqarah',
        noAyat: '2:222',
        tema: 'Fiqah Kekeluargaan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَيَسْأَلُونَكَ عَنِ الْمَحِيضِ ۖ قُلْ هُوَ أَذًى فَاعْتَزِلُوا النِّسَاءَ فِي الْمَحِيضِ',
        terjemahanAyat:
          'Dan mereka bertanya kepadamu (wahai Muhammad) mengenai (hukum) haid. Katakanlah: "Darah haid itu satu benda yang (menjijikkan dan) mendatangkan mudarat. Oleh sebab itu hendaklah kamu menjauhkan diri daripada perempuan (jangan bersetubuh dengan isteri kamu) dalam masa datang darah haid itu."',
        ringkasanAsbab:
          'Anas bin Malik r.a. meriwayatkan bahawa kaum Yahudi Madinah tidak makan bersama dan tidak tinggal sebumbung dengan isteri yang sedang haid. Para sahabat bertanya mengenai hal itu lalu turun ayat ini. Nabi ﷺ bersabda: "Lakukanlah apa sahaja (pergaulan mesra suami isteri) melainkan persetubuhan." Ibnu Hajar membincangkan perbandingan lafaz riwayat Muslim dan Abu Daud secara terperinci.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Sunan Abu Daud.',
      },
      {
        id: 'ibnuhajar-6',
        surah: "Ali 'Imran",
        noAyat: '3:86–89',
        tema: 'Taubat & Kesahihan Iman',
        statusRiwayat: 'Sahih',
        ayatArab:
          'كَيْفَ يَهْدِي اللَّهُ قَوْمًا كَفَرُوا بَعْدَ إِيمَانِهِمْ وَشَهِدُوا أَنَّ الرَّسُولَ حَقٌّ وَجَاءَهُمُ الْبَيِّنَاتُ',
        terjemahanAyat:
          'Bagaimana Allah akan memberi petunjuk hidayah kepada sesuatu kaum yang kufur sesudah mereka beriman, serta mereka telah menyaksikan bahawa Rasulullah itu adalah benar dan telah datang pula kepada mereka keterangan-keterangan yang jelas nyata?',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan tentang seorang lelaki Ansar bernama Al-Harits bin Suwaid yang memeluk Islam, kemudian murtad dan lari ke Makkah. Tidak lama kemudian beliau menyesal dan mengutus wakil bertanya sama ada taubatnya diterima. Lalu turun ayat 86 bersama pengecualian ayat 89 ("kecuali orang-orang yang bertaubat sesudah itu dan memperbaiki amal mereka"), maka beliau kembali memeluk Islam dengan baik.',
        sumberRiwayat: 'Riwayat Sunan An-Nasa’i, Ibnu Hibban & Al-Hakim.',
      },
      {
        id: 'ibnuhajar-7',
        surah: "Ali 'Imran",
        noAyat: '3:128',
        tema: 'Ketentuan Allah & Rahmat',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَيْسَ لَكَ مِنَ الْأَمْرِ شَيْءٌ أَوْ يَتُوبَ عَلَيْهِمْ أَوْ يُعَذِّبَهُمْ فَإِنَّهُمْ ظَالِمُونَ',
        terjemahanAyat:
          'Engkau tidak berhak sedikit pun (wahai Muhammad) dalam urusan (orang-orang yang ingkar) itu, (kerana urusan mereka tertakluk kepada hukum Allah) sama ada Ia menerima taubat mereka ataupun Ia menyeksa mereka; kerana sesungguhnya mereka itu orang-orang yang zalim.',
        ringkasanAsbab:
          'Anas bin Malik dan Ibnu Umar r.a. meriwayatkan bahawa dalam Perang Uhud gigi hadapan Nabi ﷺ patah dan wajah baginda berdarah lalu baginda bersabda: "Bagaimana mungkin berjaya kaum yang melukai wajah Nabi mereka?" Dalam riwayat lain baginda pernah berdoa terhadap beberapa tokoh pembesar musyrikin. Maka turunlah ayat ini menegaskan urusan hidayah dan taubat mutlak di tangan Allah—dan akhirnya beberapa tokoh tersebut benar-benar memeluk Islam.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'ibnuhajar-8',
        surah: "An-Nisa'",
        noAyat: '4:11',
        tema: 'Hukum Faraid & Keadilan',
        statusRiwayat: 'Hasan',
        ayatArab:
          'يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ',
        terjemahanAyat:
          'Allah perintahkan kamu mengenai (pembahagian harta pusaka untuk) anak-anak kamu, iaitu bahagian seorang anak lelaki menyamai bahagian dua orang anak perempuan.',
        ringkasanAsbab:
          'Jabir bin Abdullah r.a. meriwayatkan bahawa isteri Sa’ad bin Ar-Rabi’ r.a. datang membawa dua anak perempuannya mengadu kepada Nabi ﷺ bahawa bapa saudara mereka telah mengambil seluruh harta peninggalan Sa’ad yang syahid di Uhud mengikut adat jahiliyyah. Maka turunlah ayat pembahagian harta pusaka (faraid) bagi menjamin hak waris wanita dan anak-anak yatim.',
        sumberRiwayat: 'Riwayat Musnad Ahmad, Sunan Abu Daud & Jami’ At-Tirmidzi.',
      },
      {
        id: 'ibnuhajar-9',
        surah: "An-Nisa'",
        noAyat: '4:94',
        tema: 'Keselamatan Jiwa & Tabayyun',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا ضَرَبْتُمْ فِي سَبِيلِ اللَّهِ فَتَبَيَّنُوا وَلَا تَقُولُوا لِمَنْ أَلْقَىٰ إِلَيْكُمُ السَّلَامَ لَسْتَ مُؤْمِنًا',
        terjemahanAyat:
          'Wahai orang-orang yang beriman, apabila kamu pergi (berperang) pada jalan Allah, maka hendaklah kamu menyelidik (terlebih dahulu), dan janganlah kamu mengatakan kepada orang yang memberi salam kepada kamu: "Engkau bukanlah seorang yang beriman."',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa sekumpulan sahabat bertemu seorang lelaki bersama kawanan kambingnya yang mengucapkan "Assalamualaikum", namun seorang daripada mereka menyangka ucapan itu sekadar helah lalu membunuhnya. Ibnu Hajar turut membandingkan hadis ini dengan kisah serupa daripada jalur Usamah bin Zaid r.a. untuk menjelaskan larangan keras membunuh seseorang yang menzahirkan syiar Islam.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Jami’ At-Tirmidzi.',
      },
      {
        id: 'ibnuhajar-10',
        surah: 'Al-Fatihah',
        noAyat: '1:1–7',
        tema: 'Ummul Quran & Takhrij Awal Mushaf',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾',
        terjemahanAyat:
          'Segala puji tertentu bagi Allah, Tuhan yang memelihara dan mentadbirkan sekalian alam. Yang Maha Pemurah, lagi Maha Mengasihani. Yang Menguasai pemerintahan hari Pembalasan (hari akhirat).',
        ringkasanAsbab:
          'Pada pembukaan kitab *Al-‘Ujab*, Al-Hafiz Ibnu Hajar membincangkan kedudukan Surah Al-Fatihah sebagai *Fatihatul Kitab* dan *As-Sab’ul Matsani*, menganalisis perbezaan jalur riwayat mengenai waktu turunnya di Makkah sebelum pensyariatan solat lima waktu, serta menolak riwayat lemah yang mencampuradukkan kisah waswas awal kenabian tanpa sanad bersambung.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari, Sunan Abu Daud & analisis sanad dalam Al-‘Ujab.',
      },
      {
        id: 'ibnuhajar-11',
        surah: 'Al-Baqarah',
        noAyat: '2:14–15',
        tema: 'Sifat Munafik & Kritikan Sanad',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَوْا إِلَىٰ شَيَاطِينِهِمْ قَالُوا إِنَّا مَعَكُمْ إِنَّمَا نَحْنُ مُسْتَهْزِئُونَ',
        terjemahanAyat:
          'Dan apabila mereka bertemu dengan orang-orang yang beriman, mereka berkata: "Kami telah beriman", dan manakala mereka kembali kepada syaitan-syaitan mereka, mereka berkata: "Sesungguhnya kami tetap bersama kamu, sebenarnya kami hanya memperolok-olok (mereka)."',
        ringkasanAsbab:
          'Ibnu Hajar meneliti riwayat Ibnu Abbas yang mengaitkan ayat ini dengan Abdullah bin Ubai bin Salul dan kumpulannya apabila bertemu Abu Bakar, Umar, dan Ali r.a. di Madinah. Beliau membandingkan jalur As-Suddi dan Al-Kalbi secara kritis bagi menjelaskan bagaimana sifat kemunafikan dizahirkan secara berbeza di khalayak berbanding di majlis tertutup.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Ibnu Abi Hatim (tahkik sanad Ibnu Hajar).',
      },
      {
        id: 'ibnuhajar-12',
        surah: 'Al-Baqarah',
        noAyat: '2:26',
        tema: 'Perumpamaan Al-Quran',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'إِنَّ اللَّهَ لَا يَسْتَحْيِي أَن يَضْرِبَ مَثَلًا مَّا بَعُوضَةً فَمَا فَوْقَهَا',
        terjemahanAyat:
          'Sesungguhnya Allah tidak malu membuat perbandingan apa sahaja, (seperti) nyamuk hingga ke suatu yang lebih daripadanya (kerana perbuatan itu ada hikmatnya).',
        ringkasanAsbab:
          'Apabila Allah menurunkan perumpamaan lalat (Al-Hajj 22:73) dan labah-labah (Al-‘Ankabut 29:41), golongan musyrikin dan munafikin mengejek dengan berkata: "Apakah tujuan Allah menyebut haiwan-haiwan kecil yang hina ini?" Ibnu Hajar memaparkan jalur riwayat Qatadah dan As-Suddi serta menegaskan hikmah mukjizat perumpamaan Al-Quran yang menguji keimanan hati manusia.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim & At-Tabari (dibahaskan dalam Al-‘Ujab).',
      },
      {
        id: 'ibnuhajar-13',
        surah: 'Al-Baqarah',
        noAyat: '2:79',
        tema: 'Amanah Keilmuan & Penyelewengan Teks',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'فَوَيْلٌ لِّلَّذِينَ يَكْتُبُونَ الْكِتَابَ بِأَيْدِيهِمْ ثُمَّ يَقُولُونَ هَٰذَا مِنْ عِندِ اللَّهِ لِيَشْتَرُوا بِهِ ثَمَنًا قَلِيلًا',
        terjemahanAyat:
          'Kecelakaan besar bagi orang-orang yang menulis Kitab dengan tangan mereka sendiri kemudian mereka berkata: "Ini ialah daripada sisi Allah", supaya mereka dengan perbuatan itu dapat membeli keuntungan dunia yang sedikit.',
        ringkasanAsbab:
          'Ibnu Hajar menghuraikan riwayat mengenai sebahagian pendeta Ahli Kitab yang mengubah sifat-sifat Nabi Akhir Zaman yang tercatat dalam kitab asal mereka demi menjaga kedudukan dan habuan duniawi daripada pengikut mereka. Ayat ini menjadi amaran keras terhadap pemalsuan nas agama dan pengkhianatan amanah ilmu.',
        sumberRiwayat: 'Riwayat An-Nasa’i dalam As-Sunan al-Kubra & At-Tabari.',
      },
      {
        id: 'ibnuhajar-14',
        surah: 'Al-Baqarah',
        noAyat: '2:89',
        tema: 'Kebenaran Risalah Nabi Akhir Zaman',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَلَمَّا جَاءَهُمْ كِتَابٌ مِّنْ عِندِ اللَّهِ مُصَدِّقٌ لِّمَا مَعَهُمْ وَكَانُوا مِن قَبْلُ يَسْتَفْتِحُونَ عَلَى الَّذِينَ كَفَرُوا فَلَمَّا جَاءَهُم مَّا عَرَفُوا كَفَرُوا بِهِ',
        terjemahanAyat:
          'Dan ketika datang kepada mereka sebuah Kitab dari sisi Allah (Al-Quran) yang mengesahkan apa yang ada pada mereka, sedang mereka sebelum itu sering memohon kemenangan ke atas kaum musyrikin; maka setelah datang kepada mereka apa yang mereka sedia mengetahui kebenarannya, mereka mengingkarinya.',
        ringkasanAsbab:
          'Sebelum kedatangan Islam, setiap kali suku Yahudi Madinah bertelingkah dengan kaum Aus dan Khazraj, mereka berdoa memohon kemenangan dengan kedatangan Nabi Akhir Zaman yang telah hampir masanya. Namun apabila Nabi Muhammad ﷺ diutus daripada keturunan Arab (Bani Ismail), rasa hasad menyebabkan mereka mengingkari apa yang telah mereka ketahui ciri-cirinya. Ibnu Hajar membandingkan riwayat Ibnu Ishaq daripada Asim bin Umar dan Ibnu Abbas r.a.',
        sumberRiwayat: 'Riwayat Al-Hakim, Al-Baihaqi & Ibnu Jarir At-Tabari.',
      },
      {
        id: 'ibnuhajar-15',
        surah: 'Al-Baqarah',
        noAyat: '2:97–98',
        tema: 'Kemuliaan Malaikat Jibril a.s.',
        statusRiwayat: 'Hasan',
        ayatArab:
          'قُلْ مَن كَانَ عَدُوًّا لِّجِبْرِيلَ فَإِنَّهُ نَزَّلَهُ عَلَىٰ قَلْبِكَ بِإِذْنِ اللَّهِ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ',
        terjemahanAyat:
          'Katakanlah (wahai Muhammad): "Sesiapa yang memusuhi Jibril, maka ketahuilah bahawa dialah yang menurunkan Al-Quran ke dalam hatimu dengan izin Allah, yang mengesahkan kitab-kitab yang terdahulu."',
        ringkasanAsbab:
          'Al-Hafiz Ibnu Hajar mengkaji beberapa jalur riwayat termasuk kisah pendeta Yahudi (Abdullah bin Suriya dan rombongan Yahudi Fadak) yang bertanya kepada Nabi ﷺ tentang malaikat pembawa wahyu. Apabila baginda menyebut Jibril, mereka berkata: "Jibril ialah musuh kami kerana ia membawa peperangan dan azab, berbeza dengan Mikail." Lalu turun ayat ini menegaskan sesiapa memusuhi satu malaikat Allah bererti memusuhi Allah.',
        sumberRiwayat: 'Riwayat Musnad Ahmad, Jami’ At-Tirmidzi & Ibnu Jarir (ditahkik Ibnu Hajar).',
      },
      {
        id: 'ibnuhajar-16',
        surah: 'Al-Baqarah',
        noAyat: '2:143',
        tema: 'Umat Pertengahan & Solat Terdahulu',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَّحِيمٌ',
        terjemahanAyat:
          'Dan Allah tidak akan mensia-siakan iman kamu (solat kamu yang menghadap Baitulmaqdis dahulu). Sesungguhnya Allah amat melimpah belas kasihan dan rahmat-Nya kepada manusia.',
        ringkasanAsbab:
          'Al-Bara’ bin Azib dan Ibnu Abbas r.a. meriwayatkan apabila kiblat ditukar dari Baitulmaqdis ke Kaabah, para sahabat bimbang lalu bertanya: "Wahai Rasulullah, bagaimanakah dengan saudara-saudara kami yang telah wafat ketika solat menghadap Baitulmaqdis dahulu?" Lalu turun ayat ini menamakan "solat" sebagai "iman" dan menjamin Allah tidak sekali-kali mensia-siakan amal mereka.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'ibnuhajar-17',
        surah: 'Al-Baqarah',
        noAyat: '2:217',
        tema: 'Bulan Haram & Fitnah Syirik',
        statusRiwayat: 'Hasan',
        ayatArab:
          'يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ ۖ قُلْ قِتَالٌ فِيهِ كَبِيرٌ ۖ وَصَدٌّ عَن سَبِيلِ اللَّهِ وَكُفْرٌ بِهِ',
        terjemahanAyat:
          'Mereka bertanya kepadamu (wahai Muhammad), mengenai (hukum) berperang dalam bulan yang dihormati; katakanlah: "Peperangan dalam bulan itu adalah berdosa besar, tetapi perbuatan menghalangi (orang-orang Islam) daripada jalan Allah dan perbuatan kufur kepada-Nya adalah lebih besar lagi dosanya di sisi Allah."',
        ringkasanAsbab:
          'Dalam ekspedisi peninjauan pimpinan Abdullah bin Jahsy r.a. di Nakhlah, berlaku pertempuran kecil yang mengorbankan ‘Amr bin Al-Hadrami pada hari terakhir bulan Rejab yang disangka sudah memasuki Syaaban. Kaum Quraisy memperbesar isu mencabuli bulan haram, sehingga hati pasukan Muslim resah; maka turun ayat ini menjelaskan neraca keadilan di samping mendedahkan kezaliman Quraisy menghalangi Masjidil Haram jauh lebih besar dosanya.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari, Al-Baihaqi & tahkik Al-‘Ujab.',
      },
      {
        id: 'ibnuhajar-18',
        surah: 'Al-Baqarah',
        noAyat: '2:223',
        tema: 'Adab Suami Isteri',
        statusRiwayat: 'Sahih',
        ayatArab:
          'نِسَاؤُكُمْ حَرْثٌ لَّكُمْ فَأْتُوا حَرْثَكُمْ أَنَّىٰ شِئْتُمْ ۖ وَقَدِّمُوا لِأَنفُسِكُمْ',
        terjemahanAyat:
          'Isteri-isteri kamu adalah sebagai kebun tanaman kamu, oleh itu datangilah kebun tanaman kamu menurut cara yang kamu sukai dan sediakanlah (amal-amal yang baik) untuk diri kamu.',
        ringkasanAsbab:
          'Jabir bin Abdullah dan Ibnu Abbas r.a. meriwayatkan bahawa kaum Yahudi Madinah menyebarkan sangkaan salah terhadap adab hubungan suami isteri dari pelbagai posisi yang halal, sehingga menimbulkan keraguan dalam kalangan wanita Ansar. Apabila perkara itu ditanyakan kepada Rasulullah ﷺ, turunlah ayat ini membenarkan cara pergaulan suami isteri selagi pada tempat yang halal yang disyariatkan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari, Sahih Muslim & Jami’ At-Tirmidzi.',
      },
      {
        id: 'ibnuhajar-19',
        surah: 'Al-Baqarah',
        noAyat: '2:232',
        tema: 'Hak Wali & Perkahwinan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'فَلَا تَعْضُلُوهُنَّ أَن يَنكِحْنَ أَزْوَاجَهُنَّ إِذَا تَرَاضَوْا بَيْنَهُم بِالْمَعْرُوفِ',
        terjemahanAyat:
          'Maka janganlah kamu (wahai wali-wali nikah) menahan mereka daripada berkahwin semula dengan (bekas) suami mereka, apabila mereka (kedua-duanya) bersetuju sesama sendiri dengan cara yang baik (yang dibenarkan oleh syarak).',
        ringkasanAsbab:
          'Ma’qil bin Yasar r.a. mengahwinkan adik perempuannya dengan seorang lelaki Muslim, namun lelaki itu menceraikannya kemudian datang semula meminang setelah tamat idah apabila kedua-duanya masih saling mencintai. Ma’qil berasa marah dan bersumpah tidak akan mengahwinkan mereka semula; setelah turun ayat ini, Ma’qil segera taat, membayar kafarah sumpah, dan menikahkan semula adiknya.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sunan Abu Daud.',
      },
      {
        id: 'ibnuhajar-20',
        surah: "Ali 'Imran",
        noAyat: '3:28',
        tema: 'Loyaliti Iman & Hubungan Sosial',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'لَّا يَتَّخِذِ الْمُؤْمِنُونَ الْكَافِرِينَ أَوْلِيَاءَ مِن دُونِ الْمُؤْمِنِينَ',
        terjemahanAyat:
          'Janganlah orang-orang yang beriman mengambil orang-orang kafir menjadi teman rapat dengan meninggalkan orang-orang yang beriman.',
        ringkasanAsbab:
          'Ibnu Hajar meneliti jalur riwayat Ibnu Abbas mengenai sebahagian kaum Ansar (seperti ‘Ubadah bin As-Samit dan kelompok yang mempunyai perjanjian lama dengan Bani Quraizah/Nadhir) yang bimbang memutus hubungan pakatan keselamatan, serta membezakan antara hubungan kejiranan/muamalat yang dibenarkan dengan kesetiaan rahsia yang menjejaskan umat Islam.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & At-Thabrani (dibahaskan sanadnya oleh Ibnu Hajar).',
      },
      {
        id: 'ibnuhajar-21',
        surah: "Ali 'Imran",
        noAyat: '3:100',
        tema: 'Waspada Adu Domba',
        statusRiwayat: 'Hasan',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا إِن تُطِيعُوا فَرِيقًا مِّنَ الَّذِينَ أُوتُوا الْكِتَابَ يَرُدُّوكُم بَعْدَ إِيمَانِكُمْ كَافِرِينَ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Jika kamu taat akan sesuatu puak daripada orang-orang yang diberikan Kitab itu, nescaya mereka akan mengembalikan kamu menjadi orang-orang kafir sesudah kamu beriman.',
        ringkasanAsbab:
          'Al-Hafiz Ibnu Hajar membandingkan riwayat Zaid bin Aslam mengenai Syas bin Qais yang cuba melagakan suku Aus dan Khazraj, dengan menjelaskan bagaimana beberapa orang muda hampir terperangkap dalam hasutan mengungkit permusuhan lama sebelum turunnya rangkaian ayat 100–103 Surah Ali ‘Imran untuk memperkukuh ukhuwah Islam.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim & Ibnu Ishaq (takhrij Al-‘Ujab).',
      },
      {
        id: 'ibnuhajar-22',
        surah: "Ali 'Imran",
        noAyat: '3:152–154',
        tema: 'Pengajaran Perang Uhud',
        statusRiwayat: 'Sahih',
        ayatArab:
          'ثُمَّ أَنزَلَ عَلَيْكُم مِّن بَعْدِ الْغَمِّ أَمَنَةً نُّعَاسًا يَغْشَىٰ طَائِفَةً مِّنكُمْ',
        terjemahanAyat:
          'Kemudian sesudah (kamu mengalami kejadian) yang mendukacitakan itu, Allah menurunkan kepada kamu perasaan aman tenteram, iaitu rasa mengantuk yang meliputi segolongan daripada kamu.',
        ringkasanAsbab:
          'Abu Talhah dan Az-Zubair bin Al-‘Awwam r.a. meriwayatkan bahawa selepas kekalutan di Bukit Uhud akibat pasukan pemanah meninggalkan kedudukan mereka, Allah menurunkan rasa mengantuk yang menenangkan jiwa orang-orang beriman sejati sehingga pedang terlepas dari tangan namun mereka bangun dalam keadaan hati yang kuat dan tabah.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Jami’ At-Tirmidzi.',
      },
      {
        id: 'ibnuhajar-23',
        surah: "An-Nisa'",
        noAyat: '4:2–6',
        tema: 'Amanah Harta Anak Yatim',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَآتُوا الْيَتَامَىٰ أَمْوَالَهُمْ ۖ وَلَا تَتَبَدَّلُوا الْخَبِيثَ بِالطَّيِّبِ ۖ وَلَا تَأْكُلُوا أَمْوَالَهُمْ إِلَىٰ أَمْوَالِكُمْ',
        terjemahanAyat:
          'Dan berikanlah kepada anak-anak yatim (yang telah baligh) itu harta mereka, dan janganlah kamu tukar-gantikan yang baik dengan yang buruk; dan janganlah kamu makan harta mereka (dengan menghimpunkannya) bersama harta kamu.',
        ringkasanAsbab:
          'Ibnu Hajar menghimpunkan riwayat mengenai seorang lelaki Ghatafan dan kisah Tsabit bin Rifa’ah yang bapa saudaranya datang bertanya kepada Rasulullah ﷺ bilakah harta anak yatim wajib diserahkan. Turun rangkaian ayat awal Surah An-Nisa’ mewajibkan ujian kematangan akal (*rusyd*) dan pengurusan adil serta melarang penukaran harta berkualiti anak yatim dengan harta buruk milik penjaga.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim, At-Tabari & Al-Hakim.',
      },
      {
        id: 'ibnuhajar-24',
        surah: "An-Nisa'",
        noAyat: '4:102',
        tema: 'Fiqah Solat Khauf',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَإِذَا كُنتَ فِيهِمْ فَأَقَمْتَ لَهُمُ الصَّلَاةَ فَلْتَقُمْ طَائِفَةٌ مِّنْهُم مَّعَكَ وَلْيَأْخُذُوا أَسْلِحَتَهُمْ',
        terjemahanAyat:
          'Dan apabila engkau (wahai Muhammad) berada dalam kalangan mereka (semasa perang), lalu engkau mendirikan solat dengan mereka, maka hendaklah segolongan daripada mereka berdiri (mengerjakan solat) bersamamu, dan hendaklah mereka menyandang senjata masing-masing.',
        ringkasanAsbab:
          'Ibnu Abbas dan Abu ‘Ayyasy Az-Zuraqi r.a. meriwayatkan bahawa ketika Rasulullah ﷺ berhadapan pasukan berkuda musuh (Khalid bin Al-Walid sebelum memeluk Islam) di lembah ‘Usfan, musuh menunggu waktu Solat Asar untuk menyerang serentak apabila kaum muslimin sedang rukuk dan sujud. Jibril turun membawa ayat *Solat Khauf* di antara waktu Zohor dan Asar supaya sebahagian jemaah solat bersama Nabi ﷺ manakala sebahagian lagi mengawal senjata.',
        sumberRiwayat: 'Riwayat Sunan Abu Daud, An-Nasa’i & Mustadrak Al-Hakim (tahkik Ibnu Hajar).',
      },
      {
        id: 'ibnuhajar-25',
        surah: 'Al-Fatihah',
        noAyat: '1:1–7',
        tema: 'Perbahasan Makkiyyah & Madaniyyah Al-Fatihah',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَلَقَدْ آتَيْنَاكَ سَبْعًا مِّنَ الْمَثَانِي وَالْقُرْآنَ الْعَظِيمَ',
        terjemahanAyat:
          'Dan sesungguhnya Kami telah mengurniakan kepadamu (wahai Muhammad) tujuh ayat yang diulang-ulang bacaannya (Surah Al-Fatihah) dan Al-Quran yang agung.',
        ringkasanAsbab:
          'Dalam bahagian pembukaan *Al-‘Ujab*, Ibnu Hajar menilai riwayat Abu Hurairah r.a. dan Ibnu Abbas r.a. tentang keistimewaan turunnya Surah Al-Fatihah melalui pintu langit yang belum pernah dibuka sebelumnya, serta menapis riwayat mursal daripada Mujahid yang mendakwa Al-Fatihah turun di Madinah berbanding pandangan jumhur bahawa ia turun di Makkah.',
        sumberRiwayat: 'Riwayat Sahih Muslim & tahkik sanad Al-‘Ujab fi Bayan al-Asbab.',
      },
      {
        id: 'ibnuhajar-26',
        surah: 'Al-Baqarah',
        noAyat: '2:284–286',
        tema: 'Keringanan Taklif & Penutup Surah Al-Baqarah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ',
        terjemahanAyat:
          'Allah tidak memberati seseorang melainkan apa yang terdaya olehnya. Ia mendapat pahala kebaikan yang diusahakannya, dan ia juga menanggung dosa kejahatan yang diusahakannya.',
        ringkasanAsbab:
          'Abu Hurairah dan Ibnu Abbas r.a. meriwayatkan apabila turun ayat 284 ("sama ada kamu zahirkan isi hati atau sembunyikannya, Allah akan menghisabnya"), para sahabat datang berlutut mengadu kepada Nabi ﷺ bahawa mereka bimbang tidak terdaya menanggung hisab lintasan hati. Setelah mereka berikrar "Kami dengar dan kami taat", Allah menurunkan ayat 286 meringankan beban dan mengampunkan lintasan hati selagi tidak diucap atau dilakukan.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Musnad Ahmad (dinukil dalam Al-‘Ujab).',
      },
      {
        id: 'ibnuhajar-27',
        surah: "Ali 'Imran",
        noAyat: '3:169',
        tema: 'Kemuliaan Hidup Syuhada’ Uhud',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَلَا تَحْسَبَنَّ الَّذِينَ قُتِلُوا فِي سَبِيلِ اللَّهِ أَمْوَاتًا ۚ بَلْ أَحْيَاءٌ عِندَ رَبِّهِمْ يُرْزَقُونَ',
        terjemahanAyat:
          'Dan jangan sekali-kali engkau menyangka orang-orang yang terbunuh (gugur syahid) pada jalan Allah itu mati, bahkan mereka adalah hidup (secara istimewa) di sisi Tuhan mereka dengan mendapat rezeki.',
        ringkasanAsbab:
          'Ibnu Abbas dan Jabir bin Abdullah r.a. meriwayatkan bahawa selepas Perang Uhud, Rasulullah ﷺ memberitahu roh para syuhada’ berada dalam tembolok burung hijau yang terbang bebas di syurga lalu mereka memohon disampaikan berita nikmat mereka kepada saudara-saudara yang masih hidup agar tidak takut berjuang; lalu Allah menurunkan rangkaian ayat 169–171 Surah Ali ‘Imran.',
        sumberRiwayat: 'Riwayat Sahih Muslim, Sunan Abu Daud & Jami’ At-Tirmidzi.',
      },
      {
        id: 'ibnuhajar-28',
        surah: "An-Nisa'",
        noAyat: '4:105–113',
        tema: 'Takhrij Kisah Tu’mah bin Ubairiq & Keadilan',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَلَوْلَا فَضْلُ اللَّهِ عَلَيْكَ وَرَحْمَتُهُ لَهَمَّت طَّائِفَةٌ مِّنْهُمْ أَن يُضِلُّوكَ',
        terjemahanAyat:
          'Dan kalaulah tidak kerana limpah kurnia Allah dan rahmat-Nya kepadamu (wahai Muhammad), tentulah segolongan daripada mereka berazam hendak menyesatkanmu.',
        ringkasanAsbab:
          'Dalam bahagian akhir Surah An-Nisa’ pada kitab *Al-‘Ujab*, Al-Hafiz Ibnu Hajar menghuraikan secara teliti sanad Qatadah bin An-Nu’man r.a. tentang kes kecurian baju besi oleh Tu’mah bin Ubairiq yang cuba menganiaya seorang lelaki Yahudi yang tidak bersalah, serta menunjukkan betapa Al-Quran membela keadilan tanpa memihak kepada kaum kerabat yang khianat.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi, Mustadrak Al-Hakim & analisis sanad Al-‘Ujab.',
      },
      {
        id: 'ibnuhajar-29',
        surah: "An-Nisa'",
        noAyat: '4:127–128',
        tema: 'Hak Anak Yatim Perempuan & Perdamaian Keluarga',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَيَسْتَفْتُونَكَ فِي النِّسَاءِ ۖ قُلِ اللَّهُ يُفْتِيكُمْ فِيهِنَّ ... وَالصُّلْحُ خَيْرٌ',
        terjemahanAyat:
          'Dan mereka meminta fatwa kepadamu (wahai Muhammad) mengenai perempuan-perempuan. Katakanlah: "Allah memberi fatwa kepada kamu tentang mereka"... dan perdamaian itu lebih baik.',
        ringkasanAsbab:
          'Ummul Mukminin Aisyah r.a. menjelaskan kepada ‘Urwah bin Az-Zubair bahawa ayat 127 turun mengenai wali yang enggan mengahwini anak yatim perempuan yang kurang menarik atau menghalangnya berkahwin demi membolot hartanya, manakala ayat 128 turun tentang isteri yang bimbang diceraikan lalu memilih perdamaian (*sulh*) yang diredai syarak. Inilah antara bahagian terakhir yang sempat ditulis dalam *Al-‘Ujab*.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim (penutup bahagian An-Nisa’ dalam Al-‘Ujab).',
      },
    ],
  },
  {
    id: 'al-nisaburi',
    urutan: 4,
    nama: 'Asbab al-Nuzul (Al-Nisaburi)',
    namaArab: 'أسباب النزول (النيسابوري)',
    pengarang: 'Nizam al-Din al-Hasan bin Muhammad al-Nisaburi',
    tahunWafat: 'w. 728 H',
    cakupan: 'Lengkap 114 Surah (Tafsir Balaghah, Munasabah & Riwayat Sebab Turun Ayat)',
    metodologi:
      'Menghimpunkan sebab turun ayat dalam kerangka kefahaman tafsir sastera, balaghah, dan hikmah keserasian antara ayat (munasabat al-ayat) seiring karya tafsir agung beliau Ghara’ib Al-Quran.',
    keistimewaan:
      'Menghubungkan konteks sejarah penurunan ayat dengan keindahan susunan bahasa Al-Quran serta pengajaran rohani untuk para pembaca.',
    warnaLencana: '#FFF8E7',
    entri: [
      {
        id: 'nisaburi-1',
        surah: 'Al-Anfal',
        noAyat: '8:1',
        tema: 'Persaudaraan & Kepimpinan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَسْأَلُونَكَ عَنِ الْأَنفَالِ ۖ قُلِ الْأَنفَالُ لِلَّهِ وَالرَّسُولِ ۖ فَاتَّقُوا اللَّهَ وَأَصْلِحُوا ذَاتَ بَيْنِكُمْ',
        terjemahanAyat:
          'Mereka bertanya kepadamu (wahai Muhammad) tentang harta rampasan perang. Katakanlah: "Harta rampasan perang itu (terserah) bagi Allah dan bagi Rasul-Nya (untuk menentukan pembahagiannya). Oleh itu, bertakwalah kamu kepada Allah dan perbaikilah keadaan perhubungan di antara kamu."',
        ringkasanAsbab:
          'Turun selepas Perang Badar apabila berlaku perselisihan kecil antara kumpulan sahabat yang mengumpul harta rampasan dengan kumpulan yang mengejar musuh dan mengawal Rasulullah ﷺ. Ayat ini menyerahkan keputusan pembahagian kepada wahyu sambil menegaskan keutamaan memelihara persaudaraan.',
        sumberRiwayat: 'Riwayat Musnad Ahmad & Sunan Abu Daud daripada Ubadah bin As-Samit r.a.',
      },
      {
        id: 'nisaburi-2',
        surah: 'Al-Baqarah',
        noAyat: '2:284–286',
        tema: 'Rahmat & Keringanan Beban',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ',
        terjemahanAyat:
          'Allah tidak memberati seseorang melainkan apa yang terdaya olehnya. Ia mendapat pahala kebaikan yang diusahakannya, dan ia juga menanggung dosa kejahatan yang diusahakannya.',
        ringkasanAsbab:
          'Abu Hurairah r.a. meriwayatkan apabila turun ayat 284 ("Jika kamu melahirkan atau menyembunyikan isi hati, Allah akan menghisabnya"), para sahabat datang berlutut bimbang lintasan hati mereka tidak dapat dikawal. Nabi ﷺ mengajar mereka mengucapkan "Kami dengar dan kami taat" tanpa membantah seperti umat terdahulu; maka Allah menurunkan dua ayat terakhir Surah Al-Baqarah yang memaafkan bisikan hati selagi tidak dilakukan.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Musnad Ahmad.',
      },
      {
        id: 'nisaburi-3',
        surah: 'Yusuf',
        noAyat: '12:1–3',
        tema: 'Kesusasteraan & Ibrah Sejarah',
        statusRiwayat: 'Hasan',
        ayatArab:
          'نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ بِمَا أَوْحَيْنَا إِلَيْكَ هَٰذَا الْقُرْآنَ وَإِن كُنتَ مِن قَبْلِهِ لَمِنَ الْغَافِلِينَ',
        terjemahanAyat:
          'Kami ceritakan kepadamu (wahai Muhammad) seindah-indah kisah dengan jalan Kami wahyukan kepadamu Al-Quran ini, padahal sebenarnya engkau sebelum datangnya wahyu itu, adalah daripada orang-orang yang tidak pernah menyedari akan halnya.',
        ringkasanAsbab:
          'Para sahabat berkata kepada Rasulullah ﷺ pada tempoh penuh tekanan di Makkah: "Wahai Rasulullah, alangkah baiknya jika engkau ceritakan kepada kami suatu kisah pengajaran." Al-Nisaburi menjelaskan munasabah turunnya Surah Yusuf secara penuh dalam satu surah dengan susunan sastera paling halus untuk menghiburkan Nabi ﷺ dan kaum mukminin bahawa kesusahan dan pengkhianatan akhirnya bertukar menjadi kemenangan.',
        sumberRiwayat: 'Riwayat Al-Hakim & Ibnu Jarir daripada Sa’ad bin Abi Waqqash r.a.',
      },
      {
        id: 'nisaburi-4',
        surah: "Ar-Ra'd",
        noAyat: '13:13',
        tema: 'Keagungan Alam & Kekuasaan Allah',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَيُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ وَيُرْسِلُ الصَّوَاعِقَ فَيُصِيبُ بِهَا مَن يَشَاءُ',
        terjemahanAyat:
          'Dan guruh (petir) bertasbih dengan memuji-Nya, demikian pula para malaikat kerana takut kepada-Nya. Dan Dialah yang menghantarkan petir lalu Ia menyambar sesiapa yang dikehendaki-Nya.',
        ringkasanAsbab:
          'Diriwayatkan mengenai Arbad bin Qais dan ‘Amir bin At-Tufail yang datang ke Madinah berniat jahat membunuh Rasulullah ﷺ secara senyap. Ketika berada di padang pasir setelah pulang dengan keangkuhan, Arbad disambar petir hingga terbakar. Al-Nisaburi mengaitkan kehebatan fenomena guruh dan halilintar dalam ayat ini sebagai tasbih alam dan amaran kekuasaan Tuhan.',
        sumberRiwayat: 'Riwayat Al-Wahidi, At-Tabari & Al-Bazzar daripada Anas bin Malik r.a.',
      },
      {
        id: 'nisaburi-5',
        surah: 'An-Nur',
        noAyat: '24:11–16',
        tema: 'Maruah & Fitnah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِنَّ الَّذِينَ جَاءُوا بِالْإِفْكِ عُصْبَةٌ مِّنكُمْ ۚ لَا تَحْسَبُوهُ شَرًّا لَّكُم ۖ بَلْ هُوَ خَيْرٌ لَّكُمْ',
        terjemahanAyat:
          'Sesungguhnya orang-orang yang membawa berita yang amat dusta itu ialah segolongan daripada kalangan kamu; janganlah kamu menyangka (berita yang dusta) itu buruk bagi kamu, bahkan ia baik bagi kamu.',
        ringkasanAsbab:
          'Selepas Perang Bani Al-Mustaliq, Ummul Mukminin Aisyah r.a. tertinggal di belakang rombongan ketika mencari kalungnya yang tercicir, lalu dibantu pulang oleh Safwan bin Al-Mu’attal r.a. Golongan munafik menyebarkan fitnah keji (Hadits al-Ifk) selama sebulan penuh kesedihan sebelum Allah menurunkan sepuluh ayat pembelaan suci daripada langit yang membersihkan nama Aisyah buat selama-lamanya.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'nisaburi-6',
        surah: 'Al-Furqan',
        noAyat: '25:68–70',
        tema: 'Taubat & Perubahan Hidup',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِلَّا مَن تَابَ وَآمَنَ وَعَمِلَ عَمَلًا صَالِحًا فَأُولَٰئِكَ يُبَدِّلُ اللَّهُ سَيِّئَاتِهِمْ حَسَنَاتٍ',
        terjemahanAyat:
          'Kecuali orang yang bertaubat dan beriman serta mengerjakan amal yang baik, maka orang-orang itu, Allah akan menggantikan (mengubah) kejahatan mereka dengan kebaikan.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan sekumpulan penduduk Makkah yang pernah melakukan pembunuhan dan zina datang bertanya kepada Nabi ﷺ adakah taubat mereka diterima walaupun agama Islam melarang keras perbuatan tersebut. Maka turunlah ayat rahmat dan pengecualian ini yang membuka pintu hijrah rohani seluas-luasnya bagi sesiapa yang benar-benar bertaubat.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'nisaburi-7',
        surah: 'Az-Zumar',
        noAyat: '39:53',
        tema: 'Harapan & Pengampunan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا',
        terjemahanAyat:
          'Katakanlah (wahai Muhammad): "Wahai hamba-hamba-Ku yang telah melampaui batas terhadap diri mereka sendiri, janganlah kamu berputus asa daripada rahmat Allah, kerana sesungguhnya Allah mengampunkan segala dosa."',
        ringkasanAsbab:
          'Al-Nisaburi memaparkan riwayat Wahsyi (pembunuh Saidina Hamzah sebelum memeluk Islam) serta sekumpulan ahli maksiat Makkah yang bimbang dosa-dosa silam menghalang pengampunan mereka. Ayat ini turun dengan panggilan paling lembut ("Wahai hamba-hamba-Ku") untuk menyalakan semula harapan taubat.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari daripada Ibnu Abbas r.a.',
      },
      {
        id: 'nisaburi-8',
        surah: 'Al-Fath',
        noAyat: '48:1–2',
        tema: 'Strategi & Kemenangan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا ﴿١﴾ لِّيَغْفِرَ لَكَ اللَّهُ مَا تَقَدَّمَ مِن ذَنبِكَ وَمَا تَأَخَّرَ ﴿٢﴾',
        terjemahanAyat:
          'Sesungguhnya Kami telah membuka bagi perjuanganmu (wahai Muhammad) satu jalan kemenangan yang jelas nyata, supaya Allah mengampunkan dosamu yang telah lalu dan yang akan datang.',
        ringkasanAsbab:
          'Ketika pulang dari Perjanjian Hudaibiyyah (tahun 6 H) dalam keadaan sebahagian sahabat berasa berat hati kerana syarat perjanjian yang kelihatan merugikan umat Islam, turunlah Surah Al-Fath di perjalanan antara Makkah dan Madinah. Nabi ﷺ bersabda bahawa surah ini lebih baginda kasihi daripada segala sesuatu di atas muka bumi kerana perdamaian itu membuka pintu penyebaran Islam secara besar-besaran.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim daripada Umar r.a. dan Anas r.a.',
      },
      {
        id: 'nisaburi-9',
        surah: "'Abasa",
        noAyat: '80:1–10',
        tema: 'Adab Dakwah & Kesaksamaan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'عَبَسَ وَتَوَلَّىٰ ﴿١﴾ أَن جَاءَهُ الْأَعْمَىٰ ﴿٢﴾ وَمَا يُدْرِيكَ لَعَلَّهُ يَزَّكَّىٰ ﴿٣﴾',
        terjemahanAyat:
          'Ia memasamkan muka dan berpaling, kerana ia didatangi orang buta. Dan apa jalannya engkau dapat mengetahui (tujuannya, wahai Muhammad)? Barangkali ia mahu membersihkan hatinya (dengan pelajaran agama yang didapatinya daripadamu).',
        ringkasanAsbab:
          'Ketika Rasulullah ﷺ sedang tekun berdakwah kepada pembesar Quraisy seperti ‘Utbah bin Rabi’ah dengan harapan mereka memeluk Islam, datang Abdullah bin Ummi Maktum r.a. yang buta meminta diajar ayat Al-Quran. Kerana ingin menjaga kesinambungan dakwah pembesar Quraisy, baginda kurang memberi tumpuan kepadanya, lalu Allah menegur dengan penuh hikmah agar pencari hidayah yang ikhlas sentiasa diutamakan.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi & Al-Muwatta’ Malik daripada Aisyah r.a.',
      },
      {
        id: 'nisaburi-10',
        surah: 'Al-Baqarah',
        noAyat: '2:44',
        tema: 'Integriti Ilmu & Amalan',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'أَتَأْمُرُونَ النَّاسَ بِالْبِرِّ وَتَنسَوْنَ أَنفُسَكُمْ وَأَنتُمْ تَتْلُونَ الْكِتَابَ ۚ أَفَلَا تَعْقِلُونَ',
        terjemahanAyat:
          'Patutkah kamu menyuruh manusia supaya berbuat kebaikan sedang kamu lupa akan diri kamu sendiri, padahal kamu semua membaca Kitab Allah? Tidakkah kamu berakal?',
        ringkasanAsbab:
          'Al-Nisaburi memaparkan riwayat Ibnu Abbas r.a. mengenai segolongan ahli kitab di Madinah yang menasihati kaum kerabat mereka supaya berpegang pada agama dan kebenaran risalah Nabi Muhammad ﷺ secara diam-diam, tetapi mereka sendiri enggan memeluk Islam demi menjaga kedudukan. Munasabah ayat ini menekankan keselarasan antara dakwah lisan dan amalan diri.',
        sumberRiwayat: 'Riwayat Al-Wahidi & Ibnu Jarir At-Tabari (ulasan balaghah Al-Nisaburi).',
      },
      {
        id: 'nisaburi-11',
        surah: 'Al-Baqarah',
        noAyat: '2:204–205',
        tema: 'Retorika Palsu & Kerosakan',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَمِنَ النَّاسِ مَن يُعْجِبُكَ قَوْلُهُ فِي الْحَيَاةِ الدُّنْيَا وَيُشْهِدُ اللَّهَ عَلَىٰ مَا فِي قَلْبِهِ وَهُوَ أَلَدُّ الْخِصَامِ',
        terjemahanAyat:
          'Dan di antara manusia ada orang yang tutur katanya mengenai hal kehidupan dunia menyebabkan engkau tertarik hati (mendengarnya), dan ia pula menjadikan Allah sebagai saksi atas kebenaran niat hatinya, padahal ia adalah seorang yang amat keras permusuhannya.',
        ringkasanAsbab:
          'As-Suddi meriwayatkan ayat ini turun mengenai Al-Akhnas bin Syuraiq Ats-Tsaqafi yang datang menemui Nabi ﷺ dengan tutur kata manis menyatakan keimanannya, namun selepas keluar beliau membakar tanaman serta membunuh ternakan kaum muslimin pada waktu malam. Al-Nisaburi menggandingkan ayat ini dengan ayat 207 tentang pengorbanan Suhaib Ar-Rumi sebagai kontras sastera antara kemunafikan dan keikhlasan.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Al-Wahidi.',
      },
      {
        id: 'nisaburi-12',
        surah: "Ali 'Imran",
        noAyat: '3:79–80',
        tema: 'Tauhid Rububiyyah & Kenabian',
        statusRiwayat: 'Hasan',
        ayatArab:
          'مَا كَانَ لِبَشَرٍ أَن يُؤْتِيَهُ اللَّهُ الْكِتَابَ وَالْحُكْمَ وَالنُّبُوَّةَ ثُمَّ يَقُولَ لِلنَّاسِ كُونُوا عِبَادًا لِّي مِن دُونِ اللَّهِ',
        terjemahanAyat:
          'Tidaklah patut bagi seseorang manusia yang Allah berikan kepadanya Kitab agama dan hikmah serta pangkat Nabi, kemudian ia tergamak mengatakan kepada orang ramai: "Hendaklah kamu menjadi orang-orang yang menyembahku dengan meninggalkan perbuatan menyembah Allah."',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan apabila pendeta Yahudi dan rombongan Nasrani Najran berkumpul di sisi Rasulullah ﷺ, Abu Rafi’ Al-Qurazi bertanya adakah Nabi ﷺ mahu mereka sujud menyembah baginda sebagaimana golongan Nasrani memuja Nabi Isa. Baginda menafikannya dengan tegas ("Ma’adzallah!"), lalu turunlah ayat yang menyentuh hikmah misi semua para nabi iaitu menyeru manusia menjadi *rabbaniyyin* kepada Allah semata-mata.',
        sumberRiwayat: 'Riwayat Ibnu Ishaq & Ibnu Abi Hatim.',
      },
      {
        id: 'nisaburi-13',
        surah: "Al-An'am",
        noAyat: '6:108',
        tema: 'Etika Dialog & Kebijaksanaan',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَلَا تَسُبُّوا الَّذِينَ يَدْعُونَ مِن دُونِ اللَّهِ فَيَسُبُّوا اللَّهَ عَدْوًا بِغَيْرِ عِلْمٍ',
        terjemahanAyat:
          'Dan janganlah kamu cerca benda-benda yang mereka sembah selain daripada Allah, kerana mereka kelak akan mencerca Allah secara melampaui batas tanpa pengetahuan.',
        ringkasanAsbab:
          'Para sahabat pada zaman Makkah berasa geram dengan kedegilan musyrikin lalu mencerca berhala mereka, menyebabkan pembesar Quraisy membalas dengan perkataan keji terhadap Allah dan mengugut Abu Talib. Al-Nisaburi menjelaskan prinsip *sadd adz-dzara’i* (menutup pintu kerosakan) dalam ayat ini: meninggalkan celaan yang memicu cercaan terhadap nama Allah lebih utama dalam dakwah berhikmah.',
        sumberRiwayat: 'Riwayat Abdurrazzaq & Ibnu Abi Hatim daripada Qatadah.',
      },
      {
        id: 'nisaburi-14',
        surah: "Al-A'raf",
        noAyat: '7:175–176',
        tema: 'Ujian Ilmu & Hawa Nafsu',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَاتْلُ عَلَيْهِمْ نَبَأَ الَّذِي آتَيْنَاهُ آيَاتِنَا فَانسَلَخَ مِنْهَا فَأَتْبَعَهُ الشَّيْطَانُ فَكَانَ مِنَ الْغَاوِينَ',
        terjemahanAyat:
          'Dan bacakanlah kepada mereka (wahai Muhammad) khabar berita seorang yang Kami beri kepadanya pengetahuan mengenai ayat-ayat Kami, kemudian ia menjadikan dirinya terkeluar daripada mematuhinya, lalu ia diikuti oleh syaitan, maka menjadilah ia daripada orang-orang yang sesat.',
        ringkasanAsbab:
          'Al-Nisaburi menukilkan riwayat Ibnu Mas’ud dan Ibnu Abbas r.a. mengenai Bal’am bin Ba’ura’ (dan sebahagian riwayat menyebut Umayyah bin Abi As-Salt yang mengenal kebenaran tauhid tetapi menolaknya kerana hasad). Perumpamaan sastera dalam ayat ini memperingatkan betapa ilmu tanpa ketakwaan boleh menyebabkan seseorang menanggalkan kemuliaannya sebagaimana kulit ditanggalkan.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Al-Hakim.',
      },
      {
        id: 'nisaburi-15',
        surah: 'At-Taubah',
        noAyat: '9:34–35',
        tema: 'Zakat & Tanggungjawab Harta',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَالَّذِينَ يَكْنِزُونَ الذَّهَبَ وَالْفِضَّةَ وَلَا يُنفِقُونَهَا فِي سَبِيلِ اللَّهِ فَبَشِّرْهُم بِعَذَابٍ أَلِيمٍ',
        terjemahanAyat:
          'Dan orang-orang yang menyimpan emas dan perak serta tidak membelanjakannya pada jalan Allah, maka khabarkanlah kepada mereka dengan (balasan) azab seksa yang tidak terperi sakitnya.',
        ringkasanAsbab:
          'Ibnu Umar r.a. meriwayatkan kebimbangan para sahabat apabila turun ayat ini sehingga Umar bertanya kepada Rasulullah ﷺ apakah harta yang boleh disimpan untuk anak cucu. Nabi ﷺ bersabda bahawa zakat adalah penyuci harta; apa sahaja harta yang telah ditunaikan zakatnya bukan lagi simpanan terkutuk (*kanz*), melainkan apabila ditahan daripada hak Allah dan keperluan fakir miskin.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sunan Abu Daud.',
      },
      {
        id: 'nisaburi-16',
        surah: 'Yunus',
        noAyat: '10:12',
        tema: 'Psikologi Manusia & Syukur',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَإِذَا مَسَّ الْإِنسَانَ الضُّرُّ دَعَانَا لِجَنبِهِ أَوْ قَاعِدًا أَوْ قَائِمًا فَلَمَّا كَشَفْنَا عَنْهُ ضُرَّهُ مَرَّ كَأَن لَّمْ يَدْعُنَا إِلَىٰ ضُرٍّ مَّسَّهُ',
        terjemahanAyat:
          'Dan apabila seseorang manusia ditimpa kesusahan, merayulah ia kepada Kami (dalam segala keadaan), sama ada ia sedang berbaring atau duduk ataupun berdiri; kemudian setelah Kami hapuskan kesusahan itu daripadanya, ia terus membawa cara lamanya seolah-olah ia tidak pernah merayu kepada Kami.',
        ringkasanAsbab:
          'Al-Nisaburi menukilkan catatan ahli tafsir mengenai sikap sebahagian penentang dakwah Makkah yang merintih penuh ketakutan ketika ditimpa kemarau atau penyakit, namun kembali sombong sejurus diselamatkan. Ayat ini menyingkap psikologi manusia yang rapuh apabila terputus daripada rasa syukur.',
        sumberRiwayat: 'Tafsir Ghara’ib Al-Quran Al-Nisaburi & At-Tabari.',
      },
      {
        id: 'nisaburi-17',
        surah: "Al-Isra'",
        noAyat: '17:90–93',
        tema: 'Hakikat Kenabian & Mukjizat',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَقَالُوا لَن نُّؤْمِنَ لَكَ حَتَّىٰ تَفْجُرَ لَنَا مِنَ الْأَرْضِ يَنبُوعًا',
        terjemahanAyat:
          'Dan mereka berkata: "Kami tidak sekali-kali akan beriman kepadamu sehingga engkau memancarkan mata air daripada bumi bagi kami."',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan pembesar Quraisy seperti ‘Utbah, Syaibah, Abu Sufyan, dan Al-Walid bin Al-Mughirah berkumpul selepas matahari terbenam di belakang Kaabah dan memanggil Nabi ﷺ lalu menuntut baginda memancarkan sungai di Makkah, memiliki istana emas, atau menaiki tangga ke langit sambil membawa kitab bertulis. Baginda menegaskan: "Subhanallah! Bukankah aku ini hanyalah seorang manusia yang diutus sebagai Rasul?"',
        sumberRiwayat: 'Riwayat Sirah Ibnu Ishaq & Al-Hakim.',
      },
      {
        id: 'nisaburi-18',
        surah: 'Al-Hajj',
        noAyat: '22:11',
        tema: 'Keteguhan Iman Ketika Diuji',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَمِنَ النَّاسِ مَن يَعْبُدُ اللَّهَ عَلَىٰ حَرْفٍ ۖ فَإِنْ أَصَابَهُ خَيْرٌ اطْمَأَنَّ بِهِ ۖ وَإِنْ أَصَابَتْهُ فِتْنَةٌ انقَلَبَ عَلَىٰ وَجْهِهِ',
        terjemahanAyat:
          'Dan ada di antara manusia yang menyembah Allah dengan sikap dan pendirian yang tidak tetap, iaitu kalau ia beroleh kebaikan, senanglah hatinya dengan keadaan itu; dan kalau pula ia ditimpa fitnah kesusahan, berbaliklah ia semula (kepada kekufurannya).',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan tentang segolongan orang Badwi yang datang memeluk Islam di Madinah; jika isteri mereka melahirkan anak lelaki dan kuda mereka membiak subur, mereka berkata "Agama ini sangat baik", tetapi jika ditimpa demam atau kemarau mereka mengeluh dan berpaling. Al-Nisaburi memuji keindahan metafora "beribadah di atas tebing" yang menggambarkan iman bersyarat material.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari.',
      },
      {
        id: 'nisaburi-19',
        surah: 'Al-Ahzab',
        noAyat: '33:10–11',
        tema: 'Ketabahan di Perang Khandaq',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِذْ جَاءُوكُم مِّن فَوْقِكُمْ وَمِنْ أَسْفَلَ مِنكُمْ وَإِذْ زَاغَتِ الْأَبْصَارُ وَبَلَغَتِ الْقُلُوبُ الْحَنَاجِرَ',
        terjemahanAyat:
          'Masa itu ialah masa tentera musuh datang melanggar kamu dari sebelah atas dan dari sebelah bawah tempat pertahanan kamu; dan masa itu ialah masa pemandangan mata kamu tidak berketentuan arah (kerana gempar dan bingung) serta hati pun resah gelisah (seakan-akan naik ke kerongkong).',
        ringkasanAsbab:
          'Turun menggambarkan suasana getir Perang Ahzab (Khandaq) pada tahun 5 H apabila pakatan Quraisy, Ghatafan, dan Yahudi Bani Quraizah mengepung Madinah dari arah timur dan barat dalam cuaca sejuk mencengkam dan kelaparan selama hampir sebulan. Ayat ini menzahirkan ujian jiwa sebelum Allah menghantar angin kencang dan tentera malaikat memecahkan kepungan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sirah Ibnu Hisham.',
      },
      {
        id: 'nisaburi-20',
        surah: 'Yasin',
        noAyat: '36:77–83',
        tema: 'Hari Kebangkitan & Kuasa Pencipta',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَضَرَبَ لَنَا مَثَلًا وَنَسِيَ خَلْقَهُ ۖ قَالَ مَن يُحْيِي الْعِظَامَ وَهِيَ رَمِيمٌ',
        terjemahanAyat:
          'Serta ia mengemukakan satu misal perbandingan kepada Kami dan ia pula lupakan keadaan Kami menciptakannya sambil ia bertanya: "Siapakah yang dapat menghidupkan tulang-tulang yang telah hancur menjadi debu?"',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa Al-‘Ash bin Wa’il (atau Ubay bin Khalaf) membawa seketul tulang usang ke hadapan Rasulullah ﷺ lalu meremukkannya di udara sambil mencabar baginda tentang kebangkitan hari kiamat. Allah menurunkan jawapan balaghah yang mengetuk akal logik: Zat yang menciptakannya buat pertama kali daripada tiada pasti jauh lebih berkuasa menghidupkannya semula.',
        sumberRiwayat: 'Riwayat Al-Hakim & Ibnu Abi Hatim.',
      },
      {
        id: 'nisaburi-21',
        surah: 'Al-Hujurat',
        noAyat: '49:11–12',
        tema: 'Kesucian Ukhuwah & Larangan Mengumpat',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا يَسْخَرْ قَوْمٌ مِّن قَوْمٍ عَسَىٰ أَن يَكُونُوا خَيْرًا مِّنْهُمْ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Janganlah sesuatu puak (daripada kaum lelaki) mencemuh dan merendah-rendahkan puak lelaki yang lain, kerana harus puak yang dicemuhkan itu lebih baik daripada mereka.',
        ringkasanAsbab:
          'Abu Jabirah bin Ad-Dhahhak meriwayatkan bahawa di Madinah dahulu ramai penduduk memiliki dua atau tiga gelaran sindiran, lalu apabila Nabi ﷺ memanggil seseorang dengan gelaran itu, sahabat memberitahu baginda bahawa tuan punya nama tidak menyukainya; maka turunlah larangan memanggil gelaran buruk (*tanabuz bil alqab*). Al-Nisaburi turut mengaitkan ayat 11 dengan teguran terhadap ejekan rombongan Bani Tamim terhadap sahabat yang kurang berada.',
        sumberRiwayat: 'Riwayat Sunan Abu Daud, Jami’ At-Tirmidzi & Ibnu Majah.',
      },
      {
        id: 'nisaburi-22',
        surah: 'Al-Qamar',
        noAyat: '54:1–2',
        tema: 'Mukjizat Terbelahnya Bulan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ ﴿١﴾ وَإِن يَرَوْا آيَةً يُعْرِضُوا وَيَقُولُوا سِحْرٌ مُّسْتَمِرٌّ ﴿٢﴾',
        terjemahanAyat:
          'Telah hampir saat (kedatangan hari kiamat) dan terbelahlah bulan. Dan kalau mereka (kaum musyrik Makkah) melihat sesuatu mukjizat, mereka berpaling ingkar sambil berkata: "(Ini ialah) sihir yang terus-menerus berlaku."',
        ringkasanAsbab:
          'Anas bin Malik dan Ibnu Mas’ud r.a. meriwayatkan bahawa penduduk Makkah meminta Rasulullah ﷺ memperlihatkan satu tanda kebesaran kenabian. Baginda berdoa lalu Allah membelah bulan kepada dua bahagian sehingga kelihatan Gunung Hira’ berada di antara kedua belahan tersebut. Namun kaum musyrikin tetap berpaling dengan menuduhnya sihir yang berpanjangan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'nisaburi-23',
        surah: 'Al-Muzzammil',
        noAyat: '73:1–4',
        tema: 'Tarbiah Jiwa & Qiyamullail',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الْمُزَّمِّلُ ﴿١﴾ قُمِ اللَّيْلَ إِلَّا قَلِيلًا ﴿٢﴾ إِنَّا سَنُلْقِي عَلَيْكَ قَوْلًا ثَقِيلًا ﴿٥﴾',
        terjemahanAyat:
          'Wahai orang yang berselimut! Bangunlah sembahyang Tahajjud pada waktu malam, selain daripada sedikit masa (yang tak dapat tidak untuk berehat)... Sesungguhnya Kami akan menurunkan kepadamu wahyu (Al-Quran yang mengandungi perintah-perintah) yang berat.',
        ringkasanAsbab:
          'Ummul Mukminin Aisyah r.a. meriwayatkan apabila turun permulaan Surah Al-Muzzammil, Nabi ﷺ dan para sahabat mendirikan solat malam selama setahun penuh sehingga kaki mereka bengkak sebelum Allah menurunkan ayat 20 sebagai keringanan (*takhfif*) di Madinah. Al-Nisaburi menekankan munasabah indah: kekuatan rohani pada waktu malam menjadi bekalan memikul amanah "perkataan yang berat".',
        sumberRiwayat: 'Riwayat Sahih Muslim & Sunan An-Nasa’i.',
      },
      {
        id: 'nisaburi-24',
        surah: 'Al-Muddatstsir',
        noAyat: '74:11–26',
        tema: 'Ketinggian Sastera Al-Quran',
        statusRiwayat: 'Hasan',
        ayatArab:
          'ذَرْنِي وَمَنْ خَلَقْتُ وَحِيدًا ﴿١١﴾ إِنَّهُ فَكَّرَ وَقَدَّرَ ﴿١٨﴾ فَقُتِلَ كَيْفَ قَدَّرَ ﴿١٩﴾',
        terjemahanAyat:
          'Biarkanlah Aku sahaja membalas orang (yang menentangmu) yang Aku ciptakan dia seorang diri (tanpa harta dan anak)... Sesungguhnya ia telah memikirkan dan mereka-reka (tuduhan terhadap Al-Quran), maka binasalah dia hendaknya bagaimana ia berani mereka-reka.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa Al-Walid bin Al-Mughirah datang mendengar bacaan Al-Quran daripada Nabi ﷺ sehingga hatinya terpukau dan mengakui di hadapan kaum Quraisy: "Demi Allah, sesungguhnya pada kalam itu ada kemanisan dan keindahan, bahagian atasnya berbuah dan akarnya subur." Namun demi menjaga ego daripada Abu Jahal, beliau berfikir panjang lalu memfitnah Al-Quran sebagai "sihir yang dipelajari".',
        sumberRiwayat: 'Riwayat Al-Hakim & Al-Baihaqi (dibahaskan balaghahnya oleh Al-Nisaburi).',
      },
      {
        id: 'nisaburi-25',
        surah: 'Ad-Dukhan',
        noAyat: '44:10–16',
        tema: 'Doa & Ujian Kemarau Quraisy',
        statusRiwayat: 'Sahih',
        ayatArab:
          'فَارْتَقِبْ يَوْمَ تَأْتِي السَّمَاءُ بِدُخَانٍ مُّبِينٍ ﴿١٠﴾ رَبَّنَا اكْشِفْ عَنَّا الْعَذَابَ إِنَّا مُؤْمِنُونَ ﴿١٢﴾',
        terjemahanAyat:
          'Oleh itu tunggulah (wahai Muhammad) semasa langit membawa asap kemarau yang jelas nyata... (Pada saat itu mereka merayu dengan berkata): "Wahai Tuhan kami! Hapuskanlah azab ini daripada kami, sesungguhnya kami akan beriman!"',
        ringkasanAsbab:
          'Abdullah bin Mas’ud r.a. menjelaskan ketika kaum Quraisy berdegil menentang Nabi ﷺ di Makkah, baginda berdoa memohon ditimpakan musim kemarau seperti zaman Nabi Yusuf. Kemarau dahsyat melanda hingga mereka terpaksa memakan bangkai dan kulit serta melihat bayangan seakan-akan asap di antara langit dan bumi akibat kelaparan; Abu Sufyan datang merayu agar Nabi ﷺ mendoakan hujan, namun selepas pulih mereka kembali ingkar.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      ...ASBAB_EXTRA_NISABURI,
    ],
  },
  {
    id: 'al-ikk',
    urutan: 5,
    nama: "Tashil al-Wushul ila Ma'rifah Asbab al-Nuzul",
    namaArab: 'تسهيل الوصول إلى معرفة أسباب النزول',
    pengarang: "Dr. Khalid 'Abdurrahman al-'Ikk",
    tahunWafat: 'Ulama Kontemporari (w. 1419 H / 1999 M)',
    cakupan: 'Sekitar 85+ Surah (Susunan Sistematik Ayat-Ayat Pilihan Seluruh Al-Quran)',
    metodologi:
      'Pendekatan moden yang sistematik bagi memudahkan penuntut ilmu memahami hubungan sebab turun ayat dengan tafsir semasa melalui susunan tajuk jelas dan bahasa yang mudah dihadam.',
    keistimewaan:
      'Menghimpunkan sari pati riwayat Al-Wahidi, Ibnu Katsir, dan As-Suyuti secara teratur serta merumuskan pengajaran praktikal ayat bagi dakwah dan pendidikan.',
    warnaLencana: '#E9F3E1',
    entri: [
      {
        id: 'ikk-1',
        surah: 'Luqman',
        noAyat: '31:15',
        tema: 'Adab Ibu Bapa & Akidah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَإِن جَاهَدَاكَ عَلَىٰ أَن تُشْرِكَ بِي مَا لَيْسَ لَكَ بِهِ عِلْمٌ فَلَا تُطِعْهُمَا وَصَاحِبْهُمَا فِي الدُّنْيَا مَعْرُوفًا',
        terjemahanAyat:
          'Dan jika mereka berdua mendesakmu supaya engkau mempersekutukan dengan-Ku sesuatu yang engkau tidak mempunyai pengetahuan mengenainya, maka janganlah engkau taat kepada mereka; dan bergaullah dengan mereka di dunia dengan cara yang baik.',
        ringkasanAsbab:
          'Turun mengenai Sa’ad bin Abi Waqqash r.a. yang sangat berbakti kepada ibunya. Apabila beliau memeluk Islam, ibunya bersumpah tidak akan makan dan minum sehingga Sa’ad kembali ke agama asal. Ayat ini menetapkan neraca adab: ketaatan mutlak hanya kepada Allah dalam akidah, namun tetap wajib menyantuni ibu bapa dengan penuh hormat dalam urusan dunia.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Jami’ At-Tirmidzi.',
      },
      {
        id: 'ikk-2',
        surah: 'Al-Baqarah',
        noAyat: '2:261–262',
        tema: 'Ekonomi Islam & Infak',
        statusRiwayat: 'Hasan',
        ayatArab:
          'مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ',
        terjemahanAyat:
          'Bandingan (derma) orang-orang yang membelanjakan hartanya pada jalan Allah, ialah sama seperti sebiji benih yang tumbuh menerbitkan tujuh tangkai; tiap-tiap tangkai itu pula mengandungi seratus biji.',
        ringkasanAsbab:
          'Dr. Khalid Al-‘Ikk menukilkan riwayat berkaitan pengorbanan Uthman bin Affan r.a. dan Abdurrahman bin Auf r.a. yang menyumbangkan ribuan dinar serta ratusan unta lengkap berpelana bagi kelengkapan Tentera Al-‘Usrah (Perang Tabuk). Ayat ini menetapkan ganjaran berganda 700 kali atau lebih bagi sedekah yang ikhlas tanpa mengungkit dan menyakiti penerima.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim, Al-Baihaqi & Musnad Ahmad.',
      },
      {
        id: 'ikk-3',
        surah: "An-Nisa'",
        noAyat: '4:58',
        tema: 'Amanah & Tadbir Urus',
        statusRiwayat: 'Hasan',
        ayatArab:
          'إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا وَإِذَا حَكَمْتُم بَيْنَ النَّاسِ أَن تَحْكُمُوا بِالْعَدْلِ',
        terjemahanAyat:
          'Sesungguhnya Allah menyuruh kamu supaya menyerahkan segala jenis amanah kepada ahlinya (yang berhak menerimanya), dan apabila kamu menjalankan hukum di antara manusia, hendaklah kamu menghukum dengan adil.',
        ringkasanAsbab:
          'Pada hari Pembukaan Kota Makkah, Saidina Ali r.a. memohon agar kunci Kaabah diserahkan kepada Bani Hasyim bagi menggabungkan kemuliaan siqayah dan hijabah. Namun selepas turun ayat ini di dalam Kaabah, Nabi ﷺ memanggil Uthman bin Talhah (penjaga asal kunci Kaabah) dan memulangkan kunci itu kepadanya sebagai teladan agung menunaikan amanah walaupun kepada keluarga yang dahulunya pernah menolak baginda.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Al-Wahidi daripada Ibnu Juraij.',
      },
      {
        id: 'ikk-4',
        surah: "Al-An'am",
        noAyat: '6:52',
        tema: 'Keadilan Sosial & Dakwah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَلَا تَطْرُدِ الَّذِينَ يَدْعُونَ رَبَّهُم بِالْغَدَاةِ وَالْعَشِيِّ يُرِيدُونَ وَجْهَهُ',
        terjemahanAyat:
          'Dan janganlah engkau mengusir orang-orang yang beribadat dan berdoa kepada Tuhan mereka pada waktu pagi dan petang, sedang mereka menghendaki keredaan-Nya semata-mata.',
        ringkasanAsbab:
          'Sa’ad bin Abi Waqqash r.a. meriwayatkan bahawa pembesar Quraisy berkata kepada Rasulullah ﷺ: "Sekiranya engkau mengusir orang-orang miskin seperti Bilal, Ammar, Khabbab, dan Suhaib daripada majlismu, kami sudi duduk bersamamu." Sebelum baginda sempat bertindak, turunlah ayat ini melarang meminggirkan golongan beriman yang ikhlas semata-mata untuk memikat golongan elit.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Sunan Ibnu Majah.',
      },
      {
        id: 'ikk-5',
        surah: 'An-Nahl',
        noAyat: '16:126–127',
        tema: 'Etika Konflik & Kesabaran',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَإِنْ عَاقَبْتُمْ فَعَاقِبُوا بِمِثْلِ مَا عُوقِبْتُم بِهِ ۖ وَلَئِن صَبَرْتُمْ لَهُوَ خَيْرٌ لِّلصَّابِرِينَ',
        terjemahanAyat:
          'Dan jika kamu membalas kejahatan (pihak lawan), maka hendaklah kamu membalas dengan kejahatan yang sama seperti yang telah ditimpakan kepada kamu, dan jika kamu bersabar, maka sesungguhnya yang demikian itu adalah lebih baik bagi orang-orang yang sabar.',
        ringkasanAsbab:
          'Ubay bin Ka’ab r.a. meriwayatkan bahawa ketika melihat jenazah Saidina Hamzah r.a. yang diperlakukan secara kejam dalam Perang Uhud, Rasulullah ﷺ berasa sangat pilu. Lalu turun ayat ini menasihati umat Islam agar sentiasa mengekalkan batas keadilan tanpa melampaui batas walaupun terhadap musuh, serta memilih jalan kesabaran yang lebih mulia.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi, Musnad Ahmad & Al-Hakim.',
      },
      {
        id: 'ikk-6',
        surah: 'Al-Kahfi',
        noAyat: '18:23–24',
        tema: 'Adab Insya-Allah & Masa Depan',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَلَا تَقُولَنَّ لِشَيْءٍ إِنِّي فَاعِلٌ ذَٰلِكَ غَدًا ﴿٢٣﴾ إِلَّا أَن يَشَاءَ اللَّهُ',
        terjemahanAyat:
          'Dan janganlah engkau berkata mengenai sesuatu (yang hendak dikerjakan): "Bahawa aku akan lakukan yang demikian itu, kemudian nanti." Melainkan (hendaklah disertakan dengan berkata): "Insya-Allah".',
        ringkasanAsbab:
          'Ketika pembesar Quraisy menguji kenabian dengan tiga soalan (Ashabul Kahfi, Zulkarnain, dan Roh), Nabi ﷺ menjanjikan jawapan pada keesokan hari tanpa menyertakan ucapan "Insya-Allah". Wahyu terhenti selama kira-kira lima belas hari sebagai didikan Ilahi kepada umat seluruhnya, sebelum turun Surah Al-Kahfi beserta peringatan supaya sentiasa menyandarkan perancangan kepada kehendak Allah.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Sirah Ibnu Ishaq (diringkaskan Dr. Khalid Al-‘Ikk).',
      },
      {
        id: 'ikk-7',
        surah: 'Al-Hujurat',
        noAyat: '49:6',
        tema: 'Tabayyun & Integriti Maklumat',
        statusRiwayat: 'Hasan',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Jika datang kepada kamu seorang fasik membawa sesuatu berita, maka selidikilah (untuk menentukan) kebenarannya, supaya kamu tidak menimpakan sesuatu kaum dengan perkara yang tidak diingini dengan sebab kejahilan kamu.',
        ringkasanAsbab:
          'Ketika Al-Harits bin Dhirar (ketua Bani Al-Mustaliq) menghimpunkan zakat kaumnya, utusan yang dihantar memeriksa menyangka mereka berkumpul untuk memerangi Madinah lalu pulang membawa laporan tidak tepat. Al-Harits datang sendiri menemui Rasulullah ﷺ menjelaskan keadaan sebenar, lalu turunlah ayat prinsip kewajipan "tabayyun" (menyemak kesahihan maklumat) sebelum bertindak.',
        sumberRiwayat: 'Riwayat Musnad Ahmad & At-Tabarani.',
      },
      {
        id: 'ikk-8',
        surah: 'Al-Munafiqun',
        noAyat: '63:1–8',
        tema: 'Keikhlasan vs Kemunafikan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَقُولُونَ لَئِن رَّجَعْنَا إِلَى الْمَدِينَةِ لَيُخْرِجَنَّ الْأَعَزُّ مِنْهَا الْأَذَلَّ ۚ وَلِلَّهِ الْعِزَّةُ وَلِرَسُولِهِ وَلِلْمُؤْمِنِينَ',
        terjemahanAyat:
          'Mereka berkata lagi: "Demi sesungguhnya! Jika kita kembali ke Madinah (dari medan perang), sudah tentu orang-orang yang mulia lagi kuat akan mengusir keluar dari Madinah orang-orang yang hina lagi lemah itu." Padahal bagi Allah jualah kemuliaan dan kekuatan itu dan bagi Rasul-Nya serta bagi orang-orang yang beriman.',
        ringkasanAsbab:
          'Zaid bin Arqam r.a. mendengar ketua munafikin Abdullah bin Ubai bin Salul menghasut pengikutnya supaya menghentikan bantuan kepada kaum Muhajirin dan mengugut untuk mengusir golongan yang dianggap lemah setibanya di Madinah. Walaupun Abdullah bin Ubai bersumpah menafikannya, wahyu turun membenarkan laporan Zaid bin Arqam dan memelihara maruah orang beriman.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'ikk-9',
        surah: 'Al-Qalam',
        noAyat: '68:1–4',
        tema: 'Akhlak Agung Rasulullah ﷺ',
        statusRiwayat: 'Hasan',
        ayatArab:
          'مَا أَنتَ بِنِعْمَةِ رَبِّكَ بِمَجْنُونٍ ﴿٢﴾ وَإِنَّ لَكَ لَأَجْرًا غَيْرَ مَمْنُونٍ ﴿٣﴾ وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ ﴿٤﴾',
        terjemahanAyat:
          'Engkau (wahai Muhammad) dengan sebab nikmat pemberian Tuhanmu bukanlah seorang gila (sebagaimana yang dituduh oleh kaum musyrik itu). Dan sesungguhnya engkau tetap beroleh pahala yang amat besar, yang tidak putus-putus. Dan bahawa sesungguhnya engkau mempunyai akhlak yang amat mulia.',
        ringkasanAsbab:
          'Dr. Khalid Al-‘Ikk menghuraikan turunnya permulaan Surah Al-Qalam sebagai pembelaan Allah terhadap tohmahan kaum musyrikin Makkah yang menuduh Nabi ﷺ tidak siuman kerana membawa ajaran tauhid. Allah menegaskan bahawa kebenaran risalah baginda terbukti melalui akhlak baginda yang luhur (Al-Quran yang hidup) sejak sebelum kenabian lagi.',
        sumberRiwayat: 'Riwayat At-Tabari & tafsir bil-ma’tsur daripada Ibnu Abbas r.a.',
      },
      {
        id: 'ikk-10',
        surah: 'Al-Baqarah',
        noAyat: '2:186',
        tema: 'Doa & Kedekatan Allah',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',
        terjemahanAyat:
          'Dan apabila hamba-hamba-Ku bertanya kepadamu mengenai Aku maka (beritahu kepada mereka): sesungguhnya Aku (Allah) sentiasa hampir (kepada mereka); Aku perkenankan permohonan orang yang berdoa apabila ia berdoa kepada-Ku.',
        ringkasanAsbab:
          'Seorang Badwi / sekumpulan sahabat bertanya kepada Nabi ﷺ: "Wahai Rasulullah, adakah Tuhan kita dekat sehingga kami berbisik kepada-Nya, ataupun jauh sehingga kami perlu menyeru dengan suara lantang?" Nabi ﷺ diam seketika sehingga turun ayat ini yang diletakkan tepat di tengah-tengah ayat puasa untuk mengajar kemuliaan doa hamba kepada Tuhan Yang Maha Dekat.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari, Ibnu Abi Hatim & Al-Wahidi.',
      },
      {
        id: 'ikk-11',
        surah: 'Al-Baqarah',
        noAyat: '2:215',
        tema: 'Prioriti Nafkah & Kebajikan',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'يَسْأَلُونَكَ مَاذَا يُنفِقُونَ ۖ قُلْ مَا أَنفَقْتُم مِّنْ خَيْرٍ فَلِلْوَالِدَيْنِ وَالْأَقْرَبِينَ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَابْنِ السَّبِيلِ',
        terjemahanAyat:
          'Mereka bertanya kepadamu (wahai Muhammad): apakah yang akan mereka belanjakan (dan kepada siapakah)? Katakanlah: "Apa jua harta benda (yang halal) yang kamu belanjakan maka berikanlah kepada: kedua ibu bapa, dan kaum kerabat, dan anak-anak yatim, dan orang-orang miskin, dan orang-orang yang terlantar dalam perjalanan."',
        ringkasanAsbab:
          '‘Amr bin Al-Jamuh r.a. yang sudah berusia lanjut dan memiliki harta bertanya kepada Rasulullah ﷺ: "Apakah yang patut kami nafkahkan daripada harta kami dan ke manakah harus kami salurkan?" Turun ayat ini menyusun tertib keutamaan kebajikan sosial bermula dari dalam keluarga (ibu bapa dan kerabat) sebelum meluas kepada masyarakat.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim & ringkasan Dr. Khalid Al-‘Ikk daripada As-Suyuti.',
      },
      {
        id: 'ikk-12',
        surah: 'Al-Baqarah',
        noAyat: '2:229–230',
        tema: 'Perlindungan Hak Isteri & Talak',
        statusRiwayat: 'Hasan',
        ayatArab:
          'الطَّلَاقُ مَرَّتَانِ ۖ فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ',
        terjemahanAyat:
          'Talak (yang boleh dirujuk kembali itu hanya) dua kali. Sesudah itu bolehlah ia (rujuk dan) memegang terus (isterinya itu) dengan cara yang sepatutnya atau melepaskan (menceraikannya) dengan cara yang baik.',
        ringkasanAsbab:
          'Urwah bin Az-Zubair meriwayatkan bahawa pada zaman jahiliyyah seorang suami boleh menceraikan isterinya lalu merujuk semula sebelum tamat idah berulang kali tanpa had semata-mata untuk menyakiti dan menggantung status isteri. Seorang wanita mengadu perkara itu kepada Aisyah r.a. lalu disampaikan kepada Nabi ﷺ; maka Allah mengehadkan talak raj’i hanya dua kali sahaja demi menjaga maruah dan keadilan wanita.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi & Al-Muwatta’ Imam Malik.',
      },
      {
        id: 'ikk-13',
        surah: "Ali 'Imran",
        noAyat: '3:134–135',
        tema: 'Kawal Kemarahan & Segera Bertaubat',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ',
        terjemahanAyat:
          'Iaitu orang-orang yang menahan kemarahannya, dan orang-orang yang memaafkan kesalahan orang. Dan (ingatlah), Allah mengasihi orang-orang yang berbuat perkara-perkara yang baik.',
        ringkasanAsbab:
          'Dr. Khalid Al-‘Ikk menyebut riwayat mengenai seorang penjual kurma yang berasa bersalah kerana terlepas pandang batas pergaulan dengan seorang wanita, lalu beliau segera menyedari kesilapannya dan mengadu kepada Abu Bakar, Umar, dan Rasulullah ﷺ sehingga turun ayat 135 tentang golongan yang apabila melakukan kesilapan segera mengingati Allah dan memohon keampunan tanpa terus berterusan dalam dosa.',
        sumberRiwayat: 'Riwayat Musnad Ahmad & tafsir bil-ma’tsur Al-Wahidi.',
      },
      {
        id: 'ikk-14',
        surah: "An-Nisa'",
        noAyat: '4:36–37',
        tema: 'Harmoni Masyarakat & Adab Berjiran',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا ۖ وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَالْجَارِ ذِي الْقُرْبَىٰ',
        terjemahanAyat:
          'Dan hendaklah kamu beribadat kepada Allah dan janganlah kamu sekutukan Dia dengan sesuatu apa jua; dan hendaklah kamu berbuat baik kepada kedua ibu bapa, dan kaum kerabat, dan anak-anak yatim, dan orang-orang miskin, dan jiran tetangga yang dekat.',
        ringkasanAsbab:
          'Dalam *Tashil al-Wushul*, rangkaian ayat hak sepuluh golongan ini dikaitkan dengan teguran terhadap segolongan orang yang kedekut dan menghasut orang lain supaya bakhil (seperti sebahagian Yahudi Madinah yang menyembunyikan ilmu dan harta), sambil menggariskan piagam akhlak sosial Islam daripada hubungan dengan Allah hingga adab kejiranan dan pekerja di bawah tanggungan.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim & huraian tematik Tashil al-Wushul.',
      },
      {
        id: 'ikk-15',
        surah: "Al-Ma'idah",
        noAyat: '5:2',
        tema: 'Kerjasama Kebaikan & Anti-Dendam',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ',
        terjemahanAyat:
          'Dan hendaklah kamu bertolong-tolongan untuk membuat kebajikan dan bertakwa, dan janganlah kamu bertolong-tolongan pada melakukan dosa (maksiat) dan pencerobohan.',
        ringkasanAsbab:
          'Zaid bin Aslam dan Ibnu Abbas r.a. meriwayatkan apabila Syuraih / Al-Hutama bin Hindun Al-Bakri (yang pernah merosakkan haiwan ternakan Madinah) berhasrat datang mengerjakan umrah atau menghantar rombongan ke Makkah, sebahagian sahabat berasa ingin menyekatnya sebagai balasan peristiwa Hudaibiyyah. Turun ayat ini melarang kebencian mendorong umat Islam berlaku zalim dan mewajibkan prinsip kerjasama atas kebajikan.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Al-Wahidi.',
      },
      {
        id: 'ikk-16',
        surah: 'Al-Anfal',
        noAyat: '8:61',
        tema: 'Diplomasi & Perdamaian',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَإِن جَنَحُوا لِلسَّلْمِ فَاجْنَحْ لَهَا وَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّهُ هُوَ السَّمِيعُ الْعَلِيمُ',
        terjemahanAyat:
          'Dan jika mereka (pihak musuh) cenderung kepada perdamaian, maka engkau juga hendaklah cenderung kepadanya serta bertawakalah kepada Allah. Sesungguhnya Ia Maha Mendengar, lagi Maha Mengetahui.',
        ringkasanAsbab:
          'Dr. Khalid Al-‘Ikk menghuraikan turunnya ayat dasar diplomasi antarabangsa Islam ini berhubung sikap terhadap kabilah-kabilah seperti Bani Quraizah dan Quraisy apabila wujud tawaran perjanjian damai: Islam bukanlah agama yang dahagakan peperangan, bahkan sentiasa menyambut perdamaian yang adil sambil mengekalkan kewaspadaan dan tawakal kepada Allah.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim & syarah Tashil al-Wushul.',
      },
      {
        id: 'ikk-17',
        surah: 'Ibrahim',
        noAyat: '14:24–27',
        tema: 'Pendidikan Akidah & Keteguhan Jiwa',
        statusRiwayat: 'Sahih',
        ayatArab:
          'أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ',
        terjemahanAyat:
          'Tidakkah engkau melihat (wahai Muhammad) bagaimana Allah mengemukakan satu perbandingan, iaitu: kalimah yang baik adalah sebagai sebatang pohon yang baik, yang pangkalnya (akar tunjangnya) tetap teguh, dan cabang pucuknya menjulang ke langit.',
        ringkasanAsbab:
          'Anas bin Malik dan Al-Bara’ bin Azib r.a. meriwayatkan kaitan ayat 27 ("Allah meneguhkan orang-orang yang beriman dengan ucapan yang teguh di dunia dan akhirat") dengan ujian jawapan mukmin di dalam kubur apabila ditanya malaikat, serta kisah perumpamaan pohon kurma yang diajar oleh Nabi ﷺ kepada para sahabat termasuk Ibnu Umar r.a.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'ikk-18',
        surah: "Al-Isra'",
        noAyat: '17:23–24',
        tema: 'Kewajipan Bakti Ibu Bapa',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَا أُفٍّ',
        terjemahanAyat:
          'Dan Tuhanmu telah perintahkan, supaya engkau tidak menyembah melainkan kepada-Nya semata-mata, dan hendaklah engkau berbuat baik kepada ibu bapa. Jika salah seorang daripada keduanya, atau kedua-duanya sekali, sampai kepada umur tua dalam jagaan dan peliharaanmu, maka janganlah engkau berkata kepada mereka (sebarang perkataan kasar) sekalipun perkataan "Uh".',
        ringkasanAsbab:
          'Dalam susunan tematik *Tashil al-Wushul*, rangkaian ayat Makkah ini menerangkan asas pembinaan keluarga beradab ketika ramai pemuda Makkah berdepan konflik keimanan dengan keluarga mereka: perbezaan prinsip tauhid tidak sekali-kali menggugurkan adab lemah lembut, penghormatan, dan doa rahmat buat kedua ibu bapa.',
        sumberRiwayat: 'Huraian tematik Tashil al-Wushul & Tafsir Ibnu Katsir.',
      },
      {
        id: 'ikk-19',
        surah: 'An-Nur',
        noAyat: '24:22',
        tema: 'Kemaafan Agung Abu Bakar r.a.',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَلَا يَأْتَلِ أُولُو الْفَضْلِ مِنكُمْ وَالسَّعَةِ أَن يُؤْتُوا أُولِي الْقُرْبَىٰ وَالْمَسَاكِينَ ... وَلْيَعْفُوا وَلْيَصْفَحُوا ۗ أَلَا تُحِبُّونَ أَن يَغْفِرَ اللَّهُ لَكُمْ',
        terjemahanAyat:
          'Dan janganlah orang-orang yang berharta serta lapang hidupnya daripada kalangan kamu, bersumpah tidak mahu lagi memberi bantuan kepada kaum kerabat dan orang-orang miskin... sebaliknya hendaklah mereka memaafkan serta melupakan kesalahan orang-orang itu; tidakkah kamu suka supaya Allah mengampunkan dosa kamu?',
        ringkasanAsbab:
          'Selepas kesucian Aisyah r.a. dibersihkan Allah daripada fitnah *Hadits al-Ifk*, Saidina Abu Bakar As-Siddiq r.a. bersumpah tidak lagi menanggung nafkah sepupu jauhnya Misthah bin Utsatsah yang pernah terikut menyebarkan fitnah tersebut. Apabila turun ayat ini dengan soalan penuh kasih "Tidakkah kamu suka Allah mengampuni kamu?", Abu Bakar terus menjawab: "Demi Allah, aku amat suka Allah mengampuniku!" lalu menyambung semula nafkah Misthah.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'ikk-20',
        surah: "Asy-Syu'ara'",
        noAyat: '26:214',
        tema: 'Metodologi Dakwah Keluarga',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ ﴿٢١٤﴾ وَاخْفِضْ جَنَاحَكَ لِمَنِ اتَّبَعَكَ مِنَ الْمُؤْمِنِينَ ﴿٢١٥﴾',
        terjemahanAyat:
          'Dan berilah peringatan serta amaran kepada kaum kerabatmu yang dekat. Dan hendaklah engkau merendah diri kepada pengikut-pengikutmu daripada orang-orang yang beriman.',
        ringkasanAsbab:
          'Abu Hurairah dan Ibnu Abbas r.a. meriwayatkan apabila turun ayat perintah memberi peringatan kepada kaum kerabat terdekat, Rasulullah ﷺ menyeru Bani Hasyim, Bani Abdul Muttalib, hingga puteri baginda Fatimah r.a. supaya menyelamatkan diri dengan iman dan amal kerana hubungan darah semata-mata tidak memadai di akhirat tanpa keimanan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'ikk-21',
        surah: 'Al-Ahzab',
        noAyat: '33:53',
        tema: 'Adab Bertamu & Privasi Rumah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَدْخُلُوا بُيُوتَ النَّبِيِّ إِلَّا أَن يُؤْذَنَ لَكُمْ إِلَىٰ طَعَامٍ غَيْرَ نَاظِرِينَ إِنَاهُ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman, janganlah kamu masuk ke rumah Nabi (menunggu makanan masak) kecuali kamu dijemput untuk makan, dengan tidak menunggu-nunggu hingga masa masaknya; tetapi apabila kamu dijemput maka masuklah, dan setelah kamu makan maka hendaklah kamu bersurai.',
        ringkasanAsbab:
          'Anas bin Malik r.a. meriwayatkan pada hari perkahwinan Rasulullah ﷺ dengan Zainab binti Jahsy r.a., baginda menjamu para sahabat. Sebahagian tetamu terus duduk berbual panjang di dalam rumah selepas selesai makan sehingga menyukarkan baginda dan menyegankan tuan rumah. Maka turunlah ayat adab bertamu dan kewajipan hijab yang mengajar penghormatan terhadap privasi rumah tangga.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'ikk-22',
        surah: 'Az-Zukhruf',
        noAyat: '43:31–32',
        tema: 'Neraca Kemuliaan Wahyu vs Harta',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَقَالُوا لَوْلَا نُزِّلَ هَٰذَا الْقُرْآنُ عَلَىٰ رَجُلٍ مِّنَ الْقَرْيَتَيْنِ عَظِيمٍ ﴿٣١﴾ أَهُمْ يَقْسِمُونَ رَحْمَتَ رَبِّكَ',
        terjemahanAyat:
          'Dan mereka berkata lagi: "Mengapa tidak diturunkan Al-Quran ini kepada seorang besar daripada salah sebuah dua bandar (Makkah atau Taif) itu?" Adakah mereka berkuasa membahagi-bahagikan rahmat Tuhanmu?',
        ringkasanAsbab:
          'Pembesar Quraisy seperti Al-Walid bin Al-Mughirah (di Makkah) atau ‘Urwah bin Mas’ud Ats-Tsaqafi (di Taif) memperlekehkan kedudukan Nabi ﷺ sebagai anak yatim yang sederhana dari segi harta sambil mendakwa wahyu sepatutnya turun kepada tokoh hartawan dua kota tersebut. Allah mematahkan ukuran kebendaan mereka bahawa kenabian dan kelebihan ilmu ialah kurniaan mutlak Allah.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & tafsir bil-ma’tsur daripada Qatadah.',
      },
      {
        id: 'ikk-23',
        surah: 'Al-Hadid',
        noAyat: '57:16',
        tema: 'Kelembutan Hati & Peringatan Berterusan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ وَمَا نَزَلَ مِنَ الْحَقِّ',
        terjemahanAyat:
          'Belum sampaikah lagi masanya bagi orang-orang yang beriman, untuk khusyuk hati mereka mematuhi peringatan dan pengajaran Allah serta mematuhi kebenaran (Al-Quran) yang telah diturunkan?',
        ringkasanAsbab:
          'Abdullah bin Mas’ud r.a. meriwayatkan: "Antara keislaman kami dengan turunnya ayat teguran ini hanya berselang empat tahun." Ketika suasana hidup di Madinah mula lapang berbanding zaman Makkah dan sebahagian sahabat bergurau senda melupakan muhasabah, ayat ini turun menyedarkan hati agar sentiasa hidup dengan zikir dan tadabbur Al-Quran.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Sunan Ibnu Majah.',
      },
      {
        id: 'ikk-24',
        surah: 'At-Taghabun',
        noAyat: '64:14–15',
        tema: 'Ujian Keluarga & Keutamaan Agama',
        statusRiwayat: 'Hasan',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّ مِنْ أَزْوَاجِكُمْ وَأَوْلَادِكُمْ عَدُوًّا لَّكُمْ فَاحْذَرُوهُمْ ۚ وَإِن تَعْفُوا وَتَصْفَحُوا وَتَغْفِرُوا فَإِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Sesungguhnya ada di antara isteri-isteri kamu dan anak-anak kamu yang menjadi musuh bagi kamu; oleh itu awaslah serta berjaga-jagalah kamu terhadap mereka. Dan kalau kamu memaafkan dan tidak marahkan mereka serta mengampunkan kesalahan mereka, maka sesungguhnya Allah Maha Pengampun, lagi Maha Mengasihani.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan sebahagian penduduk Makkah yang memeluk Islam berhasrat berhijrah menyertai Nabi ﷺ di Madinah, tetapi isteri dan anak-anak mereka menangis menahan mereka daripada berhijrah. Apabila akhirnya mereka tiba di Madinah dan melihat rakan-rakan mereka sudah mahir ilmu agama, mereka hampir memarahi keluarga sendiri—lalu ayat ini mengajar kewaspadaan di samping mengekalkan sifat pemaaf.',
        sumberRiwayat: 'Riwayat Jami’ At-Tirmidzi & Mustadrak Al-Hakim.',
      },
      {
        id: 'ikk-25',
        surah: 'Al-Humazah',
        noAyat: '104:1–4',
        tema: 'Bahaya Mengumpat & Cinta Harta',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ ﴿١﴾ الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ ﴿٢﴾ يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ ﴿٣﴾',
        terjemahanAyat:
          'Kecelakaan besar bagi tiap-tiap pencaci, pengeji, yang mengumpulkan harta dan berulang-ulang menghitung kekayaannya; ia menyangka bahawa hartanya itu dapat mengekalkannya (dalam dunia ini)!',
        ringkasanAsbab:
          'Dr. Khalid Al-‘Ikk menjelaskan pengajaran Surah Al-Humazah yang turun terhadap tokoh pembesar Makkah (seperti Al-Akhnas bin Syuraiq atau Umayyah bin Khalaf) yang suka mengumpat di belakang dan mencemuh di hadapan sambil bermegah dengan longgokan harta. Surah ini menjadi cermin etika sosial buat setiap zaman supaya membersihkan lidah dan menginsafi kefanaan harta.',
        sumberRiwayat: 'Riwayat At-Tabari & huraian Tashil al-Wushul.',
      },
      ...ASBAB_EXTRA_IKK,
    ],
  },
  {
    id: 'al-wadii',
    urutan: 6,
    nama: 'Al-Sahih al-Musnad min Asbab al-Nuzul',
    namaArab: 'الصحيح المسند من أسباب النزول',
    pengarang: "Syeikh Muqbil bin Hadi al-Wadi'i",
    tahunWafat: 'w. 1422 H (2001 M)',
    cakupan: '56 Surah (Saringan Riwayat Bersanad Sahih & Hasan Sahaja)',
    metodologi:
      'Menyaring secara ketat dan hanya memasukkan riwayat sebab turun ayat yang bersanad sahih atau hasan menurut disiplin ilmu jarh wa ta’dil, serta mengeluarkan riwayat daif dan mursal.',
    keistimewaan:
      'Menjadi pilihan utama pengkaji hadis kontemporari yang mahukan kepastian kesahihan sanad bagi setiap kisah sebab turun ayat tanpa riwayat israiliyyat atau sanad terputus.',
    warnaLencana: '#DFF0EC',
    entri: [
      {
        id: 'wadii-1',
        surah: 'Al-Mujadalah',
        noAyat: '58:1',
        tema: 'Kekeluargaan & Pengaduan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ وَاللَّهُ يَسْمَعُ تَحَاوُرَكُمَا',
        terjemahanAyat:
          'Sesungguhnya Allah telah mendengar (dan memperkenankan) aduan perempuan yang bersoal jawab denganmu (wahai Muhammad) mengenai suaminya, sambil ia berdoa merayu kepada Allah (mengenai perkara yang menyusahkannya), sedang Allah sedia mendengar perbincangan kamu berdua.',
        ringkasanAsbab:
          'Diriwayatkan dengan sanad sahih daripada Aisyah r.a. bahawa Khaulah binti Tsa’labah datang mengadu kepada Rasulullah ﷺ tentang suaminya Aus bin As-Samit yang melafazkan zihar. Aisyah kagum betapa Allah di atas langit mendengar bisikan aduan Khaulah dari sudut rumah lalu menurunkan hukum kafarah zihar.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari (mu’allaq), Sunan Ibnu Majah & Musnad Ahmad.',
      },
      {
        id: 'wadii-2',
        surah: 'Al-Baqarah',
        noAyat: '2:196',
        tema: 'Rukhsah Haji & Kesihatan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ بِهِ أَذًى مِّن رَّأْسِهِ فَفِدْيَةٌ مِّن صِيَامٍ أَوْ صَدَقَةٍ أَوْ نُسُكٍ',
        terjemahanAyat:
          'Maka sesiapa di antara kamu sakit atau terdapat sesuatu yang menyakiti di kepalanya (lalu ia mencukur rambutnya), hendaklah ia membayar fidyah, iaitu berpuasa, atau bersedekah, atau menyembelih dam.',
        ringkasanAsbab:
          'Ka’ab bin ‘Ujrah r.a. meriwayatkan bahawa ketika berada di Hudaibiyyah dalam keadaan berihram, kepalanya mengalami gangguan kutu yang teruk sehingga jatuh ke wajahnya. Rasulullah ﷺ melihat keadaannya lalu menyuruh beliau mencukur rambut dan membayar fidyah (berpuasa tiga hari, memberi makan enam orang miskin, atau menyembelih seekor kambing), bertepatan dengan turunnya ayat rukhsah ini.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-3',
        surah: "Ali 'Imran",
        noAyat: '3:169–170',
        tema: 'Kemuliaan Syuhada',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَلَا تَحْسَبَنَّ الَّذِينَ قُتِلُوا فِي سَبِيلِ اللَّهِ أَمْوَاتًا ۚ بَلْ أَحْيَاءٌ عِندَ رَبِّهِمْ يُرْزَقُونَ',
        terjemahanAyat:
          'Dan jangan sekali-kali engkau menyangka orang-orang yang terbunuh (yang gugur syahid) pada jalan Allah itu mati, (mereka tidak mati) bahkan mereka adalah hidup (secara istimewa) di sisi Tuhan mereka dengan mendapat rezeki.',
        ringkasanAsbab:
          'Diriwayatkan secara sahih daripada Ibnu Abbas dan Jabir bin Abdullah r.a. bahawa apabila para sahabat gugur syahid di Perang Uhud (termasuk Abdullah bin Amr, bapa Jabir), Rasulullah ﷺ mengkhabarkan kemuliaan roh para syuhada yang berada dalam tembolok burung hijau di Syurga dan berdoa agar umat di dunia mengetahui nikmat mereka supaya tidak takut berkorban pada jalan kebenaran.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Sunan Abu Daud.',
      },
      {
        id: 'wadii-4',
        surah: "An-Nisa'",
        noAyat: '4:95',
        tema: 'Kelonggaran Keuzuran',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَّا يَسْتَوِي الْقَاعِدُونَ مِنَ الْمُؤْمِنِينَ غَيْرُ أُولِي الضَّرَرِ وَالْمُجَاهِدُونَ فِي سَبِيلِ اللَّهِ بِأَمْوَالِهِمْ وَأَنفُسِهِمْ',
        terjemahanAyat:
          'Tidaklah sama keadaan orang-orang yang duduk (tidak turut berperang) daripada kalangan orang-orang yang beriman — selain daripada orang-orang yang ada keuzuran — dengan orang-orang yang berjihad (berjuang) pada jalan Allah dengan harta dan jiwanya.',
        ringkasanAsbab:
          'Al-Bara’ bin Azib dan Zaid bin Tsabit r.a. meriwayatkan apabila turun permulaan ayat "Tidak sama orang yang duduk dengan orang yang berjihad", Abdullah bin Ummi Maktum r.a. yang buta datang menyatakan: "Wahai Rasulullah, sekiranya aku mampu keluar berjihad pasti aku turut serta." Seketika itu juga wahyu turun kepada baginda lalu ditambahkan frasa "ghairu ulil dharar" (kecuali mereka yang uzur).',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-5',
        surah: "Al-An'am",
        noAyat: '6:82',
        tema: 'Tauhid & Penafsiran Al-Quran',
        statusRiwayat: 'Sahih',
        ayatArab:
          'الَّذِينَ آمَنُوا وَلَمْ يَلْبِسُوا إِيمَانَهُم بِظُلْمٍ أُولَٰئِكَ لَهُمُ الْأَمْنُ وَهُم مُّهْتَدُونَ',
        terjemahanAyat:
          'Orang-orang yang beriman dan tidak mencampur-adukkan iman mereka dengan kezaliman (syirik), mereka itulah orang-orang yang mendapat keamanan dan merekalah orang-orang yang mendapat hidayah petunjuk.',
        ringkasanAsbab:
          'Abdullah bin Mas’ud r.a. meriwayatkan bahawa ayat ini amat meresahkan para sahabat kerana menyangka "zalim" bermaksud segala kesilapan kecil sehingga mereka bertanya: "Siapakah antara kami yang tidak pernah menzalimi dirinya sendiri?" Rasulullah ﷺ menenangkan mereka bahawa maksud "zulm" di sini ialah syirik, sambil membacakan pesanan Luqman: "Sesungguhnya syirik itu kezaliman yang amat besar."',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-6',
        surah: 'Al-Kahfi',
        noAyat: '18:110',
        tema: 'Keikhlasan Ibadah',
        statusRiwayat: 'Hasan',
        ayatArab:
          'فَمَن كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا',
        terjemahanAyat:
          'Oleh itu, sesiapa yang percaya dan berharap akan pertemuan dengan Tuhannya, hendaklah ia mengerjakan amal yang soleh dan janganlah ia mempersekutukan sesiapapun dalam ibadatnya kepada Tuhannya.',
        ringkasanAsbab:
          'Syeikh Muqbil menukilkan riwayat Jundub bin Abdullah / Mu’awiyah Al-Qusyairi mengenai seorang sahabat yang mengadu bahawa beliau melakukan amal kebaikan dan turut berasa gembira apabila manusia melihat dan memujinya. Turun ayat ini mengingatkan bahawa setiap amal yang diterima mesti menepati syariat (amal soleh) dan bersih daripada riyak (syirik kecil).',
        sumberRiwayat: 'Riwayat Al-Hakim & Al-Baihaqi (disahihkan sanadnya dalam Al-Sahih al-Musnad).',
      },
      {
        id: 'wadii-7',
        surah: 'Al-Qasas',
        noAyat: '28:56',
        tema: 'Hidayah Taufik Milik Allah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَٰكِنَّ اللَّهَ يَهْدِي مَن يَشَاءُ ۚ وَهُوَ أَعْلَمُ بِالْمُهْتَدِينَ',
        terjemahanAyat:
          'Sesungguhnya engkau (wahai Muhammad) tidak berkuasa memberi hidayah petunjuk kepada sesiapa yang engkau kasihi, tetapi Allah jualah yang berkuasa memberi hidayah petunjuk kepada sesiapa yang dikehendaki-Nya.',
        ringkasanAsbab:
          'Sa’id bin Al-Musayyab meriwayatkan daripada bapanya bahawa ketika bapa saudara Nabi ﷺ iaitu Abu Talib hampir menghembuskan nafas terakhir, baginda merayu penuh kasih sayang: "Wahai bapa saudaraku, ucapkanlah La ilaha illallah supaya aku dapat berhujah membelamu di sisi Allah." Namun Abu Talib kekal atas agama datuk moyangnya di bawah tekanan pembesar Quraisy, lalu turunlah ayat ini.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-8',
        surah: 'Al-Ahzab',
        noAyat: '33:4–5',
        tema: 'Nasab & Anak Angkat',
        statusRiwayat: 'Sahih',
        ayatArab:
          'ادْعُوهُمْ لِآبَائِهِمْ هُوَ أَقْسَطُ عِندَ اللَّهِ ۚ فَإِن لَّمْ تَعْلَمُوا آبَاءَهُمْ فَإِخْوَانُكُمْ فِي الدِّينِ وَمَوَالِيكُمْ',
        terjemahanAyat:
          'Panggillah anak-anak angkat itu dengan berbin kepada bapa-bapa mereka sendiri; cara itulah yang lebih adil di sisi Allah. Dalam pada itu, jika kamu tidak mengetahui bapa-bapa mereka, maka panggillah mereka sebagai saudara-saudara kamu yang seagama dan sebagai maula-maula kamu.',
        ringkasanAsbab:
          'Abdullah bin Umar r.a. meriwayatkan bahawa sebelum turunnya ayat ini, para sahabat memanggil Zaid bin Haritsah r.a. (anak angkat Nabi ﷺ) dengan nama "Zaid bin Muhammad". Setelah turun ayat ini, nasabnya dikembalikan kepada bapa kandungnya menjadi Zaid bin Haritsah bagi memelihara ketulenan nasab, perkahwinan, dan faraid.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-9',
        surah: 'At-Tahrim',
        noAyat: '66:1–5',
        tema: 'Keharmonian Rumah Tangga',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا النَّبِيُّ لِمَ تُحَرِّمُ مَا أَحَلَّ اللَّهُ لَكَ ۖ تَبْتَغِي مَرْضَاتَ أَزْوَاجِكَ ۚ وَاللَّهُ غَفُورٌ رَّحِيمٌ',
        terjemahanAyat:
          'Wahai Nabi! Mengapa engkau haramkan (dengan bersumpah menyekat dirimu daripada menikmati) apa yang dihalalkan oleh Allah bagimu, (semata-mata) engkau hendak mencari keredaan isteri-isterimu? Dan (ingatlah) Allah Maha Pengampun, lagi Maha Mengasihani.',
        ringkasanAsbab:
          'Aisyah r.a. meriwayatkan bahawa Rasulullah ﷺ suka minum madu di rumah Zainab binti Jahsy r.a., lalu beberapa isteri lain bersepakat mengatakan bau maghafir (getah pohon) apabila baginda minum madu tersebut. Demi menjaga keharmonian dan tidak menyusahkan hati isteri-isterinya, Nabi ﷺ bersumpah tidak akan minum madu lagi; maka turunlah ayat ini menegur lembut agar tidak mengharamkan sesuatu yang halal.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-10',
        surah: 'Al-Baqarah',
        noAyat: '2:197',
        tema: 'Bekalan Haji & Hakikat Tawakal',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ ۚ وَاتَّقُونِ يَا أُولِي الْأَلْبَابِ',
        terjemahanAyat:
          'Dan hendaklah kamu membawa bekal dengan cukupnya kerana sesungguhnya sebaik-baik bekal itu ialah memelihara diri (daripada keaiban meminta-minta); dan bertakwalah kepada-Ku wahai orang-orang yang berakal.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa sebahagian penduduk Yaman menunaikan ibadat haji tanpa membawa bekalan makanan sambil mendakwa: "Kami orang-orang yang bertawakal kepada Allah." Apabila tiba di Makkah, mereka terpaksa meminta-minta daripada jemaah lain. Maka Allah menurunkan ayat ini memerintahkan ikhtiar membawa bekalan di samping takwa sebagai bekalan terbaik.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sunan Abu Daud (disahihkan Syeikh Muqbil).',
      },
      {
        id: 'wadii-11',
        surah: 'Al-Baqarah',
        noAyat: '2:220',
        tema: 'Pengurusan Harta Anak Yatim',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَيَسْأَلُونَكَ عَنِ الْيَتَامَىٰ ۖ قُلْ إِصْلَاحٌ لَّهُمْ خَيْرٌ ۖ وَإِن تُخَالِطُوهُمْ فَإِخْوَانُكُمْ',
        terjemahanAyat:
          'Dan mereka bertanya kepadamu (wahai Muhammad), mengenai (masalah) anak-anak yatim. Katakanlah: "Memperbaiki keadaan anak-anak yatim itu amatlah baiknya", dan jika kamu bercampur gaul dengan mereka (dalam makan minum dan urusan) maka mereka itu ialah saudara-saudara kamu.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan apabila turun ayat amaran keras memakan harta anak yatim secara zalim (An-Nisa’ 4:10), para penjaga anak yatim berasa sangat takut sehingga mengasingkan makanan dan minuman anak yatim sepenuhnya yang kadangkala menyebabkan makanan terbuang rosak. Lalu turunlah ayat ini mengizinkan percampuran urusan yang jujur demi kebaikan anak yatim.',
        sumberRiwayat: 'Riwayat Sunan Abu Daud, An-Nasa’i & Mustadrak Al-Hakim.',
      },
      {
        id: 'wadii-12',
        surah: "Ali 'Imran",
        noAyat: '3:77',
        tema: 'Amanah Kehakiman & Sumpah Palsu',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِنَّ الَّذِينَ يَشْتَرُونَ بِعَهْدِ اللَّهِ وَأَيْمَانِهِمْ ثَمَنًا قَلِيلًا أُولَٰئِكَ لَا خَلَاقَ لَهُمْ فِي الْآخِرَةِ',
        terjemahanAyat:
          'Sesungguhnya orang-orang yang mengutamakan keuntungan dunia yang sedikit dengan menolak janji Allah dan mencabuli sumpah mereka, mereka tidak akan mendapat bahagian yang baik pada hari akhirat.',
        ringkasanAsbab:
          'Al-Asy’ats bin Qais dan Abdullah bin Mas’ud r.a. meriwayatkan pertikaian tanah antara seorang lelaki Yaman dan Al-Asy’ats (atau seorang Yahudi dengan sahabat) di hadapan Nabi ﷺ. Apabila pihak yang menafikan hak bersedia mengangkat sumpah palsu untuk merampas tanah tersebut, turunlah ayat amaran keras ini sehingga beliau menarik balik tuntutannya dan memulangkan tanah kepada pemilik sebenar.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-13',
        surah: "Ali 'Imran",
        noAyat: '3:122',
        tema: 'Pemeliharaan Allah Ketika Genting',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِذْ هَمَّت طَّائِفَتَانِ مِنكُمْ أَن تَفْشَلَا وَاللَّهُ وَلِيُّهُمَا ۗ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ',
        terjemahanAyat:
          '(Ingatlah) ketika dua puak daripada kamu hampir-hampir hilang semangat (hendak menarik diri), padahal Allah jualah Pelindung bagi kedua-duanya; dan kepada Allah jualah hendaknya orang-orang yang beriman itu bertawakal.',
        ringkasanAsbab:
          'Jabir bin Abdullah r.a. meriwayatkan bahawa "dua puak" yang dimaksudkan dalam ayat ini ialah Bani Salamah (suku Khazraj) dan Bani Haritsah (suku Aus) ketika Abdullah bin Ubai mengundurkan pasukannya sebelum Perang Uhud. Namun Allah memelihara iman kedua-dua kabilah Ansar ini sehingga mereka kekal teguh bersama Rasulullah ﷺ—malah Jabir berkata beliau gembira ayat itu turun kerana jaminan "Allah jualah Pelindung bagi kedua-duanya".',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-14',
        surah: "An-Nisa'",
        noAyat: '4:7',
        tema: 'Hak Warisan Keluarga',
        statusRiwayat: 'Hasan',
        ayatArab:
          'لِّلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ مِمَّا قَلَّ مِنْهُ أَوْ كَثُرَ',
        terjemahanAyat:
          'Orang-orang lelaki ada bahagian pusaka daripada peninggalan ibu bapa dan kerabat, dan orang-orang perempuan pula ada bahagian pusaka daripada peninggalan ibu bapa dan kerabat, sama ada sedikit atau banyak daripada harta yang ditinggalkan itu.',
        ringkasanAsbab:
          'Jabir dan riwayat sahih mengenai Ummu Kuhhah (isteri Aus bin Tsabit r.a.) menceritakan apabila suaminya meninggal dunia meninggalkan dua anak perempuan dan seorang anak lelaki kecil, dua sepupu suaminya datang merampas seluruh harta atas alasan jahiliyyah bahawa wanita dan kanak-kanak tidak menunggang kuda perang. Turunlah ayat ini memeteraikan hak mutlak waris lelaki dan wanita tanpa mengira sedikit atau banyak harta.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari, Al-Hakim & Al-Baihaqi (tahkik Al-Wadi’i).',
      },
      {
        id: 'wadii-15',
        surah: "An-Nisa'",
        noAyat: '4:65',
        tema: 'Kepatuhan kepada Keputusan Rasul ﷺ',
        statusRiwayat: 'Sahih',
        ayatArab:
          'فَلَا وَرَبِّكَ لَا يُؤْمِنُونَ حَتَّىٰ يُحَكِّمُوكَ فِيمَا شَجَرَ بَيْنَهُمْ ثُمَّ لَا يَجِدُوا فِي أَنفُسِهِمْ حَرَجًا مِّمَّا قَضَيْتَ',
        terjemahanAyat:
          'Maka demi Tuhanmu (wahai Muhammad)! Mereka tidak disifatkan beriman sehingga mereka menjadikan engkau hakim dalam mana-mana perselisihan yang timbul di antara mereka, kemudian mereka pula tidak merasa di hati mereka sesuatu keberatan daripada apa yang telah engkau hukumkan.',
        ringkasanAsbab:
          'Abdullah bin Az-Zubair r.a. meriwayatkan pertikaian mengenai aliran air kebun di Harrah antara bapanya Az-Zubair bin Al-‘Awwam dengan seorang lelaki Ansar. Nabi ﷺ mula-mula memerintahkan Az-Zubair menyiram secukupnya lalu melepaskan air ke kebun jirannya, namun lelaki Ansar itu membantah dengan menyangka Nabi ﷺ memihak kepada sepupunya. Maka wajah baginda berubah dan turunlah ayat prinsip penerimaan penuh terhadap hukum Rasulullah ﷺ.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-16',
        surah: "Al-Ma'idah",
        noAyat: '5:87',
        tema: 'Kesederhanaan dalam Ibadah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُحَرِّمُوا طَيِّبَاتِ مَا أَحَلَّ اللَّهُ لَكُمْ وَلَا تَعْتَدُوا',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Janganlah kamu haramkan benda-benda yang baik-baik yang telah dihalalkan oleh Allah bagi kamu, dan janganlah kamu melampaui batas (pada apa yang telah ditetapkan halalnya itu).',
        ringkasanAsbab:
          'Abdullah bin Mas’ud dan Ibnu Abbas r.a. meriwayatkan tentang sekumpulan sahabat yang berasa terdorong beribadah melampaui kemampuan semula jadi manusia sehingga ada yang berniat memotong nafsu syahwat, tidak berkahwin, berpuasa sepanjang masa, atau mengharamkan daging dan tidur malam. Nabi ﷺ menegur mereka supaya beribadah mengikut sunnah yang sederhana, lalu turunlah ayat larangan mengharamkan perkara halal.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari, Sahih Muslim & Jami’ At-Tirmidzi.',
      },
      {
        id: 'wadii-17',
        surah: 'Al-Anfal',
        noAyat: '8:5–6',
        tema: 'Hikmah Percaturan Ilahi di Badar',
        statusRiwayat: 'Sahih',
        ayatArab:
          'كَمَا أَخْرَجَكَ رَبُّكَ مِن بَيْتِكَ بِالْحَقِّ وَإِنَّ فَرِيقًا مِّنَ الْمُؤْمِنِينَ لَكَارِهُونَ',
        terjemahanAyat:
          '(Sebagaimana Tuhanmu menyuruhmu membahagi harta rampasan itu dengan adil), demikianlah pula Tuhanmu mengeluarkanmu dari rumahmu (untuk pergi berperang di Badar) dengan membawa kebenaran, sedang sebahagian daripada orang-orang yang beriman itu merasa tidak suka.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan apabila kaum muslimin keluar dari Madinah dalam jumlah kecil (313 orang) dengan persiapan ringan untuk menyekat kafilah dagang Abu Sufyan, mereka mendapati kafilah itu terlepas sedangkan pasukan bersenjata lengkap Quraisy seramai 1,000 orang mara dari Makkah. Sebahagian pasukan berasa berat hati menghadapi tentera besar itu, lalu Allah menenangkan mereka hingga menganugerahkan kemenangan besar di Badar.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Sunan An-Nasa’i.',
      },
      {
        id: 'wadii-18',
        surah: 'At-Taubah',
        noAyat: '9:84',
        tema: 'Batas Solat Jenazah & Munafik',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَلَا تُصَلِّ عَلَىٰ أَحَدٍ مِّنْهُم مَّاتَ أَبَدًا وَلَا تَقُمْ عَلَىٰ قَبْرِهِ ۖ إِنَّهُمْ كَفَرُوا بِاللَّهِ وَرَسُولِهِ',
        terjemahanAyat:
          'Dan janganlah engkau sembahyangkan seorang pun yang mati daripada orang-orang munafik itu selama-lamanya, dan janganlah engkau berada di (tepi) kuburnya, kerana sesungguhnya mereka telah kufur kepada Allah dan Rasul-Nya.',
        ringkasanAsbab:
          'Ibnu Umar r.a. meriwayatkan apabila ketua munafik Abdullah bin Ubai bin Salul meninggal dunia, anaknya Abdullah (seorang sahabat mukmin yang soleh) memohon baju Nabi ﷺ sebagai kain kafan serta memohon baginda menyembahyangkan jenazah bapanya. Setelah Nabi ﷺ berdiri menyembahyangkannya demi menjaga hati anaknya dan menasihati Umar bahawa belum ada larangan khusus, maka turunlah ayat ini melarang terus solat jenazah ke atas golongan munafik yang zahir kekufurannya.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-19',
        surah: 'At-Taubah',
        noAyat: '9:113',
        tema: 'Batas Istighfar & Akidah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'مَا كَانَ لِلنَّبِيِّ وَالَّذِينَ آمَنُوا أَن يَسْتَغْفِرُوا لِلْمُشْرِكِينَ وَلَوْ كَانُوا أُولِي قُرْبَىٰ',
        terjemahanAyat:
          'Tidaklah dibenarkan bagi Nabi dan orang-orang yang beriman, meminta ampun bagi orang-orang musyrik, sekalipun orang itu kaum kerabat sendiri, sesudah nyata bagi mereka bahawa orang-orang musyrik itu adalah ahli neraka.',
        ringkasanAsbab:
          'Sa’id bin Al-Musayyab meriwayatkan daripada bapanya bahawa selepas Abu Talib wafat dalam keadaan tidak mengucapkan syahadah, Nabi ﷺ bersabda: "Aku tetap akan memohon keampunan untukmu selagi aku tidak dilarang." Maka Allah menurunkan ayat ini dan diikuti ayat Surah Al-Qasas 28:56 yang menegaskan batas doa keampunan hanya bagi orang yang mati dalam keimanan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-20',
        surah: 'Maryam',
        noAyat: '19:77–80',
        tema: 'Keadilan Akhirat vs Keangkuhan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'أَفَرَأَيْتَ الَّذِي كَفَرَ بِآيَاتِنَا وَقَالَ لَأُوتَيَنَّ مَالًا وَوَلَدًا',
        terjemahanAyat:
          'Maka tidakkah engkau merasa hairan memikirkan (wahai Muhammad) akan orang yang kufur ingkar kepada ayat-ayat keterangan Kami serta ia berkata: "Demi sesungguhnya aku akan diberikan harta kekayaan dan anak-pinak yang banyak (pada hari akhirat)."',
        ringkasanAsbab:
          'Khabbab bin Al-Aratt r.a. (seorang tukang besi di Makkah) meriwayatkan bahawa beliau menuntut hutang upah pembuatan pedang daripada Al-‘Ash bin Wa’il As-Sahmi. Al-‘Ash enggan membayar melainkan jika Khabbab mengingkari Nabi Muhammad ﷺ, malah mengejek dengan mendakwa dirinya bakal dibangkitkan dengan harta dan anak yang banyak untuk melunaskan hutang di akhirat! Lalu turunlah ayat jawapan tegas daripada Allah.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-21',
        surah: "Al-Anbiya'",
        noAyat: '21:98–101',
        tema: 'Keadilan Balasan & Kemuliaan Para Nabi',
        statusRiwayat: 'Hasan',
        ayatArab:
          'إِنَّ الَّذِينَ سَبَقَتْ لَهُم مِّنَّا الْحُسْنَىٰ أُولَٰئِكَ عَنْهَا مُبْعَدُونَ',
        terjemahanAyat:
          'Sesungguhnya orang-orang yang telah tetap daripada kami mendapat sebaik-baik balasan, mereka itu dijauhkan daripada neraka.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan apabila turun ayat 98 ("Sesungguhnya kamu dan apa yang kamu sembah selain Allah ialah bahan bakaran Jahanam"), Abdullah bin Az-Ziba’ra membantah dengan menyebut: "Bukankah kaum Nasrani menyembah Nabi Isa dan sebahagian manusia menyembah malaikat?" Maka Allah menurunkan ayat 101 menjelaskan bahawa hamba-hamba soleh yang diredai seperti Nabi Isa dan malaikat jauh terselamat daripada neraka kerana ayat itu ditujukan kepada berhala batu yang mati serta makhluk yang reda disembah.',
        sumberRiwayat: 'Riwayat Al-Hakim & Ibnu Abi Hatim (disahihkan Syeikh Muqbil).',
      },
      {
        id: 'wadii-22',
        surah: 'An-Nur',
        noAyat: '24:6–9',
        tema: 'Hukum Li’an & Maruah Keluarga',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَالَّذِينَ يَرْمُونَ أَزْوَاجَهُمْ وَلَمْ يَكُن لَّهُمْ شُهَدَاءُ إِلَّا أَنفُسُهُمْ فَشَهَادَةُ أَحَدِهِمْ أَرْبَعُ شَهَادَاتٍ بِاللَّهِ',
        terjemahanAyat:
          'Dan orang-orang yang menuduh isterinya berzina, sedang mereka tidak ada saksi-saksi (yang mengesahkan tuduhannya itu) melainkan dirinya sendiri, maka persaksian yang sah pada syarak bagi seseorang yang menuduh itu hendaklah ia bersumpah dengan nama Allah empat kali.',
        ringkasanAsbab:
          'Ibnu Abbas dan Sahl bin Sa’ad r.a. meriwayatkan apabila turun ayat hukuman *qazaf* (mewajibkan empat saksi), Hilal bin Umayyah (dan dalam riwayat lain ‘Uwaimir Al-‘Ajlani) mengadu kepada Nabi ﷺ tentang kecurangan yang disaksikannya sendiri dalam rumah tangga tanpa empat saksi luar. Maka turunlah ayat pensyariatan sumpah *li’an* untuk menyelesaikan kes maruah rumah tangga secara adil.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sunan Abu Daud.',
      },
      {
        id: 'wadii-23',
        surah: 'Al-Ahzab',
        noAyat: '33:28–29',
        tema: 'Kesederhanaan Rumah Tangga Nabi ﷺ',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا النَّبِيُّ قُل لِّأَزْوَاجِكَ إِن كُنتُنَّ تُرِدْنَ الْحَيَاةَ الدُّنْيَا وَزِينَتَهَا فَتَعَالَيْنَ أُمَتِّعْكُنَّ وَأُسَرِّحْكُنَّ سَرَاحًا جَمِيلًا',
        terjemahanAyat:
          'Wahai Nabi, katakanlah kepada isteri-isterimu: "Sekiranya kamu semua mahukan kehidupan dunia dan perhiasannya, maka marilah supaya aku berikan kepada kamu pemberian mut’ah dan aku lepaskan kamu dengan cara yang sebaik-baiknya."',
        ringkasanAsbab:
          'Jabir bin Abdullah dan Aisyah r.a. meriwayatkan bahawa selepas kehidupan Madinah sedikit lapang, isteri-isteri Nabi ﷺ berkumpul memohon tambahan nafkah hidup. Setelah baginda mengasingkan diri selama sebulan (*ila’*), turunlah ayat pilihan (*at-takhyir*). Nabi ﷺ memulakan tawaran pilihan dengan Aisyah r.a., namun Aisyah dan seluruh Ummahatul Mukminin memilih Allah, Rasul-Nya, dan negeri akhirat.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Sahih Al-Bukhari.',
      },
      {
        id: 'wadii-24',
        surah: 'Al-Fath',
        noAyat: '48:18',
        tema: 'Bai’ah Ar-Ridhwan & Kesetiaan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'لَّقَدْ رَضِيَ اللَّهُ عَنِ الْمُؤْمِنِينَ إِذْ يُبَايِعُونَكَ تَحْتَ الشَّجَرَةِ فَعَلِمَ مَا فِي قُلُوبِهِمْ',
        terjemahanAyat:
          'Sesungguhnya Allah telah reda terhadap orang-orang yang beriman ketika mereka memberikan pengakuan taat setia kepadamu (wahai Muhammad) di bawah naungan pohon (di Hudaibiyyah); maka (ternyatalah) Allah mengetahui apa yang ada dalam hati mereka.',
        ringkasanAsbab:
          'Jabir bin Abdullah dan Salamah bin Al-Akwa’ r.a. meriwayatkan apabila tersebar khabar bahawa Uthman bin Affan r.a. yang diutus ke Makkah telah dibunuh oleh Quraisy, seramai 1,400 orang sahabat segera berbai’ah setia di bawah sepohon pokok Samurah di Hudaibiyyah untuk berjuang tidak berpaling tadah. Allah menurunkan ayat keredaan mutlak ke atas ahli Bai’ah Ar-Ridhwan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'wadii-25',
        surah: 'Al-Muthaffifin',
        noAyat: '83:1–6',
        tema: 'Integriti Timbangan & Perniagaan',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَيْلٌ لِّلْمُطَفِّفِينَ ﴿١﴾ الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ ﴿٢﴾ وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ ﴿٣﴾',
        terjemahanAyat:
          'Kecelakaan besar bagi orang-orang yang curang (dalam timbangan dan sukatan), iaitu mereka yang apabila menerima sukatan daripada orang lain mereka mengambilnya dengan cukup, dan apabila mereka menyukat atau menimbang untuk orang lain, mereka kurangi.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa ketika Nabi ﷺ baru tiba berhijrah ke Madinah, antara amalan buruk yang paling berleluasa di pasar ialah penipuan sukatan dan timbangan. Apabila turun permulaan Surah Al-Muthaffifin yang mengancam pelakunya dengan azab di hadapan Tuhan semesta alam, penduduk Madinah segera memperbaik sukatan mereka dengan jujur.',
        sumberRiwayat: 'Riwayat Sunan An-Nasa’i, Sunan Ibnu Majah & Al-Hakim.',
      },
      ...ASBAB_EXTRA_WADII,
    ],
  },
  {
    id: 'al-hilali',
    urutan: 7,
    nama: "Al-Isti'ab fi Bayan al-Asbab",
    namaArab: 'الاستيعاب في بيان الأسباب',
    pengarang: "Salim bin 'Id al-Hilali & Muhammad bin Musa Alu Nashr",
    tahunWafat: 'Ulama Kontemporari',
    cakupan: '90+ Surah (Ensiklopedia Perbandingan Riwayat Sahih vs Daif)',
    metodologi:
      'Ensiklopedia moden berjilid yang mengumpulkan seluruh riwayat sebab turun ayat secara menyeluruh, lalu mengasingkannya kepada kategori riwayat yang diterima (sahih/hasan) dan riwayat yang ditolak (daif/maudu’) berserta penjelasan sebab kelemahannya.',
    keistimewaan:
      'Sangat membantu pelajar dan penceramah mengenal pasti bukan sahaja sebab nuzul yang sahih, malah mengelakkan penyebaran kisah sebab turun ayat yang lemah atau tidak berasas.',
    warnaLencana: '#F4ECDC',
    entri: [
      {
        id: 'hilali-1',
        surah: 'Al-Kafirun',
        noAyat: '109:1–6',
        tema: 'Prinsip Akidah & Toleransi',
        statusRiwayat: 'Hasan',
        ayatArab:
          'قُلْ يَا أَيُّهَا الْكَافِرُونَ ﴿١﴾ لَا أَعْبُدُ مَا تَعْبُدُونَ ... لَكُمْ دِينُكُمْ وَلِيَ دِينِ ﴿٦﴾',
        terjemahanAyat:
          'Katakanlah (wahai Muhammad): "Hai orang-orang kafir! Aku tidak akan menyembah apa yang kamu sembah... Bagi kamu agama kamu, dan bagiku agamaku."',
        ringkasanAsbab:
          'Turun apabila pembesar Quraisy mencadangkan kompromi ibadah: mereka menyembah Allah setahun dan Nabi ﷺ menyembah berhala mereka setahun. Surah ini turun sebagai pemutus tegas bahawa akidah tauhid tidak boleh dikompromi sambil mengekalkan prinsip kebebasan beragama tanpa paksaan.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim, At-Tabari & Al-Mu’jam Al-Kabir Ath-Thabrani (dinilai Hasan Li Ghairihi).',
      },
      {
        id: 'hilali-2',
        surah: 'Al-Baqarah',
        noAyat: '2:278–279',
        tema: 'Pengharaman Riba',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِن كُنتُم مُّؤْمِنِينَ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Bertakwalah kamu kepada Allah dan tinggalkanlah (jangan menuntut lagi) saki-baki riba (yang masih ada pada orang yang berhutang) itu, jika benar kamu orang-orang yang beriman.',
        ringkasanAsbab:
          'Setelah penduduk Taif memeluk Islam, Bani ‘Amr bin ‘Umair daripada kabilah Tsaqif masih menuntut baki faedah riba hutang daripada Bani Al-Mughirah di Makkah sedangkan Bani Al-Mughirah enggan membayarnya setelah beriman. Perselisihan ini dirujuk kepada gabenor Makkah ‘Attab bin Asid yang menulis kepada Rasulullah ﷺ, lalu turunlah ayat pemansuhan mutlak segala baki riba.',
        sumberRiwayat: 'Riwayat Ibnu Jarir At-Tabari & Al-Baihaqi (disahkan jalur utamanya dalam Al-Isti’ab).',
      },
      {
        id: 'hilali-3',
        surah: "Al-Ma'idah",
        noAyat: '5:90–91',
        tema: 'Pengharaman Mutlak Arak & Judi',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Bahawa sesungguhnya arak, dan judi, dan pemujaan berhala, dan mengundi nasib dengan batang-batang anak panah, adalah (semuanya) kotor (keji) daripada perbuatan syaitan. Oleh itu hendaklah kamu menjauhinya.',
        ringkasanAsbab:
          'Sa’ad bin Abi Waqqash r.a. meriwayatkan sebuah perselisihan sesama kaum Ansar dan Muhajirin dalam satu jamuan sebelum arak diharamkan sepenuhnya sehingga berlaku kecederaan. Apabila turun ayat pengharaman mutlak ini, Saidina Umar r.a. terus berkata: "Intahaina ya Rabb!" (Kami berhenti sepenuhnya wahai Tuhan!) dan seluruh kota Madinah menumpahkan tempayan arak ke jalanan.',
        sumberRiwayat: 'Riwayat Sahih Muslim, Musnad Ahmad & Jami’ At-Tirmidzi.',
      },
      {
        id: 'hilali-4',
        surah: 'Al-Anfal',
        noAyat: '8:41',
        tema: 'Agihan Khumus & Amanah Negara',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَاعْلَمُوا أَنَّمَا غَنِمْتُم مِّن شَيْءٍ فَأَنَّ لِلَّهِ خُمُسَهُ وَلِلرَّسُولِ وَلِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَابْنِ السَّبِيلِ',
        terjemahanAyat:
          'Dan ketahuilah, bahawa apa sahaja yang kamu dapati sebagai harta rampasan perang, maka sesungguhnya satu perlimanya (khumus) ialah untuk (jalan) Allah, dan untuk Rasul-Nya, dan untuk kerabat (Rasulullah), dan anak-anak yatim, dan orang-orang miskin, serta ibnu sabil (orang musafir yang keputusan).',
        ringkasanAsbab:
          'Dalam *Al-Isti’ab*, pengarang membandingkan riwayat peperangan Badar dan Bani Qainuqa’ mengenai penetapan satu perlima (*khumus*) untuk kepentingan umum, keluarga Nabi ﷺ yang diharamkan zakat, anak yatim, dan fakir miskin. Mereka turut menapis riwayat mursal daripada jalur yang lemah supaya pelajar hanya berpegang pada tafsiran sahih daripada Mujahid dan Ali bin Al-Husain.',
        sumberRiwayat: 'Riwayat Sahih Muslim & Sunan Abu Daud (ditahkik perbandingan sanadnya).',
      },
      {
        id: 'hilali-5',
        surah: 'At-Taubah',
        noAyat: '9:102',
        tema: 'Penyesalan & Taubat',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَآخَرُونَ اعْتَرَفُوا بِذُنُوبِهِمْ خَلَطُوا عَمَلًا صَالِحًا وَآخَرَ سَيِّئًا عَسَى اللَّهُ أَن يَتُوبَ عَلَيْهِمْ',
        terjemahanAyat:
          'Dan (sebahagian) yang lain mengakui dosa-dosa mereka. Mereka telah mencampur-adukkan amal yang baik dengan amal yang lain yang buruk. Mudah-mudahan Allah akan menerima taubat mereka.',
        ringkasanAsbab:
          'Para penulis *Al-Isti’ab* menilai pelbagai riwayat tentang kisah Abu Lubabah r.a. dan beberapa sahabat yang mengikat diri di tiang Masjid Nabawi sebagai tanda penyesalan selepas kesilapan (termasuk kisah mereka yang tertinggal perang). Mereka menegaskan riwayat sahih dalam *Sahih Al-Bukhari* daripada Samurah bin Jundub tentang turunnya ayat penerimaan taubat bagi yang mengakui kesilapan, sambil membetulkan rincian sanad yang dhaif dalam sebahagian kisah tambahan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Tafsir Ibnu Katsir (tahkik Al-Hilali).',
      },
      {
        id: 'hilali-6',
        surah: 'Al-Mulk',
        noAyat: '67:13',
        tema: 'Ilmu Allah Meliputi Rahsia',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَأَسِرُّوا قَوْلَكُمْ أَوِ اجْهَرُوا بِهِ ۖ إِنَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ',
        terjemahanAyat:
          'Dan tuturkanlah perkataan kamu dengan perlahan atau dengan nyaring, (sama sahaja keadaannya kepada Allah), kerana sesungguhnya Allah Maha Mengetahui akan segala (isi hati) yang terkandung di dalam dada.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan bahawa kaum musyrikin Makkah sering berbincang menyusun rancangan menyakiti Nabi ﷺ, lalu apabila wahyu mendedahkan perancangan mereka, mereka saling berpesan: "Perlahankan suara kamu agar Tuhan Muhammad tidak mendengarnya!" Maka turunlah ayat ini menegaskan pengetahuan Allah meliputi segala bisikan hati.',
        sumberRiwayat: 'Riwayat Al-Baihaqi & Ibnu Jarir At-Tabari.',
      },
      {
        id: 'hilali-7',
        surah: 'Al-Insan',
        noAyat: '76:8–9',
        tema: 'Ikhlas & Kebajikan Sosial',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَيُطْعِمُونَ الطَّعَامَ عَلَىٰ حُبِّهِ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا ﴿٨﴾ إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنكُمْ جَزَاءً وَلَا شُكُورًا ﴿٩﴾',
        terjemahanAyat:
          'Mereka juga memberi makan benda-benda makanan yang dihajati dan disukainya kepada orang miskin dan anak yatim serta orang tawanan, (sambil berkata dengan lidah atau dengan hati): "Sesungguhnya kami memberi makan kepada kamu kerana Allah semata-mata; kami tidak berkehendakkan sebarang balasan daripada kamu atau ucapan terima kasih."',
        ringkasanAsbab:
          'Dalam *Al-Isti’ab*, pengarang memberi contoh kritik sanad yang sangat berharga: mereka membuktikan kelemahan sanad riwayat palsu/lemah yang mendakwa seluruh Surah Al-Insan turun khusus tentang tiga malam puasa nazar keluarga tertentu, sambil menjelaskan bahawa ayat ini bersifat umum memuji sifat seluruh *al-abrar* (orang-orang soleh) termasuk Ahlul Bait dan para sahabat yang ikhlas berinfak.',
        sumberRiwayat: 'Kajian tahkik Al-Hilali & Alu Nashr terhadap riwayat Al-Wahidi & Ibnu Mardawaih.',
      },
      {
        id: 'hilali-8',
        surah: "Al-Ma'un",
        noAyat: '107:1–7',
        tema: 'Kepedulian Anak Yatim & Riyak',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ ﴿١﴾ فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ ﴿٢﴾ وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ ﴿٣﴾',
        terjemahanAyat:
          'Tahukah engkau akan orang yang mendustakan agama (meliputi hari pembalasan)? Orang itu ialah yang menindas serta berlaku zalim kepada anak yatim, dan ia tidak menggalakkan untuk memberi makanan yang berhak diterima oleh orang miskin.',
        ringkasanAsbab:
          'Penghimpun *Al-Isti’ab* menilai riwayat-riwayat yang mengaitkan Surah Al-Ma’un dengan tokoh musyrik Makkah (seperti Al-‘Ash bin Wa’il atau Abu Jahl yang menolak hak anak yatim) serta sebahagian ayat Madani tentang munafikin yang riyak dalam solat. Mereka merumuskan bahawa pengajaran umum lafaz Al-Quran (*al-‘ibrah bi ‘umum al-lafz*) merangkumi sesiapa sahaja yang zalim terhadap anak yatim dan lalai dalam solat.',
        sumberRiwayat: 'Tahkik perbandingan riwayat Ibnu Abi Hatim, Al-Wahidi & Ibnu Katsir.',
      },
      {
        id: 'hilali-9',
        surah: 'An-Nasr',
        noAyat: '110:1–3',
        tema: 'Kemenangan Islam & Istighfar',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ﴿١﴾ وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا ﴿٢﴾ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا ﴿٣﴾',
        terjemahanAyat:
          'Apabila datang pertolongan Allah dan kemenangan (semasa engkau wahai Muhammad berjaya menguasai negeri Makkah), dan engkau melihat manusia masuk dalam agama Allah beramai-ramai, maka ucapkanlah tasbih dengan memuji Tuhanmu dan mintalah ampun kepada-Nya, sesungguhnya Ia amat menerima taubat.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan apabila Saidina Umar r.a. memanggil para sahabat Badar dan bertanya tafsiran Surah An-Nasr, sebahagian mereka menyatakan ia sekadar perintah bertasbih apabila menang. Ibnu Abbas pula menjelaskan bahawa surah ini ialah isyarat dekatnya kewafatan Rasulullah ﷺ setelah risalah Islam mencapai kemenangan sempurna, dan Umar membenarkan kefahaman mendalam tersebut.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Musnad Ahmad.',
      },
      {
        id: 'hilali-10',
        surah: 'Al-Baqarah',
        noAyat: '2:184–185',
        tema: 'Tahapan Pensyariatan Puasa',
        statusRiwayat: 'Sahih',
        ayatArab:
          'شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ ... فَمَن شَهِدَ مِنكُمُ الشَّهْرَ فَلْيَصُمْهُ',
        terjemahanAyat:
          'Bulan Ramadan yang padanya diturunkan Al-Quran menjadi petunjuk bagi sekalian manusia... Oleh itu, sesiapa daripada antara kamu yang menyaksikan anak bulan Ramadan (atau berada di tempatnya), maka hendaklah ia berpuasa bulan itu.',
        ringkasanAsbab:
          'Salamah bin Al-Akwa’ dan Mu’adz bin Jabal r.a. meriwayatkan bahawa pada peringkat awal, sesiapa yang tidak berupaya atau memilih tidak berpuasa masih dibolehkan menggantikannya dengan fidyah memberi makan orang miskin (2:184), sebelum turun ayat 185 mewajibkan puasa ke atas semua yang sihat dan bermukim sambil mengekalkan rukhsah bagi orang sakit, musafir, dan warga emas uzur. *Al-Isti’ab* mengharmonikan riwayat sahih ini daripada salah faham nasakh.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim (tahkik Al-Isti’ab).',
      },
      {
        id: 'hilali-11',
        surah: 'Al-Baqarah',
        noAyat: '2:282',
        tema: 'Dokumentasi Hutang & Kontrak Salam',
        statusRiwayat: 'Sahih',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰ أَجَلٍ مُّسَمًّى فَاكْتُبُوهُ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Apabila kamu menjalankan sesuatu urusan dengan hutang piutang yang diberi tempoh hingga ke suatu masa yang tertentu maka hendaklah kamu menulisnya.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan ketika Rasulullah ﷺ tiba di Madinah, penduduknya banyak mengamalkan jual beli tempahan buah (*salaf/salam*) untuk tempoh satu hingga tiga tahun tanpa sukatan atau tempoh yang jelas. Selain menetapkan syarat tempahan yang sah, ayat terpanjang dalam Al-Quran ini turun mewajibkan catatan hitam putih dan saksi bagi mengelakkan pertelingkahan kewangan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'hilali-12',
        surah: "Ali 'Imran",
        noAyat: '3:161',
        tema: 'Kesucian Amanah Nabi ﷺ',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَمَا كَانَ لِنَبِيٍّ أَن يَغُلَّ ۚ وَمَن يَغْلُلْ يَأْتِ بِمَا غَلَّ يَوْمَ الْقِيَامَةِ',
        terjemahanAyat:
          'Dan tiadalah patut bagi seseorang Nabi itu mengkhianati (menyembunyikan harta rampasan perang); dan sesiapa yang mengkhianati (harta rampasan perang), ia akan membawa bersama pada hari kiamat apa yang dikhianatinya itu.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan apabila sehelai kain baldu merah hilang daripada harta rampasan Perang Badar, golongan munafik berbisik memfitnah kononnya Nabi ﷺ mengambilnya secara senyap. Para penulis *Al-Isti’ab* menapis perbandingan jalur riwayat Badar dan Uhud serta menegaskan keabsahan riwayat Al-Bukhari/Abu Daud/Tirmidzi yang membersihkan nama Rasulullah ﷺ dan memeteraikan larangan keras khianat (*ghulul*).',
        sumberRiwayat: 'Riwayat Sunan Abu Daud, Jami’ At-Tirmidzi & Al-Hakim (tahkik sanad Al-Hilali).',
      },
      {
        id: 'hilali-13',
        surah: "An-Nisa'",
        noAyat: '4:4',
        tema: 'Hak Mahar Wanita',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً ۚ فَإِن طِبْنَ لَكُمْ عَن شَيْءٍ مِّنْهُ نَفْسًا فَكُلُوهُ هَنِيئًا مَّرِيئًا',
        terjemahanAyat:
          'Dan berikanlah kepada perempuan-perempuan itu maskahwin-maskahwin mereka sebagai pemberian yang wajib. Kemudian jika mereka dengan suka hatinya memberikan kepada kamu sebahagian daripada maskahwinnya maka makanlah (gunakanlah) pemberian (yang halal) itu sebagai nikmat yang lazat, lagi baik kesudahannya.',
        ringkasanAsbab:
          'Dalam *Al-Isti’ab*, pengarang membahaskan riwayat mengenai adat jahiliyyah di mana sebahagian wali atau suami mengambil sendiri mahar perkahwinan wanita tanpa menyerahkannya kepada pengantin perempuan, selain rasa keberatan sebahagian lelaki apabila isteri menghadiahkan semula sebahagian maharnya. Mereka memisahkan riwayat mursal daripada kisah-kisah tambahan yang lemah.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim & Al-Hakim (kajian perbandingan Al-Isti’ab).',
      },
      {
        id: 'hilali-14',
        surah: "An-Nisa'",
        noAyat: '4:128',
        tema: 'Sulh & Kebijaksanaan Rumah Tangga',
        statusRiwayat: 'Sahih',
        ayatArab:
          'وَإِنِ امْرَأَةٌ خَافَتْ مِن بَعْلِهَا نُشُوزًا أَوْ إِعْرَاضًا فَلَا جُنَاحَ عَلَيْهِمَا أَن يُصْلِحَا بَيْنَهُمَا صُلْحًا ۚ وَالصُّلْحُ خَيْرٌ',
        terjemahanAyat:
          'Dan jika seorang perempuan bimbang akan timbul daripada suaminya "nusyuz" (kebencian) atau tidak melayaninya, maka tiadalah salah bagi mereka (suami isteri) membuat perdamaian di antara mereka berdua (secara yang sebaik-baiknya), kerana perdamaian itu lebih baik.',
        ringkasanAsbab:
          'Ummul Mukminin Aisyah r.a. meriwayatkan kisah Saudah binti Zam’ah r.a. yang telah berusia lanjut dan berhasrat mengekalkan status mulia sebagai isteri Nabi ﷺ di dunia dan akhirat, lalu beliau dengan rela hati menghadiahkan giliran harinya kepada Aisyah. Turunlah ayat ini mengiktiraf jalan perdamaian (*sulh*) yang dipersetujui bersama dalam rumah tangga.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'hilali-15',
        surah: "Al-Ma'idah",
        noAyat: '5:33–34',
        tema: 'Hukuman Hirabah & Keselamatan Awam',
        statusRiwayat: 'Sahih',
        ayatArab:
          'إِنَّمَا جَزَاءُ الَّذِينَ يُحَارِبُونَ اللَّهَ وَرَسُولَهُ وَيَسْعَوْنَ فِي الْأَرْضِ فَسَادًا أَن يُقَتَّلُوا أَوْ يُصَلَّبُوا',
        terjemahanAyat:
          'Hanyasanya balasan orang-orang yang memerangi Allah dan Rasul-Nya serta melakukan bencana kerosakan di muka bumi ialah dengan dibalas bunuh, atau disalang, atau dipotong tangan dan kaki mereka berselang, atau dibuang negeri.',
        ringkasanAsbab:
          'Anas bin Malik r.a. meriwayatkan kisah lapan orang daripada suku ‘Ukl dan ‘Urainah yang datang ke Madinah berpura-pura memeluk Islam, lalu Nabi ﷺ menempatkan mereka di padang ragut unta zakat agar sembuh daripada sakit. Setelah pulih, mereka murtad, membunuh pengembala dengan kejam, dan melarikan unta-unta tersebut. Penulis *Al-Isti’ab* membuktikan keabsahan riwayat Al-Bukhari/Muslim berbanding riwayat mursal Abu Qilabah yang diperselisihkan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'hilali-16',
        surah: "Al-A'raf",
        noAyat: '7:187',
        tema: 'Rahsia Ilmu Hari Kiamat',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'يَسْأَلُونَكَ عَنِ السَّاعَةِ أَيَّانَ مُرْسَاهَا ۖ قُلْ إِنَّمَا عِلْمُهَا عِندَ رَبِّي ۖ لَا يُجَلِّيهَا لِوَقْتِهَا إِلَّا هُوَ',
        terjemahanAyat:
          'Mereka bertanya kepadamu (wahai Muhammad) tentang hari kiamat: "Bilakah masa datangnya?" Katakanlah: "Sesungguhnya pengetahuan mengenainya hanyalah ada di sisi Tuhanku, tidak ada sesiapa pun yang dapat menerangkan kedatangannya pada waktunya melainkan Dia."',
        ringkasanAsbab:
          'Al-Hilali dan Alu Nashr menghimpunkan riwayat kaum Quraisy dan Yahudi yang mendesak Rasulullah ﷺ menyatakan tarikh tepat berlakunya Kiamat kononnya sebagai ujian kerabat atau rahsia kenabian. Ayat ini menetapkan bahawa tarikh kiamat dirahsiakan mutlak di sisi Allah agar hamba sentiasa bersiap sedia setiap waktu.',
        sumberRiwayat: 'Riwayat At-Tabari & Sunan Abu Daud (tahkik Al-Isti’ab).',
      },
      {
        id: 'hilali-17',
        surah: 'At-Taubah',
        noAyat: '9:38–39',
        tema: 'Ujian Musim Panas & Tabuk',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا مَا لَكُمْ إِذَا قِيلَ لَكُمُ انفِرُوا فِي سَبِيلِ اللَّهِ اثَّاقَلْتُمْ إِلَى الْأَرْضِ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Mengapa kamu, apabila dikatakan kepada kamu: "Pergilah beramai-ramai untuk berperang pada jalan Allah", kamu merasa keberatan (dan suka tinggal menikmati kesenangan) di tempat kamu?',
        ringkasanAsbab:
          'Pada tahun 9 Hijrah ketika seruan mobilisasi Perang Tabuk berdepan tentera Rom diumumkan pada puncak musim panas terik dan musim buah kurma hampir masak, sebahagian orang berasa berat hati untuk keluar bermusafir jauh. Penulis *Al-Isti’ab* merumuskan iktibar sejarah ini berpandukan riwayat sahih sirah Tabuk tanpa memasukkan kisah palsu yang berlebih-lebihan.',
        sumberRiwayat: 'Riwayat Tafsir Ibnu Katsir & Sirah Tabuk (tahkik Al-Hilali).',
      },
      {
        id: 'hilali-18',
        surah: 'An-Nur',
        noAyat: '24:27–28',
        tema: 'Adab Meminta Izin & Kehormatan Rumah',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَدْخُلُوا بُيُوتًا غَيْرَ بُيُوتِكُمْ حَتَّىٰ تَسْتَأْنِسُوا وَتُسَلِّمُوا عَلَىٰ أَهْلِهَا',
        terjemahanAyat:
          'Wahai orang-orang yang beriman, janganlah kamu masuk ke dalam mana-mana rumah yang bukan rumah kamu, sehingga kamu lebih dahulu meminta izin serta memberi salam kepada penduduknya.',
        ringkasanAsbab:
          'Seorang wanita Ansar mengadu kepada Rasulullah ﷺ bahawa ada ahli keluarga atau kenalan yang masuk ke rumahnya secara tiba-tiba tanpa memberi salam atau meminta izin ketika beliau dalam pakaian harian rumah. *Al-Isti’ab* menilai riwayat aduan tersebut (riwayat Al-Hakim/Ad-Daraquthni) bersama hadis sahih salam tiga kali sebagai asas adab meminta izin.',
        sumberRiwayat: 'Riwayat Ibnu Abi Hatim, Al-Bukhari (bab isti’dzan) & tahkik Al-Isti’ab.',
      },
      {
        id: 'hilali-19',
        surah: 'Al-Ahzab',
        noAyat: '33:37',
        tema: 'Pembatalan Adat Anak Angkat Jahiliyyah',
        statusRiwayat: 'Sahih',
        ayatArab:
          'فَلَمَّا قَضَىٰ زَيْدٌ مِّنْهَا وَطَرًا زَوَّجْنَاكَهَا لِكَيْ لَا يَكُونَ عَلَى الْمُؤْمِنِينَ حَرَجٌ فِي أَزْوَاجِ أَدْعِيَائِهِمْ',
        terjemahanAyat:
          'Maka setelah Zaid selesai habis kemahuannya terhadap isterinya (dengan menceraikannya), Kami kahwinkan engkau dengannya supaya tidak ada keberatan atas orang-orang yang beriman untuk berkahwin dengan isteri-isteri anak-anak angkat mereka.',
        ringkasanAsbab:
          'Anas bin Malik r.a. meriwayatkan kisah perkahwinan Zaid bin Haritsah dengan Zainab binti Jahsy r.a. Apabila berlaku ketidakserasian rumah tangga lalu Zaid menceraikannya, Allah memerintahkan Nabi ﷺ mengahwini Zainab bagi memansuhkan adat jahiliyyah yang menyamakan anak angkat dengan anak kandung. Penulis *Al-Isti’ab* membidas riwayat-riwayat lemah/palsu yang direka musuh Islam dalam kisah ini dan menegaskan riwayat Sahih Al-Bukhari.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim (pembersihan sanad oleh Al-Isti’ab).',
      },
      {
        id: 'hilali-20',
        surah: 'Muhammad',
        noAyat: '47:13',
        tema: 'Kecintaan Tanah Air & Hijrah',
        statusRiwayat: 'Hasan',
        ayatArab:
          'وَكَأَيِّن مِّن قَرْيَةٍ هِيَ أَشَدُّ قُوَّةً مِّن قَرْيَتِكَ الَّتِي أَخْرَجَتْكَ أَهْلَكْنَاهُمْ فَلَا نَاصِرَ لَهُمْ',
        terjemahanAyat:
          'Dan berapa banyak negeri-negeri yang lebih kuat daripada negerimu (Makkah) yang telah mengeluarkanmu itu, Kami telah binasakan mereka, maka tiadalah sesiapa pun yang dapat menolong mereka.',
        ringkasanAsbab:
          'Ibnu Abbas r.a. meriwayatkan ketika Nabi ﷺ terpaksa meninggalkan kota Makkah berhijrah ke Madinah, baginda menoleh penuh sebak ke arah Makkah sambil bersabda: "Sesungguhnya engkau ialah bumi Allah yang paling aku cintai; kalaulah bukan pendudukmu mengusirku, nescaya aku tidak keluar." Lalu Allah menurunkan ayat ini sebagai pengubat rindu serta janji keadilan sejarah.',
        sumberRiwayat: 'Riwayat Sunan An-Nasa’i, At-Tirmidzi & Ibnu Abi Hatim.',
      },
      {
        id: 'hilali-21',
        surah: 'Al-Hasyr',
        noAyat: '59:2–5',
        tema: 'Peristiwa Bani Nadhir & Strategi Kepungan',
        statusRiwayat: 'Sahih',
        ayatArab:
          'مَا قَطَعْتُم مِّن لِّينَةٍ أَوْ تَرَكْتُمُوهَا قَائِمَةً عَلَىٰ أُصُولِهَا فَبِإِذْنِ اللَّهِ وَلِيُخْزِيَ الْفَاسِقِينَ',
        terjemahanAyat:
          'Mana-mana jua pohon kurma yang kamu tebang atau yang kamu biarkan tinggal berdiri di atas akarnya, maka (kesemuanya itu) adalah dengan izin Allah, dan untuk Ia menimpakan kehinaan kepada orang-orang yang fasik.',
        ringkasanAsbab:
          'Abdullah bin Umar r.a. meriwayatkan ketika tentera Islam mengepung kubu Yahudi Bani Nadhir (yang mengkhianati Piagam Madinah dan merancang membunuh Nabi ﷺ), baginda mengarahkan penebangan sebahagian pokok kurma *buwairah* sebagai tekanan strategik sehingga musuh menuduh Islam melakukan kerosakan. Turun ayat ini mengesahkan tindakan strategi ketenteraan yang dibenarkan syariat dalam kepungan.',
        sumberRiwayat: 'Riwayat Sahih Al-Bukhari & Sahih Muslim.',
      },
      {
        id: 'hilali-22',
        surah: 'Al-Mujadalah',
        noAyat: '58:11',
        tema: 'Adab Majlis Ilmu & Kemuliaan Ahli Ilmu',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قِيلَ لَكُمْ تَفَسَّحُوا فِي الْمَجَالِسِ فَافْسَحُوا يَفْسَحِ اللَّهُ لَكُمْ',
        terjemahanAyat:
          'Wahai orang-orang yang beriman! Apabila diminta kepada kamu memberi lapang dari tempat duduk kamu (untuk orang lain) maka lapangkanlah seboleh-bolehnya supaya Allah melapangkan (serta memberi rahmat-Nya) kepada kamu.',
        ringkasanAsbab:
          'Dalam *Al-Isti’ab*, pengarang menilai riwayat Muqatil bin Hayyan mengenai peristiwa di dalam Majlis Suffah / hari Jumaat apabila beberapa sahabat ahli Badar tiba lewat dan ruang sesak, lalu Nabi ﷺ meminta jemaah melapangkan ruang duduk. Walaupun sebahagian jalur riwayatnya mursal, maknanya diperkukuh hadis sahih larangan menyuruh orang lain bangun demi tempat duduknya.',
        sumberRiwayat: 'Tahkik sanad Al-Isti’ab & hadis Sahih Muslim tentang adab majlis.',
      },
      {
        id: 'hilali-23',
        surah: 'At-Tahrim',
        noAyat: '66:10–12',
        tema: 'Tanggungjawab Iman Individu',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'ضَرَبَ اللَّهُ مَثَلًا لِّلَّذِينَ كَفَرُوا امْرَأَتَ نُوحٍ وَامْرَأَتَ لُوطٍ ... وَضَرَبَ اللَّهُ مَثَلًا لِّلَّذِينَ آمَنُوا امْرَأَتَ فِرْعَوْنَ',
        terjemahanAyat:
          'Allah mengemukakan satu misal perbandingan bagi orang-orang yang kufur ingkar, iaitu isteri Nabi Nuh dan isteri Nabi Lut... Dan Allah mengemukakan satu misal perbandingan bagi orang-orang yang beriman, iaitu isteri Firaun (Asiah).',
        ringkasanAsbab:
          'Penulis *Al-Isti’ab* menghuraikan munasabah penutup Surah At-Tahrim yang ditujukan sebagai pengajaran tegas selepas peristiwa teguran dalam rumah tangga kenabian: kedudukan mulia sebagai isteri Nabi sekalipun tidak menyelamatkan jika derhaka (seperti isteri Nuh dan Lut), manakala keimanan teguh mengangkat darjat walaupun berada di bawah pemerintahan zalim seperti Asiah isteri Firaun.',
        sumberRiwayat: 'Kajian tafsir bil-ma’tsur & tahkik Al-Isti’ab.',
      },
      {
        id: 'hilali-24',
        surah: 'Ad-Duha',
        noAyat: '93:4–11',
        tema: 'Nikmat Akhirat & Santunan Anak Yatim',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ ﴿٤﴾ فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ ﴿٩﴾ وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ ﴿١٠﴾',
        terjemahanAyat:
          'Dan sesungguhnya kesudahan keadaanmu adalah lebih baik bagimu daripada permulaannya. Oleh itu, adapun anak yatim maka janganlah engkau berlaku kasar terhadapnya, dan adapun orang yang meminta (bantuan) maka janganlah engkau tengking herdik.',
        ringkasanAsbab:
          'Dalam *Al-Isti’ab*, pengarang membezakan riwayat sahih Jundub bin Sufyan dalam *Sahihain* (keuzuran Nabi ﷺ dua atau tiga malam hingga diejek wanita musyrik) daripada riwayat lemah yang mendakwa kononnya wahyu terhenti kerana seekor anak anjing mati di bawah katil baginda; pengarang menerangkan kelemahan sanad kisah tambahan itu agar umat hanya berpegang pada riwayat sahih.',
        sumberRiwayat: 'Tahkik perbandingan Al-Hilali terhadap Sahih Al-Bukhari & riwayat Al-Thabrani.',
      },
      {
        id: 'hilali-25',
        surah: 'Quraisy',
        noAyat: '106:1–4',
        tema: 'Nikmat Keamanan & Ekonomi Makkah',
        statusRiwayat: 'Tahqiq Ulama',
        ayatArab:
          'لِإِيلَافِ قُرَيْشٍ ﴿١﴾ إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ﴿٢﴾ فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ ﴿٣﴾',
        terjemahanAyat:
          'Kerana kebiasaan aman tenteram kaum Quraisy, iaitu kebiasaan mereka melakukan perjalanan perniagaan pada musim sejuk (ke Yaman) dan pada musim panas (ke Syam); maka hendaklah mereka menyembah Tuhan yang menguasai rumah (Kaabah) ini.',
        ringkasanAsbab:
          'Al-Hilali dan Alu Nashr menghuraikan konteks sejarah Surah Quraisy yang berkait rapat dengan Surah Al-Fil: setelah Allah memelihara Kaabah daripada tentera bergajah Abrahah, kaum Quraisy terus disegani dan menikmati perjalanan dagang aman antara Yaman dan Syam. Justeru ayat ini menuntut mereka bersyukur dengan mengesakan Tuhan Pemilik Kaabah—sambil mengkritik riwayat daif tentang keutamaan palsu selain jalur sahih sirah.',
        sumberRiwayat: 'Riwayat Al-Hakim, Ibnu Katsir & tahkik Al-Isti’ab.',
      },
      ...ASBAB_EXTRA_HILALI,
    ],
  },
];
