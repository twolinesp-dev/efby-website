import type { Metadata } from 'next';

export const SITE_URL = 'https://www.efby.in';

export function buildPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
}): Metadata {
  const canonical = `${SITE_URL}${opts.path === '/' ? '' : opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonical,
      siteName: 'EFBY',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/images/logo.png`,
          width: 800,
          height: 400,
          alt: 'EFBY Bag Manufacturer Kerala',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [`${SITE_URL}/images/logo.png`],
    },
  };
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'EFBY',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description:
    'EFBY is a bag manufacturer and wholesale distributor in Alappuzha, Kerala, India, manufacturing school bags, office bags, laptop bags, handbags, and travel bags, and exporting to UAE, Bahrain, and Oman.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'EFBY Bags, Masthanpalli Complex, Stone Bridge',
    addressLocality: 'Alappuzha',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  areaServed: ['IN', 'AE', 'BH', 'OM'],
};

export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'EFBY',
  url: SITE_URL,
  image: `${SITE_URL}/images/logo.png`,
  description:
    'Bag manufacturer and distributor in Alappuzha, Kerala, India with average production capacity of around 300 units per day and no minimum order quantity.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'EFBY Bags, Masthanpalli Complex, Stone Bridge',
    addressLocality: 'Alappuzha',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
};

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
