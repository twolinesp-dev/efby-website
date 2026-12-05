import { HomepageShowcase } from './types';

export const DEFAULT_HOMEPAGE_SHOWCASE: HomepageShowcase = {
  flagship: {
    article_badge: 'ARTICLE NO. EF-HB-001',
    tag_badge: 'Atelier Flagship',
    edition_label: 'Haute Maroquinerie Edition',
    title: 'The Aethel Luxury Handbag',
    description:
      'Crafted in warm ivory & espresso fine-grain calfskin, finished with champagne gold alloy hardware, interior velvet lining, and hand-painted edges.',
    image: '/uploads/efby_aethel_handbag.webp',
    primary_cta_label: 'Examine Specifications',
    primary_cta_href: '/articles/ef-hb-001',
    secondary_cta_label: 'View All Handbags →',
    secondary_cta_href: '/collections/handbags',
  },
  secondary_top: {
    article_badge: 'ARTICLE NO. EF-SB-001',
    title: 'School Voyager Backpack',
    description:
      'Engineered with ergonomic spinal airflow padding, water-resistant ballistic canvas, and heavy-duty load bar-tacking.',
    image: '/images/floating-bags/bag-1.webp',
    primary_cta_label: 'Model Specs',
    primary_cta_href: '/articles/ef-sb-001',
    secondary_cta_label: 'Explore School Line →',
    secondary_cta_href: '/collections/school-bags',
  },
  secondary_bottom: {
    article_badge: 'ARTICLE NO. EF-BC-001',
    title: 'Executive Heritage Briefcase',
    description:
      'Padded 16-inch workstation compartment, trolley strap pass-through, and architectural saddle leather framing.',
    image: '/images/floating-bags/bag-7.webp',
    primary_cta_label: 'Model Specs',
    primary_cta_href: '/articles/ef-bc-001',
    secondary_cta_label: 'Explore Executive Line →',
    secondary_cta_href: '/collections/office-bags',
  },
};
