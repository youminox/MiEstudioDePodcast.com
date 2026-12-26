import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio | ${SITE_DOMAIN}`,
  description:
    "Mapa del sitio HTML completo de MiEstudioDePodcast.com con acceso directo a la portada, configurador, categorías y todas las guías y comparativas activas.",
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-5xl space-y-10">
        <div className="rounded-[2.25rem] bg-[#e8be99]/65 p-7 sm:p-10">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#543c2e]">
            Navegación HTML Rastreable · {published.length} artículos activos
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#3a281d]">
            Acceso directo a todas las secciones principales, categorías especializadas y artículos publicados actualmente en la web.
          </p>
        </div>

        {/* Core Pages */}
        <div className="rounded-3xl border border-[#e5d2c0] bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-black text-[#231812]">Secciones Principales</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 text-sm font-semibold text-[#543c2e]">
            <li><Link href="/" className="hover:text-[#c86d3b] hover:underline">Inicio — {SITE_DOMAIN}</Link></li>
            <li><Link href="/configurador/" className="hover:text-[#c86d3b] hover:underline">Configurador de Estudio y Presupuesto</Link></li>
            <li><Link href="/guias/" className="hover:text-[#c86d3b] hover:underline">Todas las Guías y Comparativas</Link></li>
            <li><Link href="/sobre-nosotros/" className="hover:text-[#c86d3b] hover:underline">Sobre Nosotros y Metodología</Link></li>
            <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c86d3b] hover:underline">Propietario Editorial (Carlos Eden Lingan Borja)</Link></li>
            <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c86d3b] hover:underline">Aviso de Afiliados de Amazon</Link></li>
            <li><Link href="/politica-de-privacidad/" className="hover:text-[#c86d3b] hover:underline">Política de Privacidad</Link></li>
            <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c86d3b] hover:underline">Términos y Condiciones</Link></li>
            <li><Link href="/aviso-legal/" className="hover:text-[#c86d3b] hover:underline">Aviso Legal y Contacto</Link></li>
          </ul>
        </div>

        {/* Articles grouped by Cluster */}
        <div className="space-y-6">
          {CLUSTERS.map((cluster) => {
            const list = published.filter((a) => a.cluster === cluster.id);
            return (
              <div
                key={cluster.id}
                className="rounded-3xl border border-[#e5d2c0] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f0e2d4] pb-4">
                  <h2 className="font-display text-xl font-black text-[#231812]">
                    <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c86d3b]">
                      {cluster.icon} {cluster.name}
                    </Link>
                  </h2>
                  <span className="rounded-full bg-[#faf4ed] px-3 py-1 font-mono text-[11px] font-bold text-[#543c2e]">
                    {list.length} publicados
                  </span>
                </div>

                {list.length > 0 ? (
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 text-xs text-[#3a281d]">
                    {list.map((art) => (
                      <li key={art.slug} className="flex items-start gap-2">
                        <span className="mt-0.5 shrink-0 rounded bg-[#f6ebe1] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#543c2e]">
                          {art.type === "transactional" && art.transactionalSubtype
                            ? SUBTYPE_LABELS[art.transactionalSubtype]
                            : "Guía"}
                        </span>
                        <Link
                          href={`/${art.slug}/`}
                          className="font-semibold hover:text-[#c86d3b] hover:underline"
                        >
                          {art.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-xs text-[#785c4c]">
                    Guías en preparación para esta categoría.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
