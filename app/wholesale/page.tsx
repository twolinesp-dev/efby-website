import React from 'react';
import Link from 'next/link';
import { Package, CheckCircle2 } from 'lucide-react';
import { getSiteSettings } from '@/lib/catalogue';
import { buildPageMetadata, organizationJsonLd, localBusinessJsonLd } from '@/lib/seo';
import TradeEnquiryForm from '@/components/TradeEnquiryForm';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Wholesale Bags India — No MOQ | EFBY Kerala',
  description:
    'Wholesale school bags, office bags, laptop bags, handbags, and travel bags direct from EFBY in Alappuzha, Kerala. No minimum order quantity, fixed price per unit.',
  path: '/wholesale',
  keywords: 'wholesale bags India, bag distributor Kerala, no MOQ bag manufacturer, EFBY wholesale',
});

export default async function WholesalePage() {
  const settings = await getSiteSettings();

  return (
    <div className="space-y-16 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, localBusinessJsonLd]) }}
      />

      <section className="pt-12 pb-12 border-b border-[#E5DED5] bg-[#FAF7F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDF9] border border-[#E5DED5] text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1512]">
            <Package size={13} className="text-[#D9383A]" />
            <span>Distributors &amp; Dealers</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1C1512] tracking-tight">
            Wholesale Bag Supply
          </h1>
          <p className="text-base text-[#5E524B] max-w-2xl leading-relaxed">
            Direct wholesale supply for distributors and dealers from our factory in Alappuzha, Kerala, India. Order any quantity with no minimum order quantity (MOQ) and a fixed price per unit.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-serif font-bold text-[#1C1512]">Wholesale Terms</h2>
            <ul className="space-y-3 text-sm text-[#5E524B]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D9383A] mt-0.5 flex-shrink-0" />
                <span><strong>No MOQ:</strong> Order any quantity needed.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D9383A] mt-0.5 flex-shrink-0" />
                <span><strong>Fixed Price Per Unit:</strong> Same unit pricing regardless of order size.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D9383A] mt-0.5 flex-shrink-0" />
                <span><strong>Product Range:</strong> School bags, office bags, laptop bags, handbags, travel bags, and more.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D9383A] mt-0.5 flex-shrink-0" />
                <span><strong>Capacity:</strong> Around 300 units per day on average at our Alappuzha factory.</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/collections" className="text-xs font-bold uppercase tracking-wider text-[#D9383A] hover:underline">
                Browse Bag Collections →
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <TradeEnquiryForm mode="wholesale" whatsappNumber={settings.whatsapp_number} />
        </div>
      </section>
    </div>
  );
}
