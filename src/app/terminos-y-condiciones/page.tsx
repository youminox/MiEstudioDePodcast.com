import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso | ${SITE_DOMAIN}`,
  description:
    "Condiciones generales de acceso y uso del contenido, configurador de presupuesto y comparativas de MiEstudioDePodcast.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#e5d2c0] bg-white p-5 sm:p-10 text-[15px] leading-relaxed text-[#3a281d] break-words">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8c5a3c]">
          Condiciones de Uso
        </p>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#231812] sm:text-4xl">
          Términos y Condiciones
        </h1>

        <p>
          El acceso y uso de <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          ({LEGAL_OWNER.address}, correo{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          ), implica la aceptación plena de los presentes Términos y Condiciones.
        </p>

        <h2 className="font-display text-xl font-black text-[#231812]">
          1. Carácter informativo de las guías y del configurador
        </h2>
        <p>
          Todos los artículos, tablas comparativas, esquemas acústicos y presupuestos estimados generados por el Configurador Interactivo de Estudio tienen finalidad estrictamente informativa y orientativa. Antes de comprar un equipo electrónico, verifica siempre las especificaciones finales, compatibilidad eléctrica y garantía directamente en la tienda del vendedor.
        </p>

        <h2 className="font-display text-xl font-black text-[#231812]">
          2. Propiedad intelectual
        </h2>
        <p>
          Los textos, estructura editorial, código del configurador y diseños propios publicados en {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Queda prohibida su reproducción total o masiva con fines comerciales sin autorización previa por escrito.
        </p>

        <h2 className="font-display text-xl font-black text-[#231812]">
          3. Enlaces externos y responsabilidad
        </h2>
        <p>
          {SITE_DOMAIN} incluye enlaces externos hacia tiendas de Amazon para facilitar la consulta y compra de productos analizados. No somos responsables de la gestión de pedidos, envíos, devoluciones, garantías ni cambios de precio realizados por terceros comercios.
        </p>
      </div>
      </div>
    </section>
  );
}
