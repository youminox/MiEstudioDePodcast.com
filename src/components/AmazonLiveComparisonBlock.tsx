"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatFetchedAtES,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
}

function pickBestSearchMatch(results: AmazonLiveItem[] | undefined): AmazonLiveItem | null {
  if (!Array.isArray(results) || results.length === 0) return null;
  return (
    results.find((r) => r.in_stock && !r.is_out_of_stock && r.price_display) ||
    results.find((r) => r.in_stock && !r.is_out_of_stock) ||
    results[0] ||
    null
  );
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [loading, setLoading] = useState(false);
  const [liveByIndex, setLiveByIndex] = useState<Record<number, AmazonLiveItem | null>>({});
  const [altsByIndex, setAltsByIndex] = useState<Record<number, AmazonLiveItem[]>>({});
  const [variationsByAsin, setVariationsByAsin] = useState<
    Record<string, { dimensions: string[]; variations: AmazonLiveVariation[] }>
  >({});
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("medp-region-change", onChange);
    return () => window.removeEventListener("medp-region-change", onChange);
  }, []);

  const querySignature = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES || ""}`).join(";;"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setLiveByIndex({});
      setAltsByIndex({});
      setVariationsByAsin({});
      setFetchedAt(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    const asins = products.map((p) => p.asinES || "").filter(Boolean);
    const searchQueries = products.map((p) => p.queryES || "").filter(Boolean);
    const primaryAsin = products[0]?.asinES || undefined;

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: primaryAsin,
      country: "ES",
    })
      .then(async (bundle) => {
        if (cancelled) return;

        const nextLive: Record<number, AmazonLiveItem | null> = {};
        const nextAlts: Record<number, AmazonLiveItem[]> = {};
        const nextVars: Record<string, { dimensions: string[]; variations: AmazonLiveVariation[] }> =
          {};

        products.forEach((prod, idx) => {
          const direct = prod.asinES ? bundle.items[prod.asinES.toUpperCase()] || null : null;
          const searchList = prod.queryES ? bundle.searches[prod.queryES] || [] : [];
          const best = direct || pickBestSearchMatch(searchList);
          nextLive[idx] = best;
          nextAlts[idx] = searchList.filter(
            (item) => item.in_stock && !item.is_out_of_stock && item.asin !== best?.asin
          );
        });

        if (primaryAsin && bundle.variations.length > 1) {
          nextVars[primaryAsin.toUpperCase()] = {
            dimensions: bundle.dimensions,
            variations: bundle.variations,
          };
        }

        setLiveByIndex(nextLive);
        setAltsByIndex(nextAlts);
        setVariationsByAsin(nextVars);
        setFetchedAt(bundle.fetchedAt);
        setLoading(false);

        // Fetch variations for the primary resolved ASIN if we didn't have an explicit asinES
        const firstResolvedAsin = nextLive[0]?.asin;
        if (firstResolvedAsin && !primaryAsin) {
          const vRes = await fetchAmazonVariations(firstResolvedAsin, "ES");
          if (!cancelled && vRes.variations.length > 1) {
            setVariationsByAsin((prev) => ({
              ...prev,
              [firstResolvedAsin]: vRes,
            }));
          }
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [region, querySignature, products]);

  const anyLivePriceInES =
    region === "ES" &&
    Object.values(liveByIndex).some((it) => Boolean(it?.price_display) || Boolean(it?.is_out_of_stock));
  const formattedFetchedAt = region === "ES" ? formatFetchedAtES(fetchedAt) : null;

  return (
    <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-black tracking-tight text-[#231812] sm:text-3xl">
            {heading}
          </h2>
          {region === "ES" && anyLivePriceInES && (
            <p className="mt-1 font-mono text-[11px] font-semibold text-[#785c4c]">
              Precios y stock sincronizados en directo con Amazon España
            </p>
          )}
        </div>

        {/* Toggle Tarjetas / Tabla Comparativa */}
        {products.length > 1 && (
          <div
            className="inline-flex self-start rounded-full border border-[#e5d2c0] bg-white p-1 text-xs font-bold shadow-xs"
            role="tablist"
            aria-label="Cambiar vista de productos"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "cards"
                  ? "bg-[#231812] text-[#faf4ed]"
                  : "text-[#543c2e] hover:text-[#231812]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-[#231812] text-[#faf4ed]"
                  : "text-[#543c2e] hover:text-[#231812]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-5">
          {products.map((prod, idx) => {
            const live = liveByIndex[idx] || null;
            const varEntry = live?.asin ? variationsByAsin[live.asin] : undefined;
            return (
              <AmazonProductCard
                key={prod.name}
                product={prod}
                index={idx}
                liveItem={live}
                alternatives={altsByIndex[idx] || []}
                variations={varEntry?.variations || []}
                variationDimensions={varEntry?.dimensions || []}
                region={region}
                isLoadingLive={loading}
              />
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="medp-table-wrap">
            <table className="medp-table">
              <thead>
                <tr>
                  <th>Equipo</th>
                  <th>Ideal para</th>
                  <th>Especificación clave</th>
                  {anyLivePriceInES && <th>Amazon.es</th>}
                  <th>Enlace</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod, idx) => {
                  const live = region === "ES" ? liveByIndex[idx] || null : null;
                  const imgUrl = live?.image_medium_url || live?.image_large_url || null;
                  const hasLivePrice = Boolean(live?.price_display) && !live?.is_out_of_stock;
                  return (
                    <tr key={prod.name}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e5d2c0] bg-white p-1">
                            {imgUrl ? (
                              <img
                                src={imgUrl}
                                alt={prod.name}
                                loading="lazy"
                                className="h-full w-full object-contain"
                              />
                            ) : (
                              <span className="text-base">🎙️</span>
                            )}
                          </div>
                          <div>
                            <p className="font-display text-sm font-black text-[#231812]">
                              {prod.name}
                            </p>
                            {prod.badge && (
                              <span className="mt-0.5 inline-block rounded-full bg-[#e8be99]/55 px-2 py-0.5 text-[10px] font-extrabold text-[#231812]">
                                {prod.badge}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="text-xs text-[#3a281d]">{prod.bestFor}</td>
                      <td className="text-xs text-[#3a281d]">
                        {prod.keySpecHighlight || prod.connectivity || prod.category || "—"}
                      </td>
                      {anyLivePriceInES && (
                        <td>
                          {live?.is_out_of_stock ? (
                            <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-amber-900">
                              Temporalmente sin stock
                            </span>
                          ) : hasLivePrice ? (
                            <div className="flex flex-col gap-0.5">
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-display text-base font-black text-[#231812]">
                                  {live?.price_display}
                                </span>
                                {live?.list_price_display &&
                                  live.list_price_display !== live.price_display && (
                                    <span className="font-mono text-[10px] text-[#785c4c] line-through">
                                      {live.list_price_display}
                                    </span>
                                  )}
                              </div>
                              <div className="flex flex-wrap items-center gap-1">
                                {typeof live?.savings_percentage === "number" &&
                                  live.savings_percentage > 0 && (
                                    <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                                      -{live.savings_percentage}%
                                    </span>
                                  )}
                                {live?.in_stock && (
                                  <span className="font-mono text-[10px] font-bold text-emerald-700">
                                    ✓ En stock
                                  </span>
                                )}
                              </div>
                            </div>
                          ) : (
                            <span className="font-mono text-[11px] text-[#785c4c]">
                              Consultar en Amazon.es
                            </span>
                          )}
                        </td>
                      )}
                      <td>
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
                          asinES={live?.asin || prod.asinES}
                          asinUS={prod.asinUS}
                          liveUrl={live?.detail_page_url}
                          regionOverride={region}
                          compact
                          label="Ver"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {anyLivePriceInES && formattedFetchedAt && (
            <p className="text-[11px] text-[#785c4c]">
              Precios y disponibilidad de Amazon España actualizados el {formattedFetchedAt}. Los
              precios pueden variar en Amazon.es.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
