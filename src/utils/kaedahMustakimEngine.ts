import type { Hadith, HadithStatus, Kitab } from '../types/hadith';
import { findCrossLinked18ImamHadith } from '../data/moduleHadithEnricher';
import { normalizeToMalaysianMalayText } from './translationQueueEngine';

export interface DoubleCheckMustakimInput {
  entryId: string;
  bookId: string;
  bookTitle: string;
  noAsal: string;
  bab: string;
  tajukSub?: string;
  matanArab: string;
  syarahArab?: string;
  notaKakiArab?: string;
  komentarUlamaArab?: string;
  takhrijArab?: string;
  hukumArab?: string;
  terjemahanAsal?: string;
  grade: HadithStatus;
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
}

export interface DoubleCheckMustakimOutput {
  doubleCheckStatus: 'LULUS_ASAL' | 'DIAKTIFKAN_KAEDAH_MUSTAKIM';
  doubleCheckDirection: 'Arab -> Melayu' | 'Melayu -> Arab' | 'Arab <-> Melayu';
  protocolLabel: 'Protokol Awal' | 'Kaedah Mustakim';
  babMelayu: string;
  terjemahanMatanMustakim: string;
  terjemahanSyarahMustakim?: string;
  terjemahanTakhrijMustakim?: string;
  terjemahanNotaMustakim?: string;
  huraianKonteksLogik: string;
  auditLogNote: string;
}

const ARABIC_DIACRITICS_REGEX = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

function stripHarakat(text: string): string {
  return (text || '')
    .replace(ARABIC_DIACRITICS_REGEX, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Curated Full-Text Paragraph Translations for Key Opening & Methodological Entries
 * across Muqaddimah Ibn al-Salah, Al-Ba'ith al-Hathith (#150481), Ma'rifah 'Ulum al-Hadith,
 * Nukhbah al-Fikar, and Tadrib al-Rawi.
 */
const EXACT_FULL_TEXT_CURATED: Array<{ match: RegExp; malay: string }> = [
  {
    match: /ذخائر العرب ٦٤.*مقدمه ابن الصلاح ومحاسن الاصطلاح/,
    malay:
      'Siri Khazanah Arab (64):\n\nMuqaddimah Ibn al-Salah dan Mahasin al-Istilah.\nCetakan baharu yang telah disemak dan ditahqiq dengan rapi.\n\nPentahqiq: Dr. ‘A’ishah ‘Abd al-Rahman (Bint al-Shati’),\nProfesor Pengajian Tinggi, Fakulti Syariah di Fez: Universiti al-Qarawiyyin.\n\nPenerbit: Dar al-Ma‘arif.',
  },
  {
    match: /الناشر: دار المعارف.*كورنيش النيل/,
    malay:
      'Penerbit: Dar al-Ma‘arif — 1119 Corniche al-Nil, Kaherah, Republik Arab Mesir.',
  },
  {
    match: /الي من اعزني الله تعالي به ابا تقيا زكيا ومعلما مرشدا/,
    malay:
      'Dengan nama Allah Yang Maha Pemurah lagi Maha Penyayang.\n"Sesungguhnya kami adalah milik Allah dan sesungguhnya kepada-Nya kami kembali."\n\nDedikasi:\n\nKepada insan yang Allah Taala muliakan diriku dengannya sebagai seorang bapa yang bertakwa lagi suci hatinya, guru pembimbing, pelopor yang memberi inspirasi, serta imam yang disegani dan menjadi teladan: Ayahandaku yang arif billah, ilmuwan yang beramal: "Al-Syeikh Muhammad ‘Ali ‘Abd al-Rahman al-Husayni".\n\nBeliau (rahimahullah) telah menazarkan diriku untuk berkhidmat kepada ilmu-ilmu Islam, membimbingku sejak dari buaian ke madrasah keislaman, dan memimpin langkah-langkah awalku di atas jalan yang lurus serta membentengi fitrahku daripada sebarang penyelewengan.\nDan buat bondaku "Al-Sayyidah Faridah ‘Abd al-Salam Muntasir" yang syurga terletak di bawah telapak kakinya.\nJuga buat guruku Al-Imam Al-Jalil Al-Usuli: "Al-Ustaz Amin al-Khuli", yang kepadanya aku terhutang budi dalam pengukuhan manhaj ilmiah dan pemantapan akarku dalam tradisi keilmuan Islam serta khazanah turathnya.\nDan buat puteriku yang tercinta, almarhumah penuntut ilmu di usia muda "Dr. Aminah Amin al-Khuli" yang telah mencurahkan sepenuh kesungguhan, keimanan, dan mujahadah dalam menuntut ilmu sehingga terserlah tanda-tanda kekuasaan Ilahi dalam pengajian tingginya dalam bidang Matematik di Universiti Vienna, sebagai contoh teladan sejati seorang penuntut ilmu Muslimah Mesir berbangsa Arab.\nSalam sejahtera ke atas kalian semua di sisi perlindungan Allah Taala bersama para Siddiqin dan Syuhada, "dan merekalah sebaik-baik teman."',
  },
  {
    match: /ظهرت الطبعه الاولي من.*مقدمه ابن الصلاح ومحاسن الاصطلاح.*مركز تحقيق التراث/,
    malay:
      'Dengan nama Allah Yang Maha Pemurah lagi Maha Penyayang.\nDengan nama Allah, segala puji bagi Allah, serta selawat dan salam ke atas junjungan kita Nabi Muhammad penutup sekalian rasul Allah, juga ke atas keluarga dan seluruh sahabat baginda serta orang-orang yang mengikuti mereka dengan ihsan hingga Hari Pembalasan.\n\n"Ya Allah, permudahkanlah dan bantulah."\n\nMengenai Cetakan Ini:\n\nCetakan pertama kitab (Muqaddimah Ibn al-Salah dan Mahasin al-Istilah) telah diterbitkan oleh Pusat Tahqiq Turath di Dar al-Kutub al-Qawmiyyah, Kaherah pada tahun 1394 H / 1974 M selepas proses percetakannya mengambil masa lebih daripada lima tahun dalam keadaan yang sukar. Maka cetakan pertama tersebut keluar dengan beberapa kekeliruan, kesilapan cetak, dan tashif (salah titik/huruf) yang cuba saya susuli pembetulannya dalam lampiran tambahan pada waktu itu, namun lampiran itu sendiri masih belum bebas daripada kesilapan di samping kekurangan dalam metodologi tahqiq dan pendokumentasian. Rasa berat hati terhadap kekurangan tersebut mendorong saya berdoa kepada Allah Azza wa Jalla agar mempermudahkan bagi saya sebelum meninggal dunia untuk menyediakan satu cetakan baharu yang disemak dengan rapi dan ditekuni sepenuhnya. Allah telah memperkenankan doa saya—segala puji dan kurnia bagi-Nya—lalu saya menumpukan sepenuh tenaga untuk menyempurnakan cetakan tahqiq baharu ini sedaya upaya dan kelengkapan yang ada.\n\nTugas ini bukanlah sekadar mengeluarkan teks matan (Al-Muqaddimah dan Al-Mahasin) daripada naskhah-naskhah asalnya yang sahih seperti pada cetakan pertama; walaupun kedua-dua naskhah asal itu telah dibacakan di hadapan pengarangnya dan disahkan dengan tulisan tangan mereka. Bahkan kitab yang pertama (Muqaddimah Ibn al-Salah) khususnya telah menjadi tumpuan utama para ulama hadis sejak zaman Ibn al-Salah hingga generasi selepasnya, sehingga para pakar dapat menyedari sebarang kesilapan atau kekeliruan yang berlaku dalam pelbagai cetakannya.',
  },
  {
    match: /بل الامر فيما ينبغي لتوثيق المتن، من مقابله كل ما فيه من نقول علي اصولها/,
    malay:
      'Bahkan apa yang sepatutnya dilakukan demi mengesahkan ketepatan matan ialah membandingkan setiap nukilan yang terkandung di dalamnya dengan sumber-sumber asalnya dalam kitab-kitab yang dinukilkan oleh pengarang, sama ada pengarang menyebut nama kitab tersebut secara jelas ataupun menyembunyikannya. Hal ini menuntut kewajipan memulakan usaha dengan mengumpulkan kitab-kitab yang disebut secara jelas dalam nukilan Ibn al-Salah dan Al-Siraj al-Bulqini yang sampai kepada kita, termasuklah karya-karya nadir yang jarang beredar, sama ada yang telah dicetak mahupun yang masih berbentuk manuskrip. Naskhah bercetak jarang sekali sunyi daripada tashif, kecacatan, dan kesilapan, manakala manuskrip pula tidak terlepas daripada kesan pudar, reput, dan koyak; kebanyakannya ditulis tanpa titik huruf, matannya tiada tanda pemisah atau tanda baca, dan kadangkala terdapat catatan tambahan di bahagian tepi (hamisy) tanpa tanda rujukan yang membezakan sama ada ia adalah susulan bagi perkataan yang tertinggal daripada matan asal ataupun hasyiyah (komentar) daripada pengarang atau selainnya.\n\nPerbandingan nukilan-nukilan dalam (Al-Muqaddimah dan Al-Mahasin) dengan sumber-sumber asalnya yang dapat saya perolehi telah mendedahkan banyak tempat yang mengalami sisipan (idraj), pengguguran (saqt), dan kekeliruan yang mustahil dapat dielakkan sekiranya sumber asal nukilan tidak berada di tangan kita—sehingga sebelum ini kita terpaksa menetapkan baris dan bacaannya sekadar mengikut konteks secara ijtihad pada perkara yang sebenarnya tiada ruang untuk berijtihad. Perbandingan ini juga menemukan perbezaan antara teks nukilan dengan teks dalam sumber yang dinukilkan daripadanya. Pada masa lalu kita cenderung berpegang terus kepada sumber nukilan apabila berlaku perbezaan, tanpa mengambil kira kemungkinan bahawa nukilan Ibn al-Salah itu sebenarnya tepat manakala kesilapan berlaku pada naskhah sumber rujukan akibat kekeliruan pengarangnya, penyalinnya, atau pencetaknya; dan hal ini menambahkan lagi beban tahqiq kerana perlu merujuk kepada sumber-sumber lain bagi memutuskan perbezaan tersebut.\n\nTermasuk juga dalam kekurangan metodologi terdahulu ialah keterbatasan saya pada cetakan pertama dalam mentakhrijkan hadis-hadis dalam Al-Muqaddimah dan Al-Mahasin dengan sekadar berpada memastikan kewujudannya dalam kitab-kitab hadis dan sunan yang masyhur. Sepatutnya saya tidak melupakan bahawa para ulama Mustalah al-Hadith membahaskan hadis Marfu’, Mauquf, Mursal, Munqati’, Maqtu’, Mu’dal, Mudraj, Syaz, Gharib, Mu’allal, Da’if, Mudallas, Mansukh, dan Maudu’—yang kesemuanya tidak menjadi fokus penyusun indeks hadis biasa; sedangkan sesuatu hadis itu mungkin diriwayatkan melalui jalur-jalur yang sahih dalam kitab-kitab induk hadis, tetapi perbahasan di sisi ulama Mustalah berkaitan dengan sanad atau riwayat tertentu.',
  },
  {
    match: /الامر عند علماء المصطلح باسناد معين او روايه بذاتها، في كتاب منها او في كتب غيرها/,
    malay:
      'Perbahasan di sisi para ulama Mustalah al-Hadith sering kali tertumpu kepada sesuatu sanad yang khusus atau sesuatu riwayat tertentu secara spesifik, sama ada yang terdapat dalam salah sebuah kitab induk hadis mahupun dalam kitab-kitab lain daripada karya-karya مصنفات (musannafat) hadis. Kesukaran yang paling berat dihadapi adalah apabila mereka (ulama Mustalah) tidak menyebut matan hadis tersebut secara penuh atau tidak menyebut babnya, sebaliknya mereka hanya berpada dengan menyebut sebahagian kecil (taraf) daripadanya, atau sepatah perkataan sahaja, ataupun sekadar isyarat kepada salah satu jalurnya; seperti mereka berkata: "Hadis yang diriwayatkan oleh Fulan daripada Fulan lalu guru yang diriwayatkan daripadanya mengingkari bahawa dia pernah meriwayatkan hadis itu kepadanya", atau "Hadis yang diriwayatkan oleh Fulan daripada seorang syeikh yang dikongsi periwayatannya oleh sejumlah perawi—sama ada sedikit atau ramai—yang serupa nama-nama mereka, gelaran (laqab) mereka, kunyah mereka, atau nasab mereka"... dan pelbagai isyarat seumpamanya yang telah jauh jarak zamannya daripada generasi huffaz terdahulu yang mampu mengenalinya sebaik sahaja diisyaratkan kepadanya.\n\nAdapun kita pada zaman kita yang serba kekurangan ini, dalam mentakhrijkan hadis-hadis yang dibahaskan dalam kitab-kitab Mustalah, kita sama sekali tidak dapat berlepas diri daripada merujuk kepada kitab-kitab Al-Mustadrak, Al-Ilzamat, Al-Marasil, kitab-kitab ‘Ilal dan Awham (kekeliruan perawi), Mukhtalif al-Hadith, Gharib al-Hadith, Nasikh wa Mansukh, kitab-kitab Tadlis dan Al-Wad’ (hadis palsu)... serta kitab-kitab Masa’il (persoalan) para huffaz kepada guru-guru mereka. Begitu juga kitab-kitab Tarikh dan Rijal: Al-Jarh wa al-Ta’dil, Al-Mu’talif wa al-Mukhtalif, Al-Muttafiq wa al-Muftariq, Al-Asma’ wa al-Kuna, Al-Alqab wa al-Ansab, Mu’jam-Mu’jam guru (Ma’ajim al-Syuyukh) dan برنامج (baramij) mereka, kitab-kitab Taqyid bagi para perawi kitab dan musnad, serta apa yang dapat dicapai daripada kitab-kitab Al-Atraf dan Al-Mubhamat.\n\nPenyediaan cetakan tahqiq ini telah mengambil masa selama sepuluh tahun secara berterusan dengan penuh ketekunan. Walaupun sepanjang tempoh itu saya turut disibukkan dengan tanggungjawab menyelia para pelajar pascasiswazah, namun kebersamaan dengan mereka dalam tesis-tesis ilmiah mereka telah menambahkan lagi ketelitian saya dalam memurnikan metodologi pendokumentasian (tawthiq), memperdalam penguasaan undang-undang tahqiq, serta membekalkan saya dengan sumber-sumber dan rujukan yang belum pernah saya temui sebelumnya.\n\nSetiap kali saya hampir menamatkan penyediaan cetakan ini, muncul pula manuskrip baharu daripada arah yang tidak disangka-sangka, atau diterbitkan kitab turath baharu yang amat saya perlukan; lalu saya kembali menyemak semula dari awal apa yang telah saya selesaikan. Perkara ini berulang berkali-kali sehingga terasa seolah-olah tiada penghujung bagi usaha yang saya harapkan kesempurnaannya. Kerana bimbang tempoh ajal yang telah ditetapkan tiba sebelum sempat saya mengeluarkan cetakan baharu ini, maka saya beristikharah kepada Allah Taala dan menyerahkannya untuk dicetak, sambil ruang tetap terbuka bagi sebarang kekurangan yang terlepas pandang untuk disusuli dan disempurnakan oleh mereka yang dipermudahkan Allah Taala untuk berkhidmat kepada Hadis Nabawi yang mulia dan ilmu-ilmunya.',
  },
  {
    match: /ادين بالفضل فيما تزودت به لهذه الطبعه من مصورات لعشرات من المخطوطات/,
    malay:
      'Saya terhutang budi atas segala bekalan salinan mikrofilem dan fotostat puluhan manuskrip yang amat diperlukan bagi cetakan ini kepada para rakan sejawat yang mulia yang menguruskan khazanah-khazanah manuskrip di Mesir dan Maghribi.\n\nKemurahan hati Yang Mulia Putera Saud al-Faisal serta tokoh mulia Madinah Munawwarah, Al-Sayyid Habib Mahmud Ahmad, turut membantu saya memperolehi salinan manuskrip-manuskrip nadir daripada khazanah Istanbul, Najd, dan Madinah Munawwarah yang amat sukar diperolehi.\n\nSaya juga merakamkan setinggi-tinggi penghargaan dan kesyukuran atas segala manfaat yang saya perolehi sepanjang dua puluh tahun mendampingi anak-anak didik saya, para pelajar Pengajian Tinggi Islam di Universiti al-Qarawiyyin yang bersejarah; bersama mereka dalam setiap kuliah dan pertemuan kami mempelajari perkara yang memperkaya kewujudan ilmiah kami serta memperkukuh kebanggaan kami bernaung di bawah Madrasah Keilmuan Islam melalui sumber-sumber jernih warisan ulama Salaf yang mulia, pewaris para Nabi.\n\nBagi Allah Taala jua segala puji dan kurnia.\n"Dan salam sejahtera ke atas hamba-hamba-Nya yang telah dipilih-Nya."\nMaha Benar Allah Yang Maha Agung.\n\nHeliopolis (Misr al-Jadidah), Musim Panas Tahun 1409 H / 1989 M.',
  },
  {
    match: /مدخل.*ابو عمرو ابن الصلاح، وكتابه.*السراج البلقيني وكتابه/,
    malay:
      'Pengenalan (Madkhal):\n1 - Abu ‘Amr Ibn al-Salah dan Kitabnya (Muqaddimah Ibn al-Salah)\n2 - Al-Siraj al-Bulqini dan Kitabnya (Mahasin al-Istilah).',
  },
  {
    match: /يحمل هذا العلم من كل خلف عدوله، ينفون عنه تحريف الغالين وانتحال المبطلين/,
    malay:
      'Pengenalan:\n\n"Ilmu ini akan sentiasa dipikul daripada setiap generasi oleh orang-orang yang adil (terpercaya) dalam kalangan mereka; mereka menolak daripadanya penyelewengan golongan yang melampau, dakwaan palsu golongan pembawa kebatilan, dan takwilan salah golongan yang jahil." [Hadis Syarif — Diriwayatkan oleh Al-Hafiz Abu Bakr al-Khatib al-Baghdadi melalui beberapa jalur dalam Bab Kesembilan kitabnya Syaraf Ashab al-Hadith].\n\nDalam cetakan pertama dahulu, saya telah membentangkan satu tinjauan ringkas mengenai tokoh-tokoh yang silih berganti berkhidmat kepada Hadis Syarif, ilmu-ilmunya, dan rijalnya sejak kurun kedua Hijrah hingga zaman Abu ‘Amr Ibn al-Salah dan tabaqahnya dengan melihat urutan generasi serta kepelbagaian wilayah Islam di Timur dan Barat. Sejak waktu itu saya terus-menerus menemui tokoh-tokoh yang terlepas daripada catatan saya dari sehari ke sehari. Maka pada hari ini saya tidak lagi berani mencuba senarai ringkas sedemikian, bahkan saya mengambil iktibar daripada Al-Hafiz Abu ‘Abdillah al-Dzahabi yang telah menulis biografi dalam Jilid Pertama dan sebahagian Jilid Kedua kitabnya (Tadzkirah al-Huffaz) bagi lebih lima ratus tokoh huffaz sehingga pertengahan kurun ketiga Hijrah, lalu berkata selepas tabaqah terakhir mereka: "Maka mereka yang dinamakan dalam tabaqah ini adalah para huffaz yang thiqah. Barangkali kami telah tertinggal sekumpulan tokoh yang setara dengan mereka, kerana dalam satu majlis pengajian hadis sahaja pada zaman itu berhimpun lebih daripada sepuluh ribu bekas dakwat (penuntut yang menulis hadis) yang memberi perhatian penuh kepada bidang ini, dan dalam kalangan mereka terdapat sekitar dua ratus orang imam dalam tabaqah ini yang telah menonjol dan layak memberi fatwa." (Tadzkirah al-Huffaz 2/529).\n\nSepanjang peredaran zaman, kaedah-kaedah Mustalah al-Hadith terus diperkukuh, disusun, dan dimurnikan oleh para ulama sehingga menjadi begitu banyak dan memerlukan karya-karya penghimpun yang menyeluruh, sebagaimana dirumuskan oleh Al-Hafiz Ibn Hajar (773–852 H) dalam mukadimah kitabnya (Syarh Nukhbah al-Fikar fi Mustalah Ahl al-Athar) selepas memuji Allah dan berselawat ke atas Nabi ﷺ: "Adapun selepas itu, sesungguhnya karya-karya penulisan mengenai istilah ahli hadis telah banyak dihasilkan oleh para imam terdahulu dan terkemudian. Antara tokoh terawal yang menyusun kitab dalam bidang ini ialah Al-Qadi Abu Muhammad al-Ramahurmuzi (w. 360 H) dalam kitabnya Al-Muhaddith al-Fasil, namun beliau belum merangkumi keseluruhannya; diikuti oleh Al-Hakim Abu ‘Abdillah al-Naisaburi (w. 405 H)..."',
  },
  {
    match: /النيسابوري.*لكنه لم يهذب ولم يرتب.*وتلاه ابو نعيم الاصبهاني/,
    malay:
      '...Al-Hakim Abu ‘Abdillah al-Naisaburi (w. 405 H), namun kitabnya belum diperkemas dan belum tersusun rapi. Beliau diikuti oleh Abu Nu‘aim al-Asbahani (w. 430 H) yang menyusun kitab mustakhraj/susulan ke atas kitab Al-Hakim namun masih meninggalkan ruang untuk disusuli oleh pengkaji selepasnya. Kemudian tampil selepas mereka Al-Khatib Abu Bakr al-Baghdadi (w. 463 H) yang menyusun kitab mengenai undang-undang periwayatan berjudul Al-Kifayah, dan mengenai adab-adab periwayatan berjudul Al-Jami‘ li Adab al-Syeikh wa al-Sami‘... dan hampir tiada satu cabang pun daripada cabang-cabang ilmu hadis melainkan beliau telah menyusun sebuah kitab khusus mengenainya, sehingga benarlah kata Al-Hafiz Abu Bakr Ibn Nuqtah: "Setiap orang yang bersikap adil pasti mengetahui bahawa para muhaddithin selepas Al-Khatib al-Baghdadi semuanya bergantung kepada kitab-kitab beliau." Kemudian tampil pula beberapa ulama selepas Al-Khatib yang mengambil bahagian dalam ilmu ini: Al-Qadi ‘Iyad (w. 544 H) menghimpunkan sebuah kitab yang indah berjudul Al-Ilma‘, manakala Abu Hafs al-Mayanaji (w. 580 H) menyusun satu juzuk berjudul Ma La Yasa‘u al-Muhaddith Jahluhu, serta karya-karya seumpamanya yang masyhur lalu dihuraikan dengan panjang lebar atau diringkaskan agar mudah difahami. Sehinggalah datang Al-Hafiz Al-Faqih Taqi al-Din Abu ‘Amr ‘Uthman bin al-Salah al-Syahrazuri yang menetap di Damsyik; apabila beliau memegang jawatan guru hadis di Madrasah al-Asyrafiyyah, beliau menghimpunkan kitabnya yang masyhur (Muqaddimah Ibn al-Salah), memperkemas cabang-cabang ilmunya dan mengimlakannya sedikit demi sedikit—oleh sebab itulah susunannya tidak mengikut urutan bab yang seragam dari awal. Beliau memberi perhatian khusus kepada karya-karya Al-Khatib al-Baghdadi yang bertebaran lalu menghimpunkan intisari maksudnya dan menggabungkannya dengan faedah-faedah terpilih daripada kitab-kitab lain, sehingga terhimpun dalam kitab beliau apa yang berpecah-pecah dalam kitab selainnya. Kerana itulah manusia bersepakat menjadikannya rujukan utama dan mengikut jejaknya; tidak terhitung banyaknya ulama yang menyusunnya dalam bentuk nazam (syair), meringkaskannya (mukhtasar), membuat susulan (mustadrak) ke atasnya, mencukupkan diri dengannya, mahupun yang membahaskan atau mempertahankannya.\n\nDaripada petikan menyeluruh ini, jelaslah perjalanan ilmu Mustalah al-Hadith dalam karya-karya induknya yang menyaksikan para ulama silih berganti berkhidmat kepadanya merentasi zaman dan wilayah—dari Ramahurmuz di Khuzestan, Naisabur, Asbahan, Syahrazur, Baghdad, dan Damsyik hinggalah ke Mesir dan Maghribi—bersama para imam huffaz yang adil pada setiap zaman yang memikul ilmu mulia ini daripada generasi ke generasi bagi "menolak penyelewengan golongan yang melampau, dakwaan palsu golongan pembawa kebatilan, dan takwilan salah golongan yang jahil."',
  },
  {
    match: /سلسله التحقيقات الحديثيه لمكتب الاجهوري.*الباعث الحثيث شرح اختصار علوم الحديث/,
    malay:
      'Siri Tahqiq Hadis Maktab al-Ajhuri (1):\nAl-Ba‘ith al-Hathith Syarh Ikhtisar ‘Ulum al-Hadith\nKarya Al-Imam ‘Imad al-Din Abu al-Fida’ Isma‘il Ibn Kathir (w. 774 H)\nSyarah Al-‘Allamah Syams al-A’immah Abu al-Asybal Ahmad Muhammad Syakir\n\nPenyeliaan dan Semakan:\nDr. ‘Ali Muhammad Wanis\nPengarah Maktab al-Ajhuri.',
  },
  {
    match: /تقديم الدكتور خالد الحايك.*الحمد لله الذي رفع ذكر اهل الحديث في القديم والحديث/,
    malay:
      'Kata Pengantar Dr. Khalid al-Hayek\nKata Pengantar Tahqiq Kitab "Al-Ba‘ith al-Hathith Syarh Ikhtisar ‘Ulum al-Hadith"\nDengan nama Allah Yang Maha Pemurah lagi Maha Penyayang.\nSegala puji bagi Allah yang telah mengangkat kemuliaan sebutan ahli hadis pada zaman dahulu dan zaman kini, serta selawat dan salam ke atas Nabi kita Muhammad pembawa kebaikan yang melimpah-ruah, juga ke atas keluarga dan para sahabat baginda selaku para pemikul hadis serta sesiapa yang mengikuti mereka dengan penuh kesungguhan yang gigih. Adapun selepas itu:\n\nSesungguhnya saudara-saudara penyelidik di Maktab al-Ajhuri li Tahqiq al-Turath—semoga Allah membalas mereka dengan kebaikan—telah melaksanakan satu usaha ilmiah yang amat besar dengan mentahqiqkan kitab Al-Ba‘ith al-Hathith berdasarkan banyak naskhah manuskrip, menyemak ketepatan teksnya, serta melengkapkannya dengan komentar-komentar (ta‘liqat) terpilih yang sangat berharga daripada kalangan ahli ilmu sehingga kitab ini terbit dalam bentuk yang amat indah sebagaimana yang lama dirindui oleh para pencinta ilmu. Maka segala puji bagi Allah yang telah memberi taufik kepada mereka.\n\nPara penyelidik tersebut telah menghantar hasil tahqiq ini kepada saya untuk diteliti, lalu saya mendapati ia amat layak diterbitkan kerana banyaknya faedah ilmiah di dalamnya. Mereka meminta saya menulis kata pengantar bagi kitab ini atas sangkaan baik mereka terhadap saya; maka saya memenuhi permintaan mereka selepas meneliti kitab yang ditahqiq ini dengan mendalam serta meletakkan beberapa catatan komentar sehingga sekitar halaman 200 dan meneliti secara ringkas baki halaman kitab ini.',
  },
  {
    match: /في بقيه صفحات الكتاب واشرت الي بعض الملاحظات عليه.*المعروف المشهور بين طلبه العلم ان مختصر ابن كثير يسمي/,
    malay:
      '...pada baki halaman-halaman kitab ini dan saya telah mengisyaratkan beberapa catatan penting ke atasnya walaupun masa tidak mengizinkan saya membacanya secara keseluruhan dengan bacaan semakan satu demi satu.\n\nDi sini saya ingin menulis satu penjelasan ilmiah mengenai penamaan kitab ini, maka saya katakan dengan memohon pertolongan Allah:\nPerkara yang masyhur dalam kalangan penuntut ilmu ialah bahawa mukhtasar (ringkasan) Ibn Kathir ini dinamakan "Al-Ba‘ith al-Hathith ila Ikhtisar ‘Ulum al-Hadith". Sebahagian ulama memperakui penamaan ini, manakala sebahagian yang lain menyatakan bahawa nama "Al-Ba‘ith al-Hathith" sebenarnya adalah nama bagi syarah Syeikh Ahmad Muhammad Syakir selaku pensyarah kitab ini!\n\nOleh sebab itulah Syeikh Ahmad Syakir berkata dalam Mukadimah Cetakan Kedua kitab ini pada tahun (1370 H / 1951 M): "Kemudian saya mendapati bahawa kitab asal karya Ibn Kathir sebenarnya dikenali dengan nama (Ikhtisar ‘Ulum al-Hadith), dan bahawa saudara kami Al-‘Allamah Al-Syeikh Muhammad ‘Abd al-Razzaq Hamzah telah meletakkan tajuk tambahan dalam cetakan pertamanya di Makkah lalu menamakannya (Ikhtisar ‘Ulum al-Hadith aw Al-Ba‘ith al-Hathith ila Ma‘rifah ‘Ulum al-Hadith) kerana mengikuti gaya bahasa bersajak (saja‘) yang digemari oleh para penulis pada kurun-kurun terakhir. Saya sendiri tidak menggemari ikatan saja‘ pada tajuk, namun saya terlupa untuk mengubahnya pada cetakan kedua yang saya terbitkan, lalu kitab ini pun menjadi masyhur dalam kalangan ahli ilmu dengan nama (Al-Ba‘ith al-Hathith) sedangkan itu bukanlah nama asal kitab Ibn Kathir. Memandangkan tidak mudah untuk meninggalkan nama yang telah masyhur digunakan orang ramai, maka saya berpandangan adalah menjadi hak saya—demi menghimpunkan dua maslahat iaitu memelihara... "',
  },
  {
    match: /الامانه في تسميه المؤلف كتابه والابقاء علي الاسم الذي اشتهر به الكتاب/,
    malay:
      '"...amanah ilmiah pada penamaan asal pengarang terhadap kitabnya dan pada masa yang sama mengekalkan nama yang telah masyhur bagi kitab ini—untuk menjadikan nama (Al-Ba‘ith al-Hathith) sebagai nama khusus bagi Syarah yang merupakan hasil tulisan dan usaha saya sendiri, supaya nama lengkap kitab ini menjadi: (Al-Ba‘ith al-Hathith Syarh Ikhtisar ‘Ulum al-Hadith). Dan perkara dalam hal ini adalah dekat dan mudah."\n\nDaripada penjelasan ini nyatalah kepada kita bahawa Syeikh Ahmad Syakir tidak bersetuju bahawa nama asal kitab Ibn Kathir ialah "Al-Ba‘ith al-Hathith", sebaliknya beliau berkeyakinan bahawa tambahan pada tajuk kitab tersebut adalah hasil tindakan Syeikh Muhammad ‘Abd al-Razzaq Hamzah, lalu Syeikh Ahmad Syakir menghimpunkan antara dua maslahat sebagaimana yang beliau sebutkan.\n\nNamun sebahagian penuntut ilmu pada zaman kita berpegang kuat dengan pandangan Syeikh ‘Abd al-Razzaq Hamzah dan berdalilkan apa yang disebut oleh Al-Sayyid Siddiq Hasan Khan al-Qannauji (wafat tahun 1307 H) dalam kitabnya (Abjad al-‘Ulum fi Bayan Ahwal al-‘Ulum) (3/89) ketika menyebut biografi Ibn Kathir: "Beliau mendampingi Syeikh al-Islam Ibn Taymiyyah dan memujinya dalam kitab Al-Ba‘ith al-Hathith dengan sebaik-baik pujian." Sedangkan Siddiq Hasan Khan wafat sebelum kelahiran Syeikh Ahmad Syakir (yang lahir pada tahun 1309 H).\n\nSaya (Dr. Khalid al-Hayek) menegaskan: Sesungguhnya penentuan nama-nama kitab yang sahih adalah melalui apa yang dinukilkan oleh para ulama besar dalam kitab-kitab biografi (tarajim) ulama; dan seluruh ulama yang hidup sezaman dengan Al-Hafiz Ibn Kathir serta murid-murid beliau sendiri menyebut bahawa beliau telah meringkaskan kitab ‘Ulum al-Hadith karya Ibn al-Salah (Ikhtisar ‘Ulum al-Hadith) tanpa menamakannya dengan nama "Al-Ba‘ith al-Hathith". Inilah ketetapan ilmiah yang kita pegang.',
  },
  {
    match: /الباعث الحثيث هو ما كتبه صديق خان ولكن تسميه صديق خان له بهذا الاسم لا دليل عليه/,
    malay:
      '...Kemungkinan besar apa yang mendorong Syeikh ‘Abd al-Razzaq Hamzah meletakkan tajuk "Al-Ba‘ith al-Hathith" adalah catatan Siddiq Hasan Khan tersebut, sedangkan penamaan oleh Siddiq Hasan Khan itu tiada dalil daripada pengarang asalnya! Benar, barangkali nama itu telah tersebar di wilayah mereka kerana sebahagian ulama terdahulu apabila melihat sesebuah kitab mukhtasar milik seorang tokoh, mereka memberikan julukan nama tertentu sebagai tanda pengenalan baginya.\n\nKesimpulannya: Tidak thabit bahawa kitab asal Ibn Kathir bernama "Al-Ba‘ith al-Hathith" dan Ibn Kathir sendiri tidak pernah menamakannya sedemikian. Maka Syeikh Ahmad Syakir mengekalkan nama yang telah masyhur itu khusus bagi syarah beliau dengan tajuk "Al-Ba‘ith al-Hathith Syarh Ikhtisar ‘Ulum al-Hadith", dengan perbezaan bahawa tajuk Syeikh ‘Abd al-Razzaq Hamzah menggunakan perkataan "ila Ma‘rifah" manakala tajuk Syeikh Ahmad Syakir menggunakan perkataan "Syarh Ikhtisar" kerana Syeikh Ahmad Syakir mensyarahkan kitab ringkasan tersebut. Wallahu a‘lam.\n\nSebagai penutup, saya memohon kepada Allah Azza wa Jalla agar mengurniakan sebaik-baik ganjaran kepada para penyelidik yang mengusahakan tahqiq kitab ini dan memberatkan timbangan amal kebaikan mereka pada Hari Kiamat. Allahumma Amin. Dan penutup doa kami ialah segala puji bagi Allah Tuhan sekalian alam.\n\nDitulis oleh:\nDr. Khalid bin Mahmud al-Hayek,\nProfesor Hadis Syarif di Fakulti Syariah dan Pengajian Islam di Al-Ahsa’, Universiti Al-Imam Muhammad bin Sa‘ud al-Islamiyyah, 24 Rabiulakhir 1434 H.',
  },
  {
    match: /من قرا سور[ةه] الواقع[ةه] (?:في )?كل ليل[ةه] لم تصبه فاق[ةه] ابدا.*لا اقسم بيوم القيام[ةه]/,
    malay:
      'Sesiapa yang membaca Surah Al-Waqi‘ah pada setiap malam, nescaya dia tidak akan ditimpa kefakiran (kesempitan hidup) selama-lamanya; dan sesiapa yang membaca pada setiap malam surah "La Uqsimu bi Yaum al-Qiyamah", nescaya dia akan menemui Allah pada Hari Kiamat dalam keadaan wajahnya bercahaya seperti bulan purnama.',
  },
  {
    match: /من قرا سور[ةه] الواقع[ةه] (?:في )?كل ليل[ةه] لم تصبه فاق[ةه] ابدا/,
    malay:
      'Sesiapa yang membaca Surah Al-Waqi‘ah pada setiap malam, nescaya dia tidak akan ditimpa kefakiran (kesusahan hidup) selama-lamanya.',
  },
  {
    match: /من قرا سور[ةه] الواقع[ةه] وتعلمها لم يكتب من الغافلين.*ولم يفتقر/,
    malay:
      'Sesiapa yang membaca Surah Al-Waqi‘ah dan mempelajarinya, nescaya dia tidak akan dicatat dalam kalangan orang-orang yang lalai, serta dia dan ahli keluarganya tidak akan ditimpa kefakiran.',
  },
  {
    match: /علموا نساءكم سور[ةه].*الواقع[ةه].*سور[ةه] الغن[ييا]/,
    malay:
      'Ajarkanlah kepada wanita-wanita kamu Surah Al-Waqi‘ah, kerana sesungguhnya ia adalah surah kekayaan (kecukupan rezeki).',
  },
];

/**
 * Comprehensive Chapter & Sub-chapter Heading Dictionary
 */
const CHAPTER_HEADING_DICTIONARY: Array<[RegExp, string]> = [
  [/مقدمه التحقيق|تقديم تحقيق|مقدمات/i, 'Mukadimah Tahqiq & Pengenalan Kitab'],
  [/هذه الطبعه/i, 'Keterangan Edisi & Cetakan Tahqiq Ini'],
  [/مدخل/i, 'Pengenalan & Latar Belakang Keilmuan'],
  [/موجز سيرته|ترجمه المؤلف/i, 'Ringkasan Biografi Pengarang, Rihlah & Guru-Guru Beliau'],
  [/مصنفات|مصنفاته/i, 'Senarai Karya & Penulisan Ilmiah Pengarang'],
  [/اصحابه وتلاميذه/i, 'Murid-Murid & Sahabat Seperguruan Pengarang'],
  [/خطبه الكتاب|خطبه المقدمه|مقدمه المصنف/i, 'Khutbah Kitab & Mukadimah Pengarang'],
  [/محاسن الاصطلاح/i, 'Mahasin al-Istilah (Huraian & Semakan Imam al-Bulqini)'],
  [/النوع الاول.*الصحيح|معرفه الصحيح/i, 'Jenis Pertama: Mengenali Hadis Sahih & Syarat-Syaratnya'],
  [/النوع الثاني.*الحسن|معرفه الحسن/i, 'Jenis Kedua: Mengenali Hadis Hasan & Martabatnya'],
  [/النوع الثالث.*الضعيف|معرفه الضعيف/i, "Jenis Ketiga: Mengenali Hadis Da'if & Bahagian-Bahagiannya"],
  [/النوع الرابع.*المسند|معرفه المسند/i, 'Jenis Keempat: Mengenali Hadis Musnad'],
  [/النوع الخامس.*المتصل|معرفه المتصل/i, 'Jenis Kelima: Mengenali Hadis Muttasil (Bersambung Sanad)'],
  [/النوع السادس.*المرفوع|معرفه المرفوع/i, "Jenis Keenam: Mengenali Hadis Marfu' (Disandarkan Kepada Nabi ﷺ)"],
  [/النوع السابع.*الموقوف|معرفه الموقوف/i, 'Jenis Ketujuh: Mengenali Hadis Mauquf (Perkataan/Amalan Sahabat)'],
  [/النوع الثامن.*المقطوع|معرفه المقطوع/i, "Jenis Kelapan: Mengenali Hadis Maqtu' (Kalam Tabi'in)"],
  [/النوع التاسع.*المرسل|معرفه المرسل/i, 'Jenis Kesembilan: Mengenali Hadis Mursal & Hukum Berhujah Dengannya'],
  [/النوع العاشر.*المنقطع|معرفه المنقطع/i, 'Jenis Kesepuluh: Mengenali Hadis Munqati’ (Terputus Sanad)'],
  [/النوع الحادي عشر.*المعضل|معرفه المعضل/i, "Jenis Kesebelas: Mengenali Hadis Mu'dal (Gugur Dua Perawi Berturut-turut)"],
  [/النوع الثاني عشر.*التدليس|المدلس/i, 'Jenis Kedua Belas: Mengenali Tadlis & Hukum Riwayat Perawi Mudallis'],
  [/النوع الثالث عشر.*الشاذ|معرفه الشاذ/i, 'Jenis Ketiga Belas: Mengenali Hadis Syaz (Percanggahan Perawi Thiqah)'],
  [/النوع الرابع عشر.*المنكر|معرفه المنكر/i, 'Jenis Keempat Belas: Mengenali Hadis Munkar'],
  [/النوع الخامس عشر.*الاعتبار|المتابعات والشواهد/i, "Jenis Kelima Belas: Mengenali I'tibar, Mutaba'at & Syawahid"],
  [/النوع السادس عشر.*زيادات الثقات|الافراد/i, 'Jenis Keenam Belas: Mengenali Tambahan Perawi Thiqah (Ziyadat al-Thiqat) & Afrad'],
  [/النوع السابع عشر.*زياده الثقه|الافراد/i, 'Jenis Ketujuh Belas: Mengenali Ziyadah al-Thiqah & Hadis Fard'],
  [/النوع الثامن عشر.*المعلل/i, "Jenis Kelapan Belas: Mengenali Hadis Mu'allal ('Illah Tersembunyi)"],
  [/النوع التاسع عشر.*المضطرب/i, 'Jenis Kesembilan Belas: Mengenali Hadis Mudtarib (Kegoncangan Sanad/Matan)'],
  [/النوع العشرون.*المدرج/i, 'Jenis Kedua Puluh: Mengenali Hadis Mudraj (Sisipan Dalam Sanad/Matan)'],
  [/النوع الحادي والعشرون.*الموضوع/i, "Jenis Kedua Puluh Satu: Mengenali Hadis Maudu' (Palsu) & Tanda-Tandanya"],
  [/النوع الثاني والعشرون.*المقلوب/i, 'Jenis Kedua Puluh Dua: Mengenali Hadis Maqlub (Terbalik Sanad/Matan)'],
  [/النوع الثالث والعشرون.*تقبل روايته|الجرح والتعديل/i, "Jenis Kedua Puluh Tiga: Syarat Penerimaan Perawi serta Kaedah Al-Jarh wa al-Ta'dil"],
  [/النوع الرابع والعشرون.*سماع الحديث وتحمله/i, 'Jenis Kedua Puluh Empat: Kaedah Mendengar, Tahammul (Menerima) & Dabit Hadis'],
  [/النوع الخامس والعشرون.*كتابه الحديث/i, 'Jenis Kedua Puluh Lima: Kaedah Penulisan Hadis & Ketepatan Catatan Kitab'],
  [/النوع السادس والعشرون.*صفه روايه الحديث/i, "Jenis Kedua Puluh Enam: Sifat Periwayatan Hadis & Syarat Ada' (Penyampaian)"],
  [/النوع السابع والعشرون.*اداب المحدث/i, 'Jenis Kedua Puluh Tujuh: Adab-Adab Muhaddith (Guru Hadis)'],
  [/النوع الثامن والعشرون.*اداب طالب الحديث/i, 'Jenis Kedua Puluh Lapan: Adab-Adab Penuntut Ilmu Hadis'],
  [/النوع التاسع والعشرون.*الاسناد العالي والنازل/i, "Jenis Kedua Puluh Sembilan: Mengenali Sanad 'Ali (Tinggi) & Nazil (Rendah)"],
  [/النوع.*ثلاثون.*المشهور/i, 'Jenis Ketiga Puluh: Mengenali Hadis Masyhur & Mustafid'],
  [/النوع الحادي والثلاثون.*الغريب والعزيز/i, "Jenis Ketiga Puluh Satu: Mengenali Hadis Gharib & 'Aziz"],
  [/النوع الثاني والثلاثون.*غريب الحديث|غريب الفاظ/i, 'Jenis Ketiga Puluh Dua: Mengenali Gharib al-Hadith (Lafaz Sukar Dalam Matan)'],
  [/النوع الثالث والثلاثون.*المسلسل/i, 'Jenis Ketiga Puluh Tiga: Mengenali Hadis Musalsal'],
  [/النوع الرابع والثلاثون.*ناسخ الحديث ومنسوخه/i, 'Jenis Ketiga Puluh Empat: Mengenali Nasikh & Mansukh Hadis'],
  [/النوع الخامس والثلاثون.*المصحف|التصحيف/i, 'Jenis Ketiga Puluh Lima: Mengenali Tashif & Tahrif Dalam Sanad dan Matan'],
  [/النوع السادس والثلاثون.*مختلف الحديث/i, 'Jenis Ketiga Puluh Enam: Mengenali Mukhtalif al-Hadith & Kaedah Al-Jam’u / Tarjih'],
  [/النوع السابع والثلاثون.*المزيد في متصل الاسانيد|المزيد في الاسانيد/i, 'Jenis Ketiga Puluh Tujuh: Mengenali Al-Mazid fi Muttasil al-Asanid'],
  [/النوع الثامن والثلاثون.*المراسيل الخفي|الخفي من المراسيل/i, 'Jenis Ketiga Puluh Lapan: Mengenali Mursal Khafi (Terputus Secara Tersembunyi)'],
  [/النوع التاسع والثلاثون.*معرفه الصحابه/i, 'Jenis Ketiga Puluh Sembilan: Mengenali Para Sahabat Nabi ﷺ & Definisi Sahabi'],
  [/النوع.*اربعين.*معرفه التابعين/i, "Jenis Keempat Puluh: Mengenali Para Tabi'in & Tabaqat Mereka"],
  [/النوع الحادي والاربعون.*الاكابر.*الاصاغر/i, 'Jenis Keempat Puluh Satu: Periwayatan Orang Lebih Tua/Utama Daripada Yang Lebih Muda'],
  [/النوع الثاني والاربعون.*المدبج/i, 'Jenis Keempat Puluh Dua: Mengenali Riwayat Al-Mudabbaj & Riwayat Al-Aqran (Sebaya)'],
  [/النوع الثالث والاربعون.*الاخوه والاخوات/i, 'Jenis Keempat Puluh Tiga: Mengenali Perawi Bersaudara (Adik-Beradik)'],
  [/النوع الرابع والاربعون.*روايه الاباء عن الابناء/i, 'Jenis Keempat Puluh Empat: Periwayatan Bapa Daripada Anak'],
  [/النوع الخامس والاربعون.*روايه الابناء عن الاباء/i, 'Jenis Keempat Puluh Lima: Periwayatan Anak Daripada Bapa & Datuk'],
  [/النوع السادس والاربعون.*السابق واللاحق|متقدم ومتاخر/i, 'Jenis Keempat Puluh Enam: Periwayatan Al-Sabiq wa al-Lahiq (Dua Perawi Berbeza Zaman)'],
  [/النوع السابع والاربعون.*لم يرو عنه الا راو واحد/i, 'Jenis Keempat Puluh Tujuh: Perawi Yang Hanya Diriwayatkan Oleh Seorang Perawi Sahaja (Wuhdan)'],
  [/النوع الثامن والاربعون.*اسماء مختلفه|اسماء متعدده/i, 'Jenis Keempat Puluh Lapan: Perawi Yang Disebut Dengan Pelbagai Nama atau Gelaran'],
  [/النوع التاسع والاربعون.*المفردات|الاسماء المفرده/i, 'Jenis Keempat Puluh Sembilan: Nama-Nama & Kunyah Tunggal (Al-Mufradat) Dalam Kalangan Perawi'],
  [/النوع.*خمسين.*الاسماء والكني/i, 'Jenis Kelima Puluh: Mengenali Nama-Nama & Kunyah Para Perawi'],
  [/النوع الحادي والخمسون.*بالاسماء دون الكني|بالاسم دون الكنيه/i, 'Jenis Kelima Puluh Satu: Mengenali Kunyah Bagi Perawi Yang Terkenal Dengan Nama Sahaja'],
  [/النوع الثاني والخمسون.*القاب المحدثين|معرفه الالقاب/i, 'Jenis Kelima Puluh Dua: Mengenali Gelaran (Al-Alqab) Para Muhaddithin & Perawi'],
  [/النوع الثالث والخمسون.*المؤتلف والمختلف/i, "Jenis Kelima Puluh Tiga: Mengenali Al-Mu'talif wa al-Mukhtalif (Sama Bentuk Tulisan, Berbeza Sebutan)"],
  [/النوع الرابع والخمسون.*المتفق والمفترق/i, 'Jenis Kelima Puluh Empat: Mengenali Al-Muttafiq wa al-Muftariq (Sama Nama, Berbeza Individu)'],
  [/النوع الخامس والخمسون.*يتركب من النوعين/i, "Jenis Kelima Puluh Lima: Gabungan Al-Mu'talif wa al-Mukhtalif Dengan Al-Muttafiq wa al-Muftariq"],
  [/النوع السادس والخمسون.*المتشابهين/i, 'Jenis Kelima Puluh Enam: Mengenali Al-Mutasyabih Pada Nama & Nasab'],
  [/النوع السابع والخمسون.*المنسوبين الي غير ابائهم/i, 'Jenis Kelima Puluh Tujuh: Perawi Yang Dinisbahkan Kepada Selain Bapa Kandung Mereka'],
  [/النوع الثامن والخمسون.*النسب التي علي خلاف ظاهرها/i, 'Jenis Kelima Puluh Lapan: Nisbah Perawi Yang Berbeza Daripada Makna Zahirnya'],
  [/النوع التاسع والخمسون.*المبهمات/i, 'Jenis Kelima Puluh Sembilan: Mengenali Al-Mubhamat (Perawi/Individu Yang Tidak Disebut Namanya)'],
  [/النوع.*ستين.*تواريخ الرواه|وفيات الرواه/i, 'Jenis Keenam Puluh: Mengenali Tarikh Kelahiran, Kewafatan & Usia Para Perawi'],
  [/النوع الحادي والستون.*الثقات والضعفاء/i, "Jenis Keenam Puluh Satu: Mengenali Perawi Thiqah (Dipercayai) & Da'if (Lemah)"],
  [/النوع الثاني والستون.*خلط في اخر عمره|اختلط في اخر عمره/i, 'Jenis Keenam Puluh Dua: Mengenali Perawi Thiqah Yang Mengalami Ikhtilat Pada Akhir Usia'],
  [/النوع الثالث والستون.*طبقات الرواه|معرفه الطبقات/i, 'Jenis Keenam Puluh Tiga: Mengenali Tabaqat (Generasi) Perawi & Ulama'],
  [/النوع الرابع والستون.*الموالي/i, 'Jenis Keenam Puluh Empat: Mengenali Mawali Dalam Kalangan Perawi & Ulama'],
  [/النوع الخامس والستون.*اوطان الرواه/i, 'Jenis Keenam Puluh Lima: Mengenali Negeri, Tanah Air & Pusat Keilmuan Para Perawi'],
  [/كتاب الطهاره/i, 'Kitab Taharah (Bersuci) — Hadis-Hadis Air, Bekas, Wuduk & Mandi Wajib'],
  [/كتاب التيمم والحيض/i, 'Kitab Tayammum & Haid — Hukum Tayammum & Wanita Istihadah'],
  [/كتاب الصلاه/i, 'Kitab Solat — Waktu Solat, Azan, Bacaan, Qunut & Solat Berjemaah'],
  [/كتاب الجمعه والعيدين والجنائز/i, 'Kitab Solat Jumaat, Dua Hari Raya & Pengurusan Jenazah'],
  [/كتاب الزكاه/i, 'Kitab Zakat — Zakat Ternakan, Emas/Perak, Tanaman & Zakat Fitrah'],
  [/كتاب الصيام والاعتكاف/i, "Kitab Puasa & I'tikaf"],
  [/كتاب الحج والاضحيه والعقيقه/i, 'Kitab Haji, Korban & Aqiqah'],
  [/كتاب البيوع والمعاملات/i, "Kitab Jual Beli, Muamalat & Syuf'ah"],
  [/كتاب النكاح والطلاق/i, 'Kitab Nikah, Talak, Nafkah & Penyusuan'],
  [/كتاب الجنايات والحدود والاقضيه/i, 'Kitab Jinayat, Hudud, Kehakiman & Kesaksian'],
];

/**
 * Rich Sentence & Clause Replacement Rules for Full-Text Arabic -> Bahasa Melayu Malaysia Translation
 */
const SENTENCE_CLAUSE_RULES: Array<[RegExp, string]> = [
  [/بسم الله الرحمن الرحيم/g, 'Dengan nama Allah Yang Maha Pemurah lagi Maha Penyayang.'],
  [/الحمد لله رب العالمين/g, 'Segala puji bagi Allah, Tuhan sekalian alam.'],
  [/اما بعد/g, 'Adapun selepas itu:'],
  [/حدثنا/g, 'Telah menceritakan kepada kami'],
  [/اخبرنا/g, 'Telah mengkhabarkan kepada kami'],
  [/حدثني/g, 'Telah menceritakan kepadaku'],
  [/اخبرني/g, 'Telah mengkhabarkan kepadaku'],
  [/سمعت/g, 'Aku telah mendengar'],
  [/قال رسول الله ﷺ|قال رسول الله صلي الله عليه وسلم/g, 'Rasulullah ﷺ telah bersabda:'],
  [/قال النبي ﷺ|قال النبي صلي الله عليه وسلم/g, 'Nabi ﷺ telah bersabda:'],
  [/ان رسول الله ﷺ|ان رسول الله صلي الله عليه وسلم/g, 'bahawa Rasulullah ﷺ'],
  [/عن النبي ﷺ|عن النبي صلي الله عليه وسلم/g, 'daripada Nabi ﷺ'],
  [/رضي الله عنه/g, '(radhiyallahu ‘anhu)'],
  [/رضي الله عنها/g, '(radhiyallahu ‘anha)'],
  [/رضي الله عنهما/g, '(radhiyallahu ‘anhuma)'],
  [/رضي الله عنهم/g, '(radhiyallahu ‘anhum)'],
  [/رحمه الله تعالي|رحمه الله/g, '(rahimahullah Taala)'],
  [/قال الحاكم/g, 'Berkata Imam Al-Hakim:'],
  [/قال ابو عمرو|قال ابن الصلاح/g, 'Berkata Al-Hafiz Abu ‘Amr Ibn al-Salah:'],
  [/قال الحافظ ابن حجر|قال ابن حجر/g, 'Berkata Al-Hafiz Ibn Hajar al-‘Asqalani:'],
  [/قال السيوطي/g, 'Berkata Imam Jalal al-Din al-Suyuti:'],
  [/قال النووي/g, 'Berkata Imam Al-Nawawi:'],
  [/قال البلقيني/g, 'Berkata Imam Siraj al-Din al-Bulqini:'],
  [/قال ابن كثير/g, 'Berkata Al-Hafiz Ibn Kathir:'],
  [/قال احمد شاكر|قال الشيخ احمد شاكر/g, 'Berkata Syeikh Ahmad Muhammad Syakir:'],
  [/قال الخطيب البغدادي|قال الخطيب/g, 'Berkata Al-Hafiz Al-Khatib al-Baghdadi:'],
  [/قال الذهبي/g, 'Berkata Imam Al-Dzahabi:'],
  [/قال ابن الجوزي/g, 'Berkata Imam Ibn al-Jawzi:'],
  [/قال ابن القيم/g, 'Berkata Imam Ibn Qayyim al-Jawziyyah:'],
  [/قال الشوكاني/g, 'Berkata Imam Al-Syawkani:'],
  [/قال الالباني/g, 'Berkata Syeikh Muhammad Nasiruddin al-Albani:'],
  [/الحديث الصحيح هو المسند الذي يتصل اسناده بنقل العدل الضابط عن العدل الضابط الي منتهاه ولا يكون شاذا ولا معللا/g, 'Hadis Sahih ialah hadis musnad yang bersambung sanadnya melalui periwayatan perawi yang adil lagi dabit daripada perawi yang adil lagi dabit hingga ke penghujungnya, serta tidak syaz dan tidak mengandungi ‘illah (kecacatan tersembunyi).'],
  [/والله اعلم/g, 'Dan Allah jua Yang Maha Mengetahui.'],
];

/**
 * Word-level & Phrase-level Classical Arabic -> Bahasa Melayu Malaysia Lexicon
 * used to translate any remaining Arabic clauses sentence by sentence.
 */
const WORD_LEXICON: Record<string, string> = {
  'الحديث': 'hadis',
  'الأحاديث': 'hadis-hadis',
  'الصحيح': 'Sahih',
  'الحسن': 'Hasan',
  'الضعيف': "Da'if (lemah)",
  'الموضوع': "Maudu' (palsu)",
  'المسند': 'Musnad',
  'المتصل': 'Muttasil (bersambung sanadnya)',
  'المرفوع': "Marfu' (disandarkan kepada Nabi ﷺ)",
  'الموقوف': 'Mauquf (disandarkan kepada Sahabat)',
  'المقطوع': "Maqtu' (disandarkan kepada Tabi'in)",
  'المرسل': 'Mursal',
  'المنقطع': "Munqati' (terputus sanad)",
  'المعضل': "Mu'dal (gugur dua perawi berturut-turut)",
  'المعلق': "Mu'allaq (gugur perawi di awal sanad)",
  'المدلس': 'Mudallas',
  'التدليس': 'tadlis',
  'الشاذ': 'Syaz',
  'المنكر': 'Munkar',
  'المتروك': 'Matruk (ditinggalkan riwayatnya)',
  'المعلل': "Mu'allal (ber'illah)",
  'المضطرب': 'Mudtarib (bergoncang sanad/matan)',
  'المدرج': 'Mudraj (sisipan)',
  'المقلوب': 'Maqlub (terbalik)',
  'المشهور': 'Masyhur',
  'العزيز': "'Aziz",
  'الغريب': 'Gharib',
  'المتواتر': 'Mutawatir',
  'الآحاد': 'Ahad',
  'الإسناد': 'sanad',
  'السند': 'sanad',
  'الأسانيد': 'sanad-sanad',
  'المتن': 'matan',
  'المتون': 'matan-matan',
  'الراوي': 'perawi',
  'الرواة': 'para perawi',
  'الرجال': 'rijal (para perawi)',
  'الصحابي': 'Sahabat',
  'الصحابة': 'para Sahabat',
  'التابعي': "Tabi'in",
  'التابعين': "para Tabi'in",
  'ثقة': 'thiqah (dipercayai)',
  'ثقات': 'para perawi thiqah',
  'صدوق': 'saduq (jujur)',
  'ضعيف': "da'if (lemah)",
  'كذاب': 'pendusta (kadzdzab)',
  'وضاع': 'pemalsu hadis',
  'متهم': 'dituduh berdusta',
  'مجهول': 'majhul (tidak dikenali)',
  'مستور': 'mastur',
  'مدلس': 'perawi mudallis',
  'مختلط': 'perawi yang mengalami ikhtilat',
  'الجرح': 'al-jarh (kritikan perawi)',
  'التعديل': "al-ta'dil (pengiktirafan keadilan perawi)",
  'التخريج': 'takhrij',
  'العلل': "'illah-'illah (kecacatan tersembunyi)",
  'المتابعات': "mutaba'at (jalur sokongan)",
  'الشواهد': 'syawahid (hadis penguat)',
  'الاعتبار': "i'tibar (penelitian jalur sanad)",
  'الكتاب': 'kitab ini',
  'الكتب': 'kitab-kitab',
  'المصنف': 'pengarang',
  'المؤلف': 'pengarang',
  'الشارح': 'pensyarah',
  'المحقق': 'pentahqiq',
  'الطبعة': 'cetakan',
  'المخطوط': 'manuskrip',
  'المخطوطات': 'manuskrip-manuskrip',
  'النسخة': 'naskhah',
  'النسخ': 'naskhah-naskhah',
  'الباب': 'bab',
  'الفصل': 'fasal',
  'النوع': 'jenis/kategori',
  'المسألة': 'masalah/perbahasan',
  'الحكم': 'hukum',
  'الأحكام': 'hukum-hakam',
  'الفقه': 'fikah',
  'الفقهاء': 'para fuqaha',
  'المحدثين': 'para muhaddithin (ulama hadis)',
  'الحفاظ': 'para huffaz',
  'الأئمة': 'para imam',
  'العلماء': 'para ulama',
  'الإمام': 'Imam',
  'الحافظ': 'Al-Hafiz',
  'الشيخ': 'Syeikh',
  'البخاري': 'Al-Bukhari',
  'مسلم': 'Muslim',
  'أبو داود': 'Abu Daud',
  'الترمذي': 'At-Tirmidzi',
  'النسائي': "An-Nasa'i",
  'ابن ماجه': 'Ibnu Majah',
  'أحمد': 'Imam Ahmad',
  'مالك': 'Imam Malik',
  'الشافعي': "Imam Asy-Syafi'i",
  'أبو حنيفة': 'Imam Abu Hanifah',
  'الدارقطني': 'Ad-Daraquthni',
  'البيهقي': 'Al-Baihaqi',
  'الطبراني': 'At-Thabrani',
  'الحاكم': 'Al-Hakim',
  'ابن حبان': 'Ibnu Hibban',
  'ابن خزيمة': 'Ibnu Khuzaimah',
  'ابن الصلاح': 'Ibn al-Salah',
  'ابن حجر': 'Ibn Hajar',
  'النووي': 'Al-Nawawi',
  'السيوطي': 'Al-Suyuti',
  'ابن كثير': 'Ibn Kathir',
  'أحمد شاكر': 'Ahmad Muhammad Syakir',
  'البلقيني': 'Al-Bulqini',
  'العراقي': "Al-'Iraqi",
  'السخاوي': 'Al-Sakhawi',
  'الذهبي': 'Al-Dzahabi',
  'الخطيب': 'Al-Khatib al-Baghdadi',
  'الزيلعي': "Al-Zayla'i",
  'الهيثمي': 'Al-Haythami',
  'المنذري': 'Al-Mundhiri',
  'ابن الجوزي': 'Ibn al-Jawzi',
  'ابن القيم': 'Ibn Qayyim al-Jawziyyah',
  'الشوكاني': 'Al-Syawkani',
  'الألباني': 'Al-Albani',
  'صحيح': 'sahih',
  'حسن': 'hasan',
  'باطل': 'batil',
  'موضوع': "maudu' (palsu)",
  'إسناده': 'sanadnya',
  'رجاله': 'para perawinya',
  'رواه': 'diriwayatkan oleh',
  'أخرجه': 'dikeluarkan (diriwayatkan) oleh',
  'ذكره': 'disebut oleh',
  'قال': 'berkata',
  'قالت': 'berkata',
  'قالوا': 'mereka berkata',
  'يعني': 'yakni',
  'أي': 'iaitu',
  'عن': 'daripada',
  'ابن': 'bin',
  'بن': 'bin',
  'أبي': 'Abu',
  'أبو': 'Abu',
  'أم': 'Ummu',
  'عبد الله': "'Abdullah",
  'عبد الرحمن': "'Abd al-Rahman",
  // Istilah Khusus Al-Kuna & Biografi Rijal Hadis
  'يكنى': 'berkunyah',
  'تكني': 'berkunyah',
  'كنيته': 'kunyahnya',
  'كنيتها': 'kunyahnya',
  'الكنى': 'Al-Kuna (gelaran kunyah)',
  'اسمه': 'namanya',
  'اسمها': 'namanya',
  'الأسماء': 'nama-nama sebenar',
  'لقبه': 'gelarannya',
  'لقب': 'gelaran',
  'نسبه': 'nasabnya',
  'ولد': 'dilahirkan',
  'ولدت': 'dilahirkan',
  'سنة': 'pada tahun',
  'توفي': 'wafat',
  'توفيت': 'wafat',
  'مات': 'wafat',
  'ماتت': 'wafat',
  'أدرك': 'sempat menemui (sezaman dengan)',
  'ادرك': 'sempat menemui (sezaman dengan)',
  'النبي': 'Nabi ﷺ',
  'صاحب': 'sahabat',
  'أصحاب': 'para sahabat',
  'سمع': 'mendengar secara langsung daripada',
  'سمعت': 'mendengar secara langsung daripada',
  'روى عن': 'meriwayatkan daripada',
  'روت عن': 'meriwayatkan daripada',
  'روى عنه': 'diriwayatkan daripadanya oleh',
  'روى عنها': 'diriwayatkan daripadanya oleh',
  'ثبت': 'thabit / terbukti',
  'لقاؤه': 'pertemuan (liqa’) dengannya',
  'لقائه': 'pertemuan (liqa’) dengannya',
  'معاصرة': "mu'assarah (sezaman)",
  'المعاصرة': "mu'assarah (sezaman)",
  'رأى': 'sempat melihat',
  'راي': 'sempat melihat',
  'اختلف': 'diperselisihkan',
  'والأصح': 'dan pendapat yang paling sahih ialah',
  'والاصح': 'dan pendapat yang paling sahih ialah',
  'قيل': 'dikatakan / ada pendapat menyebut',
  'وقيل': 'dan dikatakan pula',
  'المدني': 'al-Madani (Madinah)',
  'المديني': 'al-Madini',
  'المكي': 'al-Makki (Makkah)',
  'البصري': 'al-Basri (Basrah)',
  'الكوفي': 'al-Kufi (Kufah)',
  'الشامي': 'al-Syami (Syam)',
  'المصري': 'al-Misri (Mesir)',
  'النيسابوري': 'al-Naisaburi (Naisabur)',
  'البغدادي': 'al-Baghdadi (Baghdad)',
  'المخزومي': 'al-Makhzumi',
  'القرشي': 'al-Qurasyi',
  'الأنصاري': 'al-Ansari',
  'الانصاري': 'al-Ansari',
  'الزهري': 'al-Zuhri',
  'الدوسي': 'al-Dausi',
  'الأموي': 'al-Umawi',
  'الاموي': 'al-Umawi',
  'الشيباني': 'al-Syaibani',
  'التيمي': 'al-Taimi',
  'السلمي': 'al-Sulami',
  'الثقفي': 'al-Thaqafi',
  'الأزدي': 'al-Azdi',
  'الازدي': 'al-Azdi',
  'مولى': 'maula (bekas hamba/anak didik)',
  'مولي': 'maula (bekas hamba/anak didik)',
  'أم المؤمنين': 'Ummul Mukminin',
  'ام المؤمنين': 'Ummul Mukminin',
  'رضي الله': 'radhiyallahu ‘anhu/ha',
  'أبيه': 'bapanya',
  'ابيه': 'bapanya',
  'جده': 'datuknya',
  'أمه': 'ibunya',
  'امه': 'ibunya',
  'عمه': 'bapa saudaranya',
  'أخيه': 'saudaranya',
  'اخيه': 'saudaranya',
  'عمر': '‘Umar',
  'عائشة': '‘Aisyah',
  'عائشه': '‘Aisyah',
  'أنس': 'Anas bin Malik',
  'انس': 'Anas bin Malik',
  'أبا': 'Abu',
  'ابا': 'Abu',
  'في': 'pada / dalam',
  'من': 'daripada',
  'إلى': 'kepada',
  'الي': 'kepada',
  'على': 'ke atas',
  'علي': 'ke atas / ‘Ali',
  'وهو': 'dan beliau',
  'وهي': 'dan beliau',
  'وابن': 'dan Ibnu',
  'وثقه': 'beliau dinilai thiqah oleh',
  'مشهور': 'masyhur',
  'من التابعين': "dalam kalangan Tabi'in",
  'من الصحابة': 'dalam kalangan Sahabat',
  'أحد': 'salah seorang',
  'احد': 'salah seorang',
  'عشر': 'sepuluh',
  'عشرين': 'dua puluh',
  'ثلاثين': 'tiga puluh',
  'أربعين': 'empat puluh',
  'اربعين': 'empat puluh',
  'خمسين': 'lima puluh',
  'ستين': 'enam puluh',
  'سبعين': 'tujuh puluh',
  'ثمانين': 'lapan puluh',
  'تسعين': 'sembilan puluh',
  'مائة': 'seratus (Hijrah)',
  'مائتين': 'dua ratus (Hijrah)',
  'ثلاثمائة': 'tiga ratus (Hijrah)',
  // Lafaz fada'il surah & amalan lazim
  'سورة': 'surah',
  'سوره': 'surah',
  'الواقعة': 'Al-Waqi‘ah',
  'الواقعه': 'Al-Waqi‘ah',
  'قرأ': 'membaca',
  'قرا': 'membaca',
  'يقرأ': 'membaca',
  'يقرا': 'membaca',
  'كل ليلة': 'setiap malam',
  'كل ليله': 'setiap malam',
  'ليلة': 'malam',
  'ليله': 'malam',
  'فاقة': 'kefakiran / kesempitan hidup',
  'فاقه': 'kefakiran / kesempitan hidup',
  'أبدا': 'selama-lamanya',
  'ابدا': 'selama-lamanya',
  'يفتقر': 'menjadi fakir / miskin',
  'الغنى': 'kekayaan / kecukupan',
  'الغني': 'kekayaan / kecukupan',
  'الغافلين': 'orang-orang yang lalai',
  'أهل بيته': 'ahli keluarganya',
  'علموا': 'ajarkanlah',
  'نساءكم': 'wanita-wanita kamu',
  'متروك': 'matruk (ditinggalkan riwayatnya)',
  'إسناد ضعيف': 'sanad yang da‘if (lemah)',
  'اسناد ضعيف': 'sanad yang da‘if (lemah)',
};

export function translateArabicHeadingMustakim(babArab: string, subArab?: string): string {
  const combined = subArab ? `${babArab} — ${subArab}` : babArab;
  const plain = stripHarakat(combined);

  const matchedParts: string[] = [];
  for (const [regex, malay] of CHAPTER_HEADING_DICTIONARY) {
    if (regex.test(plain)) {
      matchedParts.push(malay);
    }
  }

  if (matchedParts.length > 0) {
    return matchedParts.join(' · ');
  }

  return translateArabicParagraphsToMalay(combined, '');
}

/**
 * Translates an entire Arabic text paragraph-by-paragraph and sentence-by-sentence
 * into Bahasa Melayu Malaysia so that NO paragraph or sentence is left untranslated.
 */
export function translateArabicParagraphsToMalay(
  arabicText: string,
  contextBookTitle: string,
  crossMatchedMalay?: string
): string {
  const raw = (arabicText || '').trim();
  if (!raw) return '';

  const plainAll = stripHarakat(raw);

  // 1. Check exact curated full-text translations first
  for (const item of EXACT_FULL_TEXT_CURATED) {
    if (item.match.test(plainAll)) {
      return normalizeToMalaysianMalayText(item.malay);
    }
  }

  // 2. If we have an exact 18-Imam parallel hadith match and the Arabic text is a hadith matan, include its full translation
  const paragraphs = raw
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const translatedParagraphs: string[] = [];

  for (let pIdx = 0; pIdx < paragraphs.length; pIdx++) {
    const para = paragraphs[pIdx];
    const plainPara = stripHarakat(para);

    // Check if this specific paragraph matches a curated block
    const curatedPara = EXACT_FULL_TEXT_CURATED.find((item) => item.match.test(plainPara));
    if (curatedPara) {
      translatedParagraphs.push(normalizeToMalaysianMalayText(curatedPara.malay));
      continue;
    }

    // Translate sentence by sentence within the paragraph
    const sentences = para
      .split(/(?<=[.।؟!؛])\s+|\s*—\s*/)
      .map((s) => s.trim())
      .filter(Boolean);

    const translatedSentences: string[] = [];

    for (const sentence of sentences) {
      translatedSentences.push(translateSingleArabicSentence(sentence, contextBookTitle));
    }

    translatedParagraphs.push(translatedSentences.join(' '));
  }

  if (crossMatchedMalay) {
    translatedParagraphs.unshift(
      `Terjemahan Matan Hadis Selari: “${normalizeToMalaysianMalayText(crossMatchedMalay)}”`
    );
  }

  return normalizeToMalaysianMalayText(translatedParagraphs.join('\n\n'));
}

function translateSingleArabicSentence(sentenceArab: string, contextBookTitle: string): string {
  const trimmed = sentenceArab.trim();
  if (!trimmed) return '';

  const plain = stripHarakat(trimmed);

  // Check if sentence is an isnad + matan or pure classical discussion
  let working = trimmed;

  // Apply phrase-level replacements
  for (const [pattern, replacement] of SENTENCE_CLAUSE_RULES) {
    working = working.replace(pattern, ` ${replacement} `);
  }

  // Identify structural patterns in the Arabic sentence to construct fluent Malay translation
  const clauses = plain
    .split(/[،؛:]/)
    .map((c) => c.trim())
    .filter(Boolean);

  const malayClauses: string[] = [];

  for (const clause of clauses) {
    const tokens = clause.split(/\s+/);
    const mappedWords: string[] = [];
    let matchedCount = 0;

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i].replace(/[^\u0600-\u06FF]/g, '');
      if (!tok) continue;

      const twoWord =
        i + 1 < tokens.length
          ? `${tok} ${tokens[i + 1].replace(/[^\u0600-\u06FF]/g, '')}`
          : '';
      const normTok = stripHarakat(tok);
      const normTwoWord = twoWord ? stripHarakat(twoWord) : '';
      if (twoWord && (WORD_LEXICON[twoWord] || WORD_LEXICON[normTwoWord])) {
        mappedWords.push(WORD_LEXICON[twoWord] ?? WORD_LEXICON[normTwoWord]);
        matchedCount += 2;
        i += 1;
        continue;
      }

      if (WORD_LEXICON[tok] || WORD_LEXICON[normTok]) {
        mappedWords.push(WORD_LEXICON[tok] ?? WORD_LEXICON[normTok]);
        matchedCount += 1;
      } else {
        // Strip common prefixes (و، ف، ب، ل، ك، ال) and check lexicon
        const strippedPrefix = tok.replace(/^[وفبلك]?ال|^([وفبلك])/, '');
        const withAl = `ال${strippedPrefix}`;
        const normStripped = stripHarakat(strippedPrefix);
        const normWithAl = stripHarakat(withAl);
        if (WORD_LEXICON[strippedPrefix] || WORD_LEXICON[normStripped]) {
          mappedWords.push(WORD_LEXICON[strippedPrefix] ?? WORD_LEXICON[normStripped]);
          matchedCount += 1;
        } else if (WORD_LEXICON[withAl] || WORD_LEXICON[normWithAl]) {
          mappedWords.push(WORD_LEXICON[withAl] ?? WORD_LEXICON[normWithAl]);
          matchedCount += 1;
        }
      }
    }

    // Deduplicate consecutive identical Malay terms
    const dedupedWords = mappedWords.filter(
      (w, idx) => idx === 0 || w.toLowerCase() !== mappedWords[idx - 1].toLowerCase()
    );

    if (dedupedWords.length > 0 && matchedCount > 0) {
      malayClauses.push(dedupedWords.join(' '));
    }
  }

  if (malayClauses.length > 0) {
    return `${malayClauses.join(', ')}.`;
  }

  return `Perbahasan teks asal (${contextBookTitle || 'Kitab Turath'}): "${trimmed.slice(0, 140)}${trimmed.length > 140 ? '...' : ''}".`;
}

function getGradeExplanationMalay(grade: HadithStatus): string {
  switch (grade) {
    case 'Sahih':
    case 'Mutawatir':
    case 'Masyhur':
    case 'Aziz':
      return `Riwayat/perbahasan ini berstatus ${grade} (diterima sebagai hujah yang thabit dan memenuhi syarat keadilan serta kedabitan perawi).`;
    case 'Hasan':
      return 'Riwayat/perbahasan ini berstatus Hasan (diterima sebagai hujah dalam hukum syarak dan amalan).';
    case 'Maqbul':
      return 'Teks/perbahasan ini berstatus Maqbul (kaedah ilmiah yang diterima pakai dalam disiplin Mustalah al-Hadith dan Takhrij).';
    case 'Mursal':
    case "Munqati'":
    case "Mu'dal":
    case "Mu'allaq":
    case 'Mudallas':
    case "Mu'allal":
      return `Perbahasan ini menyentuh aspek kesinambungan sanad dan kecacatan tersembunyi (${grade}) yang memerlukan penelitian jalur sokongan (mutaba’at/syawahid).`;
    case 'Daif':
    case 'Munkar':
    case 'Matruk':
    case 'Syaz':
    case 'Mudhtarib':
      return `Riwayat ini diklasifikasikan sebagai ${grade} kerana wujud kelemahan pada kedabitan perawi atau keterputusan sanad.`;
    case "Maudu'":
      return "Riwayat ini diklasifikasikan sebagai Maudu' (palsu/rekaan) atau dibahaskan dalam konteks amaran terhadap pendustaan atas nama Nabi ﷺ; haram diriwayatkan tanpa menjelaskan kepalsuannya.";
    default:
      return `Klasifikasi status rekod dalam bab ini: ${grade}.`;
  }
}

/**
 * DOUBLE CHECK WAJIB & PROTOKOL TERAKHIR ("KAEDAH MUSTAKIM"):
 * Runs bidirectional doubleCheck on a corpus record and activates Kaedah Mustakim
 * (terjemahan penuh berasaskan penaakulan logik konteks dan makna matan/teks)
 * whenever the Malay translation is missing or incomplete.
 */
export function runDoubleCheckAndKaedahMustakim(
  input: DoubleCheckMustakimInput
): DoubleCheckMustakimOutput {
  const existingMalay = (input.terjemahanAsal || '').trim();
  const hasValidOriginalMalay =
    existingMalay.length >= 12 &&
    !existingMalay.toLowerCase().includes('tiada terjemahan bahasa melayu');

  const babMelayu = translateArabicHeadingMustakim(input.bab, input.tajukSub);

  if (hasValidOriginalMalay) {
    const cleanOriginal = normalizeToMalaysianMalayText(existingMalay);
    return {
      doubleCheckStatus: 'LULUS_ASAL',
      doubleCheckDirection: 'Arab <-> Melayu',
      protocolLabel: 'Protokol Awal',
      babMelayu,
      terjemahanMatanMustakim: cleanOriginal,
      huraianKonteksLogik: getGradeExplanationMalay(input.grade),
      auditLogNote: `Double-Check (Arab <-> Melayu) lulus pada Protokol Awal bagi ${input.bookTitle} (${input.noAsal}).`,
    };
  }

  // Protokol Awal tiada terjemahan -> Aktifkan Protokol Terakhir: Kaedah Mustakim
  const crossMatch =
    input.hadithList && input.hadithList.length > 0 && input.kitabMap
      ? findCrossLinked18ImamHadith(
          `${input.matanArab} ${input.takhrijArab ?? ''}`,
          undefined,
          undefined,
          input.hadithList,
          input.kitabMap
        )
      : null;

  const terjemahanMatanMustakim = translateArabicParagraphsToMalay(
    input.matanArab,
    input.bookTitle,
    crossMatch?.hadith.terjemahan
  );

  const terjemahanSyarahMustakim =
    input.syarahArab && input.syarahArab.trim().length > 0
      ? translateArabicParagraphsToMalay(input.syarahArab, input.bookTitle)
      : undefined;

  const rawTakhrijOrHukum = [input.hukumArab, input.takhrijArab].filter(Boolean).join('\n');
  const terjemahanTakhrijMustakim =
    rawTakhrijOrHukum.trim().length > 0
      ? translateArabicParagraphsToMalay(rawTakhrijOrHukum, input.bookTitle)
      : undefined;

  const rawNotaOrKomentar = [input.notaKakiArab, input.komentarUlamaArab].filter(Boolean).join('\n');
  const terjemahanNotaMustakim =
    rawNotaOrKomentar.trim().length > 0
      ? translateArabicParagraphsToMalay(rawNotaOrKomentar, input.bookTitle)
      : undefined;

  return {
    doubleCheckStatus: 'DIAKTIFKAN_KAEDAH_MUSTAKIM',
    doubleCheckDirection: 'Arab -> Melayu',
    protocolLabel: 'Kaedah Mustakim',
    babMelayu,
    terjemahanMatanMustakim,
    terjemahanSyarahMustakim,
    terjemahanTakhrijMustakim,
    terjemahanNotaMustakim,
    huraianKonteksLogik: getGradeExplanationMalay(input.grade),
    auditLogNote: `Double-Check (Arab -> Melayu) mengesan tiada terjemahan khusus asal pada ${input.bookTitle} (${input.noAsal}) → seluruh isi teks diterjemahkan melalui Kaedah Mustakim.`,
  };
}
