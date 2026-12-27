import type { MustalahBookCorpusPayload } from './mustalahCorpusLoader';
import { type EnrichedAlUmmChapter } from './kitabAlUmmAndMazhabOfflineCorpus';

export const KITAB_AL_AZHAR_ZAIDIYYAH_BOOK_ID = 'zaidiyyah-al-azhar';
export const KITAB_AL_AZHAR_SHAMELA_PDF_URL =
  'https://shamela.org/pdf/f5bd26dd7d68448d3e382f58b198bdbc';
export const KITAB_AL_AZHAR_SHAMELA_BOOK_URL = 'https://shamela.ws/book/12101';

export const KITAB_AL_AZHAR_ZAIDIYYAH_FULL_CHAPTERS: EnrichedAlUmmChapter[] = [];

export function buildKitabAlAzharZaidiyyahCorpusPayload(): MustalahBookCorpusPayload {
  return {
    bookId: KITAB_AL_AZHAR_ZAIDIYYAH_BOOK_ID,
    auditVersion: '2026.12-mazhab-empty-v5',
    title: "Al-Azhar fi Fiqh Al-A'immah Al-Athar",
    titleArab: 'كِتَابُ الْأَزْهَارِ فِي فِقْهِ الْأَئِمَّةِ الْأَطْهَارِ',
    author: 'Imam Al-Mahdi Ahmad bin Yahya bin al-Murtada',
    editionNote: '',
    shamelaId: 12101,
    shamelaUrl: KITAB_AL_AZHAR_SHAMELA_PDF_URL,
    alMaktabaUrl: 'https://al-maktaba.org/book/12101',
    islamwebUrl: 'https://www.islamweb.net/en/ebooks',
    totalCount: 0,
    footnoteCount: 0,
    takhrijCount: 0,
    commentaryCount: 0,
    indeksBab: [],
    entries: [],
  };
}

export const KITAB_AL_AZHAR_ZAIDIYYAH_CORPUS_PAYLOAD: MustalahBookCorpusPayload =
  buildKitabAlAzharZaidiyyahCorpusPayload();
