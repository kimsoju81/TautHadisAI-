import { useMemo, useState } from 'react';
import { ArrowUpRight, Library, Search, X } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  MASTER_CATALOG_ENTRIES,
  type CatalogCategoryKey,
  type CatalogTargetAction,
} from '../../data/masterCatalogData';
import { normalizeSearch } from '../../utils/arabic';

interface MasterCatalogModuleProps {
  onNavigateCatalogAction: (action: CatalogTargetAction) => void;
}

export function MasterCatalogModule({
  onNavigateCatalogAction,
}: MasterCatalogModuleProps) {
  const [selectedCat, setSelectedCat] = useState<'Semua' | CatalogCategoryKey>('Semua');
  const [query, setQuery] = useState('');

  const filteredEntries = useMemo(() => {
    const q = normalizeSearch(query);
    return MASTER_CATALOG_ENTRIES.filter((entry) => {
      if (selectedCat !== 'Semua' && entry.category !== selectedCat) return false;
      if (!q) return true;
      return normalizeSearch(
        `${entry.title} ${entry.arabicTitle ?? ''} ${entry.author} ${entry.eraOrDeath} ${entry.subGroup} ${entry.description}`
      ).includes(q);
    });
  }, [selectedCat, query]);

  const activeCategoryMeta =
    selectedCat === 'Semua'
      ? null
      : CATALOG_CATEGORIES.find((c) => c.key === selectedCat) ?? null;

  return (
    <section className="space-y-5">
      {/* Header & Category Filters */}
      <div className="space-y-4 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D8EDE1] text-[#246644]">
              <Library className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#183627]">
                Katalog Lengkap Semua Kitab Rujukan (Kategori A–K · 103 Kitab Induk)
              </h2>
              <p className="mt-0.5 text-sm text-[#4B6B5A]">
                Direktori induk berpusat bagi kesemua 21 Kitab Hadis, 7 Kitab Sirah Nabawiyyah (Ibn Hisham, Zad al-Ma’ad, Al-Bidayah, Al-Tabaqat Ibn Sa’d, Tarikh al-Tabari, Sirah Ibn Ishaq &amp; Ar-Raheeq Al-Makhtum), 9 Kitab Ilmu Rijal &amp; Al-Kuna wa al-Asma’, 7 Kitab Asbab al-Nuzul, 19 Kitab Mazhab Fikah &amp; 18 Kitab Tokoh Syafi’iyyah, 14 Kitab Tauhid, Lughah Arab &amp; Nusantara, 9 Kitab Mustalah &amp; Takhrij, Al-Quran 30 Juzuk, 5 Kitab Hadis Da’if &amp; Maudu’, serta 5 Kitab Induk Tafsir Al-Quran.
              </p>
            </div>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#68A684]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama kitab, imam, pengarang..."
              aria-label="Cari katalog lengkap kitab rujukan"
              className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] py-2 pr-8 pl-9 text-sm text-[#183627] placeholder-[#6B8B7A] focus:border-[#4E8F6C] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#6B8B7A] hover:text-[#183627]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCat('Semua')}
            className={`rounded-xl border px-3 py-1.5 text-sm font-semibold transition-colors ${
              selectedCat === 'Semua'
                ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white'
                : 'border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
            }`}
          >
            Semua Kategori ({MASTER_CATALOG_ENTRIES.length})
          </button>
          {CATALOG_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelectedCat(cat.key)}
              className={`rounded-xl border px-3 py-1.5 text-sm font-semibold transition-colors ${
                selectedCat === cat.key
                  ? 'border-[#3E7B5A] bg-[#4E8F6C] text-white'
                  : 'border-[#B8DEC8] bg-[#EEF7F2] text-[#244B37] hover:bg-[#D8EDE1]'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>

        {activeCategoryMeta && (
          <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] px-4 py-3 text-sm">
            <p className="font-bold text-[#183627]">{activeCategoryMeta.title}</p>
            <p className="mt-0.5 leading-relaxed text-[#355A47]">
              {activeCategoryMeta.description}
            </p>
          </div>
        )}
      </div>

      {/* Catalog Grid */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-8 text-center text-sm text-[#4B6B5A]">
          Tiada kitab dijumpai untuk carian &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredEntries.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 shadow-xs"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-semibold text-[#4E8F6C]">
                      Kategori {item.category} · {item.subGroup}
                    </p>
                    <h3 className="mt-0.5 text-[15px] font-bold text-[#183627]">{item.title}</h3>
                  </div>
                  {item.arabicTitle && (
                    <span className="font-arabic text-base font-bold text-[#244B37]">
                      {item.arabicTitle}
                    </span>
                  )}
                </div>

                <p className="text-sm font-medium text-[#315D47]">
                  {item.author} · <span className="text-[#527462]">{item.eraOrDeath}</span>
                </p>

                <p className="text-sm leading-relaxed text-[#355A47]">{item.description}</p>
              </div>

              <div className="mt-4 flex items-center justify-end border-t border-[#E2F1E8] pt-3">
                <button
                  type="button"
                  onClick={() => onNavigateCatalogAction(item.action)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#3D7758]"
                >
                  {item.action.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
