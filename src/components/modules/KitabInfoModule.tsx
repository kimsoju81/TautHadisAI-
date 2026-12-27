import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  ExternalLink,
  Library,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import type { Kitab } from '../../types/hadith';
import { REFERENCE_SOURCES } from '../../data/referenceData';
import {
  GRADE_ORDER,
  hadithGradingRefData,
  MUSTALAH_SPECIMENS,
} from '../../data/hadithGradingRefData';

interface KitabInfoModuleProps {
  kitabList: Kitab[];
  onOpenKitab: (kitabId: string) => void;
  onOpenRijal: (rijalId: string) => void;
}

export function KitabInfoModule({
  kitabList,
  onOpenKitab,
  onOpenRijal,
}: KitabInfoModuleProps) {
  const [activeTab, setActiveTab] = useState<'imam' | 'rujukan' | 'mustalah'>('imam');

  const chronologicalKitabs = useMemo(
    () => [...kitabList].sort((a, b) => a.tahunHijrahNum - b.tahunHijrahNum),
    [kitabList]
  );

  return (
    <section className="space-y-5">
      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] p-1">
          {(
            [
              { id: 'imam', label: 'Garis Masa 21 Imam (122H–676H)', icon: Clock },
              { id: 'mustalah', label: 'Rujukan Darjat & Kitab Mustalah', icon: ShieldCheck },
              { id: 'rujukan', label: 'Dokumen Sokongan & Sumber Digital', icon: Library },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#4E8F6C] text-white'
                    : 'text-[#315D47] hover:bg-[#D8EDE1]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: Chronological Encyclopedia of 17 Imams */}
      {activeTab === 'imam' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {chronologicalKitabs.map((k) => (
              <article
                key={k.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] shadow-xs"
              >
                <div
                  className="border-b border-[#D8EDE1] px-5 py-4"
                  style={{ backgroundColor: k.theme.bg }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-bold text-[#315D47] tabular-nums">
                        {k.tahunWafat} · {k.wilayah} · {k.kategoriKitab}
                      </p>
                      <h3 className="mt-0.5 text-base font-bold text-[#183627]">{k.nama}</h3>
                      <p className="text-sm font-medium text-[#355A47]">{k.imam}</p>
                    </div>
                    <p className="font-arabic text-right text-lg font-bold text-[#244B37]">
                      {k.namaArab}
                    </p>
                  </div>
                </div>

                <div className="flex-1 space-y-3 p-5 text-sm">
                  <p className="leading-relaxed text-[#244B37]">{k.biografiImam}</p>
                  <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3">
                    <p className="font-bold text-[#183627]">Metodologi &amp; Anggaran Hadis ({k.anggaranHadis}):</p>
                    <p className="mt-1 leading-relaxed text-[#355A47]">{k.ringkasanMetodologi}</p>
                  </div>
                  <ul className="space-y-1 text-[#355A47]">
                    {k.keistimewaan.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="font-bold text-[#4E8F6C]" aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-[#E2F1E8] bg-[#FAFDFB] px-5 py-3">
                  <button
                    type="button"
                    onClick={() => onOpenKitab(k.id)}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#4E8F6C] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#3D7758]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Baca Kitab
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenRijal(k.imamId)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 text-sm font-semibold text-[#183627] hover:bg-[#D8EDE1]"
                  >
                    <UserRound className="h-3.5 w-3.5 text-[#4E8F6C]" />
                    Profil Rijal Imam
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Rujukan Darjat & Kitab Mustalah al-Hadith */}
      {activeTab === 'mustalah' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {GRADE_ORDER.map((key) => {
              const info = hadithGradingRefData[key];
              return (
                <article
                  key={key}
                  className="overflow-hidden rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] shadow-xs"
                >
                  <div className={`border-b border-[#D8EDE1] px-5 py-4 ${info.panelBgClass}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#183627]">{info.label}</h3>
                      <span
                        className={`rounded-lg border px-2.5 py-0.5 text-[13px] font-bold ${info.badgeClasses}`}
                      >
                        {info.acceptanceGroup}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3 p-5 text-sm">
                    <div>
                      <p className="font-bold text-[#183627]">Definisi Mustalah al-Hadith:</p>
                      <p className="mt-1 leading-relaxed text-[#355A47]">{info.definition}</p>
                    </div>
                    <div className="rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3">
                      <p className="font-bold text-[#183627]">Kedudukan Dalam Istidlal &amp; Amalan:</p>
                      <p className="mt-1 leading-relaxed text-[#355A47]">{info.rulingInIstidlal}</p>
                    </div>
                    <div>
                      <p className="mb-1.5 font-bold text-[#183627]">Senarai Kitab Rujukan Utama:</p>
                      <ul className="space-y-1 text-[#244B37]">
                        {info.referenceBooks.map((book) => (
                          <li key={book} className="flex items-start gap-2">
                            <span className="font-bold text-[#4E8F6C]" aria-hidden="true">•</span>
                            <span className="font-medium">{book}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Educational Daif & Maudu Awareness Table */}
          <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5">
            <h3 className="text-[15px] font-bold text-[#183627]">
              Contoh Kajian Semakan Riwayat Daif &amp; Maudu’ (Pendidikan Kewaspadaan Mustalah)
            </h3>
            <p className="mt-0.5 text-sm text-[#4B6B5A]">
              Contoh di bawah dipaparkan semata-mata sebagai bahan pendidikan Mustalah al-Hadith agar pengguna dapat membezakan riwayat sahih daripada ungkapan yang tidak sabit atau palsu.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
              {MUSTALAH_SPECIMENS.map((spec) => {
                const ref = hadithGradingRefData[spec.gradeKey];
                return (
                  <div
                    key={spec.id}
                    className={`space-y-2 rounded-xl border border-[#D8EDE1] p-4 text-sm ${ref.panelBgClass}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded-lg border px-2 py-0.5 text-[13px] font-bold ${ref.badgeClasses}`}>
                        {ref.label}
                      </span>
                      <span className="text-[13px] font-semibold text-[#527462]">
                        Bukan daripada 17 Kitab Sahih
                      </span>
                    </div>
                    <p className="font-arabic text-right text-lg text-[#183627]">{spec.lafazArab}</p>
                    <p className="italic text-[#355A47]">{spec.terjemahan}</p>
                    <p className="leading-relaxed text-[#244B37]">
                      <strong>Penilaian Ulama: </strong>
                      {spec.sebabPenilaian}
                    </p>
                    <p className="text-[13px] font-semibold text-[#4E8F6C]">
                      Rujukan Kitab: {spec.sumberKitabMustalah}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Supporting Digital Documents & Hadith Archives */}
      {activeTab === 'rujukan' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#B8DEC8] bg-[#EEF7F2] p-5 text-sm text-[#244B37]">
            <h3 className="text-[15px] font-bold text-[#183627]">
              Dokumen Sokongan, Perisian Desktop &amp; Portal Rujukan Hadis Muktabar
            </h3>
            <p className="mt-1 leading-relaxed text-[#355A47]">
              Himpunan rujukan antarabangsa, perisian desktop arkib (termasuk <strong>Gawami AlKalem v4.5</strong> dan <strong>HaditsSoft 4.0.0.0</strong> dalam format arkib ZIP luar talian), serta portal hadis rasmi Malaysia (<strong>MyHadith JAKIM</strong>, <strong>Semak Hadis</strong>, <strong>Hadis.my</strong>) untuk tujuan semakan silang (tawthiq) dan kajian takhrij lanjutan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {REFERENCE_SOURCES.map((src) => (
              <article
                key={src.id}
                className="flex flex-col justify-between rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 text-sm shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-bold text-[#4E8F6C]">
                        {src.peringkat} · {src.format}
                      </p>
                      <h4 className="mt-0.5 text-base font-bold text-[#183627]">{src.nama}</h4>
                    </div>
                    {src.namaArab && (
                      <p className="font-arabic shrink-0 text-right text-base font-bold text-[#315D47]">
                        {src.namaArab}
                      </p>
                    )}
                  </div>

                  <p className="leading-relaxed text-[#355A47]">{src.ringkasan}</p>

                  <ul className="space-y-1.5 rounded-xl border border-[#D8EDE1] bg-[#F4FAF7] p-3.5 text-[#244B37]">
                    {src.ciriUtama.map((c, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-bold text-[#4E8F6C]" aria-hidden="true">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="rounded-xl border border-[#E7DEC7] bg-[#FFF8E7]/75 p-3 leading-relaxed text-[#463D28]">
                    <strong className="text-[#183627]">Panduan Akses &amp; Sumber: </strong>
                    {src.panduanAkses}
                  </p>
                </div>

                {src.url && (
                  <div className="mt-4 flex items-center justify-between border-t border-[#E2F1E8] pt-3">
                    <span className="truncate text-[13px] text-[#527462]">{src.url}</span>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#B8DEC8] bg-[#EEF7F2] px-3 py-1.5 text-sm font-semibold text-[#183627] transition-colors hover:border-[#4E8F6C] hover:bg-[#D8EDE1]"
                    >
                      Layari Sumber
                      <ExternalLink className="h-3.5 w-3.5 text-[#4E8F6C]" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
