/**
 * Skrip Penukaran Korpus Teks Indonesia (ID) kepada Bahasa Melayu Malaysia (MS)
 * Ciri-ciri utama:
 * 1. Traversal rekursif JSON (hanya mengubah nilai string, kunci/ID/URL/metadata tidak diusik).
 * 2. Susunan kamus daripada frasa paling panjang ke paling pendek (longest-first).
 * 3. Word boundaries (\b) dan pengekal kes (case-preserving: Capitalized, ALL CAPS, lowercase).
 * 4. Fungsi dry-run (pratonton perubahan) & laporan log audit.
 * 5. Integrasi IndexedDB (indexedDB.open, readwrite transaction, cursor iteration, batch update).
 */

const fs = require('fs');
const path = require('path');

// Senarai Kamus Pemetaan ID -> MS (Disusun dari frasa terpanjang ke terpendek)
// Nota pelbagai pilihan (multi-option /) menggunakan pilihan utama pertama atau konteks terbaik.
const MAPPING_TABLE = [
  // Frasa majmuk panjang (3 perkataan atau lebih)
  { id: 'Pondok Pesantren', ms: 'Sekolah Pondok' },
  { id: 'Kitab Kuning / Kitab Gundul', ms: 'Kitab Turath' },
  { id: 'Kitab Kuning', ms: 'Kitab Turath' },
  { id: 'Kitab Gundul', ms: 'Kitab Turath' },
  { id: 'Muzakarah Hukum / Fatwa', ms: 'Muzakarah Hukum' },
  { id: 'Kenduri Kahwin / Walimatulurus', ms: 'Kenduri Kahwin' },
  { id: 'Pendaftar Nikah / Tok Kadi', ms: 'Pendaftar Nikah' },
  { id: 'Menziarahi Kematian', ms: 'Menziarahi Kematian' },
  { id: 'Terjemahan Harfiah (Dhabit)', ms: 'Terjemahan Harfiah' },

  // Frasa 2 perkataan
  { id: 'Zakat Mal', ms: 'Zakat Harta' },
  { id: 'Jinayat / Pidana Islam', ms: 'Jenayah Syariah' },
  { id: 'Pidana Islam', ms: 'Jenayah Syariah' },
  { id: 'Gugat Cerai', ms: 'Tebus Talak' },
  { id: 'Masa Tunggu', ms: 'Idah' },
  { id: 'Adu Domba', ms: 'Batu Api' },
  { id: 'Iri Dengki', ms: 'Hasad Dengki' },
  { id: 'Rendah Hati', ms: 'Rendah Diri' },
  { id: 'Prasangka Baik', ms: 'Bersangka Baik' },
  { id: 'Menunjuk-nunjuk', ms: 'Menunjuk-nunjuk' },
  { id: 'Wang yang dipinjamkan', ms: 'Wang yang dipinjamkan' },
  { id: 'Tanah Perkuburan', ms: 'Tanah Perkuburan' },
  { id: 'Kain Kafan', ms: 'Kain Kapan' },
  { id: 'Liang Lahat', ms: 'Liang Lahad' },
  { id: 'Melontar Jumrah', ms: 'Melontar Jamrah' },
  { id: 'Ijab Qabul', ms: 'Ijab Kabul' },
  { id: 'Mas Kahwin', ms: 'Mas Kahwin' },
  { id: 'Keluar Islam', ms: 'Murtad' },
  { id: 'Ushul Fiqih', ms: 'Usul Fikah' },
  { id: 'Najis Mughollazhoh', ms: 'Najis Mughallazah' },
  { id: 'Sekolah Pondok', ms: 'Sekolah Pondok' },
  { id: 'Pondok Pesantren', ms: 'Sekolah Pondok' },
  { id: 'Kelas Agama / Kuliah', ms: 'Kelas Agama' },
  { id: 'Muzakarah Hukum / Fatwa', ms: 'Muzakarah Hukum' },
  { id: 'Dugaan / Ujian', ms: 'Dugaan' },
  { id: 'Faedah Bank', ms: 'Faedah Bank' },
  { id: 'Bunga Bank', ms: 'Faedah Bank' },

  // Perkataan tunggal / frasa pendek (diisih mengikut panjang menurun)
  { id: 'Membutuhkan', ms: 'Memerlukan' },
  { id: 'Kebutuhan', ms: 'Keperluan' },
  { id: 'Pesantren', ms: 'Sekolah Pondok' },
  { id: 'Pemakaman', ms: 'Tanah Perkuburan' },
  { id: 'Kuburan', ms: 'Tanah Perkuburan' },
  { id: 'Resepsi', ms: 'Kenduri Kahwin' },
  { id: 'Walimah', ms: 'Kenduri Kahwin' },
  { id: 'Pernikahan', ms: 'Perkahwinan' },
  { id: 'Nikah', ms: 'Kahwin' },
  { id: 'Lamaran', ms: 'Meminang' },
  { id: 'Khitbah', ms: 'Pertunangan' },
  { id: 'Mahar', ms: 'Mas Kahwin' },
  { id: 'Ruju', ms: 'Rujuk' },
  { id: 'Iddah', ms: 'Idah' },
  { id: 'Khulu', ms: 'Khuluk' },
  { id: 'Poligini', ms: 'Poligami' },
  { id: 'Jinayat', ms: 'Jenayah Syariah' },
  { id: 'Qishash', ms: 'Qisas' },
  { id: 'Denda', ms: 'Diyat' },
  { id: 'Ta\'zir', ms: 'Takzir' },
  { id: 'Tazir', ms: 'Takzir' },
  { id: 'Qadhi', ms: 'Kadi' },
  { id: 'Penghulu', ms: 'Pendaftar Nikah' },
  { id: 'Mayit', ms: 'Mayat' },
  { id: 'Melayat', ms: 'Menziarahi Kematian' },
  { id: 'Tahlilan', ms: 'Majlis Tahlil' },
  { id: 'Umroh', ms: 'Umrah' },
  { id: 'Ihrom', ms: 'Ihram' },
  { id: 'Thowaf', ms: 'Tawaf' },
  { id: 'Sa\'i', ms: 'Saei' },
  { id: 'Sai', ms: 'Saei' },
  { id: 'Tahallul', ms: 'Tahalul' },
  { id: 'Kurban', ms: 'Korban' },
  { id: 'Qurban', ms: 'Korban' },
  { id: 'Aqiqah', ms: 'Akikah' },
  { id: 'Khitan', ms: 'Berkhatan' },
  { id: 'Sunat', ms: 'Berkhatan' },
  { id: 'Tata Krama', ms: 'Tata Tertib' },
  { id: 'Silaturahmi', ms: 'Silaturahim' },
  { id: 'Ghibah', ms: 'Mengumpat' },
  { id: 'Menggunjing', ms: 'Mengumpat' },
  { id: 'Namimah', ms: 'Batu Api' },
  { id: 'Hasad', ms: 'Hasad Dengki' },
  { id: 'Takabur', ms: 'Takbur' },
  { id: 'Riya', ms: 'Riak' },
  { id: 'Pamer', ms: 'Menunjuk-nunjuk' },
  { id: 'Bangga Diri', ms: 'Ujub' },
  { id: 'Tawadhu', ms: 'Tawaduk' },
  { id: 'Qana\'ah', ms: 'Qanaah' },
  { id: 'Qonaah', ms: 'Qanaah' },
  { id: 'Wara\'', ms: 'Warak' },
  { id: 'Wirai', ms: 'Warak' },
  { id: 'Introspeksi', ms: 'Muhasabah Diri' },
  { id: 'Istiqomah', ms: 'Istiqamah' },
  { id: 'Husnudzon', ms: 'Husnuzon' },
  { id: 'Mengabarkan', ms: 'Memberitahu' },
  { id: 'Kerudung', ms: 'Tudung' },
  { id: 'Jilbab', ms: 'Tudung' },
  { id: 'Cadar', ms: 'Purdah' },
  { id: 'Sarung', ms: 'Kain Pelikat' },
  { id: 'Peci', ms: 'Songkok' },
  { id: 'Mukena', ms: 'Telekung' },
  { id: 'Rukuh', ms: 'Telekung' },
  { id: 'Sajadah', ms: 'Sejadah' },
  { id: 'Mushaf', ms: 'Mashaf' },
  { id: 'Al-Qur\'an', ms: 'Al-Quran' },
  { id: 'Pundak', ms: 'Bahu' },
  { id: 'Pahaman', ms: 'Fahaman' },
  { id: 'Paham', ms: 'Faham' },
  { id: 'Juzuk', ms: 'Juzuk' },
  { id: 'Juz', ms: 'Juzuk' },
  { id: 'Makhroj', ms: 'Makhraj' },
  { id: 'Qira\'at', ms: 'Qiraat' },
  { id: 'Qiroah', ms: 'Qiraat' },
  { id: 'Terjemah', ms: 'Terjemahan' },
  { id: 'Muamalah', ms: 'Muamalat' },
  { id: 'Utang', ms: 'Hutang' },
  { id: 'Piutang', ms: 'Wang yang dipinjamkan' },
  { id: 'Gadai', ms: 'Gadaian' },
  { id: 'Rahn', ms: 'Ar-Rahnu' },
  { id: 'Sewa', ms: 'Sewaan' },
  { id: 'Ujrah', ms: 'Upah' },
  { id: 'Infaq', ms: 'Infak' },
  { id: 'Waqaf', ms: 'Wakaf' },
  { id: 'Faraidh', ms: 'Faraid' },
  { id: 'Maupun', ms: 'Mahupun' },
  { id: 'Mau', ms: 'Mahu' },
  { id: 'Karena', ms: 'Kerana' },
  { id: 'Yaitu', ms: 'Iaitu' },
  { id: 'Rasululloh', ms: 'Rasulullah' },
  { id: 'Cobaan', ms: 'Dugaan' },
  { id: 'Butuh', ms: 'Perlu' },
  { id: 'Kewajiban', ms: 'Kewajipan' },
  { id: 'Shalat', ms: 'Solat' },
  { id: 'Sholat', ms: 'Solat' },
  { id: 'Roka\'at', ms: 'Rakaat' },
  { id: 'Rakaat', ms: 'Rakaat' },
  { id: 'Wudhu', ms: 'Wuduk' },
  { id: 'Wudlu', ms: 'Wuduk' },
  { id: 'Tayammum', ms: 'Tayamum' },
  { id: 'Hadats', ms: 'Hadas' },
  { id: 'Jinabat', ms: 'Janabah' },
  { id: 'Istinja', ms: 'Istinjak' },
  { id: 'Adzan', ms: 'Azan' },
  { id: 'Iqomah', ms: 'Ikamat' },
  { id: 'Iqamah', ms: 'Ikamat' },
  { id: 'Qiblat', ms: 'Kiblat' },
  { id: 'Khotbah', ms: 'Khutbah' },
  { id: 'Jamaah', ms: 'Jemaah' },
  { id: 'Ma\'mum', ms: 'Makmum' },
  { id: 'Mamum', ms: 'Makmum' },
  { id: 'Imamat', ms: 'Imamah' },
  { id: 'Dzikir', ms: 'Zikir' },
  { id: 'Do\'a', ms: 'Doa' },
  { id: 'Doa', ms: 'Doa' },
  { id: 'Ganjaran', ms: 'Pahala' },
  { id: 'Surga', ms: 'Syurga' },
  { id: 'Sorga', ms: 'Syurga' },
  { id: 'Jahannam', ms: 'Jahanam' },
  { id: 'Zuhur', ms: 'Zohor' },
  { id: 'Nabiyulloh', ms: 'Nabiyullah' },
  { id: 'Shohabat', ms: 'Sahabat' },
  { id: 'Tabi\'in', ms: 'Tabiin' },
  { id: 'Tabiin', ms: 'Tabiin' },
  { id: 'Ulama\'', ms: 'Ulama' },
  { id: 'Ulama', ms: 'Ulama' },
  { id: 'Ustadz', ms: 'Ustaz' },
  { id: 'Ustad', ms: 'Ustaz' },
  { id: 'Kyai', ms: 'Tok Guru' },
  { id: 'Kiai', ms: 'Tok Guru' },
  { id: 'Santri', ms: 'Pelajar Pondok' },
  { id: 'Pengajian', ms: 'Kelas Agama' },
  { id: 'Tausiyah', ms: 'Tazkirah' },
  { id: 'Otentisitas', ms: 'Keaslian' },
  { id: 'Sorogan', ms: 'Talaqqi' },
  { id: 'Bandongan', ms: 'Talaqqi' },
  { id: 'Wetonan', ms: 'Talaqqi' },
  { id: 'Mudzakarah', ms: 'Muzakarah' },
  { id: 'Bahtsul Masail', ms: 'Muzakarah Hukum' },
  { id: 'Nash', ms: 'Nas' },
  { id: 'Hadits', ms: 'Hadis' },
  { id: 'Shahih', ms: 'Sahih' },
  { id: 'Dhaif', ms: 'Daif' },
  { id: 'Dhoif', ms: 'Daif' },
  { id: 'Maudhu\'', ms: 'Mauduk (Palsu)' },
  { id: 'Maudhu', ms: 'Mauduk (Palsu)' },
  { id: 'Isnad', ms: 'Sanad' },
  { id: 'Rawi', ms: 'Perawi' },
  { id: 'Syarah', ms: 'Huraian' },
  { id: 'Hasyiyah', ms: 'Nota Tepi' },
  { id: 'Mukhtashar', ms: 'Ringkasan' },
  { id: 'Fiqih', ms: 'Fikah' },
  { id: 'Fikih', ms: 'Fikah' },
  { id: 'Figih', ms: 'Fikah' },
  { id: 'Figh', ms: 'Fikah' },
  { id: 'Aqidah', ms: 'Akidah' },
  { id: 'Alloh', ms: 'Allah' },
  { id: 'Bid\'ah', ms: 'Bidaah' },
  { id: 'Bidah', ms: 'Bidaah' },
  { id: 'Tahayul', ms: 'Tahyul' },
  { id: 'Kekafiran', ms: 'Kekufuran' },
  { id: 'Zolim', ms: 'Zalim' },
  { id: 'Kedzaliman', ms: 'Kezaliman' },
  { id: 'Taqwa', ms: 'Takwa' },
  { id: 'Tawakkal', ms: 'Tawakal' },
  { id: 'Tobat', ms: 'Taubat' },
  { id: 'Ridho', ms: 'Reda' },
  { id: 'Ridha', ms: 'Reda' },
  { id: 'Keridhoan', ms: 'Keredaan' },
  { id: 'Berkah', ms: 'Berkat' },
  { id: 'Barokah', ms: 'Barakah' },
  { id: 'Rohmat', ms: 'Rahmat' },
  { id: 'Taufiq', ms: 'Taufik' },
  { id: 'Qadha', ms: 'Qada' },
  { id: 'Qodho', ms: 'Qada' },
  { id: 'Qodar', ms: 'Qadar' },
  { id: 'Taqdir', ms: 'Takdir' },
  { id: 'Sunnah', ms: 'Sunah' },
  { id: 'Fardhu', ms: 'Fardu' },
  { id: 'Mubah', ms: 'Harus' },
  { id: 'Syubhat', ms: 'Syubhah' },
  { id: 'Keabsahan', ms: 'Kesahihan' },
  { id: 'Aurot', ms: 'Aurat' },
  { id: 'Shodaqoh', ms: 'Sedekah' }
].sort((a, b) => b.id.length - a.id.length); // Susun panjang ke pendek

/**
 * Mengekalkan case (Capitalized, ALL CAPS, lowercase)
 */
function matchCase(original, replacement) {
  if (original === original.toUpperCase() && original !== original.toLowerCase()) {
    return replacement.toUpperCase();
  }
  if (original[0] === original[0].toUpperCase() && original.slice(1) === original.slice(1).toLowerCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1).toLowerCase();
  }
  if (original === original.toLowerCase()) {
    return replacement.toLowerCase();
  }
  return replacement;
}

/**
 * Melakukan penggantian teks menggunakan regex word boundary \b yang selamat
 */
function translateText(text, stats) {
  if (typeof text !== 'string') return text;
  let updated = text;

  for (const item of MAPPING_TABLE) {
    // Escape regex special chars
    const escapedId = item.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Regex dengan word boundary \b (menyokong apostrof/tanda petik)
    const regex = new RegExp(`\\b${escapedId}\\b`, 'gi');

    updated = updated.replace(regex, (match) => {
      const res = matchCase(match, item.ms);
      stats.totalReplaced++;
      stats.breakdown[item.id] = (stats.breakdown[item.id] || 0) + 1;
      return res;
    });
  }

  return updated;
}

/**
 * Traversal rekursif JSON untuk objek dan array
 */
function recursiveTranslate(node, stats) {
  if (node === null || typeof node !== 'object') {
    if (typeof node === 'string') {
      return translateText(node, stats);
    }
    return node;
  }

  if (Array.isArray(node)) {
    return node.map((item) => recursiveTranslate(item, stats));
  }

  const result = {};
  for (const [key, val] of Object.entries(node)) {
    // SYARAT: JANGAN ubah nama kunci (keys), ID, URL, atau metadata sistem.
    if (key === 'id' || key === '_id' || key === 'url' || key === 'slug' || key === 'key') {
      result[key] = val;
    } else {
      result[key] = recursiveTranslate(val, stats);
    }
  }
  return result;
}

/**
 * Fungsi utama untuk memproses fail JSON (Sokongan Node.js CLI)
 */
function processJsonFile(inputPath, outputPath) {
  console.log(`[ID -> MS] Membaca fail asal: ${inputPath}`);
  if (!fs.existsSync(inputPath)) {
    console.error(`Ralat: Fail ${inputPath} tidak dijumpai.`);
    return;
  }

  const rawData = fs.readFileSync(inputPath, 'utf8');
  let jsonData;
  try {
    jsonData = JSON.parse(rawData);
  } catch (err) {
    console.error('Ralat: Fail input bukan format JSON yang sah.', err);
    return;
  }

  const stats = { totalReplaced: 0, breakdown: {} };
  const dryRunPreviews = [];

  // Pratonton 10 perubahan pertama (dry-run)
  // Kita buat salinan kecil untuk uji
  const sampleJson = JSON.parse(JSON.stringify(jsonData));
  const sampleStats = { totalReplaced: 0, breakdown: {} };
  recursiveTranslate(sampleJson, sampleStats);

  console.log('--- DRY RUN: PRATONTON PENGGANTIAN (10 Contoh Teratas) ---');
  let previewCount = 0;
  for (const [k, count] of Object.entries(sampleStats.breakdown)) {
    if (previewCount < 10) {
      const target = MAPPING_TABLE.find((m) => m.id === k);
      console.log(`  [${previewCount + 1}] "${k}" -> "${target ? target.ms : '?'}" (Kekerapan: ${count})`);
      previewCount++;
    }
  }

  // Laksanakan transformasi penuh
  console.log('\nMemproses transformasi penuh secara rekursif...');
  const translatedData = recursiveTranslate(jsonData, stats);

  // Simpan output
  fs.writeFileSync(outputPath, JSON.stringify(translatedData, null, 2), 'utf8');
  console.log(`\n[SELESAI] Fail output berjaya disimpan ke: ${outputPath}`);
  console.log(`Jumlah keseluruhan perkataan/frasa ditukar: ${stats.totalReplaced}`);
  console.log('Ringkasan 5 kategori kerapatan tertinggi:', Object.entries(stats.breakdown).sort((a,b)=>b[1]-a[1]).slice(0,5));
}

// Contoh fungsi IndexedDB batch update (untuk dijalankan di sisi pelayar / browser)
/*
async function migrateIndexedDbToMalay(dbName, storeName) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(dbName, 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(storeName)) {
        resolve("ObjectStore tidak wujud");
        return;
      }
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const cursorRequest = store.openCursor();
      
      let modifiedCount = 0;
      const stats = { totalReplaced: 0, breakdown: {} };

      cursorRequest.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          const record = cursor.value;
          const translatedRecord = recursiveTranslate(record, stats);
          
          // Banding jika ada perubahan
          if (JSON.stringify(record) !== JSON.stringify(translatedRecord)) {
            const updateReq = cursor.update(translatedRecord);
            updateReq.onsuccess = () => { modifiedCount++; };
          }
          cursor.continue();
        } else {
          console.log(`Migrasi IndexedDB selesai. Rekod dikemaskini: ${modifiedCount}`);
          resolve({ modifiedCount, stats });
        }
      };
      
      cursorRequest.onerror = () => reject(cursorRequest.error);
    };
  });
}
*/

module.exports = {
  MAPPING_TABLE,
  recursiveTranslate,
  translateText,
  processJsonFile
};

if (require.main === module) {
  const inputArg = process.argv[2] || 'input_id.json';
  const outputArg = process.argv[3] || 'output_ms.json';
  processJsonFile(inputArg, outputArg);
}
