import type { Metadata } from "next";
import PodcastStudioConfigurator from "@/components/PodcastStudioConfigurator";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Configurador de Estudio de Podcast y Calculadora de Presupuesto | ${SITE_DOMAIN}`,
  description:
    "Calcula cuánto cuesta montar tu estudio de podcast o videopodcast 4K según participantes, habitación y presupuesto. Lista exacta de equipos compatibles en Amazon España y USA/Latam.",
  alternates: { canonical: `${SITE_URL}/configurador/` },
};

export default function ConfiguradorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return (
    <div className="pt-4">
      <PodcastStudioConfigurator publishedSlugs={publishedSlugs} />
    </div>
  );
}
