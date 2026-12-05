import sqlite from './db';
import { supabase, supabaseAdmin, isSupabaseConfigured } from './supabase';
import {
  Collection,
  CollectionBannerMeta,
  Article,
  ArticleColour,
  ArticleImage,
  Enquiry,
  SiteSettings,
  HomepageShowcase,
  BrandStoryConfig,
  FloatingBackgroundConfig,
} from './types';
import {
  DEFAULT_HOMEPAGE_SHOWCASE,
  DEFAULT_BRAND_STORY,
  DEFAULT_FLOATING_BACKGROUND,
  DEFAULT_COLLECTION_BANNER_META,
  DEFAULT_SPECIAL_COLLECTIONS,
} from './showcase-defaults';
import { formatArticleNumber } from './article-utils';
import crypto from 'crypto';

// Prefer admin client on server (bypasses RLS); fall back to anon client if needed
function getSupabaseClient() {
  if (!isSupabaseConfigured) return null;
  return supabaseAdmin || supabase;
}

function isNetworkOrConfigError(err: any): boolean {
  const msg = String(err?.message || err || '').toLowerCase();
  const code = String(err?.cause?.code || err?.code || '').toLowerCase();
  return (
    msg.includes('fetch failed') ||
    msg.includes('enotfound') ||
    msg.includes('econnrefused') ||
    msg.includes('etimedout') ||
    code === 'enotfound' ||
    code === 'econnrefused' ||
    code === 'etimedout'
  );
}

// Ensure seed data exists in local SQLite
export function seedInitialData() {
  const collectionCount = sqlite.prepare('SELECT COUNT(*) as count FROM collections').get() as { count: number };
  if (collectionCount.count > 0) {
    return; // Already seeded
  }

  const collectionsData = [
    {
      id: 'col-handbags',
      slug: 'handbags',
      name: 'Handbags',
      description: 'Sophisticated silhouettes crafted with precision leatherwork and understated luxury hardware.',
      cover_image: '/uploads/efby_aethel_handbag.webp',
      display_order: 1,
      is_hidden: 0,
      is_featured: 1,
    },
    {
      id: 'col-school-bags',
      slug: 'school-bags',
      name: 'School Bags',
      description: 'Ergonomic, featherlight, and exceptionally reinforced school bags built for everyday resilience.',
      cover_image: '/uploads/web_1775897344523-ahgam2.webp',
      display_order: 2,
      is_hidden: 0,
      is_featured: 1,
    },
    {
      id: 'col-office-bags',
      slug: 'office-bags',
      name: 'Office Bags',
      description: 'Executive briefcases and structured business satchels engineered for the modern professional.',
      cover_image: '/uploads/web_1775651557175-k3hgyk.webp',
      display_order: 3,
      is_hidden: 0,
      is_featured: 1,
    },
    {
      id: 'col-travel-bags',
      slug: 'travel-bags',
      name: 'Travel Bags',
      description: 'Expansive weekenders, garment duffles, and cabin-ready luggage tailored for effortless voyaging.',
      cover_image: '/uploads/web_1775886370717-7beo7l.webp',
      display_order: 4,
      is_hidden: 0,
      is_featured: 1,
    },
    {
      id: 'col-laptop-bags',
      slug: 'laptop-bags',
      name: 'Laptop Bags',
      description: 'Shock-absorbing protective sleeves and multi-compartment commuter packs for laptops up to 16".',
      cover_image: '/uploads/web_1775651344003-g5tx79.webp',
      display_order: 5,
      is_hidden: 0,
      is_featured: 1,
    },
    {
      id: 'col-backpacks',
      slug: 'backpacks',
      name: 'Backpacks',
      description: 'Versatile daily carry backpacks blending architectural lines with high-durability fabrics.',
      cover_image: '/uploads/web_1775897350654-4l27fk.webp',
      display_order: 6,
      is_hidden: 0,
      is_featured: 1,
    },
    {
      id: 'col-college-bags',
      slug: 'college-bags',
      name: 'College Bags',
      description: 'Urban everyday carry designed for campus lifestyles, textbooks, tech accessories, and effortless style.',
      cover_image: '/uploads/web_1775897348017-mjqral.webp',
      display_order: 7,
      is_hidden: 0,
      is_featured: 0,
    },
    {
      id: 'col-sling-bags',
      slug: 'sling-bags',
      name: 'Sling Bags',
      description: 'Compact cross-body slings offering quick-draw accessibility and minimalist everyday carry.',
      cover_image: '/uploads/web_1775651360766-oqpz0g.webp',
      display_order: 8,
      is_hidden: 0,
      is_featured: 1,
    },
    {
      id: 'col-tote-bags',
      slug: 'tote-bags',
      name: 'Tote Bags',
      description: 'Spacious, refined totes crafted with durable double-stitched straps and interior organization.',
      cover_image: '/uploads/web_1775651351631-8oj6e3.webp',
      display_order: 9,
      is_hidden: 0,
      is_featured: 0,
    },
  ];

  const insertCollection = sqlite.prepare(`
    INSERT INTO collections (id, slug, name, description, cover_image, display_order, is_hidden, is_featured)
    VALUES (@id, @slug, @name, @description, @cover_image, @display_order, @is_hidden, @is_featured)
  `);

  sqlite.transaction(() => {
    for (const c of collectionsData) {
      insertCollection.run(c);
    }
  })();

  const sampleArticles = [
    {
      id: 'art-001',
      article_number: 'EF-HB-001',
      model_name: 'Aethel Luxury Handbag',
      slug: 'ef-hb-001',
      primary_collection_id: 'col-handbags',
      short_description: 'Architectural top-handle handbag crafted from micro-grain vegan leather with champagne gold hardware.',
      full_description: 'The EFBY Aethel Handbag represents our master artisans’ dedication to minimalist structural beauty. Featuring hand-burnished edges, magnetic flap closure with dual interior slip pockets, and a detachable crossbody strap, it transitions seamlessly from boardroom meetings to evening engagements.',
      main_image: '/uploads/efby_aethel_handbag.webp',
      publication_status: 'published',
      trending: 1,
      new_arrival: 1,
      launch_date: '2026-03-15',
      featured: 1,
      display_price: 1,
      price: 4899,
      sale_price: 4299,
      availability: 'In Stock',
      materials: 'Full-Grain Vegan Nappa, Champagne Gold Alloy Accents',
      dimensions: '28cm x 22cm x 11cm',
      capacity: '6.5 Litres',
      weight: '620 grams',
      compartments: 'Dual main compartments, center zip divider, RFID slip pocket',
      features: 'Detachable strap, magnetic self-aligning closure, water-resistant base studs',
      display_order: 1,
      colours: [
        { name: 'Warm Ivory', hex_code: '#FAF7F2' },
        { name: 'Espresso Noir', hex_code: '#1C1512' },
        { name: 'Cognac Amber', hex_code: '#8B4513' },
      ],
      gallery: [
        '/uploads/efby_aethel_handbag.webp',
        '/uploads/web_1775651557175-k3hgyk.webp',
        '/uploads/web_1775651351631-8oj6e3.webp'
      ]
    },
    {
      id: 'art-002',
      article_number: 'EF-SB-014',
      model_name: 'ProGrade Ergonomic School Bag',
      slug: 'ef-sb-014',
      primary_collection_id: 'col-school-bags',
      short_description: 'Anatomic spine-support backpack with triple-reinforced stitching, water-repellent shell, and 12-month factory guarantee.',
      full_description: 'Constructed to withstand rigorous daily school life, the EFBY ProGrade Ergonomic School Bag delivers supreme lumbar comfort through multi-layer ventilated air-mesh cushioning. Includes insulated lunch compartment, reinforced bottle holsters, and a heavy-duty scratch-resistant bottom.',
      main_image: '/uploads/web_1775897344523-ahgam2.webp',
      publication_status: 'published',
      trending: 1,
      new_arrival: 0,
      launch_date: '2026-02-10',
      featured: 1,
      display_price: 1,
      price: 1899,
      sale_price: 1649,
      availability: 'In Stock',
      materials: '900D Ballistic Diamond Poly with Hydro-Repellent Finish',
      dimensions: '45cm x 32cm x 20cm',
      capacity: '28 Litres',
      weight: '780 grams',
      compartments: '3 large zipper compartments, padded tablet sleeve, 2 quick-access side pockets',
      features: 'S-curve ergonomic shoulder pads, reflective night safety trims, 12-Month Factory Warranty',
      display_order: 2,
      colours: [
        { name: 'Royal Sapphire', hex_code: '#1E3A8A' },
        { name: 'Obsidian Black', hex_code: '#18181B' },
        { name: 'Crimson Scarlet', hex_code: '#DC2626' },
      ],
      gallery: [
        '/uploads/web_1775897344523-ahgam2.webp',
        '/uploads/web_1775897348017-mjqral.webp',
        '/uploads/web_1775897350654-4l27fk.webp'
      ]
    },
    {
      id: 'art-003',
      article_number: 'EF-OB-022',
      model_name: 'Vanguard Executive Briefcase',
      slug: 'ef-ob-022',
      primary_collection_id: 'col-office-bags',
      short_description: 'Structured business portfolio with padded 15.6" laptop cradle and trolley-pass sleeve.',
      full_description: 'A benchmark of understated professionalism. Handcrafted with sleek structured walls, gunmetal fittings, and a dedicated cable organizer. Fits standard documents without creasing and slides smoothly over luggage handles.',
      main_image: '/uploads/web_1775651557175-k3hgyk.webp',
      publication_status: 'published',
      trending: 0,
      new_arrival: 1,
      launch_date: '2026-03-20',
      featured: 1,
      display_price: 1,
      price: 3699,
      sale_price: null,
      availability: 'In Stock',
      materials: 'Textured Water-Resistant Composite Leather & Matte Canvas',
      dimensions: '41cm x 30cm x 9cm',
      capacity: '12 Litres',
      weight: '890 grams',
      compartments: 'Dual tech compartments, pen holders, business card sleeves, passport pocket',
      features: 'Rear trolley sleeve, detachable padded shoulder pad, YKK lockable zipper pulls',
      display_order: 3,
      colours: [
        { name: 'Espresso Brown', hex_code: '#2B1B17' },
        { name: 'Charcoal Black', hex_code: '#212121' },
      ],
      gallery: [
        '/uploads/web_1775651557175-k3hgyk.webp',
        '/uploads/web_1775651344003-g5tx79.webp'
      ]
    },
    {
      id: 'art-004',
      article_number: 'EF-TB-035',
      model_name: 'Nomad 48-Hour Weekender',
      slug: 'ef-tb-035',
      primary_collection_id: 'col-travel-bags',
      short_description: 'Duffel bag with separate ventilated shoe compartment, heavy-duty brass clips, and water-sealed zippers.',
      full_description: 'Built for the spontaneous getaway or extended gym routine. The Nomad Weekender combines voluminous storage with dedicated hygiene separation for footwear and wet garments. Reinforced bottom feet protect against damp surfaces.',
      main_image: '/uploads/web_1775886370717-7beo7l.webp',
      publication_status: 'published',
      trending: 1,
      new_arrival: 0,
      launch_date: '2026-01-25',
      featured: 1,
      display_price: 1,
      price: 4499,
      sale_price: 3999,
      availability: 'In Stock',
      materials: 'Heavyweight Waxed Canvas with Saddle Leather Trims',
      dimensions: '52cm x 31cm x 26cm',
      capacity: '42 Litres',
      weight: '1.2 kg',
      compartments: 'Oversized main chamber, ventilated shoe capsule, water-resistant toiletry sleeve',
      features: 'Reinforced twin handles, removable orthopedic shoulder pad, solid metal clasps',
      display_order: 4,
      colours: [
        { name: 'Olive Drab', hex_code: '#556B2F' },
        { name: 'Desert Khaki', hex_code: '#C2B280' },
        { name: 'Deep Navy', hex_code: '#000080' },
      ],
      gallery: [
        '/uploads/web_1775886370717-7beo7l.webp',
        '/uploads/web_1775897357344-262vp7.webp'
      ]
    },
    {
      id: 'art-005',
      article_number: 'EF-BP-108',
      model_name: 'Urban Transit Tech Pack',
      slug: 'ef-bp-108',
      primary_collection_id: 'col-backpacks',
      short_description: 'Sleek aerodynamic commuter backpack with integrated USB pass-through and hidden anti-theft security pocket.',
      full_description: 'Designed specifically for urban commuters. The Transit Tech Pack keeps all devices safe and organized with plush micro-fleece linings, weatherproof exterior zip seals, and hidden passport pocket nestled into the lower lumbar cushion.',
      main_image: '/uploads/web_1775897350654-4l27fk.webp',
      publication_status: 'published',
      trending: 1,
      new_arrival: 1,
      launch_date: '2026-04-01',
      featured: 1,
      display_price: 1,
      price: 2999,
      sale_price: 2699,
      availability: 'In Stock',
      materials: 'Weatherproof Oxford Weave with Matte TPU coating',
      dimensions: '46cm x 31cm x 16cm',
      capacity: '24 Litres',
      weight: '820 grams',
      compartments: '16" Suspended laptop sleeve, tablet pouch, quick-access sunglasses pocket',
      features: 'Integrated USB charging port, anti-theft back pocket, luggage pass-through strap',
      display_order: 5,
      colours: [
        { name: 'Space Gray', hex_code: '#4B5563' },
        { name: 'Pitch Black', hex_code: '#111827' },
      ],
      gallery: [
        '/uploads/web_1775897350654-4l27fk.webp',
        '/uploads/web_1775897353409-yy6clt.webp'
      ]
    },
    {
      id: 'art-006',
      article_number: 'EF-SL-045',
      model_name: 'Apex Compact Crossbody Sling',
      slug: 'ef-sl-045',
      primary_collection_id: 'col-sling-bags',
      short_description: 'Minimalist quick-draw sling pack designed for essentials: phone, wallet, keys, and compact camera.',
      full_description: 'Engineered for rapid daily movement. The Apex Sling hugs the torso naturally, featuring ambidextrous strap positioning, magnetic Fidlock buckle release, and internal key leash with quick-release snap.',
      main_image: '/uploads/web_1775651360766-oqpz0g.webp',
      publication_status: 'published',
      trending: 0,
      new_arrival: 1,
      launch_date: '2026-04-05',
      featured: 1,
      display_price: 1,
      price: 1499,
      sale_price: 1299,
      availability: 'In Stock',
      materials: 'Cordura Ripstop with DWR coating',
      dimensions: '30cm x 16cm x 8cm',
      capacity: '4 Litres',
      weight: '340 grams',
      compartments: 'Front zipper pocket, partitioned center cargo, rear security pocket',
      features: 'Quick-adjust magnetic strap, reflective zip pulls, integrated key fob',
      display_order: 6,
      colours: [
        { name: 'Matte Black', hex_code: '#1F2937' },
        { name: 'Steel Slate', hex_code: '#64748B' },
        { name: 'Crimson Rust', hex_code: '#991B1B' },
      ],
      gallery: [
        '/uploads/web_1775651360766-oqpz0g.webp',
        '/uploads/web_1775651363653-t6hu7n.webp'
      ]
    },
  ];

  const insertArticle = sqlite.prepare(`
    INSERT INTO articles (
      id, article_number, model_name, slug, primary_collection_id,
      short_description, full_description, main_image, publication_status,
      trending, new_arrival, launch_date, featured, display_price,
      price, sale_price, availability, materials, dimensions, capacity,
      weight, compartments, features, display_order
    ) VALUES (
      @id, @article_number, @model_name, @slug, @primary_collection_id,
      @short_description, @full_description, @main_image, @publication_status,
      @trending, @new_arrival, @launch_date, @featured, @display_price,
      @price, @sale_price, @availability, @materials, @dimensions, @capacity,
      @weight, @compartments, @features, @display_order
    )
  `);

  const insertMembership = sqlite.prepare(`
    INSERT INTO article_collection_memberships (id, article_id, collection_id, is_primary)
    VALUES (?, ?, ?, 1)
  `);

  const insertImage = sqlite.prepare(`
    INSERT INTO article_images (id, article_id, image_url, display_order, is_primary)
    VALUES (?, ?, ?, ?, ?)
  `);

  const insertColour = sqlite.prepare(`
    INSERT INTO article_colours (id, article_id, name, hex_code, secondary_hex, display_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  sqlite.transaction(() => {
    for (const a of sampleArticles) {
      insertArticle.run(a);
      insertMembership.run(`mem-${a.id}`, a.id, a.primary_collection_id);

      let order = 1;
      for (const img of a.gallery) {
        insertImage.run(`img-${a.id}-${order}`, a.id, img, order, order === 1 ? 1 : 0);
        order++;
      }

      let cOrder = 1;
      for (const col of a.colours) {
        insertColour.run(
          `col-${a.id}-${cOrder}`,
          a.id,
          col.name,
          col.hex_code,
          (col as any).secondary_hex || null,
          cOrder
        );
        cOrder++;
      }
    }
  })();

  const settings = [
    { key: 'whatsapp_number', value: '+919847000000', description: 'Business WhatsApp for enquiries' },
    { key: 'contact_phone', value: '+91 9847 000 000', description: 'Customer support hotline' },
    { key: 'contact_email', value: 'enquiry@efby.in', description: 'Enquiry email address' },
    { key: 'address', value: 'EFBY Luxury Bag Works, Kottarakkara, Kerala, India', description: 'Headquarters & Showroom' },
    { key: 'global_price_display', value: '1', description: 'Show prices across public catalogue' },
  ];

  const insertSetting = sqlite.prepare(`
    INSERT OR REPLACE INTO site_settings (key, value, description)
    VALUES (@key, @value, @description)
  `);

  for (const s of settings) {
    insertSetting.run(s);
  }
}

try {
  seedInitialData();
} catch (e) {
  console.warn('seedInitialData notice:', e);
}

// --- SHARED FORMATTING HELPERS ---

function mapSupabaseArticle(row: any, collectionMap: Map<string, { name: string; slug: string }>): Article {
  const col = row.primary_collection_id ? collectionMap.get(row.primary_collection_id) : undefined;
  const rawColours = Array.isArray(row.article_colours) ? row.article_colours : [];
  const rawImages = Array.isArray(row.article_images) ? row.article_images : [];

  const colours: ArticleColour[] = [...rawColours]
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
    .map((c) => ({
      id: c.id,
      article_id: c.article_id,
      name: c.name,
      hex_code: c.hex_code,
      secondary_hex: c.secondary_hex || null,
      display_order: c.display_order,
      is_available: c.is_available !== false,
      image_url: c.image_url || null,
    }));

  const images: ArticleImage[] = [...rawImages]
    .sort((a, b) => {
      const pDiff = (b.is_primary ? 1 : 0) - (a.is_primary ? 1 : 0);
      if (pDiff !== 0) return pDiff;
      return (a.display_order || 0) - (b.display_order || 0);
    })
    .map((img) => ({
      id: img.id,
      article_id: img.article_id,
      image_url: img.image_url,
      caption: img.caption || null,
      display_order: img.display_order,
      colour_name: img.colour_name || null,
      is_primary: Boolean(img.is_primary),
    }));

  return {
    id: row.id,
    article_number: row.article_number,
    model_name: row.model_name,
    slug: row.slug,
    primary_collection_id: row.primary_collection_id,
    collection_name: col?.name || null,
    collection_slug: col?.slug || null,
    short_description: row.short_description,
    full_description: row.full_description,
    main_image: row.main_image,
    publication_status: row.publication_status,
    trending: Boolean(row.trending),
    new_arrival: Boolean(row.new_arrival),
    launch_date: row.launch_date,
    featured: Boolean(row.featured),
    display_price: Boolean(row.display_price),
    price: row.price !== null && row.price !== undefined ? Number(row.price) : null,
    sale_price: row.sale_price !== null && row.sale_price !== undefined ? Number(row.sale_price) : null,
    availability: row.availability || 'In Stock',
    materials: row.materials,
    dimensions: row.dimensions,
    capacity: row.capacity,
    weight: row.weight,
    compartments: row.compartments,
    features: row.features,
    display_order: Number(row.display_order || 0),
    seo_title: row.seo_title,
    seo_description: row.seo_description,
    created_at: row.created_at,
    updated_at: row.updated_at,
    colours,
    images,
  };
}

function formatSqliteArticle(row: any, includeRelations = true): Article {
  const article: Article = {
    id: row.id,
    article_number: row.article_number,
    model_name: row.model_name,
    slug: row.slug,
    primary_collection_id: row.primary_collection_id,
    collection_name: row.collection_name,
    collection_slug: row.collection_slug,
    short_description: row.short_description,
    full_description: row.full_description,
    main_image: row.main_image,
    publication_status: row.publication_status,
    trending: Boolean(row.trending),
    new_arrival: Boolean(row.new_arrival),
    launch_date: row.launch_date,
    featured: Boolean(row.featured),
    display_price: Boolean(row.display_price),
    price: row.price ? Number(row.price) : null,
    sale_price: row.sale_price ? Number(row.sale_price) : null,
    availability: row.availability || 'In Stock',
    materials: row.materials,
    dimensions: row.dimensions,
    capacity: row.capacity,
    weight: row.weight,
    compartments: row.compartments,
    features: row.features,
    display_order: Number(row.display_order || 0),
    seo_title: row.seo_title,
    seo_description: row.seo_description,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };

  if (includeRelations) {
    const colours = sqlite.prepare(`
      SELECT * FROM article_colours 
      WHERE article_id = ? 
      ORDER BY display_order ASC
    `).all(row.id) as any[];

    article.colours = colours.map(c => ({
      id: c.id,
      article_id: c.article_id,
      name: c.name,
      hex_code: c.hex_code,
      secondary_hex: c.secondary_hex || null,
      display_order: c.display_order,
      is_available: Boolean(c.is_available),
      image_url: c.image_url || null,
    }));

    const images = sqlite.prepare(`
      SELECT * FROM article_images 
      WHERE article_id = ? 
      ORDER BY is_primary DESC, display_order ASC
    `).all(row.id) as any[];

    article.images = images.map(img => ({
      id: img.id,
      article_id: img.article_id,
      image_url: img.image_url,
      caption: img.caption,
      display_order: img.display_order,
      colour_name: img.colour_name,
      is_primary: Boolean(img.is_primary),
    }));
  }

  return article;
}

// --- CATALOGUE API FUNCTIONS ---

const COLLECTION_BANNER_META_KEY = 'collection_banner_meta';

async function getCollectionBannerMetaMap(): Promise<Record<string, CollectionBannerMeta>> {
  const parsed = await getJsonSiteSetting<Record<string, Partial<CollectionBannerMeta>>>(COLLECTION_BANNER_META_KEY);
  const result: Record<string, CollectionBannerMeta> = {};
  if (parsed) {
    for (const [k, v] of Object.entries(parsed)) {
      if (v) {
        result[k] = { ...DEFAULT_COLLECTION_BANNER_META, ...v };
      }
    }
  }
  return result;
}

async function saveCollectionBannerMetaForSlug(slug: string, meta: Partial<CollectionBannerMeta>): Promise<void> {
  const map = await getCollectionBannerMetaMap();
  map[slug] = { ...DEFAULT_COLLECTION_BANNER_META, ...(map[slug] || {}), ...meta };
  await setJsonSiteSetting(
    COLLECTION_BANNER_META_KEY,
    map,
    'Customizable banner eyebrow and footer texts per collection slug'
  );
}

async function buildSpecialCollection(slug: 'trending' | 'newly-launched', count: number, bannerMap: Record<string, CollectionBannerMeta>): Promise<Collection> {
  const defaults = DEFAULT_SPECIAL_COLLECTIONS[slug];
  const saved = await getJsonSiteSetting<Partial<Collection>>(`special_collection_${slug}`);
  return {
    ...defaults,
    ...(saved || {}),
    id: defaults.id,
    slug: defaults.slug,
    is_hidden: false,
    article_count: count,
    banner_meta: bannerMap[slug] || DEFAULT_COLLECTION_BANNER_META,
  };
}

export async function getSpecialCollections(): Promise<Collection[]> {
  const bannerMap = await getCollectionBannerMetaMap();
  const sb = getSupabaseClient();
  let trendingCount = 0;
  let newCount = 0;

  let loadedFromSupabase = false;
  if (sb) {
    try {
      const [{ count: tCount, error: e1 }, { count: nCount, error: e2 }] = await Promise.all([
        sb.from('articles').select('*', { count: 'exact', head: true }).eq('trending', true).eq('publication_status', 'published'),
        sb.from('articles').select('*', { count: 'exact', head: true }).eq('new_arrival', true).eq('publication_status', 'published'),
      ]);
      if (e1) throw e1;
      if (e2) throw e2;
      trendingCount = tCount || 0;
      newCount = nCount || 0;
      loadedFromSupabase = true;
    } catch (err) {
      if (!isNetworkOrConfigError(err)) throw err;
    }
  }

  if (!loadedFromSupabase) {
    trendingCount = (sqlite.prepare(`SELECT COUNT(*) as count FROM articles WHERE trending = 1 AND publication_status = 'published'`).get() as { count: number }).count;
    newCount = (sqlite.prepare(`SELECT COUNT(*) as count FROM articles WHERE new_arrival = 1 AND publication_status = 'published'`).get() as { count: number }).count;
  }

  return Promise.all([
    buildSpecialCollection('trending', trendingCount, bannerMap),
    buildSpecialCollection('newly-launched', newCount, bannerMap),
  ]);
}

// 1. Collections
export async function getCollections(includeHidden = false): Promise<Collection[]> {
  const bannerMap = await getCollectionBannerMetaMap();
  const sb = getSupabaseClient();
  if (sb) {
    try {
      let query = sb
        .from('collections')
        .select('*')
        .order('display_order', { ascending: true })
        .order('name', { ascending: true });

      if (!includeHidden) {
        query = query.eq('is_hidden', false);
      }

      const { data: cols, error } = await query;
      if (error) throw error;

      const { data: artCounts, error: cntError } = await sb
        .from('articles')
        .select('primary_collection_id')
        .eq('publication_status', 'published');

      if (cntError) throw cntError;

      const countMap = new Map<string, number>();
      for (const a of artCounts || []) {
        if (a.primary_collection_id) {
          countMap.set(a.primary_collection_id, (countMap.get(a.primary_collection_id) || 0) + 1);
        }
      }

      return (cols || []).map(r => ({
        ...r,
        is_hidden: Boolean(r.is_hidden),
        is_featured: Boolean(r.is_featured),
        article_count: countMap.get(r.id) || 0,
        banner_meta: bannerMap[r.slug] || DEFAULT_COLLECTION_BANNER_META,
      }));
    } catch (err) {
      if (!isNetworkOrConfigError(err)) throw err;
      console.warn('Supabase unreachable in getCollections, falling back to SQLite:', (err as any)?.message);
    }
  }

  let query = `
    SELECT c.*, 
      (SELECT COUNT(*) FROM articles a 
       WHERE a.primary_collection_id = c.id 
       AND a.publication_status = 'published') as article_count
    FROM collections c
  `;
  if (!includeHidden) {
    query += ` WHERE c.is_hidden = 0`;
  }
  query += ` ORDER BY c.display_order ASC, c.name ASC`;

  const rows = sqlite.prepare(query).all() as any[];
  return rows.map(r => ({
    ...r,
    is_hidden: Boolean(r.is_hidden),
    is_featured: Boolean(r.is_featured),
    article_count: Number(r.article_count || 0),
    banner_meta: bannerMap[r.slug] || DEFAULT_COLLECTION_BANNER_META,
  }));
}

export async function getCollectionBySlug(slug: string): Promise<Collection | null> {
  const bannerMap = await getCollectionBannerMetaMap();
  const sb = getSupabaseClient();
  if (sb) {
    try {
      if (slug === 'trending') {
        const { count, error } = await sb
          .from('articles')
          .select('*', { count: 'exact', head: true })
          .eq('trending', true)
          .eq('publication_status', 'published');
        if (error) throw error;
        return buildSpecialCollection('trending', count || 0, bannerMap);
      }

      if (slug === 'newly-launched') {
        const { count, error } = await sb
          .from('articles')
          .select('*', { count: 'exact', head: true })
          .eq('new_arrival', true)
          .eq('publication_status', 'published');
        if (error) throw error;
        return buildSpecialCollection('newly-launched', count || 0, bannerMap);
      }

      const { data: row, error } = await sb
        .from('collections')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();
      if (error) throw error;
      if (!row) return null;

      const { count } = await sb
        .from('articles')
        .select('*', { count: 'exact', head: true })
        .eq('primary_collection_id', row.id)
        .eq('publication_status', 'published');

      return {
        ...row,
        is_hidden: Boolean(row.is_hidden),
        is_featured: Boolean(row.is_featured),
        article_count: count || 0,
        banner_meta: bannerMap[row.slug] || DEFAULT_COLLECTION_BANNER_META,
      };
    } catch (err) {
      if (!isNetworkOrConfigError(err)) throw err;
      console.warn('Supabase unreachable in getCollectionBySlug, falling back to SQLite:', (err as any)?.message);
    }
  }

  if (slug === 'trending') {
    const count = sqlite.prepare(`
      SELECT COUNT(*) as count FROM articles 
      WHERE trending = 1 AND publication_status = 'published'
    `).get() as { count: number };
    return buildSpecialCollection('trending', count.count, bannerMap);
  }

  if (slug === 'newly-launched') {
    const count = sqlite.prepare(`
      SELECT COUNT(*) as count FROM articles 
      WHERE new_arrival = 1 AND publication_status = 'published'
    `).get() as { count: number };
    return buildSpecialCollection('newly-launched', count.count, bannerMap);
  }

  const row = sqlite.prepare(`
    SELECT c.*, 
      (SELECT COUNT(*) FROM articles a 
       WHERE a.primary_collection_id = c.id 
       AND a.publication_status = 'published') as article_count
    FROM collections c
    WHERE c.slug = ?
  `).get(slug) as any;

  if (!row) return null;
  return {
    ...row,
    is_hidden: Boolean(row.is_hidden),
    is_featured: Boolean(row.is_featured),
    article_count: Number(row.article_count || 0),
    banner_meta: bannerMap[row.slug] || DEFAULT_COLLECTION_BANNER_META,
  };
}

// 2. Articles
export interface GetArticlesOptions {
  collectionSlug?: string;
  trendingOnly?: boolean;
  newArrivalOnly?: boolean;
  featuredOnly?: boolean;
  includeUnpublished?: boolean;
  search?: string;
  sort?: 'featured' | 'newest' | 'article_asc' | 'article_desc' | 'price_asc' | 'price_desc';
  colour?: string;
  limit?: number;
}

export async function getArticles(options: GetArticlesOptions = {}): Promise<Article[]> {
  const sb = getSupabaseClient();
  if (sb) {
    try {
      const { data: colsData, error: colsError } = await sb
        .from('collections')
        .select('id, name, slug');
      if (colsError) throw colsError;

      const collectionMap = new Map<string, { name: string; slug: string }>();
      let targetCollectionId: string | null = null;
      for (const c of colsData || []) {
        collectionMap.set(c.id, { name: c.name, slug: c.slug });
        if (options.collectionSlug && c.slug === options.collectionSlug) {
          targetCollectionId = c.id;
        }
      }

      const isSpecialSlug =
        options.collectionSlug === 'trending' || options.collectionSlug === 'newly-launched';
      if (options.collectionSlug && !isSpecialSlug && !targetCollectionId) {
        return [];
      }

      let query = sb
        .from('articles')
        .select('*, article_colours(*), article_images(*)');

      if (!options.includeUnpublished) {
        query = query.eq('publication_status', 'published');
      }

      if (options.trendingOnly || options.collectionSlug === 'trending') {
        query = query.eq('trending', true);
      } else if (options.newArrivalOnly || options.collectionSlug === 'newly-launched') {
        query = query.eq('new_arrival', true);
      } else if (targetCollectionId) {
        query = query.eq('primary_collection_id', targetCollectionId);
      }

      if (options.featuredOnly) {
        query = query.eq('featured', true);
      }

      const { data: rows, error } = await query;
      if (error) throw error;

      let articles = (rows || []).map(r => mapSupabaseArticle(r, collectionMap));

      if (options.search) {
        const term = options.search.trim().toLowerCase();
        articles = articles.filter(a =>
          formatArticleNumber(a.article_number).toLowerCase().includes(term) ||
          (a.model_name || '').toLowerCase().includes(term) ||
          (a.short_description || '').toLowerCase().includes(term) ||
          (a.collection_name || '').toLowerCase().includes(term)
        );
      }

      if (options.colour) {
        articles = articles.filter(a =>
          (a.colours || []).some(c => c.name === options.colour)
        );
      }

      articles.sort((a, b) => {
        if (options.sort === 'newest') {
          return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
        }
        if (options.sort === 'article_asc') {
          return a.article_number.localeCompare(b.article_number);
        }
        if (options.sort === 'article_desc') {
          return b.article_number.localeCompare(a.article_number);
        }
        if (options.sort === 'price_asc') {
          const pa = a.sale_price ?? a.price ?? Number.POSITIVE_INFINITY;
          const pb = b.sale_price ?? b.price ?? Number.POSITIVE_INFINITY;
          return pa - pb;
        }
        if (options.sort === 'price_desc') {
          const pa = a.sale_price ?? a.price ?? Number.NEGATIVE_INFINITY;
          const pb = b.sale_price ?? b.price ?? Number.NEGATIVE_INFINITY;
          return pb - pa;
        }
        const orderDiff = (a.display_order || 0) - (b.display_order || 0);
        if (orderDiff !== 0) return orderDiff;
        return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
      });

      if (options.limit) {
        articles = articles.slice(0, options.limit);
      }

      return articles;
    } catch (err) {
      if (!isNetworkOrConfigError(err)) throw err;
      console.warn('Supabase unreachable in getArticles, falling back to SQLite:', (err as any)?.message);
    }
  }

  const conditions: string[] = [];
  const params: any[] = [];

  if (!options.includeUnpublished) {
    conditions.push(`a.publication_status = 'published'`);
  }

  if (options.trendingOnly || options.collectionSlug === 'trending') {
    conditions.push(`a.trending = 1`);
  } else if (options.newArrivalOnly || options.collectionSlug === 'newly-launched') {
    conditions.push(`a.new_arrival = 1`);
  } else if (options.collectionSlug) {
    conditions.push(`c.slug = ?`);
    params.push(options.collectionSlug);
  }

  if (options.featuredOnly) {
    conditions.push(`a.featured = 1`);
  }

  if (options.search) {
    const term = `%${options.search.trim()}%`;
    conditions.push(`(
      a.article_number LIKE ? 
      OR a.model_name LIKE ? 
      OR a.short_description LIKE ? 
      OR c.name LIKE ?
    )`);
    params.push(term, term, term, term);
  }

  if (options.colour) {
    conditions.push(`EXISTS (
      SELECT 1 FROM article_colours ac 
      WHERE ac.article_id = a.id AND ac.name = ?
    )`);
    params.push(options.colour);
  }

  let orderBy = 'a.display_order ASC, a.created_at DESC';
  if (options.sort === 'newest') {
    orderBy = 'a.created_at DESC';
  } else if (options.sort === 'article_asc') {
    orderBy = 'a.article_number ASC';
  } else if (options.sort === 'article_desc') {
    orderBy = 'a.article_number DESC';
  } else if (options.sort === 'price_asc') {
    orderBy = 'COALESCE(a.sale_price, a.price) ASC';
  } else if (options.sort === 'price_desc') {
    orderBy = 'COALESCE(a.sale_price, a.price) DESC';
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const limitClause = options.limit ? `LIMIT ${options.limit}` : '';

  const sql = `
    SELECT a.*, c.name as collection_name, c.slug as collection_slug
    FROM articles a
    LEFT JOIN collections c ON a.primary_collection_id = c.id
    ${whereClause}
    ORDER BY ${orderBy}
    ${limitClause}
  `;

  const rows = sqlite.prepare(sql).all(...params) as any[];
  return rows.map(r => formatSqliteArticle(r));
}

export async function getArticleBySlugOrNumber(slugOrNumber: string, includeUnpublished = false): Promise<Article | null> {
  const clean = slugOrNumber.trim();
  const lower = clean.toLowerCase();

  const sb = getSupabaseClient();
  if (sb) {
    try {
      let query = sb
        .from('articles')
        .select('*, article_colours(*), article_images(*)')
        .or(`slug.ilike.${clean},article_number.ilike.${clean}`);

      if (!includeUnpublished) {
        query = query.eq('publication_status', 'published');
      }

      const { data: rows, error } = await query.limit(1);
      if (error) throw error;
      const row = rows?.[0];
      if (!row) return null;

      const collectionMap = new Map<string, { name: string; slug: string }>();
      if (row.primary_collection_id) {
        const { data: col } = await sb
          .from('collections')
          .select('id, name, slug')
          .eq('id', row.primary_collection_id)
          .maybeSingle();
        if (col) collectionMap.set(col.id, { name: col.name, slug: col.slug });
      }

      return mapSupabaseArticle(row, collectionMap);
    } catch (err) {
      if (!isNetworkOrConfigError(err)) throw err;
      console.warn('Supabase unreachable in getArticleBySlugOrNumber, falling back to SQLite:', (err as any)?.message);
    }
  }

  let condition = `(LOWER(a.slug) = ? OR LOWER(a.article_number) = ?)`;
  if (!includeUnpublished) {
    condition += ` AND a.publication_status = 'published'`;
  }

  const row = sqlite.prepare(`
    SELECT a.*, c.name as collection_name, c.slug as collection_slug
    FROM articles a
    LEFT JOIN collections c ON a.primary_collection_id = c.id
    WHERE ${condition}
  `).get(lower, lower) as any;

  if (!row) return null;
  return formatSqliteArticle(row, true);
}

// 3. Article Validation & Mutations
export async function checkArticleNumberExists(articleNumber: string, excludeArticleId?: string): Promise<boolean> {
  const clean = articleNumber.trim();
  const sb = getSupabaseClient();
  if (sb) {
    let query = sb
      .from('articles')
      .select('id')
      .ilike('article_number', clean);
    if (excludeArticleId) {
      query = query.neq('id', excludeArticleId);
    }
    const { data, error } = await query.limit(1);
    if (error) throw error;
    return Boolean(data && data.length > 0);
  }

  let query = `SELECT id FROM articles WHERE LOWER(article_number) = LOWER(?)`;
  const params: any[] = [clean];
  if (excludeArticleId) {
    query += ` AND id != ?`;
    params.push(excludeArticleId);
  }
  const match = sqlite.prepare(query).get(...params);
  return Boolean(match);
}

export async function saveArticle(data: any): Promise<{ success: boolean; article?: Article; error?: string }> {
  const rawArticleNumber = (data.article_number || '').trim().toUpperCase();
  const modelName = (data.model_name || '').trim();
  const hasCustomArticleNumber = Boolean(rawArticleNumber && !rawArticleNumber.startsWith('__NONE__-'));

  if (!hasCustomArticleNumber && !modelName) {
    return { success: false, error: 'Please provide either an Article Number or a Model Name.' };
  }

  const isNew = !data.id;
  const articleId = data.id || `art-${crypto.randomUUID().slice(0, 8)}`;
  const articleNumber = hasCustomArticleNumber ? rawArticleNumber : `__NONE__-${articleId}`;

  const baseSlugSource = hasCustomArticleNumber
    ? rawArticleNumber
    : `${modelName}-${articleId.replace('art-', '')}`;
  const slug = (
    data.slug?.trim() ||
    baseSlugSource
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
  ).toLowerCase() || articleId;

  const parsedPrice = data.price !== null && data.price !== undefined && data.price !== '' ? parseFloat(data.price) : null;
  const parsedSalePrice = data.sale_price !== null && data.sale_price !== undefined && data.sale_price !== '' ? parseFloat(data.sale_price) : null;

  const sb = getSupabaseClient();
  if (sb) {
    try {
      if (hasCustomArticleNumber) {
        const exists = await checkArticleNumberExists(articleNumber, isNew ? undefined : articleId);
        if (exists) {
          return {
            success: false,
            error: `Article Number "${articleNumber}" is already in use. Every Article Number in EFBY must be unique.`,
          };
        }
      }

      const supabaseRecord = {
        id: articleId,
        article_number: articleNumber,
        model_name: data.model_name?.trim() || null,
        slug,
        primary_collection_id: data.primary_collection_id?.trim() || null,
        short_description: data.short_description?.trim() || null,
        full_description: data.full_description?.trim() || null,
        main_image: data.main_image || '/uploads/web_1775723735904-tpf6ow.webp',
        publication_status: data.publication_status || 'published',
        trending: Boolean(data.trending),
        new_arrival: Boolean(data.new_arrival),
        launch_date: data.launch_date?.trim() || new Date().toISOString().split('T')[0],
        featured: Boolean(data.featured),
        display_price: Boolean(data.display_price),
        price: Number.isFinite(parsedPrice) ? parsedPrice : null,
        sale_price: Number.isFinite(parsedSalePrice) ? parsedSalePrice : null,
        availability: data.availability || 'In Stock',
        materials: data.materials?.trim() || null,
        dimensions: data.dimensions?.trim() || null,
        capacity: data.capacity?.trim() || null,
        weight: data.weight?.trim() || null,
        compartments: data.compartments?.trim() || null,
        features: data.features?.trim() || null,
        display_order: parseInt(data.display_order || '0', 10) || 0,
        seo_title: data.seo_title?.trim() || null,
        seo_description: data.seo_description?.trim() || null,
        updated_at: new Date().toISOString(),
      };

      if (isNew) {
        const { error: insErr } = await sb.from('articles').insert(supabaseRecord);
        if (insErr) return { success: false, error: insErr.message };
      } else {
        const { error: updErr } = await sb
          .from('articles')
          .update(supabaseRecord)
          .eq('id', articleId);
        if (updErr) return { success: false, error: updErr.message };
      }

      // Sync primary collection membership
      if (supabaseRecord.primary_collection_id) {
        await sb
          .from('article_collection_memberships')
          .delete()
          .eq('article_id', articleId)
          .eq('is_primary', true);
        await sb.from('article_collection_memberships').upsert(
          {
            id: `mem-${articleId}`,
            article_id: articleId,
            collection_id: supabaseRecord.primary_collection_id,
            is_primary: true,
            display_order: 0,
          },
          { onConflict: 'article_id,collection_id' }
        );
      }

      // Sync colours
      if (Array.isArray(data.colours)) {
        const { error: delColErr } = await sb.from('article_colours').delete().eq('article_id', articleId);
        if (delColErr) return { success: false, error: delColErr.message };

        const colourRows: any[] = [];
        let idx = 1;
        for (const col of data.colours) {
          if (col.name?.trim()) {
            colourRows.push({
              id: `col-${articleId}-${idx}`,
              article_id: articleId,
              name: col.name.trim(),
              hex_code: col.hex_code || '#000000',
              secondary_hex: col.secondary_hex ? col.secondary_hex.trim() : null,
              display_order: idx,
              is_available: col.is_available !== false,
              image_url: col.image_url ? col.image_url.trim() : null,
            });
            idx++;
          }
        }
        if (colourRows.length > 0) {
          const { error: insColErr } = await sb.from('article_colours').insert(colourRows);
          if (insColErr) return { success: false, error: insColErr.message };
        }
      }

      // Sync gallery images
      if (Array.isArray(data.images) || Array.isArray(data.colours)) {
        const { error: delImgErr } = await sb.from('article_images').delete().eq('article_id', articleId);
        if (delImgErr) return { success: false, error: delImgErr.message };

        const imageRows: any[] = [];
        let idx = 1;
        const insertedUrls = new Set<string>();

        if (Array.isArray(data.images)) {
          for (const img of data.images) {
            if (img.image_url?.trim()) {
              const url = img.image_url.trim();
              imageRows.push({
                id: `img-${articleId}-${idx}`,
                article_id: articleId,
                image_url: url,
                display_order: idx,
                colour_name: img.colour_name?.trim() || null,
                is_primary: idx === 1,
              });
              insertedUrls.add(url);
              idx++;
            }
          }
        }

        if (Array.isArray(data.colours)) {
          for (const col of data.colours) {
            if (col.image_url?.trim() && col.name?.trim() && !insertedUrls.has(col.image_url.trim())) {
              const url = col.image_url.trim();
              imageRows.push({
                id: `img-${articleId}-${idx}`,
                article_id: articleId,
                image_url: url,
                display_order: idx,
                colour_name: col.name.trim(),
                is_primary: idx === 1,
              });
              insertedUrls.add(url);
              idx++;
            }
          }
        }

        if (imageRows.length > 0) {
          const { error: insImgErr } = await sb.from('article_images').insert(imageRows);
          if (insImgErr) return { success: false, error: insImgErr.message };
        }
      }

      const saved = await getArticleBySlugOrNumber(slug, true);
      return { success: true, article: saved || undefined };
    } catch (err: any) {
      return {
        success: false,
        error: `Supabase save failed: ${err?.message || 'Unable to reach Supabase database.'}`,
      };
    }
  }

  if (process.env.VERCEL) {
    return {
      success: false,
      error: 'Database is not connected to Supabase on Vercel. Configure NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in Vercel Environment Variables.',
    };
  }

  if (hasCustomArticleNumber && await checkArticleNumberExists(articleNumber, isNew ? undefined : articleId)) {
    return {
      success: false,
      error: `Article Number "${articleNumber}" is already in use. Every Article Number in EFBY must be unique.`,
    };
  }

  const record = {
    id: articleId,
    article_number: articleNumber,
    model_name: data.model_name?.trim() || null,
    slug,
    primary_collection_id: data.primary_collection_id || null,
    short_description: data.short_description?.trim() || null,
    full_description: data.full_description?.trim() || null,
    main_image: data.main_image || '/uploads/web_1775723735904-tpf6ow.webp',
    publication_status: data.publication_status || 'published',
    trending: data.trending ? 1 : 0,
    new_arrival: data.new_arrival ? 1 : 0,
    launch_date: data.launch_date || new Date().toISOString().split('T')[0],
    featured: data.featured ? 1 : 0,
    display_price: data.display_price ? 1 : 0,
    price: Number.isFinite(parsedPrice) ? parsedPrice : null,
    sale_price: Number.isFinite(parsedSalePrice) ? parsedSalePrice : null,
    availability: data.availability || 'In Stock',
    materials: data.materials?.trim() || null,
    dimensions: data.dimensions?.trim() || null,
    capacity: data.capacity?.trim() || null,
    weight: data.weight?.trim() || null,
    compartments: data.compartments?.trim() || null,
    features: data.features?.trim() || null,
    display_order: parseInt(data.display_order || '0', 10) || 0,
    seo_title: data.seo_title?.trim() || null,
    seo_description: data.seo_description?.trim() || null,
    updated_at: new Date().toISOString(),
  };

  try {
    sqlite.transaction(() => {
      if (isNew) {
        sqlite.prepare(`
          INSERT INTO articles (
            id, article_number, model_name, slug, primary_collection_id,
            short_description, full_description, main_image, publication_status,
            trending, new_arrival, launch_date, featured, display_price,
            price, sale_price, availability, materials, dimensions, capacity,
            weight, compartments, features, display_order, seo_title, seo_description
          ) VALUES (
            @id, @article_number, @model_name, @slug, @primary_collection_id,
            @short_description, @full_description, @main_image, @publication_status,
            @trending, @new_arrival, @launch_date, @featured, @display_price,
            @price, @sale_price, @availability, @materials, @dimensions, @capacity,
            @weight, @compartments, @features, @display_order, @seo_title, @seo_description
          )
        `).run(record);
      } else {
        sqlite.prepare(`
          UPDATE articles SET
            article_number = @article_number,
            model_name = @model_name,
            slug = @slug,
            primary_collection_id = @primary_collection_id,
            short_description = @short_description,
            full_description = @full_description,
            main_image = @main_image,
            publication_status = @publication_status,
            trending = @trending,
            new_arrival = @new_arrival,
            launch_date = @launch_date,
            featured = @featured,
            display_price = @display_price,
            price = @price,
            sale_price = @sale_price,
            availability = @availability,
            materials = @materials,
            dimensions = @dimensions,
            capacity = @capacity,
            weight = @weight,
            compartments = @compartments,
            features = @features,
            display_order = @display_order,
            seo_title = @seo_title,
            seo_description = @seo_description,
            updated_at = @updated_at
          WHERE id = @id
        `).run(record);
      }

      if (Array.isArray(data.colours)) {
        sqlite.prepare('DELETE FROM article_colours WHERE article_id = ?').run(articleId);
        const insColour = sqlite.prepare(`
          INSERT INTO article_colours (id, article_id, name, hex_code, secondary_hex, display_order, image_url)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);
        let idx = 1;
        for (const col of data.colours) {
          if (col.name) {
            insColour.run(
              `col-${articleId}-${idx}`,
              articleId,
              col.name.trim(),
              col.hex_code || '#000000',
              col.secondary_hex ? col.secondary_hex.trim() : null,
              idx,
              col.image_url ? col.image_url.trim() : null
            );
            idx++;
          }
        }
      }

      if (Array.isArray(data.images) || Array.isArray(data.colours)) {
        sqlite.prepare('DELETE FROM article_images WHERE article_id = ?').run(articleId);
        const insImage = sqlite.prepare(`
          INSERT INTO article_images (id, article_id, image_url, display_order, colour_name, is_primary)
          VALUES (?, ?, ?, ?, ?, ?)
        `);
        let idx = 1;
        const insertedUrls = new Set<string>();

        if (Array.isArray(data.images)) {
          for (const img of data.images) {
            if (img.image_url) {
              const url = img.image_url.trim();
              insImage.run(
                `img-${articleId}-${idx}`,
                articleId,
                url,
                idx,
                img.colour_name?.trim() || null,
                idx === 1 ? 1 : 0
              );
              insertedUrls.add(url);
              idx++;
            }
          }
        }

        if (Array.isArray(data.colours)) {
          for (const col of data.colours) {
            if (col.image_url && col.name && !insertedUrls.has(col.image_url.trim())) {
              const url = col.image_url.trim();
              insImage.run(
                `img-${articleId}-${idx}`,
                articleId,
                url,
                idx,
                col.name.trim(),
                idx === 1 ? 1 : 0
              );
              insertedUrls.add(url);
              idx++;
            }
          }
        }
      }
    })();

    const saved = await getArticleBySlugOrNumber(slug, true);
    return { success: true, article: saved || undefined };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteArticle(articleId: string): Promise<boolean> {
  const sb = getSupabaseClient();
  if (sb) {
    const { data, error } = await sb
      .from('articles')
      .delete()
      .eq('id', articleId)
      .select('id');
    if (error) throw error;
    return Boolean(data && data.length > 0);
  }

  if (process.env.VERCEL) {
    throw new Error('Database is not connected to Supabase on Vercel.');
  }

  const result = sqlite.prepare('DELETE FROM articles WHERE id = ?').run(articleId);
  return result.changes > 0;
}

// 4. Enquiries
export async function createEnquiry(data: {
  article_number?: string;
  model_name?: string;
  customer_name: string;
  phone: string;
  email?: string;
  selected_colour?: string;
  message?: string;
  article_id?: string;
}): Promise<{ success: boolean; enquiryId?: string; error?: string }> {
  const effectiveArticleNumber =
    data.article_number && !data.article_number.startsWith('__NONE__-')
      ? data.article_number.trim()
      : data.model_name?.trim() || 'General Catalogue Item';

  if (!data.customer_name || !data.phone) {
    return { success: false, error: 'Customer Name and Phone number are required.' };
  }

  const id = `enq-${crypto.randomUUID().slice(0, 8)}`;
  const sb = getSupabaseClient();
  if (sb) {
    const { error } = await sb.from('enquiries').insert({
      id,
      article_id: data.article_id || null,
      article_number: effectiveArticleNumber,
      model_name: data.model_name?.trim() || null,
      customer_name: data.customer_name.trim(),
      phone: data.phone.trim(),
      email: data.email?.trim() || null,
      selected_colour: data.selected_colour?.trim() || null,
      message: data.message?.trim() || null,
      status: 'new',
    });
    if (error) return { success: false, error: error.message };
    return { success: true, enquiryId: id };
  }

  try {
    sqlite.prepare(`
      INSERT INTO enquiries (id, article_id, article_number, model_name, customer_name, phone, email, selected_colour, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')
    `).run(
      id,
      data.article_id || null,
      effectiveArticleNumber,
      data.model_name?.trim() || null,
      data.customer_name.trim(),
      data.phone.trim(),
      data.email?.trim() || null,
      data.selected_colour?.trim() || null,
      data.message?.trim() || null
    );
    return { success: true, enquiryId: id };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function getEnquiries(): Promise<Enquiry[]> {
  const sb = getSupabaseClient();
  if (sb) {
    try {
      const { data, error } = await sb
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return (data || []) as Enquiry[];
    } catch (err) {
      if (!isNetworkOrConfigError(err)) throw err;
      console.warn('Supabase unreachable in getEnquiries, falling back to SQLite:', (err as any)?.message);
    }
  }

  const rows = sqlite.prepare(`
    SELECT * FROM enquiries ORDER BY created_at DESC
  `).all() as any[];
  return rows as Enquiry[];
}

export async function updateEnquiryStatus(id: string, status: string, notes?: string): Promise<boolean> {
  const sb = getSupabaseClient();
  if (sb) {
    const updateData: Record<string, any> = { status };
    if (notes !== undefined) {
      updateData.admin_notes = notes || null;
    }
    const { data, error } = await sb
      .from('enquiries')
      .update(updateData)
      .eq('id', id)
      .select('id');
    if (error) throw error;
    return Boolean(data && data.length > 0);
  }

  if (process.env.VERCEL) {
    throw new Error('Database is not connected to Supabase on Vercel.');
  }

  const stmt = sqlite.prepare(`
    UPDATE enquiries SET status = ?, admin_notes = COALESCE(?, admin_notes) WHERE id = ?
  `);
  const res = stmt.run(status, notes || null, id);
  return res.changes > 0;
}

// 5. Site Settings
export async function getSiteSettings(): Promise<SiteSettings> {
  const map: Record<string, string> = {};

  const sb = getSupabaseClient();
  let loadedFromSupabase = false;
  if (sb) {
    try {
      const { data, error } = await sb.from('site_settings').select('key, value');
      if (error) throw error;
      for (const r of data || []) {
        if (r.value !== null && r.value !== undefined) {
          map[r.key] = r.value;
        }
      }
      loadedFromSupabase = true;
    } catch (err) {
      if (!isNetworkOrConfigError(err)) throw err;
      console.warn('Supabase unreachable in getSiteSettings, falling back to SQLite:', (err as any)?.message);
    }
  }

  if (!loadedFromSupabase) {
    const rows = sqlite.prepare('SELECT key, value FROM site_settings').all() as { key: string; value: string }[];
    for (const r of rows) {
      map[r.key] = r.value;
    }
  }

  return {
    whatsapp_number: map.whatsapp_number || '+919847000000',
    contact_phone: map.contact_phone || '+91 9847 000 000',
    contact_email: map.contact_email || 'enquiry@efby.in',
    address: map.address || 'EFBY Works, Kottarakkara, Kerala, India',
    footer_bio: map.footer_bio || 'Established premium bag maker engineered for enduring elegance and functional mastery. From luxury handcrafted leather goods to heavy-duty ergonomic school carry.',
    global_price_display: map.global_price_display === '1',
    hero_title: map.hero_title || 'Architectural Elegance in Everyday Carry',
    hero_subtitle: map.hero_subtitle || 'Discover premium bag collections tailored with uncompromising craftsmanship and refined luxury aesthetics.',
  };
}

export async function updateSiteSettings(settings: Partial<SiteSettings>): Promise<boolean> {
  const entries: { key: string; value: string }[] = [];
  if (settings.whatsapp_number !== undefined) entries.push({ key: 'whatsapp_number', value: settings.whatsapp_number });
  if (settings.contact_phone !== undefined) entries.push({ key: 'contact_phone', value: settings.contact_phone });
  if (settings.contact_email !== undefined) entries.push({ key: 'contact_email', value: settings.contact_email });
  if (settings.address !== undefined) entries.push({ key: 'address', value: settings.address });
  if (settings.footer_bio !== undefined) entries.push({ key: 'footer_bio', value: settings.footer_bio });
  if (settings.global_price_display !== undefined) {
    entries.push({ key: 'global_price_display', value: settings.global_price_display ? '1' : '0' });
  }
  if (settings.hero_title !== undefined) entries.push({ key: 'hero_title', value: settings.hero_title });
  if (settings.hero_subtitle !== undefined) entries.push({ key: 'hero_subtitle', value: settings.hero_subtitle });

  const sb = getSupabaseClient();
  if (sb) {
    if (entries.length === 0) return true;
    const now = new Date().toISOString();
    const { error } = await sb.from('site_settings').upsert(
      entries.map(e => ({ ...e, updated_at: now })),
      { onConflict: 'key' }
    );
    if (error) throw error;
    return true;
  }

  if (process.env.VERCEL) {
    throw new Error('Database is not connected to Supabase on Vercel. Configure Supabase environment variables.');
  }

  const stmt = sqlite.prepare(`
    INSERT INTO site_settings (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')
  `);

  sqlite.transaction(() => {
    for (const e of entries) {
      stmt.run(e.key, e.value);
    }
  })();
  return true;
}

// 6. Collections Mutation
export async function saveCollection(data: any): Promise<{ success: boolean; collection?: Collection; error?: string }> {
  if (!data.name || !data.slug) {
    return { success: false, error: 'Collection Name and Slug are required.' };
  }

  const isSpecial = data.id === 'dynamic-trending' || data.id === 'dynamic-newly-launched';
  const isNew = !data.id;
  const cleanSlug = isSpecial
    ? (data.id === 'dynamic-trending' ? 'trending' : 'newly-launched')
    : data.slug.toLowerCase().trim();
  const id = data.id || `col-${cleanSlug}`;

  if (isSpecial) {
    try {
      await setJsonSiteSetting(
        `special_collection_${cleanSlug}`,
        {
          name: data.name.trim(),
          description: data.description?.trim() || null,
          cover_image: data.cover_image || null,
          is_featured: Boolean(data.is_featured),
        },
        `Editable details for dynamic collection ${cleanSlug}`
      );
      if (data.banner_meta) {
        await saveCollectionBannerMetaForSlug(cleanSlug, data.banner_meta);
      }
      const c = await getCollectionBySlug(cleanSlug);
      return { success: true, collection: c || undefined };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  const sb = getSupabaseClient();
  if (sb) {
    try {
      const record = {
        id,
        slug: cleanSlug,
        name: data.name.trim(),
        description: data.description?.trim() || null,
        cover_image: data.cover_image || null,
        display_order: parseInt(data.display_order || '0', 10) || 0,
        is_hidden: Boolean(data.is_hidden),
        is_featured: Boolean(data.is_featured),
        updated_at: new Date().toISOString(),
      };

      if (isNew) {
        const { error } = await sb.from('collections').insert(record);
        if (error) return { success: false, error: error.message };
      } else {
        const { error } = await sb.from('collections').update(record).eq('id', id);
        if (error) return { success: false, error: error.message };
      }

      if (data.banner_meta) {
        await saveCollectionBannerMetaForSlug(cleanSlug, data.banner_meta);
      }

      const c = await getCollectionBySlug(cleanSlug);
      return { success: true, collection: c || undefined };
    } catch (err: any) {
      return {
        success: false,
        error: `Supabase save failed: ${err?.message || 'Unable to reach Supabase database.'}`,
      };
    }
  }

  if (process.env.VERCEL) {
    return {
      success: false,
      error: 'Database is not connected to Supabase on Vercel. Configure Supabase environment variables.',
    };
  }

  try {
    if (isNew) {
      sqlite.prepare(`
        INSERT INTO collections (id, slug, name, description, cover_image, display_order, is_hidden, is_featured)
        VALUES (@id, @slug, @name, @description, @cover_image, @display_order, @is_hidden, @is_featured)
      `).run({
        id,
        slug: cleanSlug,
        name: data.name.trim(),
        description: data.description?.trim() || null,
        cover_image: data.cover_image || null,
        display_order: parseInt(data.display_order || '0', 10) || 0,
        is_hidden: data.is_hidden ? 1 : 0,
        is_featured: data.is_featured ? 1 : 0,
      });
    } else {
      sqlite.prepare(`
        UPDATE collections SET
          name = @name,
          slug = @slug,
          description = @description,
          cover_image = @cover_image,
          display_order = @display_order,
          is_hidden = @is_hidden,
          is_featured = @is_featured,
          updated_at = datetime('now')
        WHERE id = @id
      `).run({
        id,
        slug: cleanSlug,
        name: data.name.trim(),
        description: data.description?.trim() || null,
        cover_image: data.cover_image || null,
        display_order: parseInt(data.display_order || '0', 10) || 0,
        is_hidden: data.is_hidden ? 1 : 0,
        is_featured: data.is_featured ? 1 : 0,
      });
    }
    if (data.banner_meta) {
      await saveCollectionBannerMetaForSlug(cleanSlug, data.banner_meta);
    }
    const c = await getCollectionBySlug(cleanSlug);
    return { success: true, collection: c || undefined };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteCollection(id: string): Promise<boolean> {
  const sb = getSupabaseClient();
  if (sb) {
    const { data, error } = await sb
      .from('collections')
      .delete()
      .eq('id', id)
      .select('id');
    if (error) throw error;
    return Boolean(data && data.length > 0);
  }

  if (process.env.VERCEL) {
    throw new Error('Database is not connected to Supabase on Vercel.');
  }

  const res = sqlite.prepare('DELETE FROM collections WHERE id = ?').run(id);
  return res.changes > 0;
}

// 7. JSON Site-Setting Helpers (Homepage Showcase, Brand Story, Floating Background)
async function getJsonSiteSetting<T>(key: string): Promise<Partial<T> | null> {
  let rawJson: string | null = null;

  const sb = getSupabaseClient();
  let loadedFromSupabase = false;
  if (sb) {
    try {
      const { data, error } = await sb
        .from('site_settings')
        .select('value')
        .eq('key', key)
        .maybeSingle();
      if (error) throw error;
      rawJson = data?.value || null;
      loadedFromSupabase = true;
    } catch (err) {
      if (!isNetworkOrConfigError(err)) throw err;
      console.warn(`Supabase unreachable in getJsonSiteSetting(${key}), falling back to SQLite:`, (err as any)?.message);
    }
  }

  if (!loadedFromSupabase) {
    const row = sqlite
      .prepare('SELECT value FROM site_settings WHERE key = ?')
      .get(key) as { value: string } | undefined;
    rawJson = row?.value || null;
  }

  if (!rawJson) return null;
  try {
    return JSON.parse(rawJson) as Partial<T>;
  } catch {
    return null;
  }
}

async function setJsonSiteSetting<T>(key: string, value: T, description: string): Promise<boolean> {
  const serialized = JSON.stringify(value);

  const sb = getSupabaseClient();
  if (sb) {
    const { error } = await sb.from('site_settings').upsert(
      {
        key,
        value: serialized,
        description,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'key' }
    );
    if (error) throw error;
    return true;
  }

  if (process.env.VERCEL) {
    throw new Error('Database is not connected to Supabase on Vercel. Configure Supabase environment variables.');
  }

  sqlite
    .prepare(`
      INSERT INTO site_settings (key, value, description) VALUES (?, ?, ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')
    `)
    .run(key, serialized, description);
  return true;
}

const HOMEPAGE_SHOWCASE_KEY = 'homepage_showcase';
const BRAND_STORY_KEY = 'brand_story';
const FLOATING_BACKGROUND_KEY = 'floating_background';

export async function getHomepageShowcase(): Promise<HomepageShowcase> {
  const parsed = await getJsonSiteSetting<HomepageShowcase>(HOMEPAGE_SHOWCASE_KEY);
  if (!parsed) return DEFAULT_HOMEPAGE_SHOWCASE;
  return {
    flagship: { ...DEFAULT_HOMEPAGE_SHOWCASE.flagship, ...(parsed.flagship || {}) },
    secondary_top: { ...DEFAULT_HOMEPAGE_SHOWCASE.secondary_top, ...(parsed.secondary_top || {}) },
    secondary_bottom: { ...DEFAULT_HOMEPAGE_SHOWCASE.secondary_bottom, ...(parsed.secondary_bottom || {}) },
  };
}

export async function updateHomepageShowcase(showcase: HomepageShowcase): Promise<boolean> {
  return setJsonSiteSetting(
    HOMEPAGE_SHOWCASE_KEY,
    showcase,
    'Homepage Signature Atelier Showcase 3-card configuration'
  );
}

export async function getBrandStoryConfig(): Promise<BrandStoryConfig> {
  const parsed = await getJsonSiteSetting<BrandStoryConfig>(BRAND_STORY_KEY);
  if (!parsed) return DEFAULT_BRAND_STORY;
  return { ...DEFAULT_BRAND_STORY, ...parsed };
}

export async function updateBrandStoryConfig(config: BrandStoryConfig): Promise<boolean> {
  return setJsonSiteSetting(
    BRAND_STORY_KEY,
    config,
    'Homepage Direct Manufacturer Standards section configuration'
  );
}

export async function getFloatingBackgroundConfig(): Promise<FloatingBackgroundConfig> {
  const parsed = await getJsonSiteSetting<FloatingBackgroundConfig>(FLOATING_BACKGROUND_KEY);
  if (!parsed) return DEFAULT_FLOATING_BACKGROUND;
  return {
    enabled: parsed.enabled !== undefined ? Boolean(parsed.enabled) : DEFAULT_FLOATING_BACKGROUND.enabled,
    opacity: typeof parsed.opacity === 'number' ? parsed.opacity : DEFAULT_FLOATING_BACKGROUND.opacity,
    top_stream: Array.isArray(parsed.top_stream) ? parsed.top_stream : DEFAULT_FLOATING_BACKGROUND.top_stream,
    bottom_stream: Array.isArray(parsed.bottom_stream) ? parsed.bottom_stream : DEFAULT_FLOATING_BACKGROUND.bottom_stream,
    floating_nodes: {
      ...DEFAULT_FLOATING_BACKGROUND.floating_nodes,
      ...(parsed.floating_nodes || {}),
    },
  };
}

export async function updateFloatingBackgroundConfig(config: FloatingBackgroundConfig): Promise<boolean> {
  return setJsonSiteSetting(
    FLOATING_BACKGROUND_KEY,
    config,
    'Live floating background bags animation and imagery configuration'
  );
}
