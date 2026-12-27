import { BookOpenCheck, LayoutList, Minus, Plus } from 'lucide-react';
import type { ReaderSettings } from '../types/hadith';

interface ReaderToolbarProps {
  settings: ReaderSettings;
  onChange: (next: ReaderSettings) => void;
  showViewToggle?: boolean;
}

export function ReaderToolbar({
  settings,
  onChange,
  showViewToggle = false,
}: ReaderToolbarProps) {
  const adjustFont = (delta: number) => {
    const nextSize = Math.min(34, Math.max(20, settings.arabicFontSize + delta));
    onChange({ ...settings, arabicFontSize: nextSize });
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] px-4 py-3 shadow-xs">
      {/* Checkboxes: Hide Sanad, Hide Harakat, Hide Translation */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#183627] select-none">
          <input
            type="checkbox"
            checked={settings.hideSanad}
            onChange={(e) => onChange({ ...settings, hideSanad: e.target.checked })}
            className="h-4 w-4 cursor-pointer rounded border-[#68A684] accent-[#4E8F6C]"
          />
          <span>Sembunyi Sanad</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-[#244B37] select-none">
          <input
            type="checkbox"
            checked={settings.hideHarakat}
            onChange={(e) => onChange({ ...settings, hideHarakat: e.target.checked })}
            className="h-4 w-4 cursor-pointer rounded border-[#68A684] accent-[#4E8F6C]"
          />
          <span>Sembunyi Baris</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-[#244B37] select-none">
          <input
            type="checkbox"
            checked={settings.hideTranslation}
            onChange={(e) => onChange({ ...settings, hideTranslation: e.target.checked })}
            className="h-4 w-4 cursor-pointer rounded border-[#68A684] accent-[#4E8F6C]"
          />
          <span>Sembunyi Terjemahan</span>
        </label>
      </div>

      {/* Right Controls: Font Size + View Mode */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Arabic Font Size Stepper */}
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-medium text-[#4B6B5A]">Fon Arab:</span>
          <div className="flex items-center rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] p-0.5">
            <button
              type="button"
              onClick={() => adjustFont(-2)}
              disabled={settings.arabicFontSize <= 20}
              aria-label="Kecilkan fon Arab"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-[#244B37] transition-colors hover:bg-[#D8EDE1] disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[42px] text-center text-sm font-semibold text-[#183627] tabular-nums">
              {settings.arabicFontSize}px
            </span>
            <button
              type="button"
              onClick={() => adjustFont(2)}
              disabled={settings.arabicFontSize >= 34}
              aria-label="Besarkan fon Arab"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-[#244B37] transition-colors hover:bg-[#D8EDE1] disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Open-Book vs Card View Mode Switcher */}
        {showViewToggle && (
          <div className="flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] p-0.5">
            <button
              type="button"
              onClick={() => onChange({ ...settings, viewMode: 'buku' })}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-semibold whitespace-nowrap transition-colors ${
                settings.viewMode === 'buku'
                  ? 'bg-[#4E8F6C] text-white'
                  : 'text-[#315D47] hover:bg-[#D8EDE1]'
              }`}
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              Model Buku
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...settings, viewMode: 'kad' })}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-semibold whitespace-nowrap transition-colors ${
                settings.viewMode === 'kad'
                  ? 'bg-[#4E8F6C] text-white'
                  : 'text-[#315D47] hover:bg-[#D8EDE1]'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              Paparan Kad
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
