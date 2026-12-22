import React from 'react';
import Link from 'next/link';
import { Building2, MapPin, Image as ImageIcon } from 'lucide-react';
import { buildPageMetadata, organizationJsonLd, localBusinessJsonLd } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'About EFBY | Bag Manufacturer in Alappuzha, Kerala',
  description:
    'About EFBY, a bag manufacturer and wholesale distributor based in Alappuzha, Kerala, India producing school bags, office bags, laptop bags, handbags, and travel bags.',
  path: '/about',
  keywords: 'About EFBY, bag manufacturer in Kerala, Alappuzha bag factory',
});

export default function AboutPage() {
  return (
    <div className="space-y-12 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, localBusinessJsonLd]) }}
      />

      <section className="pt-12 pb-12 border-b border-[#E5DED5] bg-[#FAF7F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDF9] border border-[#E5DED5] text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1512]">
            <Building2 size={13} className="text-[#D9383A]" />
            <span>Alappuzha, Kerala, India</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1C1512] tracking-tight">
            About EFBY
          </h1>
          <p className="text-base text-[#5E524B]">
            EFBY manufactures and distributes school bags, office bags, laptop bags, handbags, travel bags, and more from Alappuzha, Kerala, India.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* TODO: Replace with verified EFBY company story */}
        <div className="bg-[#FFFDF9] border border-dashed border-[#C5A880] rounded-2xl p-6 sm:p-8 space-y-2">
          <h2 className="text-xl font-serif font-bold text-[#1C1512]">Our Story</h2>
          <p className="text-sm text-[#5E524B]">
            TODO: Add EFBY company story and background here.
          </p>
        </div>

        {/* TODO: Replace with exact street address */}
        <div className="bg-[#FFFDF9] border border-dashed border-[#C5A880] rounded-2xl p-6 sm:p-8 space-y-2">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-[#D9383A]" />
            <h2 className="text-xl font-serif font-bold text-[#1C1512]">Factory Address</h2>
          </div>
          <p className="text-sm text-[#5E524B]">Alappuzha, Kerala, India</p>
          <p className="text-xs text-[#8C827A]">
            TODO: Add full street address, landmark, and PIN code here.
          </p>
        </div>

        {/* TODO: Replace with real factory and team photos */}
        <div className="bg-[#FFFDF9] border border-dashed border-[#C5A880] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <ImageIcon size={18} className="text-[#C5A880]" />
            <h2 className="text-xl font-serif font-bold text-[#1C1512]">Factory Photos</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="aspect-[16/10] rounded-xl bg-[#FAF7F2] border border-dashed border-[#E5DED5] flex items-center justify-center text-xs text-[#8C827A]">
              TODO: Add Factory Photo 1
            </div>
            <div className="aspect-[16/10] rounded-xl bg-[#FAF7F2] border border-dashed border-[#E5DED5] flex items-center justify-center text-xs text-[#8C827A]">
              TODO: Add Factory Photo 2
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/manufacturing"
            className="px-5 py-2.5 rounded-xl bg-[#1C1512] hover:bg-[#D9383A] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Manufacturing Details
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl border border-[#1C1512] text-[#1C1512] hover:bg-[#1C1512] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
