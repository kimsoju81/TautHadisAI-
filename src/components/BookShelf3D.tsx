import { useState } from 'react';
import { BookOpen, Layers, LayoutGrid } from 'lucide-react';
import type { CoverMotif, Kitab } from '../types/hadith';

interface BookShelf3DProps {
  kitabList: Kitab[];
  selectedKitabId: string | null;
  hadithCounts: Record<string, number>;
  onSelectKitab: (kitabId: string) => void;
}

export function CoverOrnament({ motif, color }: { motif: CoverMotif; color: string }) {
  switch (motif) {
    case 'octagram':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" stroke={color} strokeWidth="1.4" aria-hidden="true">
          <rect x="16" y="16" width="32" height="32" rx="2" />
          <rect x="16" y="16" width="32" height="32" rx="2" transform="rotate(45 32 32)" />
          <circle cx="32" cy="32" r="9" />
          <circle cx="32" cy="32" r="3" fill={color} opacity="0.35" />
        </svg>
      );
    case 'rosette':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" stroke={color} strokeWidth="1.35" aria-hidden="true">
          <circle cx="32" cy="32" r="20" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="13" />
          <path d="M32 10 L36 28 L54 32 L36 36 L32 54 L28 36 L10 32 L28 28 Z" fill={color} fillOpacity="0.16" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" stroke={color} strokeWidth="1.4" aria-hidden="true">
          <path d="M16 52 L16 30 Q32 10 48 30 L48 52 Z" fill={color} fillOpacity="0.12" />
          <path d="M22 52 L22 33 Q32 19 42 33 L42 52" />
          <circle cx="32" cy="31" r="4" />
        </svg>
      );
    case 'lattice':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" stroke={color} strokeWidth="1.35" aria-hidden="true">
          <polygon points="32,8 52,20 52,44 32,56 12,44 12,20" fill={color} fillOpacity="0.1" />
          <polygon points="32,16 44,24 44,40 32,48 20,40 20,24" />
          <line x1="32" y1="8" x2="32" y2="56" opacity="0.45" />
          <line x1="12" y1="20" x2="52" y2="44" opacity="0.45" />
          <line x1="52" y1="20" x2="12" y2="44" opacity="0.45" />
        </svg>
      );
    case 'crescent':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" stroke={color} strokeWidth="1.4" aria-hidden="true">
          <path
            d="M38 14 A18 18 0 1 0 38 50 A14 14 0 1 1 38 14 Z"
            fill={color}
            fillOpacity="0.22"
          />
          <polygon points="44,26 46,30 50,31 46,33 44,37 42,33 38,31 42,30" fill={color} fillOpacity="0.5" />
        </svg>
      );
    case 'botanical':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" stroke={color} strokeWidth="1.4" aria-hidden="true">
          <path d="M32 52 C32 34 32 22 32 12" />
          <path d="M32 42 C20 38 16 28 20 20 C28 22 32 30 32 42 Z" fill={color} fillOpacity="0.16" />
          <path d="M32 36 C44 32 48 22 44 14 C36 16 32 24 32 36 Z" fill={color} fillOpacity="0.16" />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" stroke={color} strokeWidth="1.4" aria-hidden="true">
          <polygon points="32,8 56,32 32,56 8,32" fill={color} fillOpacity="0.12" />
          <polygon points="32,18 46,32 32,46 18,32" />
          <circle cx="32" cy="32" r="4" fill={color} fillOpacity="0.4" />
        </svg>
      );
    case 'mihrab':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" stroke={color} strokeWidth="1.4" aria-hidden="true">
          <rect x="14" y="10" width="36" height="44" rx="4" />
          <path d="M22 50 L22 30 Q32 16 42 30 L42 50" fill={color} fillOpacity="0.14" />
          <circle cx="32" cy="27" r="3" fill={color} fillOpacity="0.5" />
        </svg>
      );
  }
}

export function BookShelf3D({
  kitabList,
  selectedKitabId,
  hadithCounts,
  onSelectKitab,
}: BookShelf3DProps) {
  const [layoutMode, setLayoutMode] = useState<'rak3d' | 'tulang'>('rak3d');

  // Tiered 7 + 7 + 7 shelf rows for desktop presentation (21 Kitab)
  const rows = [
    kitabList.slice(0, 7),
    kitabList.slice(7, 14),
    kitabList.slice(14),
  ].filter((row) => row.length > 0);

  return (
    <section className="space-y-5">
      {/* Section Header + Layout Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[#183627]">
            Rak {kitabList.length} Kitab Hadis Interaktif
          </h2>
          <p className="text-sm text-[#4B6B5A]">
            Klik mana-mana kitab untuk membuka mod bacaan buku digital berserta sanad, matan, dan terjemahan Bahasa Malaysia.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] p-1">
          <button
            type="button"
            onClick={() => setLayoutMode('rak3d')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
              layoutMode === 'rak3d'
                ? 'bg-[#4E8F6C] text-white shadow-xs'
                : 'text-[#315D47] hover:bg-[#E2F1E8]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Rak 3D ({kitabList.length} Kitab)
          </button>
          <button
            type="button"
            onClick={() => setLayoutMode('tulang')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
              layoutMode === 'tulang'
                ? 'bg-[#4E8F6C] text-white shadow-xs'
                : 'text-[#315D47] hover:bg-[#E2F1E8]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Tulang Buku
          </button>
        </div>
      </div>

      {layoutMode === 'rak3d' ? (
        <div className="space-y-5 sm:space-y-6">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="space-y-2">
              <div
                className={`grid grid-cols-3 gap-2.5 sm:gap-4 ${
                  row.length === 7
                    ? 'xl:grid-cols-7'
                    : row.length === 5
                      ? 'xl:grid-cols-5'
                      : 'xl:grid-cols-6'
                }`}
              >
                {row.map((kitab) => {
                  const isActive = kitab.id === selectedKitabId;
                  const count = hadithCounts[kitab.id] ?? 0;

                  return (
                    <div key={kitab.id} className="book-stage">
                      <button
                        type="button"
                        onClick={() => onSelectKitab(kitab.id)}
                        className={`book-3d group relative flex h-[156px] w-full flex-col justify-between overflow-hidden rounded-r-xl rounded-l-sm border text-left focus-visible:outline-2 focus-visible:outline-[#4E8F6C] sm:h-[218px] ${
                          isActive
                            ? 'book-active ring-2 ring-[#4E8F6C] ring-offset-2 ring-offset-[#EEF7F2]'
                            : ''
                        }`}
                        style={{
                          backgroundColor: kitab.theme.bg,
                          borderColor: kitab.theme.border,
                          boxShadow: isActive
                            ? '6px 14px 24px -10px rgba(36, 75, 55, 0.34), inset 10px 0 0 0 ' +
                              kitab.theme.spine
                            : '4px 10px 18px -10px rgba(36, 75, 55, 0.22), inset 9px 0 0 0 ' +
                              kitab.theme.spine,
                        }}
                      >
                        {/* Subtle spine groove line */}
                        <span
                          className="pointer-events-none absolute top-0 bottom-0 left-[9px] w-px opacity-45 sm:left-[12px]"
                          style={{ backgroundColor: '#FAFDFB' }}
                          aria-hidden="true"
                        />

                        {/* Subtle page edge highlight on right */}
                        <span
                          className="pointer-events-none absolute top-1.5 right-0 bottom-1.5 w-[3px] rounded-r bg-[#FAFDFB]/75"
                          aria-hidden="true"
                        />

                        {/* Inner Decorative Frame */}
                        <div
                          className="relative my-1.5 mr-1.5 ml-[13px] flex h-full flex-col justify-between rounded-lg border border-dashed p-1.5 sm:my-2.5 sm:mr-2.5 sm:ml-[18px] sm:p-2.5"
                          style={{ borderColor: kitab.theme.border }}
                        >
                          {/* Top Row: Number + Arabic Title */}
                          <div className="flex items-start justify-between gap-1">
                            <span
                              className="text-[10px] font-semibold tabular-nums opacity-75 sm:text-[11px]"
                              style={{ color: kitab.theme.subtext }}
                            >
                              {String(kitab.urutan).padStart(2, '0')}
                            </span>
                            <span
                              className="font-arabic truncate text-right text-[11px] leading-tight sm:text-sm"
                              style={{ color: kitab.theme.accent }}
                            >
                              {kitab.namaArab}
                            </span>
                          </div>

                          {/* Center Motif */}
                          <div className="flex items-center justify-center py-0.5 transition-transform duration-200 group-hover:scale-105 sm:py-1">
                            <div className="scale-75 sm:scale-100">
                              <CoverOrnament motif={kitab.theme.motif} color={kitab.theme.accent} />
                            </div>
                          </div>

                          {/* Book Title & Imam Metadata */}
                          <div className="space-y-0.5 sm:space-y-1">
                            <h3
                              className="line-clamp-2 text-[11px] font-bold leading-tight sm:text-[13px] sm:leading-snug"
                              style={{ color: kitab.theme.text }}
                            >
                              {kitab.nama}
                            </h3>
                            <p
                              className="truncate text-[9px] font-medium tabular-nums sm:text-[11px]"
                              style={{ color: kitab.theme.subtext }}
                            >
                              {kitab.tahunWafat} · {count} hadis
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Minimal Pastel Sage Wooden Shelf Ledge */}
              <div
                className="h-2.5 w-full rounded-full bg-gradient-to-b from-[#CBE5D6] to-[#B5D8C4] shadow-[0_6px_12px_-6px_rgba(36,75,55,0.28)]"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      ) : (
        /* Pastel Stacked Spine View (Inspired by Horizontal Book Spines) */
        <div className="mx-auto max-w-3xl space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-3.5 shadow-xs md:p-6">
          {kitabList.map((kitab) => {
            const isActive = kitab.id === selectedKitabId;
            const count = hadithCounts[kitab.id] ?? 0;

            return (
              <button
                key={kitab.id}
                type="button"
                onClick={() => onSelectKitab(kitab.id)}
                className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#4E8F6C] ${
                  isActive ? 'ring-2 ring-[#4E8F6C]' : ''
                }`}
                style={{
                  backgroundColor: kitab.theme.bg,
                  borderColor: kitab.theme.border,
                  boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.55), inset 0 -2px 0 rgba(36,75,55,0.08)',
                }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: kitab.theme.spine, color: '#FAFDFB' }}
                  >
                    <span className="text-xs font-bold tabular-nums">
                      {String(kitab.urutan).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span
                        className="truncate text-sm font-bold"
                        style={{ color: kitab.theme.text }}
                      >
                        {kitab.nama}
                      </span>
                      <span
                        className="font-arabic text-base"
                        style={{ color: kitab.theme.accent }}
                      >
                        {kitab.namaArab}
                      </span>
                    </div>
                    <p className="truncate text-xs" style={{ color: kitab.theme.subtext }}>
                      {kitab.imam} · {kitab.tahunWafat} · {count} hadis sampel
                    </p>
                  </div>
                </div>

                <span
                  className="flex shrink-0 items-center gap-1 text-xs font-semibold opacity-80 transition-opacity group-hover:opacity-100"
                  style={{ color: kitab.theme.accent }}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Buka
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
