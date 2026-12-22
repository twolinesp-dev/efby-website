import type { MetadataRoute } from 'next';
import { getCollections, getArticles } from '@/lib/catalogue';
import { SITE_URL } from '@/lib/seo';
import { isVideoUrl } from '@/lib/article-utils';

export const dynamic = 'force-dynamic';

function toAbsoluteUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    '',
    '/collections',
    '/collections/trending',
    '/collections/newly-launched',
    '/manufacturing',
    '/wholesale',
    '/export',
    '/faq',
    '/about',
    '/contact',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const [collections, articles] = await Promise.all([
    getCollections(false),
    getArticles({ includeUnpublished: false }),
  ]);

  const collectionRoutes = collections.map((col) => ({
    url: `${SITE_URL}/collections/${col.slug}`,
    lastModified: col.updated_at ? new Date(col.updated_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
    images: col.cover_image ? [toAbsoluteUrl(col.cover_image)] : undefined,
  }));

  const articleRoutes = articles.map((art) => {
    const imgs = new Set<string>();
    if (art.main_image && !isVideoUrl(art.main_image)) imgs.add(toAbsoluteUrl(art.main_image));
    for (const img of art.images || []) {
      if (img.image_url && !isVideoUrl(img.image_url)) imgs.add(toAbsoluteUrl(img.image_url));
    }
    return {
      url: `${SITE_URL}/articles/${art.slug}`,
      lastModified: art.updated_at ? new Date(art.updated_at) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      images: Array.from(imgs),
    };
  });

  return [...staticRoutes, ...collectionRoutes, ...articleRoutes];
}
