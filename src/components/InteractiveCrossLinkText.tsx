import { useMemo } from 'react';
import {
  BookOpen,
  BookOpenText,
  Scale,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import {
  extractCrossLinkEntitiesFromText,
  useReactiveCrossLinkStore,
  type CrossLinkEntityMatch,
} from '../utils/reactiveCrossLinkEngine';
import type { HadithGradeKey } from '../data/hadithGradingRefData';

export interface CrossLinkCallbacks {
  onOpenPerawi?: (rijalId: string) => void;
  onOpenKitab?: (kitabId: string) => void;
  onOpenQuranRef?: (surahNum: number, ayahNum?: number) => void;
  onOpenDarjat?: (gradeKey: HadithGradeKey) => void;
  onOpenTauhid?: (bookId?: string) => void;
  onOpenMazhab?: (mazhabId?: string) => void;
}

interface InteractiveCrossLinkBarProps extends CrossLinkCallbacks {
  texts: string[];
  extraPerawiChips?: { id: string; label: string; labelArab?: string }[];
  extraKitabChips?: { id: string; label: string }[];
  title?: string;
  compact?: boolean;
}

export function InteractiveCrossLinkBar({
  texts,
  extraPerawiChips = [],
  extraKitabChips = [],
  title = 'Pinpoint Sanad & Rujukan Silang Interaktif:',
  compact = false,
  onOpenPerawi,
  onOpenKitab,
  onOpenQuranRef,
  onOpenDarjat,
  onOpenTauhid,
  onOpenMazhab,
}: InteractiveCrossLinkBarProps) {
  // Subscribe to reactive store so newly registered entities appear automatically
  const store = useReactiveCrossLinkStore();

  const matches = useMemo(() => {
    const combined = texts.filter(Boolean).join(' · ');
    return extractCrossLinkEntitiesFromText(combined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texts.join('|'), store.discoveredEntities.length]);

  const handleEntityClick = (m: CrossLinkEntityMatch) => {
    if (m.type === 'perawi') {
      onOpenPerawi?.(m.targetId);
    } else if (m.type === 'kitab') {
      onOpenKitab?.(m.targetId);
    } else if (m.type === 'quran') {
      onOpenQuranRef?.(m.surahNum ?? 1, m.ayahNum ?? 1);
    } else if (m.type === 'darjat') {
      onOpenDarjat?.(m.gradeKey ?? 'Sahih');
    } else if (m.type === 'tauhid') {
      onOpenTauhid?.(m.targetId);
    } else if (m.type === 'mazhab') {
      onOpenMazhab?.(m.targetId);
    }
  };

  if (
    matches.length === 0 &&
    extraPerawiChips.length === 0 &&
    extraKitabChips.length === 0
  ) {
    return null;
  }

  return (
    <div
      className={`rounded-xl border border-[#C8E6D5] bg-[#EEF7F2]/85 ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
      }`}
    >
      <p className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-[#1E4B35]">
        <UserRound className="h-3.5 w-3.5 text-[#4E8F6C]" />
        <span>{title}</span>
      </p>

      <div className="flex flex-wrap items-center gap-1.5">
        {/* Explicit Extra Perawi Pinpoint Sanad Chips */}
        {extraPerawiChips.map((p) => (
          <button
            key={`extra-perawi-${p.id}`}
            type="button"
            onClick={() => onOpenPerawi?.(p.id)}
            title="Klik untuk Pinpoint Sanad (Panel Pantas Jarh wa Ta’dil & Rijal)"
            className="inline-flex items-center gap-1 rounded-lg border border-dashed border-[#68A684] bg-[#FAFDFB] px-2.5 py-1 text-[13px] font-semibold text-[#183627] transition-colors hover:border-solid hover:border-[#4E8F6C] hover:bg-[#D8EDE1]"
          >
            <UserRound className="h-3 w-3 text-[#4E8F6C]" />
            <span>{p.label}</span>
            {p.labelArab && (
              <span className="font-arabic text-base text-[#2F684B]" dir="rtl">
                ({p.labelArab})
              </span>
            )}
          </button>
        ))}

        {/* Explicit Extra 21 Kitab Hadis Chips */}
        {extraKitabChips.map((k) => (
          <button
            key={`extra-kitab-${k.id}`}
            type="button"
            onClick={() => onOpenKitab?.(k.id)}
            title="Klik untuk membuka Kitab dalam Modul 21 Kitab Hadis"
            className="inline-flex items-center gap-1 rounded-lg border border-[#8AC0A2] bg-white px-2.5 py-1 text-[13px] font-semibold text-[#183627] transition-colors hover:border-[#4E8F6C] hover:bg-[#D8EDE1]"
          >
            <BookOpen className="h-3 w-3 text-[#4E8F6C]" />
            <span>{k.label}</span>
          </button>
        ))}

        {/* Auto-detected Cross-Link Entities from Arabic & Malay Text */}
        {matches.map((m) => {
          const isPerawi = m.type === 'perawi';
          const isKitab = m.type === 'kitab';
          const isQuran = m.type === 'quran';
          const isDarjat = m.type === 'darjat';
          const isTauhid = m.type === 'tauhid';

          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleEntityClick(m)}
              title={`Klik untuk membuka rujukan silang: ${m.label}`}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[13px] font-semibold transition-colors ${
                isPerawi
                  ? 'border-dashed border-[#68A684] bg-[#FAFDFB] text-[#183627] hover:border-solid hover:bg-[#D8EDE1]'
                  : isKitab
                  ? 'border-[#8AC0A2] bg-white text-[#1E4B35] hover:bg-[#D8EDE1]'
                  : isQuran
                  ? 'border-[#B8DEC8] bg-[#F4FAF7] text-[#246644] hover:bg-[#D8EDE1]'
                  : isDarjat
                  ? 'border-[#E7DEC7] bg-[#FFF8E7] text-[#5A4820] hover:bg-[#F5E9CE]'
                  : 'border-[#C1DCF0] bg-[#E3F2FD]/60 text-[#1E425E] hover:bg-[#CBE5F8]'
              }`}
            >
              {isPerawi ? (
                <UserRound className="h-3 w-3 text-[#4E8F6C]" />
              ) : isKitab ? (
                <BookOpen className="h-3 w-3 text-[#4E8F6C]" />
              ) : isQuran ? (
                <BookOpenText className="h-3 w-3 text-[#4E8F6C]" />
              ) : isDarjat ? (
                <ShieldCheck className="h-3 w-3 text-[#8F7640]" />
              ) : isTauhid ? (
                <Sparkles className="h-3 w-3 text-[#2B658E]" />
              ) : (
                <Scale className="h-3 w-3 text-[#2B658E]" />
              )}
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
