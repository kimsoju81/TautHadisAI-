import { useState } from 'react';
import {
  BookOpenCheck,
  Check,
  Copy,
  FileText,
  Globe2,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

interface TermsClause {
  number: number;
  title: string;
  body: string;
}

const TERMS_CLAUSES: TermsClause[] = [
  {
    number: 1,
    title: 'Penerimaan Terma & Tujuan Aplikasi',
    body: 'Dengan mengakses atau menggunakan aplikasi Taut Hadis (merangkumi modul TautHadisAi, Kitab 21 Imam, Al-Quran, Tafsir, Asbab Al-Nuzul, Sirah, Tauhid, Fiqah Mazhab, Perawi/Rijal, Darjat Hadis, dan Hadis Da’if & Maudu’), anda bersetuju untuk terikat dengan Terma Penggunaan ini. Aplikasi ini dibangunkan khusus untuk tujuan pendidikan, penyelidikan ilmiah, rujukan kitab turath, dan manfaat masyarakat Islam.',
  },
  {
    number: 2,
    title: 'Sifat Rujukan Ilmiah & Had Tanggungjawab Syariah',
    body: 'Segala kandungan nas, syarah, perbandingan mazhab, dan jawapan di dalam aplikasi ini disediakan sebagai alat bantu rujukan digital dan bacaan ilmiah. Ia tidak boleh dianggap sebagai fatwa rasmi atau pengganti kepada nasihat mufti, mahkamah syariah, mahupun bimbingan guru agama yang bertauliah bagi menentukan hukum kes-kes khusus atau amalan peribadi.',
  },
  {
    number: 3,
    title: 'Ketepatan Teks Arab, Terjemahan & Penjanaan AI',
    body: 'Pihak pembangun sentiasa berusaha memelihara ketepatan matan asal Bahasa Arab, sanad, terjemahan Bahasa Melayu baku, pautan luar (seperti Turath.io), serta jawapan yang dijana oleh sistem AI atau enjin luar talian. Namun begitu, sekiranya terdapat perbezaan cetakan kitab atau kekhilafan teknikal, pengguna digalakkan membuat semakan silang bersama naskhah kitab muktabar yang asal.',
  },
  {
    number: 4,
    title: 'Mod Luar Talian, Storan Tempatan & Privasi Pengguna',
    body: 'Aplikasi ini menyokong akses luar talian sepenuhnya dengan menyimpan data kitab JSON ke dalam pangkalan data tempatan (IndexedDB) serta penanda, nota, dan sejarah perbualan di dalam storan pelayar peranti anda. Tiada data peribadi pengguna dijual atau didedahkan kepada pihak ketiga. Bagi mod dalam talian, hanya teks soalan semasa dihantar untuk pemprosesan jawapan.',
  },
  {
    number: 5,
    title: 'Amanah Keilmuan & Larangan Penyalahgunaan',
    body: 'Pengguna dilarang sama sekali menyalahgunakan kandungan aplikasi ini untuk tujuan yang bercanggah dengan syariat Islam atau undang-undang, termasuk memutarbelitkan maksud ayat Al-Quran atau Hadis, mereka-reka sandaran hadis palsu atas nama aplikasi, atau menjalankan aktiviti pengikisan data automatik yang mengganggu kelancaran perkhidmatan.',
  },
  {
    number: 6,
    title: 'Kemas Kini Perkhidmatan & Pindaan Terma',
    body: 'Pihak pembangun berhak menambah baik, mengubah suai, atau mengemas kini koleksi kitab, ciri teknikal, mod capaian dalam talian/luar talian, serta mana-mana bahagian Terma Penggunaan ini dari semasa ke semasa tanpa notis awal. Penggunaan berterusan selepas pindaan menandakan persetujuan anda terhadap terma yang dikemas kini.',
  },
  {
    number: 7,
    title: 'Sumbangan & Infak Sokongan Pembangunan Aplikasi',
    body: 'Aplikasi ini disediakan secara percuma untuk manfaat umat. Sekiranya anda berhasrat menghulurkan sumbangan ikhlas bagi menampung kos penyelenggaraan pelayan, pangkalan data, dan pembangunan berterusan aplikasi ini, sumbangan boleh disalurkan secara sukarela tanpa sebarang paksaan melalui akaun rasmi pembangun berikut: Syaitul Mustakim — Bank Muamalat (Nombor Akaun: 12050055977725) bagi penyumbang di Malaysia, atau Touch N Go (Nombor Akaun: 182128421248) bagi penyumbang di luar Malaysia.',
  },
];

export function TermsOfUseModule() {
  const [copiedId, setCopiedId] = useState<'muamalat' | 'tng' | null>(null);

  const handleCopyAccount = async (id: 'muamalat' | 'tng', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // ignore clipboard permission fallback
    }
  };

  return (
    <section className="space-y-5">
      {/* Header Card */}
      <div className="rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D8EDE1] text-[#246644]">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#183627]">
                Terma Penggunaan (Terma &amp; Syarat Aplikasi)
              </h2>
              <p className="mt-0.5 text-sm text-[#4B6B5A]">
                Garis panduan rasmi penggunaan aplikasi Taut Hadis, amanah rujukan kitab turath, privasi mod luar talian, serta saluran sumbangan pembangunan.
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[#CBE3D5] bg-[#EEF7F2] px-3 py-1.5 text-[13px] font-semibold text-[#244B37]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#4E8F6C]" />
            <span>7 Fasal Terma &amp; Syarat</span>
          </div>
        </div>
      </div>

      {/* Clauses 1 - 6 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {TERMS_CLAUSES.slice(0, 6).map((clause) => (
          <article
            key={clause.number}
            className="space-y-2 rounded-2xl border border-[#B8DEC8] bg-[#FAFDFB] p-4 shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#D8EDE1] text-sm font-bold text-[#183627]">
                {clause.number}
              </span>
              <h3 className="text-[15px] font-bold text-[#183627]">{clause.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-[#355A47]">{clause.body}</p>
          </article>
        ))}
      </div>

      {/* Clause 7: Sumbangan & Sokongan Pembangunan */}
      <article className="space-y-4 rounded-2xl border border-[#9ECDB2] bg-[#FAFDFB] p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DCEEE3] pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4E8F6C] text-sm font-bold text-white">
              7
            </span>
            <div>
              <h3 className="text-[15px] font-bold text-[#183627]">
                {TERMS_CLAUSES[6].title}
              </h3>
              <p className="text-[13px] text-[#4B6B5A]">
                Saluran sumbangan sukarela bagi penyokong di dalam dan di luar Malaysia
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF7F2] px-3 py-1 text-[13px] font-semibold text-[#246644]">
            <HeartHandshake className="h-3.5 w-3.5" />
            <span>Sumbangan Ikhlas</span>
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[#355A47]">
          {TERMS_CLAUSES[6].body}
        </p>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {/* Bank Muamalat */}
          <div className="rounded-xl border border-[#CBE3D5] bg-[#F4FAF7] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Landmark className="h-4.5 w-4.5 text-[#246644]" />
                <span className="text-sm font-bold text-[#183627]">Bank Muamalat</span>
              </div>
              <span className="rounded-lg bg-[#D8EDE1] px-2 py-0.5 text-xs font-semibold text-[#244B37]">
                Malaysia
              </span>
            </div>

            <div className="mt-3 space-y-1.5 text-sm text-[#355A47]">
              <p>
                <span className="text-[#4B6B5A]">Nama Penerima:</span>{' '}
                <strong className="text-[#183627]">Syaitul Mustakim</strong>
              </p>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#D8EDE1] bg-white px-3 py-2">
                <div>
                  <span className="block text-xs font-medium text-[#5B7B6A]">
                    Nombor Akaun
                  </span>
                  <span className="font-mono text-sm font-bold tracking-wide text-[#183627]">
                    12050055977725
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyAccount('muamalat', '12050055977725')}
                  aria-label="Salin nombor akaun Bank Muamalat"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37] transition hover:bg-[#D8EDE1]"
                >
                  {copiedId === 'muamalat' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#246644]" />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Touch N Go */}
          <div className="rounded-xl border border-[#CBE3D5] bg-[#F4FAF7] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4.5 w-4.5 text-[#20587E]" />
                <span className="text-sm font-bold text-[#183627]">Touch N Go</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#E3F2FD] px-2 py-0.5 text-xs font-semibold text-[#20587E]">
                <Globe2 className="h-3 w-3" />
                <span>Bagi di Luar Malaysia</span>
              </span>
            </div>

            <div className="mt-3 space-y-1.5 text-sm text-[#355A47]">
              <p>
                <span className="text-[#4B6B5A]">Nama Penerima:</span>{' '}
                <strong className="text-[#183627]">Syaitul Mustakim</strong>
              </p>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#D8EDE1] bg-white px-3 py-2">
                <div>
                  <span className="block text-xs font-medium text-[#5B7B6A]">
                    Nombor Akaun Touch N Go
                  </span>
                  <span className="font-mono text-sm font-bold tracking-wide text-[#183627]">
                    182128421248
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyAccount('tng', '182128421248')}
                  aria-label="Salin nombor akaun Touch N Go"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#B8DEC8] bg-[#EEF7F2] px-2.5 py-1.5 text-[13px] font-semibold text-[#244B37] transition hover:bg-[#D8EDE1]"
                >
                  {copiedId === 'tng' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#246644]" />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#DCEEE3] bg-[#F4FAF7] px-3.5 py-2.5 text-[13px] text-[#355A47]">
          <BookOpenCheck className="h-4 w-4 shrink-0 text-[#4E8F6C]" />
          <span>
            Jazakumullahu khairan katsiran atas doa, sokongan, dan sumbangan anda dalam memelihara kelangsungan ilmu turath digital ini.
          </span>
        </div>
      </article>
    </section>
  );
}
