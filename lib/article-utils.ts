export function isAutoArticleNumber(articleNumber?: string | null): boolean {
  return !articleNumber || articleNumber.startsWith('__NONE__-');
}

export function formatArticleNumber(articleNumber?: string | null): string {
  return isAutoArticleNumber(articleNumber) ? '' : (articleNumber || '');
}

const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.m4v', '.ogg', '.ogv'];

export function isVideoUrl(url?: string | null): boolean {
  if (!url) return false;
  const clean = url.split('?')[0].split('#')[0].toLowerCase();
  return VIDEO_EXTENSIONS.some((ext) => clean.endsWith(ext));
}

const NAMED_COLOURS: { name: string; hex: string }[] = [
  { name: 'Pure Black', hex: '#000000' },
  { name: 'Obsidian Black', hex: '#18181B' },
  { name: 'Jet Black', hex: '#111827' },
  { name: 'Charcoal Gray', hex: '#374151' },
  { name: 'Slate Gray', hex: '#64748B' },
  { name: 'Ash Gray', hex: '#9CA3AF' },
  { name: 'Silver Mist', hex: '#D1D5DB' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Warm Ivory', hex: '#FAF7F2' },
  { name: 'Cream Beige', hex: '#F5EFE6' },
  { name: 'Champagne Gold', hex: '#C5A880' },
  { name: 'Sand Khaki', hex: '#C2B280' },
  { name: 'Camel Tan', hex: '#C19A6B' },
  { name: 'Cognac Amber', hex: '#8B4513' },
  { name: 'Chestnut Brown', hex: '#7C3F1D' },
  { name: 'Espresso Brown', hex: '#2B1B17' },
  { name: 'Dark Chocolate', hex: '#3E2723' },
  { name: 'Caramel', hex: '#A0522D' },
  { name: 'Terracotta', hex: '#C05621' },
  { name: 'Burnt Orange', hex: '#EA580C' },
  { name: 'Tangerine Orange', hex: '#F97316' },
  { name: 'Coral', hex: '#F87171' },
  { name: 'Mustard Gold', hex: '#CA8A04' },
  { name: 'Sunburst Yellow', hex: '#EAB308' },
  { name: 'Lemon Yellow', hex: '#FACC15' },
  { name: 'Burgundy Wine', hex: '#7F1D1D' },
  { name: 'Maroon', hex: '#800000' },
  { name: 'Crimson Red', hex: '#DC2626' },
  { name: 'Scarlet Red', hex: '#D9383A' },
  { name: 'Rosewood', hex: '#9F1239' },
  { name: 'Magenta', hex: '#DB2777' },
  { name: 'Blush Pink', hex: '#F9A8D4' },
  { name: 'Dusty Rose', hex: '#C08497' },
  { name: 'Plum Purple', hex: '#581C87' },
  { name: 'Royal Purple', hex: '#7E22CE' },
  { name: 'Lavender', hex: '#A78BFA' },
  { name: 'Midnight Navy', hex: '#0F172A' },
  { name: 'Deep Navy', hex: '#000080' },
  { name: 'Royal Sapphire', hex: '#1E3A8A' },
  { name: 'Cobalt Blue', hex: '#2563EB' },
  { name: 'Sky Blue', hex: '#38BDF8' },
  { name: 'Powder Blue', hex: '#93C5FD' },
  { name: 'Teal', hex: '#0F766E' },
  { name: 'Turquoise', hex: '#14B8A6' },
  { name: 'Emerald Green', hex: '#047857' },
  { name: 'Forest Green', hex: '#14532D' },
  { name: 'Olive Green', hex: '#556B2F' },
  { name: 'Sage Green', hex: '#84A98C' },
  { name: 'Mint Green', hex: '#6EE7B7' },
];

function parseHexRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  return null;
}

export function isValidFullHex(hex?: string | null): boolean {
  return Boolean(hex && /^#[0-9a-fA-F]{6}$/.test(hex.trim()));
}

export function getNearestColourName(hex?: string | null): string {
  const rgb = hex ? parseHexRgb(hex) : null;
  if (!rgb) return '';

  let bestName = NAMED_COLOURS[0].name;
  let bestDist = Number.POSITIVE_INFINITY;

  for (const entry of NAMED_COLOURS) {
    const target = parseHexRgb(entry.hex)!;
    const rMean = (rgb[0] + target[0]) / 2;
    const dr = rgb[0] - target[0];
    const dg = rgb[1] - target[1];
    const db = rgb[2] - target[2];
    // Weighted perceptual color distance (redmean)
    const dist =
      (2 + rMean / 256) * dr * dr +
      4 * dg * dg +
      (2 + (255 - rMean) / 256) * db * db;
    if (dist < bestDist) {
      bestDist = dist;
      bestName = entry.name;
    }
  }

  return bestName;
}

export function buildVariantColourName(primaryHex?: string | null, secondaryHex?: string | null): string {
  const pName = getNearestColourName(primaryHex);
  if (!pName) return '';
  if (secondaryHex && isValidFullHex(secondaryHex)) {
    const sName = getNearestColourName(secondaryHex);
    if (sName && sName !== pName) {
      return `${pName} & ${sName}`;
    }
  }
  return pName;
}
