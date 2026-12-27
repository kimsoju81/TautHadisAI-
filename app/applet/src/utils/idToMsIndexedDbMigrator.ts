/**
 * Utility Pelayar (Browser) untuk migrasi IndexedDB Indonesia (ID) ke Bahasa Melayu (MS)
 * Menggunakan indexedDB.open() dengan transaksi readwrite, cursor iteration, dan batch update.
 */

import { MAPPING_TABLE } from '../../scripts/translateCorpusIdToMs.js';

export function matchCase(original: string, replacement: string): string {
  if (original === original.toUpperCase() && original !== original.toLowerCase()) {
    return replacement.toUpperCase();
  }
  if (original[0] === original[0].toUpperCase() && original.slice(1) === original.slice(1).toLowerCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1).toLowerCase();
  }
  if (original === original.toLowerCase()) {
    return replacement.toLowerCase();
  }
  return replacement;
}

export interface TranslationStats {
  totalReplaced: number;
  breakdown: Record<string, number>;
}

export function translateText(text: string, stats: TranslationStats): string {
  if (typeof text !== 'string') return text;
  let updated = text;

  for (const item of MAPPING_TABLE) {
    const escapedId = item.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escapedId}\\b`, 'gi');

    updated = updated.replace(regex, (match) => {
      const res = matchCase(match, item.ms);
      stats.totalReplaced++;
      stats.breakdown[item.id] = (stats.breakdown[item.id] || 0) + 1;
      return res;
    });
  }

  return updated;
}

export function recursiveTranslate<T>(node: T, stats: TranslationStats): T {
  if (node === null || typeof node !== 'object') {
    if (typeof node === 'string') {
      return translateText(node, stats) as unknown as T;
    }
    return node;
  }

  if (Array.isArray(node)) {
    return node.map((item) => recursiveTranslate(item, stats)) as unknown as T;
  }

  const result: Record<string, any> = {};
  for (const [key, val] of Object.entries(node as Record<string, any>)) {
    // SYARAT: JANGAN ubah nama kunci (keys), ID, URL, atau metadata sistem.
    if (key === 'id' || key === '_id' || key === 'url' || key === 'slug' || key === 'key') {
      result[key] = val;
    } else {
      result[key] = recursiveTranslate(val, stats);
    }
  }
  return result as T;
}

/**
 * Fungsi IndexedDB migration dengan cursor dan transaksi readwrite
 */
export async function migrateIndexedDbToMalay(
  dbName: string,
  storeName: string,
  onProgress?: (processed: number, modified: number) => void
): Promise<{ modifiedCount: number; stats: TranslationStats }> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(dbName);

    request.onerror = () => reject(request.error);
    request.onsuccess = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(storeName)) {
        resolve({ modifiedCount: 0, stats: { totalReplaced: 0, breakdown: {} } });
        return;
      }

      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const cursorRequest = store.openCursor();

      let modifiedCount = 0;
      let processedCount = 0;
      const stats: TranslationStats = { totalReplaced: 0, breakdown: {} };

      cursorRequest.onsuccess = (e) => {
        const cursor = (e.target as IDBRequest<IDBCursorWithValue>).result;
        if (cursor) {
          processedCount++;
          const record = cursor.value;
          const translatedRecord = recursiveTranslate(record, stats);

          if (JSON.stringify(record) !== JSON.stringify(translatedRecord)) {
            const updateReq = cursor.update(translatedRecord);
            updateReq.onsuccess = () => {
              modifiedCount++;
              if (onProgress) onProgress(processedCount, modifiedCount);
            };
          } else {
            if (onProgress) onProgress(processedCount, modifiedCount);
          }
          cursor.continue();
        } else {
          resolve({ modifiedCount, stats });
        }
      };

      cursorRequest.onerror = () => reject(cursorRequest.error);
    };
  });
}
