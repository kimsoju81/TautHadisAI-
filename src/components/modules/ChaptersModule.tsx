import { useMemo, useState } from 'react';
import { BookMarked } from 'lucide-react';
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

interface ChaptersModuleProps {
  kitabList: Kitab[];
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

export function ChaptersModule({
  kitabList,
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
}: ChaptersModuleProps) {
  const [selectedKitabId, setSelectedKitabId] = useState<string>('semua');
  const [selectedBab, setSelectedBab] = useState<string>('semua');
  const [visibleLimit, setVisibleLimit] = useState(20);

  const availableBabs = useMemo(() => {
    const source =
      selectedKitabId === 'semua'
        ? hadithList
        : hadithList.filter((h) => h.kitabId === selectedKitabId);
    return Array.from(new Set(source.map((h) => h.bab)));
  }, [hadithList, selectedKitabId]);

  const filteredHadiths = useMemo(() => {
    return hadithList.filter((h) => {
      if (selectedKitabId !== 'semua' && h.kitabId !== selectedKitabId) return false;
      if (selectedBab !== 'semua' && h.bab !== selectedBab) return false;
      return true;
    });
  }, [hadithList, selectedKitabId, selectedBab]);

  return (
    <section className="space-y-5">
      <div className="space-y-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <BookMarked className="h-4 w-4 text-[#4E8F6C]" />
            <h2 className="text-[15px] font-bold text-[#183627]">
              Pelayar Bab &amp; Fasal Kitab ({availableBabs.length} Bab)
            </h2>
          </div>

          <select
            value={selectedKitabId}
            onChange={(e) => {
              setSelectedKitabId(e.target.value);
              setSelectedBab('semua');
              setVisibleLimit(20);
            }}
            aria-label="Pilih kitab untuk tapisan bab"
            className="rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] px-3 py-2 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
          >
            <option value="semua">Semua 21 Kitab</option>
            {kitabList.map((k) => (
              <option key={k.id} value={k.id}>
                {k.urutan}. {k.nama}
              </option>
            ))}
          </select>
        </div>

        {/* Bab Chips */}
        <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto pt-1">
          <button
            type="button"
            onClick={() => {
              setSelectedBab('semua');
              setVisibleLimit(20);
            }}
            className={`rounded-xl border px-3 py-1.5 text-sm font-semibold transition-colors ${
              selectedBab === 'semua'
                ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white'
                : 'border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
            }`}
          >
            Semua Bab ({filteredHadiths.length})
          </button>
          {availableBabs.map((bab) => (
            <button
              key={bab}
              type="button"
              onClick={() => {
                setSelectedBab(selectedBab === bab ? 'semua' : bab);
                setVisibleLimit(20);
              }}
              className={`rounded-xl border px-3 py-1.5 text-left text-sm font-medium transition-colors ${
                selectedBab === bab
                  ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white'
                  : 'border-[#D8EDE1] bg-[#FAFDFB] text-[#244B37] hover:border-[#68A684] hover:bg-[#EEF7F2]'
              }`}
            >
              {bab}
            </button>
          ))}
        </div>
      </div>

      <ReaderToolbar settings={settings} onChange={onSettingsChange} showViewToggle />

      <div className="space-y-4">
        {filteredHadiths.slice(0, visibleLimit).map((hadith) => {
          const kitab = kitabMap[hadith.kitabId];
          if (!kitab) return null;
          const related = (hadith.hadisBerkaitanIds ?? [])
            .map((id) => hadithList.find((h) => h.id === id))
            .filter((h): h is Hadith => Boolean(h))
            .map((h) => ({ hadith: h, kitab: kitabMap[h.kitabId] }))
            .filter((item) => Boolean(item.kitab));

          return (
            <HadithCard
              key={hadith.id}
              hadith={hadith}
              kitab={kitab}
              perawiUtama={rijalMap[hadith.perawiUtamaId]}
              relatedHadiths={related}
              settings={settings}
              bookmark={bookmarksMap[hadith.id]}
              onToggleBookmark={onToggleBookmark}
              onSaveNote={onSaveNote}
              onOpenRijal={onOpenRijal}
              onOpenPinpoint={onOpenPinpoint}
              onOpenSanadTree={onOpenSanadTree}
              onOpenKitabHadith={onOpenKitabHadith}
            />
          );
        })}

        {filteredHadiths.length > visibleLimit && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleLimit((v) => v + 20)}
              className="rounded-xl border border-[#B8DEC8] bg-[#FAFDFB] px-5 py-2.5 text-sm font-semibold text-[#244B37] shadow-xs transition-colors hover:bg-[#D8EDE1]"
            >
              Papar 20 Hadis Lagi ({visibleLimit} / {filteredHadiths.length.toLocaleString('ms-MY')})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
