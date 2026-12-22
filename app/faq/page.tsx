import React from 'react';
import Link from 'next/link';
import { HelpCircle } from 'lucide-react';
import { buildPageMetadata, faqJsonLd, organizationJsonLd } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Frequently Asked Questions | EFBY Bag Manufacturer Kerala',
  description:
    'Answers on EFBY minimum order quantity (no MOQ), Alappuzha Kerala factory, ~300 units/day capacity, wholesale supply, and exports to UAE, Bahrain, and Oman.',
  path: '/faq',
  keywords: 'EFBY FAQ, bag manufacturer Kerala FAQ, wholesale bags no MOQ, bag exporter India',
});

const FAQS = [
  {
    question: 'Do you have a minimum order quantity (MOQ)?',
    answer: 'No. Customers can order any quantity with a fixed price per unit.',
  },
  {
    question: 'Where is your factory located?',
    answer: 'Our factory is located in Alappuzha, Kerala, India.',
  },
  {
    question: 'Do you export bags outside India?',
    answer: 'Yes. We have exported bags to UAE, Bahrain, and Oman.',
  },
  {
    question: 'What types of bags do you manufacture and distribute?',
    answer: 'We manufacture and distribute school bags, office bags, laptop bags, handbags, travel bags, and more.',
  },
  {
    question: 'What is your daily production capacity?',
    answer: 'Our average production capacity is around 300 units per day.',
  },
  {
    question: 'Do you sell wholesale to distributors and dealers?',
    answer: 'Yes. We sell wholesale to distributors and dealers.',
  },
  {
    question: 'Does the price per unit change based on order quantity?',
    answer: 'No. We offer a fixed price per unit for any quantity ordered.',
  },
  {
    question: 'How can I place a wholesale or export enquiry?',
    answer: 'Submit an enquiry through our Wholesale, Export, or Contact pages, or enquire directly on any bag in the catalogue.',
  },
];

export default function FaqPage() {
  const schema = [organizationJsonLd, faqJsonLd(FAQS)];

  return (
    <div className="space-y-12 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="pt-12 pb-12 border-b border-[#E5DED5] bg-[#FAF7F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDF9] border border-[#E5DED5] text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1512]">
            <HelpCircle size={13} className="text-[#D9383A]" />
            <span>Direct Answers</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1C1512] tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-[#5E524B]">
            Key facts about EFBY bag manufacturing, wholesale orders, and exports.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {FAQS.map((item, idx) => (
          <div key={idx} className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-2 shadow-xs">
            <h2 className="text-base sm:text-lg font-serif font-bold text-[#1C1512]">
              {idx + 1}. {item.question}
            </h2>
            <p className="text-sm text-[#5E524B] leading-relaxed">{item.answer}</p>
          </div>
        ))}

        <div className="pt-4 flex flex-wrap gap-3">
          <Link
            href="/wholesale"
            className="px-5 py-2.5 rounded-xl bg-[#1C1512] hover:bg-[#D9383A] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Wholesale Enquiry
          </Link>
          <Link
            href="/export"
            className="px-5 py-2.5 rounded-xl border border-[#1C1512] text-[#1C1512] hover:bg-[#1C1512] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Export Enquiry
          </Link>
        </div>
      </section>
    </div>
  );
}
