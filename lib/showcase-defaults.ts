import { HomepageShowcase, BrandStoryConfig, FloatingBackgroundConfig, Collection } from './types';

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

export const DEFAULT_BRAND_STORY: BrandStoryConfig = {
  badge: 'Direct Manufacturer Standards',
  heading: 'Relentless Precision. Uncompromising Material Purity.',
  description:
    'At EFBY, bag making is not an assembly line; it is an architectural craft. Every seam is engineered to endure tensile loads far beyond industry standards, whether in our luxury handbags or high-resilience school backpacks.',
  highlight_1_title: 'Unique Article Numbers',
  highlight_1_description:
    'Every bag style possesses a registered Article Number for traceable factory inspection and warranty service.',
  highlight_2_title: '12-Month Guarantee',
  highlight_2_description:
    'Full factory backing covering zippers, structural stitching, strap joins, and material resilience.',
  image_left: '/uploads/web_1775897344523-ahgam2.webp',
  image_left_alt: 'EFBY Craftsmanship',
  image_right: '/uploads/efby_aethel_handbag.webp',
  image_right_alt: 'Executive Leather Work',
};

export const DEFAULT_FLOATING_BACKGROUND: FloatingBackgroundConfig = {
  enabled: true,
  opacity: 22,
  top_stream: [
    { src: '/images/floating-bags/bag-handbag.webp', title: 'Luxury Handbag' },
    { src: '/images/floating-bags/bag-1.webp', title: 'Ergonomic Backpack' },
    { src: '/images/floating-bags/bag-7.webp', title: 'Executive Briefcase' },
    { src: '/images/floating-bags/bag-8.webp', title: 'Classic Tote' },
    { src: '/images/floating-bags/bag-9.webp', title: 'Crossbody Sling' },
    { src: '/images/floating-bags/bag-3.webp', title: 'Urban Tech Pack' },
    { src: '/images/floating-bags/bag-6.webp', title: 'Signature Carry' },
  ],
  bottom_stream: [
    { src: '/images/floating-bags/bag-5.webp', title: 'Travel Duffle' },
    { src: '/images/floating-bags/bag-handbag.webp', title: 'Haute Handbag' },
    { src: '/images/floating-bags/bag-4.webp', title: 'Campus Commuter' },
    { src: '/images/floating-bags/bag-2.webp', title: 'School Voyager' },
    { src: '/images/floating-bags/bag-10.webp', title: 'Compact Sling' },
    { src: '/images/floating-bags/bag-8.webp', title: 'Everyday Tote' },
    { src: '/images/floating-bags/bag-1.webp', title: 'ProGrade School' },
  ],
  floating_nodes: {
    top_right: '/images/floating-bags/bag-handbag.webp',
    center_left: '/images/floating-bags/bag-8.webp',
    bottom_right: '/images/floating-bags/bag-7.webp',
    bottom_left: '/images/floating-bags/bag-5.webp',
  },
};

export interface SpecialCollectionsMap {
  trending: Omit<Collection, 'article_count'>;
  'newly-launched': Omit<Collection, 'article_count'>;
}

export const DEFAULT_SPECIAL_COLLECTIONS: SpecialCollectionsMap = {
  trending: {
    id: 'dynamic-trending',
    slug: 'trending',
    name: 'Trending',
    description:
      'The most popular, sought-after EFBY bag models celebrated for exceptional performance and design.',
    cover_image: '/uploads/web_1775723735904-tpf6ow.webp',
    display_order: 0,
    is_hidden: false,
    is_featured: true,
    banner_label: 'Collection Line',
    banner_note: 'Browse individual bag models below.',
  },
  'newly-launched': {
    id: 'dynamic-newly-launched',
    slug: 'newly-launched',
    name: 'Newly Launched',
    description:
      'Fresh from our design atelier. Discover the newest EFBY releases, experimental fabrications, and seasonal editions.',
    cover_image: '/uploads/web_1775897350654-4l27fk.webp',
    display_order: 0,
    is_hidden: false,
    is_featured: true,
    banner_label: 'Collection Line',
    banner_note: 'Browse individual bag models below.',
  },
};
