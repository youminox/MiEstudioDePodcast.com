import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import HeroPodcastStage from "@/components/home/HeroPodcastStage";
import CurvedMarqueeDivider from "@/components/home/CurvedMarqueeDivider";
import StickyMicScrollSection from "@/components/home/StickyMicScrollSection";
import StudioLineupShowcase from "@/components/home/StudioLineupShowcase";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import PodcastStudioConfigurator from "@/components/PodcastStudioConfigurator";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Crea tu Estudio de Podcast, Entrevistas y Streaming`,
  description:
    "Guía en español y configurador interactivo de presupuesto para montar tu estudio de podcast y videopodcast 4K. Comparativas reales de micrófonos, interfaces, cámaras e iluminación en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Configurador de Estudio de Podcast y Comparativas`,
    description:
      "Calcula tu presupuesto según participantes, espacio y calidad 4K. Analizamos equipos de Røde, Shure, Focusrite, Elgato, Sony, Logitech y DJI en Amazon.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cuánto cuesta montar un estudio de podcast decente desde cero?",
    a: "Para 1 persona en solitario con audio limpio en casa puedes empezar entre 150 y 350 €/$ (micrófono dinámico USB/XLR como FIFINE AM8 o Samson Q2U, brazo articulado y auriculares cerrados). Para 2 personas con interfaz XLR y videopodcast Full HD/4K, el rango prosumer real oscila entre 650 y 1.500 €/$. Usa nuestro Configurador Interactivo arriba para calcular tu caso exacto.",
  },
  {
    q: "¿Es mejor un micrófono dinámico o de condensador para grabar podcast en casa?",
    a: "En el 90% de habitaciones domésticas sin tratamiento acústico profesional, conviene un micrófono dinámico cardioide (Shure MV7+, Shure SM7B/SM7dB, Røde PodMic o FIFINE AM8). Los condensadores captan más detalle agudo, pero también amplifican el eco de las paredes, ventiladores del PC y tráfico exterior.",
  },
  {
    q: "¿Necesito una interfaz de audio si compro un micrófono híbrido USB/XLR?",
    a: "No al principio. Modelos híbridos como Shure MV7+, Røde PodMic USB o FIFINE AM8 se conectan directo por USB-C a tu ordenador con DSP y salida de auriculares integrados. Cuando decidas añadir una segunda o cuarta voz presencial, aprovechas su salida XLR con una Focusrite Scarlett, Vocaster o RødeCaster sin cambiar de micrófono.",
  },
  {
    q: "¿Qué cámara conviene para grabar un videopodcast de más de 1 hora sin cortes?",
    a: "Prioriza cámaras sin espejo (mirrorless) con salida Clean HDMI y sin límite artificial de 30 minutos ni sobrecalentamiento rápido: Sony ZV-E10 / ZV-E10 II, Sony Alpha A6400/A6700 o Panasonic Lumix S5 II. Acompáñalas siempre con alimentación continua (USB-C PD o Dummy Battery) y una capturadora como Elgato Cam Link 4K o Blackmagic ATEM Mini Pro.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Hero Juno ("Protein Iced Tea") Adapted to Podcast Broadcast Studio */}
      <HeroPodcastStage
        activeCount={published.length}
        imagesCount={featuredWithPhotos.length}
      />

      {/* 2. Curved Arched Espresso Marquee Divider */}
      <CurvedMarqueeDivider />

      {/* 3. Interactive Podcast Studio Budget & Gear Configurator */}
      <PodcastStudioConfigurator publishedSlugs={publishedSlugs} />

      {/* 4. Juno Sticky Broadcast Microphone + Flowing White Wave + 4 Alternating Tilted Cards */}
      <StickyMicScrollSection />

      {/* 5. Juno 3-Format Studio Lineup Showcase */}
      <StudioLineupShowcase />

      {/* 5.5 Live Amazon Creators ES Star Gear Showcase */}
      <AmazonHomeShowcase />

      {/* 6. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-20 border-y border-[#e5d2c0] bg-white py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c86d3b]">
                  selección editorial con análisis real
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
                  Rankings y Análisis Destacados en Amazon
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#543c2e]">
                  Comparativas técnicas y reseñas en profundidad de los equipos más buscados en Amazon España y USA/Latinoamérica: micrófonos Shure y Røde, consolas RødeCaster, interfaces Focusrite, cámaras Sony 4K, iluminación LED y accesorios.
                </p>
              </div>
              <Link
                href="/guias/"
                className="inline-flex items-center gap-2 rounded-full bg-[#231812] px-5 py-2.5 text-xs font-extrabold text-[#faf4ed] hover:bg-[#3d2a20] self-start"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="medp-card group flex flex-col overflow-hidden rounded-3xl border border-[#e5d2c0] bg-[#faf4ed]/55"
                >
                  <div className="relative overflow-hidden bg-[#e8be99]/30">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#231812]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#e8be99]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-black leading-snug text-[#231812] group-hover:text-[#c86d3b] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#543c2e] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#e5d2c0] pt-3 text-[11px] font-bold text-[#231812]">
                      <span>{item.readTime}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. 8 Thematic Cluster Hubs Bento Grid */}
      <section id="categorias" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c86d3b]">
              arquitectura por silos técnicos
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
              Explora las 8 Categorías de Estudio
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="medp-card group flex flex-col justify-between rounded-3xl border border-[#e5d2c0] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e8be99]/50 text-xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#faf4ed] px-3 py-1 font-mono text-[11px] font-bold text-[#543c2e]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#231812] group-hover:text-[#c86d3b] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#543c2e]">
                    {c.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#f0e2d4] pt-3 font-mono text-[10px] font-bold text-[#8c5a3c]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Trending Informational Guides */}
      {featuredInfos.length > 0 && (
        <section id="guias" className="scroll-mt-20 border-t border-[#e5d2c0] bg-[#f6ebe1]/75 py-16 sm:py-24">
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c86d3b]">
                  tendencias de grabación y producción
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
                  Guías Prácticas para Grabar, Iluminar y Publicar
                </h2>
              </div>
              <Link
                href="/guias/"
                className="rounded-full border border-[#231812]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#231812] hover:border-[#231812] self-start"
              >
                Explorar índice completo →
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="medp-card group flex flex-col justify-between rounded-3xl border border-[#e5d2c0] bg-white p-5"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#e8be99]/50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#231812]">
                      Guía Verificada
                    </span>
                    <h3 className="mt-3 font-display text-base font-black leading-snug text-[#231812] group-hover:text-[#c86d3b] transition-colors">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#543c2e] line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#f0e2d4] text-[11px] font-bold text-[#231812]">
                    <span>{info.readTime}</span>
                    <span>Leer →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. E-E-A-T Editorial Trust + Smooth Home FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-[2.25rem] bg-[#231812] p-7 sm:p-8 text-[#faf4ed]">
              <span className="font-script-note text-2xl font-bold text-[#e8be99]">
                criterio técnico independiente
              </span>
              <h2 className="mt-1 font-display text-3xl font-black leading-tight text-white">
                Cómo Evaluamos Micrófonos, Interfaces y Cámaras
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#e5d2c0]">
                En <strong>{SITE_DOMAIN}</strong> contrastamos fichas técnicas verificables y escenarios reales de grabación en casa: respuesta polar y rechazo de eco, ruido equivalente de entrada (EIN), ganancia limpia (dB), salida Clean HDMI, índices de fidelidad cromática CRI/TLCI y estabilidad térmica en grabaciones largas.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full bg-[#e8be99] px-5 py-2.5 text-xs font-black text-[#231812] hover:bg-white transition-colors"
                >
                  Nuestra Metodología
                </Link>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Sobre el Propietario
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="font-script-note text-2xl font-bold text-[#c86d3b]">
              dudas frecuentes resueltas
            </span>
            <h2 className="font-display text-3xl font-black tracking-tight text-[#231812]">
              Preguntas Clave Antes de Montar tu Estudio
            </h2>
            <div className="mt-4 space-y-3">
              {HOME_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-3xl border border-[#e5d2c0] bg-white p-5 open:border-[#231812]/40"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-extrabold text-[#231812] list-none">
                    <span>{faq.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f6ebe1] text-sm font-black transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#4b3528]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
