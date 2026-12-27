import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, BookOpen, GitBranch, Search, ShieldCheck, UserRound } from 'lucide-react';
import type { Hadith, Kitab, PinpointTarget, Rijal } from '../../types/hadith';
import { normalizeSearch } from '../../utils/arabic';
import {
  buildArabicRijalFallback,
  resolveCanonicalRijalId,
  useReactiveCrossLinkStore,
} from '../../utils/reactiveCrossLinkEngine';

interface SanadTreeModuleProps {
  hadithList: Hadith[];
  kitabMap: Record<string, Kitab>;
  rijalMap: Record<string, Rijal>;
  selectedHadithId: string;
  onSelectHadith: (hadithId: string) => void;
  onOpenRijal: (rijalId: string) => void;
  onOpenPinpoint: (target: PinpointTarget) => void;
  onJumpToHadith: (kitabId: string, hadithId: string) => void;
}

export function SanadTreeModule({
  hadithList,
  kitabMap,
  rijalMap,
  selectedHadithId,
  onSelectHadith,
  onOpenRijal,
  onOpenPinpoint,
  onJumpToHadith,
}: SanadTreeModuleProps) {
  const [treeFilter, setTreeFilter] = useState('');
  const reactiveStore = useReactiveCrossLinkStore();

  const activeHadith =
    hadithList.find((h) => h.id === selectedHadithId) ?? hadithList[0];
  const activeKitab = activeHadith ? kitabMap[activeHadith.kitabId] : undefined;
  const customSyarah = activeHadith ? reactiveStore.syarahByTargetKey[activeHadith.id] : undefined;

  const selectableHadiths = useMemo(() => {
    const q = normalizeSearch(treeFilter);
    const list = q
      ? hadithList.filter((h) => {
          const k = kitabMap[h.kitabId];
          return normalizeSearch(
            `${k?.namaRingkas ?? ''} ${h.noHadith} ${h.bab} ${h.terjemahan}`
          ).includes(q);
        })
      : hadithList;
    const sliced = list.slice(0, 120);
    if (activeHadith && !sliced.some((h) => h.id === activeHadith.id)) {
      return [activeHadith, ...sliced];
    }
    return sliced;
  }, [hadithList, kitabMap, treeFilter, activeHadith]);

  if (!activeHadith || !activeKitab) return null;

  // Reverse chain so tree flows naturally from Rasulullah ﷺ (top) -> Sahabat -> Tabi'in -> Imam Mukharrij (bottom)
  const chronologicalNodes = [...activeHadith.sanadChain].reverse();

  return (
    <section className="space-y-5">
      {/* Hadith Selector Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D8EDE1] text-[#246644]">
            <GitBranch className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-[15px] font-bold text-[#183627]">
              Pohon &amp; Alur Sanad Interaktif (21 Kitab &amp; 11,040 Perawi)
            </h2>
            <p className="text-sm text-[#4B6B5A]">
              Pilih mana-mana hadis daripada 21 kitab untuk meneliti rangkaian perawi dari Rasulullah ﷺ hingga Imam Mukharrij (termasuk teks Arab Jarh wa Ta’dil &amp; Pinpoint Sanad).
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#68A684]" />
            <input
              type="text"
              value={treeFilter}
              onChange={(e) => setTreeFilter(e.target.value)}
              placeholder="Tapis no. / bab..."
              aria-label="Tapis hadis pohon sanad"
              className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] py-2 pr-3 pl-8 text-sm text-[#183627] focus:border-[#4E8F6C] focus:outline-none sm:w-44"
            />
          </div>
          <select
            value={activeHadith.id}
            onChange={(e) => onSelectHadith(e.target.value)}
            aria-label="Pilih hadis untuk paparan pohon sanad"
            className="max-w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] px-3 py-2 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:outline-none md:max-w-sm"
          >
            {selectableHadiths.map((h) => {
              const k = kitabMap[h.kitabId];
              return (
                <option key={h.id} value={h.id}>
                  {k?.namaRingkas ?? h.kitabId} · No. {h.noHadith} — {h.bab}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* Selected Hadith Context */}
      <div className="rounded-2xl border border-[#B8DEC8] bg-[#EEF7F2] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-[#4E8F6C]">
              {activeKitab.nama} · No. {activeHadith.noHadith} · Darjat: {activeHadith.status}
            </p>
            <h3 className="mt-0.5 text-[15px] font-bold text-[#183627]">{activeHadith.bab}</h3>
          </div>
          <button
            type="button"
            onClick={() => onJumpToHadith(activeKitab.id, activeHadith.id)}
            className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Buka Hadis Penuh
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {activeHadith.sanadArab && (
          <div className="mt-3 rounded-xl border border-[#D8EDE1] bg-[#FAFDFB] p-3">
            <p className="text-[13px] font-bold text-[#246644]">
              نَصُّ السَّنَدِ بِالْعَرَبِيَّةِ (Matan Sanad Asal Bahasa Arab)
            </p>
            <p className="font-arabic mt-1 text-right text-base leading-loose text-[#2F684B]" dir="rtl">
              {activeHadith.sanadArab}
            </p>
            {customSyarah?.sanadTambahanArab && (
              <p className="font-arabic mt-1.5 border-t border-[#E2F1E8] pt-1.5 text-right text-base leading-loose text-[#183627]" dir="rtl">
                {customSyarah.sanadTambahanArab}
              </p>
            )}
          </div>
        )}

        <p className="font-arabic mt-3 text-right text-xl leading-loose text-[#143022]" dir="rtl">
          {activeHadith.matanArab}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#355A47]">
          &ldquo;{activeHadith.terjemahan}&rdquo;
        </p>
      </div>

      {/* Vertical Interactive Sanad Tree */}
      <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-6">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          {/* Root Node: Rasulullah ﷺ */}
          <div className="w-full rounded-2xl border-2 border-[#4E8F6C] bg-[#D8EDE1] px-5 py-4 text-center shadow-xs">
            <p className="text-[13px] font-bold text-[#246644]">Sumber Wahyu &amp; Sunnah</p>
            <p className="mt-0.5 text-lg font-bold text-[#143324]">
              Rasulullah Muhammad ﷺ
            </p>
            <p className="font-arabic text-lg text-[#244B37]">رَسُولُ اللَّهِ ﷺ</p>
          </div>

          {chronologicalNodes.map((node, idx) => {
            const rawIdentifier = node.rijalId ?? node.nama;
            const resolvedId = resolveCanonicalRijalId(rawIdentifier);
            const rijal = rijalMap[resolvedId] ?? (node.rijalId ? rijalMap[node.rijalId] : undefined);
            const arabicFallback = buildArabicRijalFallback(resolvedId || rawIdentifier, rijal);

            return (
              <div key={`${activeHadith.id}-tree-${idx}`} className="flex w-full flex-col items-center">
                {/* Sighah Tahammul / Connector */}
                <div className="flex flex-col items-center py-2">
                  <div className="h-4 w-px bg-[#8CC3A4]" />
                  <span className="rounded-lg border border-[#D8EDE1] bg-[#EEF7F2] px-2.5 py-0.5 text-[13px] font-semibold text-[#315D47]">
                    {node.hubungan ?? 'Periwayatan Bersambung (Muttasil)'}
                  </span>
                  <ArrowDown className="mt-0.5 h-4 w-4 text-[#4E8F6C]" />
                </div>

                {/* Narrator Node Card (Always resolves both Arabic Rijal text and Pinpoint Sanad + Modul Perawi) */}
                <div className="w-full rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs transition-colors hover:border-[#4E8F6C]">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-semibold text-[#4E8F6C]">
                        Tabaqah / Peranan: {node.peranan}
                      </p>
                      <h4 className="mt-0.5 text-base font-bold text-[#183627]">{node.nama}</h4>
                    </div>
                    <p className="font-arabic text-right text-lg font-bold text-[#2F684B]" dir="rtl">
                      {node.namaArab || arabicFallback.namaArab}
                    </p>
                  </div>

                  {/* Arabic Jarh wa Ta'dil & Rijal Block (Always displayed so Arabic text is available even when Malay biography is pending) */}
                  <div className="mt-2.5 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-2.5">
                    <p className="font-arabic text-right text-base leading-loose font-bold text-[#183627]" dir="rtl">
                      {arabicFallback.jarhWaTadilArab}
                    </p>
                    <p className="font-arabic text-right text-[13px] leading-relaxed text-[#355A47]" dir="rtl">
                      {arabicFallback.اقوال_الأئمة_بالعربية}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2F1E8] pt-3 text-sm">
                    {rijal ? (
                      <span className="flex items-center gap-1.5 font-semibold text-[#246644]">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {rijal.jarhWaTadil} · {rijal.negeri} ({rijal.tahunWafat})
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-[13px] font-semibold text-[#6F5B2D]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#4E8F6C]" />
                        Teks Rijal Bahasa Arab Aktif (Auto-Kemaskini BM)
                      </span>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenPinpoint({
                            type: 'rijal',
                            rijalId: rijal?.id ?? arabicFallback.id,
                            fromHadithId: activeHadith.id,
                          })
                        }
                        className="rounded-lg border border-dashed border-[#68A684] bg-[#EEF7F2] px-2.5 py-1 text-[13px] font-semibold text-[#183627] hover:border-solid hover:bg-[#D8EDE1]"
                      >
                        Pinpoint Sanad
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenRijal(rijal?.id ?? arabicFallback.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#4E8F6C] px-2.5 py-1 text-[13px] font-semibold text-white hover:bg-[#3D7758]"
                      >
                        <UserRound className="h-3 w-3" />
                        Profil Rijal (Modul Perawi)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

