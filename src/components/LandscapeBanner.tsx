import type { TafsirKitab } from '../data/tafsirData';
import type { Kitab, ModuleId } from '../types/hadith';

interface LandscapeBannerProps {
  activeModule: ModuleId;
  activeKitab: Kitab | null;
  activeTafsirBook?: TafsirKitab | null;
  totalKitab: number;
  totalHadiths: number;
  totalRijal: number;
  onResetHome: () => void;
}

const MODULE_TITLES: Record<ModuleId, string> = {
  kitab: 'Kitab Hadis (21 Kitab)',
  sirah: 'Sirah Nabawiyyah (7 Kitab)',
  quran: 'Al-Quran',
  tafsir: 'Tafsir Al-Quran',
  perawi: 'Perawi',
  mazhab: 'Mazhab',
  asbab: 'Asbab Al-Nuzul',
  tauhid: 'Tauhid',
  darjat: 'Darjat Hadis',
  'hadis-daif': "Hadis Da'if & Maudu'",
  'sains-rujukan': 'Tetapan',
  carian: 'Carian Hadis',
  indeks: 'Indeks Topik',
  penanda: 'Penanda & Catatan',
  banding: 'Perbandingan Dua Kitab',
  bab: 'Pelayar Bab Fikah',
  pilihan: 'Hadis Pilihan',
  info: 'Garis Masa 21 Imam',
  sanad: 'Pohon Sanad Interaktif',
  'menu-utama': 'Menu Utama',
};

export function LandscapeBanner({
  activeModule,
  activeKitab,
  activeTafsirBook = null,
  totalKitab,
  totalHadiths,
  totalRijal,
  onResetHome,
}: LandscapeBannerProps) {
  const currentTitle = MODULE_TITLES[activeModule] ?? 'Kitab Hadis (21 Kitab)';
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] shadow-[0_8px_28px_-14px_rgba(42,96,68,0.16)]">
      {/* Original Pastel Green Dawn Landscape SVG Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1200 260"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="skyPastel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAFDFB" />
              <stop offset="48%" stopColor="#EEF7F2" />
              <stop offset="82%" stopColor="#E3F2FD" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFF8E7" stopOpacity="0.85" />
            </linearGradient>
            <radialGradient id="dawnSun" cx="84%" cy="28%" r="34%">
              <stop offset="0%" stopColor="#F7E6C4" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#FFF8E7" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#EEF7F2" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hillFar" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#CFE7D9" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#E2F1E8" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="hillMid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#B8DEC8" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#D8EDE1" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="hillNear" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9BCBB0" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#D8EDE1" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Soft dawn sky */}
          <rect width="1200" height="260" fill="url(#skyPastel)" />
          <rect width="1200" height="260" fill="url(#dawnSun)" />

          {/* Subtle geometric Islamic 8-point rosette watermark on far left */}
          <g transform="translate(88, 62)" opacity="0.18" stroke="#68A684" strokeWidth="1.2" fill="none">
            <rect x="-34" y="-34" width="68" height="68" rx="4" />
            <rect x="-34" y="-34" width="68" height="68" rx="4" transform="rotate(45)" />
            <circle cx="0" cy="0" r="22" />
            <circle cx="0" cy="0" r="46" strokeDasharray="3 5" />
          </g>

          {/* Gentle crescent moon & subtle stars */}
          <g transform="translate(970, 56)">
            <path
              d="M 16 -22 A 24 24 0 1 0 16 22 A 19 19 0 1 1 16 -22 Z"
              fill="#E7CFA0"
              opacity="0.9"
            />
            <circle cx="28" cy="-8" r="2.2" fill="#8CC3A4" opacity="0.7" />
            <circle cx="44" cy="10" r="1.7" fill="#68A684" opacity="0.55" />
            <circle cx="-30" cy="-16" r="1.8" fill="#8CC3A4" opacity="0.55" />
          </g>

          {/* Minimalist Mosque Silhouette on Right Terraced Hill */}
          <g transform="translate(875, 118)" opacity="0.65">
            {/* Left Minaret */}
            <rect x="0" y="28" width="12" height="72" rx="2" fill="#A9D2BA" />
            <path d="M 0 28 Q 6 12 12 28 Z" fill="#88BC9E" />
            <rect x="4" y="8" width="4" height="8" rx="2" fill="#88BC9E" />

            {/* Side Dome Left */}
            <path d="M 24 64 Q 44 30 64 64 Z" fill="#B6DAC4" />
            <rect x="22" y="64" width="44" height="38" fill="#C4E3D0" />

            {/* Main Central Dome */}
            <path d="M 60 56 Q 100 4 140 56 Z" fill="#8EC2A4" />
            <line x1="100" y1="6" x2="100" y2="18" stroke="#68A684" strokeWidth="2" />
            <circle cx="100" cy="4" r="3" fill="#D4B475" />
            <rect x="56" y="56" width="88" height="48" fill="#B2D8C2" />
            {/* Arches */}
            <path d="M 74 104 L 74 78 Q 82 68 90 78 L 90 104 Z" fill="#EEF7F2" opacity="0.85" />
            <path d="M 94 104 L 94 74 Q 100 66 106 74 L 106 104 Z" fill="#EEF7F2" opacity="0.85" />
            <path d="M 110 104 L 110 78 Q 118 68 126 78 L 126 104 Z" fill="#EEF7F2" opacity="0.85" />

            {/* Side Dome Right */}
            <path d="M 136 64 Q 156 30 176 64 Z" fill="#B6DAC4" />
            <rect x="134" y="64" width="44" height="38" fill="#C4E3D0" />

            {/* Right Minaret */}
            <rect x="188" y="24" width="12" height="76" rx="2" fill="#A9D2BA" />
            <path d="M 188 24 Q 194 8 200 24 Z" fill="#88BC9E" />
            <rect x="192" y="4" width="4" height="8" rx="2" fill="#88BC9E" />
          </g>

          {/* Layered Pastel Terraced Hills */}
          <path
            d="M 0 185 Q 240 135 510 175 T 1040 162 Q 1130 155 1200 170 L 1200 260 L 0 260 Z"
            fill="url(#hillFar)"
          />
          <path
            d="M 0 212 Q 290 168 610 202 T 1200 192 L 1200 260 L 0 260 Z"
            fill="url(#hillMid)"
          />
          <path
            d="M 0 232 Q 380 198 760 228 T 1200 214 L 1200 260 L 0 260 Z"
            fill="url(#hillNear)"
          />
        </svg>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col gap-3 px-6 py-5 md:flex-row md:items-end md:justify-between md:px-8 md:py-6">
        <div className="max-w-2xl space-y-1.5">
          {/* Soft Pastel Selawat Calligraphy */}
          <p
            className="font-arabic text-xl font-bold text-[#4E8F6C] md:text-2xl"
            aria-label="Allahumma salli 'ala Muhammad wa ali Muhammad"
          >
            اللهم صل على محمد وآل محمد
          </p>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <button
              type="button"
              onClick={onResetHome}
              className="text-left text-2xl font-bold tracking-tight text-[#183627] transition-colors hover:text-[#4E8F6C] focus-visible:outline-2 focus-visible:outline-[#4E8F6C] md:text-3xl"
            >
              {currentTitle}
            </button>
            {activeModule === 'kitab' && activeKitab && (
              <>
                <span className="text-sm font-medium text-[#4E8F6C]">·</span>
                <span className="text-sm font-semibold text-[#315D47]">{activeKitab.nama}</span>
              </>
            )}
            {activeModule === 'tafsir' && activeTafsirBook && (
              <>
                <span className="text-sm font-medium text-[#4E8F6C]">·</span>
                <span className="text-sm font-semibold text-[#315D47]">{activeTafsirBook.nama}</span>
              </>
            )}
          </div>

          {activeModule === 'kitab' && activeKitab && (
            <p className="text-sm leading-relaxed text-[#3F6351]">
              {activeKitab.imam} ({activeKitab.tahunWafat}) · {activeKitab.wilayah} · {activeKitab.kategoriKitab}
            </p>
          )}
          {activeModule === 'tafsir' && activeTafsirBook && (
            <p className="text-sm leading-relaxed text-[#3F6351]">
              {activeTafsirBook.pengarang} ({activeTafsirBook.tahunWafat}) · {activeTafsirBook.cetakanAtauWilayah} · {activeTafsirBook.kategoriTafsir}
            </p>
          )}
        </div>

        {/* Clean Unboxed Archival Metadata (Zero-Pill Discipline) */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#3F6351] tabular-nums md:pb-1">
          <span>{totalKitab.toLocaleString('en-US')} Kitab Muktabar</span>
          <span aria-hidden="true" className="text-[#8CC3A4]">·</span>
          <span>{totalHadiths.toLocaleString('en-US')} Hadis Bersanad</span>
          <span aria-hidden="true" className="text-[#8CC3A4]">·</span>
          <span>{totalRijal.toLocaleString('en-US')} Rijal Al-Hadith</span>
        </div>
      </div>
    </section>
  );
}
