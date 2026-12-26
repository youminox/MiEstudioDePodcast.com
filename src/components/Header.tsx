"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("medp-region-change", onChange);
    return () => window.removeEventListener("medp-region-change", onChange);
  }, []);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#231812]/10 bg-[#faf4ed]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#231812] text-sm font-black text-[#e8be99] shadow-sm transition-transform group-hover:scale-105">
            🎙️
          </span>
          <span className="font-display text-lg sm:text-xl font-black tracking-tight text-[#231812] lowercase">
            miestudiodepodcast<span className="text-[#c86d3b]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          <Link
            href="/configurador/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#231812] hover:bg-[#e8be99]/45 transition-colors"
          >
            Configurador
          </Link>
          <Link
            href="/categoria/microfonos-podcast/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543c2e] hover:bg-[#e8be99]/45 hover:text-[#231812] transition-colors"
          >
            Micrófonos
          </Link>
          <Link
            href="/categoria/interfaces-mezcladoras-audio/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543c2e] hover:bg-[#e8be99]/45 hover:text-[#231812] transition-colors"
          >
            Interfaces
          </Link>
          <Link
            href="/categoria/camaras-capturadoras-videopodcast/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543c2e] hover:bg-[#e8be99]/45 hover:text-[#231812] transition-colors"
          >
            Cámaras 4K
          </Link>
          <Link
            href="/categoria/iluminacion-estudio-podcast/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543c2e] hover:bg-[#e8be99]/45 hover:text-[#231812] transition-colors"
          >
            Iluminación
          </Link>
          <Link
            href="/guias/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543c2e] hover:bg-[#e8be99]/45 hover:text-[#231812] transition-colors"
          >
            Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-[#231812]/15 bg-[#f6ebe1] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Tienda Amazon preferida"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#231812] text-[#faf4ed]"
                  : "text-[#543c2e] hover:text-[#231812]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#231812] text-[#faf4ed]"
                  : "text-[#543c2e] hover:text-[#231812]"
              }`}
            >
              US/Latam
            </button>
          </div>

          <button
            type="button"
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#231812] px-4 py-2 text-xs font-extrabold text-[#faf4ed] hover:bg-[#3d2a20] transition-colors cursor-pointer"
          >
            <span>💬</span>
            <span>Asesor</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#231812]/15 bg-white text-sm font-bold text-[#231812] lg:hidden cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#231812]/10 bg-[#faf4ed] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-bold text-[#231812]">
            <Link href="/configurador/" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#e8be99]/50 px-3.5 py-2.5">
              🎛️ Configurador de Estudio y Presupuesto
            </Link>
            <Link href="/categoria/microfonos-podcast/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🎙️ Micrófonos de Estudio
            </Link>
            <Link href="/categoria/microfonos-inalambricos-grabadoras/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📡 Inalámbricos y Grabadoras
            </Link>
            <Link href="/categoria/interfaces-mezcladoras-audio/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🎛️ Interfaces y Consolas
            </Link>
            <Link href="/categoria/auriculares-monitorizacion/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🎧 Auriculares de Estudio
            </Link>
            <Link href="/categoria/camaras-capturadoras-videopodcast/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🎥 Cámaras 4K y Capturadoras
            </Link>
            <Link href="/categoria/iluminacion-estudio-podcast/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              💡 Iluminación LED y Softboxes
            </Link>
            <Link href="/categoria/brazos-tripodes-accesorios/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🦾 Brazos, Trípodes y Stream Deck
            </Link>
            <Link href="/categoria/acustica-kits-produccion/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🎚️ Acústica, Kits y Producción
            </Link>
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📚 Todas las Guías
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
