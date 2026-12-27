import { useState } from 'react';
import { ArrowLeftRight, UserRound } from 'lucide-react';
import type { Hadith, Kitab, ReaderSettings } from '../../types/hadith';
import { stripHarakat } from '../../utils/arabic';
import { ReaderToolbar } from '../ReaderToolbar';

interface CompareModuleProps {
  kitabList: Kitab[];
  hadithList: Hadith[];
  settings: ReaderSettings;
  onSettingsChange: (next: ReaderSettings) => void;
  onOpenRijal: (rijalId: string) => void;
  onOpenKitab: (kitabId: string) => void;
}

export function CompareModule({
  kitabList,
  hadithList,
  settings,
  onSettingsChange,
  onOpenRijal,
  onOpenKitab,
}: CompareModuleProps) {
  const [leftId, setLeftId] = useState<string>('bukhari');
  const [rightId, setRightId] = useState<string>('muslim');
  const [leftLimit, setLeftLimit] = useState(12);
  const [rightLimit, setRightLimit] = useState(12);

  const leftKitab = kitabList.find((k) => k.id === leftId) ?? kitabList[0];
  const rightKitab = kitabList.find((k) => k.id === rightId) ?? kitabList[1];

  const leftHadiths = hadithList.filter((h) => h.kitabId === leftKitab.id);
  const rightHadiths = hadithList.filter((h) => h.kitabId === rightKitab.id);

  const handleSwap = () => {
    setLeftId(rightKitab.id);
    setRightId(leftKitab.id);
    setLeftLimit(12);
    setRightLimit(12);
  };

  const renderColumn = (
    kitab: Kitab,
    hadiths: Hadith[],
    limit: number,
    onLoadMore: () => void
  ) => (
    <div className="flex flex-col space-y-4 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 shadow-xs">
      {/* Header */}
      <div
        className="rounded-xl border p-4"
        style={{ backgroundColor: kitab.theme.bg, borderColor: kitab.theme.border }}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[13px] font-semibold" style={{ color: kitab.theme.subtext }}>
              Kitab #{kitab.urutan} · {kitab.kategoriKitab}
            </p>
            <h3 className="mt-0.5 text-lg font-bold" style={{ color: kitab.theme.text }}>
              {kitab.nama}
            </h3>
          </div>
          <span className="font-arabic text-xl font-bold" style={{ color: kitab.theme.accent }}>
            {kitab.namaArab}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <button
            type="button"
            onClick={() => onOpenRijal(kitab.imamId)}
            className="inline-flex items-center gap-1 font-semibold underline-offset-2 hover:underline"
            style={{ color: kitab.theme.accent }}
          >
            <UserRound className="h-3.5 w-3.5" />
            {kitab.imam} ({kitab.tahunWafat})
          </button>
          <button
            type="button"
            onClick={() => onOpenKitab(kitab.id)}
            className="font-semibold hover:underline"
            style={{ color: kitab.theme.text }}
          >
            Buka Kitab →
          </button>
        </div>
      </div>

      {/* Key Facts */}
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3">
          <dt className="text-[13px] font-medium text-[#527462]">Wilayah &amp; Wafat</dt>
          <dd className="mt-0.5 font-semibold text-[#183627]">
            {kitab.wilayah} · {kitab.tahunWafat}
          </dd>
        </div>
        <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3">
          <dt className="text-[13px] font-medium text-[#527462]">Anggaran Riwayat</dt>
          <dd className="mt-0.5 font-semibold text-[#183627] tabular-nums">
            {kitab.anggaranHadis}
          </dd>
        </div>
      </dl>

      {/* Biography & Methodology */}
      <div className="space-y-3 border-t border-[#E2F1E8] pt-3 text-sm leading-relaxed text-[#355A47]">
        <div>
          <h4 className="mb-1 text-[15px] font-bold text-[#183627]">Biografi Imam</h4>
          <p>{kitab.biografiImam}</p>
        </div>
        <div>
          <h4 className="mb-1 text-[15px] font-bold text-[#183627]">Metodologi Penyusunan</h4>
          <p>{kitab.ringkasanMetodologi}</p>
        </div>
        <div>
          <h4 className="mb-1 text-[15px] font-bold text-[#183627]">Keistimewaan Utama</h4>
          <ul className="space-y-1">
            {kitab.keistimewaan.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-[#4E8F6C]">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sample Hadiths Comparison */}
      <div className="space-y-3 border-t border-[#E2F1E8] pt-4">
        <h4 className="text-[15px] font-bold text-[#183627]">
          Hadis dalam {kitab.nama} ({hadiths.length.toLocaleString('ms-MY')})
        </h4>
        {hadiths.slice(0, limit).map((h) => (
          <div key={h.id} className="space-y-2.5 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7]/75 p-4">
            <div className="flex items-center justify-between gap-2 text-[13px] text-[#4B6B5A]">
              <span className="font-semibold text-[#183627]">
                No. {h.noHadith} · {h.bab}
              </span>
              <span className="font-semibold text-[#246644]">{h.status}</span>
            </div>

            {!settings.hideSanad && (
              <p
                className="font-arabic text-right leading-[2.05] text-[#456B57]"
                style={{ fontSize: `${Math.max(17, settings.arabicFontSize - 4)}px` }}
              >
                {settings.hideHarakat ? stripHarakat(h.sanadArab) : h.sanadArab}
              </p>
            )}

            <p
              className="font-arabic text-right leading-[2.15] text-[#143022]"
              style={{ fontSize: `${Math.max(19, settings.arabicFontSize - 2)}px` }}
            >
              {settings.hideHarakat ? stripHarakat(h.matanArab) : h.matanArab}
            </p>

            {!settings.hideTranslation && (
              <div className="space-y-1.5 border-t border-[#DCECE2] pt-2 text-sm leading-relaxed">
                {!settings.hideSanad && (
                  <p className="text-[#4B6B5A]">{h.sanadTerjemahan}</p>
                )}
                <p className="font-medium text-[#183627]">&ldquo;{h.terjemahan}&rdquo;</p>
              </div>
            )}
          </div>
        ))}
        {hadiths.length > limit && (
          <button
            type="button"
            onClick={onLoadMore}
            className="w-full rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-4 py-2 text-sm font-semibold text-[#244B37] hover:bg-[#D8EDE1]"
          >
            Papar 12 Hadis Lagi ({limit} / {hadiths.length.toLocaleString('ms-MY')})
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section className="space-y-5">
      {/* Kitab Selectors */}
      <div className="flex flex-col items-stretch gap-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs md:flex-row md:items-center">
        <div className="flex-1">
          <label className="mb-1 block text-[13px] font-semibold text-[#4B6B5A]">
            Kitab Pertama (Kiri)
          </label>
          <select
            value={leftKitab.id}
            onChange={(e) => {
              setLeftId(e.target.value);
              setLeftLimit(12);
            }}
            className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] px-3 py-2 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
          >
            {kitabList.map((k) => (
              <option key={k.id} value={k.id}>
                {k.urutan}. {k.nama} ({k.tahunWafat})
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          className="flex h-10 shrink-0 items-center justify-center gap-1.5 self-end rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3.5 text-sm font-semibold text-[#244B37] transition-colors hover:bg-[#D8EDE1]"
          title="Tukar kedudukan kitab"
        >
          <ArrowLeftRight className="h-4 w-4" />
          Tukar
        </button>

        <div className="flex-1">
          <label className="mb-1 block text-[13px] font-semibold text-[#4B6B5A]">
            Kitab Kedua (Kanan)
          </label>
          <select
            value={rightKitab.id}
            onChange={(e) => {
              setRightId(e.target.value);
              setRightLimit(12);
            }}
            className="w-full rounded-xl border border-[#B8DEC8] bg-[#F4FAF7] px-3 py-2 text-sm font-semibold text-[#183627] focus:border-[#4E8F6C] focus:outline-none"
          >
            {kitabList.map((k) => (
              <option key={k.id} value={k.id}>
                {k.urutan}. {k.nama} ({k.tahunWafat})
              </option>
            ))}
          </select>
        </div>
      </div>

      <ReaderToolbar settings={settings} onChange={onSettingsChange} />

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {renderColumn(leftKitab, leftHadiths, leftLimit, () => setLeftLimit((v) => v + 12))}
        {renderColumn(rightKitab, rightHadiths, rightLimit, () => setRightLimit((v) => v + 12))}
      </div>
    </section>
  );
}
