export interface CollectionBannerMeta {
  eyebrow: string;
  footer_left: string;
  footer_right: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  cover_image: string | null;
  display_order: number;
  is_hidden: boolean;
  is_featured: boolean;
  article_count?: number;
  created_at?: string;
  updated_at?: string;
  banner_meta?: CollectionBannerMeta;
}

export interface ArticleColour {
  id?: string;
  article_id?: string;
  name: string;
  hex_code: string; // Primary colour hex
  secondary_hex?: string | null; // Secondary / accent colour hex
  display_order?: number;
  is_available?: boolean;
  image_url?: string | null;
}

export interface ArticleImage {
  id?: string;
  article_id?: string;
  image_url: string;
  caption?: string | null;
  display_order?: number;
  colour_name?: string | null;
  is_primary?: boolean;
}

export interface Article {
  id: string;
  article_number: string; // Business identifier, e.g. "EF-HB-001"
  model_name: string | null;
  slug: string;
  primary_collection_id: string | null;
  collection_name?: string | null;
  collection_slug?: string | null;
  short_description: string | null;
  full_description: string | null;
  main_image: string;
  publication_status: 'draft' | 'published' | 'archived';
  trending: boolean;
  new_arrival: boolean;
  launch_date: string | null;
  featured: boolean;
  display_price: boolean;
  price: number | null;
  sale_price: number | null;
  availability: string; // 'In Stock', 'Available on Order', 'Limited Batch', 'Out of Stock'
  materials: string | null;
  dimensions: string | null;
  capacity: string | null;
  weight: string | null;
  compartments: string | null;
  features: string | null;
  display_order: number;
  seo_title: string | null;
  seo_description: string | null;
  created_at?: string;
  updated_at?: string;
  
  // Relations
  images?: ArticleImage[];
  colours?: ArticleColour[];
  collections?: { id: string; name: string; slug: string }[];
}

export interface Enquiry {
  id: string;
  article_id: string | null;
  article_number: string;
  model_name: string | null;
  customer_name: string;
  phone: string;
  email: string | null;
  selected_colour: string | null;
  message: string | null;
  status: 'new' | 'contacted' | 'in_discussion' | 'resolved' | 'archived';
  admin_notes: string | null;
  created_at: string;
}

export interface SiteSettings {
  whatsapp_number: string;
  contact_phone: string;
  contact_email: string;
  address: string;
  footer_bio: string;
  global_price_display: boolean;
  hero_title: string;
  hero_subtitle: string;
}

export interface ShowcaseCard {
  article_badge: string;
  tag_badge?: string;
  edition_label?: string;
  title: string;
  description: string;
  image: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
}

export interface HomepageShowcase {
  flagship: ShowcaseCard;
  secondary_top: ShowcaseCard;
  secondary_bottom: ShowcaseCard;
}

export interface BrandStoryConfig {
  badge: string;
  heading: string;
  description: string;
  highlight_1_title: string;
  highlight_1_description: string;
  highlight_2_title: string;
  highlight_2_description: string;
  image_left: string;
  image_left_alt: string;
  image_right: string;
  image_right_alt: string;
}

export interface FloatingBagItem {
  src: string;
  title: string;
}

export interface FloatingBackgroundConfig {
  enabled: boolean;
  opacity: number; // percentage 0-50
  top_stream: FloatingBagItem[];
  bottom_stream: FloatingBagItem[];
  floating_nodes: {
    top_right: string;
    center_left: string;
    bottom_right: string;
    bottom_left: string;
  };
}
