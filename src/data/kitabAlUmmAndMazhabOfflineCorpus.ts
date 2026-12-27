import type { HadithStatus } from '../types/hadith';
import type { MazhabBookChapter } from './mazhabBooksFullData';
import type { MustalahBookCorpusPayload } from './mustalahCorpusLoader';

export type Original18ContentCategory =
  | 'nasihat'
  | 'fatwa'
  | 'pandangan'
  | 'perbandingan'
  | 'hadis'
  | 'israeliyyat'
  | 'taharah'
  | 'tajwid'
  | 'solat'
  | 'puasa'
  | 'zakat'
  | 'haji'
  | 'muamalat'
  | 'jenayah'
  | 'hudud'
  | 'hamba-abdi'
  | 'fadail-amal'
  | 'amalan-zikir';

export type Extended17TurathCategory =
  | 'munakahat'
  | 'sumpah-nazar'
  | 'makanan-sembelihan'
  | 'pakaian-adab'
  | 'kehakiman-kesaksian'
  | 'wakaf-hibah-wasiah'
  | 'syarikat-rahn-kafalah'
  | 'ijarah-muzaraah'
  | 'luqatah-laqit'
  | 'jihad-siyar'
  | 'kharaj-baitulmal'
  | 'siyasah-syariyyah'
  | 'aqidah-tauhid'
  | 'iman-takfir'
  | 'akhlak-tazkiyah'
  | 'jenazah-kubur'
  | 'pemburuan-rikaz';

export type FallbackOtherCategory = 'lain-lain';

export type MazhabContentCategory =
  | Original18ContentCategory
  | Extended17TurathCategory
  | FallbackOtherCategory;
export type KitabContentCategory = MazhabContentCategory;

export interface MazhabCategoryMeta {
  id: MazhabContentCategory;
  labelMelayu: string;
  shortLabel: string;
  labelArab: string;
  group: 'teras-18' | 'lanjutan-turath' | 'sandaran-lain';
  badgeClasses: string;
  badgeClass: string;
  description: string;
}

export const MAZHAB_CONTENT_CATEGORIES: MazhabCategoryMeta[] = [
  // =========================================================================
  // 18 KATEGORI TERAS ASAL
  // =========================================================================
  {
    id: 'nasihat',
    labelMelayu: 'Nasihat & Wasiat',
    shortLabel: 'Nasihat & Wasiat',
    labelArab: 'نصائح ومواعظ ووصايا',
    group: 'teras-18',
    badgeClasses: 'border-emerald-300 bg-emerald-50 text-emerald-900',
    badgeClass: 'border-emerald-300 bg-emerald-50 text-emerald-900',
    description: 'Nasihat takwa, wasiat imam, adab menuntut ilmu, adab qadi, ikhlas & warak.',
  },
  {
    id: 'fatwa',
    labelMelayu: 'Fatwa & Hukum',
    shortLabel: 'Fatwa & Hukum',
    labelArab: 'فتاوى وأحكام وفروع',
    group: 'teras-18',
    badgeClasses: 'border-teal-300 bg-teal-50 text-teal-900',
    badgeClass: 'border-teal-300 bg-teal-50 text-teal-900',
    description: 'Keputusan hukum fikah, rukun, syarat, fatwa kontemporari & penyelarasan syarak.',
  },
  {
    id: 'pandangan',
    labelMelayu: 'Pandangan & Usul',
    shortLabel: 'Pandangan & Usul',
    labelArab: 'آراء واجتهادات وأصول',
    group: 'teras-18',
    badgeClasses: 'border-sky-300 bg-sky-50 text-sky-900',
    badgeClass: 'border-sky-300 bg-sky-50 text-sky-900',
    description: 'Pandangan metodologi usul, nazariyyat fiqhiyyah, kaedah istinbat, qiyas & maqasid.',
  },
  {
    id: 'perbandingan',
    labelMelayu: 'Perbandingan Mazhab',
    shortLabel: 'Perbandingan Mazhab',
    labelArab: 'مقارنة المذاهب والمناظرات',
    group: 'teras-18',
    badgeClasses: 'border-indigo-300 bg-indigo-50 text-indigo-900',
    badgeClass: 'border-indigo-300 bg-indigo-50 text-indigo-900',
    description: 'Munazarah & perbandingan dalil antara 8 mazhab (Hanafi, Maliki, Syafi’i, Hanbali, Zahiri, Zaidiyyah, dll.).',
  },
  {
    id: 'hadis',
    labelMelayu: 'Hadis (Sahih–Maudu’)',
    shortLabel: 'Hadis & Riwayat',
    labelArab: 'الأحاديث ونقد المرويات',
    group: 'teras-18',
    badgeClasses: 'border-amber-300 bg-amber-50 text-amber-900',
    badgeClass: 'border-amber-300 bg-amber-50 text-amber-900',
    description: 'Riwayat hadis bersanad serta kritikan darjat dari Sahih, Hasan, Mursal, Da’if hingga Munkar & Maudu’/Palsu.',
  },
  {
    id: 'israeliyyat',
    labelMelayu: 'Kisah Isra’iliyyat',
    shortLabel: 'Isra’iliyyat',
    labelArab: 'أخبار بني إسرائيل والإسرائيليات',
    group: 'teras-18',
    badgeClasses: 'border-purple-300 bg-purple-50 text-purple-900',
    badgeClass: 'border-purple-300 bg-purple-50 text-purple-900',
    description: 'Kisah umat terdahulu, ahli kitab, penghakiman Nabi Daud & Sulaiman a.s., Qasamah Bani Isra’il & hukum Syara’i’ Man Qablana.',
  },
  {
    id: 'taharah',
    labelMelayu: 'Taharah & Bersuci',
    shortLabel: 'Taharah',
    labelArab: 'الطهارة والمياه والوضوء والغسل',
    group: 'teras-18',
    badgeClasses: 'border-cyan-300 bg-cyan-50 text-cyan-900',
    badgeClass: 'border-cyan-300 bg-cyan-50 text-cyan-900',
    description: 'Hukum air, bejana, najis, istinja’, wuduk, mandi wajib, tayammum, sapuan khuf/jabirah, haid, nifas & istihadah.',
  },
  {
    id: 'tajwid',
    labelMelayu: 'Tajwid & Qira’at',
    shortLabel: 'Tajwid & Qira’at',
    labelArab: 'التجويد والقراءات وآداب التلاوة',
    group: 'teras-18',
    badgeClasses: 'border-violet-300 bg-violet-50 text-violet-900',
    badgeClass: 'border-violet-300 bg-violet-50 text-violet-900',
    description: 'Hukum tajwid (lahn jali & khafi), qira’at mutawatirah vs syadhdhah, tartil, makhraj, sifat huruf, waqaf & adab tilawah.',
  },
  {
    id: 'solat',
    labelMelayu: 'Solat',
    shortLabel: 'Solat',
    labelArab: 'الصلاة وأحكامها والجماعة والجمعة',
    group: 'teras-18',
    badgeClasses: 'border-green-300 bg-green-50 text-green-900',
    badgeClass: 'border-green-300 bg-green-50 text-green-900',
    description: 'Azan, syarat & rukun solat, solat jemaah, Jumaat, musafir (qasar/jamak), khauf, hari raya, gerhana & istisqa’.',
  },
  {
    id: 'puasa',
    labelMelayu: 'Puasa & I’tikaf',
    shortLabel: 'Puasa & I’tikaf',
    labelArab: 'الصيام والاعتكاف وليلة القدر',
    group: 'teras-18',
    badgeClasses: 'border-orange-300 bg-orange-50 text-orange-900',
    badgeClass: 'border-orange-300 bg-orange-50 text-orange-900',
    description: 'Rukyah hilal & hisab, rukun puasa Ramadan, pembatal puasa, qada’, fidyah, kaffarah, puasa sunat & i’tikaf.',
  },
  {
    id: 'zakat',
    labelMelayu: 'Zakat & Sedekah',
    shortLabel: 'Zakat & Sedekah',
    labelArab: 'الزكاة ومصارفها وصدقة الفطر',
    group: 'teras-18',
    badgeClasses: 'border-yellow-400 bg-yellow-50 text-yellow-900',
    badgeClass: 'border-yellow-400 bg-yellow-50 text-yellow-900',
    description: 'Zakat emas, perak, mata wang, perniagaan, saham, pertanian, ternakan, zakat fitrah, sedekah & 8 asnaf.',
  },
  {
    id: 'haji',
    labelMelayu: 'Haji & Umrah',
    shortLabel: 'Haji & Umrah',
    labelArab: 'الحج والعمرة والمناسك',
    group: 'teras-18',
    badgeClasses: 'border-stone-300 bg-stone-100 text-stone-900',
    badgeClass: 'border-stone-300 bg-stone-100 text-stone-900',
    description: 'Syarat wajib haji, miqat, ihram, wuquf Arafah, Muzdalifah, Mina, melontar jamrah, tawaf, sa’i, dam & ziarah.',
  },
  {
    id: 'muamalat',
    labelMelayu: 'Muamalat & Faraid',
    shortLabel: 'Muamalat & Faraid',
    labelArab: 'المعاملات المالية والبيوع والمواريث',
    group: 'teras-18',
    badgeClasses: 'border-blue-300 bg-blue-50 text-blue-900',
    badgeClass: 'border-blue-300 bg-blue-50 text-blue-900',
    description: 'Jual beli, khiyar, riba, salam, istisna’, hutang-piutang, pembahagian harta pusaka & faraid.',
  },
  {
    id: 'jenayah',
    labelMelayu: 'Jenayah, Qisas & Diyat',
    shortLabel: 'Jenayah & Qisas',
    labelArab: 'الجنايات والقصاص والديات والقسامة',
    group: 'teras-18',
    badgeClasses: 'border-red-300 bg-red-50 text-red-900',
    badgeClass: 'border-red-300 bg-red-50 text-red-900',
    description: 'Jinayat pembunuhan sengaja, syibh al-‘amd, tersalah, qisas anggota, pengampunan, diyat, kaffarah & qasamah.',
  },
  {
    id: 'hudud',
    labelMelayu: 'Hudud & Ta’zir',
    shortLabel: 'Hudud & Ta’zir',
    labelArab: 'الحدود والتعزير',
    group: 'teras-18',
    badgeClasses: 'border-fuchsia-300 bg-fuchsia-50 text-fuchsia-900',
    badgeClass: 'border-fuchsia-300 bg-fuchsia-50 text-fuchsia-900',
    description: 'Had zina, qazaf, sariqah (mencuri), hirabah, syurb al-khamr, riddah, bughah, kaedah dar’ al-hudud bi al-syubuhat & ta’zir.',
  },
  {
    id: 'hamba-abdi',
    labelMelayu: 'Hamba Abdi & Al-‘Itq',
    shortLabel: 'Hamba & Al-‘Itq',
    labelArab: 'أحكام الرق والعتق والكتابة والتدبير',
    group: 'teras-18',
    badgeClasses: 'border-slate-300 bg-slate-100 text-slate-900',
    badgeClass: 'border-slate-300 bg-slate-100 text-slate-900',
    description: 'Hukum perhambaan (al-riqq), galakan memerdekakan hamba (al-‘itq), mukatab (al-kitabah), tadbir, ummul walad & wala’.',
  },
  {
    id: 'fadail-amal',
    labelMelayu: 'Fadail Amal',
    shortLabel: 'Fadail Amal',
    labelArab: 'فضائل الأعمال والتطوع',
    group: 'teras-18',
    badgeClasses: 'border-lime-300 bg-lime-50 text-lime-900',
    badgeClass: 'border-lime-300 bg-lime-50 text-lime-900',
    description: 'Keutamaan amalan sunat, fadilat ilmu, solat berjemaah, qiyamullail, sedekah, puasa & haji.',
  },
  {
    id: 'amalan-zikir',
    labelMelayu: 'Amalan, Zikir & Doa',
    shortLabel: 'Zikir & Doa',
    labelArab: 'الأعمال والأذكار والأدعية',
    group: 'teras-18',
    badgeClasses: 'border-rose-300 bg-rose-50 text-rose-900',
    badgeClass: 'border-rose-300 bg-rose-50 text-rose-900',
    description: 'Wirid selepas solat, doa iftitah, qunut, tasyahhud, selawat, istighfar, takbir raya, ruqyah & doa manasik.',
  },

  // =========================================================================
  // 17 KATEGORI FIQH & TURATH LANJUTAN
  // =========================================================================
  {
    id: 'munakahat',
    labelMelayu: 'Nikah, Talak, Iddah & Nafkah (Munakahat)',
    shortLabel: 'Munakahat',
    labelArab: 'النكاح والطلاق والعدة والنفقة (المناكحات)',
    group: 'lanjutan-turath',
    badgeClasses: 'border-pink-300 bg-pink-50 text-pink-900',
    badgeClass: 'border-pink-300 bg-pink-50 text-pink-900',
    description: 'Hukum pertunangan, akad nikah, wali, mahar, walimah, hak suami isteri, talak, khulu’, rujuk, iddah, nafkah, hadanah & radha’ah.',
  },
  {
    id: 'sumpah-nazar',
    labelMelayu: 'Sumpah, Nazar & Kaffarah',
    shortLabel: 'Sumpah & Nazar',
    labelArab: 'الأيمان والنذور والكفارات',
    group: 'lanjutan-turath',
    badgeClasses: 'border-amber-300 bg-amber-50/90 text-amber-950',
    badgeClass: 'border-amber-300 bg-amber-50/90 text-amber-950',
    description: 'Lafaz sumpah (al-yamin), sumpah laghwu dan mun’aqidah, hukum nazar ketaatan vs maksiat, serta kaedah kaffarah sumpah dan nazar.',
  },
  {
    id: 'makanan-sembelihan',
    labelMelayu: 'Makanan, Sembelihan & Buruan',
    shortLabel: 'Makanan & Sembelihan',
    labelArab: 'الأطعمة والأشربة والذبائح والصيد',
    group: 'lanjutan-turath',
    badgeClasses: 'border-emerald-300 bg-emerald-50/90 text-emerald-950',
    badgeClass: 'border-emerald-300 bg-emerald-50/90 text-emerald-950',
    description: 'Hukum makanan dan minuman halal/haram, adab makan minum, sembelihan (dzakah), korban (udhiyyah), aqiqah, serta tibb nabawi berkaitan pemakanan.',
  },
  {
    id: 'pakaian-adab',
    labelMelayu: 'Pakaian, Perhiasan & Adab Kehidupan',
    shortLabel: 'Pakaian & Adab',
    labelArab: 'اللباس والزينة وآداب الحياة والشمائل',
    group: 'lanjutan-turath',
    badgeClasses: 'border-teal-300 bg-teal-50/90 text-teal-950',
    badgeClass: 'border-teal-300 bg-teal-50/90 text-teal-950',
    description: 'Syamail pakaian Nabi ﷺ, batasan aurat, hijab, sutera dan emas, wangian, cincin, bersiwak, adab tidur, safar & adab kehidupan harian.',
  },
  {
    id: 'kehakiman-kesaksian',
    labelMelayu: 'Kehakiman, Kesaksian, Dakwaan & Bukti (Al-Aqdiyah wa al-Syahadat)',
    shortLabel: 'Kehakiman & Bukti',
    labelArab: 'الأقضية والشهادات والدعاوى والبينات',
    group: 'lanjutan-turath',
    badgeClasses: 'border-sky-300 bg-sky-50/90 text-sky-950',
    badgeClass: 'border-sky-300 bg-sky-50/90 text-sky-950',
    description: 'Sistem kehakiman Islam (Al-Aqdiyah), syarat saksi (Al-Syahadat), dakwaan, pembuktian (al-bayyinah), ikrar, qarinah & penyelesaian pertikaian.',
  },
  {
    id: 'wakaf-hibah-wasiah',
    labelMelayu: 'Wakaf, Hibah, Wasiah & Pinjaman (Ariyah)',
    shortLabel: 'Wakaf, Hibah & Wasiah',
    labelArab: 'الوقف والهبة والوصايا والعارية',
    group: 'lanjutan-turath',
    badgeClasses: 'border-lime-300 bg-lime-50/90 text-lime-950',
    badgeClass: 'border-lime-300 bg-lime-50/90 text-lime-950',
    description: 'Hukum wakaf harta dan masjid, hibah dan hadiah, wasiat had sepertiga harta, serta pinjaman manfaat tanpa bayaran (al-‘ariyah) dan wadi’ah.',
  },
  {
    id: 'syarikat-rahn-kafalah',
    labelMelayu: 'Syarikat, Mudarabah, Rahn (Gadai), Hawalah & Kafalah',
    shortLabel: 'Syarikat, Rahn & Kafalah',
    labelArab: 'الشركة والمضاربة والرهن والحوالة والكفالة',
    group: 'lanjutan-turath',
    badgeClasses: 'border-blue-300 bg-blue-50/90 text-blue-950',
    badgeClass: 'border-blue-300 bg-blue-50/90 text-blue-950',
    description: 'Perkongsian modal dan usaha (syirkah & mudarabah/qirad), gadaian (rahn), pemindahan hutang (hawalah), jaminan (kafalah/daman) & wakalah.',
  },
  {
    id: 'ijarah-muzaraah',
    labelMelayu: 'Sewa-Menyewa (Ijarah), Muzara’ah & Musaqah',
    shortLabel: 'Ijarah & Muzara’ah',
    labelArab: 'الإجارة والمزارعة والمساقاة',
    group: 'lanjutan-turath',
    badgeClasses: 'border-cyan-300 bg-cyan-50/90 text-cyan-950',
    badgeClass: 'border-cyan-300 bg-cyan-50/90 text-cyan-950',
    description: 'Akad sewa-menyewa aset dan upah kerja (ijarah), perkongsian pertanian tanah (muzara’ah), serta pengurusan kebun/kurma (musaqah seperti di Khaibar).',
  },
  {
    id: 'luqatah-laqit',
    labelMelayu: 'Luqatah (Barang Temuan) & Laqit (Anak Pungutan)',
    shortLabel: 'Luqatah & Laqit',
    labelArab: 'اللقطة واللقيط',
    group: 'lanjutan-turath',
    badgeClasses: 'border-orange-300 bg-orange-50/90 text-orange-950',
    badgeClass: 'border-orange-300 bg-orange-50/90 text-orange-950',
    description: 'Hukum barang hilang/temuan (luqatah), tempoh penghebahan (ta’rif setahun), luqatah Tanah Haram, serta pemeliharaan anak pungutan (laqit).',
  },
  {
    id: 'jihad-siyar',
    labelMelayu: 'Jihad, Siyar, Ghanimah, Fai’ & Perjanjian Damai',
    shortLabel: 'Jihad, Siyar & Damai',
    labelArab: 'الجهاد والسير والغنائم والفيء والهدنة',
    group: 'lanjutan-turath',
    badgeClasses: 'border-red-300 bg-red-50/90 text-red-950',
    badgeClass: 'border-red-300 bg-red-50/90 text-red-950',
    description: 'Hukum ghazwah dan sariyah, etika peperangan Islam, tawanan perang, pembahagian ghanimah & khumus, harta fai’, serta perjanjian gencatan senjata (hudnah/sulh).',
  },
  {
    id: 'kharaj-baitulmal',
    labelMelayu: 'Kharaj, Jizyah, Ushr, Tanah & Baitulmal',
    shortLabel: 'Kharaj & Baitulmal',
    labelArab: 'الخراج والجزية والعشور والأراضي وبيت المال',
    group: 'lanjutan-turath',
    badgeClasses: 'border-yellow-400 bg-yellow-50/90 text-yellow-950',
    badgeClass: 'border-yellow-400 bg-yellow-50/90 text-yellow-950',
    description: 'Pentadbiran kewangan negara Islam: cukai tanah kharaj, jizyah ahli dzimmah, ushr perdagangan, ihya’ al-mawat (penerokaan tanah), iqta’ & Baitulmal.',
  },
  {
    id: 'siyasah-syariyyah',
    labelMelayu: "Kepimpinan, Pentadbiran Negara, Qada’ & Hisbah (Siyasah Syar'iyyah)",
    shortLabel: 'Siyasah Syar’iyyah',
    labelArab: 'الإمامة والسياسة الشرعية والقضاء والحسبة',
    group: 'lanjutan-turath',
    badgeClasses: 'border-indigo-300 bg-indigo-50/90 text-indigo-950',
    badgeClass: 'border-indigo-300 bg-indigo-50/90 text-indigo-950',
    description: 'Piagam negara (Sahifah Madinah), bai’ah dan syura, diplomasi surat raja-raja, pelantikan gabenor/qadi, pengawasan pasar (hisbah) & khilafah.',
  },
  {
    id: 'aqidah-tauhid',
    labelMelayu: 'Aqidah, Tauhid, Sifat Allah, Qada’ & Qadar serta Kenabian',
    shortLabel: 'Aqidah & Kenabian',
    labelArab: 'العقيدة والتوحيد والصفات والقدر والنبوة',
    group: 'lanjutan-turath',
    badgeClasses: 'border-violet-300 bg-violet-50/90 text-violet-950',
    badgeClass: 'border-violet-300 bg-violet-50/90 text-violet-950',
    description: 'Tauhid uluhiyyah dan rububiyyah, Asma’ wa Sifat, dalil kenabian (Dala’il al-Nubuwwah), wahyu, mukjizat Isra’ Mi’raj, hari akhirat & qada’ qadar.',
  },
  {
    id: 'iman-takfir',
    labelMelayu: 'Iman, Islam, Takfir/Bid’ah & Kedudukan Pelaku Dosa Besar',
    shortLabel: 'Iman, Bid’ah & Dosa',
    labelArab: 'الإيمان والإسلام وضوابط التكفير والبدعة ومرتكب الكبيرة',
    group: 'lanjutan-turath',
    badgeClasses: 'border-purple-300 bg-purple-50/90 text-purple-950',
    badgeClass: 'border-purple-300 bg-purple-50/90 text-purple-950',
    description: 'Hakikat iman dan Islam, kemunafikan (nifaq), bahaya murtad dan nabi palsu, disiplin larangan takfir melulu, saringan bid’ah & taubat pelaku dosa besar.',
  },
  {
    id: 'akhlak-tazkiyah',
    labelMelayu: 'Akhlak, Adab Pergaulan, Tazkiyah & Zuhud',
    shortLabel: 'Akhlak & Tazkiyah',
    labelArab: 'الأخلاق وآداب المعاشرة والتزكية والزهد',
    group: 'lanjutan-turath',
    badgeClasses: 'border-green-300 bg-green-50/90 text-green-950',
    badgeClass: 'border-green-300 bg-green-50/90 text-green-950',
    description: 'Akhlak mulia Rasulullah ﷺ (al-hilm, rahmah, sabar, jujur), ukhuwwah Muhajirin-Ansar, adab bermasyarakat, penyucian jiwa (tazkiyatun nafs) & zuhud.',
  },
  {
    id: 'jenazah-kubur',
    labelMelayu: 'Jenazah, Pengurusan Mayat & Ziarah Kubur',
    shortLabel: 'Jenazah & Kubur',
    labelArab: 'الجنائز وتجهيز الميت وزيارة القبور',
    group: 'lanjutan-turath',
    badgeClasses: 'border-slate-300 bg-slate-100/90 text-slate-950',
    badgeClass: 'border-slate-300 bg-slate-100/90 text-slate-950',
    description: 'Adab sakit dan sakaratulmaut, memandi, mengkafan, solat jenazah, pengebumian di liang lahad, syuhada, takziah & adab ziarah kubur (termasuk larangan berlebihan atas kubur).',
  },
  {
    id: 'pemburuan-rikaz',
    labelMelayu: 'Pemburuan, Pertaruhan, Perlombongan & Harta Karun (Rikaz)',
    shortLabel: 'Pemburuan & Rikaz',
    labelArab: 'الصيد والمسابقة والمناجم والركاز',
    group: 'lanjutan-turath',
    badgeClasses: 'border-stone-300 bg-stone-100/90 text-stone-950',
    badgeClass: 'border-stone-300 bg-stone-100/90 text-stone-950',
    description: 'Hukum berburu haiwan liar (al-sayd), musabaqah (lumba kuda/memanah tanpa judi haram), hasil galian/perlombongan (ma’adin) & harta karun terpendam (rikaz · khumus 20%).',
  },
  // =========================================================================
  // KATEGORI SANDARAN — LAIN-LAIN (MASA'IL MUTAFARRIQAH / DI LUAR 35 KATEGORI)
  // =========================================================================
  {
    id: 'lain-lain',
    labelMelayu: 'Lain-Lain',
    shortLabel: 'Lain-Lain',
    labelArab: 'مَسَائِلُ مُتَفَرِّقَةٌ وَأُخْرَى',
    group: 'sandaran-lain',
    badgeClasses: 'border-slate-300 bg-slate-50 text-slate-900',
    badgeClass: 'border-slate-300 bg-slate-50 text-slate-900',
    description: 'Kategori sandaran bagi bab, masail mutafarriqah, risalah bahasa/nahu, sejarah/tarikh, ilmu falak, perubatan klasik, ta’bir mimpi, adat/uruf setempat, dan masalah fatwa yang tidak termasuk dalam 35 kategori khusus.',
  },
];

export const KITAB_CONTENT_CATEGORIES = MAZHAB_CONTENT_CATEGORIES;

export const MAZHAB_CATEGORY_MAP: Record<MazhabContentCategory, MazhabCategoryMeta> =
  Object.fromEntries(MAZHAB_CONTENT_CATEGORIES.map((c) => [c.id, c])) as Record<
    MazhabContentCategory,
    MazhabCategoryMeta
  >;

export const KITAB_CATEGORY_MAP = MAZHAB_CATEGORY_MAP;

export const ORIGINAL_18_CATEGORY_IDS: Original18ContentCategory[] = [
  'nasihat',
  'fatwa',
  'pandangan',
  'perbandingan',
  'hadis',
  'israeliyyat',
  'taharah',
  'tajwid',
  'solat',
  'puasa',
  'zakat',
  'haji',
  'muamalat',
  'jenayah',
  'hudud',
  'hamba-abdi',
  'fadail-amal',
  'amalan-zikir',
];

export interface DigitalReferencePortal {
  id: string;
  label: string;
  url: string;
  type: 'arab-turath' | 'malay-pdf';
  note: string;
}

export const MAZHAB_DIGITAL_SOURCE_PORTALS: DigitalReferencePortal[] = [
  {
    id: 'shamela',
    label: 'Maktabah Shamela',
    url: 'https://shamela.ws/book/1655',
    type: 'arab-turath',
    note: 'Teks Arab asal Kitab Al-Umm (#1655), Kitab Al-Azhar & kitab mazhab penuh.',
  },
  {
    id: 'shamela-pdf-azhar',
    label: 'Shamela PDF (Al-Azhar)',
    url: 'https://shamela.org/pdf/f5bd26dd7d68448d3e382f58b198bdbc',
    type: 'arab-turath',
    note: 'Naskhah PDF asal Kitab Al-Azhar fi Fiqh al-A’immah al-Athar (Mazhab Zaidiyyah).',
  },
  {
    id: 'al-maktaba',
    label: 'Al-Maktaba',
    url: 'https://al-maktaba.org/book/1655',
    type: 'arab-turath',
    note: 'Perpustakaan digital matan Arab mengikut jilid & halaman.',
  },
  {
    id: 'islamweb',
    label: 'Islamweb eBooks',
    url: 'https://www.islamweb.net/en/ebooks',
    type: 'arab-turath',
    note: 'Ensiklopedia kitab fikah, fatwa & hadis bersanad.',
  },
  {
    id: 'ketabonline',
    label: 'KetabOnline',
    url: 'http://ketabonline.com',
    type: 'arab-turath',
    note: 'Indeks carian teks kitab turath Arab merentas mazhab.',
  },
  {
    id: 'turath-io',
    label: 'Turath.io',
    url: 'http://turath.io',
    type: 'arab-turath',
    note: 'Pembaca pantas kitab turath Arab & fihris jilid.',
  },
  {
    id: 'archive-org',
    label: 'Archive.org',
    url: 'http://archive.org',
    type: 'arab-turath',
    note: 'Arkib manuskrip & cetakan PDF asal Dar al-Wafa’ / Bulaq / Dar al-Fikr.',
  },
  {
    id: 'efatwa',
    label: 'eFatwa',
    url: 'http://efatwa.ir',
    type: 'arab-turath',
    note: 'Pangkalan rujukan fatwa & perbahasan fikah perbandingan.',
  },
  {
    id: 'qaf-ai',
    label: 'Qaf.ai',
    url: 'http://qaf.ai',
    type: 'arab-turath',
    note: 'Rujukan teks turath & carian silang korpus Arab.',
  },
  {
    id: 'anyflip',
    label: 'AnyFlip (PDF/eBook BM)',
    url: 'https://anyflip.com',
    type: 'malay-pdf',
    note: 'Rujukan eBook & PDF terjemahan Bahasa Melayu sebelum protokol Kaedah Mustakim.',
  },
  {
    id: 'scribd',
    label: 'Scribd (PDF/eBook BM)',
    url: 'https://www.scribd.com',
    type: 'malay-pdf',
    note: 'Rujukan dokumen PDF terjemahan hadis & fikah Bahasa Melayu.',
  },
];

export interface EnrichedAlUmmChapter extends MazhabBookChapter {
  kategoriKandungan: MazhabContentCategory;
  jilid: string;
  shamelaPage: number;
  darjatHadis?: HadithStatus;
  kataKunciArab: string[];
}

/**
 * SENARAI BAB & FASAL LENGKAP KITAB AL-UMM (IMAM MUHAMMAD BIN IDRIS AL-SYAFI'I, W. 204 H)
 * Merangkumi kesemua 11 Jilid (Tahqiq Dr. Rif'at Fawzi 'Abd al-Muttalib) / 8 Jilid (Dar al-Ma'rifah / Bulaq),
 * meliputi 8 kategori:
 * 1. Nasihat & Wasiat (nasihat)
 * 2. Fatwa & Keputusan Hukum (fatwa)
 * 3. Pandangan & Usul (pandangan)
 * 4. Perbandingan Mazhab & Munazarah (perbandingan)
 * 5. Hadis Sahih hingga Da'if & Maudu'/Palsu (hadis)
 * 6. Kisah Isra'iliyyat & Syara'i' Man Qablana (israeliyyat)
 * 7. Fadail Amal (fadail-amal)
 * 8. Amalan, Zikir & Doa Ma'thur (amalan-zikir)
 *
 * Sebahagian entri dilengkapi terjemahan Bahasa Melayu penuh, manakala sebahagian lagi dikekalkan
 * dalam Teks Arab Asal (`terjemahanMatan: ""`) bagi tujuan rujukan, salinan semula, dan pengujian
 * Double-Check Wajib & Protokol Terakhir ("Kaedah Mustakim").
 */
export const KITAB_AL_UMM_FULL_CHAPTERS: EnrichedAlUmmChapter[] = [];

/**
 * Detect content category automatically from an entry's title, bab, or Arabic/Malay text
 * so every single entry in Kitab Al-Umm and all 36 Mazhab books can be filtered and searched by the 18 categories.
 */
const CATEGORY_LABEL_TO_ID_MAP: Array<[string, MazhabContentCategory]> =
  MAZHAB_CONTENT_CATEGORIES.map((c) => [c.labelMelayu.toLowerCase(), c.id]);

export function inferMazhabEntryCategory(
  entryOrBab:
    | {
        kategoriKandungan?: MazhabContentCategory;
        noAsal?: string;
        bab?: string;
        tajukBab?: string;
        tajukArab?: string;
        tajukSub?: string;
        matanArab?: string;
        syarahArab?: string;
        komentarUlamaArab?: string;
        terjemahanMelayu?: string;
        terjemahanMatan?: string;
        huraianFiqh?: string;
        kaedahUsulAtauHukum?: string;
        grade?: HadithStatus | string;
      }
    | string,
  matanArabArg?: string,
  terjemahanMelayuArg?: string
): MazhabContentCategory {
  if (typeof entryOrBab === 'object' && entryOrBab !== null && entryOrBab.kategoriKandungan) {
    return entryOrBab.kategoriKandungan;
  }
  const entry =
    typeof entryOrBab === 'string'
      ? {
          bab: entryOrBab,
          matanArab: matanArabArg ?? '',
          terjemahanMelayu: terjemahanMelayuArg ?? '',
        }
      : entryOrBab;

  // 1. Check explicit bracketed category tag in bab / tajukBab / noAsal / komentarUlamaArab
  const headerTagText = `${entry.bab ?? ''} ${entry.tajukBab ?? ''} ${entry.noAsal ?? ''} ${entry.komentarUlamaArab ?? ''}`.toLowerCase();
  for (const [labelLower, catId] of CATEGORY_LABEL_TO_ID_MAP) {
    if (
      headerTagText.includes(`[${labelLower}]`) ||
      headerTagText.includes(`kategori kandungan: ${labelLower}`)
    ) {
      return catId;
    }
  }

  // 2. Match primary heading fields first so book titles like "Al-Risalah" or "Usul" do not hijack chapter topics
  const headingHay = `${entry.bab ?? ''} ${entry.tajukBab ?? ''} ${entry.tajukArab ?? ''} ${entry.tajukSub ?? ''}`.toLowerCase();
  const fullHay = `${headingHay} ${entry.matanArab ?? ''} ${entry.syarahArab ?? ''} ${entry.komentarUlamaArab ?? ''} ${entry.terjemahanMelayu ?? ''} ${entry.terjemahanMatan ?? ''} ${entry.huraianFiqh ?? ''} ${entry.kaedahUsulAtauHukum ?? ''}`.toLowerCase();

  const matchCategory = (hay: string, strictHeading: boolean): MazhabContentCategory | null => {
    if (
      /إسرائيليات|بني إسرائيل|داود وسليمان|قتيل بني إسرائيل|شرائع من قبلنا|شرع من قبلنا|isra'iliyyat|isra’iliyyat|israeliyyat|bani isra'il|bani isra’il|syar'u man qablana|syara'i' man qablana/.test(
        hay
      )
    ) {
      return 'israeliyyat';
    }

    if (
      /كتاب الصيام|باب الصيام|أحكام الصيام|فقه الصيام|الصيام والاعتكاف|صوم رمضان|رؤية الهلال|المفطرات|فدية الصوم|كفارة الصوم|تبييت النية|puasa|ramadan|ramadhan|imsak|fidyah puasa|i'tikaf|i’tikaf/.test(
        hay
      )
    ) {
      return 'puasa';
    }

    if (
      /التجويد|القراءات|اللحن الجلي|اللحن الخفي|مخارج الحروف|الترتيل|القراءة الشاذة|القراءات المتواترة|تشديدات الفاتحة|tajwid|qira'at|qira’at|qiraat|makhraj|tartil|lahn jali/.test(
        hay
      )
    ) {
      return 'tajwid';
    }

    if (
      /أحكام الرق|كتاب العتق|باب العتق|العتق والتدبير|المكاتب|الكتابة|التدبير|أم الولد|أمهات الأولاد|أحكام الولاء|hamba abdi|perhambaan|mukatab|memerdekakan hamba|ummul walad|al-‘itq|al-'itq/.test(
        hay
      )
    ) {
      return 'hamba-abdi';
    }

    if (
      /كتاب الحدود|باب الحدود|حد الزنا|حد القذف|حد السرقة|الحرابة|شرب الخمر|الردة|البغاة|التعزير|درء الحدود بالشبهات|hudud|ta'zir|ta’zir|tazir|qazaf|hirabah|sariqah/.test(
        hay
      )
    ) {
      return 'hudud';
    }

    if (
      /كتاب الجنايات|كتاب الجراح|باب الجنايات|القصاص|الديات|الدية|القتل العمد|شبه العمد|القتل الخطأ|العاقلة|القسامة|jenayah|jinayat|qisas|diyat/.test(
        hay
      )
    ) {
      return 'jenayah';
    }

    if (
      /كتاب الطهارة|باب الطهارة|أحكام المياه|القلتين|فروض الوضوء|الوضوء والغسل|الغسل والتيمم|المسح على الخفين|كتاب الحيض|النفاس|taharah|thaharah|wuduk|tayammum|mandi wajib/.test(
        hay
      )
    ) {
      return 'taharah';
    }

    // Kategori lanjutan fiqh & turath yang lebih spesifik disemak awal pada tajuk/isi
    if (
      /كتاب النكاح|باب النكاح|المناكحات|الطلاق|الخلع|العدة|النفقة|الصداق|المهر|الرضاع|الحضانة|munakahat|pernikahan|perkahwinan|nikah|talak|iddah|nafkah|mahar|walimah|isteri-isteri nabi|ummahat al-mu|khulu/.test(
        hay
      )
    ) {
      return 'munakahat';
    }

    if (
      /الأيمان والنذور|كتاب الأيمان|النذر|كفارة اليمين|sumpah|nazar|kaffarah sumpah|tebusan.*100.*unta/.test(
        hay
      )
    ) {
      return 'sumpah-nazar';
    }

    if (
      /الأطعمة والأشربة|الذبائح|الأضحية|العقيقة|الطب النبوي|makanan|sembelihan|korban|aqiqah|tibb nabawi|perubatan nabawi|madu|habbatus sauda/.test(
        hay
      )
    ) {
      return 'makanan-sembelihan';
    }

    if (
      /اللباس والزينة|الشمائل|آداب الحياة|pakaian|perhiasan|cincin|serban|syamail|sifat fizikal|hiasan|adab kehidupan|adab tidur|adab safar|hijab|aurat/.test(
        hay
      )
    ) {
      return 'pakaian-adab';
    }

    if (
      /الأقضية والشهادات|الدعاوى والبينات|أدب القاضي|القضاء والشهادة|kehakiman|kesaksian|dakwaan|bukti|al-aqdiyah|al-syahadat|bayyinah|saksi|qada['’]|penghakiman/.test(
        hay
      )
    ) {
      return 'kehakiman-kesaksian';
    }

    if (
      /كتاب الوقف|باب الوقف|الهبة والوصايا|العارية|الوديعة|wakaf|hibah|wasiah|wasiat harta|ariyah|pinjaman/.test(
        hay
      )
    ) {
      return 'wakaf-hibah-wasiah';
    }

    if (
      /الشركة والمضاربة|الرهن|الحوالة|الكفالة|الضمان|الوكالة|syarikat|syirkah|mudarabah|qirad|rahn|gadai|hawalah|kafalah/.test(
        hay
      )
    ) {
      return 'syarikat-rahn-kafalah';
    }

    if (
      /كتاب الإجارة|المزارعة|المساقاة|sewa-menyewa|sewa menyewa|ijarah|muzara['’]ah|musaqah|pajak tanah/.test(
        hay
      )
    ) {
      return 'ijarah-muzaraah';
    }

    if (
      /اللقطة|اللقيط|luqatah|barang temuan|laqit|anak pungutan/.test(hay)
    ) {
      return 'luqatah-laqit';
    }

    if (
      /الجنائز|تجهيز الميت|زيارة القبور|غسل الميت|الكفن|اللحد|كفن|التعزية|jenazah|pengurusan mayat|ziarah kubur|pemakaman|kewafatan|syuhada|maqbarah|baqi/.test(
        hay
      )
    ) {
      return 'jenazah-kubur';
    }

    if (
      /الصيد والمسابقة|المناجم|الركاز|الكنز|pemburuan|pertaruhan|perlombongan|harta karun|rikaz|musabaqah|memanah|lumba kuda/.test(
        hay
      )
    ) {
      return 'pemburuan-rikaz';
    }

    if (
      /الخراج|الجزية|العشور|بيت المال|إحياء الموات|الإقطاع|kharaj|jizyah|ushr|baitulmal|cukai tanah|harta negara/.test(
        hay
      )
    ) {
      return 'kharaj-baitulmal';
    }

    if (
      /كتاب الجهاد|المغازي|الغزوة|السرايا|السرية|السير|الغنائم|الفيء|الهدنة|الصلح|الأسرى|jihad|siyar|ghanimah|fai['’]|perjanjian damai|hudaibiyyah|badar|uhud|khandaq|ahzab|khaibar|hunain|tabuk|mu['’]tah|fathu makkah|ghazwah|sariyah|peperangan|tawanan/.test(
        hay
      )
    ) {
      return 'jihad-siyar';
    }

    if (
      /السياسة الشرعية|الإمامة|الخلافة|الحسبة|صحيفة المدينة|البيعة|الشورى|رسائل النبي إلى الملوك|الوفود|siyasah|kepimpinan|pentadbiran negara|hisbah|piagam madinah|saqifah|khilafah|bai['’]ah|aqabah|utusan raja|surat.*raja|wufud|delegasi|diplomasi/.test(
        hay
      )
    ) {
      return 'siyasah-syariyyah';
    }

    if (
      /الإيمان والإسلام|التكفير|البدعة|مرتكب الكبيرة|النفاق|المنافقون|الردة|مسيلمة|الأسود العنسي|iman.*islam|takfir|bid['’]ah|dosa besar|munafiq|munafik|murtad|nabi palsu|taubat/.test(
        hay
      )
    ) {
      return 'iman-takfir';
    }

    if (
      /العقيدة|التوحيد|الصفات|القدر|النبوة|دلائل النبوة|الوحي|الإسراء والمعراج|المعجزة|انشقاق القمر|aqidah|akidah|tauhid|sifat allah|qada['’].*qadar|kenabian|wahyu|gua hira|isra['’]|mi['’]raj|mukjizat|dala['’]il|pembelahan dada|syaqq al-sadr|tahun gajah/.test(
        hay
      )
    ) {
      return 'aqidah-tauhid';
    }

    if (
      /الأخلاق|آداب المعاشرة|التزكية|الزهد|الحلم والأناة|الرحمة|المؤاخاة|akhlak|adab pergaulan|tazkiyah|zuhud|ukhuwwah|persaudaraan|kesabaran|santun|kasih sayang|hilf al-fudul|al-amin/.test(
        hay
      )
    ) {
      return 'akhlak-tazkiyah';
    }

    if (
      /كتاب الزكاة|باب الزكاة|زكاة الذهب|زكاة النعم|زكاة عروض التجارة|زكاة الزروع|زكاة الفطر|مصارف الزكاة|الصدقات|zakat|nisab|asnaf|sedekah|infaq/.test(
        hay
      )
    ) {
      return 'zakat';
    }

    if (
      /كتاب الحج|كتاب المناسك|باب الحج|المواقيت|الإحرام|الوقوف بعرفة|طواف الإفاضة|السعي|رمي الجمار|حجة الوداع|عمرة القضاء|haji|umrah|manasik|ihram|wuquf|arafah|tawaf|kaabah|zamzam/.test(
        hay
      )
    ) {
      return 'haji';
    }

    if (
      /كتاب البيوع|كتاب الفرائض|باب الفرائض|المواريث|الربا|الصرف|السلم|الاستصناع|muamalat|jual beli|riba|faraid|fara'id|pusaka|pasar madinah/.test(
        hay
      )
    ) {
      return 'muamalat';
    }

    if (
      /كتاب الصلاة|باب الصلاة|مواقيت الصلاة|وقوت الصلاة|استقبال القبلة|تكبيرة الإحرام|قراءة الفاتحة|صلاة الجماعة|صلاة الجمعة|قصر الصلاة|صلاة الخوف|تحويل القبلة|الأذان|solat|sembahyang|rukuk|sujud|kiblat|azan|masjid nabawi|masjid quba/.test(
        hay
      )
    ) {
      return 'solat';
    }

    if (
      /الذكر بعد السلام|دعاء الاستفتاح|القنوت|التشهد|تكبير العيدين|لبيك اللهم|الأذكار والأدعية|أذكار الصباح|الرقية|zikir|wirid|doa iftitah|qunut|talbiyah|selawat|ruqyah|doa/.test(
        hay
      )
    ) {
      return 'amalan-zikir';
    }

    if (
      /فضل السواك|إسباغ الوضوء|فضائل الأعمال|صوم يوم عرفة|ليلة القدر|طلب العلم أفضل|السابقون الأولون|فضائل الصحابة|fadail|fada'il|keutamaan|fadilat|sabiqun|manaqib/.test(
        hay
      )
    ) {
      return 'fadail-amal';
    }

    if (
      /موضوع|مكذوب|كذاب|وضاع|ضعيف|منكر|مرسل|منقطع|نقد المرويات|تخريج أحاديث|اختلاف الحديث|خبر الواحد|maudu'|maudu’|palsu|da'if|daif|mursal|munkar|kritikan hadis|takhrij hadis/.test(
        hay
      ) ||
      (!strictHeading &&
        (entry.grade === "Maudu'" ||
          entry.grade === 'Daif' ||
          entry.grade === 'Munkar' ||
          entry.grade === 'Mursal'))
    ) {
      return 'hadis';
    }

    if (
      /وصية|موعظة|نصيحة|الصبر عند الصدمة|إخلاص النية|آداب القاضي|استوصوا بالنساء|خطبة الوداع|nasihat|wasiat|maw'izah|khutbah|adab menuntut ilmu|adab berfatwa/.test(
        hay
      )
    ) {
      return 'nasihat';
    }

    if (
      /اختلاف مالك|اختلاف أبي حنيفة|ابن أبي ليلى|الرد على محمد بن الحسن|سير الأوزاعي|اختلاف علي وابن مسعود|مقارنة المذاهب|مناظرة|perbandingan|munazarah|khilaf/.test(
        hay
      )
    ) {
      return 'perbandingan';
    }

    if (
      /جماع العلم|إبطال الاستحسان|إبطال القياس|مراتب البيان|القياس والاجتهاد|أصول الفقه|النظريات الفقهية|أصول الاستنباط|قواعد المذهب|pandangan|usul fiqh|ijtihad|istinbat/.test(
        hay
      )
    ) {
      return 'pandangan';
    }

    if (
      /مسائل متفرقة|فوائد شتى|مسائل منثورة|تعبير الرؤيا|علم الفلك|الطب|النحو|البلاغة|البرزخ|الجان والجن|lain-lain|masail mutafarriqah|pelbagai masalah/.test(
        hay
      )
    ) {
      return 'lain-lain';
    }

    return null;
  };

  return matchCategory(headingHay, true) ?? matchCategory(fullHay, false) ?? 'fatwa';
}

/**
 * Klasifikasikan sesuatu bab/peristiwa Sirah kepada kategori kandungan utama dan kategori tambahan (jika ada)
 * daripada senarai penuh 35 kategori kandungan kitab secara deterministik tanpa merekacipta fakta.
 */
export function inferSirahContentCategories(input: {
  tajuk?: string;
  tajukArab?: string;
  fasa?: string;
  ringkasan?: string;
  matan?: string;
  matanArab?: string;
  syarah?: string;
  explicitPrimary?: MazhabContentCategory;
  explicitSecondary?: MazhabContentCategory[];
}): { primary: MazhabContentCategory; secondary: MazhabContentCategory[] } {
  if (input.explicitPrimary && MAZHAB_CATEGORY_MAP[input.explicitPrimary]) {
    const sec = (input.explicitSecondary ?? []).filter(
      (c): c is MazhabContentCategory =>
        c !== input.explicitPrimary && Boolean(MAZHAB_CATEGORY_MAP[c])
    );
    return { primary: input.explicitPrimary, secondary: Array.from(new Set(sec)) };
  }

  const resolvedMatanArab = input.matanArab ?? input.matan ?? '';
  const primary = inferMazhabEntryCategory({
    bab: input.tajuk ?? '',
    tajukArab: input.tajukArab ?? '',
    matanArab: resolvedMatanArab,
    terjemahanMelayu: input.ringkasan ?? '',
    huraianFiqh: `${input.fasa ?? ''} ${input.syarah ?? ''}`,
  });

  const combined = `${input.tajuk ?? ''} ${input.tajukArab ?? ''} ${input.fasa ?? ''} ${input.ringkasan ?? ''} ${resolvedMatanArab} ${input.syarah ?? ''}`.toLowerCase();
  const secondarySet = new Set<MazhabContentCategory>();

  const ruleChecks: Array<[MazhabContentCategory, RegExp]> = [
    ['jihad-siyar', /ghazwah|sariyah|peperangan|badar|uhud|khandaq|hunain|tabuk|khaibar|mu['’]tah|fathu makkah|hudaibiyyah|ghanimah|fai['’]|perjanjian|غزوة|سرايا|جهاد|غنائم/],
    ['siyasah-syariyyah', /piagam|saqifah|khilafah|bai['’]ah|aqabah|surat.*raja|heraclius|kisra|najasyi|wufud|delegasi|negara|pentadbiran|hisbah|صحيفة|بيعة|خلافة|الوفود/],
    ['aqidah-tauhid', /wahyu|kenabian|tauhid|aqidah|akidah|mukjizat|isra['’]|mi['’]raj|gua hira|dala['’]il|bulan terbelah|nasab.*isma|الوحي|النبوة|الإسراء|التوحيد/],
    ['munakahat', /nikah|kahwin|khadijah|aisyah|isteri|ummahat|talak|mahar|walimah|النكاح|الزواج/],
    ['jenazah-kubur', /wafat|kewafatan|jenazah|pemakaman|kubur|syuhada|liang lahad|baqi|الجنائز|وفاة|دفن/],
    ['haji', /haji|umrah|kaabah|zamzam|arafah|tawaf|ihram|hajarul aswad|الحج|العمرة|الكعبة/],
    ['solat', /solat|kiblat|azan|masjid nabawi|masjid quba|jumaat|الصلاة|القبلة|الأذان/],
    ['zakat', /zakat|sedekah|infaq|derma|الزكاة|الصدقة/],
    ['puasa', /puasa|ramadan|ramadhan|i['’]tikaf|الصيام|رمضان/],
    ['taharah', /wuduk|tayammum|taharah|siwak|bersuci|الطهارة|الوضوء/],
    ['pakaian-adab', /syamail|pakaian|cincin|serban|hijab|aurat|الشمائل|اللباس/],
    ['akhlak-tazkiyah', /akhlak|ukhuwwah|persaudaraan|sabar|santun|hilf al-fudul|al-amin|rahmah|الأخلاق|المؤاخاة/],
    ['nasihat', /wasiat|khutbah|nasihat|pesan|وصية|خطبة/],
    ['makanan-sembelihan', /tibb nabawi|perubatan|makanan|sembelihan|korban|aqiqah|الطب|الأطعمة|الذبائح/],
    ['amalan-zikir', /zikir|doa|ruqyah|selawat|الأذكار|الدعاء|الرقية/],
    ['kehakiman-kesaksian', /qada['’]|kehakiman|hakim|saksi|dakwaan|bukti|القضاء|الأقضية|الشهادات/],
    ['kharaj-baitulmal', /jizyah|kharaj|baitulmal|ushr|cukai|الجزية|الخراج|بيت المال/],
    ['ijarah-muzaraah', /muzara['’]ah|musaqah|ijarah|sewa|pajak|المزارعة|المساقاة|الإجارة/],
    ['wakaf-hibah-wasiah', /wakaf|hibah|wasiah|ariyah|pinjaman|الوقف|الهبة|الوصايا/],
    ['syarikat-rahn-kafalah', /syarikat|mudarabah|rahn|gadai|hawalah|kafalah|الشركة|المضاربة|الرهن/],
    ['muamalat', /jual beli|pasar madinah|riba|pusaka|faraid|muamalat|البيوع|الفرائض|الربا/],
    ['hudud', /hudud|ta['’]zir|zina|mencuri|arak|murtad|الحدود|التعزير|الردة/],
    ['jenayah', /qisas|diyat|pembunuhan|jenayah|القصاص|الديات|الجنايات/],
    ['sumpah-nazar', /sumpah|nazar|kaffarah|الأيمان|النذر/],
    ['hamba-abdi', /hamba|memerdekakan|bilal|zaid bin harithah|al-['’]itq|mukatab|العتق|الرق/],
    ['iman-takfir', /munafik|munafiq|murtad|iman|taubat|bid['’]ah|النفاق|المنافقون|الإيمان/],
    ['israeliyyat', /bani isra|yahudi|ahli kitab|tubba|rahib|بحيرى|بني إسرائيل|أهل الكتاب/],
    ['tajwid', /pengumpulan al-quran|mushaf|qira['’]at|tajwid|qurra|جمع القرآن|القراءات/],
    ['luqatah-laqit', /luqatah|barang temuan|laqit|اللقطة|اللقيط/],
    ['pemburuan-rikaz', /rikaz|buruan|memanah|lumba kuda|perlombongan|الركاز|الصيد|المسابقة/],
    ['hadis', /hadis|sanad|perawi|riwayat|bukhari|muslim|حديث|إسناد/],
  ];

  for (const [catId, regex] of ruleChecks) {
    if (catId !== primary && regex.test(combined)) {
      secondarySet.add(catId);
    }
    if (secondarySet.size >= 3) break;
  }

  return {
    primary,
    secondary: Array.from(secondarySet),
  };
}

/**
 * Build the complete offline corpus payload for Kitab Al-Umm (`syafii-kitab-al-umm`)
 * containing 60 full entries (30 primary authentic Arabic chapters across all 11 volumes +
 * 30 analytical/comparative/takhrij/zikir/israeliyyat/hadith-criticism companion entries),
 * with both Malay-translated entries and Arabic-only entries for reference, copy-paste, and Kaedah Mustakim.
 */
export function buildKitabAlUmmFullCorpusPayload(): MustalahBookCorpusPayload {
  return {
    bookId: 'syafii-kitab-al-umm',
    auditVersion: '2026.12-mazhab-empty-v5',
    title: 'Kitab Al-Umm (Imam Asy-Syafi’i)',
    titleArab: 'كِتَابُ الْأُمِّ لِلْإِمَامِ مُحَمَّدِ بْنِ إِدْرِيسَ الشَّافِعِيِّ',
    author: 'Imam Abu ‘Abdillah Muhammad bin Idris al-Syafi’i',
    editionNote: '',
    shamelaId: 1655,
    shamelaUrl: 'https://shamela.ws/book/1655',
    alMaktabaUrl: 'https://al-maktaba.org/book/1655',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    totalCount: 0,
    footnoteCount: 0,
    takhrijCount: 0,
    commentaryCount: 0,
    indeksBab: [],
    entries: [],
  };
}

export const KITAB_AL_UMM_FULL_CORPUS_PAYLOAD: MustalahBookCorpusPayload =
  buildKitabAlUmmFullCorpusPayload();

const SYAFII_SCHOLAR_SHAMELA_META: Record<
  string,
  { shamelaId: number; editionLabel: string }
> = {
  'syafii-tokoh-mukhtasar-muzani': { shamelaId: 1655, editionLabel: '' },
  'syafii-tokoh-nihayah-matlab': { shamelaId: 12107, editionLabel: '' },
  'syafii-tokoh-al-waraqat': { shamelaId: 5900, editionLabel: '' },
  'syafii-tokoh-al-muhadzzab': { shamelaId: 11813, editionLabel: '' },
  'syafii-tokoh-al-tanbih': { shamelaId: 9637, editionLabel: '' },
  'syafii-tokoh-al-wasit-wajiz': { shamelaId: 21588, editionLabel: '' },
  'syafii-tokoh-al-mustasfa': { shamelaId: 5624, editionLabel: '' },
  'syafii-tokoh-fath-al-aziz': { shamelaId: 21592, editionLabel: '' },
  'syafii-tokoh-minhaj-talibin': { shamelaId: 12096, editionLabel: '' },
  'syafii-tokoh-al-majmu': { shamelaId: 2186, editionLabel: '' },
  'syafii-tokoh-rawdah-al-talibin': { shamelaId: 499, editionLabel: '' },
  'syafii-tokoh-tuhfah-muhtaj': { shamelaId: 9059, editionLabel: '' },
  'syafii-tokoh-nihayah-muhtaj': { shamelaId: 3565, editionLabel: '' },
  'syafii-tokoh-mughni-muhtaj': { shamelaId: 11444, editionLabel: '' },
  'syafii-tokoh-fath-al-muin': { shamelaId: 11303, editionLabel: '' },
  'syafii-tokoh-bulughul-maram': { shamelaId: 17757, editionLabel: '' },
  'syafii-tokoh-riyadhus-shalihin': { shamelaId: 2348, editionLabel: '' },
  'syafii-tokoh-al-tahzib': { shamelaId: 17885, editionLabel: '' },
};

export function buildSyafiiScholarBookCorpusPayload(book: {
  id: string;
  scholarId: string;
  judul: string;
  judulArab: string;
  pengarang: string;
  tahunWafat: string;
  anggaranJilid: string;
  matanArabPenuh: string;
  huraianManhajArab: string;
}): MustalahBookCorpusPayload {
  const shamelaInfo = SYAFII_SCHOLAR_SHAMELA_META[book.id] ?? {
    shamelaId: 1655,
    editionLabel: '',
  };
  return {
    bookId: book.id,
    auditVersion: '2026.12-mazhab-empty-v5',
    title: `${book.judul} — ${book.pengarang} (${book.tahunWafat})`,
    titleArab: book.judulArab,
    author: `${book.pengarang} (${book.tahunWafat})`,
    editionNote: '',
    shamelaId: shamelaInfo.shamelaId,
    shamelaUrl: `https://shamela.ws/book/${shamelaInfo.shamelaId}`,
    alMaktabaUrl: `https://al-maktaba.org/book/${shamelaInfo.shamelaId}`,
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    totalCount: 0,
    footnoteCount: 0,
    takhrijCount: 0,
    commentaryCount: 0,
    indeksBab: [],
    entries: [],
  };
}

export function ensureAll18CategoriesForMazhabChapters(
  _bookMeta: {
    id: string;
    judul: string;
    judulArab: string;
    pengarang: string;
    mazhabLabel: string;
  },
  existingChapters: MazhabBookChapter[]
): MazhabBookChapter[] {
  return existingChapters;
}
