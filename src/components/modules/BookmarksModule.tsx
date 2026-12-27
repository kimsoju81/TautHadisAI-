import { Bookmark, Trash2 } from 'lucide-react';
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

interface BookmarksModuleProps {
  bookmarks: BookmarkEntry[];
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  rijalMap: Record<string, Rijal>;
  settings: ReaderSettings;
  onSettingsChange: (next: ReaderSettings) => void;
  onToggleBookmark: (hadithId: string) => void;
  onSaveNote: (hadithId: string, note: string) => void;
  onClearAllBookmarks: () => void;
  onOpenRijal: (rijalId: string) => void;
  onOpenPinpoint: (target: PinpointTarget) => void;
  onOpenSanadTree: (hadithId: string) => void;
  onOpenKitabHadith: (kitabId: string, hadithId: string) => void;
}

export function BookmarksModule({
  bookmarks,
  hadithList,
  kitabMap,
  rijalMap,
  settings,
  onSettingsChange,
  onToggleBookmark,
  onSaveNote,
  onClearAllBookmarks,
  onOpenRijal,
  onOpenPinpoint,
  onOpenSanadTree,
  onOpenKitabHadith,
}: BookmarksModuleProps) {
  const savedItems = bookmarks
    .map((bm) => {
      const hadith = hadithList.find((h) => h.id === bm.hadithId);
      if (!hadith) return null;
      const kitab = kitabMap[hadith.kitabId];
      if (!kitab) return null;
      return { bm, hadith, kitab };
    })
    .filter((item): item is { bm: BookmarkEntry; hadith: Hadith; kitab: Kitab } => Boolean(item));

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D8EDE1] text-[#246644]">
            <Bookmark className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-[15px] font-bold text-[#183627]">
              Hadis Ditanda &amp; Catatan Peribadi ({savedItems.length})
            </h2>
            <p className="text-sm text-[#4B6B5A]">
              Disimpan secara automatik di pelayar anda untuk ulang kaji dan hafalan.
            </p>
          </div>
        </div>

        {savedItems.length > 0 && (
          <button
            type="button"
            onClick={onClearAllBookmarks}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E1ADA9] bg-[#FDECEB] px-3 py-1.5 text-sm font-semibold text-[#7A2D28] transition-colors hover:bg-[#F9DDD9]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Kosongkan Semua Penanda
          </button>
        )}
      </div>

      {savedItems.length === 0 ? (
        <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-12 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-[#8CC3A4]" />
          <p className="mt-3 text-sm font-bold text-[#183627]">Belum ada hadis ditanda</p>
          <p className="mt-1 text-sm text-[#4B6B5A]">
            Tekan butang &ldquo;Tanda&rdquo; atau &ldquo;Catatan&rdquo; pada mana-mana kad hadis untuk menyimpannya di sini.
          </p>
        </div>
      ) : (
        <>
          <ReaderToolbar settings={settings} onChange={onSettingsChange} showViewToggle />
          <div className="space-y-4">
            {savedItems.map(({ bm, hadith, kitab }) => {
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
                  bookmark={bm}
                  onToggleBookmark={onToggleBookmark}
                  onSaveNote={onSaveNote}
                  onOpenRijal={onOpenRijal}
                  onOpenPinpoint={onOpenPinpoint}
                  onOpenSanadTree={onOpenSanadTree}
                  onOpenKitabHadith={onOpenKitabHadith}
                />
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
