import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Gem,
  History,
  KeyRound,
  Lightbulb,
  Loader2,
  Menu,
  MessageSquare,
  Moon,
  MoreVertical,
  Pencil,
  RotateCcw,
  Search,
  Send,
  Share2,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import type { HadithGradeKey } from '../../data/hadithGradingRefData';
import type { Hadith, Kitab, ModuleId } from '../../types/hadith';
import {
  cariRekodTempatanIndexedDB,
  jawabLuarTalian,
} from '../../utils/tautHadisOfflineEngine';

export interface MenuUtamaModuleProps {
  onNavigate?: (mod: ModuleId | 'menu-utama') => void;
  onOpenSidebar?: () => void;
  hadithList?: Hadith[];
  kitabMap?: Record<string, Kitab>;
  onSelectKitab?: (kitabId: string) => void;
  onJumpToHadith?: (kitabId: string, hadithId: string) => void;
  onOpenPerawi?: (rijalId: string) => void;
  onOpenQuranRef?: (surahNum: number, ayahNum?: number) => void;
  onOpenTafsir?: (bookId?: string) => void;
  onOpenAsbab?: (kitabId?: string) => void;
  onOpenTauhid?: (bookId?: string) => void;
  onOpenMazhab?: (mazhabId?: string) => void;
  onFilterGradeInSearch?: (gradeKey: HadithGradeKey) => void;
  onOpenHadisDaifBook?: (bookId?: string) => void;
  onOpenSirah?: (bookId?: string) => void;
}

export type TautHadisModeId =
  | 'LAJU'
  | 'KAMI_JAWAB'
  | 'CARI_SEMUA'
  | 'OFFLINE';

export interface TautHadisMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode: TautHadisModeId;
  timestamp: number;
  isStreaming?: boolean;
}

export interface TautHadisSession {
  session_id: string;
  title: string;
  mode: TautHadisModeId;
  createdAt: number;
  updatedAt: number;
  messages: TautHadisMessage[];
}

export interface RecycledTautHadisSession extends TautHadisSession {
  deletedAt: number;
}

const STORAGE_KEY_SESSIONS = 'tauthadis_sessions_v3';
const STORAGE_KEY_RECYCLE_BIN = 'tauthadis_recycle_bin_v1';
const STORAGE_KEY_USER_API_KEY = 'tauthadis_user_deepseek_key_v1';
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

function loadStoredUserApiKey(): string {
  try {
    return (window.localStorage.getItem(STORAGE_KEY_USER_API_KEY) || '').trim();
  } catch {
    return '';
  }
}

function generateUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `th-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function TortoiseIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 15c0-4.4 3.4-8 7.5-8S19 10.6 19 15H4Z" />
      <path d="M19 13.5c1.4 0 2.5-.9 2.5-2s-.9-1.8-1.9-1.8c-.7 0-1.3.4-1.6 1" />
      <path d="M6.5 15v2.5" />
      <path d="M15.5 15v2.5" />
      <path d="M8.5 9.5 11 12l3-2.5" />
      <path d="M11 12v3" />
      <path d="M4 15l-1.5-1" />
    </svg>
  );
}

interface ModeOptionMeta {
  id: TautHadisModeId;
  label: string;
  subtitle: string;
  backendMode: string;
}

const MODE_OPTIONS: ModeOptionMeta[] = [
  {
    id: 'CARI_SEMUA',
    label: 'Cari Semua',
    subtitle: 'Buka modul Carian Hadis & seluruh 115 kitab',
    backendMode: 'CARI_SEMUA',
  },
  {
    id: 'KAMI_JAWAB',
    label: 'Kami Jawab',
    subtitle: 'JSON IndexedDB · ILMU AI / DeepSeek mendalam & tersusun',
    backendMode: 'KAMI_JAWAB',
  },
  {
    id: 'OFFLINE',
    label: 'Taut Hadis Offline',
    subtitle: 'JSON IndexedDB · Ringkas, terus ke poin (Mod Offline)',
    backendMode: 'OFFLINE',
  },
  {
    id: 'LAJU',
    label: 'Laju',
    subtitle: 'Carian Turath.io · ILMU AI / DeepSeek pantas & tersusun',
    backendMode: 'LAJU',
  },
];

function normalizeModeId(rawMode: string | undefined): TautHadisModeId {
  if (
    rawMode === 'KAMI_JAWAB' ||
    rawMode === 'OFFLINE' ||
    rawMode === 'LAJU'
  ) {
    return rawMode;
  }
  return 'LAJU';
}

function getModeMeta(mode: TautHadisModeId): ModeOptionMeta {
  return MODE_OPTIONS.find((m) => m.id === mode) || MODE_OPTIONS[3];
}

function renderModeIcon(mode: TautHadisModeId, className = 'h-4 w-4') {
  switch (mode) {
    case 'LAJU':
      return <Zap className={className} />;
    case 'KAMI_JAWAB':
      return <Moon className={className} />;
    case 'CARI_SEMUA':
      return <Search className={className} />;
    case 'OFFLINE':
      return <TortoiseIcon className={className} />;
  }
}

function loadStoredSessions(): TautHadisSession[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SESSIONS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<
      Omit<TautHadisSession, 'mode' | 'messages'> & {
        mode?: string;
        messages?: Array<Omit<TautHadisMessage, 'mode'> & { mode?: string }>;
      }
    >;
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    return parsed
      .filter(
        (s) => s && typeof s.session_id === 'string' && now - (s.updatedAt || now) <= THIRTY_DAYS_MS
      )
      .map((s) => ({
        ...s,
        mode: normalizeModeId(s.mode),
        messages: Array.isArray(s.messages)
          ? s.messages.map((m) => ({
              ...m,
              mode: normalizeModeId(m.mode),
            }))
          : [],
      }));
  } catch {
    return [];
  }
}

function loadStoredRecycledSessions(): RecycledTautHadisSession[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_RECYCLE_BIN);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<
      Omit<RecycledTautHadisSession, 'mode' | 'messages'> & {
        mode?: string;
        messages?: Array<Omit<TautHadisMessage, 'mode'> & { mode?: string }>;
      }
    >;
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    const valid = parsed
      .filter(
        (s) =>
          s &&
          typeof s.session_id === 'string' &&
          typeof s.deletedAt === 'number' &&
          now - s.deletedAt <= NINETY_DAYS_MS
      )
      .map((s) => ({
        ...s,
        mode: normalizeModeId(s.mode),
        messages: Array.isArray(s.messages)
          ? s.messages.map((m) => ({
              ...m,
              mode: normalizeModeId(m.mode),
            }))
          : [],
      }));
    if (valid.length !== parsed.length) {
      window.localStorage.setItem(STORAGE_KEY_RECYCLE_BIN, JSON.stringify(valid));
    }
    return valid;
  } catch {
    return [];
  }
}

function formatRelativeTime(timestamp: number): string {
  const diffMs = Date.now() - timestamp;
  const diffMin = Math.floor(diffMs / 60000);
  const dateObj = new Date(timestamp);
  const timeStr = dateObj.toLocaleTimeString('ms-MY', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  if (diffMin < 1) return `Baru sahaja, ${timeStr}`;
  if (diffMin < 60) return `${diffMin} minit lalu, ${timeStr}`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours} jam lalu, ${timeStr}`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} hari lalu, ${timeStr}`;
}

function isSafeHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function renderInlineSegments(text: string) {
  const segments = text.split(
    /(\[[^\]]+\]\(https:\/\/[^\s)]+\)|https:\/\/[^\s<>"')]+|\*\*[^*]+\*\*|\*[^*]+\*|_[^_]+_)/g
  );
  return segments.map((seg, idx) => {
    const mdLinkMatch = seg.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/);
    if (mdLinkMatch && isSafeHttpsUrl(mdLinkMatch[2])) {
      return (
        <a
          key={idx}
          href={mdLinkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#1b5e3c] underline decoration-[#6ba888] underline-offset-2 hover:text-[#0f3d26]"
        >
          {mdLinkMatch[1]}
        </a>
      );
    }
    if (seg.startsWith('https://')) {
      const cleanUrl = seg.replace(/[.,;:!?]+$/, '');
      const trailing = seg.slice(cleanUrl.length);
      if (isSafeHttpsUrl(cleanUrl)) {
        return (
          <React.Fragment key={idx}>
            <a
              href={cleanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all font-medium text-[#1b5e3c] underline decoration-[#6ba888] underline-offset-2 hover:text-[#0f3d26]"
            >
              {cleanUrl}
            </a>
            {trailing}
          </React.Fragment>
        );
      }
    }
    if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
      return (
        <strong key={idx} className="font-bold text-[#10291d]">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    if (
      ((seg.startsWith('*') && seg.endsWith('*')) ||
        (seg.startsWith('_') && seg.endsWith('_'))) &&
      seg.length > 2
    ) {
      return (
        <em key={idx} className="italic text-[#355c47]">
          {seg.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{seg}</React.Fragment>;
  });
}

function FormattedChatText({ content }: { content: string }) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      elements.push(<div key={`sp-${i}`} className="h-1.5" />);
      i += 1;
      continue;
    }

    const strippedMarkers = trimmed.replace(/^[*_]+|[*_]+$/g, '').trim();
    if (
      strippedMarkers === '[Mod Offline]' ||
      strippedMarkers.startsWith('[Mod Offline') ||
      strippedMarkers === '[Mod Luar Talian — Simpanan Tempatan (IndexedDB)]' ||
      strippedMarkers === '[Mod Luar Talian — Simpanan Tempatan]' ||
      strippedMarkers.startsWith('Jawapan adalah secara luar talian dan ralat menjawab.')
    ) {
      elements.push(
        <p key={`status-${i}`} className="font-bold tracking-tight text-[#800000]">
          {strippedMarkers}
        </p>
      );
      i += 1;
      continue;
    }

    // Markdown table block
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const tableRows: string[][] = [];
      let j = i;
      while (j < lines.length) {
        const rowTrim = lines[j].trim();
        if (!(rowTrim.startsWith('|') && rowTrim.endsWith('|'))) break;
        const cells = rowTrim
          .slice(1, -1)
          .split('|')
          .map((c) => c.trim());
        const isSeparator = cells.every((c) => /^:?-{2,}:?$/.test(c));
        if (!isSeparator) {
          tableRows.push(cells);
        }
        j += 1;
      }

      if (tableRows.length > 0) {
        const [headerRow, ...bodyRows] = tableRows;
        elements.push(
          <div key={`tbl-${i}`} className="my-2 overflow-x-auto rounded-xl border border-[#c7dfd0] bg-white">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#d5e7dc] bg-[#eaf4ee] text-[#123322]">
                  {headerRow.map((cell, cIdx) => (
                    <th key={cIdx} className="px-3 py-2 font-bold">
                      {renderInlineSegments(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebf3ee]">
                {bodyRows.map((row, rIdx) => (
                  <tr key={rIdx} className="align-top hover:bg-[#f6fbf8]">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-3 py-2 text-[#183828]">
                        {renderInlineSegments(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        i = j;
        continue;
      }
    }

    if (trimmed.startsWith('## ')) {
      elements.push(
        <h3 key={`h2-${i}`} className="pt-1.5 text-[16px] font-bold text-[#10291d]">
          {renderInlineSegments(trimmed.slice(3))}
        </h3>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith('### ')) {
      elements.push(
        <h4 key={`h3-${i}`} className="pt-1 text-[15px] font-bold text-[#10291d]">
          {renderInlineSegments(trimmed.slice(4))}
        </h4>
      );
      i += 1;
      continue;
    }

    const isBullet = trimmed.startsWith('* ') || trimmed.startsWith('- ');
    if (isBullet) {
      elements.push(
        <div key={`bl-${i}`} className="flex items-start gap-2 pl-1">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#387556]" />
          <div className="flex-1">{renderInlineSegments(trimmed.slice(2))}</div>
        </div>
      );
      i += 1;
      continue;
    }

    const numMatch = trimmed.match(/^(\d+\.)\s+(.*)$/);
    if (numMatch) {
      elements.push(
        <div key={`ol-${i}`} className="flex items-start gap-2 pl-1">
          <span className="shrink-0 font-bold text-[#2b6346]">{numMatch[1]}</span>
          <div className="flex-1">{renderInlineSegments(numMatch[2])}</div>
        </div>
      );
      i += 1;
      continue;
    }

    elements.push(<p key={`p-${i}`}>{renderInlineSegments(line)}</p>);
    i += 1;
  }

  return <div className="space-y-1.5 text-[14.5px] leading-relaxed text-[#163325]">{elements}</div>;
}

export function MenuUtamaModule({
  onNavigate,
  onOpenSidebar,
  hadithList,
  kitabMap,
}: MenuUtamaModuleProps) {
  const [sessions, setSessions] = useState<TautHadisSession[]>(() => loadStoredSessions());
  const [recycledSessions, setRecycledSessions] = useState<RecycledTautHadisSession[]>(() =>
    loadStoredRecycledSessions()
  );
  const [activeSessionId, setActiveSessionId] = useState<string>(() => generateUuid());
  const [selectedMode, setSelectedMode] = useState<TautHadisModeId>('LAJU');
  const [isModeMenuOpen, setIsModeMenuOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isRecycleBinOpen, setIsRecycleBinOpen] = useState(false);
  const [selectedHistoryIds, setSelectedHistoryIds] = useState<Set<string>>(new Set());
  const [openSessionMenuId, setOpenSessionMenuId] = useState<string | null>(null);
  const [renamingSessionId, setRenamingSessionId] = useState<string | null>(null);
  const [renameInputText, setRenameInputText] = useState('');
  const [inputText, setInputText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [userApiKey, setUserApiKey] = useState<string>(() => loadStoredUserApiKey());
  const [userApiProvider, setUserApiProvider] = useState<'ilmu' | 'deepseek' | 'groq' | null>(null);
  const [apiKeyDialogStage, setApiKeyDialogStage] = useState<'closed' | 'prompt' | 'no-key-notice'>('closed');
  const [isManageApiKeyOpen, setIsManageApiKeyOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState<string>(() => loadStoredUserApiKey());
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKeyError, setApiKeyError] = useState<string | null>(null);
  const [isVerifyingApiKey, setIsVerifyingApiKey] = useState(false);
  const [copiedMessageIds, setCopiedMessageIds] = useState<Set<string>>(new Set());
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editingMessageText, setEditingMessageText] = useState('');
  const [openShareMenuMsgId, setOpenShareMenuMsgId] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const modeCardRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const copyTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const pendingRetryRef = useRef<{
    sessionId: string;
    assistantMsgId: string;
    question: string;
    mode: TautHadisModeId;
    existingHistory: { role: 'user' | 'assistant'; content: string }[];
    localContextStr: string;
    localRefs: Array<{ book_name: string; title: string; grade?: string; text: string }>;
  } | null>(null);

  // Persist sessions to localStorage
  useEffect(() => {
    try {
      const nonEmpty = sessions.filter((s) => s.messages.length > 0);
      window.localStorage.setItem(STORAGE_KEY_SESSIONS, JSON.stringify(nonEmpty));
    } catch {
      // ignore storage quota errors
    }
  }, [sessions]);

  // Persist recycled sessions (auto-purging items older than 90 days)
  useEffect(() => {
    try {
      const now = Date.now();
      const valid = recycledSessions.filter((s) => now - s.deletedAt <= NINETY_DAYS_MS);
      window.localStorage.setItem(STORAGE_KEY_RECYCLE_BIN, JSON.stringify(valid));
    } catch {
      // ignore storage quota errors
    }
  }, [recycledSessions]);

  // Handle PWA launch params (tab_strip, note_taking, share_target, protocol_handlers)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const params = new URLSearchParams(window.location.search);
      const sharedText = [params.get('tajuk'), params.get('soalan'), params.get('rujukan'), params.get('pautan')]
        .filter(Boolean)
        .join(' — ')
        .trim();
      if (params.get('tab') === 'soalan-baru' || params.get('mode') === 'nota') {
        setActiveSessionId(generateUuid());
      }
      if (sharedText) {
        setInputText(sharedText.slice(0, 2000));
      }
    } catch {
      // ignore malformed query string
    }
  }, []);

  // Carian IndexedDB kini dijalankan secara lazy (atas permintaan sahaja semasa carian) untuk mengelak lonjakan RAM pada telefon pintar.

  const activeSession = useMemo<TautHadisSession>(() => {
    const found = sessions.find((s) => s.session_id === activeSessionId);
    if (found) return found;
    return {
      session_id: activeSessionId,
      title: 'Perbualan Baharu',
      mode: selectedMode,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: [],
    };
  }, [sessions, activeSessionId, selectedMode]);

  // Auto-resize textarea height upward (1 line initial, max-height 200px)
  const syncTextareaHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = Math.min(Math.max(el.scrollHeight, 28), 200);
    el.style.height = `${nextHeight}px`;
    el.style.overflowY = el.scrollHeight > 200 ? 'auto' : 'hidden';
  }, []);

  useEffect(() => {
    syncTextareaHeight();
  }, [inputText, syncTextareaHeight]);

  // Close mode popup card when clicking outside
  useEffect(() => {
    if (!isModeMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (modeCardRef.current && !modeCardRef.current.contains(e.target as Node)) {
        setIsModeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isModeMenuOpen]);

  // Close session 3-dot dropdown menu when clicking outside
  useEffect(() => {
    if (!openSessionMenuId) return;
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-session-menu="true"]')) return;
      setOpenSessionMenuId(null);
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [openSessionMenuId]);

  // Close answer share dropdown menu when clicking outside
  useEffect(() => {
    if (!openShareMenuMsgId) return;
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-share-menu="true"]')) return;
      setOpenShareMenuMsgId(null);
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [openShareMenuMsgId]);

  const handleRenameSession = useCallback((sessionId: string, rawTitle: string) => {
    const cleaned = rawTitle.replace(/\s+/g, ' ').trim().slice(0, 80);
    if (cleaned) {
      setSessions((prev) =>
        prev.map((s) => (s.session_id === sessionId ? { ...s, title: cleaned } : s))
      );
    }
    setRenamingSessionId(null);
    setRenameInputText('');
  }, []);

  useEffect(() => {
    const timers = copyTimersRef.current;
    return () => {
      Object.values(timers).forEach((timerId) => clearTimeout(timerId));
    };
  }, []);

  const handleCopyMessage = useCallback(async (messageId: string, rawText: string) => {
    const textToCopy = rawText.trim();
    if (!textToCopy) return;

    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(textToCopy);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied && typeof document !== 'undefined') {
      try {
        const helper = document.createElement('textarea');
        helper.value = textToCopy;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        copied = false;
      }
    }

    if (!copied) return;

    if (copyTimersRef.current[messageId]) {
      clearTimeout(copyTimersRef.current[messageId]);
    }
    setCopiedMessageIds((prev) => {
      const next = new Set(prev);
      next.add(messageId);
      return next;
    });
    copyTimersRef.current[messageId] = setTimeout(() => {
      setCopiedMessageIds((prev) => {
        const next = new Set(prev);
        next.delete(messageId);
        return next;
      });
      delete copyTimersRef.current[messageId];
    }, 2000);
  }, []);

  useEffect(() => {
    if (activeSession.messages.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeSession.messages.length, isStreaming]);

  // Start a new conversation (generates a fresh session_id UUID)
  const handleStartNewConversation = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
    const freshId = generateUuid();
    setActiveSessionId(freshId);
    setInputText('');
    setEditingMessageId(null);
    setEditingMessageText('');
    setOpenShareMenuMsgId(null);
    setIsModeMenuOpen(false);
    if (textareaRef.current) {
      textareaRef.current.style.height = '28px';
      textareaRef.current.style.overflowY = 'hidden';
    }
  }, []);

  // Pindahkan sesi yang dipadam ke Kitar Semula (disimpan 90 hari) dan maklumkan pelayan
  const handleDeleteSessions = useCallback(
    async (idsToDelete: string[]) => {
      if (idsToDelete.length === 0) return;
      const idSet = new Set(idsToDelete);
      const deletedAt = Date.now();

      setSessions((prev) => {
        const toRecycle = prev.filter((s) => idSet.has(s.session_id) && s.messages.length > 0);
        if (toRecycle.length > 0) {
          setRecycledSessions((prevBin) => {
            const recycledIds = new Set(toRecycle.map((s) => s.session_id));
            const remainingBin = prevBin.filter(
              (item) => !recycledIds.has(item.session_id) && deletedAt - item.deletedAt <= NINETY_DAYS_MS
            );
            return [
              ...toRecycle.map((s) => ({ ...s, deletedAt })),
              ...remainingBin,
            ];
          });
        }
        return prev.filter((s) => !idSet.has(s.session_id));
      });
      setSelectedHistoryIds((prev) => {
        const next = new Set(prev);
        for (const id of idsToDelete) next.delete(id);
        return next;
      });
      if (idSet.has(activeSessionId)) {
        setActiveSessionId(generateUuid());
      }

      try {
        await fetch('/api/chat/delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ session_ids: idsToDelete }),
        });
      } catch {
        // Ignore network error during offline delete
      }
    },
    [activeSessionId]
  );

  const appendOrUpdateSessionMessages = useCallback(
    (
      targetSessionId: string,
      updater: (prevMessages: TautHadisMessage[]) => TautHadisMessage[],
      modeUsed: TautHadisModeId,
      firstQuestionText?: string
    ) => {
      setSessions((prev) => {
        const idx = prev.findIndex((s) => s.session_id === targetSessionId);
        const now = Date.now();
        if (idx === -1) {
          const nextMsgs = updater([]);
          const title = (firstQuestionText || nextMsgs[0]?.content || 'Perbualan Baharu')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 48);
          const freshSession: TautHadisSession = {
            session_id: targetSessionId,
            title,
            mode: modeUsed,
            createdAt: now,
            updatedAt: now,
            messages: nextMsgs,
          };
          return [freshSession, ...prev];
        }

        const existing = prev[idx];
        const nextMsgs = updater(existing.messages);
        const updatedSession: TautHadisSession = {
          ...existing,
          mode: modeUsed,
          updatedAt: now,
          messages: nextMsgs,
        };
        const copy = [...prev];
        copy.splice(idx, 1);
        return [updatedSession, ...copy];
      });
    },
    []
  );

  const executeOnlineChatStream = useCallback(
    async (params: {
      currentSessionId: string;
      assistantMsgId: string;
      question: string;
      modeUsed: TautHadisModeId;
      existingHistory: { role: 'user' | 'assistant'; content: string }[];
      localContextStr: string;
      localRefs?: Array<{ book_name: string; title: string; grade?: string; text: string }>;
      apiKeyOverride?: string;
    }) => {
      const {
        currentSessionId,
        assistantMsgId,
        question,
        modeUsed,
        existingHistory,
        localContextStr,
        localRefs = [],
        apiKeyOverride,
      } = params;

      let didFallbackToOffline = false;
      const runClientOfflineFallback = async (showApiKeyDialog: boolean) => {
        didFallbackToOffline = true;
        let offlineText = '';
        try {
          offlineText = await jawabLuarTalian(
            question,
            (q) =>
              cariRekodTempatanIndexedDB(q, {
                hadithList,
                kitabMap,
                history: existingHistory,
                maxResults: 6,
              }),
            {
              hadithList,
              kitabMap,
              history: existingHistory,
              maxResults: 6,
            }
          );
        } catch {
          offlineText =
            '**[Mod Offline]**\n\nMaaf, carian pangkalan data tempatan (JSON IndexedDB) mengalami ralat sementara.\n\n* **Cadangan:** Cuba kata kunci ringkas atau gunakan butang **"Cari Semua"** untuk meneroka kesemua 115 kitab.';
        }
        appendOrUpdateSessionMessages(
          currentSessionId,
          (prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? { ...m, content: offlineText, mode: 'OFFLINE', isStreaming: false }
                : m
            ),
          'OFFLINE'
        );
        if (showApiKeyDialog) {
          pendingRetryRef.current = {
            sessionId: currentSessionId,
            assistantMsgId,
            question,
            mode: modeUsed,
            existingHistory,
            localContextStr,
            localRefs,
          };
          setApiKeyError(null);
          setApiKeyDialogStage('prompt');
        }
      };

      if (modeUsed === 'OFFLINE') {
        await runClientOfflineFallback(false);
        setIsStreaming(false);
        return;
      }

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        await runClientOfflineFallback(false);
        setIsStreaming(false);
        return;
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;
      const effectiveKey = (apiKeyOverride ?? userApiKey).trim();

      try {
        const modeMeta = getModeMeta(modeUsed);
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            session_id: currentSessionId,
            message: question,
            mode: modeMeta.backendMode,
            localContext: localContextStr,
            ...(localRefs.length > 0 ? { localRefs } : {}),
            ...(effectiveKey ? { customApiKey: effectiveKey } : {}),
            ...(!apiKeyOverride && userApiProvider ? { provider: userApiProvider } : {}),
          }),
          signal: controller.signal,
        });

        if (!response.ok || !response.body) {
          const isOnline = typeof navigator === 'undefined' || navigator.onLine;
          await runClientOfflineFallback(isOnline);
          return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = '';
        let accumulated = '';

        const processSseLine = async (rawLine: string): Promise<'stop' | 'continue'> => {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) return 'continue';
          const payload = line.slice(5).trim();
          if (!payload || payload === '[DONE]') return 'continue';

          try {
            const parsed = JSON.parse(payload) as {
              text?: string;
              status?: string;
              reason?: string;
              error?: string;
            };
            if (parsed.status === 'OFFLINE_MODE' || parsed.error) {
              if (!accumulated.trim()) {
                const isOnline = typeof navigator === 'undefined' || navigator.onLine;
                const shouldPromptKey =
                  isOnline &&
                  parsed.reason !== 'USER_OFFLINE' &&
                  (parsed.reason === 'AUTH_FAILED' || !parsed.reason);
                await runClientOfflineFallback(shouldPromptKey);
              }
              return 'stop';
            }
            if (parsed.text) {
              accumulated += parsed.text;
              const currentText = accumulated;
              appendOrUpdateSessionMessages(
                currentSessionId,
                (prev) =>
                  prev.map((m) =>
                    m.id === assistantMsgId ? { ...m, content: currentText, mode: modeUsed } : m
                  ),
                modeUsed
              );
            }
          } catch {
            // ignore partial SSE line
          }
          return 'continue';
        };

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const rawLine of lines) {
            const action = await processSseLine(rawLine);
            if (action === 'stop') return;
          }
        }

        if (buffer.trim()) {
          const action = await processSseLine(buffer);
          if (action === 'stop') return;
        }

        if (!accumulated.trim()) {
          await runClientOfflineFallback(true);
        }
      } catch (err) {
        if ((err as Error)?.name !== 'AbortError') {
          await runClientOfflineFallback(true);
        }
      } finally {
        setIsStreaming(false);
        appendOrUpdateSessionMessages(
          currentSessionId,
          (prev) =>
            prev.map((m) =>
              m.id === assistantMsgId ? { ...m, isStreaming: false } : m
            ),
          didFallbackToOffline ? 'OFFLINE' : modeUsed
        );
      }
    },
    [appendOrUpdateSessionMessages, hadithList, kitabMap, userApiKey, userApiProvider]
  );

  // Hantar soalan ke TautHadisAi (Streaming SSE atau Mod Luar Talian IndexedDB RAG)
  const handleSendQuestion = useCallback(
    async (overrideText?: string, overrideSessionId?: string) => {
      const question = (overrideText ?? inputText).trim();
      if (!question || isStreaming) return;

      const currentSessionId = overrideSessionId ?? activeSessionId;
      const modeUsed = selectedMode;
      const userMsgId = `u-${Date.now()}`;
      const assistantMsgId = `a-${Date.now() + 1}`;
      const existingHistory = activeSession.messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      setInputText('');
      if (textareaRef.current) {
        textareaRef.current.style.height = '28px';
        textareaRef.current.style.overflowY = 'hidden';
      }

      const userMessage: TautHadisMessage = {
        id: userMsgId,
        role: 'user',
        content: question,
        mode: modeUsed,
        timestamp: Date.now(),
      };

      const placeholderAssistant: TautHadisMessage = {
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        mode: modeUsed,
        timestamp: Date.now(),
        isStreaming: true,
      };

      appendOrUpdateSessionMessages(
        currentSessionId,
        (prev) => [...prev, userMessage, placeholderAssistant],
        modeUsed,
        question
      );
      setIsStreaming(true);

      // Sentiasa ambil rujukan fail JSON/IndexedDB TautHadis bagi semua mod chat (minimum 2 rujukan wajib)
      let localContextStr = '';
      let localRefs: Array<{ book_name: string; title: string; grade?: string; text: string }> = [];
      if (modeUsed !== 'OFFLINE') {
        try {
          const localMatches = await cariRekodTempatanIndexedDB(question, {
            hadithList,
            kitabMap,
            history: existingHistory,
            maxResults: 6,
          });
          localRefs = localMatches.slice(0, 5).map((m) => ({
            book_name: String(m.book_name || m.book || m.title || 'Rujukan TautHadis IndexedDB'),
            title: String(m.title || ''),
            grade: m.grade ? String(m.grade) : undefined,
            text: String(m.text || m.content || m.arabic || '').slice(0, 650),
          }));
          localContextStr = localRefs
            .map((m, i) => `[${i + 1}] ${m.book_name}${m.grade ? ` [${m.grade}]` : ''}: ${m.text}`)
            .join('\n\n');
        } catch {
          localContextStr = '';
          localRefs = [];
        }
      }

      await executeOnlineChatStream({
        currentSessionId,
        assistantMsgId,
        question,
        modeUsed,
        existingHistory,
        localContextStr,
        localRefs,
      });
    },
    [
      inputText,
      isStreaming,
      activeSessionId,
      selectedMode,
      activeSession.messages,
      appendOrUpdateSessionMessages,
      hadithList,
      kitabMap,
      executeOnlineChatStream,
    ]
  );

  const handleStartEditQuestion = useCallback(
    (messageId: string, currentContent: string) => {
      if (isStreaming) return;
      setOpenShareMenuMsgId(null);
      setEditingMessageId(messageId);
      setEditingMessageText(currentContent);
    },
    [isStreaming]
  );

  const handleCancelEditQuestion = useCallback(() => {
    setEditingMessageId(null);
    setEditingMessageText('');
  }, []);

  const handleSubmitEditedQuestion = useCallback(
    async (messageId: string) => {
      const trimmed = editingMessageText.trim();
      if (!trimmed || isStreaming) return;

      const msgIndex = activeSession.messages.findIndex((m) => m.id === messageId);
      if (msgIndex === -1) {
        setEditingMessageId(null);
        setEditingMessageText('');
        return;
      }

      const original = activeSession.messages[msgIndex];
      if (trimmed === original.content.trim()) {
        setEditingMessageId(null);
        setEditingMessageText('');
        return;
      }

      const currentSessionId = activeSessionId;
      const modeUsed = selectedMode;
      const assistantMsgId = `a-${Date.now() + 1}`;
      const priorMessages = activeSession.messages.slice(0, msgIndex);
      const existingHistory = priorMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      setEditingMessageId(null);
      setEditingMessageText('');
      setOpenShareMenuMsgId(null);

      const updatedUserMessage: TautHadisMessage = {
        ...original,
        content: trimmed,
        mode: modeUsed,
        timestamp: Date.now(),
      };

      const placeholderAssistant: TautHadisMessage = {
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        mode: modeUsed,
        timestamp: Date.now(),
        isStreaming: true,
      };

      appendOrUpdateSessionMessages(
        currentSessionId,
        (prev) => {
          const idx = prev.findIndex((m) => m.id === messageId);
          const prefix = idx >= 0 ? prev.slice(0, idx) : [];
          return [...prefix, updatedUserMessage, placeholderAssistant];
        },
        modeUsed,
        msgIndex === 0 ? trimmed : undefined
      );
      if (msgIndex === 0) {
        const nextTitle = trimmed.replace(/\s+/g, ' ').trim().slice(0, 48);
        setSessions((prev) =>
          prev.map((s) =>
            s.session_id === currentSessionId
              ? { ...s, title: nextTitle || s.title }
              : s
          )
        );
      }

      setIsStreaming(true);

      let localContextStr = '';
      let localRefs: Array<{ book_name: string; title: string; grade?: string; text: string }> = [];
      if (modeUsed !== 'OFFLINE') {
        try {
          const localMatches = await cariRekodTempatanIndexedDB(trimmed, {
            hadithList,
            kitabMap,
            history: existingHistory,
            maxResults: 6,
          });
          localRefs = localMatches.slice(0, 5).map((m) => ({
            book_name: String(m.book_name || m.book || m.title || 'Rujukan TautHadis IndexedDB'),
            title: String(m.title || ''),
            grade: m.grade ? String(m.grade) : undefined,
            text: String(m.text || m.content || m.arabic || '').slice(0, 650),
          }));
          localContextStr = localRefs
            .map((m, i) => `[${i + 1}] ${m.book_name}${m.grade ? ` [${m.grade}]` : ''}: ${m.text}`)
            .join('\n\n');
        } catch {
          localContextStr = '';
          localRefs = [];
        }
      }

      await executeOnlineChatStream({
        currentSessionId,
        assistantMsgId,
        question: trimmed,
        modeUsed,
        existingHistory,
        localContextStr,
        localRefs,
      });
    },
    [
      editingMessageText,
      isStreaming,
      activeSession.messages,
      activeSessionId,
      selectedMode,
      appendOrUpdateSessionMessages,
      hadithList,
      kitabMap,
      executeOnlineChatStream,
    ]
  );

  const handleVerifyAndContinueApiKey = useCallback(async () => {
    const trimmedKey = apiKeyInput.trim();
    if (!trimmedKey) {
      setApiKeyError('Sila masukkan kunci API ILMU AI atau DeepSeek terlebih dahulu sebelum meneruskan.');
      return;
    }

    setIsVerifyingApiKey(true);
    setApiKeyError(null);

    try {
      const res = await fetch('/api/deepseek/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: trimmedKey }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        provider?: 'ilmu' | 'deepseek' | 'groq';
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setApiKeyError(
          data.error || 'API key tidak sah. Sila masukkan API key ILMU AI / DeepSeek yang sah.'
        );
        return;
      }

      setUserApiKey(trimmedKey);
      setUserApiProvider(data.provider ?? null);
      try {
        window.localStorage.setItem(STORAGE_KEY_USER_API_KEY, trimmedKey);
      } catch {
        // ignore storage quota errors
      }
      setApiKeyDialogStage('closed');

      const pending = pendingRetryRef.current;
      pendingRetryRef.current = null;
      if (pending) {
        appendOrUpdateSessionMessages(
          pending.sessionId,
          (prev) =>
            prev.map((m) =>
              m.id === pending.assistantMsgId
                ? { ...m, content: '', mode: pending.mode, isStreaming: true }
                : m
            ),
          pending.mode
        );
        setIsStreaming(true);
        await executeOnlineChatStream({
          currentSessionId: pending.sessionId,
          assistantMsgId: pending.assistantMsgId,
          question: pending.question,
          modeUsed: pending.mode,
          existingHistory: pending.existingHistory,
          localContextStr: pending.localContextStr,
          localRefs: pending.localRefs,
          apiKeyOverride: trimmedKey,
        });
      }
    } catch {
      setApiKeyError('Gagal mengesahkan kunci API. Pastikan peranti mempunyai sambungan internet.');
    } finally {
      setIsVerifyingApiKey(false);
    }
  }, [apiKeyInput, appendOrUpdateSessionMessages, executeOnlineChatStream]);

  const handleSelectNoApiKey = useCallback(() => {
    setApiKeyError(null);
    setUserApiKey('');
    setUserApiProvider(null);
    setSelectedMode('OFFLINE');
    setIsModeMenuOpen(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY_USER_API_KEY);
    } catch {
      // ignore storage errors
    }
    setApiKeyDialogStage('no-key-notice');
  }, []);

  const handleCloseNoKeyNotice = useCallback(() => {
    pendingRetryRef.current = null;
    setApiKeyDialogStage('closed');
  }, []);

  const handleDeleteSavedApiKey = useCallback(() => {
    setUserApiKey('');
    setUserApiProvider(null);
    setApiKeyInput('');
    setApiKeyError(null);
    setShowApiKey(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY_USER_API_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleRestoreRecycledSession = useCallback((sessionId: string) => {
    setRecycledSessions((prevBin) => {
      const target = prevBin.find((item) => item.session_id === sessionId);
      if (target) {
        const { deletedAt: _ignored, ...restored } = target;
        setSessions((prevSessions) => [
          { ...restored, updatedAt: Date.now() },
          ...prevSessions.filter((s) => s.session_id !== sessionId),
        ]);
      }
      return prevBin.filter((item) => item.session_id !== sessionId);
    });
  }, []);

  const currentModeMeta = getModeMeta(selectedMode);
  const savedSessionsList = useMemo(
    () => sessions.filter((s) => s.messages.length > 0),
    [sessions]
  );

  return (
    <div className="relative flex h-full min-h-[calc(100dvh-0.5rem)] w-full flex-col bg-[#e8f3eb] text-[#183627]">
      {/* Top Bar: Hamburger Menu (Kiri) & History Perbualan (Kanan) */}
      <header className="flex w-full shrink-0 items-center justify-between px-4 pt-3 pb-2 sm:px-6">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Buka menu navigasi"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-[#183627] transition-colors hover:bg-[#d5e8dc]"
        >
          <Menu className="h-6 w-6 stroke-[2]" />
        </button>

        <button
          type="button"
          onClick={() => setIsHistoryOpen(true)}
          aria-label="Buka Sejarah Perbualan"
          title="Sejarah Perbualan"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[#183627] transition-colors hover:bg-[#d5e8dc]"
        >
          <History className="h-6 w-6 stroke-[2]" />
          {savedSessionsList.length > 0 && (
            <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#e8f3eb] bg-[#3a7859]" />
          )}
        </button>
      </header>

      {/* Main Content Area: Hero Emblem or Conversation Messages */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col overflow-y-auto px-4 pt-2 pb-4 sm:px-6">
        {activeSession.messages.length === 0 ? (
          <div className="my-auto flex flex-col items-center justify-center py-6 text-center select-none">
            <div className="relative flex items-center justify-center">
              <img
                src="/assets/taut-hadis-logo-theme.png"
                alt="Taut Hadis — Mencari Sinar Nur Ilahi"
                className="h-56 w-56 object-contain opacity-70 sm:h-64 sm:w-64"
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#b8d3c3] sm:w-12" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-[#5c7f6d] uppercase sm:text-xs">
                MENCARI SINAR NUR ILAHI
              </span>
              <span className="h-px w-8 bg-[#b8d3c3] sm:w-12" />
            </div>

            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#648774] sm:text-[15px]">
              Rantaian Sanad Muktabar · Integrasi 115 Kitab Turath &amp; Al-Quran (134 Fail · 418,683 Rekod)
            </p>
          </div>
        ) : (
          <div className="flex-1 space-y-4 py-3">
            {activeSession.messages.map((msg) => {
              const isCopied = copiedMessageIds.has(msg.id);
              const isEditingThisQuestion =
                msg.role === 'user' && editingMessageId === msg.id;
              const isShareOpen =
                msg.role === 'assistant' && openShareMenuMsgId === msg.id;
              const hasContent = Boolean(msg.content.trim());

              const copyButton = hasContent ? (
                <button
                  type="button"
                  onClick={() => void handleCopyMessage(msg.id, msg.content)}
                  aria-label={isCopied ? 'Berjaya disalin' : 'Salin teks perbualan'}
                  title={isCopied ? 'Berjaya disalin' : 'Salin'}
                  className="relative inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#cbe2d4] bg-[#eef7f1] text-[#35664c] transition hover:bg-[#dfeee5] hover:text-[#183627]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {isCopied && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center rounded-lg bg-[#e6f5ec]/95 text-[14px] leading-none shadow-2xs"
                    >
                      ✅
                    </span>
                  )}
                </button>
              ) : null;

              const plainShareText = msg.content.replace(/\*\*/g, '').trim();
              const xShareText =
                plainShareText.length > 260
                  ? `${plainShareText.slice(0, 257)}...`
                  : plainShareText;
              const threadsShareText =
                plainShareText.length > 480
                  ? `${plainShareText.slice(0, 477)}...`
                  : plainShareText;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <div
                      className={`flex max-w-[85%] flex-col items-start gap-1.5 ${
                        isEditingThisQuestion ? 'w-full' : ''
                      }`}
                    >
                      {isEditingThisQuestion ? (
                        <div className="w-full rounded-2xl rounded-br-xs border border-[#7eb093] bg-[#e3f2e9] p-3 shadow-2xs">
                          <textarea
                            autoFocus
                            rows={3}
                            value={editingMessageText}
                            onChange={(e) => setEditingMessageText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                void handleSubmitEditedQuestion(msg.id);
                              } else if (e.key === 'Escape') {
                                handleCancelEditQuestion();
                              }
                            }}
                            aria-label="Sunting soalan anda"
                            className="w-full resize-y rounded-xl border border-[#b4d6c2] bg-white px-3 py-2 text-[14px] leading-relaxed font-medium text-[#132e20] focus:border-[#3c7a5a] focus:outline-hidden"
                          />
                          <div className="mt-2 flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={handleCancelEditQuestion}
                              className="rounded-lg border border-[#b8d8c5] bg-white px-3 py-1 text-xs font-semibold text-[#335a45] transition hover:bg-[#eef7f2]"
                            >
                              Batal
                            </button>
                            <button
                              type="button"
                              disabled={!editingMessageText.trim() || isStreaming}
                              onClick={() => void handleSubmitEditedQuestion(msg.id)}
                              className="rounded-lg bg-[#3c7a5a] px-3 py-1 text-xs font-bold text-white transition hover:bg-[#2f6549] disabled:opacity-45"
                            >
                              Simpan &amp; Tanya
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl rounded-br-xs border border-[#b4d6c2] bg-[#cde5d6] px-4 py-3 text-[15px] leading-relaxed font-medium whitespace-pre-wrap text-[#132e20] shadow-2xs">
                          {msg.content}
                        </div>
                      )}

                      {hasContent && !isEditingThisQuestion && (
                        <div className="flex items-center gap-1.5">
                          {copyButton}
                          <button
                            type="button"
                            onClick={() => handleStartEditQuestion(msg.id, msg.content)}
                            disabled={isStreaming}
                            aria-label="Sunting soalan"
                            title="Sunting soalan"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#cbe2d4] bg-[#eef7f1] text-[#35664c] transition hover:bg-[#dfeee5] hover:text-[#183627] disabled:opacity-45"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-full rounded-2xl border border-[#c7e0d0] bg-[#f7fbf8] p-4 shadow-xs">
                      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#e3f0e8] pb-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e3f1e8] text-[#1c4d35]">
                            {renderModeIcon(msg.mode, 'h-3.5 w-3.5')}
                          </span>
                          <span className="text-xs font-bold text-[#183627]">
                            TautHadisAi
                          </span>
                        </div>
                        <span
                          className={
                            msg.mode === 'OFFLINE' || msg.content.includes('[Mod Offline')
                              ? 'rounded-full bg-[#f8e6e6] px-2.5 py-0.5 text-[11px] font-bold text-[#800000]'
                              : 'rounded-full bg-[#e5f2ea] px-2.5 py-0.5 text-[11px] font-semibold text-[#23533b]'
                          }
                        >
                          {msg.mode === 'OFFLINE' || msg.content.includes('[Mod Offline')
                            ? 'Mod Offline · Taut Hadis Offline'
                            : getModeMeta(msg.mode).label}
                        </span>
                      </div>

                      {msg.content ? (
                        <FormattedChatText content={msg.content} />
                      ) : (
                        <div className="flex items-center gap-2 py-2 text-xs font-medium text-[#4a745e]">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sedang merujuk kitab &amp; menyusun jawapan...</span>
                        </div>
                      )}

                      {msg.isStreaming && msg.content && (
                        <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#4a745e]">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Menjana jawapan...</span>
                        </div>
                      )}

                      {hasContent && (
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center justify-start gap-1.5">
                            {copyButton}
                            <div className="relative" data-share-menu="true">
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenShareMenuMsgId((prev) =>
                                    prev === msg.id ? null : msg.id
                                  )
                                }
                                aria-label="Kongsi jawapan"
                                aria-expanded={isShareOpen}
                                title="Kongsi jawapan"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#cbe2d4] bg-[#eef7f1] text-[#35664c] transition hover:bg-[#dfeee5] hover:text-[#183627]"
                              >
                                <Share2 className="h-3.5 w-3.5" />
                              </button>

                              {isShareOpen && (
                                <div className="absolute bottom-full left-0 z-30 mb-1.5 w-44 rounded-xl border border-[#c3dfd0] bg-white p-1.5 shadow-lg">
                                  <div className="px-2 py-1 text-[10px] font-bold tracking-wide text-[#5a7d6a] uppercase">
                                    Kongsi Ke
                                  </div>
                                  <a
                                    href={`https://wa.me/?text=${encodeURIComponent(plainShareText)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setOpenShareMenuMsgId(null)}
                                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#183627] transition hover:bg-[#edf6f0]"
                                  >
                                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#dcf5e4] text-[11px] font-bold text-[#147a3d]">
                                      W
                                    </span>
                                    <span>WhatsApp</span>
                                  </a>
                                  <a
                                    href={`https://x.com/intent/tweet?text=${encodeURIComponent(xShareText)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setOpenShareMenuMsgId(null)}
                                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#183627] transition hover:bg-[#edf6f0]"
                                  >
                                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#eceff1] text-[11px] font-bold text-[#14171a]">
                                      𝕏
                                    </span>
                                    <span>X.com</span>
                                  </a>
                                  <a
                                    href={`https://www.threads.net/intent/post?text=${encodeURIComponent(threadsShareText)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setOpenShareMenuMsgId(null)}
                                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#183627] transition hover:bg-[#edf6f0]"
                                  >
                                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#f1f3f5] text-[11px] font-bold text-[#18181b]">
                                      @
                                    </span>
                                    <span>Threads</span>
                                  </a>
                                </div>
                              )}
                            </div>
                          </div>

                          {(msg.mode === 'OFFLINE' || msg.content.includes('[Mod Offline')) &&
                            onNavigate && (
                              <button
                                type="button"
                                onClick={() => onNavigate('carian')}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8b4b4] bg-[#fdf2f2] px-2.5 py-1 text-xs font-bold text-[#800000] transition hover:bg-[#f8e3e3]"
                              >
                                <Search className="h-3.5 w-3.5 shrink-0" />
                                <span>Cari Semua</span>
                              </button>
                            )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>
        )}
      </main>

      {/* Bottom Controls: Mode Selector Popup Card + Pill Buttons + Auto-Expanding "Soal Taut Hadis" Input */}
      <div className="mx-auto w-full max-w-3xl shrink-0 px-4 pt-1 pb-4 sm:px-6">
        <div ref={modeCardRef} className="relative">
          {/* Popup Card Pilihan Mod (Muncul di atas butang mod kiri apabila ditekan) */}
          {isModeMenuOpen && (
            <div className="mb-3 w-full rounded-[28px] border border-[#d8e9de] bg-white p-4 shadow-xl sm:max-w-md">
              {/* Header Kad: Taut Hadis - Agama Dirujuk Kitab */}
              <div className="flex items-center gap-3 border-b border-[#edf5f0] pb-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e7f3ec] text-[#1c4d35]">
                  <Gem className="h-5 w-5 stroke-[2]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#143323]">Taut Hadis</h3>
                  <p className="text-xs text-[#618270]">Agama Dirujuk Kitab</p>
                </div>
              </div>

              {/* Pilihan Mod dalam Kad */}
              <div className="mt-2.5 space-y-1">
                {MODE_OPTIONS.map((opt) => {
                  const isSelected = selectedMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setIsModeMenuOpen(false);
                        if (opt.id === 'CARI_SEMUA') {
                          onNavigate?.('carian');
                          return;
                        }
                        setSelectedMode(opt.id);
                      }}
                      className={`flex w-full items-center gap-3.5 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'bg-[#e6f3eb] text-[#123322]'
                          : 'hover:bg-[#f2f8f4]'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                          isSelected
                            ? 'bg-[#d1e9db] text-[#15422b]'
                            : 'bg-[#eef6f1] text-[#285940]'
                        }`}
                      >
                        {renderModeIcon(opt.id, 'h-5 w-5')}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-[15px] ${
                            isSelected
                              ? 'font-bold text-[#123322]'
                              : 'font-semibold text-[#143323]'
                          }`}
                        >
                          {opt.label}
                        </div>
                        <div className="truncate text-xs text-[#648473]">
                          {opt.subtitle}
                        </div>
                      </div>
                      {isSelected && (
                        <Check className="h-5 w-5 shrink-0 text-[#1b5236]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Baris Butang Pilihan Mod (Kiri) & Butang Soalan Baru (Sebelah Kanan) */}
          <div className="mb-2.5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsModeMenuOpen((v) => !v)}
              aria-expanded={isModeMenuOpen}
              className="flex min-w-[165px] flex-1 items-center justify-between gap-2.5 rounded-full border border-[#8ab89e] bg-white px-4 py-2.5 text-sm font-semibold text-[#143323] shadow-2xs transition hover:bg-[#f7fbf8] sm:max-w-[240px]"
            >
              <span className="flex items-center gap-2 truncate">
                <span className="text-[#1e5339]">
                  {renderModeIcon(selectedMode, 'h-4 w-4')}
                </span>
                <span className="truncate">{currentModeMeta.label}</span>
              </span>
              {isModeMenuOpen ? (
                <ChevronUp className="h-4 w-4 shrink-0 text-[#3c6952]" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0 text-[#3c6952]" />
              )}
            </button>

            <button
              type="button"
              onClick={handleStartNewConversation}
              className="flex min-w-[155px] flex-1 items-center justify-center gap-2 rounded-full border border-[#9dc3ae] bg-[#c0decb] px-4 py-2.5 text-sm font-semibold text-[#143323] shadow-2xs transition hover:bg-[#b1d5bf] sm:max-w-[220px]"
            >
              <MessageSquare className="h-4 w-4 shrink-0 text-[#1b4730]" />
              <span>Soalan Baru</span>
            </button>
          </div>
        </div>

        {/* Kontena Input Berbilang Baris "Soal Taut Hadis" (Auto-Expand ke atas hingga max-height 200px, Enter = \n) */}
        <div className="flex items-end gap-3 rounded-[28px] border border-[#b2d6c0] bg-[#c5e0ce]/90 px-5 py-3 shadow-xs transition focus-within:border-[#6ca485] focus-within:bg-[#cbe5d4]">
          <textarea
            ref={textareaRef}
            rows={1}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Soal Taut Hadis"
            aria-label="Soal Taut Hadis"
            className="max-h-[200px] min-h-[28px] flex-1 resize-none bg-transparent text-[16px] leading-7 text-[#143323] placeholder-[#4e735f] focus:outline-hidden"
          />

          <button
            type="button"
            onClick={() => void handleSendQuestion()}
            disabled={isStreaming || !inputText.trim()}
            aria-label="Hantar soalan"
            title="Hantar soalan"
            className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#48705b] transition hover:bg-[#b2d4be] hover:text-[#143323] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isStreaming ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5 stroke-[1.9]" />
            )}
          </button>
        </div>
      </div>

      {/* Slide-Over Drawer: Sejarah Perbualan (Atas Kanan) */}
      {isHistoryOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-[1px]">
          <div className="flex h-full w-full max-w-md flex-col bg-[#f5faf6] text-[#143323] shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#d7e8dd] px-4 py-3.5">
              <div className="flex items-start gap-2.5">
                <History className="mt-1 h-5 w-5 shrink-0 text-[#1d4c35]" />
                <div>
                  <h2 className="text-[17px] font-bold text-[#143323]">
                    Sejarah Perbualan
                  </h2>
                  <p className="text-xs text-[#597a68]">
                    Simpanan automatik kekal 30 hari
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={savedSessionsList.length === 0}
                  onClick={() => {
                    if (selectedHistoryIds.size > 0) {
                      void handleDeleteSessions(Array.from(selectedHistoryIds));
                    } else if (savedSessionsList.length > 0) {
                      void handleDeleteSessions(
                        savedSessionsList.map((s) => s.session_id)
                      );
                    }
                  }}
                  aria-label="Padam sejarah perbualan"
                  className="flex items-center gap-1.5 rounded-xl bg-[#f5e1df] px-3 py-1.5 text-xs font-bold text-[#6e2923] transition hover:bg-[#eed1ce] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Trash2 className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {selectedHistoryIds.size > 0
                      ? `Padam (${selectedHistoryIds.size})`
                      : 'Padam'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsHistoryOpen(false);
                    setOpenSessionMenuId(null);
                    setRenamingSessionId(null);
                  }}
                  aria-label="Tutup Sejarah Perbualan"
                  className="rounded-lg p-1.5 text-[#375c48] transition hover:bg-[#e2efe7]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Senarai Sesi Perbualan (Sokong Checkbox & Tukar Nama) */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {savedSessionsList.length === 0 ? (
                <div className="rounded-2xl border border-[#d6e8dc] bg-white/80 p-6 text-center text-sm text-[#5c7e6b]">
                  Tiada sejarah perbualan tersimpan lagi. Mulakan soalan pada ruang{' '}
                  <strong>Soal Taut Hadis</strong>.
                </div>
              ) : (
                savedSessionsList.map((sess) => {
                  const isChecked = selectedHistoryIds.has(sess.session_id);
                  const isMenuOpen = openSessionMenuId === sess.session_id;
                  const isRenaming = renamingSessionId === sess.session_id;
                  const lastAssistantMsg =
                    [...sess.messages].reverse().find((m) => m.role === 'assistant')
                      ?.content || '';
                  const cleanPreview = lastAssistantMsg
                    .replace(/\*\*/g, '')
                    .replace(/\s+/g, ' ')
                    .trim()
                    .slice(0, 95);
                  const turnCount = sess.messages.length;

                  return (
                    <div
                      key={sess.session_id}
                      className={`relative rounded-2xl ${isMenuOpen ? 'z-20' : ''}`}
                    >
                      {/* Kad Sesi */}
                      <div
                        className={`relative rounded-2xl border ${
                          sess.session_id === activeSessionId
                            ? 'border-[#3c7a5a] bg-[#eaf4ee]'
                            : 'border-[#bdd9c7] bg-[#eff7f2] hover:border-[#7eb093]'
                        } p-3.5`}
                      >
                        <div className="flex items-start gap-2.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedHistoryIds((prev) => {
                                const next = new Set(prev);
                                if (next.has(sess.session_id)) {
                                  next.delete(sess.session_id);
                                } else {
                                  next.add(sess.session_id);
                                }
                                return next;
                              });
                            }}
                            aria-label="Pilih sesi untuk dipadam"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                              isChecked
                                ? 'border-[#3a7c59] bg-[#3a7c59] text-white'
                                : 'border-[#8cb59d] bg-white'
                            }`}
                          >
                            {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                          </button>

                          {isRenaming ? (
                            <div
                              className="min-w-0 flex-1 space-y-2"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="text"
                                autoFocus
                                maxLength={80}
                                value={renameInputText}
                                onChange={(e) => setRenameInputText(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleRenameSession(sess.session_id, renameInputText);
                                  } else if (e.key === 'Escape') {
                                    setRenamingSessionId(null);
                                    setRenameInputText('');
                                  }
                                }}
                                aria-label="Nama baharu perbualan"
                                className="w-full rounded-xl border border-[#7eb093] bg-white px-3 py-1.5 text-sm font-semibold text-[#143323] focus:border-[#3c7a5a] focus:outline-hidden"
                              />
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRenamingSessionId(null);
                                    setRenameInputText('');
                                  }}
                                  className="rounded-lg border border-[#b8d8c5] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#335a45] transition hover:bg-[#eef7f2]"
                                >
                                  Batal
                                </button>
                                <button
                                  type="button"
                                  disabled={!renameInputText.trim()}
                                  onClick={() =>
                                    handleRenameSession(sess.session_id, renameInputText)
                                  }
                                  className="rounded-lg bg-[#3c7a5a] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#2f6549] disabled:opacity-45"
                                >
                                  Simpan
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setActiveSessionId(sess.session_id);
                                setSelectedMode(sess.mode);
                                setEditingMessageId(null);
                                setEditingMessageText('');
                                setOpenShareMenuMsgId(null);
                                setOpenSessionMenuId(null);
                                setIsHistoryOpen(false);
                              }}
                              className="min-w-0 flex-1 text-left"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate text-[15px] font-bold text-[#143323]">
                                  {sess.title}
                                </span>
                                <span className="shrink-0 rounded-full bg-[#dceee3] px-2.5 py-0.5 text-[11px] font-semibold text-[#1e4c35]">
                                  {getModeMeta(sess.mode).label}
                                </span>
                              </div>

                              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4b6e5b]">
                                {cleanPreview || '(Tiada jawapan lagi)'}
                              </p>

                              <div className="mt-2 flex items-center justify-between text-[11px] text-[#587b68]">
                                <span>
                                  {formatRelativeTime(sess.updatedAt)} · {turnCount} giliran
                                </span>
                                <span className="font-semibold text-[#23523a]">
                                  Kekal 30 hari
                                </span>
                              </div>
                            </button>
                          )}

                          {/* Button Dot Tiga Menegak di Sebelah Kanan Setiap Tab Perbualan */}
                          <div className="relative shrink-0" data-session-menu="true">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenSessionMenuId((prev) =>
                                  prev === sess.session_id ? null : sess.session_id
                                );
                              }}
                              aria-label="Pilihan perbualan"
                              aria-expanded={isMenuOpen}
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-[#355c47] transition hover:bg-[#d8ebdf] hover:text-[#143323]"
                            >
                              <MoreVertical className="h-4 w-4" />
                            </button>

                            {isMenuOpen && (
                              <div className="absolute top-8 right-0 z-30 min-w-[145px] rounded-xl border border-[#b7d9c4] bg-white p-1.5 shadow-lg">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenSessionMenuId(null);
                                    setRenamingSessionId(sess.session_id);
                                    setRenameInputText(sess.title);
                                  }}
                                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold text-[#143323] transition hover:bg-[#eaf4ee]"
                                >
                                  <Pencil className="h-3.5 w-3.5 text-[#2d6649]" />
                                  <span>Tukar Nama</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Drawer: Pengurusan Kunci API DeepSeek & Kitar Semula (90 Hari) */}
            <div className="grid grid-cols-2 gap-2.5 border-t border-[#d7e8dd] bg-[#eff7f2] p-3.5">
              <button
                type="button"
                onClick={() => setIsManageApiKeyOpen(true)}
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#b9d6c4] bg-white px-3 py-2.5 text-xs font-bold text-[#143323] shadow-2xs transition hover:bg-[#f2f8f4]"
              >
                <KeyRound className="h-4 w-4 shrink-0 text-[#265c40]" />
                <span>Kunci API DeepSeek</span>
              </button>

              <button
                type="button"
                onClick={() => setIsRecycleBinOpen(true)}
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#b9d6c4] bg-white px-3 py-2.5 text-xs font-bold text-[#143323] shadow-2xs transition hover:bg-[#f2f8f4]"
              >
                <RotateCcw className="h-4 w-4 shrink-0 text-[#265c40]" />
                <span>
                  {recycledSessions.length > 0
                    ? `Kitar Semula (${recycledSessions.length})`
                    : 'Kitar Semula'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dialog Kitar Semula (Simpanan 90 Hari Sebelum Padam Kekal) */}
      {isRecycleBinOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="recycle-bin-dialog-title"
          onClick={() => setIsRecycleBinOpen(false)}
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-md flex-col rounded-3xl border border-[#b7d9c4] bg-[#fafdfb] p-5 text-[#143323] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2 border-b border-[#e1efe6] pb-3.5">
              <div className="flex items-start gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#dff1e6] text-[#1f563a]">
                  <RotateCcw className="h-4 w-4" />
                </div>
                <div>
                  <h2
                    id="recycle-bin-dialog-title"
                    className="text-sm font-bold text-[#143323]"
                  >
                    Kitar Semula
                  </h2>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#557966]">
                    Sejarah perbualan yang dipadam disimpan selama 90 hari sebelum dipadam selamanya dan tidak dapat diselamatkan lagi.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsRecycleBinOpen(false)}
                aria-label="Tutup Kitar Semula"
                className="rounded-lg p-1 text-[#4c725e] transition hover:bg-[#e7f2ec] hover:text-[#143323]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3.5 flex-1 space-y-2.5 overflow-y-auto pr-0.5">
              {recycledSessions.length === 0 ? (
                <div className="rounded-2xl border border-[#d6e8dc] bg-white px-4 py-6 text-center text-xs text-[#5a7d6a]">
                  Tiada sejarah perbualan dalam Kitar Semula.
                </div>
              ) : (
                recycledSessions.map((item) => {
                  const remainingDays = Math.max(
                    1,
                    Math.ceil(
                      (NINETY_DAYS_MS - (Date.now() - item.deletedAt)) / (24 * 60 * 60 * 1000)
                    )
                  );
                  const preview =
                    [...item.messages]
                      .reverse()
                      .find((m) => m.role === 'assistant')
                      ?.content.replace(/\*\*/g, '')
                      .replace(/\s+/g, ' ')
                      .trim()
                      .slice(0, 80) || '';

                  return (
                    <div
                      key={item.session_id}
                      className="rounded-2xl border border-[#cfe5d7] bg-white p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-bold text-[#143323]">
                          {item.title}
                        </span>
                        <span className="shrink-0 rounded-full bg-[#e6f3eb] px-2 py-0.5 text-[10px] font-semibold text-[#1f563a]">
                          {remainingDays} hari lagi
                        </span>
                      </div>
                      {preview && (
                        <p className="mt-1 line-clamp-2 text-[11px] text-[#557966]">
                          {preview}
                        </p>
                      )}
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-[10px] text-[#6b8c7a]">
                          Dipadam {formatRelativeTime(item.deletedAt)}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleRestoreRecycledSession(item.session_id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#b4d6c2] bg-[#eef7f2] px-2.5 py-1 text-[11px] font-semibold text-[#1b4d33] transition hover:bg-[#dceee3]"
                          >
                            <RotateCcw className="h-3 w-3" />
                            <span>Pulihkan</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#e1efe6] pt-3">
              <button
                type="button"
                onClick={() => setIsRecycleBinOpen(false)}
                className="rounded-xl border border-[#b8d8c5] bg-[#eef7f2] px-4 py-2 text-xs font-semibold text-[#1e4a33] transition hover:bg-[#dfeee5]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dialog Minimalist: Pengurusan Kunci API DeepSeek Tersimpan (Reset / Privasi) */}
      {isManageApiKeyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="manage-apikey-dialog-title"
          onClick={() => setIsManageApiKeyOpen(false)}
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#b7d9c4] bg-[#fafdfb] p-5 text-[#143323] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#dff1e6] text-[#1f563a]">
                  <KeyRound className="h-4 w-4" />
                </div>
                <h2
                  id="manage-apikey-dialog-title"
                  className="text-sm font-bold text-[#143323]"
                >
                  Kunci API AI ({userApiProvider === 'ilmu' ? 'ILMU AI' : userApiProvider === 'groq' ? 'Groq' : 'ILMU AI / DeepSeek'})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsManageApiKeyOpen(false)}
                aria-label="Tutup dialog kunci API"
                className="rounded-lg p-1 text-[#4c725e] transition hover:bg-[#e7f2ec] hover:text-[#143323]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl border border-[#cfe5d7] bg-white px-3.5 py-3">
              {userApiKey ? (
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="block text-[11px] font-medium text-[#5a7d6a]">
                      Kunci tersimpan
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#143323]">
                      {userApiKey.length > 8
                        ? `${userApiKey.slice(0, 4)}••••••${userApiKey.slice(-4)}`
                        : '••••••••'}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#dff1e6] px-2.5 py-0.5 text-[10px] font-bold text-[#1f563a]">
                    Aktif
                  </span>
                </div>
              ) : (
                <p className="text-xs text-[#5a7d6a]">
                  Tiada kunci API tersimpan pada peranti ini.
                </p>
              )}
            </div>

            <p className="mt-2.5 text-[11px] leading-relaxed text-[#5a7d6a]">
              Padam kunci API untuk tujuan tetapan semula atau privasi.
            </p>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsManageApiKeyOpen(false)}
                className="rounded-xl border border-[#b8d8c5] bg-[#eef7f2] px-3.5 py-2 text-xs font-semibold text-[#1e4a33] transition hover:bg-[#dfeee5]"
              >
                Tutup
              </button>
              {userApiKey && (
                <button
                  type="button"
                  onClick={handleDeleteSavedApiKey}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#c94a44] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#b23d37]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Padam Kunci</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Wajib Dipilih: Dialog Pilihan Memasukkan API DeepSeek Sendiri apabila hasil memulangkan "Offline" */}
      {apiKeyDialogStage === 'prompt' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="deepseek-apikey-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
        >
          <div className="relative w-full max-w-md rounded-3xl border border-[#b7d9c4] bg-[#fafdfb] p-6 text-[#143323] shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#dff1e6] text-[#1f563a]">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <h2
                    id="deepseek-apikey-dialog-title"
                    className="text-base font-bold text-[#143323]"
                  >
                    Masukkan Kunci API ILMU AI / DeepSeek
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#486c59]">
                    Hasil carian telah memulangkan <strong>Offline</strong>. Sila masukkan kunci API ILMU AI (<span className="font-mono">ilmu-mini-v3.3</span>) atau DeepSeek anda untuk meneruskan dalam mod dalam talian, atau pilih &ldquo;Saya Tiada Kunci&rdquo;.
                  </p>
                </div>
              </div>

              <a
                href="https://console.groq.com/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#8ab89e] bg-[#e6f3eb] px-3 py-1.5 text-xs font-bold text-[#184830] shadow-2xs transition hover:bg-[#d5eadc]"
              >
                <span>Percuma</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-4 space-y-2">
              <label
                htmlFor="user-deepseek-api-key"
                className="block text-xs font-semibold text-[#1e4a33]"
              >
                API Key (ILMU AI / DeepSeek)
              </label>
              <div className="relative">
                <input
                  id="user-deepseek-api-key"
                  type={showApiKey ? 'text' : 'password'}
                  value={apiKeyInput}
                  onChange={(e) => {
                    setApiKeyInput(e.target.value);
                    if (apiKeyError) setApiKeyError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isVerifyingApiKey) {
                      e.preventDefault();
                      void handleVerifyAndContinueApiKey();
                    }
                  }}
                  placeholder="sk-..."
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full rounded-xl border border-[#b4d6c2] bg-white py-2.5 pr-10 pl-3.5 text-sm text-[#143323] placeholder-[#7a9c8a] focus:border-[#4e8f6c] focus:outline-hidden"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey((v) => !v)}
                  aria-label={showApiKey ? 'Sembunyikan kunci API' : 'Papar kunci API'}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1 text-[#567c68] hover:bg-[#eef7f2] hover:text-[#143323]"
                >
                  {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {apiKeyError && (
                <div className="flex items-start gap-2 rounded-xl border border-[#ecc4c0] bg-[#fdf2f1] px-3 py-2 text-xs font-medium text-[#8a2d25]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{apiKeyError}</span>
                </div>
              )}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleSelectNoApiKey}
                disabled={isVerifyingApiKey}
                className="rounded-xl border border-[#b8d8c5] bg-[#eef7f2] px-4 py-2.5 text-xs font-bold text-[#1e4a33] transition hover:bg-[#dfeee5] disabled:opacity-50"
              >
                Saya Tiada Kunci
              </button>
              <button
                type="button"
                onClick={() => void handleVerifyAndContinueApiKey()}
                disabled={isVerifyingApiKey}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3d7c5b] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#31684b] disabled:opacity-60"
              >
                {isVerifyingApiKey && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{isVerifyingApiKey ? 'Mengesahkan...' : 'Teruskan'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Text Box selepas memilih "Saya Tiada Kunci" */}
      {apiKeyDialogStage === 'no-key-notice' && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="tauthadis-no-key-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-sm rounded-3xl border border-[#b7d9c4] bg-[#fafdfb] p-6 text-center text-[#143323] shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f7ecda] text-[#8a5d1c]">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <p
              id="tauthadis-no-key-notice-title"
              className="mt-4 text-sm font-bold leading-relaxed text-[#143323]"
            >
              TautHadisAi tidak berfungsi. Gunakan mod offline
            </p>
            <button
              type="button"
              onClick={handleCloseNoKeyNotice}
              className="mt-5 w-full rounded-xl bg-[#3d7c5b] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#31684b]"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
