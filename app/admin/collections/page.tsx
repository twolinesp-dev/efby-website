import React from 'react';
import { getCollections, getSpecialCollections } from '@/lib/catalogue';
import { isAuthenticatedAdmin } from '@/lib/auth';
import { redirect } from 'next/navigation';
import CollectionManager from '@/components/admin/CollectionManager';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminCollectionsPage() {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    redirect('/admin/login');
  }

  const [collections, specialCollections] = await Promise.all([
    getCollections(true),
    getSpecialCollections(),
  ]);

  return (
    <CollectionManager
      initialCollections={collections}
      initialSpecialCollections={specialCollections}
    />
  );
}
