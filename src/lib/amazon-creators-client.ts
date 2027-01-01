import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_SEARCH_QUERIES_PER_BUNDLE = 6;
const MAX_ASINS_PER_BUNDLE = 10;
const MEMORY_CACHE_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  ok: boolean;
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  fetchedAt: string | null;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function readCache<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function writeCache<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + MEMORY_CACHE_TTL_MS });
}

function dedupeRequest<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const existing = inFlightRequests.get(key) as Promise<T> | undefined;
  if (existing) return existing;
  const promise = fn().finally(() => {
    inFlightRequests.delete(key);
  });
  inFlightRequests.set(key, promise);
  return promise;
}

function chunkArray<T>(list: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < list.length; i += size) {
    chunks.push(list.slice(i, i + size));
  }
  return chunks;
}

export function formatFetchedAtES(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Madrid",
    }).format(date);
  } catch {
    return null;
  }
}

export async function fetchAmazonBundle(params: {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
  partnerTag?: string;
}): Promise<AmazonBundleResult> {
  const country = params.country || "ES";
  if (country !== "ES") {
    return {
      ok: true,
      live: false,
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
      fetchedAt: null,
    };
  }

  const partnerTag = params.partnerTag || AMAZON_TAG_ES;
  const cleanAsins = Array.from(
    new Set(
      (params.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (params.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVarAsin = String(params.variationAsin || "").trim().toUpperCase();
  const validVarAsin = ASIN_RE.test(cleanVarAsin) ? cleanVarAsin : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = readCache(itemCache, `${country}:${partnerTag}:${asin}`);
    if (cached !== undefined) {
      if (cached) items[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = readCache(searchCache, `${country}:${partnerTag}:${q.toLowerCase()}`);
    if (cached !== undefined) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needsVariations = false;
  if (validVarAsin) {
    const cachedVar = readCache(variationCache, `${country}:${partnerTag}:${validVarAsin}`);
    if (cachedVar !== undefined) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needsVariations = true;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_BUNDLE);
  const queryChunks = chunkArray(missingQueries, MAX_SEARCH_QUERIES_PER_BUNDLE);
  const totalBatches = Math.max(asinChunks.length, queryChunks.length, needsVariations ? 1 : 0);

  if (totalBatches > 0) {
    const batchPromises = Array.from({ length: totalBatches }, (_, idx) => {
      const batchAsins = asinChunks[idx] || [];
      const batchQueries = queryChunks[idx] || [];
      const batchVarAsin = idx === 0 && needsVariations ? validVarAsin : "";

      const reqKey = JSON.stringify({
        action: "bundle",
        country,
        partnerTag,
        asins: batchAsins,
        queries: batchQueries,
        varAsin: batchVarAsin,
      });

      return dedupeRequest(reqKey, async () => {
        const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "bundle",
            country,
            partner_tag: partnerTag,
            asins: batchAsins,
            search_queries: batchQueries,
            ...(batchVarAsin ? { variation_asin: batchVarAsin } : {}),
          }),
        });
        if (!res.ok) return null;
        return (await res.json().catch(() => null)) as {
          ok?: boolean;
          live?: boolean;
          items?: Record<string, AmazonLiveItem>;
          searches?: Record<string, AmazonLiveItem[]>;
          dimensions?: string[];
          variations?: AmazonLiveVariation[];
        } | null;
      }).catch(() => null);
    });

    const batchResults = await Promise.all(batchPromises);

    batchResults.forEach((data, idx) => {
      const batchAsins = asinChunks[idx] || [];
      const batchQueries = queryChunks[idx] || [];
      const batchVarAsin = idx === 0 && needsVariations ? validVarAsin : "";

      if (!data || !data.ok) return;

      const returnedItems = data.items || {};
      for (const asin of batchAsins) {
        const found = returnedItems[asin] || null;
        writeCache(itemCache, `${country}:${partnerTag}:${asin}`, found);
        if (found) items[asin] = found;
      }

      const returnedSearches = data.searches || {};
      for (const q of batchQueries) {
        const list = Array.isArray(returnedSearches[q]) ? returnedSearches[q] : [];
        writeCache(searchCache, `${country}:${partnerTag}:${q.toLowerCase()}`, list);
        searches[q] = list;
        for (const it of list) {
          if (it?.asin) {
            writeCache(itemCache, `${country}:${partnerTag}:${it.asin}`, it);
          }
        }
      }

      if (batchVarAsin) {
        const dims = Array.isArray(data.dimensions) ? data.dimensions : [];
        const vars = Array.isArray(data.variations) ? data.variations : [];
        writeCache(variationCache, `${country}:${partnerTag}:${batchVarAsin}`, {
          dimensions: dims,
          variations: vars,
        });
        dimensions = dims;
        variations = vars;
      }
    });
  }

  let latestFetchedAt: string | null = null;
  const allItems: AmazonLiveItem[] = [
    ...Object.values(items),
    ...Object.values(searches).flat(),
  ];
  for (const it of allItems) {
    if (it?.fetched_at && (!latestFetchedAt || it.fetched_at > latestFetchedAt)) {
      latestFetchedAt = it.fetched_at;
    }
  }

  const hasAnyLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((arr) => arr.length > 0) ||
    variations.length > 0;

  return {
    ok: true,
    live: hasAnyLive,
    items,
    searches,
    dimensions,
    variations,
    fetchedAt: latestFetchedAt,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  country: AmazonStoreRegion = "ES",
  partnerTag: string = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const cleanAsin = String(asin || "").trim().toUpperCase();
  if (country !== "ES" || !ASIN_RE.test(cleanAsin)) {
    return { dimensions: [], variations: [] };
  }

  const cacheKey = `${country}:${partnerTag}:${cleanAsin}`;
  const cached = readCache(variationCache, cacheKey);
  if (cached !== undefined) return cached;

  return dedupeRequest(`variations:${cacheKey}`, async () => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country,
          partner_tag: partnerTag,
          asin: cleanAsin,
        }),
      });
      if (!res.ok) return { dimensions: [], variations: [] };
      const data = await res.json().catch(() => null);
      const result = {
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
      };
      writeCache(variationCache, cacheKey, result);
      return result;
    } catch {
      return { dimensions: [], variations: [] };
    }
  });
}

export async function fetchAmazonSearch(
  keywords: string,
  limit = 3,
  country: AmazonStoreRegion = "ES",
  partnerTag: string = AMAZON_TAG_ES
): Promise<AmazonLiveItem[]> {
  const clean = String(keywords || "").trim();
  if (country !== "ES" || !clean) return [];

  const cacheKey = `${country}:${partnerTag}:${clean.toLowerCase()}`;
  const cached = readCache(searchCache, cacheKey);
  if (cached !== undefined) return cached.slice(0, limit);

  return dedupeRequest(`search:${cacheKey}`, async () => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "search",
          country,
          partner_tag: partnerTag,
          keywords: clean,
          limit,
        }),
      });
      if (!res.ok) return [];
      const data = await res.json().catch(() => null);
      const results: AmazonLiveItem[] = Array.isArray(data?.results) ? data.results : [];
      writeCache(searchCache, cacheKey, results);
      return results.slice(0, limit);
    } catch {
      return [];
    }
  });
}
