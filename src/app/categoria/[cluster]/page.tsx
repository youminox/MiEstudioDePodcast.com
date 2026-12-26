import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return {};

  const canonicalUrl = `${SITE_URL}/categoria/${cluster.id}/`;
  return {
    title: cluster.seoTitle,
    description: cluster.seoDescription,
    alternates: { canonical: canonicalUrl },
  };
}

export default async function ClusterPage({
  params,
  searchParams,
}: {
  params: Promise<{ cluster: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { cluster: clusterId } = await params;
  const sp = await searchParams;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();

  const articles = getPublishedArticlesByCluster(cluster.id);
  const pageNum = Math.max(1, Number.parseInt(sp?.page || "1", 10) || 1);

  return (
    <ClusterHubView
      basePath={`/categoria/${cluster.id}/`}
      title={cluster.name}
      eyebrow={`${cluster.icon} Categoría Especializada`}
      description={cluster.description}
      badge={cluster.badge}
      articles={articles}
      page={pageNum}
    />
  );
}
