import { useMemo, useState } from 'react';
import type {
  BookmarkEntry,
  Hadith,
  Kitab,
  PinpointTarget,
  ReaderSettings,
  Rijal,
  TopikId,
} from '../../types/hadith';
import { HadithCard } from '../HadithCard';
import { ReaderToolbar } from '../ReaderToolbar';

interface IndexModuleProps {
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  rijalMap: Record<string, Rijal>;
  settings: ReaderSettings;
  bookmarksMap: Record<string, BookmarkEntry>;
  onSettingsChange: (next: ReaderSettings) => void;
  onToggleBookmark: (hadithId: string) => void;
  onSaveNote: (hadithId: string, note: string) => void;
  onOpenRijal: (rijalId: string) => void;
  onOpenPinpoint?: (target: PinpointTarget) => void;
  onOpenSanadTree: (hadithId: string) => void;
  onOpenKitabHadith: (kitabId: string, hadithId: string) => void;
}

const TOPICS: { id: TopikId; title: string; arab: string; desc: string }[] = [
  { id: 'Iman', title: 'Iman & Akidah', arab: 'الإيمان', desc: 'Niat, nasihat agama, tawakal, dan istiqamah.' },
  { id: 'Solat', title: 'Solat & Taharah', arab: 'الصلاة', desc: 'Kunci solat, kesucian air, jemaah, dan ke masjid.' },
  { id: 'Ilmu', title: 'Ilmu & Al-Quran', arab: 'العلم', desc: 'Kewajipan menuntut ilmu, Al-Quran, dan amanah hadis.' },
  { id: 'Akhlak', title: 'Akhlak & Rahmat', arab: 'الأخلاق', desc: 'Takwa, kasih sayang, kesetaraan, dan larangan zalim.' },
  { id: 'Muamalat', title: 'Muamalat & Halal', arab: 'المعاملات', desc: 'Jual beli mudah, khiyar, syubhat, dan elak mudarat.' },
  { id: 'Doa & Zikir', title: 'Doa & Zikir', arab: 'الدعاء والذكر', desc: 'Wasiat zikir selepas solat, doa mustajab, dan qanaah.' },
  { id: 'Puasa & Zakat', title: 'Puasa & Zakat', arab: 'الصيام والزكاة', desc: 'Perisai puasa, keberkatan sahur, dan infak mulia.' },
  { id: 'Adab & Keluarga', title: 'Adab & Masyarakat', arab: 'الأدب', desc: 'Kelembutan, menyantuni jiran/tetamu, dan hargai masa.' },
];

export function IndexModule({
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
}: IndexModuleProps) {
  const [selectedTopic, setSelectedTopic] = useState<TopikId>('Iman');
  const [visibleLimit, setVisibleLimit] = useState(20);

  const countsByTopic = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const h of hadithList) {
      counts[h.topik] = (counts[h.topik] ?? 0) + 1;
    }
    return counts;
  }, [hadithList]);

  const filteredHadiths = useMemo(
    () => hadithList.filter((h) => h.topik === selectedTopic),
    [hadithList, selectedTopic]
  );

  return (
    <section className="space-y-5">
      {/* Topic Index Grid */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {TOPICS.map((topic) => {
          const active = selectedTopic === topic.id;
          const count = countsByTopic[topic.id] ?? 0;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => {
                setSelectedTopic(topic.id);
                setVisibleLimit(20);
              }}
              className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#4E8F6C] ${
                active
                  ? 'border-[#4E8F6C] bg-[#D8EDE1] shadow-xs'
                  : 'border-[#B8DEC8] bg-[#FAFDFB] hover:border-[#68A684] hover:bg-[#EEF7F2]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-bold text-[#183627]">{topic.title}</span>
                <span className="font-arabic text-base text-[#4E8F6C]">{topic.arab}</span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#4B6B5A]">
                {topic.desc}
              </p>
              <p className="mt-3 text-[13px] font-semibold text-[#315D47] tabular-nums">
                {count} hadis tersedia
              </p>
            </button>
          );
        })}
      </div>

      <ReaderToolbar settings={settings} onChange={onSettingsChange} showViewToggle />

      <div className="space-y-4">
        {filteredHadiths.slice(0, visibleLimit).map((hadith) => {
          const kitab = kitabMap[hadith.kitabId];
          if (!kitab) return null;
          return (
            <HadithCard
              key={hadith.id}
              hadith={hadith}
              kitab={kitab}
              perawiUtama={rijalMap[hadith.perawiUtamaId]}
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
