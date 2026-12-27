import { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Languages,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Upload,
  Wifi,
  WifiOff,
} from 'lucide-react';
import type { Hadith } from '../types/hadith';
import { ALL_MODULE_IDS } from '../utils/crossModuleTranslationSync';
import {
  buildTranslationBackupPayload,
  importTranslationBackupPayload,
  pauseTranslationProcessing,
  resumeOrProcessNow,
  runDoubleCheckAuditOnOverrides,
  scanAndSyncTranslationQueue,
  setTranslationBatchSize,
  useTranslationQueueState,
} from '../utils/translationQueueEngine';

interface TranslationQueuePanelProps {
  mode?: 'compact' | 'full';
  allHadiths: Hadith[];
  kitabNameMap: Record<string, string>;
}

export function TranslationQueuePanel({
  mode = 'compact',
  allHadiths,
  kitabNameMap,
}: TranslationQueuePanelProps) {
  const state = useTranslationQueueState();
  const [expanded, setExpanded] = useState(mode === 'full');
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const backupFileInputRef = useRef<HTMLInputElement | null>(null);

  const reasonCounts = useMemo(() => {
    let emptyOrPlaceholder = 0;
    let indonesian = 0;
    let defectiveOrSyarah = 0;
    let missingArab = 0;
    for (const item of state.queue) {
      if (item.reason === 'indonesian-style') {
        indonesian += 1;
      } else if (item.reason === 'missing-arab') {
        missingArab += 1;
      } else if (item.reason === 'defective-malay' || item.reason === 'syarah-sync') {
        defectiveOrSyarah += 1;
      } else {
        emptyOrPlaceholder += 1;
      }
    }
    return { emptyOrPlaceholder, indonesian, defectiveOrSyarah, missingArab };
  }, [state.queue]);

  const moduleBreakdownList = useMemo(() => {
    return ALL_MODULE_IDS.map((modId) => state.stats.moduleBreakdown?.[modId]).filter(
      (item): item is NonNullable<typeof item> => Boolean(item)
    );
  }, [state.stats.moduleBreakdown]);

  const handleScanLight = async () => {
    setBusyAction('scan');
    setFeedback(null);
    try {
      const res = await scanAndSyncTranslationQueue(allHadiths, kitabNameMap, false, {
        forceRescan: true,
        deepScanAllPublicBooks: false,
      });
      setFeedback(
        `Imbasan pantas selesai: ${res.totalQueue.toLocaleString('ms-MY')} rekod dalam barisan luar talian (${res.validUntouched.toLocaleString('ms-MY')} rekod BM sah dikekalkan).`
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleScanDeepAll = async () => {
    setBusyAction('deep-scan');
    setFeedback(null);
    try {
      const res = await scanAndSyncTranslationQueue(allHadiths, kitabNameMap, false, {
        forceRescan: true,
        deepScanAllPublicBooks: true,
      });
      setFeedback(
        `Imbasan Penuh ${state.stats.totalBooksInCatalog} Kitab merentas 10 modul selesai: ${res.totalQueue.toLocaleString('ms-MY')} rekod dalam barisan (${res.validUntouched.toLocaleString('ms-MY')} rekod sah dikekalkan).`
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleResumeOrRun = async () => {
    setBusyAction('run');
    setFeedback(null);
    try {
      await resumeOrProcessNow(allHadiths, kitabNameMap);
    } finally {
      setBusyAction(null);
    }
  };

  const handleDoubleCheck = async () => {
    setBusyAction('dc');
    setFeedback(null);
    try {
      const res = await runDoubleCheckAuditOnOverrides();
      setFeedback(
        `Semakan Double-Check Arab ↔ Melayu merentas semua modul selesai: ${res.passed.toLocaleString('ms-MY')} rekod disahkan lengkap; ${res.requeued} rekod dikembalikan ke barisan.`
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportBackup = () => {
    const payload = buildTranslationBackupPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kitab21-sandaran-terjemahan-119kitab-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback(
      'Fail sandaran .JSON (data terjemahan 119 kitab + baki barisan luar talian merentas 10 modul) berjaya dimuat turun.'
    );
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusyAction('import');
    setFeedback(null);
    try {
      const text = await file.text();
      const res = await importTranslationBackupPayload(text);
      setFeedback(
        `Sandaran dipulihkan: ${res.restoredTranslated.toLocaleString('ms-MY')} rekod terjemahan & ${res.restoredQueue.toLocaleString('ms-MY')} rekod barisan luar talian diselaraskan merentas modul.`
      );
    } catch {
      setFeedback('Fail sandaran .JSON tidak sah atau rosak.');
    } finally {
      setBusyAction(null);
    }
  };

  const onlineStatusLabel = !state.isOnline
    ? 'Luar Talian'
    : state.realConnectivityOk
    ? 'Dalam Talian (Disahkan)'
    : 'Sambungan Terhad';

  const batchPct =
    state.currentBatchTotal > 0
      ? Math.min(100, Math.round((state.currentBatchDone / state.currentBatchTotal) * 100))
      : 0;

  return (
    <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-3.5 shadow-xs sm:p-4">
      <input
        ref={backupFileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleImportBackup}
        className="hidden"
      />

      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#183627] px-2.5 py-1 text-[13px] font-bold text-white">
            <Languages className="h-3.5 w-3.5 text-[#9CE0B9]" />
            Barisan Terjemahan Automatik &amp; kaedah Mustakim
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg border border-[#A5D3B8] bg-[#E8F5EE] px-2 py-0.5 text-[13px] font-bold text-[#183627]">
            <BookOpen className="h-3 w-3 text-[#2E7D52]" />
            Skop Penuh {state.stats.totalBooksInCatalog}+ Kitab (10 Modul) · Diimbas:{' '}
            {state.stats.booksScannedCount}
          </span>

          <span
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[13px] font-bold ${
              state.isOnline && state.realConnectivityOk
                ? 'border-[#8AC7A4] bg-[#E5F4EC] text-[#14472C]'
                : 'border-[#DFC690] bg-[#FFF8E7] text-[#6E5118]'
            }`}
          >
            {state.isOnline && state.realConnectivityOk ? (
              <Wifi className="h-3 w-3 text-[#2E7D52]" />
            ) : (
              <WifiOff className="h-3 w-3 text-[#8E6A20]" />
            )}
            {onlineStatusLabel}
          </span>

          <span className="rounded-lg border border-[#C8E6D5] bg-[#EEF7F2] px-2 py-0.5 text-[13px] font-semibold text-[#183627] tabular-nums">
            Barisan: <strong>{state.queue.length.toLocaleString('ms-MY')}</strong>
          </span>

          <span className="rounded-lg border border-[#C8E6D5] bg-white px-2 py-0.5 text-[13px] font-semibold text-[#246644] tabular-nums">
            Double-Check Arab ↔ BM:{' '}
            <strong>{state.stats.doubleCheckPassedCount.toLocaleString('ms-MY')}</strong>
          </span>

          {state.isScanning && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#246644] px-2 py-0.5 text-[13px] font-bold text-white">
              <Loader2 className="h-3 w-3 animate-spin" />
              Mengimbas 119 Kitab...
            </span>
          )}

          {state.isProcessing && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-2 py-0.5 text-[13px] font-bold text-white">
              <Loader2 className="h-3 w-3 animate-spin" />
              Memproses Batch ({state.currentBatchDone}/{state.currentBatchTotal})
            </span>
          )}

          {state.paused && state.queue.length > 0 && !state.isProcessing && (
            <span className="rounded-lg border border-[#DFC690] bg-[#FFF8E7] px-2 py-0.5 text-[13px] font-bold text-[#6E5118]">
              Dijeda
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {!state.isProcessing || state.paused ? (
            <button
              type="button"
              disabled={busyAction !== null || (state.queue.length === 0 && allHadiths.length === 0)}
              onClick={() => void handleResumeOrRun()}
              className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-2.5 py-1 text-[13px] font-semibold text-white transition-colors hover:bg-[#3D7758] disabled:opacity-50"
            >
              <Play className="h-3 w-3" />
              Sambung / Proses Sekarang
            </button>
          ) : (
            <button
              type="button"
              onClick={pauseTranslationProcessing}
              className="inline-flex items-center gap-1 rounded-lg border border-[#DFC690] bg-[#FFF8E7] px-2.5 py-1 text-[13px] font-semibold text-[#6E5118] hover:bg-[#F9ECCB]"
            >
              <Pause className="h-3 w-3" />
              Jeda
            </button>
          )}

          {mode === 'compact' && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1 text-[13px] font-semibold text-[#183627] hover:bg-[#D8EDE1]"
            >
              <span>{expanded ? 'Tutup Butiran' : 'Urus Barisan & Sandaran'}</span>
              {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </button>
          )}
        </div>
      </div>

      {/* Active Batch Progress Bar */}
      {(state.isProcessing || state.currentBatchTotal > 0) && (
        <div className="mt-2.5 space-y-1">
          <div className="flex items-center justify-between text-[12.5px] font-medium text-[#355A47] tabular-nums">
            <span>
              Kemajuan Batch Semasa (Saiz {state.batchSize} rekod/batch · Protokol Utama → Double-Check → kaedah Mustakim)
            </span>
            <span>
              {state.currentBatchDone} / {state.currentBatchTotal} ({batchPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCEEE4]">
            <div
              className="h-full rounded-full bg-[#4E8F6C] transition-all"
              style={{ width: `${batchPct}%` }}
            />
          </div>
        </div>
      )}

      {feedback && (
        <div className="mt-2.5 flex items-center gap-1.5 rounded-xl border border-[#9BCBB0] bg-[#E5F4EC] px-3 py-2 text-[13px] font-medium text-[#14472C]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2E7D52]" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Expanded Details */}
      {expanded && (
        <div className="mt-3 space-y-3 border-t border-[#D8EDE1] pt-3 text-sm">
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-medium text-[#4B6B5A]">Rekod Diimbas</p>
              <p className="mt-0.5 text-sm font-bold text-[#183627] tabular-nums">
                {state.stats.totalScanned.toLocaleString('ms-MY')}
              </p>
            </div>
            <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-medium text-[#4B6B5A]">Sah &amp; Dikekalkan</p>
              <p className="mt-0.5 text-sm font-bold text-[#246644] tabular-nums">
                {state.stats.validUntouched.toLocaleString('ms-MY')}
              </p>
            </div>
            <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-medium text-[#4B6B5A]">Kosong / Placeholder</p>
              <p className="mt-0.5 text-sm font-bold text-[#6E5118] tabular-nums">
                {reasonCounts.emptyOrPlaceholder.toLocaleString('ms-MY')}
              </p>
            </div>
            <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-medium text-[#4B6B5A]">Indonesia / Cacat / Syarah</p>
              <p className="mt-0.5 text-sm font-bold text-[#1A4B69] tabular-nums">
                {(reasonCounts.indonesian + reasonCounts.defectiveOrSyarah).toLocaleString('ms-MY')}
              </p>
            </div>
            <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-medium text-[#4B6B5A]">Protokol Utama</p>
              <p className="mt-0.5 text-sm font-bold text-[#183627] tabular-nums">
                {state.stats.primaryProtocolCount.toLocaleString('ms-MY')}
              </p>
            </div>
            <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-medium text-[#4B6B5A]">kaedah Mustakim</p>
              <p className="mt-0.5 text-sm font-bold text-[#246644] tabular-nums">
                {state.stats.mustakimCount.toLocaleString('ms-MY')}
              </p>
            </div>
          </div>

          {/* Per-Module Breakdown (10 Modul / 119 Kitab) */}
          <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
            <p className="mb-2 text-[13px] font-bold text-[#183627]">
              Liputan Barisan &amp; Terjemahan Mengikut 10 Modul ({state.stats.totalBooksInCatalog}+ Kitab)
            </p>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
              {moduleBreakdownList.map((mod) => (
                <div
                  key={mod.moduleId}
                  className="rounded-lg border border-[#E2F1E8] bg-[#FAFDFB] px-2.5 py-1.5 text-[12.5px]"
                >
                  <div className="flex items-center justify-between gap-1 font-bold text-[#183627]">
                    <span className="truncate">{mod.label}</span>
                    <span className="text-xs font-semibold text-[#2E7D52]">
                      {mod.booksScannedCount}/{mod.booksCount}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center justify-between text-xs text-[#4B6B5A] tabular-nums">
                    <span>Barisan: {mod.queuedCount.toLocaleString('ms-MY')}</span>
                    <span>Selesai: {mod.completedCount.toLocaleString('ms-MY')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={busyAction !== null || state.isScanning}
                onClick={() => void handleScanLight()}
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#183627] hover:bg-[#D8EDE1] disabled:opacity-50"
              >
                <RefreshCw className={`h-3 w-3 ${busyAction === 'scan' ? 'animate-spin' : ''}`} />
                Imbas Pantas
              </button>

              <button
                type="button"
                disabled={busyAction !== null || state.isScanning}
                onClick={() => void handleScanDeepAll()}
                className="inline-flex items-center gap-1 rounded-lg border border-[#8AC7A4] bg-[#E5F4EC] px-2.5 py-1.5 text-[13px] font-bold text-[#14472C] hover:bg-[#D3ECDD] disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3 w-3 ${busyAction === 'deep-scan' || state.isScanning ? 'animate-spin' : ''}`}
                />
                Imbas Penuh {state.stats.totalBooksInCatalog}+ Kitab
              </button>

              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() => void handleDoubleCheck()}
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#183627] hover:bg-[#D8EDE1] disabled:opacity-50"
              >
                <ShieldCheck className="h-3 w-3 text-[#4E8F6C]" />
                Semak Double-Check
              </button>

              <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1 text-[13px] font-semibold text-[#183627]">
                <span>Saiz Batch:</span>
                <select
                  value={state.batchSize}
                  onChange={(e) => setTranslationBatchSize(Number(e.target.value))}
                  aria-label="Pilih saiz batch terjemahan"
                  className="bg-transparent font-bold text-[#246644] focus:outline-none"
                >
                  <option value={25}>25</option>
                  <option value={30}>30</option>
                  <option value={40}>40</option>
                  <option value={50}>50</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleExportBackup}
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
              >
                <Download className="h-3 w-3" />
                Eksport Sandaran .JSON
              </button>

              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() => backupFileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37] hover:bg-[#D8EDE1] disabled:opacity-50"
              >
                <Upload className="h-3 w-3" />
                Import Sandaran .JSON
              </button>
            </div>
          </div>

          {/* Protocol + Logs */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#183627]">
                <Sparkles className="h-3.5 w-3.5 text-[#4E8F6C]" />
                Aliran Kerja Automatik &amp; Protokol Dwi-Arah (119 Kitab)
              </p>
              <ul className="mt-1.5 space-y-1 text-[13px] leading-relaxed text-[#355A47]">
                <li>
                  1. <strong>Imbasan Pintar Merentas 10 Modul:</strong> Hanya rekod kosong, placeholder, cacat/terputus, atau ejaan Indonesia dimasukkan ke barisan dengan identiti kitab kekal; terjemahan Bahasa Melayu Malaysia sedia ada yang sah tidak disentuh.
                </li>
                <li>
                  2. <strong>Protokol Utama:</strong> Padanan matan selari antara kitab, normalisasi Bahasa Melayu Malaysia baku, logik konteks bab/modul, laras fatwa BM &amp; kitab Jawi pondok Melayu/Patani.
                </li>
                <li>
                  3. <strong>Semakan Double-Check &amp; kaedah Mustakim:</strong> Setiap rekod disemak dwi-arah (Arab ↔ Melayu); jika masih belum lengkap, sistem mengaktifkan <strong>kaedah Mustakim</strong> secara kelompok dan menyambung automatik apabila dalam talian.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
              <p className="text-[13px] font-bold text-[#183627]">
                Log Status Terjemahan &amp; Double-Check ({state.logs.length})
              </p>
              {state.logs.length === 0 ? (
                <p className="mt-2 text-[13px] text-[#527462]">
                  Belum ada log aktiviti; sistem bersedia mengimbas dan memproses rekod secara automatik.
                </p>
              ) : (
                <div className="mt-1.5 max-h-36 space-y-1 overflow-y-auto pr-1 text-[12.5px]">
                  {state.logs.slice(0, 18).map((log) => (
                    <div
                      key={log.id}
                      className={`rounded-lg border px-2 py-1 ${
                        log.level === 'success'
                          ? 'border-[#C6E4D2] bg-[#F4FAF7] text-[#183627]'
                          : log.level === 'warn'
                          ? 'border-[#E7DEC7] bg-[#FFF8E7] text-[#6E5118]'
                          : 'border-[#E2F1E8] bg-[#FAFDFB] text-[#355A47]'
                      }`}
                    >
                      <span className="font-mono text-[9.5px] opacity-70">
                        {new Date(log.timestamp).toLocaleTimeString('ms-MY')}
                      </span>{' '}
                      <span>{log.message}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
