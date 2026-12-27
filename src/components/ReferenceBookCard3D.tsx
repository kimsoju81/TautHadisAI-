import type { CoverMotif } from '../types/hadith';

export interface ReferenceBookTheme {
  bg: string;
  border: string;
  spine: string;
  text: string;
  subtext: string;
  accent: string;
  motif: CoverMotif;
}

export const PASTEL_BOOK_THEMES: ReferenceBookTheme[] = [
  {
    bg: '#E8F5EE',
    border: '#B5DEC6',
    spine: '#488867',
    text: '#163525',
    subtext: '#3A664F',
    accent: '#2F6E4D',
    motif: 'mihrab',
  },
  {
    bg: '#E6F4F1',
    border: '#B2DDD5',
    spine: '#3F8276',
    text: '#153630',
    subtext: '#38645C',
    accent: '#2B6B5F',
    motif: 'rosette',
  },
  {
    bg: '#EDF6E8',
    border: '#C1DFB4',
    spine: '#5A8A47',
    text: '#1F3616',
    subtext: '#466639',
    accent: '#3F6E2D',
    motif: 'octagram',
  },
  {
    bg: '#F4F6E6',
    border: '#D7DEC0',
    spine: '#788446',
    text: '#2E3416',
    subtext: '#586137',
    accent: '#5C682C',
    motif: 'arch',
  },
  {
    bg: '#E8F2F6',
    border: '#B8D5E0',
    spine: '#46788A',
    text: '#162E36',
    subtext: '#395A66',
    accent: '#2D6073',
    motif: 'lattice',
  },
  {
    bg: '#F7F3E6',
    border: '#E2D6B5',
    spine: '#8C7642',
    text: '#362C14',
    subtext: '#665733',
    accent: '#705B28',
    motif: 'crescent',
  },
  {
    bg: '#EAF5EC',
    border: '#BBDDC2',
    spine: '#4B8759',
    text: '#18361F',
    subtext: '#3B6645',
    accent: '#326E40',
    motif: 'botanical',
  },
  {
    bg: '#E7F3EE',
    border: '#B6D9CA',
    spine: '#448068',
    text: '#173529',
    subtext: '#396352',
    accent: '#2D6850',
    motif: 'diamond',
  },
];

export function ReferenceCoverOrnament({
  motif,
  color,
}: {
  motif: CoverMotif;
  color: string;
}) {
  switch (motif) {
    case 'octagram':
      return (
        <svg
          viewBox="0 0 64 64"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <rect x="16" y="16" width="32" height="32" rx="2" />
          <rect x="16" y="16" width="32" height="32" rx="2" transform="rotate(45 32 32)" />
          <circle cx="32" cy="32" r="9" />
          <circle cx="32" cy="32" r="3" fill={color} opacity="0.35" />
        </svg>
      );
    case 'rosette':
      return (
        <svg
          viewBox="0 0 64 64"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="none"
          stroke={color}
          strokeWidth="1.35"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="20" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="13" />
          <path
            d="M32 10 L36 28 L54 32 L36 36 L32 54 L28 36 L10 32 L28 28 Z"
            fill={color}
            fillOpacity="0.16"
          />
        </svg>
      );
    case 'arch':
      return (
        <svg
          viewBox="0 0 64 64"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path d="M16 52 L16 30 Q32 10 48 30 L48 52 Z" fill={color} fillOpacity="0.12" />
          <path d="M22 52 L22 33 Q32 19 42 33 L42 52" />
          <circle cx="32" cy="31" r="4" />
        </svg>
      );
    case 'lattice':
      return (
        <svg
          viewBox="0 0 64 64"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="none"
          stroke={color}
          strokeWidth="1.35"
          aria-hidden="true"
        >
          <polygon
            points="32,8 52,20 52,44 32,56 12,44 12,20"
            fill={color}
            fillOpacity="0.1"
          />
          <polygon points="32,16 44,24 44,40 32,48 20,40 20,24" />
          <line x1="32" y1="8" x2="32" y2="56" opacity="0.45" />
          <line x1="12" y1="20" x2="52" y2="44" opacity="0.45" />
          <line x1="52" y1="20" x2="12" y2="44" opacity="0.45" />
        </svg>
      );
    case 'crescent':
      return (
        <svg
          viewBox="0 0 64 64"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path
            d="M38 14 A18 18 0 1 0 38 50 A14 14 0 1 1 38 14 Z"
            fill={color}
            fillOpacity="0.22"
          />
          <polygon
            points="44,26 46,30 50,31 46,33 44,37 42,33 38,31 42,30"
            fill={color}
            fillOpacity="0.5"
          />
        </svg>
      );
    case 'botanical':
      return (
        <svg
          viewBox="0 0 64 64"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path d="M32 52 C32 34 32 22 32 12" />
          <path
            d="M32 42 C20 38 16 28 20 20 C28 22 32 30 32 42 Z"
            fill={color}
            fillOpacity="0.16"
          />
          <path
            d="M32 36 C44 32 48 22 44 14 C36 16 32 24 32 36 Z"
            fill={color}
            fillOpacity="0.16"
          />
        </svg>
      );
    case 'diamond':
      return (
        <svg
          viewBox="0 0 64 64"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <polygon points="32,8 56,32 32,56 8,32" fill={color} fillOpacity="0.12" />
          <polygon points="32,18 46,32 32,46 18,32" />
          <circle cx="32" cy="32" r="4" fill={color} fillOpacity="0.4" />
        </svg>
      );
    case 'mihrab':
    default:
      return (
        <svg
          viewBox="0 0 64 64"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <rect x="14" y="10" width="36" height="44" rx="4" />
          <path
            d="M22 50 L22 30 Q32 16 42 30 L42 50"
            fill={color}
            fillOpacity="0.14"
          />
          <circle cx="32" cy="27" r="3" fill={color} fillOpacity="0.5" />
        </svg>
      );
  }
}

export interface ReferenceBookCardItem {
  id: string;
  urutan: number;
  title: string;
  titleArab: string;
  subtitle: string;
  metaText?: string;
  themeIndex?: number;
  customTheme?: Partial<ReferenceBookTheme>;
}

interface ReferenceBookCard3DProps {
  book: ReferenceBookCardItem;
  isActive: boolean;
  onClick: () => void;
  compact?: boolean;
}

export function ReferenceBookCard3D({
  book,
  isActive,
  onClick,
  compact = false,
}: ReferenceBookCard3DProps) {
  const baseTheme =
    PASTEL_BOOK_THEMES[(book.themeIndex ?? Math.max(0, book.urutan - 1)) % PASTEL_BOOK_THEMES.length];
  const theme: ReferenceBookTheme = {
    ...baseTheme,
    ...book.customTheme,
  };

  return (
    <div className="book-stage">
      <button
        type="button"
        onClick={onClick}
        className={`book-3d group relative flex w-full flex-col justify-between overflow-hidden rounded-r-xl rounded-l-sm border text-left transition-all focus-visible:outline-2 focus-visible:outline-[#4E8F6C] ${
          compact ? 'h-[152px] sm:h-[186px]' : 'h-[164px] sm:h-[212px]'
        } ${
          isActive
            ? 'book-active ring-2 ring-[#4E8F6C] ring-offset-2 ring-offset-[#EEF7F2]'
            : ''
        }`}
        style={{
          backgroundColor: theme.bg,
          borderColor: theme.border,
          boxShadow: isActive
            ? '6px 14px 24px -10px rgba(36, 75, 55, 0.34), inset 10px 0 0 0 ' + theme.spine
            : '4px 10px 18px -10px rgba(36, 75, 55, 0.22), inset 9px 0 0 0 ' + theme.spine,
        }}
      >
        {/* Subtle spine groove line */}
        <span
          className="pointer-events-none absolute top-0 bottom-0 left-[9px] w-px opacity-45 sm:left-[12px]"
          style={{ backgroundColor: '#FAFDFB' }}
          aria-hidden="true"
        />

        {/* Subtle page edge highlight on right */}
        <span
          className="pointer-events-none absolute top-1.5 right-0 bottom-1.5 w-[3px] rounded-r bg-[#FAFDFB]/75"
          aria-hidden="true"
        />

        {/* Inner Decorative Frame */}
        <div
          className="relative my-1.5 mr-1.5 ml-[13px] flex h-full flex-col justify-between rounded-lg border border-dashed p-1.5 sm:my-2 sm:mr-2 sm:ml-[17px] sm:p-2.5"
          style={{ borderColor: theme.border }}
        >
          {/* Top Row: Number + Arabic Title */}
          <div className="flex items-start justify-between gap-1.5">
            <span
              className="shrink-0 text-[10px] font-bold tabular-nums opacity-80 sm:text-[11px]"
              style={{ color: theme.subtext }}
            >
              {String(book.urutan).padStart(2, '0')}
            </span>
            <span
              className="font-arabic line-clamp-1 text-right text-[11px] font-bold leading-tight sm:text-sm"
              style={{ color: theme.accent }}
              dir="rtl"
            >
              {book.titleArab}
            </span>
          </div>

          {/* Center Motif */}
          <div className="flex items-center justify-center py-0.5 transition-transform duration-200 group-hover:scale-105">
            <div className="scale-75 sm:scale-95">
              <ReferenceCoverOrnament motif={theme.motif} color={theme.accent} />
            </div>
          </div>

          {/* Book Title & Author/Chapter Metadata */}
          <div className="space-y-0.5">
            <h4
              className="line-clamp-2 text-[11px] font-bold leading-tight sm:text-[12.5px] sm:leading-snug"
              style={{ color: theme.text }}
            >
              {book.title}
            </h4>
            <p
              className="truncate text-[9.5px] font-medium tabular-nums sm:text-[10.5px]"
              style={{ color: theme.subtext }}
            >
              {book.subtitle}
            </p>
            {book.metaText && (
              <p
                className="truncate text-[9px] font-semibold tabular-nums sm:text-[10px]"
                style={{ color: theme.accent }}
              >
                {book.metaText}
              </p>
            )}
          </div>
        </div>
      </button>
    </div>
  );
}

export function ReferenceBookShelfGrid({
  books,
  activeBookId,
  onSelectBook,
  compact = false,
  showShelfLedge = true,
  columnsClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5',
}: {
  books: ReferenceBookCardItem[];
  activeBookId: string | null;
  onSelectBook: (bookId: string) => void;
  compact?: boolean;
  showShelfLedge?: boolean;
  columnsClass?: string;
}) {
  return (
    <div className="space-y-2">
      <div className={`grid gap-2.5 sm:gap-3.5 ${columnsClass}`}>
        {books.map((book) => (
          <ReferenceBookCard3D
            key={book.id}
            book={book}
            isActive={activeBookId === book.id}
            onClick={() => onSelectBook(book.id)}
            compact={compact}
          />
        ))}
      </div>
      {showShelfLedge && (
        <div
          className="h-2 w-full rounded-full bg-gradient-to-b from-[#CBE5D6] to-[#B5D8C4] shadow-[0_6px_12px_-6px_rgba(36,75,55,0.28)]"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
