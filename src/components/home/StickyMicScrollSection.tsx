"use client";

import { useEffect, useRef, useState } from "react";

const BENEFIT_CARDS = [
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "🎙️",
    title: "DINÁMICO EN CASA",
    doodle: "squiggle",
    text: "En habitaciones sin tratamiento acústico, un micrófono dinámico cardioide (Shure MV7+, Røde PodMic o FIFINE AM8) rechaza el eco de las paredes y el teclado mucho mejor que un condensador sensible.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🎚️",
    title: "GANANCIA LIMPIA",
    doodle: "zigzag",
    text: "Un micro dinámico exigente necesita entre 55 y 65 dB de previo limpio para sonar sin soplido de fondo. Elegir bien tu interfaz (Scarlett 4ª Gen, Vocaster, RødeCaster) evita gastar de más en activadores.",
  },
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "💡",
    title: "LUZ SUAVE A 45°",
    doodle: "heart",
    text: "Una buena luz difusa (panel LED o foco COB con softbox a 45°) mejora tu videopodcast más que duplicar el presupuesto de cámara, logrando tonos de piel naturales sin reflejos en gafas.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🎧",
    title: "PISTAS SEPARADAS",
    doodle: "cross",
    text: "Grabar cada voz en pista independiente (multipista) con auriculares cerrados y Loopback te permite limpiar ruidos, nivelar a -16 LUFS y sacar clips verticales 9:16 en minutos.",
  },
];

function Doodle({ type }: { type: string }) {
  if (type === "squiggle") {
    return (
      <svg width="42" height="12" viewBox="0 0 42 12" fill="none" aria-hidden="true">
        <path d="M2 7C8 2 14 10 20 6C26 2 32 10 40 5" stroke="#231812" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zigzag") {
    return (
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
        <path d="M2 10L9 2L16 10L23 2L30 10L38 2" stroke="#231812" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M12 17.5C12 17.5 3 12 3 6.5C3 3.8 5.2 2 7.6 2C9.4 2 11 3 12 4.6C13 3 14.6 2 16.4 2C18.8 2 21 3.8 21 6.5C21 12 12 17.5 12 17.5Z" stroke="#231812" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#231812" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StickyMicScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tiltDeg, setTiltDeg] = useState(-8);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      setTiltDeg(Math.sin(progress * Math.PI * 2) * 11);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="claves-estudio"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#faf4ed] py-16 sm:py-24"
    >
      {/* Flowing Pure White Wave Path behind the sticky studio microphone (Juno signature) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 320 40, 480 340, 740 380 C 1020 420, 1180 180, 1480 260"
          stroke="#FFFFFF"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <path
          d="M-60 660 C 280 560, 560 820, 860 720 C 1140 620, 1280 780, 1500 710"
          stroke="#FFFFFF"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
      </svg>

      <div className="wrap relative z-10">
        <div className="text-center mb-10">
          <span className="font-script-note text-2xl font-bold text-[#c86d3b]">
            ingeniería real para acertar a la primera
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
            4 Reglas de Oro de un Estudio que Suena Bien
          </h2>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Alternating Cards (1 & 3) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
            {[BENEFIT_CARDS[0], BENEFIT_CARDS[2]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#e8be99] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(35,24,18,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#231812]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Center Sticky Animated Broadcast Microphone (Desktop sticky) */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <div
                className="transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${tiltDeg.toFixed(2)}deg)` }}
              >
                <svg
                  width="196"
                  height="310"
                  viewBox="0 0 196 310"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[0_28px_32px_rgba(35,24,18,0.22)]"
                >
                  <defs>
                    <linearGradient id="stickyCopperMic" x1="40" y1="30" x2="156" y2="30" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#944B24" />
                      <stop offset="35%" stopColor="#E9A774" />
                      <stop offset="60%" stopColor="#F8D8BA" />
                      <stop offset="100%" stopColor="#85411D" />
                    </linearGradient>
                    <linearGradient id="stickyDarkMic" x1="40" y1="120" x2="156" y2="120" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1A110C" />
                      <stop offset="40%" stopColor="#4A3326" />
                      <stop offset="100%" stopColor="#170F0A" />
                    </linearGradient>
                  </defs>
                  {/* Foam Head */}
                  <rect x="44" y="16" width="108" height="114" rx="48" fill="url(#stickyDarkMic)" />
                  <line x1="60" y1="54" x2="136" y2="54" stroke="#E8BE99" strokeWidth="2" strokeOpacity="0.35" strokeDasharray="4 4" />
                  <line x1="56" y1="74" x2="140" y2="74" stroke="#E8BE99" strokeWidth="2" strokeOpacity="0.35" strokeDasharray="4 4" />
                  <line x1="60" y1="94" x2="136" y2="94" stroke="#E8BE99" strokeWidth="2" strokeOpacity="0.35" strokeDasharray="4 4" />
                  {/* Copper Collar */}
                  <rect x="44" y="124" width="108" height="14" rx="5" fill="url(#stickyCopperMic)" />
                  {/* Body */}
                  <path d="M48 138H148V244C148 258 136 270 122 270H74C60 270 48 258 48 244V138Z" fill="url(#stickyDarkMic)" />
                  <rect x="86" y="270" width="24" height="24" rx="6" fill="#231812" />
                  <rect x="70" y="288" width="56" height="12" rx="6" fill="url(#stickyCopperMic)" />
                  <text x="98" y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="15" fontWeight="900">
                    BROADCAST
                  </text>
                  <text x="98" y="200" textAnchor="middle" fill="#E8BE99" fontFamily="monospace" fontSize="10" fontWeight="700">
                    -16 LUFS · 48 kHz
                  </text>
                  <circle cx="98" cy="234" r="10" fill="#B84A32" />
                </svg>
              </div>
              <p className="mt-4 font-script-note text-2xl font-bold text-[#231812]">
                sonido limpio desde el día 1
              </p>
            </div>
          </div>

          {/* Right Alternating Cards (2 & 4) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-20">
            {[BENEFIT_CARDS[1], BENEFIT_CARDS[3]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#e8be99] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(35,24,18,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#231812]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
