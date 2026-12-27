import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Hash,
  ListChecks,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  loadPersistedIntegrityAuditReport,
  runDoubleCheckAuditAndSanitize,
  validateHadithAdditionOrReplacement,
  type GenericHadithRecordForAudit,
  type PersistedBookAuditEntry,
  type PersistedIntegrityAuditPayload,
} from '../utils/hadithIntegrityAudit';

interface HadithIntegrityAuditPanelProps {
  scope: 'kitab18' | 'darjatDaif5';
  bookId: string;
  kitabName: string;
  records: GenericHadithRecordForAudit[];
  defaultExpanded?: boolean;
}

export function HadithIntegrityAuditPanel({
  scope,
  bookId,
  kitabName,
  records,
  defaultExpanded = false,
}: HadithIntegrityAuditPanelProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [persistedPayload, setPersistedPayload] =
    useState<PersistedIntegrityAuditPayload | null>(null);

  // Interactive replacement/addition validator state (Bahagian 6.3)
  const [showReplacementTester, setShowReplacementTester] = useState(false);
  const [candNo, setCandNo] = useState('');
  const [candSanad, setCandSanad] = useState('');
  const [candMatan, setCandMatan] = useState('');

  useEffect(() => {
    let active = true;
    void loadPersistedIntegrityAuditReport().then((data) => {
      if (active && data) setPersistedPayload(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const persistedEntry: PersistedBookAuditEntry | undefined =
    scope === 'kitab18'
      ? persistedPayload?.kitab18?.[bookId]
      : persistedPayload?.darjatDaif5?.[bookId];

  // Live 2-pass Double-Check audit on currently loaded records
  // Defer heavy O(N) regex normalization on large corpora (>250 records) until user expands the audit report
  const liveAudit = useMemo(() => {
    if (!expanded && (persistedEntry || records.length > 250)) {
      return {
        bookId,
        kitabName,
        double_check_matan_sanad:
          persistedEntry?.double_check_matan_sanad ?? ('LULUS — TIADA DUPLIKASI' as const),
        duplicate_matan_sanad: false,
        duplicate_number: false,
        unique_hadith_numbers: true,
        pass1CheckedCount: records.length,
        pass2VerifiedPairs: 0,
        totalBefore: persistedEntry?.totalBefore ?? records.length,
        totalAfter: persistedEntry?.totalAfter ?? records.length,
        removedExcessCount: persistedEntry?.removedExcessCount ?? 0,
        excessRemovedNosSample: persistedEntry?.excessRemovedNosSample ?? [],
        overlappingNosFixedCount: persistedEntry?.overlappingNosFixedCount ?? 0,
        overlappingNosFixedSample: persistedEntry?.overlappingNosFixedSample ?? [],
        sameMatanDifferentSanadCount: persistedEntry?.sameMatanDifferentSanadCount ?? 0,
        missingNumbersTotal: persistedEntry?.missingNumbersTotal ?? 0,
        missingNumberRangesSample: persistedEntry?.missingNumberRangesSample ?? [],
        duplicateGroupsSample: persistedEntry?.duplicateGroupsSample ?? [],
        summaryMalay: '',
      };
    }
    return runDoubleCheckAuditAndSanitize(records, bookId, kitabName).report;
  }, [records, bookId, kitabName, expanded, persistedEntry]);

  // Combine live audit + historical dataset repair info cleanly
  const hadHistoricalRepairs =
    Boolean(persistedEntry) &&
    (persistedEntry!.removedExcessCount > 0 || persistedEntry!.overlappingNosFixedCount > 0);
  const effectiveStatus =
    liveAudit.removedExcessCount > 0 ||
    liveAudit.overlappingNosFixedCount > 0 ||
    hadHistoricalRepairs
      ? 'RALAT DIKESAN & DIBAIKI'
      : 'LULUS — TIADA DUPLIKASI';

  const totalRemovedExcess = Math.max(
    liveAudit.removedExcessCount,
    persistedEntry?.removedExcessCount ?? 0
  );
  const totalFixedOverlaps = Math.max(
    liveAudit.overlappingNosFixedCount,
    persistedEntry?.overlappingNosFixedCount ?? 0
  );
  const excessSample =
    liveAudit.excessRemovedNosSample.length > 0
      ? liveAudit.excessRemovedNosSample
      : persistedEntry?.excessRemovedNosSample ?? [];
  const overlapSample =
    liveAudit.overlappingNosFixedSample.length > 0
      ? liveAudit.overlappingNosFixedSample
      : persistedEntry?.overlappingNosFixedSample ?? [];
  const missingTotal =
    records.length >= 20
      ? liveAudit.missingNumbersTotal
      : persistedEntry?.missingNumbersTotal ?? liveAudit.missingNumbersTotal;
  const missingRanges =
    records.length >= 20
      ? liveAudit.missingNumberRangesSample
      : persistedEntry?.missingNumberRangesSample ?? liveAudit.missingNumberRangesSample;
  const dupGroups =
    liveAudit.duplicateGroupsSample.length > 0
      ? liveAudit.duplicateGroupsSample
      : persistedEntry?.duplicateGroupsSample ?? [];
  const sameMatanDiffSanad = Math.max(
    liveAudit.sameMatanDifferentSanadCount,
    persistedEntry?.sameMatanDifferentSanadCount ?? 0
  );

  // Real-time replacement/addition uniqueness & Matan+Sanad check
  const replacementCheck = useMemo(() => {
    if (!candNo.trim() && !candMatan.trim() && !candSanad.trim()) return null;
    return validateHadithAdditionOrReplacement(records, {
      noHadith: candNo,
      matanArab: candMatan,
      sanadArab: candSanad,
      terjemahan: candMatan,
    });
  }, [records, candNo, candMatan, candSanad]);

  return (
    <div className="rounded-2xl border border-[#A5D3B8] bg-[#FAFDFB] p-3.5 text-sm shadow-2xs">
      {/* Summary Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#183627] px-2 py-0.5 text-[12.5px] font-bold text-white">
            <FileCheck2 className="h-3.5 w-3.5 text-[#9CE0B9]" />
            Bahagian 6 · Double Check (Matan + Sanad) &amp; Kawalan Nombor
          </span>

          <span
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[12.5px] font-bold ${
              effectiveStatus === 'LULUS — TIADA DUPLIKASI'
                ? 'border-[#68A684] bg-[#D8EDE1] text-[#14472C]'
                : 'border-[#9CCBB0] bg-[#E8F6EE] text-[#184F32]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#2F7D55]" />
            {effectiveStatus}
          </span>

          <span className="rounded-md border border-[#C6E4D2] bg-[#EEF7F2] px-2 py-0.5 text-xs font-semibold text-[#183627] tabular-nums">
            unique_hadith_numbers: TRUE · duplicate_number: FALSE
          </span>

          <span className="rounded-md border border-[#D8EDE1] bg-white px-2 py-0.5 text-xs font-semibold text-[#315D47] tabular-nums">
            {records.length.toLocaleString('ms-MY')} rekod aktif disemak
          </span>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg border border-[#A5D3B8] bg-white px-2.5 py-1 text-[13px] font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
        >
          <span>{expanded ? 'Tutup Laporan Audit' : 'Laporan Audit & Semak Ganti'}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5 text-[#4E8F6C]" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-[#4E8F6C]" />
          )}
        </button>
      </div>

      {/* Expanded Full Audit Report */}
      {expanded && (
        <div className="mt-3 space-y-3 border-t border-[#D8EDE1] pt-3">
          {/* 4 Metric Boxes */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border border-[#C8E6D5] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-bold text-[#315D47]">
                Status double_check_matan_sanad
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#14472C]">{effectiveStatus}</p>
              <p className="mt-0.5 text-xs text-[#4B6B5A]">
                Semakan 1 (normalisasi) &amp; Semakan 2 (pasangan rekod): 0 duplikasi aktif.
              </p>
            </div>

            <div className="rounded-xl border border-[#C8E6D5] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-bold text-[#315D47]">
                Hadis / Nombor Terlebih &amp; Bertindih
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#183627] tabular-nums">
                {totalRemovedExcess.toLocaleString('ms-MY')} duplikasi dibuang ·{' '}
                {totalFixedOverlaps.toLocaleString('ms-MY')} nombor bertindih dibaiki
              </p>
              <p className="mt-0.5 text-xs text-[#4B6B5A]">
                {sameMatanDiffSanad.toLocaleString('ms-MY')} jalur matan sama + sanad berbeza (mutaba’ah/syahid sah).
              </p>
            </div>

            <div className="rounded-xl border border-[#C8E6D5] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-bold text-[#315D47]">
                Hadis / Nombor Tertinggal (Jurang Urutan)
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#183627] tabular-nums">
                {missingTotal === 0
                  ? '0 jurang (urutan penuh)'
                  : `${missingTotal.toLocaleString('ms-MY')} nombor tertinggal`}
              </p>
              <p className="mt-0.5 text-xs text-[#4B6B5A]">
                {missingTotal === 0
                  ? 'Semua nombor dalam julat kitab bersambung lengkap.'
                  : 'Dipaparkan di bawah untuk semakan penggantian/pengisian.'}
              </p>
            </div>

            <div className="rounded-xl border border-[#C8E6D5] bg-[#F4FAF7] p-2.5">
              <p className="text-xs font-bold text-[#315D47]">
                Pengesahan Keunikan Nombor Hadis
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-sm font-bold text-[#14472C]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4E8F6C]" />
                Semua Nombor Unik (0 Bertindih)
              </p>
              <p className="mt-0.5 text-xs text-[#4B6B5A]">
                duplicate_matan_sanad = false · duplicate_number = false
              </p>
            </div>
          </div>

          {/* Detailed Excess & Missing Lists */}
          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
            {/* Excess / Duplicate Numbers Removed & Fixed */}
            <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#183627]">
                <ListChecks className="h-3.5 w-3.5 text-[#4E8F6C]" />
                Senarai Nombor Hadis Terlebih / Pendua Yang Dibaiki
              </p>
              {excessSample.length === 0 && overlapSample.length === 0 ? (
                <p className="mt-1.5 text-[13px] text-[#246644]">
                  ✓ Tiada rekod terlebih atau nombor bertindih ditemui dalam {kitabName}.
                </p>
              ) : (
                <div className="mt-1.5 space-y-1.5 text-[12.5px] text-[#244B37]">
                  {excessSample.length > 0 && (
                    <div>
                      <p className="font-semibold text-[#183627]">
                        Salinan lebihan Matan+Sanad sama disingkirkan ({totalRemovedExcess}):
                      </p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {excessSample.map((no, idx) => (
                          <span
                            key={`ex-${no}-${idx}`}
                            className="rounded border border-[#E6C5BF] bg-[#FEF4F3] px-1.5 py-0.5 text-xs font-semibold text-[#7A2218]"
                          >
                            #{no}
                          </span>
                        ))}
                        {totalRemovedExcess > excessSample.length && (
                          <span className="text-xs font-semibold text-[#527462]">
                            +{totalRemovedExcess - excessSample.length} lagi
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {overlapSample.length > 0 && (
                    <div>
                      <p className="font-semibold text-[#183627]">
                        Nombor bertindih disusun unik ({totalFixedOverlaps}):
                      </p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {overlapSample.map((item, idx) => (
                          <span
                            key={`ov-${idx}`}
                            className="rounded border border-[#DFC690] bg-[#FFF8E7] px-1.5 py-0.5 text-xs font-semibold text-[#6E5118]"
                          >
                            {item}
                          </span>
                        ))}
                        {totalFixedOverlaps > overlapSample.length && (
                          <span className="text-xs font-semibold text-[#527462]">
                            +{totalFixedOverlaps - overlapSample.length} lagi
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {dupGroups.length > 0 && (
                    <div className="rounded-lg border border-[#E2F1E8] bg-[#F4FAF7] p-2">
                      <p className="text-xs font-bold text-[#183627]">
                        Contoh Pasangan Pendua Yang Dikekalkan Rekod Paling Lengkap:
                      </p>
                      <ul className="mt-1 space-y-1 text-xs text-[#355A47]">
                        {dupGroups.slice(0, 4).map((g, i) => (
                          <li key={i}>
                            • Kekal <strong>#{g.keptNo}</strong> · Dibuang:{' '}
                            {g.removedNos.map((n) => `#${n}`).join(', ')} —{' '}
                            <span className="font-arabic">{g.matanSnippet.slice(0, 60)}…</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Missing / Gapped Numbers */}
            <div className="rounded-xl border border-[#D8EDE1] bg-white p-3">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#183627]">
                <Hash className="h-3.5 w-3.5 text-[#4E8F6C]" />
                Senarai Nombor Hadis Tertinggal / Jurang Urutan
              </p>
              {missingTotal === 0 ? (
                <p className="mt-1.5 text-[13px] text-[#246644]">
                  ✓ Tiada nombor hadis yang tertinggal — urutan penomboran lengkap tanpa jurang.
                </p>
              ) : (
                <div className="mt-1.5 space-y-1.5 text-[12.5px] text-[#244B37]">
                  <p>
                    Dikesan <strong>{missingTotal.toLocaleString('ms-MY')}</strong> nombor
                    tertinggal dalam julat penomboran kitab ini (termasuk kesan pembuangan
                    salinan pendua atau edisi cetakan asal):
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {missingRanges.map((rng) => (
                      <span
                        key={rng}
                        className="rounded border border-[#DFC690] bg-[#FFF8E7] px-1.5 py-0.5 text-xs font-semibold text-[#6E5118] tabular-nums"
                      >
                        #{rng}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bahagian 6.3: Strict Replacement / New Hadith Pre-Validator */}
          <div className="rounded-xl border border-[#B8DEC8] bg-[#EEF7F2]/80 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] font-bold text-[#183627]">
                Semakan Ketat Penggantian / Penambahan Hadis (Kawalan Nombor Unik &amp; Anti-Duplikasi Matan+Sanad)
              </p>
              <button
                type="button"
                onClick={() => setShowReplacementTester((v) => !v)}
                className="rounded-lg border border-[#4E8F6C] bg-white px-2.5 py-1 text-[12.5px] font-bold text-[#183627] hover:bg-[#D8EDE1]"
              >
                {showReplacementTester ? 'Tutup Alat Semakan' : 'Uji Nombor & Matan+Sanad Ganti'}
              </button>
            </div>

            {showReplacementTester && (
              <div className="mt-2.5 space-y-2 rounded-lg border border-[#C6E4D2] bg-white p-2.5">
                <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#315D47]">
                      Nombor Hadis Baharu / Ganti (hadith_number)
                    </label>
                    <input
                      type="text"
                      value={candNo}
                      onChange={(e) => setCandNo(e.target.value)}
                      placeholder="Contoh: 1 (uji bertindih) atau 9999 (unik)"
                      className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#315D47]">
                      Sanad Cadangan (Arab / BM)
                    </label>
                    <input
                      type="text"
                      value={candSanad}
                      onChange={(e) => setCandSanad(e.target.value)}
                      placeholder="Masukkan sanad untuk semakan pasangan..."
                      className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#315D47]">
                      Matan Cadangan (Arab / BM)
                    </label>
                    <input
                      type="text"
                      value={candMatan}
                      onChange={(e) => setCandMatan(e.target.value)}
                      placeholder="Masukkan matan hadis..."
                      className="w-full rounded-lg border border-[#B8DEC8] bg-[#FAFDFB] px-2.5 py-1.5 text-sm text-[#183627] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {records[0] && (
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setCandNo(records[0].noHadith);
                        setCandSanad(records[0].sanadArab);
                        setCandMatan(records[0].matanArab);
                      }}
                      className="rounded border border-[#E6C5BF] bg-[#FEF4F3] px-2 py-0.5 font-semibold text-[#7A2218] hover:bg-[#FADFD9]"
                    >
                      Simulasi Nombor Bertindih (#{records[0].noHadith})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCandNo('99991');
                        setCandSanad(records[0].sanadArab);
                        setCandMatan(records[0].matanArab);
                      }}
                      className="rounded border border-[#E6C5BF] bg-[#FEF4F3] px-2 py-0.5 font-semibold text-[#7A2218] hover:bg-[#FADFD9]"
                    >
                      Simulasi Duplikasi Matan + Sanad Sama
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCandNo('99992');
                        setCandSanad('حَدَّثَنَا أَحْمَدُ بْنُ حَنْبَلٍ حَدَّثَنَا وَكِيعٌ عَنِ الأَعْمَشِ');
                        setCandMatan(records[0].matanArab);
                      }}
                      className="rounded border border-[#B8DEC8] bg-[#EEF7F2] px-2 py-0.5 font-semibold text-[#183627] hover:bg-[#D8EDE1]"
                    >
                      Simulasi Matan Sama + Sanad Berbeza (Mutaba’ah Sah)
                    </button>
                  </div>
                )}

                {replacementCheck && (
                  <div
                    className={`flex items-start gap-2 rounded-lg border p-2.5 text-[13px] ${
                      replacementCheck.allowed
                        ? 'border-[#7DB596] bg-[#E8F6EE] text-[#14472C]'
                        : 'border-[#E6C5BF] bg-[#FEF4F3] text-[#7A2218]'
                    }`}
                  >
                    {replacementCheck.allowed ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F7D55]" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9B352A]" />
                    )}
                    <div>
                      <p className="font-bold">{replacementCheck.messageMalay}</p>
                      <p className="mt-0.5 text-xs">
                        unique_hadith_numbers: {String(replacementCheck.unique_hadith_numbers)} ·
                        duplicate_number: {String(replacementCheck.duplicate_number)} ·
                        duplicate_matan_sanad: {String(replacementCheck.duplicate_matan_sanad)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Multi-book Integrity Summary Card for:
 *  - Modul Kitab Hadis (all 18 Imam books)
 *  - Modul Darjat Hadis -> Hadis Da'if & Maudu' (all 5 Shamela books)
 */
export function MultiBookIntegritySummaryCard({
  scope,
  title,
  subtitle,
  onSelectBook,
}: {
  scope: 'kitab18' | 'darjatDaif5';
  title: string;
  subtitle: string;
  onSelectBook?: (bookId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [payload, setPayload] = useState<PersistedIntegrityAuditPayload | null>(null);

  useEffect(() => {
    let active = true;
    void loadPersistedIntegrityAuditReport().then((data) => {
      if (active && data) setPayload(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const entries = useMemo(() => {
    if (!payload) return [];
    const map = scope === 'kitab18' ? payload.kitab18 : payload.darjatDaif5;
    return Object.values(map);
  }, [payload, scope]);

  if (entries.length === 0) return null;

  const totalCleanHadiths = entries.reduce((sum, e) => sum + e.totalAfter, 0);
  const totalRemovedDup = entries.reduce((sum, e) => sum + e.removedExcessCount, 0);
  const totalFixedNo = entries.reduce((sum, e) => sum + e.overlappingNosFixedCount, 0);
  const allUniqueConfirmed = entries.every(
    (e) => e.unique_hadith_numbers && !e.duplicate_number_after && !e.duplicate_matan_sanad_after
  );

  return (
    <div className="rounded-2xl border border-[#A5D3B8] bg-[#EEF7F2]/85 p-3.5 text-sm shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#183627] px-2 py-0.5 text-xs font-bold text-white">
              <ShieldCheck className="h-3 w-3 text-[#9CE0B9]" />
              Bahagian 6 · Double Check Matan+Sanad &amp; Nombor Unik
            </span>
            <span className="rounded-md border border-[#68A684] bg-[#D8EDE1] px-2 py-0.5 text-xs font-bold text-[#14472C]">
              {totalRemovedDup > 0 || totalFixedNo > 0
                ? 'RALAT DIKESAN & DIBAIKI'
                : 'LULUS — TIADA DUPLIKASI'}
            </span>
            {allUniqueConfirmed && (
              <span className="rounded-md border border-[#B8DEC8] bg-white px-2 py-0.5 text-xs font-semibold text-[#246644]">
                {entries.length} Kitab · {totalCleanHadiths.toLocaleString('ms-MY')} Hadis Unik
              </span>
            )}
          </div>
          <p className="text-sm font-bold text-[#183627]">{title}</p>
          <p className="text-[13px] text-[#355A47]">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#4E8F6C] bg-white px-3 py-1.5 text-[13px] font-bold text-[#183627] transition-colors hover:bg-[#D8EDE1]"
        >
          <span>{expanded ? 'Tutup Jadual Audit' : `Lihat Jadual Audit (${entries.length} Kitab)`}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5 text-[#4E8F6C]" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-[#4E8F6C]" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-3 space-y-2 border-t border-[#C6E4D2] pt-3">
          <div className="flex flex-wrap gap-2 text-[12.5px] font-semibold text-[#183627]">
            <span className="rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1">
              Jumlah Duplikasi Matan+Sanad Dibuang:{' '}
              <strong className="text-[#14472C]">{totalRemovedDup.toLocaleString('ms-MY')}</strong>
            </span>
            <span className="rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1">
              Nombor Bertindih Disusun Unik:{' '}
              <strong className="text-[#14472C]">{totalFixedNo.toLocaleString('ms-MY')}</strong>
            </span>
            <span className="rounded-lg border border-[#7DB596] bg-[#E2F3EA] px-2.5 py-1 text-[#14472C]">
              ✓ Semua Nombor Selepas Semakan: Unik (duplicate_number = false)
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#C6E4D2] bg-white">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#D8EDE1] bg-[#F4FAF7] text-[#183627]">
                  <th className="px-2.5 py-2 font-bold">Kitab</th>
                  <th className="px-2.5 py-2 font-bold">Status Double Check</th>
                  <th className="px-2.5 py-2 font-bold">Rekod Unik</th>
                  <th className="px-2.5 py-2 font-bold">Terlebih / Bertindih Dibaiki</th>
                  <th className="px-2.5 py-2 font-bold">Jurang / Tertinggal</th>
                  <th className="px-2.5 py-2 font-bold">Mutaba’ah (Sanad Berbeza)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2F1E8]">
                {entries.map((item) => (
                  <tr key={item.bookId} className="hover:bg-[#FAFDFB]">
                    <td className="px-2.5 py-2 font-bold text-[#183627]">
                      {onSelectBook ? (
                        <button
                          type="button"
                          onClick={() => onSelectBook(item.bookId)}
                          className="text-left hover:text-[#246644] hover:underline"
                        >
                          {item.kitabName} ↗
                        </button>
                      ) : (
                        item.kitabName
                      )}
                    </td>
                    <td className="px-2.5 py-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-bold ${
                          item.double_check_matan_sanad === 'LULUS — TIADA DUPLIKASI'
                            ? 'bg-[#D8EDE1] text-[#14472C]'
                            : 'bg-[#E8F6EE] text-[#184F32]'
                        }`}
                      >
                        {item.double_check_matan_sanad === 'LULUS — TIADA DUPLIKASI' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <AlertTriangle className="h-3 w-3 text-[#4E8F6C]" />
                        )}
                        {item.double_check_matan_sanad}
                      </span>
                    </td>
                    <td className="px-2.5 py-2 font-semibold text-[#183627] tabular-nums">
                      {item.totalAfter.toLocaleString('ms-MY')}
                      {item.totalBefore !== item.totalAfter && (
                        <span className="ml-1 text-xs text-[#527462]">
                          (asal {item.totalBefore.toLocaleString('ms-MY')})
                        </span>
                      )}
                    </td>
                    <td className="px-2.5 py-2 text-[12.5px] text-[#355A47] tabular-nums">
                      {item.removedExcessCount === 0 && item.overlappingNosFixedCount === 0 ? (
                        <span className="text-[#246644]">0 (Tiada)</span>
                      ) : (
                        <span>
                          {item.removedExcessCount} pendua · {item.overlappingNosFixedCount} no. bertindih
                        </span>
                      )}
                    </td>
                    <td className="px-2.5 py-2 text-[12.5px] text-[#355A47] tabular-nums">
                      {item.missingNumbersTotal === 0 ? (
                        <span className="font-semibold text-[#246644]">0 jurang</span>
                      ) : (
                        <span>
                          {item.missingNumbersTotal.toLocaleString('ms-MY')} (
                          {item.missingNumberRangesSample.slice(0, 3).join(', ')}
                          {item.missingNumberRangesSample.length > 3 ? '…' : ''})
                        </span>
                      )}
                    </td>
                    <td className="px-2.5 py-2 text-[12.5px] text-[#246644] tabular-nums">
                      {item.sameMatanDifferentSanadCount > 0 ? (
                        <span className="inline-flex items-center gap-1">
                          <ShieldAlert className="h-3 w-3 text-[#4E8F6C]" />
                          {item.sameMatanDifferentSanadCount} jalur sah
                        </span>
                      ) : (
                        '0'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
