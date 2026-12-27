import { useState } from 'react';
import {
  BookOpen,
  Download,
  Eye,
  FileJson,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { KITAB_DATA } from '../data/kitabData';
import type { HadithGradeKey } from '../data/hadithGradingRefData';
import type {
  Hadith,
  HadithStatus,
  ReaderSettings,
  TopikId,
} from '../types/hadith';
import { saveHadithsToDb } from '../utils/hadithDb';
import {
  exportReactiveCrossLinkJson,
  importReactiveCrossLinkJson,
  loadReactiveStore,
  upsertCustomSyarahAndAutoIndex,
  useReactiveCrossLinkStore,
} from '../utils/reactiveCrossLinkEngine';
import { syncRijalAuditFromHadiths } from '../utils/rijalAuditEngine';

interface BottomInteractiveToolbarProps {
  settings: ReaderSettings;
  onSettingsChange: (next: ReaderSettings) => void;
  totalHadiths: number;
  onFilterGradeInSearch: (gradeKey: HadithGradeKey) => void;
  onRefreshDatabase: () => Promise<void>;
}

export function BottomInteractiveToolbar({
  settings,
  onSettingsChange,
  totalHadiths,
  onFilterGradeInSearch,
  onRefreshDatabase,
}: BottomInteractiveToolbarProps) {
  const reactiveStore = useReactiveCrossLinkStore();
  const [modalMode, setModalMode] = useState<'add-hadith' | 'json-sync' | null>(null);

  // Add/Edit Hadith & Syarah Form State
  const [kitabId, setKitabId] = useState<string>('bukhari');
  const [noHadith, setNoHadith] = useState<string>('7564');
  const [bab, setBab] = useState<string>('Kitab at-Tauhid wa ar-Radd ‘ala al-Jahmiyyah');
  const [topik, setTopik] = useState<TopikId>('Iman');
  const [status, setStatus] = useState<HadithStatus>('Sahih');
  const [sanadArab, setSanadArab] = useState<string>(
    'حَدَّثَنَا أَحْمَدُ بْنُ يُونُسَ، حَدَّثَنَا ابْنُ أَبِي ذِئْبٍ، عَنِ الْمَقْبُرِيِّ، عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ'
  );
  const [matanArab, setMatanArab] = useState<string>(
    'عَنِ النَّبِيِّ ﷺ قَالَ: «إِنَّ اللَّهَ تَعَالَى يَغَارُ، وَغَيْرَةُ اللَّهِ أَنْ يَأْتِيَ الْمُؤْمِنُ مَا حَرَّمَ اللَّهُ».'
  );
  const [terjemahan, setTerjemahan] = useState<string>(
    'Daripada Nabi ﷺ bersabda: Sesungguhnya Allah Taala cemburu, dan cemburu Allah ialah apabila seorang mukmin melakukan perkara yang diharamkan oleh Allah.'
  );
  const [syarahArab, setSyarahArab] = useState<string>(
    'قَالَ الْحَافِظُ ابْنُ حَجَرٍ فِي فَتْحِ الْبَارِي وَالإِمَامُ النَّوَوِيُّ: فِيهِ إِثْبَاتُ صِفَةِ الْغَيْرَةِ لِلَّهِ تَعَالَى عَلَى مَا يَلِيقُ بِجَلَالِهِ وَكَمَالِهِ فِي بَابِ الأَسْمَاءِ وَالصِّفَاتِ وَتَعْظِيمِ حُرُمَاتِ الشَّرْعِ.'
  );
  const [syarahMelayu, setSyarahMelayu] = useState<string>(
    'Hadis ini menjadi dalil dalam bab Tauhid Asma’ wa Sifat serta Fiqah Mazhab tentang kewajipan menjauhi larangan syarak dan memelihara batas kehormatan ibadah.'
  );
  const [perawiListText, setPerawiListText] = useState<string>(
    'Abu Hurairah, Ibn Hajar, Imam Al-Nawawi, Sa’id al-Maqburi'
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [jsonInputText, setJsonInputText] = useState<string>('');

  const customSyarahCount = Object.keys(reactiveStore.syarahByTargetKey).length;
  const dynamicEntityCount = reactiveStore.discoveredEntities.length;

  const handleGlobalReadingFocus = (
    focus: 'semua' | 'matan-sahaja' | 'sanad-matan' | 'terjemahan'
  ) => {
    if (focus === 'semua') {
      onSettingsChange({
        ...settings,
        hideSanad: false,
        hideTranslation: false,
      });
    } else if (focus === 'matan-sahaja') {
      onSettingsChange({
        ...settings,
        hideSanad: true,
        hideTranslation: true,
      });
    } else if (focus === 'sanad-matan') {
      onSettingsChange({
        ...settings,
        hideSanad: false,
        hideTranslation: true,
      });
    } else if (focus === 'terjemahan') {
      onSettingsChange({
        ...settings,
        hideSanad: true,
        hideTranslation: false,
      });
    }
  };

  const handleSaveNewHadithAndSyarah = async () => {
    const cleanNo = noHadith.trim() || String(Date.now()).slice(-4);
    const newHadithId = `${kitabId}-custom-${cleanNo}`;
    const perawiNames = perawiListText
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);

    const newHadith: Hadith = {
      id: newHadithId,
      kitabId,
      noHadith: cleanNo,
      penomboranLain: [{ sumber: 'Indeks Reaktif Pengguna', nombor: cleanNo }],
      bab: bab.trim() || 'Bab Umum',
      topik,
      status,
      ulasanDarjat: `Direkodkan secara reaktif (${status}) berserta syarah dan pautan silang automatik.`,
      perawiUtamaId: 'abu-hurairah',
      sanadArab: sanadArab.trim(),
      sanadTerjemahan: `Jalur sanad melibatkan: ${perawiNames.join(' → ')}`,
      sanadChain: perawiNames.map((nama) => ({
        nama,
        namaArab: nama,
        peranan: 'Perawi Sanad',
        rijalId: nama.toLowerCase().includes('abu hurairah') ? 'abu-hurairah' : undefined,
      })),
      matanArab: matanArab.trim(),
      terjemahan: terjemahan.trim(),
      faedah: syarahMelayu.trim(),
      sourceBatch: 'user-created',
    };

    await saveHadithsToDb([newHadith]);
    const syarahRecord = {
      targetKey: newHadithId,
      syarahArab: syarahArab.trim(),
      syarahMelayu: syarahMelayu.trim(),
      perawiNames,
      surahRefs: [],
      kitabRefs: [kitabId],
      tauhidTopics: ["Asma' wa Sifat"],
      mazhabRefs: ['syafii'],
      updatedAt: new Date().toISOString(),
    };
    const { newlyRegisteredCount } = upsertCustomSyarahAndAutoIndex(syarahRecord);
    syncRijalAuditFromHadiths([newHadith], { [newHadithId]: syarahRecord });
    await onRefreshDatabase();
    setStatusMessage(
      `Hadis #${cleanNo} & Syarah disimpan ke IndexedDB/localStorage. ${newlyRegisteredCount} entiti perawi baharu didaftarkan ke indeks secara automatik.`
    );
  };

  const handleDownloadJson = () => {
    const json = exportReactiveCrossLinkJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kitab18-reaktif-syarah-silang-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatusMessage('Fail JSON Syarah & Indeks Silang Reaktif berjaya dimuat turun.');
  };

  const handleImportJson = () => {
    try {
      const res = importReactiveCrossLinkJson(jsonInputText);
      const latestStore = loadReactiveStore();
      syncRijalAuditFromHadiths([], latestStore.syarahByTargetKey);
      setStatusMessage(
        `Berjaya mengimport & menggabungkan ${res.importedSyarahCount} rekod syarah dan ${res.importedEntitiesCount} entiti perawi/rujukan silang.`
      );
      setJsonInputText('');
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : 'Gagal mengimport JSON.'
      );
    }
  };

  return (
    <>
      {/* Persistent Bottom Interactive Toolbar (Bar Alat Bawah) */}
      <div className="sticky bottom-0 z-30 border-t border-[#B8DEC8] bg-[#FAFDFB]/95 px-3 py-2 shadow-[0_-4px_18px_-8px_rgba(24,54,39,0.18)] backdrop-blur-sm sm:px-6">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-2 text-sm">
          {/* Left: Reading Focus Controls (Matan | Sanad | Terjemahan | Semua) */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="hidden items-center gap-1 font-bold text-[#183627] sm:inline-flex">
              <Eye className="h-3.5 w-3.5 text-[#4E8F6C]" />
              Bar Alat Bacaan:
            </span>
            <button
              type="button"
              onClick={() => handleGlobalReadingFocus('semua')}
              className={`rounded-lg px-2.5 py-1 text-[13px] font-semibold transition-colors ${
                !settings.hideSanad && !settings.hideTranslation
                  ? 'bg-[#4E8F6C] text-white'
                  : 'border border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              Semua (Lengkap)
            </button>
            <button
              type="button"
              onClick={() => handleGlobalReadingFocus('matan-sahaja')}
              className={`rounded-lg px-2.5 py-1 text-[13px] font-semibold transition-colors ${
                settings.hideSanad && settings.hideTranslation
                  ? 'bg-[#4E8F6C] text-white'
                  : 'border border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              Fokus Matan Arab
            </button>
            <button
              type="button"
              onClick={() => handleGlobalReadingFocus('sanad-matan')}
              className={`rounded-lg px-2.5 py-1 text-[13px] font-semibold transition-colors ${
                !settings.hideSanad && settings.hideTranslation
                  ? 'bg-[#4E8F6C] text-white'
                  : 'border border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              Sanad &amp; Matan
            </button>
            <button
              type="button"
              onClick={() => handleGlobalReadingFocus('terjemahan')}
              className={`rounded-lg px-2.5 py-1 text-[13px] font-semibold transition-colors ${
                settings.hideSanad && !settings.hideTranslation
                  ? 'bg-[#4E8F6C] text-white'
                  : 'border border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              Matan &amp; Terjemahan
            </button>
          </div>

          {/* Center: Quick Darjat Filter Chips */}
          <div className="hidden items-center gap-1 lg:flex">
            <span className="flex items-center gap-1 text-[13px] font-semibold text-[#315D47]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#4E8F6C]" />
              Darjat:
            </span>
            {(['Maqbul', 'Sahih', 'Hasan', 'Daif', 'Maudu'] as HadithGradeKey[]).map(
              (gk) => (
                <button
                  key={gk}
                  type="button"
                  onClick={() => onFilterGradeInSearch(gk)}
                  className="rounded-lg border border-[#B8DEC8] bg-white px-2 py-0.5 text-[13px] font-semibold text-[#183627] hover:border-[#4E8F6C] hover:bg-[#D8EDE1]"
                >
                  {gk === 'Daif' ? "Da'if" : gk === 'Maudu' ? "Maudu'" : gk}
                </button>
              )
            )}
          </div>

          {/* Right: Live Reactive Add/Edit Hadith & Syarah + JSON Backup */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="hidden rounded-lg border border-[#D8EDE1] bg-[#EEF7F2] px-2 py-1 text-[13px] font-semibold text-[#246644] tabular-nums xl:inline-flex">
              <Sparkles className="mr-1 h-3.5 w-3.5 text-[#4E8F6C]" />
              {totalHadiths.toLocaleString('ms-MY')} Hadis · {customSyarahCount} Syarah · +{dynamicEntityCount} Indeks
            </span>

            <button
              type="button"
              onClick={() => {
                setStatusMessage(null);
                setModalMode('add-hadith');
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#3E7B5A]"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Tambah Hadis / Syarah Reaktif</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setStatusMessage(null);
                setModalMode('json-sync');
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] font-semibold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
            >
              <FileJson className="h-3.5 w-3.5 text-[#4E8F6C]" />
              <span>JSON Silang</span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal for Reactive Add/Edit Hadith & Syarah or JSON Import/Export */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183627]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalMode(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D8EDE1] pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#4E8F6C]" />
                <div>
                  <h3 className="text-base font-bold text-[#183627]">
                    {modalMode === 'add-hadith'
                      ? 'Enjin Reaktif: Tambah / Sunting Matan, Sanad, Hadis & Syarah'
                      : 'Sandaran & Gabung JSON Enjin Interaksi Silang (.JSON)'}
                  </h3>
                  <p className="text-[13px] text-[#4B6B5A]">
                    Setiap perubahan dikemas kini serta-merta ke indeks carian, senarai kitab, dan pautan silang tanpa muat semula halaman.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] text-[#183627] hover:bg-[#D8EDE1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {statusMessage && (
              <div className="mt-3 rounded-xl border border-[#9BCBB0] bg-[#D8EDE1] px-4 py-2.5 text-sm font-semibold text-[#143B27]">
                {statusMessage}
              </div>
            )}

            {modalMode === 'add-hadith' ? (
              <div className="mt-4 space-y-3 text-sm">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block font-bold text-[#183627]">
                      Pilih Kitab (21 Kitab):
                    </label>
                    <select
                      value={kitabId}
                      onChange={(e) => setKitabId(e.target.value)}
                      className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 font-semibold text-[#183627]"
                    >
                      {KITAB_DATA.map((k) => (
                        <option key={k.id} value={k.id}>
                          {String(k.urutan).padStart(2, '0')}. {k.nama}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-[#183627]">
                      No. Hadis:
                    </label>
                    <input
                      type="text"
                      value={noHadith}
                      onChange={(e) => setNoHadith(e.target.value)}
                      className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-[#183627]">
                      Darjat Hadis:
                    </label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as HadithStatus)}
                      className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 font-semibold text-[#183627]"
                    >
                      <option value="Sahih">Sahih</option>
                      <option value="Hasan Sahih">Hasan Sahih</option>
                      <option value="Hasan">Hasan</option>
                      <option value="Maqbul">Maqbul</option>
                      <option value="Daif">Da&apos;if</option>
                      <option value="Maudu'">Maudu&apos;</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-bold text-[#183627]">
                      Bab Kitab:
                    </label>
                    <input
                      type="text"
                      value={bab}
                      onChange={(e) => setBab(e.target.value)}
                      className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-[#183627]">
                      Topik Indeks:
                    </label>
                    <select
                      value={topik}
                      onChange={(e) => setTopik(e.target.value as TopikId)}
                      className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-[#183627]"
                    >
                      <option value="Iman">Iman</option>
                      <option value="Solat">Solat</option>
                      <option value="Ilmu">Ilmu</option>
                      <option value="Akhlak">Akhlak</option>
                      <option value="Muamalat">Muamalat</option>
                      <option value="Doa & Zikir">Doa &amp; Zikir</option>
                      <option value="Puasa & Zakat">Puasa &amp; Zakat</option>
                      <option value="Adab & Keluarga">Adab &amp; Keluarga</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block font-bold text-[#183627]">
                    Sanad Bahasa Arab (السَّنَدُ بِالْعَرَبِيَّةِ):
                  </label>
                  <textarea
                    rows={2}
                    dir="rtl"
                    value={sanadArab}
                    onChange={(e) => setSanadArab(e.target.value)}
                    className="font-arabic w-full rounded-xl border border-[#B8DEC8] bg-white p-2.5 text-right text-base text-[#183627]"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-bold text-[#183627]">
                    Matan Hadis Bahasa Arab (الْمَتْنُ بِالْعَرَبِيَّةِ):
                  </label>
                  <textarea
                    rows={2}
                    dir="rtl"
                    value={matanArab}
                    onChange={(e) => setMatanArab(e.target.value)}
                    className="font-arabic w-full rounded-xl border border-[#B8DEC8] bg-white p-2.5 text-right text-base text-[#183627]"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-bold text-[#183627]">
                    Terjemahan Matan (Bahasa Melayu):
                  </label>
                  <textarea
                    rows={2}
                    value={terjemahan}
                    onChange={(e) => setTerjemahan(e.target.value)}
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white p-2.5 text-sm text-[#183627]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-bold text-[#183627]">
                      Syarah Bahasa Arab (نَصُّ الشَّرْحِ بِالْعَرَبِيَّةِ):
                    </label>
                    <textarea
                      rows={3}
                      dir="rtl"
                      value={syarahArab}
                      onChange={(e) => setSyarahArab(e.target.value)}
                      className="font-arabic w-full rounded-xl border border-[#B8DEC8] bg-white p-2.5 text-right text-base text-[#183627]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-[#183627]">
                      Syarah &amp; Faedah (Bahasa Melayu):
                    </label>
                    <textarea
                      rows={3}
                      value={syarahMelayu}
                      onChange={(e) => setSyarahMelayu(e.target.value)}
                      className="w-full rounded-xl border border-[#B8DEC8] bg-white p-2.5 text-sm text-[#183627]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block font-bold text-[#183627]">
                    Nama Perawi Dalam Sanad / Syarah (dipisahkan koma — automatik didaftarkan ke Pinpoint Sanad):
                  </label>
                  <input
                    type="text"
                    value={perawiListText}
                    onChange={(e) => setPerawiListText(e.target.value)}
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white px-3 py-2 text-sm text-[#183627]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalMode(null)}
                    className="rounded-xl border border-[#B8DEC8] bg-white px-4 py-2 text-sm font-semibold text-[#244B37] hover:bg-[#EEF7F2]"
                  >
                    Tutup
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSaveNewHadithAndSyarah()}
                    className="rounded-xl bg-[#4E8F6C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3E7B5A]"
                  >
                    Simpan Hadis, Syarah &amp; Auto-Indeks Sekarang
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3.5">
                  <div>
                    <p className="font-bold text-[#183627]">
                      Eksport Sandaran JSON Syarah &amp; Indeks Silang Reaktif
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#4B6B5A]">
                      Muat turun semua syarah tambahan dan entiti perawi/pautan silang yang telah didaftarkan secara automatik.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E8F6C] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#3E7B5A]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Muat Turun .JSON
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="block font-bold text-[#183627]">
                    Import / Gabung JSON Syarah &amp; Indeks Silang:
                  </label>
                  <textarea
                    rows={6}
                    value={jsonInputText}
                    onChange={(e) => setJsonInputText(e.target.value)}
                    placeholder='Tampal kandungan JSON di sini (cth. { "version": "1.0.0", "syarahByTargetKey": {...}, "discoveredEntities": [...] })'
                    className="w-full rounded-xl border border-[#B8DEC8] bg-white p-3 font-mono text-sm text-[#183627]"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setModalMode(null)}
                      className="rounded-xl border border-[#B8DEC8] bg-white px-4 py-2 text-sm font-semibold text-[#244B37]"
                    >
                      Tutup
                    </button>
                    <button
                      type="button"
                      disabled={!jsonInputText.trim()}
                      onClick={handleImportJson}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E8F6C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3E7B5A] disabled:opacity-50"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Import &amp; Gabung JSON
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
