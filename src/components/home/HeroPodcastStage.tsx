"use client";

import Link from "next/link";
import { scrollToConfigurator } from "@/lib/chat-constants";

export default function HeroPodcastStage({
  activeCount,
  imagesCount,
}: {
  activeCount: number;
  imagesCount: number;
}) {
  return (
    <section className="juno-hero pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="wrap relative z-10">
        {/* Oversized lowercase brand wordmark inspired by Juno */}
        <div className="text-center">
          <p className="font-display text-3xl font-black tracking-[-0.05em] text-[#231812] lowercase sm:text-6xl">
            miestudiodepodcast
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#543c2e]">
            Guía Técnica en Español · Configurador de Presupuesto &amp; Comparativas Amazon
          </p>
        </div>

        {/* Main 2-column Juno composition */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Visual Centerpiece */}
          <div className="relative mx-auto flex w-full max-w-[450px] items-center justify-center py-6 lg:col-span-6">
            {/* Handwritten callout + curved arrow (top-left) */}
            <div className="pointer-events-none absolute -top-2 left-2 z-20 sm:left-4">
              <p className="font-script-note text-xl font-bold leading-none text-[#231812] sm:text-2xl">
                Sonido de radio.
                <br />
                Sin eco en casa.
              </p>
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                className="mt-1 ml-6 text-[#231812]"
                aria-hidden="true"
              >
                <path
                  d="M8 4C18 14 26 24 22 38M22 38L14 31M22 38L31 32"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Signature Pure White Circular Ring */}
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[385px] sm:w-[385px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  className="juno-ring-stroke"
                />
              </svg>

              {/* Centerpiece Tilted 3D Broadcast Dynamic Microphone + Yoke Mount + ON AIR Pill */}
              <div className="juno-mic-float relative z-10 flex items-center justify-center">
                <svg
                  width="250"
                  height="310"
                  viewBox="0 0 250 310"
                  fill="none"
                  role="img"
                  aria-label="Ilustración 3D de micrófono dinámico broadcast profesional para estudio de podcast con filtro antipop e indicador ON AIR"
                  className="drop-shadow-[0_26px_32px_rgba(35,24,18,0.3)]"
                >
                  <defs>
                    <linearGradient id="micFoam" x1="72" y1="30" x2="178" y2="30" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1B120D" />
                      <stop offset="35%" stopColor="#3B2A20" />
                      <stop offset="65%" stopColor="#261A13" />
                      <stop offset="100%" stopColor="#120B08" />
                    </linearGradient>
                    <linearGradient id="micChassis" x1="76" y1="150" x2="174" y2="150" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1A110C" />
                      <stop offset="30%" stopColor="#493326" />
                      <stop offset="55%" stopColor="#5D4232" />
                      <stop offset="85%" stopColor="#22160F" />
                      <stop offset="100%" stopColor="#120B08" />
                    </linearGradient>
                    <linearGradient id="copperRing" x1="76" y1="138" x2="174" y2="138" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#944B24" />
                      <stop offset="35%" stopColor="#E9A774" />
                      <stop offset="60%" stopColor="#F8D4B2" />
                      <stop offset="100%" stopColor="#85411D" />
                    </linearGradient>
                    <linearGradient id="yokeMetal" x1="48" y1="180" x2="202" y2="180" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#2B1E16" />
                      <stop offset="50%" stopColor="#634838" />
                      <stop offset="100%" stopColor="#20150F" />
                    </linearGradient>
                  </defs>

                  {/* Yoke U-Bracket behind chassis */}
                  <path
                    d="M58 148V218C58 242 82 258 125 258C168 258 192 242 192 218V148"
                    stroke="url(#yokeMetal)"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  {/* Yoke Mount Stem */}
                  <rect x="115" y="256" width="20" height="32" rx="6" fill="#231812" />
                  <rect x="98" y="282" width="54" height="12" rx="6" fill="url(#copperRing)" />

                  {/* Acoustic Foam Pop Windscreen */}
                  <rect x="74" y="28" width="102" height="116" rx="44" fill="url(#micFoam)" />
                  {/* Subtle Foam Specular Highlight */}
                  <rect x="92" y="42" width="16" height="86" rx="8" fill="#FFFFFF" opacity="0.1" />
                  {/* Acoustic Grille Micro-lines */}
                  <line x1="92" y1="66" x2="158" y2="66" stroke="#E8BE99" strokeWidth="1.5" strokeOpacity="0.28" strokeDasharray="4 5" />
                  <line x1="88" y1="84" x2="162" y2="84" stroke="#E8BE99" strokeWidth="1.5" strokeOpacity="0.28" strokeDasharray="4 5" />
                  <line x1="92" y1="102" x2="158" y2="102" stroke="#E8BE99" strokeWidth="1.5" strokeOpacity="0.28" strokeDasharray="4 5" />

                  {/* Copper Broadcast Trim Ring */}
                  <rect x="76" y="132" width="98" height="12" rx="4" fill="url(#copperRing)" />

                  {/* Cylindrical Metal Body */}
                  <path
                    d="M78 144H172V220C172 231 163 240 152 240H98C87 240 78 231 78 220V144Z"
                    fill="url(#micChassis)"
                  />

                  {/* Side Locking Knobs */}
                  <circle cx="58" cy="182" r="10" fill="url(#copperRing)" stroke="#231812" strokeWidth="2.5" />
                  <circle cx="192" cy="182" r="10" fill="url(#copperRing)" stroke="#231812" strokeWidth="2.5" />

                  {/* Editorial Label & Mini VU Bars on Mic Chassis */}
                  <text
                    x="125"
                    y="174"
                    textAnchor="middle"
                    fill="#FAF4ED"
                    fontFamily="sans-serif"
                    fontSize="15"
                    fontWeight="900"
                    letterSpacing="1.6"
                  >
                    XLR · USB
                  </text>
                  <text
                    x="125"
                    y="194"
                    textAnchor="middle"
                    fill="#E8BE99"
                    fontFamily="monospace"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="1.2"
                  >
                    CARDIOIDE PRO
                  </text>
                  {/* Mini Audio Waveform Bars */}
                  <rect x="98" y="210" width="6" height="12" rx="3" fill="#E8BE99" />
                  <rect x="108" y="204" width="6" height="18" rx="3" fill="#E8BE99" />
                  <rect x="118" y="200" width="6" height="22" rx="3" fill="#FFFFFF" />
                  <rect x="128" y="206" width="6" height="16" rx="3" fill="#E8BE99" />
                  <rect x="138" y="202" width="6" height="20" rx="3" fill="#C86D3B" />
                  <rect x="148" y="211" width="6" height="11" rx="3" fill="#E8BE99" />

                  {/* Foreground ON AIR Floating Badge */}
                  <g transform="translate(136, 20)">
                    <rect x="0" y="0" width="96" height="36" rx="18" fill="#B84A32" stroke="#FFFFFF" strokeWidth="3" />
                    <circle cx="20" cy="18" r="5" fill="#FAF4ED" />
                    <text
                      x="58"
                      y="22"
                      textAnchor="middle"
                      fill="#FAF4ED"
                      fontFamily="monospace"
                      fontSize="12"
                      fontWeight="900"
                      letterSpacing="1"
                    >
                      ON AIR
                    </text>
                  </g>
                </svg>
              </div>

              {/* 3 Floating Cream Circular Stat Badges overlapping the left arc */}
              <div className="juno-badge-float-1 absolute -left-2 top-[23%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/85 bg-[#f6ebe1] text-center shadow-lg sm:-left-6 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#231812] sm:text-xl">
                  +60 dB
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#543c2e]">
                  previo limpio
                </span>
              </div>

              <div className="juno-badge-float-2 absolute -left-4 top-[53%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/85 bg-[#f6ebe1] text-center shadow-lg sm:-left-8 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#231812] sm:text-xl">
                  4K 60p
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#543c2e]">
                  videopodcast
                </span>
              </div>

              <div className="juno-badge-float-3 absolute left-6 bottom-[1%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/85 bg-[#f6ebe1] text-center shadow-lg sm:left-4 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#231812] sm:text-xl">
                  1–4
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#543c2e]">
                  voces / set
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two-Tone Condensed Stacked Display Headline + Copy + Wavy Underline + Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.93] tracking-[-0.03em] sm:text-7xl">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(35,24,18,0.08)]">
                TU ESTUDIO
              </span>
              <span className="block text-[#231812]">DE PODCAST</span>
              <span className="block text-[#231812]">PROFESIONAL</span>
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#3a281d] sm:text-lg">
              Calcula el presupuesto exacto para montar tu estudio de podcast, entrevistas o streaming según participantes, espacio y calidad 4K. Comparamos equipos reales de Røde, Shure, Focusrite, Elgato, Sony y Logitech en Amazon.
            </p>

            {/* Hand-drawn white wavy underline inspired by Juno */}
            <svg
              width="190"
              height="14"
              viewBox="0 0 190 14"
              fill="none"
              className="mt-4 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 8C19 2 35 12 51 7C67 2 83 12 99 7C115 2 131 12 147 7C163 2 177 10 187 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToConfigurator()}
                className="inline-flex items-center gap-3 rounded-full bg-[#231812] px-6 py-3.5 text-sm font-extrabold text-[#faf4ed] shadow-lg hover:bg-[#3d2a20] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e8be99] text-xs font-black text-[#231812]">
                  →
                </span>
                <span>Calcular mi Presupuesto</span>
              </button>

              <a
                href="#analisis-visuales"
                className="inline-flex items-center gap-2 rounded-full bg-[#f6ebe1] px-5 py-3.5 text-sm font-extrabold text-[#231812] hover:bg-white transition-colors"
              >
                <span>Ver Top Equipos Amazon</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-[#4b3528]">
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {activeCount} guías activas hoy
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {imagesCount} análisis visuales Amazon
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ España y Latinoamérica
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-pinned Juno Pill Navigation Strip inside Hero */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#231812]/12 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#configurador-estudio"
              className="rounded-full bg-[#ddb089] px-4 py-2 text-xs font-extrabold text-[#231812] hover:bg-[#231812] hover:text-[#faf4ed] transition-colors"
            >
              Configurador
            </a>
            <a
              href="#claves-estudio"
              className="rounded-full bg-[#ddb089] px-4 py-2 text-xs font-extrabold text-[#231812] hover:bg-[#231812] hover:text-[#faf4ed] transition-colors"
            >
              Claves Técnicas
            </a>
            <a
              href="#formatos-estudio"
              className="rounded-full bg-[#ddb089] px-4 py-2 text-xs font-extrabold text-[#231812] hover:bg-[#231812] hover:text-[#faf4ed] transition-colors"
            >
              Sets por Nivel
            </a>
            <a
              href="#analisis-visuales"
              className="rounded-full bg-[#ddb089] px-4 py-2 text-xs font-extrabold text-[#231812] hover:bg-[#231812] hover:text-[#faf4ed] transition-colors"
            >
              Top 20 Análisis
            </a>
          </div>

          <Link
            href="/configurador/"
            className="inline-flex items-center gap-2 rounded-full bg-[#f6ebe1] py-1.5 pl-1.5 pr-4 text-xs font-extrabold text-[#231812] shadow-xs hover:bg-white transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#231812] text-xs text-[#faf4ed]">
              →
            </span>
            <span>Abrir Configurador Completo</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
