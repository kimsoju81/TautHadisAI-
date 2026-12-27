export interface SyafiiScholar {
  id: string;
  urutan: number;
  nama: string;
  namaArab: string;
  gelaran: string;
  tahunLahirWafat: string;
  wilayah: string;
  kitabAgung: string[];
  sumbanganUtama: string;
  statusDalamMazhab: string;
}

export interface OtherMazhabView {
  mazhabId: string;
  mazhabNama: string;
  hukum: string;
  dalilDanSebab: string;
}

export interface ComparativeFiqhIssue {
  id: string;
  kategori: 'Taharah & Wuduk' | 'Solat' | 'Puasa, Zakat & Haji' | 'Muamalat & Munakahat';
  tajukMasalah: string;
  tajukArab: string;
  fokusKhilaf: string;
  pandanganSyafii: {
    hukum: string;
    tokohSyafii: string;
    kitabRujukan: string;
    teksArab?: string;
    dalilUtama: string;
  };
  pandanganMazhabLain: OtherMazhabView[];
  rumusanTarjih: string;
  hadisBerkaitanIds?: string[];
}

export const syafiiScholarsAndComparativeFiqhData: {
  syafiiScholars: SyafiiScholar[];
  comparativeFiqhIssues: ComparativeFiqhIssue[];
} = {
  syafiiScholars: [],
  comparativeFiqhIssues: [],
};
