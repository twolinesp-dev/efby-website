import React from 'react';
import { getHomepageShowcase, getArticles, getCollections } from '@/lib/catalogue';
import { isAuthenticatedAdmin } from '@/lib/auth';
import { redirect } from 'next/navigation';
import ShowcaseManager from '@/components/admin/ShowcaseManager';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminShowcasePage() {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    redirect('/admin/login');
  }

  const [showcase, articles, collections] = await Promise.all([
    getHomepageShowcase(),
    getArticles({ includeUnpublished: true }),
    getCollections(true),
  ]);

  return (
    <ShowcaseManager
      initialShowcase={showcase}
      articles={articles}
      collections={collections}
    />
  );
}
