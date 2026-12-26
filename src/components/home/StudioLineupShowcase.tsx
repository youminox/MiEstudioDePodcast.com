import Link from "next/link";

const LINEUP = [
  {
    id: "creador-usb",
    scriptLabel: "1 Voz · Inicio Ágil",
    badge: "USB-C / XLR Híbrido · 150–380 €/$",
    title: "Set Creador Solitario",
    desc: "Micrófono dinámico híbrido (FIFINE AM8, Shure MV7+ o Røde PodMic USB), brazo de perfil bajo y auriculares cerrados sin necesidad de mesa externa.",
    href: "/categoria/microfonos-podcast/",
    bg: "bg-[#f3d489]",
    scale: "lg:scale-95",
    code: "1 VOZ",
  },
  {
    id: "entrevistas-xlr",
    scriptLabel: "El estándar de entrevistas",
    badge: "XLR Multipista · 550–1.500 €/$",
    title: "Mesa Entrevistas 2–4 Voces",
    desc: "2 a 4 dinámicos XLR (Shure MV7X / SM7dB o Røde PodMic) con Focusrite Scarlett 4ª Gen, Vocaster Two o RødeCaster Pro II/Duo y Mix-Minus.",
    href: "/categoria/interfaces-mezcladoras-audio/",
    bg: "bg-[#e8be99]",
    scale: "lg:scale-105 lg:-translate-y-3",
    code: "2–4 XLR",
  },
  {
    id: "videopodcast-4k",
    scriptLabel: "YouTube & Spotify Video",
    badge: "4K Clean HDMI · Softbox COB",
    title: "Plató Videopodcast 4K",
    desc: "Cámaras Sony ZV-E10 II / A6700, capturadora Cam Link 4K o switcher ATEM Mini Pro, focos Amaran 100x S / Elgato Key Light y Stream Deck +.",
    href: "/categoria/camaras-capturadoras-videopodcast/",
    bg: "bg-[#e5a28f]",
    scale: "lg:scale-95",
    code: "4K CINE",
  },
];

export default function StudioLineupShowcase() {
  return (
    <section
      id="formatos-estudio"
      className="relative overflow-hidden bg-[#faf4ed] py-16 sm:py-24"
    >
      {/* Corner decorative floating acoustic badges inspired by Juno depth-of-field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-12 hidden h-16 w-16 items-center justify-center rounded-full bg-[#e8be99]/55 font-mono text-xs font-black text-[#231812]/45 blur-[1px] lg:flex"
      >
        48kHz
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-20 hidden h-20 w-20 items-center justify-center rounded-full bg-[#f3d489]/55 font-mono text-xs font-black text-[#231812]/45 blur-[1px] lg:flex"
      >
        32-bit
      </div>

      <div className="wrap relative z-10">
        {/* Juno Two-Tone Stacked Centered Display Heading */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <h2 className="font-display text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#231812] sm:text-6xl">
            Tu estudio a medida, sin pagar por equipo que no necesitas.
            <span className="mt-1 block text-[#c86d3b]">
              ¿Qué nivel de producción buscas hoy?
            </span>
          </h2>
        </div>

        {/* 3-Pillar Lineup Showcase with Handwritten Labels + Curved Arrows */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {LINEUP.map((item, idx) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="mb-3 flex flex-col items-center">
                <span className="font-script-note text-2xl font-bold text-[#231812]">
                  {item.scriptLabel}
                </span>
                <svg
                  width="36"
                  height="26"
                  viewBox="0 0 36 26"
                  fill="none"
                  className="text-[#231812]"
                  aria-hidden="true"
                >
                  <path
                    d={
                      idx === 0
                        ? "M6 2C12 10 18 16 24 22M24 22L16 21M24 22L23 14"
                        : idx === 2
                          ? "M30 2C24 10 18 16 12 22M12 22L20 21M12 22L13 14"
                          : "M18 2V22M18 22L12 16M18 22L24 16"
                    }
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <Link
                href={item.href}
                className={`medp-card group flex h-full w-full flex-col justify-between rounded-[2.25rem] ${item.bg} p-7 text-left shadow-md ${item.scale}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[11px] font-black text-[#231812]">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-extrabold text-[#231812]/80">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-black tracking-tight text-[#231812] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#3a281d]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-[#231812]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#231812] text-[#faf4ed] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  <span>Explorar comparativas</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
