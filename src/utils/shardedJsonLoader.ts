/**
 * Transparent loader for single, sharded, or Turath.io CDN-hydrated JSON book files.
 * - Large multi-volume books (> 18 MB) with `parts: string[]` fetch and concatenate part files.
 * - Books with `turath_remote_hydrate: true` and `turath_id` keep their full TOC (`senarai_tajuk`),
 *   metadata, and opening preview pages locally while hydrating full `halaman` on-demand from
 *   `https://files.turath.io/books-v3/${turath_id}.json`.
 */

export interface ShardedJsonResult<T = Record<string, unknown>> {
  data: T;
  byteSize: number;
  partCount: number;
}

const hydratedTurathMemoryCache = new Map<string, Record<string, unknown>[]>();
const inflightTurathHydrations = new Map<string, Promise<Record<string, unknown>[]>>();

function rememberHydratedTurathPages(cacheKey: string, pages: Record<string, unknown>[]): void {
  if (hydratedTurathMemoryCache.has(cacheKey)) {
    hydratedTurathMemoryCache.delete(cacheKey);
  }
  hydratedTurathMemoryCache.set(cacheKey, pages);
  while (hydratedTurathMemoryCache.size > 6) {
    const oldestKey = hydratedTurathMemoryCache.keys().next().value;
    if (oldestKey === undefined) break;
    hydratedTurathMemoryCache.delete(oldestKey);
  }
}

function normalizeUrl(url: string): string {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '/';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('/')) {
    return trimmed;
  }
  return `/${trimmed}`;
}

async function fetchJsonWithSize(
  url: string,
  init?: RequestInit
): Promise<{ parsed: unknown; bytes: number }> {
  const res = await fetch(normalizeUrl(url), {
    ...init,
    headers: {
      Accept: 'application/json',
      'X-Turath-Client-Hydrate': '1',
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    throw new Error(`Gagal memuatkan fail kitab (${res.status}): ${url}`);
  }
  const text = await res.text();
  const bytes = new Blob([text]).size;
  return {
    parsed: JSON.parse(text) as unknown,
    bytes,
  };
}

function attachBundledTranslationsToPages(
  pages: Record<string, unknown>[],
  rootObj: Record<string, unknown>
): Record<string, unknown>[] {
  const terjByPageRaw = rootObj.terjemahan_by_page;
  const terjByPage =
    terjByPageRaw && typeof terjByPageRaw === 'object' && !Array.isArray(terjByPageRaw)
      ? (terjByPageRaw as Record<string, unknown>)
      : null;

  const tajukMsByPageRaw = rootObj.tajuk_melayu_by_page;
  const tajukMsByPage =
    tajukMsByPageRaw && typeof tajukMsByPageRaw === 'object' && !Array.isArray(tajukMsByPageRaw)
      ? (tajukMsByPageRaw as Record<string, unknown>)
      : null;

  if (!terjByPage && !tajukMsByPage) return pages;

  return pages.map((page, idx) => {
    const tPage = Number(page.turath_page) || idx + 1;
    const key = String(tPage);
    const bundledMs =
      typeof terjByPage?.[key] === 'string' && String(terjByPage[key]).trim()
        ? String(terjByPage[key]).trim()
        : '';
    const bundledTitleMs =
      typeof tajukMsByPage?.[key] === 'string' && String(tajukMsByPage[key]).trim()
        ? String(tajukMsByPage[key]).trim()
        : '';

    const next = { ...page };
    if (bundledMs && !String(next.terjemahan_melayu || '').trim()) {
      next.terjemahan_melayu = bundledMs;
    }
    if (bundledTitleMs && !String(next.tajuk_melayu || '').trim()) {
      next.tajuk_melayu = bundledTitleMs;
    }
    return next;
  });
}

async function hydrateTurathPagesFromCdn(
  rootObj: Record<string, unknown>
): Promise<Record<string, unknown>[]> {
  const turathId = Number(rootObj.turath_id || rootObj.turathId || 0);
  if (!turathId || !Number.isFinite(turathId)) {
    const fallbackPages = Array.isArray(rootObj.halaman)
      ? (rootObj.halaman as Record<string, unknown>[])
      : [];
    return attachBundledTranslationsToPages(fallbackPages, rootObj);
  }

  const bookId = String(rootObj.id || 'kitab');
  const cacheKey = `${bookId}:${turathId}`;

  const cached = hydratedTurathMemoryCache.get(cacheKey);
  if (cached && cached.length > 0) {
    rememberHydratedTurathPages(cacheKey, cached);
    return cached;
  }

  const inflight = inflightTurathHydrations.get(cacheKey);
  if (inflight) {
    return inflight;
  }

  const promise = (async () => {
    const cdnUrl =
      typeof rootObj.turath_cdn_url === 'string' && rootObj.turath_cdn_url.startsWith('https://')
        ? rootObj.turath_cdn_url
        : `https://files.turath.io/books-v3/${turathId}.json`;

    const res = await fetch(cdnUrl, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} dari CDN Turath (${turathId})`);
    }
    const raw = (await res.json()) as {
      pages?: Array<{ text?: string; vol?: string | number; page?: number }>;
    };
    const rawPages = Array.isArray(raw?.pages) ? raw.pages : [];
    if (rawPages.length === 0) {
      const fallbackPages = Array.isArray(rootObj.halaman)
        ? (rootObj.halaman as Record<string, unknown>[])
        : [];
      return attachBundledTranslationsToPages(fallbackPages, rootObj);
    }

    const tocList = Array.isArray(rootObj.senarai_tajuk) ? rootObj.senarai_tajuk : [];
    const tocByTurathPage = new Map<
      number,
      { bab_id: string; tajuk: string; tajuk_melayu?: string }
    >();

    for (let idx = 0; idx < tocList.length; idx += 1) {
      const t = tocList[idx] as Record<string, unknown>;
      const secId = String(t?.section_id || '');
      const match = secId.match(/(\d+)$/);
      const tPage = match ? Number(match[1]) : 0;
      if (tPage > 0 && !tocByTurathPage.has(tPage)) {
        const rawTocId = String(t?.id || `${bookId}-toc-${idx + 1}`);
        const babId = rawTocId.includes('-toc-')
          ? rawTocId.replace('-toc-', '-bab-')
          : rawTocId;
        const tajukMelayu =
          typeof t?.tajuk_melayu === 'string' && t.tajuk_melayu.trim()
            ? t.tajuk_melayu.trim()
            : undefined;
        tocByTurathPage.set(tPage, {
          bab_id: babId,
          tajuk: String(t?.tajuk || ''),
          tajuk_melayu: tajukMelayu,
        });
      }
    }

    const existingHalaman = Array.isArray(rootObj.halaman)
      ? (rootObj.halaman as Record<string, unknown>[])
      : [];
    const existingByTurathPage = new Map<number, Record<string, unknown>>();
    const existingByVolPage = new Map<string, Record<string, unknown>>();
    for (let idx = 0; idx < existingHalaman.length; idx += 1) {
      const ex = existingHalaman[idx];
      const exTp = Number(ex.turath_page || 0);
      if (exTp > 0) existingByTurathPage.set(exTp, ex);
      const exVol = Number(ex.jilid ?? 1);
      const exPg = Number(ex.muka_surat ?? 0);
      if (exPg > 0) existingByVolPage.set(`${exVol}:${exPg}`, ex);
    }

    const terjByPageRaw = rootObj.terjemahan_by_page;
    const terjByPage =
      terjByPageRaw && typeof terjByPageRaw === 'object' && !Array.isArray(terjByPageRaw)
        ? (terjByPageRaw as Record<string, unknown>)
        : null;

    const tajukMsByPageRaw = rootObj.tajuk_melayu_by_page;
    const tajukMsByPage =
      tajukMsByPageRaw && typeof tajukMsByPageRaw === 'object' && !Array.isArray(tajukMsByPageRaw)
        ? (tajukMsByPageRaw as Record<string, unknown>)
        : null;

    const sampleFirstId = String(existingHalaman[0]?.id || '');
    const idPrefix =
      typeof rootObj.id_prefix === 'string' && rootObj.id_prefix
        ? rootObj.id_prefix
        : sampleFirstId
          ? sampleFirstId.replace(/\d+$/, '')
          : `${bookId}-sec-`;

    let currentBabId = tocByTurathPage.get(1)?.bab_id || `${bookId}-bab-1`;
    let currentTajuk =
      tocByTurathPage.get(1)?.tajuk ||
      String(rootObj.nama_arab || rootObj.nama_melayu || 'مقدمة');
    let currentTajukMelayu = tocByTurathPage.get(1)?.tajuk_melayu || '';

    const hydrated: Record<string, unknown>[] = new Array(rawPages.length);
    for (let i = 0; i < rawPages.length; i += 1) {
      const p = rawPages[i];
      const turathPage = i + 1;
      const tocHit = tocByTurathPage.get(turathPage);
      if (tocHit) {
        currentBabId = tocHit.bab_id;
        currentTajuk = tocHit.tajuk;
        currentTajukMelayu = tocHit.tajuk_melayu || '';
      }

      const cleanedText = String(p?.text || '')
        .replace(/<span[^>]*data-type=["']?title["']?[^>]*>([\s\S]*?)<\/span>/gi, '【$1】')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
        .trim();

      const splitParts = cleanedText.split(/\n_{3,}\n/);
      const teksArab = (splitParts[0] || '').trim();
      const notaKaki = splitParts.length > 1 ? splitParts.slice(1).join('\n').trim() : '';
      const rawVol = p?.vol;
      const jilid =
        rawVol === 'المقدمة' || rawVol === 'مقدمة' || rawVol === 0 || rawVol === '0'
          ? 0
          : Number(rawVol) || 1;
      const mukaSurat = Number(p?.page) || turathPage;

      const existingMatch =
        existingByTurathPage.get(turathPage) || existingByVolPage.get(`${jilid}:${mukaSurat}`);

      const mapTranslation =
        typeof terjByPage?.[String(turathPage)] === 'string'
          ? String(terjByPage[String(turathPage)]).trim()
          : '';
      const existingTranslation =
        typeof existingMatch?.terjemahan_melayu === 'string'
          ? String(existingMatch.terjemahan_melayu).trim()
          : '';
      const resolvedTranslation = mapTranslation || existingTranslation;

      const mapTitleMs =
        typeof tajukMsByPage?.[String(turathPage)] === 'string'
          ? String(tajukMsByPage[String(turathPage)]).trim()
          : '';
      const existingTitleMs =
        typeof existingMatch?.tajuk_melayu === 'string'
          ? String(existingMatch.tajuk_melayu).trim()
          : '';
      const resolvedTitleMs = mapTitleMs || existingTitleMs || currentTajukMelayu;

      const pageRecord: Record<string, unknown> = {
        id: `${idPrefix}${turathPage}`,
        jilid,
        muka_surat: mukaSurat,
        turath_page: turathPage,
        bab_id: currentBabId,
        tajuk: currentTajuk,
        teks_arab: teksArab,
        sumber_halaman: `https://app.turath.io/book/${turathId}/${turathPage}`,
      };
      if (resolvedTitleMs) {
        pageRecord.tajuk_melayu = resolvedTitleMs;
      }
      if (resolvedTranslation) {
        pageRecord.terjemahan_melayu = resolvedTranslation;
      }
      if (notaKaki) {
        pageRecord.nota_kaki = notaKaki;
      }
      hydrated[i] = pageRecord;
    }

    rememberHydratedTurathPages(cacheKey, hydrated);
    return hydrated;
  })().finally(() => {
    inflightTurathHydrations.delete(cacheKey);
  });

  inflightTurathHydrations.set(cacheKey, promise);
  return promise;
}

export async function fetchShardedBookJsonWithStats<T = Record<string, unknown>>(
  url: string,
  init?: RequestInit & { skipRemoteTurathHydrate?: boolean }
): Promise<ShardedJsonResult<T>> {
  const { parsed: rootRaw, bytes: rootBytes } = await fetchJsonWithSize(url, init);

  if (!rootRaw || typeof rootRaw !== 'object' || Array.isArray(rootRaw)) {
    return {
      data: rootRaw as T,
      byteSize: rootBytes,
      partCount: 1,
    };
  }

  const rootObj = rootRaw as Record<string, unknown>;

  // Hydrate full halaman from Turath.io CDN when book uses external CDN hydration (unless skipped for fast local pack caching)
  if (
    !init?.skipRemoteTurathHydrate &&
    rootObj.turath_remote_hydrate === true &&
    (rootObj.turath_id || rootObj.turathId)
  ) {
    try {
      const fullHalaman = await hydrateTurathPagesFromCdn(rootObj);
      if (fullHalaman.length > 0) {
        const hydratedObj: Record<string, unknown> = {
          ...rootObj,
          turath_remote_hydrate: false,
          halaman: fullHalaman,
        };
        delete hydratedObj.terjemahan_by_page;
        delete hydratedObj.tajuk_melayu_by_page;
        return {
          data: hydratedObj as T,
          byteSize: rootBytes + fullHalaman.length * 1650,
          partCount: 1,
        };
      }
    } catch {
      // Fallback gracefully to bundled preview pages in rootObj.halaman if offline
      if (Array.isArray(rootObj.halaman)) {
        const enrichedFallback = attachBundledTranslationsToPages(
          rootObj.halaman as Record<string, unknown>[],
          rootObj
        );
        return {
          data: {
            ...rootObj,
            halaman: enrichedFallback,
          } as T,
          byteSize: rootBytes,
          partCount: 1,
        };
      }
    }
  }

  const parts = Array.isArray(rootObj.parts)
    ? rootObj.parts.filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
    : [];

  if (parts.length === 0) {
    if (Array.isArray(rootObj.halaman) && rootObj.terjemahan_by_page) {
      const enrichedHalaman = attachBundledTranslationsToPages(
        rootObj.halaman as Record<string, unknown>[],
        rootObj
      );
      return {
        data: {
          ...rootObj,
          halaman: enrichedHalaman,
        } as T,
        byteSize: rootBytes,
        partCount: 1,
      };
    }
    return {
      data: rootObj as T,
      byteSize: rootBytes,
      partCount: 1,
    };
  }

  // Preserve query string (e.g. cache-busting ?v=...) on part fetches when present
  const queryIdx = url.indexOf('?');
  const querySuffix = queryIdx >= 0 ? url.slice(queryIdx) : '';

  const partResults: Array<{ parsed: unknown; bytes: number }> = new Array(parts.length);
  const CONCURRENCY = 4;

  for (let i = 0; i < parts.length; i += CONCURRENCY) {
    const slice = parts.slice(i, i + CONCURRENCY);
    const fetched = await Promise.all(
      slice.map((partUrl) => {
        const fullPartUrl =
          querySuffix && !partUrl.includes('?') ? `${partUrl}${querySuffix}` : partUrl;
        return fetchJsonWithSize(fullPartUrl, init);
      })
    );
    for (let j = 0; j < fetched.length; j += 1) {
      partResults[i + j] = fetched[j];
    }
  }

  let totalBytes = rootBytes;
  const mergedHalaman: unknown[] = Array.isArray(rootObj.halaman) ? [...rootObj.halaman] : [];
  const mergedHadiths: unknown[] = Array.isArray(rootObj.hadiths) ? [...rootObj.hadiths] : [];
  const mergedEntries: unknown[] = Array.isArray(rootObj.entries) ? [...rootObj.entries] : [];

  let sawHalaman = Array.isArray(rootObj.halaman);
  let sawHadiths = Array.isArray(rootObj.hadiths);
  let sawEntries = Array.isArray(rootObj.entries);

  for (const partRes of partResults) {
    totalBytes += partRes.bytes;
    const part = partRes.parsed;
    if (Array.isArray(part)) {
      if (sawHadiths) {
        mergedHadiths.push(...part);
      } else if (sawEntries) {
        mergedEntries.push(...part);
      } else {
        sawHalaman = true;
        mergedHalaman.push(...part);
      }
      continue;
    }
    if (part && typeof part === 'object') {
      const pObj = part as Record<string, unknown>;
      if (Array.isArray(pObj.halaman)) {
        sawHalaman = true;
        mergedHalaman.push(...pObj.halaman);
      }
      if (Array.isArray(pObj.hadiths)) {
        sawHadiths = true;
        mergedHadiths.push(...pObj.hadiths);
      }
      if (Array.isArray(pObj.entries)) {
        sawEntries = true;
        mergedEntries.push(...pObj.entries);
      }
    }
  }

  const merged: Record<string, unknown> = {
    ...rootObj,
  };
  if (sawHalaman) merged.halaman = mergedHalaman;
  if (sawHadiths) merged.hadiths = mergedHadiths;
  if (sawEntries) merged.entries = mergedEntries;

  return {
    data: merged as T,
    byteSize: totalBytes,
    partCount: parts.length + 1,
  };
}

export async function fetchShardedBookJson<T = Record<string, unknown>>(
  url: string,
  init?: RequestInit
): Promise<T> {
  const { data } = await fetchShardedBookJsonWithStats<T>(url, init);
  return data;
}

/**
 * Mengimbas fail JSON berpecah (sharded) satu bahagian (shard) pada satu masa secara berperingkat
 * tanpa menggabungkan kesemua puluhan ribu rekod ke dalam RAM sekaligus.
 * Berhenti serta-merta jika `isCancelled()` atau `shouldStop()` memulangkan `true`.
 */
export async function streamShardedBookArrayAsync<T = Record<string, unknown>>(
  url: string,
  options: {
    arrayKeys?: string[];
    isCancelled?: () => boolean;
    shouldStop?: () => boolean;
    onChunk: (records: T[], rootMeta: Record<string, unknown> | null, chunkIndex: number) => Promise<void> | void;
    init?: RequestInit;
  }
): Promise<{ chunksProcessed: number; recordsYielded: number }> {
  const arrayKeys = options.arrayKeys ?? ['hadiths', 'halaman', 'entries', 'data', 'items', 'records'];
  let chunksProcessed = 0;
  let recordsYielded = 0;

  if (options.isCancelled?.() || options.shouldStop?.()) {
    return { chunksProcessed, recordsYielded };
  }

  const { parsed: root } = await fetchJsonWithSize(url, options.init);
  if (options.isCancelled?.() || options.shouldStop?.()) {
    return { chunksProcessed, recordsYielded };
  }

  if (Array.isArray(root)) {
    const arr = root as T[];
    if (arr.length > 0) {
      await options.onChunk(arr, null, 0);
      chunksProcessed = 1;
      recordsYielded = arr.length;
    }
    return { chunksProcessed, recordsYielded };
  }

  if (!root || typeof root !== 'object') {
    return { chunksProcessed, recordsYielded };
  }

  const rootObj = root as Record<string, unknown>;
  const extractArrayFromObj = (obj: Record<string, unknown>): T[] | null => {
    for (let i = 0; i < arrayKeys.length; i++) {
      const val = obj[arrayKeys[i]];
      if (Array.isArray(val) && val.length > 0) {
        return val as T[];
      }
    }
    return null;
  };

  const rootArr = extractArrayFromObj(rootObj);
  if (rootArr && rootArr.length > 0) {
    await options.onChunk(rootArr, rootObj, chunksProcessed);
    chunksProcessed += 1;
    recordsYielded += rootArr.length;
  }

  if (options.isCancelled?.() || options.shouldStop?.()) {
    return { chunksProcessed, recordsYielded };
  }

  const parts = Array.isArray(rootObj.parts)
    ? rootObj.parts.filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
    : [];

  if (parts.length === 0) {
    return { chunksProcessed, recordsYielded };
  }

  const queryIdx = url.indexOf('?');
  const querySuffix = queryIdx >= 0 ? url.slice(queryIdx) : '';

  for (let i = 0; i < parts.length; i++) {
    if (options.isCancelled?.() || options.shouldStop?.()) break;
    const partUrl = parts[i];
    const fullPartUrl =
      querySuffix && !partUrl.includes('?') ? `${partUrl}${querySuffix}` : partUrl;
    try {
      const { parsed: part } = await fetchJsonWithSize(fullPartUrl, options.init);
      if (options.isCancelled?.() || options.shouldStop?.()) break;

      let chunkArr: T[] | null = null;
      if (Array.isArray(part)) {
        chunkArr = part as T[];
      } else if (part && typeof part === 'object') {
        chunkArr = extractArrayFromObj(part as Record<string, unknown>);
      }

      if (chunkArr && chunkArr.length > 0) {
        await options.onChunk(chunkArr, rootObj, chunksProcessed);
        chunksProcessed += 1;
        recordsYielded += chunkArr.length;
      }
      chunkArr = null;
    } catch {
      // Abaikan shard individu jika gagal dimuatkan
    }
  }

  return { chunksProcessed, recordsYielded };
}

