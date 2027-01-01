import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description:
    "Política de Privacidad y tratamiento de datos personales de MiEstudioDePodcast.com, propiedad de CARLOS EDEN LINGAN BORJA.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#e5d2c0] bg-white p-5 sm:p-10 text-[15px] leading-relaxed text-[#3a281d] break-words">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8c5a3c]">
          Protección de Datos y Cookies
        </p>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#231812] sm:text-4xl">
          Política de Privacidad
        </h1>

        <p>
          La presente Política de Privacidad regula el tratamiento de la información recopilada durante la navegación en <strong>{SITE_DOMAIN}</strong>, sitio web titularidad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
            {LEGAL_OWNER.name}
          </Link>
          , domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <h2 className="font-display text-xl font-black text-[#231812]">
          1. Datos recopilados y finalidad
        </h2>
        <p>
          La navegación por nuestras guías y el uso del Configurador Interactivo de Estudio no requieren registro ni formulario de datos personales. Únicamente se guarda de forma local en tu navegador (<code>localStorage</code>) tu preferencia de tienda Amazon (España o USA/Latam) y un identificador anónimo de sesión si decides utilizar el chat de asesoría técnica online para resolver consultas sobre equipamiento de podcast.
        </p>

        <h2 className="font-display text-xl font-black text-[#231812]">
          2. Publicidad (Google AdSense) y Enlaces de Afiliados (Amazon)
        </h2>
        <p>
          Este sitio utiliza Google AdSense para mostrar anuncios y enlaces de afiliación de Amazon España y Amazon Estados Unidos. Terceros proveedores, incluido Google, pueden utilizar cookies o tecnologías similares para mostrar anuncios basados en visitas anteriores del usuario a este u otros sitios web. Puedes gestionar o inhabilitar la publicidad personalizada desde la configuración de anuncios de tu cuenta de Google.
        </p>

        <h2 className="font-display text-xl font-black text-[#231812]">
          3. Derechos del usuario y contacto
        </h2>
        <p>
          Puedes ejercer tus derechos de acceso, rectificación, supresión u oposición, así como solicitar la eliminación de cualquier mensaje enviado mediante el chat online o por correo electrónico, escribiendo directamente a{" "}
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
