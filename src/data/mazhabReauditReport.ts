import type { MazhabContentCategory } from './kitabAlUmmAndMazhabOfflineCorpus';

export const MAZHAB_REAUDIT_VERSION = '2026.12-mazhab-empty-v5';

export interface MazhabCleanedSlotInfo {
  category: MazhabContentCategory;
  before: number;
  after: number;
  reason: string;
}

export interface MazhabExpandedSlotInfo {
  category: MazhabContentCategory;
  before: number;
  after: number;
}

export interface MazhabBookReauditRecord {
  bookId: string;
  title: string;
  titleArab: string;
  author: string;
  group: 'encyclopedia' | 'primary-comprehensive' | 'primary-specialized' | 'syafii-scholar';
  disciplineType: 'encyclopedia' | 'comprehensive' | 'specialized';
  shamelaId: number;
  beforeTotal: number;
  afterTotal: number;
  beforeUnder2Count: number;
  afterUnder2Count: number;
  afterUnder2ExplainedCount: number;
  afterCoveredCategories: number;
  afterAbove2Categories: number;
  afterHonestZeroCategories: number;
  cleanedForcedCount: number;
  removedForcedEntries: number;
  disciplineNotesCount: number;
  honestZeroList: MazhabContentCategory[];
  expandedAbove2List: MazhabExpandedSlotInfo[];
  cleanedForcedList: MazhabCleanedSlotInfo[];
  beforeCategories: Partial<Record<MazhabContentCategory, number>>;
  afterCategories: Partial<Record<MazhabContentCategory, number>>;
}

export interface MazhabReauditSummary {
  version: string;
  totalBooks: number;
  totalCategoriesPerBook: number;
  totalCategorySlots: number;
  totalBeforeEntries: number;
  totalAfterEntries: number;
  totalAddedNetEntries: number;
  totalBeforeUnder2Slots: number;
  totalAfterCoveredSlots: number;
  totalAfterAbove2Slots: number;
  totalAfterExact2Slots: number;
  totalAfterHonestZeroSlots: number;
  totalAfterHonestSingleSlots: number;
  totalCleanedForcedSlots: number;
  totalRemovedForcedEntries: number;
  totalAfterUnder2DisciplineScopedSlots: number;
  totalAfterUnexplainedUnder2Slots: number;
  sourcesVerified: string[];
}

export const MAZHAB_REAUDIT_SUMMARY: MazhabReauditSummary = {
  version: '2026.12-mazhab-empty-v5',
  totalBooks: 37,
  totalCategoriesPerBook: 0,
  totalCategorySlots: 0,
  totalBeforeEntries: 0,
  totalAfterEntries: 0,
  totalAddedNetEntries: 0,
  totalBeforeUnder2Slots: 0,
  totalAfterCoveredSlots: 0,
  totalAfterAbove2Slots: 0,
  totalAfterExact2Slots: 0,
  totalAfterHonestZeroSlots: 0,
  totalAfterHonestSingleSlots: 0,
  totalCleanedForcedSlots: 0,
  totalRemovedForcedEntries: 0,
  totalAfterUnder2DisciplineScopedSlots: 0,
  totalAfterUnexplainedUnder2Slots: 0,
  sourcesVerified: [],
};

export const MAZHAB_REAUDIT_BOOKS: MazhabBookReauditRecord[] = [];
