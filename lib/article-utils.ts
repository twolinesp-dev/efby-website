export function isAutoArticleNumber(articleNumber?: string | null): boolean {
  return !articleNumber || articleNumber.startsWith('__NONE__-');
}

export function formatArticleNumber(articleNumber?: string | null): string {
  return isAutoArticleNumber(articleNumber) ? '' : (articleNumber || '');
}
