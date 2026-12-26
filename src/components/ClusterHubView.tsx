import Link from "next/link";
import { ITEMS_PER_HUB_PAGE } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  basePath,
  title,
  eyebrow,
  description,
  badge,
  articles,
  page = 1,
}: {
  basePath: string;
  title: string;
  eyebrow: string;
  description: string;
  badge?: string;
  articles: ArticleCardDTO[];
  page?: number;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const visible = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  const txCount = articles.filter((a) => a.type === "transactional").length;
  const infoCount = articles.filter((a) => a.type === "informational").length;

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap">
        <div className="rounded-[2.25rem] bg-[#e8be99]/65 p-7 sm:p-10">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#543c2e]">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#231812] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#3a281d]">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-bold text-[#231812]">
            {badge && (
              <span className="rounded-full bg-white/80 px-3 py-1 font-mono text-[11px]">
                {badge}
              </span>
            )}
            <span className="rounded-full bg-[#231812] px-3 py-1 text-[#faf4ed]">
              {articles.length} artículos activos ({txCount} comparativas · {infoCount} guías)
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="medp-card group flex flex-col overflow-hidden rounded-3xl border border-[#e5d2c0] bg-white"
            >
              {item.type === "transactional" && item.requiresImage && item.image && (
                <div className="relative overflow-hidden bg-[#e8be99]/30">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase ${
                        item.type === "transactional"
                          ? "bg-[#231812] text-[#e8be99]"
                          : "bg-[#e8be99]/55 text-[#231812]"
                      }`}
                    >
                      {item.type === "transactional" && item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Guía Técnica"}
                    </span>
                    <span className="font-mono text-[10px] text-[#785c4c]">
                      {item.releaseAt}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-lg font-black leading-snug text-[#231812] group-hover:text-[#c86d3b] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#543c2e] line-clamp-3">
                    {item.metaDescription}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#f0e2d4] pt-3 text-[11px] font-bold text-[#231812]">
                  <span>{item.readTime}</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Leer guía →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Crawlable HTML Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginación de artículos"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            {safePage > 1 && (
              <Link
                href={safePage === 2 ? basePath : `${basePath}?page=${safePage - 1}`}
                className="rounded-full border border-[#e5d2c0] bg-white px-4 py-2 text-xs font-extrabold text-[#231812] hover:border-[#231812]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? basePath : `${basePath}?page=${p}`}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                  p === safePage
                    ? "bg-[#231812] text-[#faf4ed]"
                    : "border border-[#e5d2c0] bg-white text-[#231812] hover:border-[#231812]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={`${basePath}?page=${safePage + 1}`}
                className="rounded-full border border-[#e5d2c0] bg-white px-4 py-2 text-xs font-extrabold text-[#231812] hover:border-[#231812]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
