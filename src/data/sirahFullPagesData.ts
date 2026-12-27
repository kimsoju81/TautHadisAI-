import type { SirahBookId, SirahNarrationRecord } from './sirahData';

export interface SirahPageFootnote {
  noNota: string;
  istilahAtauPerawi: string;
  teksArab: string;
  huraianMelayu: string;
}

export interface SirahScholarCommentary {
  ulama: string;
  kitabSyarah: string;
  teksArab: string;
  ulasanMelayu: string;
}

export interface SirahHadithTakhrijItem {
  kodTakhrij: string;
  sumberKitab: string;
  kitab18Id?: string;
  hadithId?: string;
  darjat: 'Sahih' | 'Hasan' | 'Sahih Li Ghairihi' | 'Daif' | "Maudu'";
  huraianTakhrij: string;
}

export interface SirahBookFullIndex {
  bookId: SirahBookId;
  fihrisJilidDanMukaSurat: {
    jilid: string;
    julatMukaSurat: string;
    babUtama: string;
    babArab: string;
    jumlahPeristiwa: number;
  }[];
  indeksPerawiDanKunyah: {
    namaPenuh: string;
    kunyah: string;
    namaArab: string;
    rijalId: string;
    perananDalamKitab: string;
    mukaSuratRujukan: string;
  }[];
  indeksTempatDanGhazwah: {
    namaLokasiAtauGhazwah: string;
    namaArab: string;
    tahunHijrah: string;
    mukaSuratRujukan: string;
  }[];
}

export interface SirahChapterPagePoint {
  chapterId: string;
  bookId: SirahBookId;
  jilid: string;
  mukaSuratLengkap: string;
  pointUtamaArab: string[];
  pointUtamaMelayu: string[];
  notaKakiTahqiq: SirahPageFootnote[];
  komentarUlama: SirahScholarCommentary[];
  takhrijHadis: SirahHadithTakhrijItem[];
}

export const SIRAH_CHAPTER_FULL_PAGES: Record<string, SirahChapterPagePoint> = {};

const EMPTY_INDEX = (bookId: SirahBookId): SirahBookFullIndex => ({
  bookId,
  fihrisJilidDanMukaSurat: [],
  indeksPerawiDanKunyah: [],
  indeksTempatDanGhazwah: [],
});

export const SIRAH_BOOKS_FULL_INDEX: Record<SirahBookId, SirahBookFullIndex> = {
  'sirah-ibn-hisham': EMPTY_INDEX('sirah-ibn-hisham'),
  'zad-al-maad': EMPTY_INDEX('zad-al-maad'),
  'al-bidayah-sirah': EMPTY_INDEX('al-bidayah-sirah'),
  'tabaqat-ibn-sad': EMPTY_INDEX('tabaqat-ibn-sad'),
  'tarikh-al-tabari-sirah': EMPTY_INDEX('tarikh-al-tabari-sirah'),
  'sirah-ibn-ishaq': EMPTY_INDEX('sirah-ibn-ishaq'),
  'al-raheeq-al-makhtum': EMPTY_INDEX('al-raheeq-al-makhtum'),
};

export const ADDITIONAL_SIRAH_NARRATION_RECORDS: SirahNarrationRecord[] = [];
