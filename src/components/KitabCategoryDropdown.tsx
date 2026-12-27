import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Filter, Search, Tag, X } from 'lucide-react';
import {
  KITAB_CATEGORY_MAP,
  KITAB_CONTENT_CATEGORIES,
  type KitabContentCategory,
} from '../data/kitabAlUmmAndMazhabOfflineCorpus';
import { normalizeSearch } from '../utils/arabic';

export interface KitabCategoryDropdownProps {
  value: KitabContentCategory | 'semua';
  onChange: (value: KitabContentCategory | 'semua') => void;
  countsByCategory?: Map<KitabContentCategory, number> | Partial<Record<KitabContentCategory, number>>;
  totalCount?: number;
  label?: string;
  helperText?: string;
  placeholder?: string;
  className?: string;
  compact?: boolean;
  disciplineNotes?: Partial<Record<KitabContentCategory, string>>;
}

function getCategoryCount(
  countsByCategory: KitabCategoryDropdownProps['countsByCategory'],
  id: KitabContentCategory
): number | undefined {
  if (!countsByCategory) return undefined;
  if (countsByCategory instanceof Map) {
    return countsByCategory.get(id) ?? 0;
  }
  return countsByCategory[id] ?? 0;
}

export function KitabCategoryBadge({
  categoryId,
  secondary = false,
  onClick,
  showArabic = false,
}: {
  categoryId: KitabContentCategory;
  secondary?: boolean;
  onClick?: () => void;
  showArabic?: boolean;
}) {
  const meta = KITAB_CATEGORY_MAP[categoryId];
  if (!meta) return null;

  const baseClass = secondary
    ? 'border-[#CFE7D9] bg-[#F4FAF7] text-[#315D47]'
    : meta.badgeClass;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        title={`${meta.labelMelayu} (${meta.labelArab}) — Klik untuk tapis kategori ini`}
        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[12.5px] font-bold transition-opacity hover:opacity-85 ${baseClass}`}
      >
        <Tag className="h-2.5 w-2.5 shrink-0 opacity-75" />
        <span>{meta.shortLabel}</span>
        {showArabic && (
          <span className="font-arabic text-xs font-normal opacity-80">
            ({meta.labelArab})
          </span>
        )}
      </button>
    );
  }

  return (
    <span
      title={`${meta.labelMelayu} (${meta.labelArab})`}
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[12.5px] font-bold ${baseClass}`}
    >
      <Tag className="h-2.5 w-2.5 shrink-0 opacity-75" />
      <span>{meta.shortLabel}</span>
      {showArabic && (
        <span className="font-arabic text-xs font-normal opacity-80">
          ({meta.labelArab})
        </span>
      )}
    </span>
  );
}

export function KitabCategoryDropdown({
  value,
  onChange,
  countsByCategory,
  totalCount,
  label = 'Klasifikasi Kategori Kandungan Kitab',
  helperText,
  placeholder = 'Cari 36 kategori fiqh, fatwa, akidah, hadis, muamalat & Lain-Lain...',
  className = '',
  compact = false,
  disciplineNotes,
}: KitabCategoryDropdownProps) {
  const [open, setOpen] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [onlyNonEmpty, setOnlyNonEmpty] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 20);
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const activeMeta = value === 'semua' ? null : KITAB_CATEGORY_MAP[value] ?? null;
  const activeCount =
    value === 'semua'
      ? totalCount
      : getCategoryCount(countsByCategory, value);

  const filteredCategories = useMemo(() => {
    const q = normalizeSearch(filterText);
    return KITAB_CONTENT_CATEGORIES.filter((cat) => {
      if (onlyNonEmpty && countsByCategory) {
        const cnt = getCategoryCount(countsByCategory, cat.id) ?? 0;
        if (cnt <= 0) return false;
      }
      if (!q) return true;
      const hay = normalizeSearch(
        `${cat.labelMelayu} ${cat.shortLabel} ${cat.labelArab} ${cat.description} ${cat.id}`
      );
      return hay.includes(q);
    });
  }, [filterText, onlyNonEmpty, countsByCategory]);

  const terasList = useMemo(
    () => filteredCategories.filter((c) => c.group === 'teras-18'),
    [filteredCategories]
  );
  const lanjutanList = useMemo(
    () => filteredCategories.filter((c) => c.group === 'lanjutan-turath'),
    [filteredCategories]
  );
  const sandaranList = useMemo(
    () => filteredCategories.filter((c) => c.group === 'sandaran-lain'),
    [filteredCategories]
  );

  const handleSelect = (nextValue: KitabContentCategory | 'semua') => {
    onChange(nextValue);
    setOpen(false);
    setFilterText('');
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {!compact && (
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-bold tracking-wide text-[#183627] uppercase">
            <Filter className="h-3.5 w-3.5 text-[#246644]" />
            {label} ({KITAB_CONTENT_CATEGORIES.length} Kategori)
          </span>
          {helperText && (
            <span className="text-[12.5px] font-semibold text-[#3B6B52]">{helperText}</span>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className={`flex w-full items-center justify-between gap-2 rounded-xl border bg-white px-3 text-left transition-colors sm:w-auto sm:min-w-[310px] sm:max-w-xl ${
            compact ? 'py-1.5 text-[13px]' : 'py-2 text-sm'
          } ${
            open
              ? 'border-[#246644] ring-2 ring-[#4E8F6C]/20'
              : value !== 'semua'
                ? 'border-[#4E8F6C] bg-[#F4FAF7]'
                : 'border-[#B8DEC8] hover:border-[#7DB596] hover:bg-[#FAFDFB]'
          }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <Tag className="h-3.5 w-3.5 shrink-0 text-[#246644]" />
            {activeMeta ? (
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="truncate font-bold text-[#14472C]">
                  {activeMeta.labelMelayu}
                </span>
                <span className="hidden shrink-0 font-arabic text-[13px] text-[#3B6B52] md:inline">
                  ({activeMeta.labelArab})
                </span>
              </span>
            ) : (
              <span className="truncate font-bold text-[#183627]">
                Semua Kategori ({KITAB_CONTENT_CATEGORIES.length} Klasifikasi Kandungan Kitab)
              </span>
            )}
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            {activeCount !== undefined && (
              <span className="rounded-md bg-[#E5F4EC] px-1.5 py-0.5 text-xs font-bold text-[#14472C] tabular-nums">
                {activeCount.toLocaleString('ms-MY')}
              </span>
            )}
            <ChevronDown
              className={`h-4 w-4 text-[#246644] transition-transform ${open ? 'rotate-180' : ''}`}
            />
          </span>
        </button>

        {value !== 'semua' && (
          <button
            type="button"
            onClick={() => handleSelect('semua')}
            className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] font-bold text-[#183627] hover:bg-[#D8EDE1]"
          >
            <X className="h-3 w-3" />
            Reset Kategori
          </button>
        )}
      </div>

      {/* Panel Dropdown Bercarian */}
      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute left-0 z-40 mt-1.5 w-full min-w-[300px] max-w-[540px] overflow-hidden rounded-2xl border border-[#9ACFB2] bg-white shadow-lg"
        >
          {/* Bar Carian Pantas Dalam Dropdown */}
          <div className="space-y-2 border-b border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#4E8F6C]" />
              <input
                ref={searchInputRef}
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-xl border border-[#B8DEC8] bg-white py-1.5 pr-8 pl-8 text-sm font-medium text-[#183627] placeholder-[#6B8E7B] focus:border-[#246644] focus:outline-none"
              />
              {filterText && (
                <button
                  type="button"
                  onClick={() => setFilterText('')}
                  aria-label="Padam carian kategori"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-[#527462] hover:bg-[#E5F4EC]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
              <span className="font-semibold text-[#4B6B5A]">
                Memaparkan {filteredCategories.length} / {KITAB_CONTENT_CATEGORIES.length} kategori
              </span>
              {countsByCategory && (
                <label className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#244B37]">
                  <input
                    type="checkbox"
                    checked={onlyNonEmpty}
                    onChange={(e) => setOnlyNonEmpty(e.target.checked)}
                    className="h-3 w-3 accent-[#246644]"
                  />
                  Hanya kategori berekod (&gt;0)
                </label>
              )}
            </div>
          </div>

          {/* Pilihan Lalai: Semua Kategori */}
          <div className="max-h-80 overflow-y-auto p-1.5">
            <button
              type="button"
              role="option"
              aria-selected={value === 'semua'}
              onClick={() => handleSelect('semua')}
              className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition-colors ${
                value === 'semua'
                  ? 'bg-[#246644] font-bold text-white'
                  : 'font-bold text-[#183627] hover:bg-[#EEF7F2]'
              }`}
            >
              <span className="flex items-center gap-2">
                {value === 'semua' ? (
                  <Check className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <span className="h-3.5 w-3.5 shrink-0" />
                )}
                <span>Semua Kategori (Lalai)</span>
              </span>
              {totalCount !== undefined && (
                <span
                  className={`rounded-md px-1.5 py-0.5 text-xs font-bold tabular-nums ${
                    value === 'semua'
                      ? 'bg-white/20 text-white'
                      : 'bg-[#E5F4EC] text-[#14472C]'
                  }`}
                >
                  {totalCount.toLocaleString('ms-MY')}
                </span>
              )}
            </button>

            {terasList.length > 0 && (
              <div className="mt-2">
                <div className="px-2.5 py-1 text-xs font-bold tracking-wide text-[#4E8F6C] uppercase">
                  18 Kategori Teras Kitab
                </div>
                <div className="space-y-0.5">
                  {terasList.map((cat) => {
                    const cnt = getCategoryCount(countsByCategory, cat.id);
                    const isSelected = value === cat.id;
                    const note = disciplineNotes?.[cat.id];
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        title={note ? `${cat.description} — ${note}` : cat.description}
                        onClick={() => handleSelect(cat.id)}
                        className={`flex w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                          isSelected
                            ? 'bg-[#246644] text-white'
                            : cnt === 0
                              ? 'text-[#617D6E] hover:bg-[#F4FAF7]'
                              : 'text-[#183627] hover:bg-[#EEF7F2]'
                        }`}
                      >
                        <div className="flex min-w-0 items-start gap-2">
                          {isSelected ? (
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <span
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full border ${cat.badgeClass}`}
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-bold leading-snug">{cat.labelMelayu}</p>
                            <p
                              className={`font-arabic text-[12.5px] leading-snug ${
                                isSelected ? 'text-[#D8F3E5]' : 'text-[#4B6B5A]'
                              }`}
                            >
                              {cat.labelArab}
                            </p>
                          </div>
                        </div>
                        {cnt !== undefined && (
                          <span
                            className={`shrink-0 rounded-md px-1.5 py-0.5 text-xs font-bold tabular-nums ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : cnt === 0
                                  ? 'bg-[#F0F5F2] text-[#7A9486]'
                                  : 'bg-[#E5F4EC] text-[#14472C]'
                            }`}
                          >
                            {cnt}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {lanjutanList.length > 0 && (
              <div className="mt-2 border-t border-[#E5F4EC] pt-2">
                <div className="px-2.5 py-1 text-xs font-bold tracking-wide text-[#4E8F6C] uppercase">
                  17 Kategori Fiqh &amp; Turath Lanjutan
                </div>
                <div className="space-y-0.5">
                  {lanjutanList.map((cat) => {
                    const cnt = getCategoryCount(countsByCategory, cat.id);
                    const isSelected = value === cat.id;
                    const note = disciplineNotes?.[cat.id];
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        title={note ? `${cat.description} — ${note}` : cat.description}
                        onClick={() => handleSelect(cat.id)}
                        className={`flex w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                          isSelected
                            ? 'bg-[#246644] text-white'
                            : cnt === 0
                              ? 'text-[#617D6E] hover:bg-[#F4FAF7]'
                              : 'text-[#183627] hover:bg-[#EEF7F2]'
                        }`}
                      >
                        <div className="flex min-w-0 items-start gap-2">
                          {isSelected ? (
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <span
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full border ${cat.badgeClass}`}
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-bold leading-snug">{cat.labelMelayu}</p>
                            <p
                              className={`font-arabic text-[12.5px] leading-snug ${
                                isSelected ? 'text-[#D8F3E5]' : 'text-[#4B6B5A]'
                              }`}
                            >
                              {cat.labelArab}
                            </p>
                          </div>
                        </div>
                        {cnt !== undefined && (
                          <span
                            className={`shrink-0 rounded-md px-1.5 py-0.5 text-xs font-bold tabular-nums ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : cnt === 0
                                  ? 'bg-[#F0F5F2] text-[#7A9486]'
                                  : 'bg-[#E5F4EC] text-[#14472C]'
                            }`}
                          >
                            {cnt}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {sandaranList.length > 0 && (
              <div className="mt-2 border-t border-[#E5F4EC] pt-2">
                <div className="px-2.5 py-1 text-xs font-bold tracking-wide text-[#4E8F6C] uppercase">
                  Kategori Sandaran (Masail Mutafarriqah)
                </div>
                <div className="space-y-0.5">
                  {sandaranList.map((cat) => {
                    const cnt = getCategoryCount(countsByCategory, cat.id);
                    const isSelected = value === cat.id;
                    const note = disciplineNotes?.[cat.id];
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        title={note ? `${cat.description} — ${note}` : cat.description}
                        onClick={() => handleSelect(cat.id)}
                        className={`flex w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                          isSelected
                            ? 'bg-[#246644] text-white'
                            : cnt === 0
                              ? 'text-[#617D6E] hover:bg-[#F4FAF7]'
                              : 'text-[#183627] hover:bg-[#EEF7F2]'
                        }`}
                      >
                        <div className="flex min-w-0 items-start gap-2">
                          {isSelected ? (
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <span
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full border ${cat.badgeClass}`}
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-bold leading-snug">{cat.labelMelayu}</p>
                            <p
                              className={`font-arabic text-[12.5px] leading-snug ${
                                isSelected ? 'text-[#D8F3E5]' : 'text-[#4B6B5A]'
                              }`}
                            >
                              {cat.labelArab}
                            </p>
                          </div>
                        </div>
                        {cnt !== undefined && (
                          <span
                            className={`shrink-0 rounded-md px-1.5 py-0.5 text-xs font-bold tabular-nums ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : cnt === 0
                                  ? 'bg-[#F0F5F2] text-[#7A9486]'
                                  : 'bg-[#E5F4EC] text-[#14472C]'
                            }`}
                          >
                            {cnt}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {filteredCategories.length === 0 && (
              <div className="px-3 py-6 text-center text-sm text-[#527462]">
                Tiada kategori sepadan dengan &ldquo;{filterText}&rdquo;.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
