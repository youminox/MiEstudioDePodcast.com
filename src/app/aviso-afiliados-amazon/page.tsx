import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description:
    "Información legal y transparencia sobre la participación de MiEstudioDePodcast.com en el Programa de Afiliados de Amazon España y Amazon USA/Latinoamérica.",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosAmazonPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#e5d2c0] bg-white p-5 sm:p-10 text-[15px] leading-relaxed text-[#3a281d] break-words">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8c5a3c]">
          Divulgación de Afiliados · Cumplimiento Amazon Associates
        </p>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#231812] sm:text-4xl">
          Aviso de Afiliados de Amazon
        </h1>

        <p>
          <strong>En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
        </p>

        <p>
          Este sitio web, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          (domiciliado en {LEGAL_OWNER.address}, correo de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          ), participa en el Programa de Afiliados de Amazon EU (Amazon España, <code>amazon.es</code>) y en Amazon Services LLC Associates Program (Amazon Estados Unidos y envíos a Latinoamérica, <code>amazon.com</code>).
        </p>

        <h2 className="font-display text-xl font-black text-[#231812]">
          ¿Cómo funcionan los enlaces de afiliado?
        </h2>
        <p>
          Cuando haces clic en un botón o enlace marcado hacia Amazon desde nuestras comparativas, reseñas o desde el Configurador Interactivo de Estudio y realizas una compra elegible, Amazon puede abonarnos una pequeña comisión de referencia. <strong>El precio que pagas en Amazon es exactamente el mismo</strong>: jamás se añade ningún recargo ni coste extra al usuario.
        </p>

        <h2 className="font-display text-xl font-black text-[#231812]">
          Disponibilidad y precios
        </h2>
        <p>
          Los precios orientativos y la disponibilidad de micrófonos, interfaces, cámaras, iluminación y accesorios mostrados en {SITE_DOMAIN} tienen carácter meramente informativo y pueden cambiar en cualquier momento en Amazon. El precio y las condiciones válidas en el momento de la compra serán siempre los que muestre la página oficial de Amazon al finalizar tu pedido.
        </p>

        <h2 className="font-display text-xl font-black text-[#231812]">
          Marcas comerciales
        </h2>
        <p>
          Amazon y el logotipo de Amazon son marcas registradas de Amazon.com, Inc. o de sus filiales. Las marcas mencionadas en nuestras guías (Røde, Shure, Focusrite, Elgato, Sony, Logitech, DJI, Hollyland, FIFINE, Maono, Audio-Technica, Beyerdynamic, Zoom, Tascam, Amaran, Godox, entre otras) pertenecen a sus respectivos propietarios.
        </p>
      </div>
      </div>
    </section>
  );
}
