import { Atom, BookMarked, BookOpen, BookOpenText, BookText, Compass, Scale, ShieldAlert, ShieldCheck, Users, X } from 'lucide-react';
import type { MainTabId, ModuleId } from '../types/hadith';
import { PWAInstallButton } from './PWAInstallControls';

interface SidebarProps {
  activeModule: ModuleId | 'menu-utama';
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectMainTab: (tab: MainTabId) => void;
}

export const CONTROL_PAD_ITEMS: { id: MainTabId; label: string; icon: typeof BookOpen }[] = [
  { id: 'menu-utama', label: 'Menu Utama', icon: Compass },
  { id: 'kitab', label: 'Kitab Hadis', icon: BookOpen },
  { id: 'quran', label: 'Al-Quran', icon: BookOpenText },
  { id: 'perawi', label: 'Perawi', icon: Users },
  { id: 'tafsir', label: 'Tafsir Al-Quran', icon: BookMarked },
  { id: 'asbab', label: 'Asbab Al-Nuzul', icon: BookText },
  { id: 'tauhid', label: 'Tauhid', icon: Compass },
  { id: 'mazhab', label: 'Mazhab', icon: Scale },
  { id: 'darjat', label: 'Darjat Hadis', icon: ShieldCheck },
  { id: 'sirah', label: 'Sirah', icon: BookOpen },
  { id: 'hadis-daif', label: 'Hadis Daif', icon: ShieldAlert },
  { id: 'sains-rujukan', label: 'Tetapan', icon: Atom },
];

export function resolveActiveMainTab(mod: ModuleId | 'menu-utama'): MainTabId {
  if (mod === 'menu-utama') return 'menu-utama';
  if (mod === 'sirah') return 'sirah';
  if (mod === 'perawi') return 'perawi';
  if (mod === 'quran') return 'quran';
  if (mod === 'tafsir') return 'tafsir';
  if (mod === 'asbab') return 'asbab';
  if (mod === 'tauhid') return 'tauhid';
  if (mod === 'mazhab') return 'mazhab';
  if (mod === 'darjat') return 'darjat';
  if (mod === 'hadis-daif') return 'hadis-daif';
  if (mod === 'sains-rujukan') return 'sains-rujukan';
  return 'kitab';
}

function getHeaderSubtitle(tab: MainTabId): string {
  switch (tab) {
    case 'menu-utama':
      return 'اللهم صل على محمد وآل محمد';
    case 'sirah':
      return 'Koleksi 7 Kitab Induk Sirah Nabawiyyah';
    case 'quran':
      return 'Indeks 114 Surah & 30 Juzuk';
    case 'tafsir':
      return 'Koleksi 5 Kitab Induk Tafsir Al-Quran';
    case 'perawi':
      return '9 Kitab Induk Rijal & Al-Kuna · 11,040 Perawi';
    case 'asbab':
      return 'Koleksi 7 Kitab Asbab al-Nuzul';
    case 'tauhid':
      return 'Koleksi 14 Kitab Induk Tauhid & Akidah';
    case 'mazhab':
      return 'Koleksi 37 Kitab Mazhab';
    case 'darjat':
      return 'Koleksi 9 Kitab Mustalah & Takhrij';
    case 'hadis-daif':
      return '5 Kitab Hadis Da’if & Maudu’ (12,521 Hadis)';
    default:
      return 'Perpustakaan 21 Kitab Hadis & Rijal';
  }
}

export function Sidebar({
  activeModule,
  mobileOpen,
  onCloseMobile,
  onSelectMainTab,
}: SidebarProps) {
  const activeMainTab = resolveActiveMainTab(activeModule);

  const sidebarInner = (
    <div className="flex h-full flex-col bg-[#FAFDFB]">
      {/* Sidebar Header */}
      <div className="shrink-0 border-b border-[#D8EDE1] px-3 pt-3.5 pb-2.5">
        <div className="flex items-center justify-between gap-1.5">
          <div className="min-w-0">
            <p className="text-sm font-bold tracking-tight text-[#183627] font-arabic leading-snug" dir="rtl">
              لو كان بيننا الحبيب
            </p>
            <p className={`mt-0.5 text-[10.5px] leading-snug text-[#4B6B5A] ${activeMainTab === 'menu-utama' ? 'font-arabic text-xs' : ''}`} {...(activeMainTab === 'menu-utama' ? { dir: 'rtl' } : {})}>
              {getHeaderSubtitle(activeMainTab)}
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#315D47] hover:bg-[#E2F1E8] lg:hidden"
            aria-label="Tutup menu sisi"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Vertical Stacked Module Navigation List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
        <div className="mb-1.5 px-1 text-[10.5px] font-bold uppercase tracking-wider text-[#315D47]">
          Bacalah Kitab
        </div>

        {CONTROL_PAD_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeMainTab === item.id && activeModule !== 'carian';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectMainTab(item.id);
                onCloseMobile();
              }}
              className={`flex w-full items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#4E8F6C] ${
                isActive
                  ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white shadow-xs'
                  : 'border-[#B8DEC8] bg-white text-[#244B37] hover:border-[#68A684] hover:bg-[#EEF7F2]'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-[#4E8F6C]'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* PWA Install Prompt Button */}
      <div className="shrink-0 border-t border-[#D8EDE1] p-2.5">
        <PWAInstallButton />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-[190px] lg:shrink-0 lg:border-r lg:border-[#B8DEC8] xl:w-[205px]">
        {sidebarInner}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Bacalah Kitab"
        >
          <div
            className="fixed inset-0 bg-[#183627]/35 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-[50vw] min-w-[176px] max-w-[220px] border-r border-[#B8DEC8] shadow-xl bg-white">
            {sidebarInner}
          </aside>
        </div>
      )}
    </>
  );
}
