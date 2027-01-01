"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  formatFetchedAtES,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonLiveVariation[];
  variationDimensions?: string[];
  region?: AmazonStoreRegion;
  isLoadingLive?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  liveItem = null,
  alternatives = [],
  variations = [],
  variationDimensions = [],
  region: regionProp,
  isLoadingLive = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (regionProp) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("medp-region-change", onChange);
    return () => window.removeEventListener("medp-region-change", onChange);
  }, [regionProp]);

  const effectiveRegion = regionProp || detectedRegion;
  const isES = effectiveRegion === "ES";

  const validVariations = isES && variations.length > 1 ? variations : [];
  const activeVariation =
    validVariations.find((v) => v.asin === selectedVariationAsin) || null;

  const activeImageUrl = isES
    ? activeVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;

  const activePriceDisplay = isES
    ? activeVariation
      ? activeVariation.price_display
      : liveItem?.price_display || null
    : null;

  const activeListPriceDisplay = isES
    ? activeVariation
      ? activeVariation.list_price_display
      : liveItem?.list_price_display || null
    : null;

  const activeSavingsPct = isES
    ? activeVariation
      ? activeVariation.savings_percentage
      : liveItem?.savings_percentage || null
    : null;

  const activeInStock = isES
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;

  const activeIsOutOfStock = isES
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;

  const activeDetailUrl = isES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const showLivePriceBlock = isES && Boolean(activePriceDisplay) && !activeIsOutOfStock;
  const fetchedLabel = isES && liveItem?.fetched_at ? formatFetchedAtES(liveItem.fetched_at) : null;

  const inStockAlternatives = isES
    ? alternatives
        .filter((a) => a.in_stock && !a.is_out_of_stock && a.asin !== liveItem?.asin)
        .slice(0, 3)
    : [];

  useEffect(() => {
    setImgFailed(false);
  }, [activeImageUrl]);

  return (
    <article className="medp-card rounded-3xl border border-[#e5d2c0] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* HD Product Photo in Clean White Frame with Fallback */}
        <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#e5d2c0] bg-white p-3 sm:h-40 sm:w-40">
          {activeImageUrl && !imgFailed ? (
            <img
              src={activeImageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-1.5 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#faf4ed] text-2xl">
                🎙️
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#785c4c]">
                {product.category ? product.category.slice(0, 22) : "Equipo de Estudio"}
              </span>
            </div>
          )}
        </div>

        {/* Main Header + Strict Hybrid Pricing + CTA */}
        <div className="flex flex-1 flex-col justify-between gap-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#231812] font-mono text-xs font-extrabold text-[#e8be99]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#e8be99]/55 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#231812]">
                    {product.badge}
                  </span>
                )}
                {isES && activeInStock && !activeIsOutOfStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-800">
                    ✓ En stock
                  </span>
                )}
                {isES && activeIsOutOfStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-amber-900">
                    ⚠ Temporalmente sin stock
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 font-display text-xl font-black tracking-tight text-[#231812]">
                {product.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#8c5a3c]">
                Ideal para: <span className="text-[#231812]">{product.bestFor}</span>
              </p>
            </div>

            {/* Live ES Price Block (ONLY when ES + live + price_display) */}
            <div className="flex flex-col items-start gap-2 sm:items-end">
              {showLivePriceBlock && (
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-2xl font-black tracking-tight text-[#231812]">
                    {activePriceDisplay}
                  </span>
                  {activeListPriceDisplay && activeListPriceDisplay !== activePriceDisplay && (
                    <span className="font-mono text-xs font-semibold text-[#785c4c] line-through">
                      {activeListPriceDisplay}
                    </span>
                  )}
                  {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                    <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
                      -{activeSavingsPct}%
                    </span>
                  )}
                </div>
              )}

              {isLoadingLive && isES && !showLivePriceBlock && !activeIsOutOfStock && (
                <span className="inline-block h-5 w-24 animate-pulse rounded-full bg-[#f0e2d4]" />
              )}

              <AmazonButton
                queryES={product.queryES}
                queryUS={product.queryUS}
                asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
                asinUS={product.asinUS}
                liveUrl={activeDetailUrl}
                regionOverride={effectiveRegion}
                label={
                  isES && activeIsOutOfStock
                    ? "Comprobar disponibilidad"
                    : isES && showLivePriceBlock
                      ? "Comprar en Amazon.es"
                      : undefined
                }
              />
            </div>
          </div>

          {/* Interactive GetVariations Selector (ES Live only, when variations.length > 1) */}
          {validVariations.length > 1 && (
            <div className="mt-1 rounded-2xl border border-[#e5d2c0] bg-[#faf4ed]/70 p-3">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#785c4c]">
                {variationDimensions.length > 0
                  ? `Opciones disponibles (${variationDimensions.join(" / ")})`
                  : "Variantes disponibles en Amazon.es"}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {validVariations.slice(0, 6).map((v) => {
                  const isSelected =
                    selectedVariationAsin === v.asin ||
                    (!selectedVariationAsin && liveItem?.asin === v.asin);
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVariationAsin(v.asin)}
                      className={`rounded-full border px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? "border-[#231812] bg-[#231812] text-[#faf4ed]"
                          : "border-[#e5d2c0] bg-white text-[#231812] hover:border-[#c86d3b]"
                      }`}
                    >
                      <span>{v.label}</span>
                      {v.price_display && !v.is_out_of_stock && (
                        <span className={`ml-1.5 font-mono text-[10px] ${isSelected ? "text-[#e8be99]" : "text-[#543c2e]"}`}>
                          {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Amber Out-Of-Stock Alert + Automatic In-Stock Alternatives via SearchItems */}
      {isES && activeIsOutOfStock && (
        <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4">
          <p className="font-display text-xs font-black uppercase tracking-wider text-amber-900">
            ⚠ Temporalmente sin stock en Amazon España
          </p>
          <p className="mt-1 text-xs text-amber-950">
            Este modelo aparece sin disponibilidad inmediata en Amazon.es en este momento.
            {inStockAlternatives.length > 0
              ? " Estas alternativas compatibles sí están disponibles en stock ahora mismo:"
              : " Puedes revisar vendedores externos en el botón superior o consultar las demás opciones de la comparativa."}
          </p>
          {inStockAlternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {inStockAlternatives.map((alt) => (
                <a
                  key={alt.asin}
                  href={alt.detail_page_url || "#"}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white p-2.5 transition-colors hover:border-[#231812]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1 border border-[#f0e2d4]">
                    {alt.image_medium_url || alt.image_large_url ? (
                      <img
                        src={alt.image_medium_url || alt.image_large_url || ""}
                        alt={alt.title || "Alternativa en stock"}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="text-base">🎙️</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[11px] font-bold leading-tight text-[#231812]">
                      {alt.title}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {alt.price_display && (
                        <span className="font-mono text-[11px] font-extrabold text-[#231812]">
                          {alt.price_display}
                        </span>
                      )}
                      <span className="font-mono text-[10px] font-bold text-emerald-700">
                        ✓ En stock
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {(product.category || product.connectivity || product.keySpecHighlight) && (
        <div className="mt-4 grid gap-2 rounded-2xl bg-[#faf4ed] p-3.5 sm:grid-cols-3">
          {product.category && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#785c4c]">
                Categoría / Tipo
              </span>
              <span className="text-xs font-bold text-[#231812]">{product.category}</span>
            </div>
          )}
          {product.connectivity && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#785c4c]">
                Conectividad
              </span>
              <span className="text-xs font-bold text-[#231812]">{product.connectivity}</span>
            </div>
          )}
          {product.keySpecHighlight && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#785c4c]">
                Dato Clave
              </span>
              <span className="text-xs font-bold text-[#231812]">{product.keySpecHighlight}</span>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-[#3a281d]">{product.analysis}</p>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#e5d2c0] bg-[#faf4ed] px-3 py-1 font-mono text-[11px] font-semibold text-[#543c2e]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
            ✓ Puntos Fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
            {product.pros.map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="font-bold text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-900/10 bg-amber-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            ✕ A Tener en Cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-amber-950">
            {product.cons.map((con) => (
              <li key={con} className="flex gap-2">
                <span className="font-bold text-amber-700">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0e2d4] pt-4">
        <span className="text-[11px] text-[#785c4c]">
          {showLivePriceBlock && fetchedLabel
            ? `Precio y disponibilidad en Amazon.es consultados el ${fetchedLabel}. Los precios pueden variar.`
            : "Enlace de afiliado Amazon con detección automática España / USA-Latam"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          liveUrl={activeDetailUrl}
          regionOverride={effectiveRegion}
          compact
        />
      </div>
    </article>
  );
}
