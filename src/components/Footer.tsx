import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#231812]/15 bg-[#231812] text-[#f6ebe1]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8be99] text-sm font-black text-[#231812]">
                🎙️
              </span>
              <span className="font-display text-xl font-black tracking-tight text-white lowercase">
                miestudiodepodcast<span className="text-[#e8be99]">.com</span>
              </span>
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-[#e5d2c0]/85">
              Guía independiente en español especializada en diseñar tu propio estudio de podcast, entrevistas, streaming y videopodcast 4K con comparativas reales de micrófonos, interfaces, cámaras e iluminación en Amazon España y USA/Latinoamérica.
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#e8be99]">
              Amazon ES (charlielingan-21) · Amazon US/Latam (charlielingan-20)
            </p>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#e8be99]">
              Audio y Grabación
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#f6ebe1]/85">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#e8be99] transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#e8be99]">
              Vídeo, Acústica y Herramientas
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#f6ebe1]/85">
              <li>
                <Link href="/configurador/" className="font-bold text-white hover:text-[#e8be99]">
                  🎛️ Configurador de Estudio y Presupuesto
                </Link>
              </li>
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#e8be99] transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guias/" className="hover:text-[#e8be99] transition-colors">
                  📚 Índice de Guías Publicadas
                </Link>
              </li>
              <li>
                <Link href="/mapa-del-sitio/" className="hover:text-[#e8be99] transition-colors">
                  🗺️ Mapa del Sitio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#e8be99]">
              Transparencia y Legal
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#f6ebe1]/85">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-[#e8be99] transition-colors">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-[#e8be99] transition-colors">
                  Propietario Editorial
                </Link>
              </li>
              <li>
                <Link href="/aviso-afiliados-amazon/" className="hover:text-[#e8be99] transition-colors">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-[#e8be99] transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-[#e8be99] transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-[#e8be99] transition-colors">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#e5d2c0]/80">
          <p>
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-bold text-[#e8be99] underline decoration-[#e8be99]/50 underline-offset-4 hover:text-white"
            >
              {LEGAL_OWNER.name}
            </Link>
            .
          </p>
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · {LEGAL_OWNER.address} ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
