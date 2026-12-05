import React from 'react';
import {
  getHomepageShowcase,
  getBrandStoryConfig,
  getFloatingBackgroundConfig,
  getArticles,
  getCollections,
} from '@/lib/catalogue';
import { isAuthenticatedAdmin } from '@/lib/auth';
import { redirect } from 'next/navigation';
import HomepageVisualsManager from '@/components/admin/HomepageVisualsManager';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminShowcasePage() {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    redirect('/admin/login');
  }

  const [showcase, brandStory, floatingBackground, articles, collections] = await Promise.all([
    getHomepageShowcase(),
    getBrandStoryConfig(),
    getFloatingBackgroundConfig(),
    getArticles({ includeUnpublished: true }),
    getCollections(true),
  ]);

  return (
    <HomepageVisualsManager
      initialShowcase={showcase}
      initialBrandStory={brandStory}
      initialFloatingBackground={floatingBackground}
      articles={articles}
      collections={collections}
    />
  );
}
