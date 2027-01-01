"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatFetchedAtES,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseStarProduct {
  id: string;
  name: string;
  badge: string;
  category: string;
  highlight: string;
  queryES: string;
  queryUS: string;
  reviewSlug: string;
  fallbackImage: string;
}

const STAR_PRODUCTS: ShowcaseStarProduct[] = [
  {
    id: "shure-mv7-plus",
    name: "Shure MV7+",
    badge: "Top Micrófono Híbrido",
    category: "Micrófono Dinámico USB-C / XLR",
    highlight: "Denoiser en tiempo real, Auto Level y salida simultánea USB-C + XLR.",
    queryES: "Shure MV7+ microfono podcast USB XLR",
    queryUS: "Shure MV7+ podcast microphone",
    reviewSlug: "shure-mv7-plus",
    fallbackImage: "/images/articles/shure-mv7-plus.webp",
  },
  {
    id: "rodecaster-pro-ii",
    name: "RødeCaster Pro II",
    badge: "Consola Referencia",
    category: "Mesa de Producción 4 XLR",
    highlight: "4 previos Revolution de 76 dB, DSP APHEX y grabación multipista microSD.",
    queryES: "RodeCaster Pro II consola podcast",
    queryUS: "RodeCaster Pro II podcast console",
    reviewSlug: "rodecaster-pro-ii",
    fallbackImage: "/images/articles/rodecaster-pro-ii.webp",
  },
  {
    id: "focusrite-scarlett-2i2-4th-gen",
    name: "Focusrite Scarlett 2i2 (4ª Gen)",
    badge: "Interfaz #1 en Casa",
    category: "Interfaz de Audio 2 XLR",
    highlight: "69 dB de ganancia limpia, Auto Gain, Clip Safe y Loopback nativo.",
    queryES: "Focusrite Scarlett 2i2 4th Gen",
    queryUS: "Focusrite Scarlett 2i2 4th Gen",
    reviewSlug: "focusrite-scarlett-2i2-4th-gen",
    fallbackImage: "/images/articles/focusrite-scarlett-2i2-4th-gen.webp",
  },
  {
    id: "sony-zv-e10-ii",
    name: "Sony ZV-E10 II",
    badge: "Videopodcast 4K60",
    category: "Cámara Mirrorless APS-C",
    highlight: "Sensor 26 MP, 4K60 10-bit 4:2:2, enfoque al ojo y batería NP-FZ100.",
    queryES: "Sony ZV-E10 II camara",
    queryUS: "Sony ZV-E10 II camera",
    reviewSlug: "sony-zv-e10-ii",
    fallbackImage: "/images/articles/sony-zv-e10-ii.webp",
  },
];

function pickBestItem(list?: AmazonLiveItem[]): AmazonLiveItem | null {
  if (!Array.isArray(list) || list.length === 0) return null;
  return (
    list.find((r) => r.in_stock && !r.is_out_of_stock && r.price_display) ||
    list.find((r) => r.in_stock && !r.is_out_of_stock) ||
    list[0] ||
    null
  );
}

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveItem | null>>({});
  const [altsMap, setAltsMap] = useState<Record<string, AmazonLiveItem[]>>({});
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("medp-region-change", onChange);
    return () => window.removeEventListener("medp-region-change", onChange);
  }, []);

  useEffect(() => {
    if (region !== "ES") {
      setLiveMap({});
      setAltsMap({});
      setFetchedAt(null);
      return;
    }

    let cancelled = false;
    const queries = STAR_PRODUCTS.map((p) => p.queryES);

    fetchAmazonBundle({ searchQueries: queries, country: "ES" })
      .then((bundle) => {
        if (cancelled) return;
        const nextLive: Record<string, AmazonLiveItem | null> = {};
        const nextAlts: Record<string, AmazonLiveItem[]> = {};
        for (const prod of STAR_PRODUCTS) {
          const list = bundle.searches[prod.queryES] || [];
          const best = pickBestItem(list);
          nextLive[prod.id] = best;
          nextAlts[prod.id] = list.filter(
            (x) => x.in_stock && !x.is_out_of_stock && x.asin !== best?.asin
          );
        }
        setLiveMap(nextLive);
        setAltsMap(nextAlts);
        setFetchedAt(bundle.fetchedAt);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [region]);

  const anyLivePrice =
    region === "ES" && Object.values(liveMap).some((it) => Boolean(it?.price_display));
  const fetchedLabel = region === "ES" ? formatFetchedAtES(fetchedAt) : null;

  return (
    <section
      id="vitrina-amazon-estudio"
      className="scroll-mt-20 border-t border-[#e5d2c0] bg-[#faf4ed] py-16 sm:py-22"
    >
      <div className="wrap">
        <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c86d3b]">
              equipos estrella verificados en amazon
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
              Top 4 Equipos Esenciales para tu Estudio de Podcast
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#543c2e]">
              Selección directa con enlace verificado a{" "}
              {region === "ES" ? "Amazon España" : "Amazon USA y Latinoamérica"} y análisis técnico
              independiente para empezar o escalar tu estudio sin errores de compatibilidad.
            </p>
          </div>
          {region === "ES" && anyLivePrice && (
            <span className="inline-flex self-start items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 font-mono text-[11px] font-bold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Datos en directo Amazon.es
            </span>
          )}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STAR_PRODUCTS.map((item) => {
            const live = region === "ES" ? liveMap[item.id] || null : null;
            const liveImg =
              region === "ES" && !failedImgs[item.id]
                ? live?.image_large_url || live?.image_medium_url || null
                : null;
            const showLivePrice =
              region === "ES" && Boolean(live?.price_display) && !live?.is_out_of_stock;
            const inStockAlt = (altsMap[item.id] || [])[0] || null;

            return (
              <article
                key={item.id}
                className="medp-card flex flex-col justify-between rounded-3xl border border-[#e5d2c0] bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#e8be99]/55 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#231812]">
                      {item.badge}
                    </span>
                    {region === "ES" && live?.in_stock && !live?.is_out_of_stock && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-800">
                        ✓ En stock
                      </span>
                    )}
                    {region === "ES" && live?.is_out_of_stock && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  {/* Clean White Frame HD Product Photo */}
                  <div className="mt-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#f0e2d4] bg-white p-3">
                    {liveImg ? (
                      <img
                        src={liveImg}
                        alt={item.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <img
                        src={item.fallbackImage}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full rounded-xl object-cover"
                      />
                    )}
                  </div>

                  <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-wider text-[#8c5a3c]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-black leading-snug text-[#231812]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#543c2e]">
                    {item.highlight}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-[#f0e2d4] pt-4">
                  {/* Strict Hybrid Mode: ONLY display price in ES when live === true & price_display */}
                  {showLivePrice && (
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-2xl font-black text-[#231812]">
                        {live?.price_display}
                      </span>
                      {live?.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="font-mono text-xs text-[#785c4c] line-through">
                            {live.list_price_display}
                          </span>
                        )}
                      {typeof live?.savings_percentage === "number" &&
                        live.savings_percentage > 0 && (
                          <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                            -{live.savings_percentage}%
                          </span>
                        )}
                    </div>
                  )}

                  {region === "ES" && live?.is_out_of_stock && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-[11px] text-amber-950">
                      <p className="font-bold text-amber-900">Temporalmente sin stock</p>
                      {inStockAlt?.detail_page_url && (
                        <a
                          href={inStockAlt.detail_page_url}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 block font-semibold underline hover:text-[#231812]"
                        >
                          Ver alternativa en stock →
                        </a>
                      )}
                    </div>
                  )}

                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={live?.asin}
                    liveUrl={live?.detail_page_url}
                    regionOverride={region}
                    compact
                    className="w-full"
                    label={
                      showLivePrice
                        ? "Ver oferta en Amazon.es"
                        : region === "ES"
                          ? "Ver precio en Amazon.es"
                          : "Ver precio en Amazon"
                    }
                  />

                  <Link
                    href={`/${item.reviewSlug}/`}
                    className="block text-center text-[11px] font-bold text-[#785c4c] hover:text-[#231812] hover:underline"
                  >
                    Leer análisis técnico →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {region === "ES" && anyLivePrice && fetchedLabel && (
          <p className="mt-6 text-center text-[11px] text-[#785c4c]">
            Precios y disponibilidad de Amazon España actualizados el {fetchedLabel}. Los precios
            y la disponibilidad están sujetos a cambios en Amazon.es.
          </p>
        )}
      </div>
    </section>
  );
}
