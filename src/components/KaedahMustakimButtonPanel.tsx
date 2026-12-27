import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import type { Hadith, HadithStatus, Kitab } from '../types/hadith';
import {
  runDoubleCheckAndKaedahMustakim,
  type DoubleCheckMustakimInput,
} from '../utils/kaedahMustakimEngine';

const AUTO_HIDE_EVENT = 'kitab18-kaedah-mustakim-autohide';
const FULLTEXT_CACHE_KEY = 'kitab18_mustakim_fulltext_cache_v2';

interface CachedFullEntryTranslation {
  babMelayu?: string;
  terjemahanMatan: string;
  terjemahanSyarah?: string;
  terjemahanTakhrij?: string;
  terjemahanNota?: string;
  updatedAt: number;
}

let memoryFulltextCache: Record<string, CachedFullEntryTranslation> | null = null;

function getFulltextCacheMap(): Record<string, CachedFullEntryTranslation> {
  if (memoryFulltextCache) return memoryFulltextCache;
  if (typeof window === 'undefined') {
    memoryFulltextCache = {};
    return memoryFulltextCache;
  }
  try {
    const raw = window.localStorage.getItem(FULLTEXT_CACHE_KEY);
    memoryFulltextCache = raw ? (JSON.parse(raw) as Record<string, CachedFullEntryTranslation>) : {};
  } catch {
    memoryFulltextCache = {};
  }
  return memoryFulltextCache;
}

function loadCachedEntryTranslation(entryId: string): CachedFullEntryTranslation | null {
  return getFulltextCacheMap()[entryId] ?? null;
}

function saveCachedEntryTranslation(entryId: string, data: CachedFullEntryTranslation): void {
  if (typeof window === 'undefined') return;
  try {
    const cache = getFulltextCacheMap();
    cache[entryId] = data;
    window.localStorage.setItem(FULLTEXT_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Abaikan jika storan penuh
  }
}

interface KaedahMustakimButtonPanelProps {
  entryId: string;
  bookId?: string;
  bookTitle: string;
  shamelaId?: number;
  noAsal: string;
  bab: string;
  tajukSub?: string;
  matanArab: string;
  syarahArab?: string;
  notaKakiArab?: string;
  komentarUlamaArab?: string;
  takhrijArab?: string;
  hukumArab?: string;
  grade: HadithStatus | string;
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
}

export function KaedahMustakimButtonPanel({
  entryId,
  bookId = 'syafii-kitab-al-umm',
  bookTitle,
  shamelaId,
  noAsal,
  bab,
  tajukSub,
  matanArab,
  syarahArab,
  notaKakiArab,
  komentarUlamaArab,
  takhrijArab,
  hukumArab,
  grade,
  hadithList,
  kitabMap,
}: KaedahMustakimButtonPanelProps) {
  // Default hide: tertutup secara lalai
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fullEntryTranslation, setFullEntryTranslation] =
    useState<CachedFullEntryTranslation | null>(null);
  const [isRefining, setIsRefining] = useState(false);

  // Auto-hide: apabila entri lain dibuka atau halaman/bab bertukar, panel ini tertutup secara automatik
  useEffect(() => {
    setIsOpen(false);
    setFullEntryTranslation(loadCachedEntryTranslation(entryId));
  }, [entryId, bookId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleAutoHide = (e: Event) => {
      const customEvent = e as CustomEvent<{ activeEntryId: string }>;
      if (customEvent.detail?.activeEntryId !== entryId) {
        setIsOpen(false);
      }
    };
    window.addEventListener(AUTO_HIDE_EVENT, handleAutoHide);
    return () => {
      window.removeEventListener(AUTO_HIDE_EVENT, handleAutoHide);
    };
  }, [entryId]);

  // Jalankan doubleCheck & Kaedah Mustakim apabila panel dibuka
  const mustakimOutput = useMemo(() => {
    if (!isOpen) return null;
    const input: DoubleCheckMustakimInput = {
      entryId,
      bookId,
      bookTitle,
      noAsal,
      bab,
      tajukSub,
      matanArab,
      syarahArab,
      notaKakiArab,
      komentarUlamaArab,
      takhrijArab,
      hukumArab,
      grade: grade as HadithStatus,
      hadithList,
      kitabMap,
    };
    return runDoubleCheckAndKaedahMustakim(input);
  }, [
    isOpen,
    entryId,
    bookId,
    bookTitle,
    noAsal,
    bab,
    tajukSub,
    matanArab,
    syarahArab,
    notaKakiArab,
    komentarUlamaArab,
    takhrijArab,
    hukumArab,
    grade,
    hadithList,
    kitabMap,
  ]);

  const runDeepFullEntryTranslation = useCallback(
    async (forceRefresh = false) => {
      if (isRefining) return;
      if (!forceRefresh) {
        const cached = loadCachedEntryTranslation(entryId);
        if (cached && cached.terjemahanMatan.trim().length > 15) {
          setFullEntryTranslation(cached);
          return;
        }
      }

      setIsRefining(true);
      try {
        const response = await fetch('/api/mustakim/translate-entry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            entryId,
            bookTitle,
            noAsal,
            bab,
            tajukSub,
            matanArab,
            syarahArab,
            takhrijArab,
            notaKakiArab,
            komentarUlamaArab,
            hukumArab,
          }),
        });

        if (response.ok) {
          const data = (await response.json()) as {
            babMelayu?: string;
            terjemahanMatan?: string;
            terjemahanSyarah?: string;
            terjemahanTakhrij?: string;
            terjemahanNota?: string;
          };
          if (data.terjemahanMatan && data.terjemahanMatan.trim().length > 15) {
            const record: CachedFullEntryTranslation = {
              babMelayu: data.babMelayu?.trim() || undefined,
              terjemahanMatan: data.terjemahanMatan.trim(),
              terjemahanSyarah: data.terjemahanSyarah?.trim() || undefined,
              terjemahanTakhrij: data.terjemahanTakhrij?.trim() || undefined,
              terjemahanNota: data.terjemahanNota?.trim() || undefined,
              updatedAt: Date.now(),
            };
            saveCachedEntryTranslation(entryId, record);
            setFullEntryTranslation(record);
          }
        }
      } catch {
        // Kekalkan terjemahan penuh tempatan Kaedah Mustakim jika luar talian
      } finally {
        setIsRefining(false);
      }
    },
    [
      isRefining,
      entryId,
      bookTitle,
      noAsal,
      bab,
      tajukSub,
      matanArab,
      syarahArab,
      takhrijArab,
      notaKakiArab,
      komentarUlamaArab,
      hukumArab,
    ]
  );

  // Apabila panel dibuka, jalankan semakan penuh terjemahan semua isi teks secara automatik jika belum disimpan dalam cache
  useEffect(() => {
    if (!isOpen) return;
    const cached = loadCachedEntryTranslation(entryId);
    if (cached) {
      setFullEntryTranslation(cached);
      return;
    }
    void runDeepFullEntryTranslation(false);
  }, [isOpen, entryId, runDeepFullEntryTranslation]);

  const handleToggle = () => {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    if (nextOpen && typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(AUTO_HIDE_EVENT, {
          detail: { activeEntryId: entryId },
        })
      );
    }
  };

  const activeBabMelayu =
    fullEntryTranslation?.babMelayu || mustakimOutput?.babMelayu || bab;
  const activeMatanMelayu =
    fullEntryTranslation?.terjemahanMatan ||
    mustakimOutput?.terjemahanMatanMustakim ||
    '';
  const activeSyarahMelayu =
    fullEntryTranslation?.terjemahanSyarah ||
    mustakimOutput?.terjemahanSyarahMustakim;
  const activeTakhrijMelayu =
    fullEntryTranslation?.terjemahanTakhrij ||
    mustakimOutput?.terjemahanTakhrijMustakim;
  const activeNotaMelayu =
    fullEntryTranslation?.terjemahanNota ||
    mustakimOutput?.terjemahanNotaMustakim;

  const handleCopyMustakim = async () => {
    if (!mustakimOutput) return;
    const lines = [
      `[Terjemahan Penuh Kaedah Mustakim — ${bookTitle} (${noAsal})]`,
      `Bab: ${activeBabMelayu}`,
      `Terjemahan Penuh Isi Teks / Matan:\n${activeMatanMelayu}`,
      activeSyarahMelayu ? `Terjemahan Syarah & Huraian:\n${activeSyarahMelayu}` : '',
      activeTakhrijMelayu ? `Terjemahan Takhrij & Penilaian:\n${activeTakhrijMelayu}` : '',
      activeNotaMelayu ? `Terjemahan Nota Kaki & Komentar:\n${activeNotaMelayu}` : '',
      `Status Double-Check: ${mustakimOutput.auditLogNote}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="space-y-2">
      {/* Nota Teks Arab Asal + Butang Khas Kaedah Mustakim (Default Hide & Auto-Hide) */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7]/80 px-3 py-2">
        <p className="text-[13px] italic text-[#527462]">
          Nota: Teks Arab asal dipaparkan secara langsung bagi tujuan rujukan dan salinan semula. <strong>Kaedah Mustakim</strong> digunakan sebagai pilihan terakhir (<em>last choice</em>) selepas proses <em>Double Check Wajib</em> dua hala (Arab ↔ Melayu).
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggle}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[13px] font-bold transition-colors ${
              isOpen
                ? 'border-[#387556] bg-[#4E8F6C] text-white shadow-2xs'
                : 'border-[#B8DEC8] bg-white text-[#183627] hover:border-[#4E8F6C] hover:bg-[#D8EDE1]'
            }`}
            title="Buka terjemahan penuh semua isi teks berasaskan penaakulan logik konteks dan makna matan/teks (Protokol Terakhir: Kaedah Mustakim selepas Double Check)"
          >
            <Sparkles className="h-3 w-3" />
            Kaedah Mustakim (Pilihan Terakhir)
            {isOpen ? (
              <ChevronUp className="h-3 w-3" />
            ) : (
              <ChevronDown className="h-3 w-3" />
            )}
          </button>
        </div>
      </div>

      {/* Panel Terjemahan Kaedah Mustakim (Tersembunyi Secara Lalai & Auto-Hide) */}
      {isOpen && mustakimOutput && (
        <div className="space-y-2.5 rounded-xl border border-[#A5D3B8] bg-[#EEF7F2] p-3.5 text-sm shadow-2xs">
          {/* Header Status Double-Check & Protokol Terakhir */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C8E6D5] pb-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-[#246644] px-2 py-0.5 text-[12.5px] font-bold text-white">
                <ShieldCheck className="h-3 w-3" />
                Double-Check Wajib &amp; Protokol Terakhir: Kaedah Mustakim
              </span>
              <span className="rounded-md border border-[#B8DEC8] bg-white px-2 py-0.5 text-[12.5px] font-semibold text-[#246644]">
                Arah Semakan: {mustakimOutput.doubleCheckDirection}
              </span>
              {isRefining && (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#B8DEC8] bg-[#F4FAF7] px-2 py-0.5 text-[12.5px] font-semibold text-[#246644]">
                  <RefreshCw className="h-3 w-3 animate-spin" />
                  Menyemak &amp; Menterjemah Semua Isi Teks (Kaedah Mustakim)...
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => void handleCopyMustakim()}
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2 py-1 text-[12.5px] font-bold text-[#183627] hover:bg-[#D8EDE1]"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-[#246644]" />
                ) : (
                  <Copy className="h-3 w-3 text-[#4E8F6C]" />
                )}
                {copied ? 'Disalin ✓' : 'Salin Terjemahan'}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-[#B8DEC8] bg-white px-2 py-1 text-[12.5px] font-semibold text-[#4B6B5A] hover:bg-[#D8EDE1] hover:text-[#183627]"
              >
                Sembunyikan
              </button>
            </div>
          </div>

          {/* Terjemahan Tajuk Bab */}
          <div className="rounded-lg border border-[#D8EDE1] bg-white px-3 py-2">
            <p className="text-[13px] font-bold text-[#246644]">
              Terjemahan Bab &amp; Perbahasan (Kaedah Mustakim):
            </p>
            <p className="mt-0.5 font-semibold text-[#183627]">
              {activeBabMelayu}
            </p>
          </div>

          {/* Terjemahan Penuh Semua Isi Teks / Matan / Syarah / Takhrij / Nota */}
          <div className="space-y-2.5 rounded-lg border border-[#D8EDE1] bg-white p-3 leading-relaxed text-[#183627]">
            <div>
              <p className="text-[13px] font-bold text-[#246644]">
                Terjemahan Penuh Isi Teks Bahasa Melayu (Penaakulan Logik Konteks &amp; Makna Matan/Teks — Kaedah Mustakim):
              </p>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#183627]">
                {activeMatanMelayu}
              </p>
            </div>

            {activeSyarahMelayu && (
              <div className="border-t border-[#E2F1E8] pt-2">
                <p className="text-[13px] font-bold text-[#246644]">
                  Terjemahan Syarah &amp; Huraian (Kaedah Mustakim):
                </p>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-[#244B37]">
                  {activeSyarahMelayu}
                </p>
              </div>
            )}

            {activeTakhrijMelayu && (
              <div className="border-t border-[#E2F1E8] pt-2">
                <p className="text-[13px] font-bold text-[#246644]">
                  Terjemahan Takhrij &amp; Penilaian Sanad (Kaedah Mustakim):
                </p>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-[#244B37]">
                  {activeTakhrijMelayu}
                </p>
              </div>
            )}

            {activeNotaMelayu && (
              <div className="border-t border-[#E2F1E8] pt-2">
                <p className="text-[13px] font-bold text-[#246644]">
                  Terjemahan Nota Kaki &amp; Komentar Ulama (Kaedah Mustakim):
                </p>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-[#355A47]">
                  {activeNotaMelayu}
                </p>
              </div>
            )}
          </div>

          {/* Nota Status & Log Protokol Terakhir (Kaedah Mustakim) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[12.5px] text-[#355A47]">
            <span>
              <strong>Log Status Double-Check:</strong> {mustakimOutput.auditLogNote}
            </span>
            <button
              type="button"
              onClick={() => void runDeepFullEntryTranslation(true)}
              disabled={isRefining}
              className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-white px-2.5 py-1 text-[12.5px] font-bold text-[#246644] hover:bg-[#D8EDE1] disabled:opacity-50"
            >
              <RefreshCw className={`h-3 w-3 ${isRefining ? 'animate-spin' : ''}`} />
              {isRefining
                ? 'Menyemak Double-Check & Kaedah Mustakim...'
                : 'Semak Semula Dwi-Arah Penuh (Kaedah Mustakim)'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

