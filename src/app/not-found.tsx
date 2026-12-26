import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20">
      <div className="wrap max-w-2xl text-center">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c86d3b]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-4xl font-black text-[#231812] sm:text-5xl">
          Esta página no está en el aire
        </h1>
        <p className="mt-4 text-sm text-[#543c2e]">
          La URL que buscas no existe o fue movida. Puedes volver a la portada o calcular el presupuesto de tu estudio en nuestro configurador.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#231812] px-6 py-3 text-xs font-extrabold text-[#faf4ed] hover:bg-[#3d2a20]"
          >
            Volver al Inicio
          </Link>
          <Link
            href="/configurador/"
            className="rounded-full border border-[#231812]/20 bg-white px-6 py-3 text-xs font-extrabold text-[#231812] hover:border-[#231812]"
          >
            Abrir Configurador
          </Link>
        </div>
      </div>
    </section>
  );
}
