export type SourceId = 'soma' | 'la-jornada-maya';

export const SOURCE_LABELS: Record<SourceId, string> = {
  soma: 'Soma',
  'la-jornada-maya': 'La Jornada Maya',
};

/** Articles hosted on this site (not an external link). */
export function isInternalArticle(article: Pick<Article, 'url'>): boolean {
  return article.url.startsWith('/');
}

export interface PrintBlock {
  type: 'p' | 'h';
  text: string;
}

export interface PrintArticle {
  slug: string;
  title: string;
  subtitle: string;
  section: string;
  date: string; // YYYY-MM-DD
  byline: string;
  footnote?: string;
  illustrationCredit?: string;
  blocks: PrintBlock[];
}

export interface Article {
  slug: string;
  title: string;
  source: string;
  sourceId: SourceId;
  url: string;
  date: string; // YYYY-MM-DD
  year: number;
  summary: string;
  categories: string[];
  image: string;
}

export interface ArticleFilterOptions {
  query?: string;
  sourceId?: 'all' | SourceId;
  category?: string;
  year?: number | 'all';
}

export interface ArchiveFacets {
  sources: Array<{ id: SourceId; label: string; count: number }>;
  categories: Array<{ name: string; count: number }>;
  years: Array<{ year: number; count: number }>;
}

const MONTHS_ES = [
  'ene', 'feb', 'mar', 'abr', 'may', 'jun',
  'jul', 'ago', 'sep', 'oct', 'nov', 'dic',
];

const MONTHS_LONG_ES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

export function normalizeText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function formatDateEs(isoDate: string, style: 'short' | 'long' = 'short'): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIdx < 0 || monthIdx > 11) return isoDate;
  if (style === 'long') {
    return `${day} de ${MONTHS_LONG_ES[monthIdx]} de ${year}`;
  }
  return `${day} ${MONTHS_ES[monthIdx]} ${year}`;
}

export function filterArticles(
  articles: Article[],
  options: ArticleFilterOptions = {},
): Article[] {
  const normQuery = options.query ? normalizeText(options.query) : '';
  const sourceId = options.sourceId ?? 'all';
  const category = options.category && options.category !== 'all' ? options.category : null;
  const year = options.year && options.year !== 'all' ? Number(options.year) : null;

  return articles.filter((article) => {
    if (sourceId !== 'all' && article.sourceId !== sourceId) return false;
    if (year !== null && article.year !== year) return false;
    if (category !== null && !article.categories.includes(category)) return false;
    if (normQuery) {
      const haystack = normalizeText(
        `${article.title} ${article.summary} ${article.source} ${article.categories.join(' ')}`,
      );
      if (!haystack.includes(normQuery)) return false;
    }
    return true;
  });
}

export function getArchiveFacets(articles: Article[]): ArchiveFacets {
  const sourceCounts = new Map<SourceId, { label: string; count: number }>();
  const categoryCounts = new Map<string, number>();
  const yearCounts = new Map<number, number>();

  for (const a of articles) {
    const prevS = sourceCounts.get(a.sourceId);
    sourceCounts.set(a.sourceId, {
      label: a.source,
      count: (prevS?.count ?? 0) + 1,
    });
    for (const c of a.categories) {
      categoryCounts.set(c, (categoryCounts.get(c) ?? 0) + 1);
    }
    yearCounts.set(a.year, (yearCounts.get(a.year) ?? 0) + 1);
  }

  return {
    sources: Array.from(sourceCounts.entries()).map(([id, data]) => ({
      id,
      label: data.label,
      count: data.count,
    })),
    categories: Array.from(categoryCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es')),
    years: Array.from(yearCounts.entries())
      .map(([year, count]) => ({ year, count }))
      .sort((a, b) => b.year - a.year),
  };
}

export function getFeaturedArticles(articles: Article[], limit = 6): Article[] {
  const jornada = articles.filter((a) => a.sourceId === 'la-jornada-maya').slice(0, 3);
  const soma = articles.filter((a) => a.sourceId === 'soma').slice(0, 3);
  const mixed: Article[] = [];
  for (let i = 0; i < Math.max(jornada.length, soma.length); i++) {
    if (jornada[i]) mixed.push(jornada[i]);
    if (soma[i]) mixed.push(soma[i]);
  }
  return mixed.slice(0, limit);
}

export function validateArticles(articles: Article[]): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();
  const urls = new Set<string>();

  for (const [idx, a] of articles.entries()) {
    if (!a.slug) errors.push(`[${idx}] missing slug`);
    if (slugs.has(a.slug)) errors.push(`[${idx}] duplicate slug: ${a.slug}`);
    slugs.add(a.slug);

    if (!a.title || a.title.trim().length < 3) errors.push(`[${idx}] invalid title`);
    if (!a.summary || a.summary.trim().length < 15) errors.push(`[${idx}] invalid summary for ${a.slug}`);
    if (isInternalArticle(a)) {
      const expectedPrefix = a.sourceId === 'la-jornada-maya' ? `/jornada-maya/${a.slug}` : null;
      if (!expectedPrefix || a.url !== expectedPrefix) {
        errors.push(`[${idx}] bad internal URL for ${a.slug}`);
      }
    } else if (!/^https:\/\//.test(a.url)) {
      errors.push(`[${idx}] non-https URL for ${a.slug}`);
    }
    if (urls.has(a.url)) errors.push(`[${idx}] duplicate URL: ${a.url}`);
    urls.add(a.url);

    if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date)) errors.push(`[${idx}] invalid ISO date: ${a.date}`);
    if (!(a.sourceId in SOURCE_LABELS)) {
      errors.push(`[${idx}] unknown sourceId: ${a.sourceId}`);
    }
  }
  return errors;
}
