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
