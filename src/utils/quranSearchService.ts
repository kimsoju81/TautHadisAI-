import { OFFLINE_SURAHS, SURAH_LIST, type QuranAyah, type SurahMeta } from '../data/quranData';

export interface QuranAyahSearchResult {
  surahNum: number;
  surahName: string;
  ayahNum: number;
  arabic: string;
  malay: string;
  score: number;
  source: 'offline' | 'online_cloud';
}

const memoryVerseCache = new Map<string, QuranAyah>();
const queryResultCache = new Map<string, QuranAyahSearchResult[]>();
const inflightQueries = new Map<string, Promise<QuranAyahSearchResult[]>>();

// Normalize string for fast flexible matching (strip accents, case, punctuation)
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\w\s\u0600-\u06FF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Direct synchronous search across all embedded & cached Quran verses
 */
export function searchOfflineQuranVerses(rawQuery: string): QuranAyahSearchResult[] {
  const normQuery = normalizeText(rawQuery);
  if (!normQuery) return [];

  const results: QuranAyahSearchResult[] = [];
  const seen = new Set<string>();

  // Check direct reference like "2:102" or "113:4"
  const refMatch = rawQuery.match(/\b(\d{1,3}):(\d{1,3})\b/);
  if (refMatch) {
    const sNum = Number(refMatch[1]);
    const aNum = Number(refMatch[2]);
    const meta = SURAH_LIST.find((s) => s.number === sNum);
    const offlineList = OFFLINE_SURAHS[sNum] ?? [];
    const directAyah = offlineList.find((v) => v.ayahNumber === aNum) ?? memoryVerseCache.get(`${sNum}:${aNum}`);
    if (meta) {
      const key = `${sNum}:${aNum}`;
      seen.add(key);
      results.push({
        surahNum: sNum,
        surahName: meta.nameMelayu,
        ayahNum: aNum,
        arabic: directAyah?.arabic ?? `[Surah ${meta.nameArab} Ayat ${aNum}]`,
        malay: directAyah?.malay ?? `Rujukan ayat Surah ${meta.nameMelayu} (${sNum}:${aNum}). Buka modul Al-Quran untuk membaca teks penuh.`,
        score: 100,
        source: 'offline',
      });
    }
  }

  // Search embedded OFFLINE_SURAHS
  Object.entries(OFFLINE_SURAHS).forEach(([sNumStr, ayahs]) => {
    const sNum = Number(sNumStr);
    const meta = SURAH_LIST.find((s) => s.number === sNum);
    for (const ay of ayahs) {
      const key = `${sNum}:${ay.ayahNumber}`;
      if (seen.has(key)) continue;

      const hay = normalizeText(
        `${meta?.nameMelayu ?? ''} ${meta?.nameArab ?? ''} ${sNum}:${ay.ayahNumber} ${ay.arabic} ${ay.malay}`
      );
      if (hay.includes(normQuery)) {
        seen.add(key);
        let score = 20;
        if (normalizeText(ay.malay).includes(normQuery)) score += 30;
        if (normalizeText(ay.arabic).includes(normQuery)) score += 40;
        results.push({
          surahNum: sNum,
          surahName: meta?.nameMelayu ?? `Surah ${sNum}`,
          ayahNum: ay.ayahNumber,
          arabic: ay.arabic,
          malay: ay.malay,
          score,
          source: 'offline',
        });
      }
    }
  });

  // Search dynamically cached verses in memory
  memoryVerseCache.forEach((ay, key) => {
    if (seen.has(key)) return;
    const meta = SURAH_LIST.find((s) => s.number === ay.surahNumber);
    const hay = normalizeText(
      `${meta?.nameMelayu ?? ''} ${meta?.nameArab ?? ''} ${ay.surahNumber}:${ay.ayahNumber} ${ay.arabic} ${ay.malay}`
    );
    if (hay.includes(normQuery)) {
      seen.add(key);
      results.push({
        surahNum: ay.surahNumber,
        surahName: meta?.nameMelayu ?? `Surah ${ay.surahNumber}`,
        ayahNum: ay.ayahNumber,
        arabic: ay.arabic,
        malay: ay.malay,
        score: 35,
        source: 'online_cloud',
      });
    }
  });

  // Search ALL 114 Surahs & 30 Juzuks metadata (so surahs without embedded full text remain searchable offline)
  const juzukMatch = normQuery.match(/\bjuz(?:uk)?\s*(\d{1,2})\b/i);
  const requestedJuzuk = juzukMatch ? Number(juzukMatch[1]) : null;
  const normNoPrefix = normQuery.replace(/^(?:surah\s+)?(?:al|an|ar|as|asy|at|az|adz)\s+/, '').trim();

  for (const meta of SURAH_LIST) {
    const firstKey = `${meta.number}:1`;
    if (seen.has(firstKey)) continue;

    const juzukHit =
      requestedJuzuk !== null &&
      requestedJuzuk >= 1 &&
      requestedJuzuk <= 30 &&
      requestedJuzuk >= meta.juzukStart &&
      requestedJuzuk <= meta.juzukEnd;

    const metaHay = normalizeText(
      `surah ${meta.number} ${meta.nameMelayu} ${meta.nameMelayu.replace(/-/g, ' ')} ${meta.nameArab} ${meta.meaningMelayu} ${meta.revelationType} juzuk ${meta.juzukStart} juzuk ${meta.juzukEnd}`
    );
    const namePlain = normalizeText(meta.nameMelayu.replace(/-/g, ' '));
    const nameNoPrefix = namePlain.replace(/^(?:al|an|ar|as|asy|at|az|adz)\s+/, '').trim();
    const arabNameNorm = normalizeText(meta.nameArab);

    const directHit =
      juzukHit ||
      metaHay.includes(normQuery) ||
      (normNoPrefix.length >= 3 && (nameNoPrefix === normNoPrefix || namePlain.includes(normNoPrefix))) ||
      (arabNameNorm.length >= 2 && normQuery.length >= 2 && arabNameNorm.includes(normQuery));

    if (directHit) {
      seen.add(firstKey);
      const firstOffline = OFFLINE_SURAHS[meta.number]?.[0] ?? memoryVerseCache.get(firstKey);
      const juzukLabel =
        meta.juzukStart === meta.juzukEnd
          ? `Juzuk ${meta.juzukStart}`
          : `Juzuk ${meta.juzukStart}–${meta.juzukEnd}`;
      results.push({
        surahNum: meta.number,
        surahName: meta.nameMelayu,
        ayahNum: firstOffline?.ayahNumber ?? 1,
        arabic: firstOffline?.arabic ?? `سُورَةُ ${meta.nameArab}`,
        malay:
          firstOffline?.malay ??
          `Surah ${meta.nameMelayu} (${meta.meaningMelayu}) · ${meta.ayahCount} Ayat · ${juzukLabel} · ${meta.revelationType}. Klik untuk membuka teks penuh dalam Modul Al-Quran.`,
        score: juzukHit ? 42 : namePlain.includes(normQuery) || arabNameNorm.includes(normQuery) ? 55 : 28,
        source: 'offline',
      });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}

/**
 * Asynchronous Quran search that combines offline verses with online full Quran search
 * (api.alquran.cloud 6,236 verses in Bahasa Melayu ms.basmeih & Arabic quran-simple-clean)
 */
export async function searchQuranVersesAsync(rawQuery: string): Promise<QuranAyahSearchResult[]> {
  const normQuery = normalizeText(rawQuery);
  if (!normQuery) return [];

  const cached = queryResultCache.get(normQuery);
  if (cached) return cached;

  const inflight = inflightQueries.get(normQuery);
  if (inflight) return inflight;

  const req = (async () => {
    // 1. Dapatkan hasil luar talian serta merta
    const offlineMatches = searchOfflineQuranVerses(rawQuery);

    // 2. Jika tiada talian, simpan dan pulangkan hasil luar talian
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      queryResultCache.set(normQuery, offlineMatches);
      inflightQueries.delete(normQuery);
      return offlineMatches;
    }

    // 3. Cari secara langsung dalam Al-Quran Cloud API (quran-simple-clean untuk Arab, ms.basmeih untuk BM)
    try {
      const cleanTerm = rawQuery
        .replace(/[^\w\s\u0600-\u06FF]/g, '')
        .trim()
        .slice(0, 50);

      if (cleanTerm.length >= 2) {
        const hasArabic = /[\u0600-\u06FF]/.test(cleanTerm);
        const searchTerm = hasArabic
          ? cleanTerm.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
          : cleanTerm;
        const edition = hasArabic ? 'quran-simple-clean' : 'ms.basmeih';

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);

        const res = await fetch(
          `https://api.alquran.cloud/v1/search/${encodeURIComponent(searchTerm)}/all/${edition}`,
          { signal: controller.signal }
        );
        clearTimeout(timeoutId);

        if (res.ok) {
          const json = await res.json();
          const matches = json?.data?.matches;
          if (Array.isArray(matches) && matches.length > 0) {
            const seenKeys = new Set(offlineMatches.map((m) => `${m.surahNum}:${m.ayahNum}`));
            const cloudResults: QuranAyahSearchResult[] = [];

            for (const m of matches.slice(0, 40)) {
              const sNum = m.surah?.number;
              const aNum = m.numberInSurah;
              if (!sNum || !aNum) continue;

              const key = `${sNum}:${aNum}`;
              const meta = SURAH_LIST.find((s) => s.number === sNum);
              const existingAyah =
                memoryVerseCache.get(key) ?? OFFLINE_SURAHS[sNum]?.find((v) => v.ayahNumber === aNum);

              const arabicText = hasArabic
                ? m.text ?? existingAyah?.arabic ?? `[سُورَةُ ${meta?.nameArab ?? sNum} - الآية ${aNum}]`
                : existingAyah?.arabic ?? `[سُورَةُ ${meta?.nameArab ?? sNum} - الآية ${aNum}]`;

              const malayText = hasArabic
                ? existingAyah?.malay ??
                  `Padanan ayat Arab daripada Surah ${meta?.nameMelayu ?? sNum} (${sNum}:${aNum}). Klik untuk membaca terjemahan penuh.`
                : m.text ?? existingAyah?.malay ?? '';

              memoryVerseCache.set(key, {
                surahNumber: sNum,
                ayahNumber: aNum,
                arabic: arabicText,
                malay: malayText,
              });

              if (!seenKeys.has(key)) {
                seenKeys.add(key);
                cloudResults.push({
                  surahNum: sNum,
                  surahName: meta?.nameMelayu ?? m.surah?.name ?? `Surah ${sNum}`,
                  ayahNum: aNum,
                  arabic: arabicText,
                  malay: malayText,
                  score: 50,
                  source: 'online_cloud',
                });
              }
            }

            const combined = [...offlineMatches, ...cloudResults].sort((a, b) => b.score - a.score);
            queryResultCache.set(normQuery, combined);
            inflightQueries.delete(normQuery);
            return combined;
          }
        }
      }
    } catch {
      // Abaikan ralat rangkaian dan gunakan offline matches
    }

    queryResultCache.set(normQuery, offlineMatches);
    inflightQueries.delete(normQuery);
    return offlineMatches;
  })();

  inflightQueries.set(normQuery, req);
  return req;
}
