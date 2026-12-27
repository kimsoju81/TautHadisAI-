export type MainTabId =
  | 'kitab'
  | 'sirah'
  | 'perawi'
  | 'quran'
  | 'tafsir'
  | 'asbab'
  | 'tauhid'
  | 'mazhab'
  | 'darjat'
  | 'hadis-daif'
  | 'sains-rujukan'
  | 'menu-utama';

export type ModuleId =
  | MainTabId
  | 'carian'
  | 'indeks'
  | 'penanda'
  | 'banding'
  | 'bab'
  | 'pilihan'
  | 'info'
  | 'sanad'
  | 'menu-utama';

export type RijalKategori = 'Sahabat' | "Tabi'in" | 'Imam Perawi';

export type TopikId =
  | 'Iman'
  | 'Solat'
  | 'Ilmu'
  | 'Akhlak'
  | 'Muamalat'
  | 'Doa & Zikir'
  | 'Puasa & Zakat'
  | 'Adab & Keluarga';

export type CoverMotif =
  | 'octagram'
  | 'arch'
  | 'rosette'
  | 'lattice'
  | 'crescent'
  | 'botanical'
  | 'diamond'
  | 'mihrab';

export interface KitabCoverTheme {
  bg: string;
  spine: string;
  accent: string;
  border: string;
  text: string;
  subtext: string;
  motif: CoverMotif;
}

export interface Kitab {
  id: string;
  urutan: number;
  nama: string;
  namaRingkas: string;
  namaArab: string;
  imam: string;
  imamId: string;
  tahunWafat: string;
  tahunHijrahNum: number;
  wilayah: string;
  kategoriKitab: string;
  anggaranHadis: string;
  ringkasanMetodologi: string;
  biografiImam: string;
  keistimewaan: string[];
  theme: KitabCoverTheme;
}

export interface SanadNode {
  nama: string;
  namaArab: string;
  peranan: string;
  hubungan?: string;
  rijalId?: string;
}

export interface PenomboranVersi {
  sumber: string;
  nombor: string;
}

export interface MatanPinpointToken {
  id: string;
  phrase: string;
  matchArab?: string;
  matchMelayu?: string;
  note: string;
  asbabKitabId?: string;
  asbabEntryId?: string;
  mazhabIds: string[];
}

export interface AfdaliyyahComparisonRow {
  actA: string;
  actB: string;
  verdict: string;
}

export interface AfdaliyyahAnalysis {
  isApplicable: boolean;
  title: string;
  principle: 'Ahwal al-Mukhatabin' | "Muta'addi vs Qasir" | 'Dawam & Keutamaan Masa' | 'Ikhlas & Niat';
  explanation: string;
  mazhabSummary: string;
  asbabRef?: string;
  comparison: AfdaliyyahComparisonRow[];
}

export interface HadithIntelligence {
  narrationCount: number;
  isMuttafaqunAlaih: boolean;
  narrationSummary: string;
  matanTokens: MatanPinpointToken[];
  matanSuperiority: string;
  afdaliyyah: AfdaliyyahAnalysis;
}

export type HadithStatus =
  | 'Sahih'
  | 'Hasan Sahih'
  | 'Hasan'
  | 'Sahih Li Ghairihi'
  | 'Maqbul'
  | 'Daif'
  | "Maudu'"
  | 'Mutawatir'
  | 'Ahad'
  | 'Masyhur'
  | 'Aziz'
  | 'Gharib'
  | "Marfu'"
  | 'Mauquf'
  | "Maqtu'"
  | 'Muttasil'
  | "Munqati'"
  | 'Mursal'
  | "Mu'dal"
  | "Mu'allaq"
  | 'Mudallas'
  | 'Munkar'
  | 'Syaz'
  | 'Matruk'
  | "Mu'allal"
  | 'Mudraj'
  | 'Maqlub'
  | 'Mudhtarib'
  | 'Musalsal'
  | 'Qudsi'
  | "Mardu'"
  | 'Sahih li-Dhatihi'
  | 'Sahih li-Ghairihi'
  | 'Hasan li-Dhatihi'
  | 'Hasan li-Ghairihi';

export interface HadithCrossRefsMeta {
  rijalIds?: string[];
  asbabKitabIds?: string[];
  tauhidIds?: string[];
  mazhabIds?: string[];
  scienceBranches?: string[];
}

export interface ModuleHadithCrossRefs {
  rijal: { id: string; label: string; namaArab?: string }[];
  quran: { surahNum: number; ayahNum?: number; label: string }[];
  asbab: { kitabId: string; label: string }[];
  tauhid: { id: string; label: string }[];
  mazhab: { id: string; label: string }[];
  bahasa: {
    termArab: string;
    termMelayu: string;
    nusantaraNote: string;
    kamusArab: string;
  };
  mustalah: { key: string; label: string; kitab: string }[];
  sains: { branch: string; note: string }[];
  kitabHadis?: { id: string; label: string }[];
  tafsir?: { id: string; label: string }[];
  hadisDaif?: { id: string; label: string }[];
  sirah?: { id: string; label: string }[];
}

export interface StructuredModuleHadith {
  id: string;
  bookId: string;
  bookNumber: string; // '01'–'18' jika dalam 18 Imam, atau kod kitab modul
  bookName: string;
  hadithNo: string;
  chapterTitle: string;
  arabicMatan: string;
  sanadTokens: {
    nama: string;
    namaArab: string;
    peranan: string;
    rijalId: string;
  }[];
  malayMatan: string;
  translationProtocol: {
    step1ParallelMatan: string;
    step2LogicalContext: string;
    step3FatwaAndJawiPondok: string;
  };
  matanTokens: MatanPinpointToken[];
  grade: HadithStatus;
  secondaryGrades: HadithStatus[];
  narrationCount: number;
  isCrossLinkedTo18Imam: boolean;
  linked18ImamKitabId?: string;
  linked18ImamHadithId?: string;
  matanGuilty?: string;
  matanSuperiority: string;
  isMatanCritical: boolean; // true jika matan lemah / daif / cacat berbanding riwayat lain
  afdaliyyah: AfdaliyyahAnalysis;
  crossRefs: ModuleHadithCrossRefs;
}

export interface Hadith {
  id: string;
  kitabId: string;
  noHadith: string;
  penomboranLain: PenomboranVersi[];
  bab: string;
  topik: TopikId;
  status: HadithStatus;
  ulasanDarjat: string;
  perawiUtamaId: string;
  sanadArab: string;
  sanadTerjemahan: string;
  sanadChain: SanadNode[];
  matanArab: string;
  terjemahan: string;
  faedah: string;
  hadisBerkaitanIds?: string[];
  isPilihan?: boolean;
  // Optional fields for offline JSON / IndexedDB expanded records
  narrationCount?: number;
  isMuttafaqunAlaih?: boolean;
  matanSuperiority?: string;
  afdaliyyahNote?: string;
  crossRefs?: HadithCrossRefsMeta;
  jilid?: number;
  mukaSurat?: number;
  sourceBatch?: 'bundled' | 'json-pack' | 'user-import' | 'user-created';
}

export type ChronologyFieldStatus =
  | 'direkodkan'
  | 'anggaran_tabaqah'
  | 'tidak_direkodkan';

export type RijalAuditStatus = 'verified' | 'partial_record' | 'needs_review';

export type RijalAmbiguityReason =
  | 'homonym'
  | 'kunyah_ganda'
  | 'rujukan_keluarga'
  | 'percanggahan';

export interface RijalFieldCompletenessMap {
  tahunLahir: ChronologyFieldStatus;
  tahunWafat: ChronologyFieldStatus;
  tahunLiqa: ChronologyFieldStatus;
  tahunJadiMurid: ChronologyFieldStatus;
}

export interface Rijal {
  id: string;
  nama: string;
  namaArab: string;
  kunyah: string;
  kategori: RijalKategori;
  tabaqah: string;
  tahunWafat: string;
  negeri: string;
  jarhWaTadil: string;
  pandanganUlama: string;
  guruUtama: string[];
  muridUtama: string[];
  biografiRingkas: string;
  tahunLahir?: number | string | null;
  tahunWafatDetail?: number | string | null;
  tahunLiqa?: string | null;
  tahunJadiMurid?: string | null;
  statusKelengkapanMedan?: RijalFieldCompletenessMap;
  auditStatus?: RijalAuditStatus;
  auditNote?: string;
  ambiguityReasons?: RijalAmbiguityReason[];
  namaTidakDisahkan?: boolean;
  statusPengesahanNama?: string;
  umurMurid?: string | null;
  tahunWafatGuru?: string | null;
  liqaTerbukti?: boolean | null;
  liqaBuktiNote?: string | null;
  muassarahTerbukti?: boolean | null;
  muassarahNote?: string | null;
  kunyahGelaranTambahan?: string[];
}

export interface ReaderSettings {
  hideSanad: boolean;
  hideHarakat: boolean;
  hideTranslation: boolean;
  arabicFontSize: number;
  viewMode: 'buku' | 'kad';
}

export interface BookmarkEntry {
  hadithId: string;
  savedAt: string;
  note: string;
}

export type PinpointTarget =
  | { type: 'rijal'; rijalId: string; fromHadithId: string }
  | { type: 'matan'; hadithId: string; token: MatanPinpointToken }
  | {
      type: 'grade';
      gradeKey: 'Maqbul' | 'Sahih' | 'Hasan' | 'Daif' | 'Maudu' | string;
      mustalahKey?: string;
      fromHadithId?: string;
    };

export interface KitabManifestEntry {
  bookId: string;
  fileName: string;
  kitabName: string;
  imamName: string;
  deathYear: string;
  totalEntriesEstimate: number;
  loadedHadithCount: number;
  editionNote: string;
}

export interface HadithManifest {
  schemaVersion: string;
  updatedAt: string;
  totalBooks: number;
  totalEstimateAllBooks: number;
  books: KitabManifestEntry[];
}

