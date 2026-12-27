export {
  MAZHAB_BOOKS_FULL_DATA,
  type MazhabBookChapter,
  type MazhabPrimaryBook,
} from './mazhabBooksFullData';

export interface MazhabItem {
  id: string;
  nama: string;
  namaArab: string;
  kategori: 'utama' | 'pupus' | 'lain';
  labelKategori: string;
  imam: string;
  tahunWafat: string;
  pusatKelahiran: string;
  kitabUtama: string[];
  metodologiUsul: string;
  huraianLengkap: string;
  sebabKepupusanAtauPenyebaran: string;
  afdaliyyahStance: string;
  pautanKitabId?: string;
  pautanRijalId?: string;
  hadisBerkaitanIds?: string[];
}

export const FIQAH_MAZHAB_DATA: MazhabItem[] = [];
