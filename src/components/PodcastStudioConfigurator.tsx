"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  calculateStudioSetup,
  PARTICIPANT_OPTIONS,
  QUALITY_OPTIONS,
  SPACE_OPTIONS,
  TIER_OPTIONS,
  type BudgetTierOption,
  type ParticipantsOption,
  type QualityOption,
  type SpaceOption,
} from "@/lib/studio-configurator-data";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { openChat, PREFILL_CONFIGURATOR_EVENT } from "@/lib/chat-constants";
import AmazonButton from "@/components/AmazonButton";

export default function PodcastStudioConfigurator({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [participants, setParticipants] = useState<ParticipantsOption>("2");
  const [space, setSpace] = useState<SpaceOption>("home-untreated");
  const [quality, setQuality] = useState<QualityOption>("fhd-streaming");
  const [tier, setTier] = useState<BudgetTierOption>("prosumer");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  const slugSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<Partial<{
        participants: ParticipantsOption;
        space: SpaceOption;
        quality: QualityOption;
        tier: BudgetTierOption;
      }>>).detail;
      if (detail?.participants) setParticipants(detail.participants);
      if (detail?.space) setSpace(detail.space);
      if (detail?.quality) setQuality(detail.quality);
      if (detail?.tier) setTier(detail.tier);
    };
    window.addEventListener("medp-region-change", onRegion);
    window.addEventListener(PREFILL_CONFIGURATOR_EVENT, onPrefill);
    return () => {
      window.removeEventListener("medp-region-change", onRegion);
      window.removeEventListener(PREFILL_CONFIGURATOR_EVENT, onPrefill);
    };
  }, []);

  const rec = useMemo(
    () => calculateStudioSetup({ participants, space, quality, tier }),
    [participants, space, quality, tier]
  );

  const fmtPrice = (eur: number, usd: number) =>
    region === "ES" ? `${eur.toLocaleString("es-ES")} €` : `$${usd.toLocaleString("en-US")} USD`;

  return (
    <section id="configurador-estudio" className="scroll-mt-20 py-14 sm:py-20">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="font-script-note text-2xl font-bold text-[#c86d3b]">
            herramienta interactiva gratuita
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
            Configurador de Estudio de Podcast y Presupuesto
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#543c2e]">
            Selecciona cuántas personas grabarán, tu espacio disponible, el formato (audio o videopodcast 4K) y tu nivel de presupuesto. Calculamos la lista exacta de equipos compatibles en Amazon sin cuellos de botella.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-6 rounded-[2.25rem] border border-[#e5d2c0] bg-white p-6 sm:p-7 shadow-sm lg:col-span-5">
            {/* 1. Participants */}
            <div>
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#8c5a3c]">
                1. Número de participantes
              </p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
                {PARTICIPANT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setParticipants(opt.id)}
                    className={`rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      participants === opt.id
                        ? "border-[#231812] bg-[#231812] text-[#faf4ed] shadow-sm"
                        : "border-[#e5d2c0] bg-[#faf4ed]/60 text-[#231812] hover:border-[#c86d3b]"
                    }`}
                  >
                    <span className="block font-display text-sm font-black">{opt.label}</span>
                    <span
                      className={`block text-[11px] ${
                        participants === opt.id ? "text-[#e8be99]" : "text-[#543c2e]"
                      }`}
                    >
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Space */}
            <div>
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#8c5a3c]">
                2. Espacio disponible
              </p>
              <div className="mt-2.5 grid gap-2">
                {SPACE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSpace(opt.id)}
                    className={`rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      space === opt.id
                        ? "border-[#231812] bg-[#231812] text-[#faf4ed] shadow-sm"
                        : "border-[#e5d2c0] bg-[#faf4ed]/60 text-[#231812] hover:border-[#c86d3b]"
                    }`}
                  >
                    <span className="block font-display text-sm font-black">{opt.label}</span>
                    <span
                      className={`block text-[11px] ${
                        space === opt.id ? "text-[#e8be99]" : "text-[#543c2e]"
                      }`}
                    >
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Quality */}
            <div>
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#8c5a3c]">
                3. Formato y calidad de grabación
              </p>
              <div className="mt-2.5 grid gap-2">
                {QUALITY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setQuality(opt.id)}
                    className={`rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      quality === opt.id
                        ? "border-[#231812] bg-[#231812] text-[#faf4ed] shadow-sm"
                        : "border-[#e5d2c0] bg-[#faf4ed]/60 text-[#231812] hover:border-[#c86d3b]"
                    }`}
                  >
                    <span className="block font-display text-sm font-black">{opt.label}</span>
                    <span
                      className={`block text-[11px] ${
                        quality === opt.id ? "text-[#e8be99]" : "text-[#543c2e]"
                      }`}
                    >
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Budget Tier */}
            <div>
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#8c5a3c]">
                4. Nivel de presupuesto
              </p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
                {TIER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTier(opt.id)}
                    className={`rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      tier === opt.id
                        ? "border-[#c86d3b] bg-[#e8be99]/55 text-[#231812] shadow-xs"
                        : "border-[#e5d2c0] bg-[#faf4ed]/60 text-[#231812] hover:border-[#c86d3b]"
                    }`}
                  >
                    <span className="block font-display text-sm font-black">{opt.label}</span>
                    <span className="block text-[11px] text-[#543c2e]">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Budget & Gear Output */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Summary Dark Broadcast Header */}
            <div className="rounded-[2.25rem] bg-[#231812] p-6 sm:p-8 text-[#faf4ed] shadow-lg">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-lg">
                  <span className="inline-flex rounded-full bg-[#e8be99]/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#e8be99]">
                    Presupuesto Estimado ({region === "ES" ? "Amazon España" : "Amazon USA / Latam"})
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-black text-white sm:text-3xl">
                    {rec.summaryTitle}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#e5d2c0]">
                    {rec.summaryText}
                  </p>
                </div>

                <div className="rounded-3xl bg-[#e8be99] px-5 py-4 text-right text-[#231812] shrink-0">
                  <span className="block font-mono text-[10px] font-extrabold uppercase tracking-wider">
                    Inversión Total Aprox.
                  </span>
                  <span className="mt-1 block font-display text-3xl font-black leading-none">
                    {fmtPrice(rec.totalEUR, rec.totalUSD)}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] font-bold text-[#543c2e]">
                    {rec.items.reduce((s, i) => s + i.quantity, 0)} unidades · {rec.xlrInputsUsed} XLR
                  </span>
                </div>
              </div>

              {/* Distribution Bars */}
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {rec.breakdownPct.map((b) => (
                  <div key={b.label} className="rounded-2xl bg-white/6 px-3.5 py-2.5">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-[#faf4ed]">{b.label}</span>
                      <span className="font-mono text-[#e8be99]">
                        {b.pct}% · {fmtPrice(b.amountEUR, b.amountUSD)}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-[#e8be99]"
                        style={{ width: `${Math.max(6, b.pct)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-[#e5d2c0]">
                <span>Ganancia estimada requerida: <strong className="text-white">{rec.gainNeededDb}</strong></span>
                <button
                  type="button"
                  onClick={() =>
                    openChat(
                      `Quiero montar un ${rec.summaryTitle} con presupuesto aproximado de ${fmtPrice(rec.totalEUR, rec.totalUSD)}. ¿Me ayudas a afinar los equipos?`
                    )
                  }
                  className="font-bold text-[#e8be99] underline hover:text-white cursor-pointer"
                >
                  Consultar esta configuración al Asesor IA →
                </button>
              </div>
            </div>

            {/* Technical Compatibility Alerts */}
            {rec.compatibilityNotes.length > 0 && (
              <div className="rounded-3xl border border-[#e5d2c0] bg-[#f6ebe1] p-5 space-y-2">
                <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#231812]">
                  ✓ Verificación Técnica de Compatibilidad
                </p>
                {rec.compatibilityNotes.map((note) => (
                  <p key={note} className="text-xs leading-relaxed text-[#4b3528]">
                    • {note}
                  </p>
                ))}
              </div>
            )}

            {/* Itemized Gear List */}
            <div className="space-y-3">
              {rec.items.map((item) => {
                const lineEur = item.unitPriceEUR * item.quantity;
                const lineUsd = item.unitPriceUSD * item.quantity;
                const hasLiveReview = Boolean(item.reviewSlug && slugSet.has(item.reviewSlug));

                return (
                  <div
                    key={item.id}
                    className="medp-card flex flex-col gap-3 rounded-3xl border border-[#e5d2c0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#e8be99]/50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#231812]">
                          {item.roleLabel}
                        </span>
                        {item.quantity > 1 && (
                          <span className="rounded-full bg-[#231812] px-2 py-0.5 font-mono text-[10px] font-bold text-[#faf4ed]">
                            ×{item.quantity} uds
                          </span>
                        )}
                        <span className="font-mono text-xs font-extrabold text-[#c86d3b]">
                          ~{fmtPrice(lineEur, lineUsd)}
                        </span>
                      </div>
                      <h4 className="font-display text-base font-black text-[#231812]">
                        {item.name}
                      </h4>
                      <p className="text-xs leading-relaxed text-[#543c2e]">{item.reason}</p>
                      {hasLiveReview && item.reviewSlug && (
                        <Link
                          href={`/${item.reviewSlug}/`}
                          className="inline-block pt-0.5 text-[11px] font-extrabold text-[#c86d3b] underline hover:text-[#231812]"
                        >
                          Leer análisis técnico completo →
                        </Link>
                      )}
                    </div>

                    <div className="shrink-0">
                      <AmazonButton
                        queryES={item.queryES}
                        queryUS={item.queryUS}
                        compact
                        label="Ver en Amazon"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
