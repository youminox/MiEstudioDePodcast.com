import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description:
    "Datos identificativos del titular legal de MiEstudioDePodcast.com, domicilio en Lima, Perú y canales oficiales de contacto.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#e5d2c0] bg-white p-5 sm:p-10 text-[15px] leading-relaxed text-[#3a281d] break-words">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8c5a3c]">
          Titularidad y Contacto
        </p>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#231812] sm:text-4xl">
          Aviso Legal y Contacto
        </h1>

        <p>
          En cumplimiento de las obligaciones de transparencia e información general, se comunica que el sitio web <strong>{SITE_DOMAIN}</strong> es titularidad de:
        </p>

        <ul className="space-y-2 rounded-3xl bg-[#faf4ed] p-5 text-sm">
          <li>
            <strong>Titular y Propietario Legal:</strong>{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              {LEGAL_OWNER.name}
            </Link>
          </li>
          <li>
            <strong>Domicilio:</strong> {LEGAL_OWNER.address}
          </li>
          <li>
            <strong>Correo electrónico de contacto:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c86d3b] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
          <li>
            <strong>Dominio:</strong> {SITE_DOMAIN}
          </li>
        </ul>

        <p>
          Para consultas editoriales, sugerencias de modelos a analizar, reportes técnicos o cuestiones legales, puedes escribir directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
      </div>
    </section>
  );
}
