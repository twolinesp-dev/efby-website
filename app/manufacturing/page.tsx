import React from 'react';
import Link from 'next/link';
import { Factory, MapPin, PackageCheck, ArrowRight, Layers } from 'lucide-react';
import { buildPageMetadata, organizationJsonLd, localBusinessJsonLd } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Bag Manufacturing in Alappuzha, Kerala | EFBY',
  description:
    'EFBY manufactures school bags, office bags, laptop bags, handbags, and travel bags in Alappuzha, Kerala, India with around 300 units per day capacity and no MOQ.',
  path: '/manufacturing',
  keywords: 'bag manufacturer in Kerala, laptop bag manufacturer, school bag manufacturer India, EFBY Alappuzha',
});

const PRODUCT_TYPES = [
  { name: 'School Bags', href: '/collections/school-bags' },
  { name: 'Office Bags', href: '/collections/office-bags' },
  { name: 'Laptop Bags', href: '/collections/laptop-bags' },
  { name: 'Handbags', href: '/collections/handbags' },
  { name: 'Travel Bags', href: '/collections/travel-bags' },
];

export default function ManufacturingPage() {
  return (
    <div className="space-y-16 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, localBusinessJsonLd]) }}
      />

      <section className="pt-12 pb-12 border-b border-[#E5DED5] bg-[#FAF7F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDF9] border border-[#E5DED5] text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1512]">
            <Factory size={13} className="text-[#D9383A]" />
            <span>Alappuzha, Kerala, India</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1C1512] tracking-tight">
            Bag Manufacturing
          </h1>
          <p className="text-base text-[#5E524B] max-w-2xl leading-relaxed">
            EFBY manufactures and distributes bags from our factory in Alappuzha, Kerala, India. Average production capacity is around 300 units per day.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-2">
          <MapPin size={20} className="text-[#D9383A]" />
          <h2 className="text-base font-serif font-bold text-[#1C1512]">Factory Location</h2>
          <p className="text-sm text-[#5E524B]">Alappuzha, Kerala, India</p>
        </div>

        <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-2">
          <Factory size={20} className="text-[#C5A880]" />
          <h2 className="text-base font-serif font-bold text-[#1C1512]">Production Capacity</h2>
          <p className="text-sm text-[#5E524B]">Around 300 units per day on average</p>
        </div>

        <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-2">
          <PackageCheck size={20} className="text-[#D9383A]" />
          <h2 className="text-base font-serif font-bold text-[#1C1512]">Order Flexibility</h2>
          <p className="text-sm text-[#5E524B]">No minimum order quantity (MOQ). Fixed price per unit.</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center gap-2">
          <Layers size={18} className="text-[#C5A880]" />
          <h2 className="text-2xl font-serif font-bold text-[#1C1512]">Bag Categories We Manufacture</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {PRODUCT_TYPES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-[#FFFDF9] border border-[#E5DED5] hover:border-[#1C1512] rounded-xl p-4 text-center text-sm font-semibold text-[#1C1512] transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
        <p className="text-xs text-[#5E524B]">
          Plus additional bag models across our{' '}
          <Link href="/collections" className="text-[#D9383A] font-semibold hover:underline">
            full catalogue
          </Link>
          .
        </p>

        {/* TODO: Confirm whether custom branding, private label, or custom specs are offered before publishing customization details. */}
        <div className="bg-[#FAF7F2] border border-dashed border-[#C5A880] rounded-2xl p-6 space-y-2">
          <h2 className="text-base font-serif font-bold text-[#1C1512]">Custom Orders &amp; Branding</h2>
          <p className="text-sm text-[#5E524B]">
            TODO: Customization options (logo printing, custom colors, or private labeling) pending confirmation from EFBY.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/wholesale"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1C1512] hover:bg-[#D9383A] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <span>Wholesale Enquiries</span>
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/export"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#1C1512] text-[#1C1512] hover:bg-[#1C1512] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <span>Export Enquiries</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
