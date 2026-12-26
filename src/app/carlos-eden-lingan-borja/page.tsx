import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario legal, fundador y responsable editorial de MiEstudioDePodcast.com, nuestra misión y contacto directo.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador, Propietario Legal y Responsable Editorial",
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap max-w-4xl space-y-8">
          <div className="rounded-[2.25rem] bg-[#e8be99] p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-[#231812] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#e8be99]">
              Transparencia Editorial · Propietario Legal
            </span>
            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
              {LEGAL_OWNER.name}
            </h1>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#3a281d]">
              Fundador, propietario legal y director editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en {LEGAL_OWNER.address}. Esta página acredita la titularidad transparente del sitio conforme a las directrices de calidad E-E-A-T de Google, Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e5d2c0] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#231812] sm:text-3xl">
              Por qué Charlie Lingan creó {SITE_DOMAIN}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#3a281d]">
              Soy <strong>{LEGAL_OWNER.name}</strong> (conocido profesionalmente como <strong>Charlie Lingan</strong>) y creé <strong>{SITE_DOMAIN}</strong> con un propósito práctico muy claro: ayudar a creadores, entrevistadores, profesionales y emprendedores hispanohablantes a montar su propio estudio de podcast, streaming o videopodcast sin malgastar dinero en equipos incompatibles.
            </p>
            <p className="text-[15px] leading-relaxed text-[#3a281d]">
              Cuando empiezas a grabar en casa o en una oficina, es muy fácil cometer errores costosos: comprar un micrófono de condensador en una habitación con eco, adquirir un dinámico exigente sin saber si tu interfaz ofrece los 60 dB de ganancia necesarios, o elegir una cámara que se sobrecalienta a los 30 minutos de entrevista. Por eso diseñamos un configurador interactivo de presupuesto y guías honestas sobre micrófonos, interfaces, cámaras 4K, iluminación y acústica disponibles en Amazon España y Amazon USA/Latinoamérica.
            </p>
            <p className="text-[15px] leading-relaxed text-[#3a281d]">
              Puedes conocer más sobre mi trayectoria digital, proyectos editoriales y visión de negocio en mi sitio web oficial{" "}
              <a
                href="https://charlielingan.com"
                className="font-extrabold text-[#c86d3b] underline decoration-[#c86d3b]/60 underline-offset-4 hover:text-[#231812]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e5d2c0] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#231812]">
              Trayectoria y Respaldo Empresarial
            </h2>
            <p className="text-[15px] leading-relaxed text-[#3a281d]">
              Además de dirigir medios especializados y herramientas prácticas para lectores en español, respaldo mi labor editorial con experiencia directa en emprendimiento, comercio electrónico y gestión empresarial a través de proyectos propios:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#e5d2c0] bg-[#faf4ed] p-5">
                <p className="font-display text-lg font-black text-[#231812]">You Minox</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#543c2e]">
                  Proyecto especializado en comercio electrónico, posicionamiento de marca y operación directa al consumidor.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e5d2c0] bg-[#faf4ed] p-5">
                <p className="font-display text-lg font-black text-[#231812]">Venzzio</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#543c2e]">
                  Iniciativa comercial enfocada en experiencia digital, selección curada de catálogo y crecimiento orgánico sostenible.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e5d2c0] bg-[#faf4ed] p-5">
                <p className="font-display text-lg font-black text-[#231812]">Proflimsa</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#543c2e]">
                  Respaldo empresarial orientado a estándares operativos, abastecimiento y calidad de servicio en Perú.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#231812] p-7 sm:p-9 text-[#faf4ed] space-y-4">
            <h2 className="font-display text-2xl font-black text-white">
              Contacto Directo y Responsabilidad Editorial
            </h2>
            <p className="text-sm leading-relaxed text-[#e5d2c0]">
              Si tienes dudas sobre qué micrófono, interfaz, cámara o iluminación conviene para tu espacio, detectas algún dato técnico que podamos actualizar o necesitas comunicarte conmigo por cualquier consulta editorial o legal relacionada con <strong>{SITE_DOMAIN}</strong>, puedes escribirme directamente a:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#e8be99] px-6 py-3 text-sm font-black text-[#231812] hover:bg-white transition-colors"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Ver Metodología Editorial
              </Link>
              <Link
                href="/aviso-afiliados-amazon/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Aviso de Afiliados Amazon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
