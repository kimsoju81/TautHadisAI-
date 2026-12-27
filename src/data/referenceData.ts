export interface ReferenceSource {
  id: string;
  nama: string;
  namaArab?: string;
  peringkat: 'Perisian Desktop & Arkib' | 'Malaysia' | 'Antarabangsa';
  format: string;
  url: string;
  ringkasan: string;
  ciriUtama: string[];
  panduanAkses: string;
}

export const REFERENCE_SOURCES: ReferenceSource[] = [
  {
    id: 'gawami-alkalem',
    nama: 'Gawami AlKalem v4.5 (Jawami’ Al-Kalim)',
    namaArab: 'برنامج جوامع الكلم ٤.٥',
    peringkat: 'Perisian Desktop & Arkib',
    format: 'Pemasang Luar Talian (ZIP / Perisian Desktop)',
    url: '',
    ringkasan:
      'Ensiklopedia perisian hadis paling menyeluruh versi 4.5 yang menjadi penanda aras dalam kajian takhrij hadis, penilaian sanad, dan pangkalan data Rijal Al-Hadith secara luar talian.',
    ciriUtama: [
      'Menghimpunkan lebih 1,400 kitab sumber asal hadis, syarah, tafsir, akidah, fikah serta ratusan manuskrip (makhtutat) nadir.',
      'Sistem takhrij dan hukum hadis automatik yang membezakan Sahih, Hasan, dan Da’if bersama ulasan para imam hadis.',
      'Pangkalan data puluhan ribu perawi (Rijal Al-Hadith) lengkap dengan istilah Jarh wa Ta’dil daripada Al-Hafiz Ibnu Hajar dan ulama mutaqaddimin.',
      'Carian tematik (Al-Mawdu’i) serta teks Arab berbaris penuh (masykul) bersama graf perbandingan jalur sanad (mutaba’at & syawahid).',
    ],
    panduanAkses:
      'Boleh diperoleh dalam bentuk pakej fail ZIP pemasangan luar talian pada sistem Windows. Sahkan integriti fail sebelum pemasangan.',
  },
  {
    id: 'haditssoft-4',
    nama: 'HaditsSoft 4.0.0.0',
    namaArab: 'برنامج حديث سوفت ٤.٠.٠.٠',
    peringkat: 'Perisian Desktop & Arkib',
    format: 'Arkib Pemasang Windows (EXE / ZIP — ±34.2 MB)',
    url: '',
    ringkasan:
      'Perisian klasik kajian hadis desktop versi 4.0.0.0 yang ringan dan pantas untuk carian matan, analisis perawi, serta latihan takhrij hadis bagi pelajar pengajian Islam dan penyelidik.',
    ciriUtama: [
      'Memuatkan koleksi kitab matan utama termasuk Kutub Sittah dan kitab-kitab sunan terpilih dengan carian kata kunci pantas.',
      'Paparan berkod warna bagi nama-nama perawi dalam sanad dengan pautan terus ke profil biografi ringkas perawi.',
      'Menu klik kanan pantas untuk menyalin nama kitab, tajuk bab, matan hadis, dan rujukan biografi ke dokumen kajian.',
      'Sokongan bacaan audio (Text-to-Speech) serta penyimpanan arkib pemasang (`haditssoft_4.0.0.0.exe` / ZIP) untuk rujukan luar talian.',
    ],
    panduanAkses:
      'Tersedia sebagai arkib warisan pemasang luar talian di bawah pakej `SetupHaditsSoft` (ZIP/EXE). Pada Windows 10/11, jalankan menggunakan mod keserasian (Compatibility Mode) jika diperlukan.',
  },
  {
    id: 'maktabah-waqfeya',
    nama: 'Al-Maktabah Al-Waqfeya',
    namaArab: 'المكتبة الوقفية',
    peringkat: 'Antarabangsa',
    format: 'Arkib PDF Imbasan Cetakan Asal',
    url: 'https://waqfeya.net/',
    ringkasan:
      'Arkib kitab-kitab Arab dalam format PDF yang diimbas (scanned) daripada cetakan asal yang muktabar, lengkap dengan maklumat penerbit, pentahkik (muhaqqiq), dan nombor halaman yang selari dengan kitab fizikal.',
    ciriUtama: [
      'Sangat penting untuk semakan silang akademik (tawthiq) supaya rujukan jilid dan muka surat tepat seperti kitab bercetak.',
      'Memaparkan kad katalog lengkap termasuk nama pentahkik, tahun terbitan, dan nama penerbit.',
      'Muat turun percuma bagi ribuan jilid kitab hadis seperti Fathul Bari, Syarah Sahih Muslim, dan Tahdzib Al-Kamal.',
    ],
    panduanAkses:
      'Layari portal waqfeya.net untuk mencari dan memuat turun naskhah PDF beresolusi tinggi sebagai rujukan silang kepada teks digital.',
  },
  {
    id: 'myhadith-jakim',
    nama: 'MyHadith JAKIM',
    peringkat: 'Malaysia',
    format: 'Portal Rasmi Web (Bahasa Malaysia)',
    url: 'https://myhadith.islam.gov.my/',
    ringkasan:
      'Portal rasmi hadis kendalian Jabatan Kemajuan Islam Malaysia (JAKIM). Memaparkan teks Arab, terjemahan Bahasa Melayu baku, pengajaran hadis, serta status hukum hadis yang disahkan.',
    ciriUtama: [
      'Terjemahan rasmi dalam Bahasa Malaysia yang teliti, kemas, dan sesuai dengan konteks masyarakat Malaysia.',
      'Disertakan syarah ringkas, pengajaran hadis, serta rujukan semakan status hadis yang tular di media sosial.',
      'Rujukan berautoriti bagi pendidik, pendakwah, dan masyarakat awam di Malaysia.',
    ],
    panduanAkses:
      'Akses percuma melalui myhadith.islam.gov.my untuk carian hadis, artikel kajian hadis, dan maklum balas status hadis.',
  },
  {
    id: 'semak-hadis',
    nama: 'Semak Hadis',
    peringkat: 'Malaysia',
    format: 'Platform Semakan Status Hadis (Bahasa Malaysia)',
    url: 'https://semakhadis.com/',
    ringkasan:
      'Platform carian pantas untuk menyemak status hadis (Sahih, Hasan, Da’if, atau Palsu/Maudu’) berdasarkan penilaian ulama hadis muktabar, lengkap dengan kod warna yang jelas.',
    ciriUtama: [
      'Penandaan status hadis yang jelas berserta ulasan ulama dan sumber kitab rujukan asal.',
      'Membantu masyarakat mengenal pasti hadis palsu dan tidak sahih sebelum dikongsikan.',
      'Antara muka ringkas dan mesra carian kata kunci Bahasa Melayu.',
    ],
    panduanAkses:
      'Layari semakhadis.com dan masukkan kata kunci atau potongan matan hadis untuk menyemak status darjatnya.',
  },
  {
    id: 'hadis-my',
    nama: 'Hadis.my',
    peringkat: 'Malaysia',
    format: 'Portal Ensiklopedia 9 Kitab (Bahasa Malaysia)',
    url: 'https://hadis.my/',
    ringkasan:
      'Menghimpunkan lebih 62,000 hadis daripada 9 kitab utama (Kutub Tis’ah) termasuk Sahih Al-Bukhari, Sahih Muslim, Sunan Empat, Musnad Ahmad, Muwatta’ Malik, dan Sunan Ad-Darimi dengan terjemahan Bahasa Melayu.',
    ciriUtama: [
      'Liputan luas lebih 62,000 riwayat daripada 9 kitab hadis utama dalam satu portal pantas.',
      'Menyediakan teks Arab asal bersama terjemahan Bahasa Melayu serta rujukan nombor hadis.',
      'Mesra pembaca peranti mudah alih dan desktop untuk rujukan pantas harian.',
    ],
    panduanAkses:
      'Akses terus di https://hadis.my/ untuk menelusuri 9 kitab hadis utama secara percuma.',
  },
  {
    id: 'sunnah-com',
    nama: 'Sunnah.com',
    peringkat: 'Antarabangsa',
    format: 'Portal Global (Arab & Inggeris)',
    url: 'https://sunnah.com/',
    ringkasan:
      'Rujukan hadis paling meluas di peringkat global yang menyediakan teks penuh bahasa Arab beserta terjemahan bahasa Inggeris dan sistem penomboran hadis yang tersusun.',
    ciriUtama: [
      'Menyediakan perbandingan nombor hadis antarabangsa (In-book reference, USC-MSA, dan nombor kitab).',
      'Memaparkan penilaian darjat hadis (seperti Darussalam, Al-Albani, dan Syu’aib Al-Arnauth).',
      'Sangat berguna bagi kajian rentas bahasa Arab–Inggeris dan semakan indeks bab kitab.',
    ],
    panduanAkses:
      'Layari sunnah.com untuk rujukan silang penomboran antarabangsa bagi Kutub Sittah dan kitab hadis masyhur lain.',
  },
];
