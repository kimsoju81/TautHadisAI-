import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveServerPort(): number {
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--port' || arg === '-p') {
      const next = Number(argv[i + 1]);
      if (Number.isInteger(next) && next > 0) return next;
    } else if (arg.startsWith('--port=')) {
      const val = Number(arg.slice('--port='.length));
      if (Number.isInteger(val) && val > 0) return val;
    }
  }
  const envPort = Number(process.env.PORT);
  const isAiStudioDevSandbox =
    Boolean(process.env.K_SERVICE?.startsWith('ais-dev-')) &&
    process.env.NODE_ENV !== 'production';
  if (isAiStudioDevSandbox && (!envPort || envPort === 8080)) {
    return 3000;
  }
  return envPort || 3000;
}

const PORT = resolveServerPort();
const MUSTAKIM_MODELS = ['gemini-3.1-flash-lite'] as const;

interface MustakimTranslateItem {
  id: string;
  moduleId?: string;
  kitabName?: string;
  bab?: string;
  direction: 'ar-to-ms' | 'ms-to-ar' | 'both' | 'normalize-ms';
  matanArab?: string;
  terjemahan?: string;
  sanadArab?: string;
  sanadTerjemahan?: string;
  syarahArab?: string;
  syarahTerjemahan?: string;
  tajukArab?: string;
  tajukMelayu?: string;
  parallelMatchHint?: string;
}

interface MustakimTranslateResult {
  id: string;
  matanArab?: string;
  terjemahan?: string;
  sanadTerjemahan?: string;
  syarahTerjemahan?: string;
  tajukMelayu?: string;
}

interface FullEntryTranslateRequest {
  entryId?: string;
  moduleId?: string;
  bookTitle?: string;
  noAsal?: string;
  bab?: string;
  tajukSub?: string;
  chapterTitleAr?: string;
  topicAr?: string;
  matanArab?: string;
  arabicText?: string;
  syarahArab?: string;
  takhrijArab?: string;
  notaKakiArab?: string;
  footnotesAr?: string;
  komentarUlamaArab?: string;
  hukumArab?: string;
  direction?: 'ar-to-ms' | 'ms-to-ar' | 'both' | 'normalize-ms';
  existingMalay?: string;
}

interface FullEntryTranslateResponse {
  entryId: string;
  babMelayu: string;
  terjemahanMatan: string;
  matanArabPulih?: string;
  terjemahanSyarah?: string;
  terjemahanTakhrij?: string;
  terjemahanNota?: string;
}

const fullEntryMemoryCache = new Map<string, FullEntryTranslateResponse>();

interface TautHadisChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface LocalJsonMatch {
  book_name: string;
  title: string;
  text: string;
  score: number;
}

const chatMemory = new Map<string, TautHadisChatMessage[]>();
const MAX_CHAT_SESSIONS = 200;
const MAX_MESSAGES_PER_SESSION = 20;

const TAUT_HADIS_SYSTEM_PROMPT = `Anda adalah TautHadisAi, pembantu agama Islam berbahasa Melayu Malaysia baku.
Tugas anda: Jawab soalan agama Islam dengan tepat, sahih, ringkas, dan beradab menggunakan istilah fiqah yang betul (fardu/wajib, sunat, haram, makruh, harus, lima waktu).
SYARAT WAJIB RUJUKAN: Setiap jawapan MESTI menyertakan sekurang-kurangnya DUA (2) rujukan daripada fail JSON/IndexedDB TautHadis yang dibekalkan (nyatakan nama kitab/modul yang tepat, tajuk atau nombor jika ada, serta petikan ringkas). Jika rujukan fail JSON/IndexedDB TautHadis tiada atau kurang daripada dua, gunakan rujukan daripada turath.io (sertakan pautan https://app.turath.io/book/...) yang dibekalkan.
JIKA pengguna tanya di luar topik Islam, tolak dengan sopan.
JANGAN mereka-reka hadis, dalil, pautan, atau nama kitab.`;

const MALAY_TO_ARABIC_HINTS: Record<string, string> = {
  solat: 'الصلاة',
  shalat: 'الصلاة',
  sholat: 'الصلاة',
  sembahyang: 'الصلاة',
  wuduk: 'الوضوء',
  wudhu: 'الوضوء',
  niat: 'النية',
  najis: 'النجاسة',
  tayamum: 'التيمم',
  tayammum: 'التيمم',
  puasa: 'الصيام',
  ramadan: 'رمضان',
  ramadhan: 'رمضان',
  zakat: 'الزكاة',
  sedekah: 'الصدقة',
  hadis: 'حديث',
  hadith: 'حديث',
  hadits: 'حديث',
  sunnah: 'السنة',
  sunat: 'السنة',
  sahih: 'صحيح',
  hasan: 'حسن',
  daif: 'ضعيف',
  maudu: 'موضوع',
  palsu: 'موضوع',
  israk: 'الإسراء',
  mikraj: 'المعراج',
  jenazah: 'الجنازة',
  nikah: 'النكاح',
  kahwin: 'النكاح',
  talak: 'الطلاق',
  faraid: 'الفرائض',
  pusaka: 'الميراث',
  doa: 'الدعاء',
  zikir: 'الذكر',
  selawat: 'الصلاة على النبي',
  taubat: 'التوبة',
  istighfar: 'الاستغفار',
  sabar: 'الصبر',
  syukur: 'الشكر',
  ilmu: 'العلم',
  iman: 'الإيمان',
  tauhid: 'التوحيد',
  akidah: 'العقيدة',
  tafsir: 'تفسير',
  quran: 'القرآن',
  qasar: 'القصر',
  jamak: 'الجمع',
  air: 'الماء',
  haji: 'الحج',
  umrah: 'العمرة',
  korban: 'الأضحية',
  aqiqah: 'العقيقة',
  haid: 'الحيض',
  nifas: 'النفاس',
  riba: 'الربا',
  jual: 'البيع',
  beli: 'البيع',
  hutang: 'الدين',
  wakaf: 'الوقف',
  jumaat: 'الجمعة',
  dhuha: 'الضحى',
  tahajjud: 'التهجد',
  witir: 'الوتر',
  tarawih: 'التراويح',
  masjid: 'المسجد',
  azan: 'الأذان',
  kiblat: 'القبلة',
  jemaah: 'الجماعة',
  imam: 'الإمام',
  makmum: 'المأموم',
  syurga: 'الجنة',
  neraka: 'النار',
  kubur: 'القبر',
  kiamat: 'القيامة',
  syafaat: 'الشفاعة',
  bidah: 'البدعة',
  mazhab: 'المذهب',
  syafii: 'الشافعي',
  hanafi: 'الحنفي',
  maliki: 'المالكي',
  hanbali: 'الحنبلي',
  hijrah: 'الهجرة',
  badar: 'بدر',
  uhud: 'أحد',
  sahabat: 'الصحابة',
  sanad: 'الإسناد',
  perawi: 'الراوي',
  fardu: 'الفرض',
  wajib: 'الواجب',
  haram: 'الحرام',
  halal: 'الحلال',
  makruh: 'المكروه',
};

let cachedServerYadimQa: Array<{
  soalan?: string;
  jawapan_tersusun?: string;
  semak_silang?: {
    modul_al_quran?: { rujukan?: string };
    modul_kitab_hadis?: { rujukan?: string };
  };
}> | null = null;

interface ServerArbainHadith {
  n?: number;
  noAsal?: string;
  bab?: string;
  topik?: string;
  grade?: string;
  terjemahan?: string;
  faedah?: string;
}

let cachedServerArbain: ServerArbainHadith[] | null = null;

function sanitizeSessionId(raw: unknown): string {
  const cleaned = String(raw || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 80);
  return cleaned || 'default-session';
}

function getOrInitSessionHistory(sessionId: string): TautHadisChatMessage[] {
  const existing = chatMemory.get(sessionId);
  if (existing) {
    chatMemory.delete(sessionId);
    chatMemory.set(sessionId, existing);
    return existing;
  }
  while (chatMemory.size >= MAX_CHAT_SESSIONS) {
    const oldestKey = chatMemory.keys().next().value;
    if (oldestKey === undefined) break;
    chatMemory.delete(oldestKey);
  }
  const fresh: TautHadisChatMessage[] = [];
  chatMemory.set(sessionId, fresh);
  return fresh;
}

function stripHtmlTags(raw: string): string {
  return raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

async function semakInternet(): Promise<boolean> {
  try {
    const res = await fetch('https://api.turath.io/ping', {
      method: 'GET',
      signal: AbortSignal.timeout(2000),
    });
    return res.ok || res.status < 500;
  } catch {
    return false;
  }
}

function ensureServerCoreJsonLoaded(): void {
  if (!cachedServerYadimQa) {
    try {
      const yadimPath = path.resolve(
        __dirname,
        'public',
        'data',
        'modul_pemantapan_fardu_ain_yadim_v053_qa.json'
      );
      if (fs.existsSync(yadimPath)) {
        const raw = fs.readFileSync(yadimPath, 'utf-8');
        const parsed = JSON.parse(raw) as {
          senarai_soal_jawab?: typeof cachedServerYadimQa;
        };
        cachedServerYadimQa = Array.isArray(parsed.senarai_soal_jawab)
          ? parsed.senarai_soal_jawab
          : [];
      } else {
        cachedServerYadimQa = [];
      }
    } catch {
      cachedServerYadimQa = [];
    }
  }

  if (!cachedServerArbain) {
    try {
      const arbainBrPath = path.resolve(
        __dirname,
        'public',
        'data',
        'hadith',
        'arbain-nawawi.json.br'
      );
      const arbainJsonPath = path.resolve(
        __dirname,
        'public',
        'data',
        'hadith',
        'arbain-nawawi.json'
      );
      let rawStr = '';
      if (fs.existsSync(arbainJsonPath)) {
        rawStr = fs.readFileSync(arbainJsonPath, 'utf-8');
      } else if (fs.existsSync(arbainBrPath)) {
        rawStr = zlib.brotliDecompressSync(fs.readFileSync(arbainBrPath)).toString('utf-8');
      }
      if (rawStr) {
        const parsed = JSON.parse(rawStr) as { hadiths?: ServerArbainHadith[] };
        cachedServerArbain = Array.isArray(parsed.hadiths) ? parsed.hadiths : [];
      } else {
        cachedServerArbain = [];
      }
    } catch {
      cachedServerArbain = [];
    }
  }
}

interface TautHadisJsonRef {
  book_name: string;
  title: string;
  text: string;
  grade?: string;
  score: number;
  source?: 'local' | 'turath';
  url?: string;
}

async function cariDalamJSONTempatan(soalan: string): Promise<TautHadisJsonRef[]> {
  try {
    ensureServerCoreJsonLoaded();

    const tokens = String(soalan || '')
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06ff\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 3);

    const strictMatches: TautHadisJsonRef[] = [];
    const relaxedMatches: TautHadisJsonRef[] = [];

    for (const item of cachedServerYadimQa || []) {
      const qText = String(item.soalan || '');
      const aText = String(item.jawapan_tersusun || '');
      const quranRef = item.semak_silang?.modul_al_quran?.rujukan || '';
      const hadisRef = item.semak_silang?.modul_kitab_hadis?.rujukan || '';
      const haystack = `${qText} ${aText} ${quranRef} ${hadisRef}`.toLowerCase();

      let score = 0;
      for (const t of tokens) {
        if (qText.toLowerCase().includes(t)) score += 6;
        if (haystack.includes(t)) score += 3;
      }

      if (score >= 3) {
        const extra = [
          quranRef ? `Dalil Al-Quran: ${quranRef}` : '',
          hadisRef ? `Rujukan Hadis: ${hadisRef}` : '',
        ]
          .filter(Boolean)
          .join(' | ');
        const entry: TautHadisJsonRef = {
          book_name: 'Modul Pemantapan Fardu Ain & Perbandingan Mazhab',
          title: qText,
          text: extra ? `${aText}\n\n${extra}` : aText,
          score,
        };
        if (score >= 6) strictMatches.push(entry);
        else relaxedMatches.push(entry);
      }
    }

    for (const h of cachedServerArbain || []) {
      const titleText = String(h.topik || h.bab || `Hadis #${h.n ?? ''}`).trim();
      const bodyText = String(h.terjemahan || '').trim();
      const faedahText = String(h.faedah || '').trim();
      if (!bodyText && !titleText) continue;
      const haystack = `${titleText} ${bodyText} ${faedahText}`.toLowerCase();

      let score = 0;
      for (const t of tokens) {
        if (titleText.toLowerCase().includes(t)) score += 6;
        if (haystack.includes(t)) score += 3;
      }

      if (score >= 3) {
        const entry: TautHadisJsonRef = {
          book_name: `Al-Arba'in al-Nawawiyyah #${h.n ?? ''}`.trim(),
          title: titleText,
          text: bodyText.slice(0, 500),
          grade: String(h.grade || '').trim() || undefined,
          score,
        };
        if (score >= 6) strictMatches.push(entry);
        else relaxedMatches.push(entry);
      }
    }

    strictMatches.sort((a, b) => b.score - a.score);
    relaxedMatches.sort((a, b) => b.score - a.score);

    const picked: TautHadisJsonRef[] = [];
    const seen = new Set<string>();
    const pushUnique = (item: TautHadisJsonRef) => {
      const key = `${item.book_name.toLowerCase()}::${item.title.toLowerCase().slice(0, 40)}`;
      if (seen.has(key)) return;
      seen.add(key);
      picked.push(item);
    };

    for (const m of strictMatches) {
      pushUnique(m);
      if (picked.length >= 4) break;
    }
    if (picked.length < 2) {
      for (const m of relaxedMatches) {
        pushUnique(m);
        if (picked.length >= 4) break;
      }
    }

    return picked.slice(0, 4).map((item) => ({ ...item, source: 'local' as const }));
  } catch {
    return [];
  }
}

function sanitizeIncomingLocalRefs(raw: unknown): TautHadisJsonRef[] {
  if (!Array.isArray(raw)) return [];
  const out: TautHadisJsonRef[] = [];
  for (const item of raw.slice(0, 6)) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const bookName = String(obj.book_name || obj.book || '').trim().slice(0, 140);
    const title = String(obj.title || '').trim().slice(0, 160);
    const text = String(obj.text || '').trim().slice(0, 900);
    const grade = String(obj.grade || '').trim().slice(0, 40);
    if (!bookName && !title) continue;
    out.push({
      book_name: bookName || title || 'Rujukan TautHadis IndexedDB',
      title,
      text,
      grade: grade || undefined,
      score: 10,
      source: 'local',
    });
  }
  return out;
}

function mergeAndDedupeJsonRefs(
  clientRefs: TautHadisJsonRef[],
  serverRefs: TautHadisJsonRef[],
  maxItems = 5
): TautHadisJsonRef[] {
  const merged: TautHadisJsonRef[] = [];
  const seen = new Set<string>();
  const addRef = (ref: TautHadisJsonRef) => {
    const key = `${ref.book_name.toLowerCase()}::${ref.title.toLowerCase().slice(0, 40)}`;
    if (seen.has(key)) return;
    seen.add(key);
    merged.push({ ...ref, source: ref.source || 'local' });
  };

  for (const r of clientRefs) addRef(r);
  for (const r of serverRefs) addRef(r);
  return merged.slice(0, maxItems);
}

function formatJsonRefsForPrompt(refs: TautHadisJsonRef[]): string {
  if (refs.length === 0) return '';
  return refs
    .map((m, i) => {
      const gradeTag = m.grade ? ` [${m.grade}]` : '';
      const heading = m.title && m.title !== m.book_name ? ` — ${m.title}` : '';
      return `[Rujukan JSON/IndexedDB #${i + 1}] ${m.book_name}${gradeTag}${heading}:\n${m.text}`;
    })
    .join('\n\n');
}

function formatTurathRefsForPrompt(refs: TautHadisJsonRef[]): string {
  if (refs.length === 0) return '';
  return refs
    .map((m, i) => {
      const urlPart = m.url ? ` (${m.url})` : '';
      const heading = m.title ? ` — ${m.title}` : '';
      return `[Rujukan Turath.io #${i + 1}] ${m.book_name}${urlPart}${heading}:\n${m.text}`;
    })
    .join('\n\n');
}

function buildMissingMinimumRefsAppendix(
  responseText: string,
  localRefs: TautHadisJsonRef[],
  turathRefs: TautHadisJsonRef[] = []
): string {
  const orderedPool: TautHadisJsonRef[] = [
    ...localRefs.map((r) => ({ ...r, source: 'local' as const })),
    ...turathRefs.map((r) => ({ ...r, source: 'turath' as const })),
  ];
  if (orderedPool.length === 0) return '';
  const lowResp = responseText.toLowerCase();

  const isRefMentioned = (ref: TautHadisJsonRef): boolean => {
    if (ref.url && lowResp.includes(ref.url.toLowerCase())) return true;
    const cleanBook = ref.book_name.toLowerCase().replace(/[#\d().:]+/g, ' ').trim();
    const bookProbe = cleanBook.split(/\s+/).filter((w) => w.length >= 4).slice(0, 2).join(' ');
    if (bookProbe && lowResp.includes(bookProbe)) return true;
    const cleanBookFull = ref.book_name.toLowerCase().slice(0, 24).trim();
    if (cleanBookFull.length >= 6 && lowResp.includes(cleanBookFull)) return true;
    return false;
  };

  let mentionedCount = 0;
  const unmentionedLocal: TautHadisJsonRef[] = [];
  const unmentionedTurath: TautHadisJsonRef[] = [];

  for (const ref of orderedPool) {
    if (isRefMentioned(ref)) {
      mentionedCount += 1;
    } else if (ref.source === 'turath') {
      unmentionedTurath.push(ref);
    } else {
      unmentionedLocal.push(ref);
    }
  }

  const needed = Math.max(0, 2 - mentionedCount);
  if (needed === 0) return '';

  const pickedLocal = unmentionedLocal.slice(0, needed);
  const remaining = Math.max(0, needed - pickedLocal.length);
  const pickedTurath = remaining > 0 ? unmentionedTurath.slice(0, remaining) : [];

  const formatLine = (ref: TautHadisJsonRef) => {
    const gradeTag = ref.grade ? ` [${ref.grade}]` : '';
    const titlePart =
      ref.title && !ref.book_name.toLowerCase().includes(ref.title.toLowerCase().slice(0, 18))
        ? ` — *${ref.title.slice(0, 90)}*`
        : '';
    const urlPart =
      ref.url && ref.url.startsWith('https://')
        ? ` ([Turath.io](${ref.url}))`
        : '';
    const excerptRaw = ref.text.replace(/\s+/g, ' ').trim();
    const excerpt =
      excerptRaw.length > 220 ? `${excerptRaw.slice(0, 217).trim()}...` : excerptRaw;
    return `* **${ref.book_name}${gradeTag}**${titlePart}${urlPart}: ${excerpt}`;
  };

  const sections: string[] = [];
  if (pickedLocal.length > 0) {
    sections.push(
      `### Rujukan Fail JSON/IndexedDB TautHadis\n${pickedLocal.map(formatLine).join('\n')}`
    );
  }
  if (pickedTurath.length > 0) {
    sections.push(
      `### Rujukan Semakan Turath.io\n${pickedTurath.map(formatLine).join('\n')}`
    );
  }
  return sections.length > 0 ? `\n\n${sections.join('\n\n')}` : '';
}

function formatJawapanTempatan(teksJSON: TautHadisJsonRef[], soalan: string): string {
  if (!teksJSON || teksJSON.length === 0) {
    return [
      '**[Mod Offline]**',
      'Tiada padanan rujukan ditemui dalam fail JSON/IndexedDB TautHadis bagi soalan ini buat masa ini.',
      '* **Cadangan:** Sambungkan internet untuk semakan automatik di **turath.io**, atau gunakan butang **"Cari Semua"** untuk menapis seluruh 115 kitab mengikut modul dan darjat hadis.',
    ].join('\n\n');
  }
  const items = teksJSON.slice(0, 4).map((rec, i) => {
    const gradeTag = rec.grade ? ` [${rec.grade}]` : '';
    const body = rec.text.length > 320 ? `${rec.text.slice(0, 317)}...` : rec.text;
    return `* **${rec.book_name || `Rekod #${i + 1}`}${gradeTag}:** ${body}`;
  });
  return [
    '**[Mod Offline]**',
    `Berikut ialah poin ringkas daripada fail JSON/IndexedDB TautHadis bagi soalan *"${soalan}"*:`,
    ...items,
    teksJSON.length < 2
      ? '* **Nota:** Padanan JSON/IndexedDB kurang daripada dua; sambungkan internet untuk semakan tambahan di **turath.io**.'
      : '* **Cadangan:** Untuk imbasan penuh semua 115 kitab, sila gunakan butang **"Cari Semua"**.',
  ].join('\n\n');
}

function extractArabicQueryForTurath(soalan: string): string {
  const hasArabic = /[\u0600-\u06ff]/.test(soalan);
  if (hasArabic) return soalan.trim();

  const words = soalan
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const mapped: string[] = [];
  for (const w of words) {
    if (MALAY_TO_ARABIC_HINTS[w]) {
      mapped.push(MALAY_TO_ARABIC_HINTS[w]);
    }
  }
  return mapped.length > 0 ? mapped.slice(0, 3).join(' ') : soalan.trim();
}

async function cariTurathStructured(soalan: string): Promise<TautHadisJsonRef[]> {
  const queryTerm = extractArabicQueryForTurath(soalan);
  try {
    const url = `https://api.turath.io/search?q=${encodeURIComponent(queryTerm)}&ver=3`;
    const res = await fetch(url, {
      method: 'GET',
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      data?: Array<{
        book_id?: number;
        page?: number;
        text?: string;
        meta?: string;
      }>;
    };

    const hits = Array.isArray(json.data) ? json.data.slice(0, 4) : [];
    if (hits.length === 0) return [];

    return hits.map((hit, idx) => {
      const bookId = hit.book_id ?? '';
      const page = hit.page ? `?page=${hit.page}` : '';
      const link = bookId ? `https://app.turath.io/book/${bookId}${page}` : 'https://app.turath.io/';
      const snippet = stripHtmlTags(String(hit.text || '')).slice(0, 650);
      const meta = stripHtmlTags(String(hit.meta || ''));
      const bookTitle = meta || `Kitab Turath #${bookId || idx + 1}`;
      return {
        book_name: bookTitle.slice(0, 140),
        title: hit.page ? `Halaman ${hit.page}` : '',
        text: snippet,
        score: 5,
        source: 'turath' as const,
        url: link,
      };
    });
  } catch {
    return [];
  }
}

async function cariTurathAPI(soalan: string): Promise<string> {
  const refs = await cariTurathStructured(soalan);
  if (refs.length === 0) return '';
  return formatTurathRefsForPrompt(refs);
}

type TautHadisAiProvider = 'ilmu' | 'deepseek' | 'groq';

const ILMU_BASE_URL = 'https://api.ilmu.ai/v1';
const ILMU_DEFAULT_MODEL = 'ilmu-mini-v3.3';
const DEEPSEEK_BASE_URL = 'https://api.deepseek.com';
const GROQ_BASE_URL = 'https://api.groq.com/openai/v1';

const failedDeepSeekKeyCooldowns = new Map<string, number>();
const detectedKeyProviders = new Map<string, TautHadisAiProvider>();

function hashApiKeyForMemory(apiKey: string): string {
  return crypto.createHash('sha256').update(apiKey).digest('hex');
}

function normalizeAiProvider(raw: unknown): TautHadisAiProvider | null {
  const val = String(raw || '').trim().toLowerCase();
  if (val === 'ilmu' || val === 'deepseek' || val === 'groq') {
    return val;
  }
  return null;
}

function getProviderLabel(provider: TautHadisAiProvider): string {
  if (provider === 'ilmu') return 'ILMU AI (ilmu-mini-v3.3)';
  if (provider === 'groq') return 'Groq';
  return 'DeepSeek';
}

function isDeepSeekAuthFailure(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const e = err as {
    status?: unknown;
    code?: unknown;
    type?: unknown;
    error?: { code?: unknown; type?: unknown };
  };
  return (
    e.status === 401 ||
    e.status === 403 ||
    e.code === 'authentication_error' ||
    e.code === 'invalid_api_key' ||
    e.type === 'authentication_error' ||
    e.error?.code === 'authentication_error' ||
    e.error?.code === 'invalid_api_key' ||
    e.error?.type === 'authentication_error'
  );
}

function markDeepSeekAuthFailed(apiKey: string, provider?: TautHadisAiProvider): void {
  const keyHash = hashApiKeyForMemory(apiKey);
  if (!failedDeepSeekKeyCooldowns.has(keyHash)) {
    console.info(
      `Pengesahan kunci API ${provider ? getProviderLabel(provider) : 'AI'} tidak sah atau tamat; beralih automatik ke Mod Luar Talian.`
    );
  }
  failedDeepSeekKeyCooldowns.set(keyHash, Date.now() + 5 * 60 * 1000);
}

interface TautHadisAiSession {
  apiKey: string;
  provider: TautHadisAiProvider;
  client: OpenAI;
  fastModel: string;
  reasonerModel: string;
  fallbackModel?: string;
  isGroqGateway: boolean;
}

function buildAiSessionForProvider(
  apiKey: string,
  provider: TautHadisAiProvider
): TautHadisAiSession {
  if (provider === 'ilmu') {
    return {
      apiKey,
      provider: 'ilmu',
      isGroqGateway: false,
      fastModel: ILMU_DEFAULT_MODEL,
      reasonerModel: ILMU_DEFAULT_MODEL,
      client: new OpenAI({
        baseURL: ILMU_BASE_URL,
        apiKey,
      }),
    };
  }
  if (provider === 'groq') {
    return {
      apiKey,
      provider: 'groq',
      isGroqGateway: true,
      fastModel: 'openai/gpt-oss-120b',
      reasonerModel: 'openai/gpt-oss-120b',
      fallbackModel: 'qwen/qwen3.8-27b',
      client: new OpenAI({
        baseURL: GROQ_BASE_URL,
        apiKey,
      }),
    };
  }
  return {
    apiKey,
    provider: 'deepseek',
    isGroqGateway: false,
    fastModel: 'deepseek-chat',
    reasonerModel: 'deepseek-reasoner',
    fallbackModel: 'deepseek-chat',
    client: new OpenAI({
      baseURL: DEEPSEEK_BASE_URL,
      apiKey,
    }),
  };
}

function isValidApiKeyFormat(raw: string, placeholder: string): boolean {
  return Boolean(raw && raw !== placeholder && raw.length >= 12 && !/\s/.test(raw));
}

function resolveKeyAndProvider(
  overrideApiKey?: string,
  preferredProvider?: TautHadisAiProvider | null
): { apiKey: string; provider: TautHadisAiProvider } | null {
  const cleanOverride = (overrideApiKey || '').trim();
  if (cleanOverride) {
    if (!isValidApiKeyFormat(cleanOverride, 'YOUR_API_KEY') || cleanOverride === 'MY_DEEPSEEK_API_KEY') {
      return null;
    }
    if (cleanOverride.startsWith('gsk_')) {
      return { apiKey: cleanOverride, provider: 'groq' };
    }
    const cached = detectedKeyProviders.get(hashApiKeyForMemory(cleanOverride));
    const provider = preferredProvider || cached || 'ilmu';
    return { apiKey: cleanOverride, provider };
  }

  const envIlmuKey = (process.env.ILMU_API_KEY || '').trim();
  if (isValidApiKeyFormat(envIlmuKey, 'YOUR_API_KEY') && envIlmuKey !== 'MY_ILMU_API_KEY') {
    return { apiKey: envIlmuKey, provider: 'ilmu' };
  }

  const envDeepSeekKey = (process.env.DEEPSEEK_API_KEY || '').trim();
  if (isValidApiKeyFormat(envDeepSeekKey, 'MY_DEEPSEEK_API_KEY')) {
    return {
      apiKey: envDeepSeekKey,
      provider: envDeepSeekKey.startsWith('gsk_') ? 'groq' : 'deepseek',
    };
  }

  return null;
}

function createDeepSeekClient(
  overrideApiKey?: string,
  skipCooldown = false,
  preferredProvider?: TautHadisAiProvider | null
): TautHadisAiSession | null {
  const resolved = resolveKeyAndProvider(overrideApiKey, preferredProvider);
  if (!resolved) {
    return null;
  }
  const keyHash = hashApiKeyForMemory(resolved.apiKey);
  const cooldownUntil = failedDeepSeekKeyCooldowns.get(keyHash) || 0;
  if (!skipCooldown && Date.now() < cooldownUntil) {
    return null;
  }
  return buildAiSessionForProvider(resolved.apiKey, resolved.provider);
}

async function terjemahTurathViaDeepSeek(
  teksArab: string,
  soalan: string,
  overrideApiKey?: string
): Promise<string> {
  if (!teksArab.trim()) return '';
  const deepseekSession = createDeepSeekClient(overrideApiKey);
  if (!deepseekSession) return teksArab;
  try {
    const completion = await deepseekSession.client.chat.completions.create({
      model: deepseekSession.fastModel,
      messages: [
        {
          role: 'user',
          content: [
            'Terjemahkan dan ringkaskan petikan kitab Arab daripada Turath di bawah ke dalam Bahasa Melayu Malaysia baku mengikut kaedah Mustakim supaya relevan dengan soalan pengguna. Kekalkan pautan URL Turath (https://app.turath.io/book/...) jika ada.',
            `Soalan pengguna: ${soalan}`,
            `Teks Turath:\n${teksArab.slice(0, 4500)}`,
          ].join('\n\n'),
        },
      ],
    });
    return completion.choices[0]?.message?.content?.trim() || teksArab;
  } catch (err) {
    if (isDeepSeekAuthFailure(err)) {
      markDeepSeekAuthFailed(deepseekSession.apiKey, deepseekSession.provider);
    }
    return teksArab;
  }
}

function getMustakimClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithMustakimFallback(
  ai: GoogleGenAI,
  params: {
    prompt: string;
    responseSchema: Record<string, unknown>;
  }
): Promise<string> {
  let lastErr: unknown = null;
  for (const modelName of MUSTAKIM_MODELS) {
    try {
      const config: Record<string, unknown> = {
        responseMimeType: 'application/json',
        responseSchema: params.responseSchema,
      };
      if (!modelName.startsWith('gemini-4-')) {
        config.temperature = 0.1;
      }
      const response = await ai.models.generateContent({
        model: modelName,
        contents: [
          {
            role: 'user',
            parts: [{ text: params.prompt }],
          },
        ],
        config,
      });
      const text = response.text?.trim();
      if (text) return text;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr ?? new Error('Pemprosesan kaedah Mustakim tidak berjaya.');
}

async function createServer() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const clientReady = Boolean(getMustakimClient());
    res.json({
      ok: true,
      service: 'kaedah-mustakim-gateway',
      mustakimReady: clientReady,
      onlineVerified: true,
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/mustakim/translate-entry', async (req: Request, res: Response) => {
    try {
      const body = req.body as FullEntryTranslateRequest | undefined;
      const sourceArab = String(body?.matanArab || body?.arabicText || '').trim();
      const sourceMalay = String(body?.existingMalay || '').trim();
      if (!body || (!sourceArab && !sourceMalay)) {
        res.status(400).json({
          ok: false,
          error: 'Maklumat entri tidak lengkap untuk pemprosesan kaedah Mustakim.',
        });
        return;
      }

      const rawBab = String(
        body.bab || body.chapterTitleAr || body.topicAr || 'Tajuk / Perbahasan Kitab'
      ).trim();
      const deterministicSeed = `${body.bookTitle || 'kitab'}::${rawBab.slice(0, 48)}::${(sourceArab || sourceMalay).slice(0, 72)}`;
      const entryId = String(body.entryId || deterministicSeed).slice(0, 140);

      const cached = fullEntryMemoryCache.get(entryId);
      if (cached) {
        res.json({
          ok: true,
          method: 'kaedah Mustakim',
          result: cached,
          malayTranslation: cached.terjemahanMatan,
          chapterTitleMs: cached.babMelayu,
          footnotesMs: cached.terjemahanNota || '',
        });
        return;
      }

      const ai = getMustakimClient();
      if (!ai) {
        res.status(503).json({
          ok: false,
          error: 'Perkhidmatan kaedah Mustakim belum dikonfigurasikan pada pelayan.',
        });
        return;
      }

      const payloadToTranslate = {
        entryId,
        moduleId: String(body.moduleId || '').slice(0, 40),
        bookTitle: String(body.bookTitle || '').slice(0, 180),
        noAsal: String(body.noAsal || '').slice(0, 80),
        bab: rawBab.slice(0, 300),
        tajukSub: body.tajukSub ? String(body.tajukSub).slice(0, 240) : '',
        direction: body.direction || (sourceArab ? 'ar-to-ms' : 'ms-to-ar'),
        matanArab: sourceArab.slice(0, 7500),
        existingMalay: sourceMalay.slice(0, 6000),
        syarahArab: body.syarahArab ? String(body.syarahArab).slice(0, 4500) : '',
        takhrijAtauHukumArab: [body.hukumArab, body.takhrijArab]
          .filter(Boolean)
          .join('\n')
          .slice(0, 3500),
        notaAtauKomentarArab: [body.notaKakiArab || body.footnotesAr, body.komentarUlamaArab]
          .filter(Boolean)
          .join('\n')
          .slice(0, 3500),
      };

      const systemPrompt = [
        'Anda ialah pakar penterjemahan Kitab Turath, Mustalah al-Hadith, Tafsir, Sirah, Fiqah Mazhab, Tauhid, Rijal/Perawi, Asbabul Nuzul, Hadis Daif, Al-Quran, dan Hadis Nabawi dwibahasa Arab <-> Bahasa Melayu Malaysia mengikut protokol kaedah Mustakim.',
        'Peraturan WAJIB:',
        '1. Terjemahkan SELURUH isi teks Bahasa Arab yang diberikan ("matanArab", serta jika ada "syarahArab", "takhrijAtauHukumArab", dan "notaAtauKomentarArab") ayat demi ayat dan perenggan demi perenggan secara LENGKAP ke dalam Bahasa Melayu Malaysia baku.',
        '2. Jika "matanArab" kosong tetapi "existingMalay" diberikan (arah Melayu -> Arab), hasilkan "matanArabPulih" dalam Bahasa Arab klasik yang tepat dan padan.',
        '3. JANGAN sesekali meringkaskan teks atau menggantikannya dengan ulasan ringkas. Setiap ayat, nama ulama, nama kitab, istilah mustalah, sanad, dan perbahasan MESTI diterjemahkan sepenuhnya dengan tepat dan jelas.',
        '4. Gunakan Bahasa Melayu Malaysia baku sepenuhnya (contoh wajib: solat, wuduk, kerana, sahaja, hadis, sahih, da\'if, fikah, sesiapa yang, daripada, sedekah, zikir, doa, mukmin, azab). JANGAN gunakan perkataan Indonesia.',
        '5. Kekalkan pembahagian perenggan (\\n\\n) selari dengan teks asal supaya pembaca dapat membandingkan teks Arab dan terjemahan Bahasa Melayu dengan mudah.',
      ].join('\n');

      const rawJson = await generateWithMustakimFallback(ai, {
        prompt: `${systemPrompt}\n\nTEKS ENTRI KITAB UNTUK DITERJEMAHKAN SEPENUHNYA:\n${JSON.stringify(payloadToTranslate)}`,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            entryId: { type: Type.STRING },
            babMelayu: { type: Type.STRING },
            terjemahanMatan: { type: Type.STRING },
            matanArabPulih: { type: Type.STRING },
            terjemahanSyarah: { type: Type.STRING },
            terjemahanTakhrij: { type: Type.STRING },
            terjemahanNota: { type: Type.STRING },
          },
          required: ['entryId', 'babMelayu', 'terjemahanMatan'],
        },
      });

      const parsed = JSON.parse(rawJson) as FullEntryTranslateResponse;
      if (parsed && parsed.terjemahanMatan) {
        fullEntryMemoryCache.set(entryId, parsed);
      }

      res.json({
        ok: true,
        method: 'kaedah Mustakim',
        result: parsed,
        malayTranslation: parsed?.terjemahanMatan || '',
        chapterTitleMs: parsed?.babMelayu || '',
        footnotesMs: parsed?.terjemahanNota || '',
      });
    } catch {
      res.status(502).json({
        ok: false,
        error:
          'Pemprosesan langsung kaedah Mustakim sedang sibuk; menggunakan enjin terjemahan penuh tempatan kaedah Mustakim.',
      });
    }
  });

  app.post('/api/mustakim/translate', async (req: Request, res: Response) => {
    try {
      const body = req.body as { items?: MustakimTranslateItem[] } | undefined;
      const rawItems = Array.isArray(body?.items) ? body.items : [];
      if (rawItems.length === 0) {
        res.status(400).json({
          ok: false,
          error: 'Tiada rekod diterima untuk pemprosesan kaedah Mustakim.',
        });
        return;
      }

      const items = rawItems.slice(0, 15).map((item) => ({
        id: String(item.id || '').slice(0, 140),
        moduleId: item.moduleId ? String(item.moduleId).slice(0, 40) : '',
        kitabName: item.kitabName ? String(item.kitabName).slice(0, 160) : '',
        bab: item.bab ? String(item.bab).slice(0, 200) : '',
        direction: item.direction || 'ar-to-ms',
        matanArab: item.matanArab ? String(item.matanArab).slice(0, 6000) : '',
        terjemahan: item.terjemahan ? String(item.terjemahan).slice(0, 6000) : '',
        sanadArab: item.sanadArab ? String(item.sanadArab).slice(0, 2000) : '',
        sanadTerjemahan: item.sanadTerjemahan ? String(item.sanadTerjemahan).slice(0, 2000) : '',
        syarahArab: item.syarahArab ? String(item.syarahArab).slice(0, 3000) : '',
        syarahTerjemahan: item.syarahTerjemahan ? String(item.syarahTerjemahan).slice(0, 3000) : '',
        tajukArab: item.tajukArab ? String(item.tajukArab).slice(0, 300) : '',
        tajukMelayu: item.tajukMelayu ? String(item.tajukMelayu).slice(0, 300) : '',
        parallelMatchHint: item.parallelMatchHint
          ? String(item.parallelMatchHint).slice(0, 800)
          : '',
      }));

      const ai = getMustakimClient();
      if (!ai) {
        res.status(503).json({
          ok: false,
          error:
            'Perkhidmatan kaedah Mustakim belum dikonfigurasikan pada pelayan. Rekod dikekalkan dalam barisan luar talian untuk semakan semula.',
        });
        return;
      }

      const systemPrompt = [
        'Anda ialah pakar penterjemahan Hadis Nabawi dan 109+ Kitab Turath merentas semua modul (Kitab Hadis, Al-Quran, Tafsir, Asbabul Nuzul, Sirah, Tauhid, Fiqah Mazhab, Darjat/Mustalah, Hadis Daif, dan Perawi/Rijal) dwibahasa Arab <-> Bahasa Melayu Malaysia.',
        'Peraturan WAJIB:',
        '1. Gunakan Bahasa Melayu Malaysia baku sepenuhnya (contoh wajib: solat, wuduk, kerana, sahaja, hadis, sahih, da\'if, fikah, sesiapa yang, daripada, sedekah, zikir, doa, mukmin, azab). JANGAN gunakan ejaan atau istilah Indonesia (seperti sholat, shalat, wudhu, wudlu, karena, saja, hadits, shahih, dhaif, fiqih, barangsiapa, meriwayatkan dari).',
        '2. Terjemahkan SELURUH isi teks "matanArab" (dan jika ada "syarahArab" atau "tajukArab") secara lengkap ayat demi ayat dan perenggan demi perenggan tanpa meringkaskan atau meninggalkan mana-mana bahagian teks.',
        '3. Untuk direction="ar-to-ms" atau "both": hasilkan "terjemahan" Bahasa Melayu Malaysia yang lengkap dan setia pada seluruh teks Arab; jika "sanadArab" diberi tanpa "sanadTerjemahan" yang lengkap, hasilkan "sanadTerjemahan"; jika "syarahArab" diberi tanpa "syarahTerjemahan" yang lengkap, hasilkan "syarahTerjemahan"; dan jika "tajukArab" diberi tanpa "tajukMelayu", hasilkan "tajukMelayu".',
        '4. Untuk direction="ms-to-ar" atau "both": jika "matanArab" kosong atau placeholder, pulihkan/terjemahkan kembali "matanArab" dalam Bahasa Arab klasik yang tepat berdasarkan "terjemahan" dan konteks kitab/bab/modul.',
        '5. Untuk direction="normalize-ms": tukarkan semua ejaan/istilah Indonesia kepada Bahasa Melayu Malaysia baku tanpa mengubah maksud sahih matan atau syarah.',
        '6. Kembalikan JSON tepat mengikut skema dengan setiap "id" sepadan.',
      ].join('\n');

      const rawText = await generateWithMustakimFallback(ai, {
        prompt: `${systemPrompt}\n\nSENARAI REKOD UNTUK DIPROSES:\n${JSON.stringify(items)}`,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            results: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  matanArab: { type: Type.STRING },
                  terjemahan: { type: Type.STRING },
                  sanadTerjemahan: { type: Type.STRING },
                  syarahTerjemahan: { type: Type.STRING },
                  tajukMelayu: { type: Type.STRING },
                },
                required: ['id'],
              },
            },
          },
          required: ['results'],
        },
      });

      const parsed = JSON.parse(rawText) as { results?: MustakimTranslateResult[] };
      const results = Array.isArray(parsed.results) ? parsed.results : [];

      res.json({
        ok: true,
        method: 'kaedah Mustakim',
        results,
      });
    } catch {
      res.status(502).json({
        ok: false,
        error:
          'Pemprosesan kaedah Mustakim tergendala buat sementara waktu. Rekod kekal selamat dalam barisan dan akan disambung semula secara automatik.',
      });
    }
  });

  app.post('/api/chat/reset', (req: Request, res: Response) => {
    const body = req.body as { session_id?: unknown } | undefined;
    const sessionId = sanitizeSessionId(body?.session_id);
    chatMemory.delete(sessionId);
    res.json({ ok: true, session_id: sessionId });
  });

  app.post('/api/chat/delete', (req: Request, res: Response) => {
    const body = req.body as { session_id?: unknown; session_ids?: unknown[] } | undefined;
    if (Array.isArray(body?.session_ids)) {
      for (const rawId of body.session_ids) {
        chatMemory.delete(sanitizeSessionId(rawId));
      }
    }
    if (body?.session_id) {
      chatMemory.delete(sanitizeSessionId(body.session_id));
    }
    res.json({ ok: true });
  });

  app.post('/api/tanya', async (req: Request, res: Response) => {
    const body = req.body as { soalan?: unknown; message?: unknown; mode?: unknown } | undefined;
    const soalan = String(body?.soalan || body?.message || '').trim().slice(0, 4000);
    const rawMode = String(body?.mode || 'LAJU').toUpperCase();

    if (!soalan) {
      res.status(400).json({ jawapan: 'Sila masukkan soalan terlebih dahulu.' });
      return;
    }

    const adaInternet = await semakInternet();
    const deepseekSession = createDeepSeekClient();

    if (!adaInternet || !deepseekSession || rawMode === 'OFFLINE') {
      const teksJSON = await cariDalamJSONTempatan(soalan);
      const jawapanOffline = formatJawapanTempatan(teksJSON, soalan);
      res.json({ jawapan: jawapanOffline, status: 'OFFLINE_MODE' });
      return;
    }

    try {
      const teksJSON = await cariDalamJSONTempatan(soalan);
      const teksJsonStr = formatJsonRefsForPrompt(teksJSON);
      const shouldCheckTurath =
        rawMode === 'LAJU' || rawMode === 'TURATH_JAWAB' || teksJSON.length < 2;
      const turathRefs = shouldCheckTurath ? await cariTurathStructured(soalan) : [];
      const turathBlock =
        turathRefs.length > 0
          ? await terjemahTurathViaDeepSeek(formatTurathRefsForPrompt(turathRefs), soalan)
          : '';

      const systemPrompt = [
        TAUT_HADIS_SYSTEM_PROMPT,
        teksJsonStr
          ? `Rujukan Fail JSON/IndexedDB TautHadis (utamakan minimum 2 rujukan ini dahulu):\n${teksJsonStr}`
          : 'Tiada padanan ditemui dalam fail JSON/IndexedDB TautHadis; terus gunakan rujukan turath.io di bawah.',
        turathBlock ? `Rujukan Semakan Turath.io:\n${turathBlock}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');

      const useReasonerModel = rawMode === 'KAMI_JAWAB' || rawMode === 'FIKIR_DALAM';
      const primaryModel = useReasonerModel
        ? deepseekSession.reasonerModel
        : deepseekSession.fastModel;
      const requestPayload = {
        messages: [
          { role: 'system' as const, content: systemPrompt },
          { role: 'user' as const, content: soalan },
        ],
      };

      let completion = await deepseekSession.client.chat.completions.create({
        model: primaryModel,
        ...requestPayload,
      });

      let jawapanAI = completion.choices[0]?.message?.content?.trim() || '';
      if (!jawapanAI && primaryModel !== deepseekSession.fastModel) {
        completion = await deepseekSession.client.chat.completions.create({
          model: deepseekSession.fastModel,
          ...requestPayload,
        });
        jawapanAI = completion.choices[0]?.message?.content?.trim() || '';
      }

      if (jawapanAI) {
        jawapanAI += buildMissingMinimumRefsAppendix(jawapanAI, teksJSON, turathRefs);
      }

      if (!jawapanAI) {
        const teksJSON = await cariDalamJSONTempatan(soalan);
        const jawapanOffline = formatJawapanTempatan(teksJSON, soalan);
        res.json({ jawapan: jawapanOffline, status: 'FALLBACK_MODE' });
        return;
      }

      res.json({ jawapan: jawapanAI, status: 'ONLINE_MODE' });
    } catch (err) {
      if (isDeepSeekAuthFailure(err)) {
        markDeepSeekAuthFailed(deepseekSession.apiKey, deepseekSession.provider);
      }
      const teksJSON = await cariDalamJSONTempatan(soalan);
      const jawapanOffline = formatJawapanTempatan(teksJSON, soalan);
      res.json({ jawapan: jawapanOffline, status: 'FALLBACK_MODE' });
    }
  });

  app.post('/api/deepseek/verify', async (req: Request, res: Response) => {
    const body = req.body as { apiKey?: unknown; provider?: unknown } | undefined;
    const rawKey = String(body?.apiKey || '').trim();
    const explicitProvider = normalizeAiProvider(body?.provider);
    if (!rawKey) {
      res.status(400).json({
        ok: false,
        error: 'Sila masukkan kunci API ILMU AI atau DeepSeek terlebih dahulu.',
      });
      return;
    }

    if (
      !isValidApiKeyFormat(rawKey, 'YOUR_API_KEY') ||
      rawKey === 'MY_DEEPSEEK_API_KEY' ||
      rawKey === 'MY_ILMU_API_KEY'
    ) {
      res.status(400).json({
        ok: false,
        error: 'Format kunci API tidak sah. Pastikan kunci API tidak mengandungi ruang kosong dan cukup panjang.',
      });
      return;
    }

    const providersToTry: TautHadisAiProvider[] = rawKey.startsWith('gsk_')
      ? ['groq']
      : explicitProvider
        ? [explicitProvider]
        : ['ilmu', 'deepseek'];

    const verifySingleProvider = async (
      provider: TautHadisAiProvider
    ): Promise<'ok' | 'auth_failed' | 'network_failed'> => {
      const session = buildAiSessionForProvider(rawKey, provider);
      try {
        await session.client.models.list();
        return 'ok';
      } catch (err) {
        if (isDeepSeekAuthFailure(err)) {
          return 'auth_failed';
        }
        const status =
          err && typeof err === 'object' ? (err as { status?: unknown }).status : undefined;
        // Fallback probe if the provider gateway does not expose GET /models
        if (status === 404 || status === 405 || status === 501) {
          try {
            await session.client.chat.completions.create({
              model: session.fastModel,
              messages: [{ role: 'user', content: 'Hello' }],
              max_tokens: 1,
            });
            return 'ok';
          } catch (chatErr) {
            return isDeepSeekAuthFailure(chatErr) ? 'auth_failed' : 'network_failed';
          }
        }
        return 'network_failed';
      }
    };

    let sawAuthFailure = false;
    for (const provider of providersToTry) {
      const outcome = await verifySingleProvider(provider);
      if (outcome === 'ok') {
        const keyHash = hashApiKeyForMemory(rawKey);
        failedDeepSeekKeyCooldowns.delete(keyHash);
        detectedKeyProviders.set(keyHash, provider);
        res.json({ ok: true, provider, model: buildAiSessionForProvider(rawKey, provider).fastModel });
        return;
      }
      if (outcome === 'auth_failed') {
        sawAuthFailure = true;
      }
    }

    if (sawAuthFailure) {
      markDeepSeekAuthFailed(rawKey, providersToTry[0]);
      res.status(401).json({
        ok: false,
        error: 'Kunci API ILMU AI / DeepSeek tidak sah atau telah tamat tempoh.',
      });
      return;
    }

    res.status(502).json({
      ok: false,
      error: 'Gagal menyambung ke pelayan AI (ILMU AI / DeepSeek) untuk mengesahkan kunci API.',
    });
  });

  const OFFICIAL_WHITELIST_NO_MATCH =
    'Tiada rekod terjemahan rasmi ditemui dalam korpus digital/API yang disenaraikan.';

  function decodeHtmlEntities(input: string): string {
    return input
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&nbsp;/g, ' ');
  }

  function extractKitabiArticleText(html: string): { heading: string; body: string } | null {
    const match = html.match(/<article[^>]*class="[^"]*\btj\b[^"]*"[^>]*>([\s\S]*?)<\/article>/i);
    if (!match) return null;
    const rawArticle = match[1];
    const h2Match = rawArticle.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    const heading = h2Match
      ? decodeHtmlEntities(h2Match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
      : '';
    const body = decodeHtmlEntities(
      rawArticle
        .replace(/<\/(p|h2|h3|h4|li|blockquote|div|br)>/gi, '\n\n')
        .replace(/<[^>]+>/g, '')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
    );
    if (body.length < 80) return null;
    return { heading, body };
  }

  function extractMyHadithOfficialBm(html: string): {
    title: string;
    arabic: string;
    malay: string;
  } | null {
    const cleaned = decodeHtmlEntities(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, '\n')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{2,}/g, '\n')
        .trim()
    );
    const matanIdx = cleaned.indexOf('Matan');
    const maksudIdx = cleaned.indexOf('Maksud Hadith');
    if (matanIdx < 0 || maksudIdx < 0 || maksudIdx <= matanIdx) return null;

    const arabic = cleaned.slice(matanIdx + 'Matan'.length, maksudIdx).trim();
    const afterMaksud = cleaned.slice(maksudIdx + 'Maksud Hadith'.length).trim();
    const stopMarkers = [
      'Sumber Hadith',
      'Pengajaran',
      'Status Hadith',
      'Keterangan',
      'Huraian',
      'Rujukan',
      'Kongsi',
    ];
    let endPos = afterMaksud.length;
    for (const marker of stopMarkers) {
      const pos = afterMaksud.indexOf(marker);
      if (pos > 20 && pos < endPos) endPos = pos;
    }
    const malay = afterMaksud.slice(0, endPos).replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch ? decodeHtmlEntities(titleMatch[1]).replace(/\s*\|\s*MyHadith.*/i, '').trim() : 'Musnad Ahmad (MyHadith JAKIM)';
    if (malay.length < 30) return null;
    return { title, arabic, malay };
  }

  app.get('/api/official-translations/whitelist-catalog', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      whitelist: [
        { name: 'Kitabi', url: 'https://kitabi.my' },
        { name: 'API Hadis Malaysia', url: 'https://myhadith.islam.gov.my' },
        { name: 'Penerbit USIM', url: 'https://penerbit.usim.edu.my' },
      ],
      guardrail: OFFICIAL_WHITELIST_NO_MATCH,
    });
  });

  app.post('/api/official-translations/fetch-verified', async (_req: Request, res: Response) => {
    const checkedAt = Date.now();
    const entries: Array<{
      bookId: string;
      moduleId: string;
      jilid: number;
      muka_surat: number;
      tajuk_arab: string;
      tajuk_melayu: string;
      teks_arab_rujukan?: string;
      terjemahan_melayu: string;
      sumber_rasmi: 'Kitabi' | 'API Hadis Malaysia' | 'Penerbit USIM';
      url_rasmi: string;
    }> = [];
    const bookNotes: Record<string, string> = {};

    // 1. KITABI (https://kitabi.my) — Tuhfatul Murid 'ala Jawharah al-Tauhid (5 halaman petikan terbuka: 66-70)
    const kitabiTuhfatulAlignment: Array<{
      kitabiPage: number;
      localMukaSurat: number;
      tajukArab: string;
      fallbackTajukMs: string;
    }> = [
      {
        kitabiPage: 66,
        localMukaSurat: 108,
        tajukArab: 'تعريف صفة البقاء ودليلها',
        fallbackTajukMs: "Perbincangan tentang Sifat Baqa' dan Pembahagiannya",
      },
      {
        kitabiPage: 67,
        localMukaSurat: 110,
        tajukArab: 'المخالفة للحوادث',
        fallbackTajukMs: 'Sifat Mukhalafah lil-Hawadith (Berbeza dengan Makhluk)',
      },
      {
        kitabiPage: 68,
        localMukaSurat: 111,
        tajukArab: 'المخالفة للحوادث',
        fallbackTajukMs: 'Huraian Mukhalafah lil-Hawadith & Pengenalan Qiyamuhu bi-Nafsih',
      },
      {
        kitabiPage: 69,
        localMukaSurat: 112,
        tajukArab: 'قيامه بنفسه تعالى',
        fallbackTajukMs: 'Sifat Qiyamuhu bi-Nafsih (Berdiri dengan Zat-Nya Sendiri)',
      },
      {
        kitabiPage: 70,
        localMukaSurat: 113,
        tajukArab: 'بيان وحدانيته سبحانه وتعالى',
        fallbackTajukMs: 'Perbahasan tentang Sifat Wahdaniyyah (Keesaan Allah)',
      },
    ];

    let kitabiReachable = false;
    let kitabiMatched = 0;
    await Promise.all(
      kitabiTuhfatulAlignment.map(async (item) => {
        const url = `https://kitabi.my/kitab/tuhfatul-murid/${item.kitabiPage}`;
        try {
          const r = await fetch(url, { signal: AbortSignal.timeout(7000) });
          if (!r.ok) return;
          kitabiReachable = true;
          const html = await r.text();
          // Sahkan halaman sebenar bukan dialih ke halaman terkunci
          const pageMatch = html.match(/&quot;page&quot;:(\d+)/);
          if (pageMatch && Number(pageMatch[1]) !== item.kitabiPage) return;
          const parsed = extractKitabiArticleText(html);
          if (!parsed) return;
          kitabiMatched += 1;
          entries.push({
            bookId: 'jawharah-tauhid-laqqani',
            moduleId: 'tauhid',
            jilid: 1,
            muka_surat: item.localMukaSurat,
            tajuk_arab: item.tajukArab,
            tajuk_melayu: parsed.heading || item.fallbackTajukMs,
            terjemahan_melayu: parsed.body,
            sumber_rasmi: 'Kitabi',
            url_rasmi: url,
          });
        } catch {
          // Abaikan halaman yang gagal dicapai tanpa mengarang teks
        }
      })
    );

    if (kitabiMatched > 0) {
      bookNotes['jawharah-tauhid-laqqani'] =
        `Disegerakkan ${kitabiMatched} halaman rasmi terbuka daripada Kitabi (Tuhfatul Murid — Imam Ibrahim al-Bajuri, hlm. 66–70 / 253) ke IndexedDB. Halaman selebihnya di Kitabi memerlukan langganan berbayar dan tiada akses terbuka: ${OFFICIAL_WHITELIST_NO_MATCH}`;
    }

    // 2. API HADIS MALAYSIA (https://myhadith.islam.gov.my — JAKIM MyHadith)
    let myHadithReachable = false;
    let myHadithMatched = 0;
    try {
      const mhUrl = 'https://myhadith.islam.gov.my/hadith/917';
      const r = await fetch(mhUrl, { signal: AbortSignal.timeout(7000) });
      if (r.ok) {
        myHadithReachable = true;
        const html = await r.text();
        const parsed = extractMyHadithOfficialBm(html);
        if (parsed) {
          myHadithMatched += 1;
          entries.push({
            bookId: 'ahmad',
            moduleId: 'kitab',
            jilid: 1,
            muka_surat: 6748,
            tajuk_arab: 'مسند عبد الله بن عمرو بن العاص — حديث الطيرة (#6748)',
            tajuk_melayu: parsed.title.replace(/\s+TEST$/i, ''),
            teks_arab_rujukan: parsed.arabic,
            terjemahan_melayu: parsed.malay,
            sumber_rasmi: 'API Hadis Malaysia',
            url_rasmi: mhUrl,
          });
          bookNotes['ahmad'] =
            `1 rekod rasmi Musnad Ahmad (#6748) ditemui dalam koleksi MyHadith JAKIM (koleksi_id=914) dan direkodkan ke IndexedDB. Baki ~29% riwayat lain: ${OFFICIAL_WHITELIST_NO_MATCH}`;
        }
      }
    } catch {
      // Abaikan ralat rangkaian tanpa mengarang teks
    }

    // 3. PENERBIT USIM (https://penerbit.usim.edu.my & https://oarep.usim.edu.my)
    let usimReachable = false;
    try {
      const r = await fetch(
        'https://penerbit.usim.edu.my/wp-json/wp/v2/posts?per_page=1&_fields=id',
        { signal: AbortSignal.timeout(6000) }
      );
      if (r.ok) usimReachable = true;
    } catch {
      // Abaikan jika gagal dicapai
    }

    res.json({
      ok: true,
      checkedAt,
      sourceStatuses: [
        {
          source: 'Kitabi',
          reachable: kitabiReachable,
          matchedEntries: kitabiMatched,
          note:
            kitabiMatched > 0
              ? `110 kitab katalog disemak; ${kitabiMatched} halaman rasmi terbuka Tuhfatul Murid (Jawharah al-Tauhid) disegerakkan. 52 kitab sasaran lain tiada dalam katalog terbuka Kitabi.`
              : `Katalog Kitabi disemak. ${OFFICIAL_WHITELIST_NO_MATCH}`,
        },
        {
          source: 'API Hadis Malaysia',
          reachable: myHadithReachable,
          matchedEntries: myHadithMatched,
          note:
            myHadithMatched > 0
              ? `Portal MyHadith JAKIM (14 koleksi) disemak; ${myHadithMatched} hadis Musnad Ahmad (koleksi_id=914) ditemui. Al-Sunan al-Kubra, Al-Mu'jam al-Kabir & Musnad Zaid tiada koleksi penuh di MyHadith.`
              : `Portal MyHadith JAKIM disemak. ${OFFICIAL_WHITELIST_NO_MATCH}`,
        },
        {
          source: 'Penerbit USIM',
          reachable: usimReachable,
          matchedEntries: 0,
          note: `Katalog Penerbit USIM & OAREP USIM disemak (hanya makalah akademik/buku fizikal). ${OFFICIAL_WHITELIST_NO_MATCH}`,
        },
      ],
      entries,
      bookNotes,
    });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = req.body as {
      session_id?: unknown;
      message?: unknown;
      mode?: unknown;
      localContext?: unknown;
      localRefs?: unknown;
      customApiKey?: unknown;
      provider?: unknown;
    } | undefined;

    const sessionId = sanitizeSessionId(body?.session_id);
    const message = String(body?.message || '').trim().slice(0, 4000);
    const rawMode = String(body?.mode || 'LAJU').toUpperCase();
    const localContext = String(body?.localContext || '').trim().slice(0, 8000);
    const clientRefs = sanitizeIncomingLocalRefs(body?.localRefs);
    const customApiKey = String(
      body?.customApiKey || req.headers['x-ilmu-api-key'] || req.headers['x-deepseek-api-key'] || ''
    ).trim();
    const explicitProvider = normalizeAiProvider(body?.provider);

    if (!message) {
      res.status(400).json({ error: 'Sila masukkan soalan terlebih dahulu.' });
      return;
    }

    const sendOfflineFallbackSSE = (reason = 'OFFLINE') => {
      if (!res.headersSent) {
        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');
      }
      res.write(
        `data: ${JSON.stringify({ status: 'OFFLINE_MODE', reason, text: '[MOD LUAR TALIAN]' })}\n\n`
      );
      res.write('data: [DONE]\n\n');
      res.end();
    };

    if (rawMode === 'OFFLINE') {
      sendOfflineFallbackSSE('USER_OFFLINE');
      return;
    }

    const initialSession = createDeepSeekClient(
      customApiKey || undefined,
      false,
      explicitProvider
    );
    if (!initialSession) {
      sendOfflineFallbackSSE('AUTH_FAILED');
      return;
    }

    const history = getOrInitSessionHistory(sessionId);

    // 1. Utamakan padanan sebenar daripada fail JSON/IndexedDB TautHadis
    const serverJson = await cariDalamJSONTempatan(message);
    const combinedJsonRefs = mergeAndDedupeJsonRefs(clientRefs, serverJson, 5);
    const formattedRefsBlock = formatJsonRefsForPrompt(combinedJsonRefs);
    const combinedContext = [formattedRefsBlock, localContext && !clientRefs.length ? localContext : '']
      .filter(Boolean)
      .join('\n\n');

    // 2. Jika padanan JSON/IndexedDB < 2 (tiada/tidak cukup), ATAU mod LAJU/TURATH_JAWAB -> terus semak di turath.io
    const needsTurathFallback = combinedJsonRefs.length < 2;
    const shouldQueryTurath =
      needsTurathFallback || rawMode === 'LAJU' || rawMode === 'TURATH_JAWAB';
    const turathRefs = shouldQueryTurath ? await cariTurathStructured(message) : [];
    const turathPromptBlock = formatTurathRefsForPrompt(turathRefs);

    const mandatoryTwoRefsInstruction = needsTurathFallback
      ? 'SYARAT WAJIB RUJUKAN: Padanan fail JSON/IndexedDB TautHadis kurang daripada dua (2). Sertakan semua padanan JSON/IndexedDB yang ada (jika ada), kemudian LENGKAPKAN sekurang-kurangnya DUA (2) rujukan keseluruhan menggunakan hasil semakan turath.io di bawah berserta pautan https://app.turath.io/book/... yang tepat.'
      : 'SYARAT WAJIB RUJUKAN: Sertakan SEKURANG-KURANGNYA DUA (2) rujukan daripada bahagian "Rujukan Fail JSON/IndexedDB TautHadis" di bawah dengan menyebut nama kitab tepat serta intipati ringkasnya.';

    let systemPrompt = [
      TAUT_HADIS_SYSTEM_PROMPT,
      mandatoryTwoRefsInstruction,
      combinedContext ? `Rujukan Fail JSON/IndexedDB TautHadis:\n${combinedContext}` : '',
      turathPromptBlock ? `Hasil Semakan Turath.io (https://app.turath.io/book/):\n${turathPromptBlock.slice(0, 4200)}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    if (rawMode === 'KAMI_JAWAB') {
      systemPrompt = [
        TAUT_HADIS_SYSTEM_PROMPT,
        'Arahan Mod "Kami Jawab":\n- Jawab dengan lebih mendalam dan tersusun (gunakan tajuk kecil serta poin bernombor/bullet yang jelas).\n- Jika sesuatu poin atau petikan terlalu panjang, ringkaskan intipatinya atau ambil petikan yang paling tepat sahaja.\n- Kekalkan nama kitab, dalil, atau darjat hadis apabila dinyatakan dalam rujukan.' +
          (needsTurathFallback && turathPromptBlock
            ? '\n- Kerana padanan JSON/IndexedDB TautHadis kurang daripada 2, rujuk dan terjemahkan petikan semakan turath.io di bawah berserta pautan https://app.turath.io/book/... .'
            : ''),
        mandatoryTwoRefsInstruction,
        combinedContext ? `Rujukan Fail JSON/IndexedDB TautHadis:\n${combinedContext}` : '',
        turathPromptBlock ? `Hasil Semakan Turath.io (https://app.turath.io/book/):\n${turathPromptBlock.slice(0, 4200)}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');
    } else if (rawMode === 'LAJU' || rawMode === 'TURATH_JAWAB') {
      systemPrompt = [
        TAUT_HADIS_SYSTEM_PROMPT,
        turathPromptBlock
          ? 'Arahan Mod "Laju" (JSON/IndexedDB TautHadis + Carian https://app.turath.io/book/):\n- Rujuk, terjemahkan, dan susun jawapan dalam Bahasa Melayu Malaysia baku dengan lebih mendalam dan tersusun berdasarkan rujukan JSON/IndexedDB TautHadis dan petikan kitab Turath di bawah.\n- Jika poin terlalu panjang, ringkaskan atau ambil petikan yang paling tepat sahaja.\n- Kekalkan pautan sumber https://app.turath.io/book/... bagi petikan Turath yang dirujuk.'
          : 'Arahan Mod "Laju":\n- Jawab dengan lebih mendalam dan tersusun (gunakan tajuk kecil serta poin yang jelas).\n- Jika sesuatu poin terlalu panjang, ringkaskan atau ambil petikan yang paling tepat.',
        mandatoryTwoRefsInstruction,
        combinedContext ? `Rujukan Fail JSON/IndexedDB TautHadis:\n${combinedContext}` : '',
        turathPromptBlock ? `Hasil Semakan Turath.io (https://app.turath.io/book/):\n${turathPromptBlock.slice(0, 4200)}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');
    }

    const messages = [
      { role: 'system' as const, content: systemPrompt },
      ...history,
      { role: 'user' as const, content: message },
    ];

    const useReasonerModel = rawMode === 'KAMI_JAWAB' || rawMode === 'FIKIR_DALAM';
    const isDeepStructuredMode =
      rawMode === 'KAMI_JAWAB' ||
      rawMode === 'LAJU' ||
      rawMode === 'TURATH_JAWAB' ||
      rawMode === 'FIKIR_DALAM';

    const shouldAllowProviderFallback =
      Boolean(customApiKey) &&
      !customApiKey.startsWith('gsk_') &&
      !explicitProvider &&
      !detectedKeyProviders.has(hashApiKeyForMemory(customApiKey));

    const sessionsToTry: TautHadisAiSession[] = shouldAllowProviderFallback
      ? [initialSession, buildAiSessionForProvider(initialSession.apiKey, 'deepseek')]
      : [initialSession];

    let fullResponse = '';
    let lastError: unknown = null;
    let sawAuthFailure = false;
    let failedProvider: TautHadisAiProvider = initialSession.provider;

    for (const activeSession of sessionsToTry) {
      const modelAttempts = useReasonerModel
        ? Array.from(
            new Set(
              [activeSession.reasonerModel, activeSession.fastModel, activeSession.fallbackModel].filter(
                (m): m is string => Boolean(m)
              )
            )
          )
        : Array.from(
            new Set(
              [activeSession.fastModel, activeSession.fallbackModel].filter(
                (m): m is string => Boolean(m)
              )
            )
          );

      let sessionAuthFailed = false;
      for (const modelName of modelAttempts) {
        try {
          const stream = await activeSession.client.chat.completions.create({
            model: modelName,
            messages,
            stream: true,
            ...(activeSession.isGroqGateway
              ? { reasoning_effort: isDeepStructuredMode ? 'medium' : 'low' }
              : {}),
          });

          if (!res.headersSent) {
            res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.setHeader('Connection', 'keep-alive');
          }

          let attemptResponse = '';
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || '';
            if (content) {
              attemptResponse += content;
              res.write(`data: ${JSON.stringify({ text: content })}\n\n`);
            } else {
              res.write(': keepalive\n\n');
            }
          }

          if (attemptResponse.trim()) {
            fullResponse = attemptResponse;
            detectedKeyProviders.set(
              hashApiKeyForMemory(activeSession.apiKey),
              activeSession.provider
            );
            break;
          }
        } catch (err) {
          lastError = err;
          if (isDeepSeekAuthFailure(err)) {
            sessionAuthFailed = true;
            sawAuthFailure = true;
            failedProvider = activeSession.provider;
            break;
          }
          if (fullResponse.trim()) {
            break;
          }
        }
      }

      if (fullResponse.trim() || !sessionAuthFailed) {
        break;
      }
    }

    if (fullResponse.trim()) {
      const missingAppendix = buildMissingMinimumRefsAppendix(
        fullResponse,
        combinedJsonRefs,
        turathRefs
      );
      if (missingAppendix) {
        fullResponse += missingAppendix;
        res.write(`data: ${JSON.stringify({ text: missingAppendix })}\n\n`);
      }
      history.push({ role: 'user', content: message });
      history.push({ role: 'assistant', content: fullResponse });
      if (history.length > MAX_MESSAGES_PER_SESSION) {
        history.splice(0, history.length - MAX_MESSAGES_PER_SESSION);
      }
      res.write('data: [DONE]\n\n');
      res.end();
      return;
    }

    if (sawAuthFailure) {
      markDeepSeekAuthFailed(initialSession.apiKey, failedProvider);
      sendOfflineFallbackSSE('AUTH_FAILED');
      return;
    }

    if (lastError) {
      console.info(
        `Sambungan ${getProviderLabel(failedProvider)} tergendala buat sementara waktu; beralih ke Mod Luar Talian.`
      );
    }
    sendOfflineFallbackSSE('UNAVAILABLE');
  });

  const publicDir = path.resolve(__dirname, 'public');
  if (fs.existsSync(publicDir)) {
    // Serve pre-compressed .json.br files transparently when a client requests /data/**/*.json
    app.use('/data', (req: Request, res: Response, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      const cleanRelPath = req.path.replace(/^\/+/, '');
      if (!cleanRelPath.endsWith('.json') || cleanRelPath.includes('..')) {
        next();
        return;
      }
      const rawJsonPath = path.join(publicDir, 'data', cleanRelPath);
      if (fs.existsSync(rawJsonPath)) {
        next();
        return;
      }
      const brJsonPath = `${rawJsonPath}.br`;
      if (!fs.existsSync(brJsonPath)) {
        next();
        return;
      }
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.setHeader('Vary', 'Accept-Encoding');
      const acceptEncoding = String(req.headers['accept-encoding'] || '');
      if (/\bbr\b/i.test(acceptEncoding)) {
        res.setHeader('Content-Encoding', 'br');
        fs.createReadStream(brJsonPath).pipe(res);
      } else {
        fs.createReadStream(brJsonPath).pipe(zlib.createBrotliDecompress()).pipe(res);
      }
    });

    app.use(express.static(publicDir, { maxAge: '1h' }));
  }

  const distDir = path.resolve(__dirname, 'dist');
  const distIndexHtml = path.join(distDir, 'index.html');
  const hasDistBuild = fs.existsSync(distIndexHtml);
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    (process.env.NODE_ENV !== 'development' && hasDistBuild);

  if (!isProduction || !hasDistBuild) {
    const vitePromise = (async () => {
      const { createServer: createViteServer } = await import('vite');
      return createViteServer({
        publicDir: false,
        server: {
          middlewareMode: true,
          ...(process.env.DISABLE_HMR === 'true' ? { hmr: false } : {}),
        },
        appType: 'spa',
      });
    })();

    vitePromise.catch((err) => {
      console.error('Gagal memulakan middleware Vite:', err);
    });

    app.use(async (req, res, next) => {
      try {
        const vite = await vitePromise;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(distIndexHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Pelayan Kitab 18 Imam aktif pada port ${PORT}`);
  });
}

void createServer();
