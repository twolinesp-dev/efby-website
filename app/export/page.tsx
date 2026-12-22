import React from 'react';
import { Globe, CheckCircle2 } from 'lucide-react';
import { getSiteSettings } from '@/lib/catalogue';
import { buildPageMetadata, organizationJsonLd, localBusinessJsonLd } from '@/lib/seo';
import TradeEnquiryForm from '@/components/TradeEnquiryForm';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Bag Exporter India — UAE, Bahrain, Oman | EFBY',
  description:
    'EFBY exports school bags, office bags, laptop bags, handbags, and travel bags from Kerala, India to UAE, Bahrain, and Oman. No MOQ, fixed price per unit.',
  path: '/export',
  keywords: 'bag exporter India, bag supplier UAE Bahrain Oman, wholesale bag export Kerala',
});

export default async function ExportPage() {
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
            <Globe size={13} className="text-[#D9383A]" />
            <span>International Export</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1C1512] tracking-tight">
            Bag Export from India
          </h1>
          <p className="text-base text-[#5E524B] max-w-2xl leading-relaxed">
            Manufactured in Alappuzha, Kerala, India. EFBY has exported bags to UAE, Bahrain, and Oman, with no minimum order quantity and a fixed price per unit.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-serif font-bold text-[#1C1512]">Export Overview</h2>
            <ul className="space-y-3 text-sm text-[#5E524B]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D9383A] mt-0.5 flex-shrink-0" />
                <span><strong>Export Markets Served:</strong> UAE, Bahrain, and Oman.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D9383A] mt-0.5 flex-shrink-0" />
                <span><strong>Bag Range:</strong> School bags, office bags, laptop bags, handbags, travel bags, and more.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D9383A] mt-0.5 flex-shrink-0" />
                <span><strong>Order Quantity:</strong> No minimum order quantity (MOQ), with a fixed price per unit.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D9383A] mt-0.5 flex-shrink-0" />
                <span><strong>Production Capacity:</strong> Around 300 units per day on average.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <TradeEnquiryForm mode="export" whatsappNumber={settings.whatsapp_number} />
        </div>
      </section>
    </div>
  );
}
