import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos, evaluamos y comparamos micrófonos, interfaces de audio, cámaras 4K, iluminación LED y accesorios para podcast en MiEstudioDePodcast.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#e8be99]/65 p-7 sm:p-10">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#543c2e]">
            E-E-A-T · Metodología Independiente
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
            Sobre {SITE_NAME} y Cómo Evaluamos Cada Equipo
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#3a281d]">
            <strong>{SITE_DOMAIN}</strong> es una guía técnica independiente en español, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicada a ayudar a podcasters, entrevistadores y creadores audiovisuales a diseñar estudios fiables y bien equilibrados.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e5d2c0] bg-white p-7 sm:p-9 space-y-6 text-[15px] leading-relaxed text-[#3a281d]">
          <h2 className="font-display text-2xl font-black text-[#231812]">
            1. Cómo Investigamos y Evaluamos los Productos
          </h2>
          <p>
            Nunca publicamos reseñas genéricas copiando fichas comerciales. Cada análisis técnico y comparativa en {SITE_DOMAIN} contrasta cinco pilares verificables pensados para entornos reales de grabación en casa y estudios pequeños:
          </p>
          <ul className="space-y-3 rounded-3xl bg-[#faf4ed] p-5 text-sm">
            <li>
              <strong>• Compatibilidad de ganancia y ruido propio (EIN):</strong> Verificamos los decibelios reales que entrega cada interfaz o consola (dB de ganancia limpia y ruido equivalente de entrada en dBu) frente a la sensibilidad de cada micrófono dinámico (dBV/Pa) para saber si requiere preamplificador en línea.
            </li>
            <li>
              <strong>• Rechazo fuera de eje y acústica doméstica:</strong> Priorizamos el comportamiento cardioide/supercardioide y la resistencia a plosivas y eco en habitaciones sin tratar, el escenario real de la mayoría de creadores en España y Latinoamérica.
            </li>
            <li>
              <strong>• Vídeo continuo sin cortes (Clean HDMI y térmica):</strong> En cámaras mirrorless y webcams evaluamos salida HDMI limpia, límite de tiempo de grabación en 4K, disipación térmica en entrevistas de más de 60 minutos y opciones de alimentación continua.
            </li>
            <li>
              <strong>• Fidelidad de color y silencio en iluminación:</strong> Analizamos índices CRI/TLCI (&gt;95), rango Kelvin bi-color, difusión suave y nivel de ruido del ventilador (dBA) para evitar zumbidos captados por el micrófono.
            </li>
            <li>
              <strong>• Relación calidad-precio verificada en Amazon:</strong> Comparamos modelos reales disponibles tanto en Amazon España como en Amazon USA/Latinoamérica, señalando abiertamente pros, contras y para qué perfil de creador NO merece la pena un equipo.
            </li>
          </ul>

          <h2 className="font-display text-2xl font-black text-[#231812]">
            2. Independencia Editorial y Transparencia
          </h2>
          <p>
            Participamos en el Programa de Afiliados de Amazon para financiar el mantenimiento de la web, el configurador interactivo gratuito y las actualizaciones continuas de nuestras guías. Las recomendaciones se deciden por criterio técnico y compatibilidad real, nunca por el porcentaje de comisión de una marca.
          </p>

          <h2 className="font-display text-2xl font-black text-[#231812]">
            3. Contacto Editorial
          </h2>
          <p>
            Si detectas una actualización de firmware, una nueva generación de modelo o deseas hacernos llegar una sugerencia, escribe directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c86d3b] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
