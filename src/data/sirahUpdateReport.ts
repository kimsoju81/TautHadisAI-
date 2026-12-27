export const SIRAH_AUDIT_VERSION = '4.0.0-sirah-empty';

export interface SirahJilidBreakdown {
  jilidLabel: string;
  count: number;
  meetsMin30: boolean;
}

export interface SirahBookUpdateReport {
  bookId: string;
  kodKitab: string;
  kitabSirah: string;
  beforeCount: number;
  afterCount: number;
  addedNet: number;
  maxCap100Respected: boolean;
  jilidBreakdown: SirahJilidBreakdown[];
  fasaCounts: Record<string, number>;
  honestNote: string;
  portals: {
    shamelaUrl: string;
    alMaktabaUrl: string;
    islamWebUrl: string;
    turathUrl: string;
    ketabonlineUrl: string;
    archiveUrl: string;
  };
}

export const SIRAH_UPDATE_SUMMARY = {
  version: '4.0.0-sirah-empty',
  totalBooks: 7,
  totalBeforeEntries: 0,
  totalAfterEntries: 0,
  totalAddedNetEntries: 0,
  totalContentCategories: 0,
  minPerJilid: 0,
  maxPerBook: 0,
  sourcesVerified: [] as string[],
};

export const SIRAH_BOOK_UPDATE_REPORTS: SirahBookUpdateReport[] = [];
