import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import type {
  BookmarkEntry,
  Hadith,
  Kitab,
  PinpointTarget,
  ReaderSettings,
  Rijal,
} from '../../types/hadith';
import { HadithCard } from '../HadithCard';
import { ReaderToolbar } from '../ReaderToolbar';

interface FeaturedModuleProps {
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  rijalMap: Record<string, Rijal>;
  settings: ReaderSettings;
  bookmarksMap: Record<string, BookmarkEntry>;
  onSettingsChange: (next: ReaderSettings) => void;
  onToggleBookmark: (hadithId: string) => void;
  onSaveNote: (hadithId: string, note: string) => void;
  onOpenRijal: (rijalId: string) => void;
  onOpenPinpoint: (target: PinpointTarget) => void;
  onOpenSanadTree: (hadithId: string) => void;
  onOpenKitabHadith: (kitabId: string, hadithId: string) => void;
}

export function FeaturedModule({
  hadithList,
  kitabMap,
  rijalMap,
  settings,
  bookmarksMap,
  onSettingsChange,
  onToggleBookmark,
  onSaveNote,
  onOpenRijal,
  onOpenPinpoint,
  onOpenSanadTree,
  onOpenKitabHadith,
}: FeaturedModuleProps) {
  const featuredList = useMemo(() => {
    const flagged = hadithList.filter((h) => h.isPilihan);
    return flagged.length > 0 ? flagged : hadithList.slice(0, 8);
  }, [hadithList]);

  const [index, setIndex] = useState(0);
  const current = featuredList[index] ?? featuredList[0];
  const currentKitab = current ? kitabMap[current.kitabId] : undefined;

  if (!current || !currentKitab) return null;

  const related = (current.hadisBerkaitanIds ?? [])
    .map((id) => hadithList.find((h) => h.id === id))
    .filter((h): h is Hadith => Boolean(h))
    .map((h) => ({ hadith: h, kitab: kitabMap[h.kitabId] }))
    .filter((item) => Boolean(item.kitab));

  return (
    <section className="space-y-5">
      {/* Focus Navigation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF8E7] text-[#6F5B2D]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-[15px] font-bold text-[#183627]">
              Hadis Pilihan &amp; Jawami’ Al-Kalim
            </h2>
            <p className="text-sm text-[#4B6B5A] tabular-nums">
              Paparan fokus ke-{index + 1} daripada {featuredList.length} hadis teras agama
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + featuredList.length) % featuredList.length)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 text-sm font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
          >
            <ChevronLeft className="h-4 w-4" />
            Sebelumnya
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % featuredList.length)}
            className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
          >
            Seterusnya
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <ReaderToolbar settings={settings} onChange={onSettingsChange} showViewToggle />

      <HadithCard
        hadith={current}
        kitab={currentKitab}
        perawiUtama={rijalMap[current.perawiUtamaId]}
        relatedHadiths={related}
        settings={settings}
        bookmark={bookmarksMap[current.id]}
        onToggleBookmark={onToggleBookmark}
        onSaveNote={onSaveNote}
        onOpenRijal={onOpenRijal}
        onOpenPinpoint={onOpenPinpoint}
        onOpenSanadTree={onOpenSanadTree}
        onOpenKitabHadith={onOpenKitabHadith}
      />

      {/* Quick Selector Strip */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {featuredList.map((h, i) => {
          const k = kitabMap[h.kitabId];
          if (!k) return null;
          const active = i === index;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`rounded-xl border p-3 text-left text-sm transition-colors ${
                active
                  ? 'border-[#4E8F6C] bg-[#D8EDE1] text-[#143324]'
                  : 'border-[#B8DEC8] bg-[#FAFDFB] text-[#244B37] hover:bg-[#EEF7F2]'
              }`}
            >
              <p className="font-bold">{k.namaRingkas} · No. {h.noHadith}</p>
              <p className="mt-0.5 line-clamp-1 text-[13px] text-[#4B6B5A]">{h.bab}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
