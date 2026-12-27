import type { HadithStatus } from '../types/hadith';
import { type MazhabContentCategory } from './kitabAlUmmAndMazhabOfflineCorpus';
import type { MazhabBookChapter } from './mazhabBooksFullData';
import type { MustalahBookCorpusPayload } from './mustalahCorpusLoader';

export const AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID = 'lain-al-fiqh-al-islami-wa-adillatuhu';

export const AL_FIQH_AL_ISLAMI_ZUHAYLI_FULL_CHAPTERS: Array<
  MazhabBookChapter & {
    kategoriKandungan: MazhabContentCategory;
    jilid: string;
    shamelaPage: number;
    darjatHadis?: HadithStatus;
    kataKunciArab: string[];
  }
> = [];

export function buildAlFiqhAlIslamiZuhayliCorpusPayload(): MustalahBookCorpusPayload {
  return {
    bookId: AL_FIQH_AL_ISLAMI_ZUHAYLI_BOOK_ID,
    auditVersion: '2026.12-mazhab-empty-v5',
    title: 'Al-Fiqh al-Islami wa Adillatuhu - Dr. Wahbah al-Zuhayli',
    titleArab: 'الْفِقْهُ الْإِسْلَامِيُّ وَأَدِلَّتُهُ',
    author: 'Prof. Dr. Wahbah bin Mustafa al-Zuhayli (Dar al-Fikr, Damsyik)',
    editionNote: '',
    shamelaId: 384,
    shamelaUrl: 'https://shamela.ws/book/384',
    alMaktabaUrl: 'https://al-maktaba.org/book/384',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    totalCount: 0,
    footnoteCount: 0,
    takhrijCount: 0,
    commentaryCount: 0,
    indeksBab: [],
    entries: [],
  };
}

export const AL_FIQH_AL_ISLAMI_ZUHAYLI_CORPUS_PAYLOAD: MustalahBookCorpusPayload =
  buildAlFiqhAlIslamiZuhayliCorpusPayload();
