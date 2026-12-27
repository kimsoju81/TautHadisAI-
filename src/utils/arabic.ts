// Strips Arabic tashkeel / harakat diacritics for clean unvoweled reading or search normalization
const HARAKAT_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;

export function stripHarakat(text: string): string {
  return text.replace(HARAKAT_REGEX, '');
}

export function normalizeSearch(text: string): string {
  return stripHarakat(text)
    .toLowerCase()
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/['’`‘]/g, '')
    .trim();
}

/**
 * Normalizes Arabic text for search comparison according to TautHadisAi standard:
 * - Removes all harakat / tashkeel, superscript alef, and Quranic waqaf / annotation marks
 * - Removes tatweel / kashida (ـ)
 * - Removes Arabic and Latin punctuation marks (، ؛ ؟ « » " ' . , ! ? : ; ( ) [ ] { } - / \)
 * - Normalizes Alef variants (أ, إ, آ, ٱ) -> ا
 * - Normalizes Alef Maqsurah (ى) -> ي
 * - Normalizes Ta Marbutah (ة) -> ه
 * - Collapses multiple whitespace into a single space and trims
 */
export function normalizeArabicText(text: string): string {
  if (!text) return '';
  return text
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D4-\u08E1\u08E3-\u08FF]/g, '')
    .replace(/\u0640/g, '')
    .replace(/[،؛؟«»"“”'‘’.,!?:;()[\]{}\-—–/\\|<>«»﴿﴾۝۞]/g, ' ')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Secondary Arabic normalizer that strips harakat, tatweel, punctuation, and normalizes Alef variants
 * while preserving original ة vs ه and ى vs ي distinction for dual-variant precision checking.
 */
export function normalizeArabicKeepTaYa(text: string): string {
  if (!text) return '';
  return text
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D4-\u08E1\u08E3-\u08FF]/g, '')
    .replace(/\u0640/g, '')
    .replace(/[،؛؟«»"“”'‘’.,!?:;()[\]{}\-—–/\\|<>«»﴿﴾۝۞]/g, ' ')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Strips leading Arabic definite article (ال) or common single-letter conjunction prefixes (و، ف، ب، ك، ل) + (ال)
 * so token matching handles both "الباذنجان" and "باذنجان", "والعدس" and "عدس", etc.
 */
export function stripArabicDefinitePrefix(token: string): string {
  if (!token || token.length < 4) return token;
  if (/^[وفبكل]ال/.test(token) && token.length >= 5) {
    return token.slice(3);
  }
  if (token.startsWith('ال') && token.length >= 4) {
    return token.slice(2);
  }
  return token;
}

/**
 * Extracts contiguous Arabic words/phrases from a mixed Malay + Arabic string.
 */
export function extractArabicSegments(text: string): string[] {
  if (!text) return [];
  const matches = text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s،؛؟«»]+/g) || [];
  return matches
    .map((m) => normalizeArabicText(m))
    .filter((m) => m.length >= 2 && /[\u0600-\u06FF]/.test(m));
}

export interface ArabicMatchResult {
  matched: boolean;
  exactPhrase: boolean;
  substringMatch: boolean;
  matchedTokenCount: number;
  totalQueryTokens: number;
  score: number;
}

/**
 * Performs comprehensive Arabic text matching (exact phrase, substring, and token/stem matching
 * across both canonical normalizeArabicText and normalizeArabicKeepTaYa).
 */
export function matchArabicText(haystackArab: string, queryArab: string): ArabicMatchResult {
  const empty: ArabicMatchResult = {
    matched: false,
    exactPhrase: false,
    substringMatch: false,
    matchedTokenCount: 0,
    totalQueryTokens: 0,
    score: 0,
  };
  if (!haystackArab || !queryArab) return empty;

  const normHay = normalizeArabicText(haystackArab);
  const normQuery = normalizeArabicText(queryArab);
  if (!normHay || !normQuery) return empty;

  const keepHay = normalizeArabicKeepTaYa(haystackArab);
  const keepQuery = normalizeArabicKeepTaYa(queryArab);

  const ARABIC_STOP_TOKENS = new Set([
    'من', 'في', 'على', 'علي', 'الى', 'الي', 'عن', 'مع', 'كل', 'ما', 'لا', 'ان', 'انه', 'كان',
    'قال', 'قالت', 'يقول', 'له', 'لها', 'لهم', 'به', 'بها', 'او', 'ثم', 'قد', 'لم', 'لن', 'لو',
    'هذا', 'هذه', 'ذلك', 'تلك', 'الذي', 'التي', 'الذين', 'هو', 'هي', 'هم', 'انت', 'انا',
  ]);

  const exactPhrase = normHay.includes(normQuery) || (keepQuery.length >= 3 && keepHay.includes(keepQuery));

  const queryTokensRaw = normQuery.split(' ').filter((t) => t.length >= 2);
  const significantQueryTokens = queryTokensRaw.filter(
    (t) => !ARABIC_STOP_TOKENS.has(t) && !ARABIC_STOP_TOKENS.has(stripArabicDefinitePrefix(t))
  );
  const activeTokens = significantQueryTokens.length > 0 ? significantQueryTokens : queryTokensRaw;

  if (activeTokens.length === 0) return empty;

  const hayTokens = normHay.split(' ').filter(Boolean);
  const hayStems = hayTokens.map(stripArabicDefinitePrefix);

  let matchedTokenCount = 0;
  let substringHit = false;

  for (const qToken of activeTokens) {
    const qStem = stripArabicDefinitePrefix(qToken);
    const directHit =
      normHay.includes(qToken) ||
      (qStem.length >= 3 && normHay.includes(qStem)) ||
      hayStems.some((hs) => hs === qStem || (qStem.length >= 3 && (hs.includes(qStem) || qStem.includes(hs))));
    if (directHit) {
      matchedTokenCount += 1;
      substringHit = true;
    }
  }

  const ratio = matchedTokenCount / activeTokens.length;
  const matched =
    exactPhrase ||
    (activeTokens.length === 1 && matchedTokenCount === 1) ||
    (activeTokens.length === 2 &&
      matchedTokenCount >= 1 &&
      activeTokens.some((t) => stripArabicDefinitePrefix(t).length >= 4 && normHay.includes(stripArabicDefinitePrefix(t)))) ||
    (activeTokens.length >= 2 && ratio >= 0.6);

  if (!matched) {
    return {
      matched: false,
      exactPhrase: false,
      substringMatch: substringHit,
      matchedTokenCount,
      totalQueryTokens: activeTokens.length,
      score: 0,
    };
  }

  let score = 0;
  if (exactPhrase) score += 65;
  score += matchedTokenCount * 18;
  if (ratio === 1) score += 25;

  return {
    matched: true,
    exactPhrase,
    substringMatch: exactPhrase || substringHit,
    matchedTokenCount,
    totalQueryTokens: activeTokens.length,
    score,
  };
}

export function formatHadithForCopy(params: {
  kitabNama: string;
  noHadith: string;
  bab: string;
  sanadArab: string;
  sanadTerjemahan: string;
  matanArab: string;
  terjemahan: string;
  status: string;
  hideSanad: boolean;
  hideHarakat: boolean;
  mode?: 'lengkap' | 'arab' | 'melayu';
}): string {
  const mode = params.mode ?? 'lengkap';
  const sanad = params.hideHarakat ? stripHarakat(params.sanadArab) : params.sanadArab;
  const matan = params.hideHarakat ? stripHarakat(params.matanArab) : params.matanArab;

  if (mode === 'arab') {
    return params.hideSanad
      ? `${matan}\n\n[${params.kitabNama} — No. ${params.noHadith}]`
      : `${sanad}\n${matan}\n\n[${params.kitabNama} — No. ${params.noHadith}]`;
  }

  if (mode === 'melayu') {
    const body = params.hideSanad
      ? params.terjemahan
      : `${params.sanadTerjemahan}\n\n"${params.terjemahan}"`;
    return `${body}\n\n[${params.kitabNama} · No. ${params.noHadith} · ${params.bab} · Darjat: ${params.status}]`;
  }

  const lines = [
    `${params.kitabNama} — Hadis No. ${params.noHadith} (${params.bab})`,
    `Darjat Hadis: ${params.status}`,
    '',
  ];

  if (!params.hideSanad) {
    lines.push('Sanad (Arab):', sanad, '', 'Terjemahan Sanad (Bahasa Malaysia):', params.sanadTerjemahan, '');
  }

  lines.push('Matan (Arab):', matan, '', 'Terjemahan Matan (Bahasa Malaysia):', params.terjemahan);
  return lines.join('\n');
}
