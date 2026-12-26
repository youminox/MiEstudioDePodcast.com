import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Estudio de Podcast | ${SITE_DOMAIN}`,
  description:
    "Explora todas las comparativas de micrófonos, interfaces, cámaras 4K, iluminación LED y guías de producción de podcast publicadas en MiEstudioDePodcast.com.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default async function GuiasPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const pageNum = Math.max(1, Number.parseInt(sp?.page || "1", 10) || 1);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      basePath="/guias/"
      title="Guías y Comparativas Publicadas"
      eyebrow="Biblioteca Editorial Activa"
      description="Índice completo de análisis técnicos, comparativas en Amazon y tutoriales de grabación, acústica, OBS Studio e iluminación disponibles hoy."
      articles={articles}
      page={pageNum}
    />
  );
}
