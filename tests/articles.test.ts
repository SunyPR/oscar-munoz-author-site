import { describe, expect, it } from 'vitest';
import rawArticles from '../src/data/articles.json';
import rawJornadaPrint from '../src/data/jornada-print-articles.json';
import {
  filterArticles,
  formatDateEs,
  getArchiveFacets,
  getFeaturedArticles,
  isInternalArticle,
  normalizeText,
  validateArticles,
  type Article,
  type PrintArticle,
} from '../src/lib/articles';

const articles = rawArticles as Article[];
const jornadaPrintArticles = rawJornadaPrint as PrintArticle[];

describe('Article catalog integrity (AC1 & AC2)', () => {
  it('contains all 225 verified articles (91 Soma + 134 La Jornada Maya)', () => {
    expect(articles.length).toBe(225);
    expect(articles.filter((a) => a.sourceId === 'soma').length).toBe(91);
    expect(articles.filter((a) => a.sourceId === 'la-jornada-maya').length).toBe(134);
  });

  it('matches every self-hosted archive entry with a full-text preserved article', () => {
    expect(jornadaPrintArticles.length).toBe(1);

    const catalogPrint = articles.filter((a) => a.sourceId === 'la-jornada-maya' && isInternalArticle(a));
    expect(catalogPrint.length).toBe(jornadaPrintArticles.length);
    const printSlugs = new Set(jornadaPrintArticles.map((d) => d.slug));
    for (const entry of catalogPrint) {
      expect(printSlugs.has(entry.slug)).toBe(true);
      expect(entry.url).toBe(`/jornada-maya/${entry.slug}`);
    }

    for (const full of jornadaPrintArticles) {
      expect(full.blocks.length).toBeGreaterThan(3);
      expect(full.byline).toBe('Óscar Muñoz');
      expect(/^\d{4}-\d{2}-\d{2}$/.test(full.date)).toBe(true);
    }
  });

  it('passes schema, URL, date, summary, and uniqueness validation with zero errors', () => {
    expect(validateArticles(articles)).toEqual([]);
  });

  it('is sorted newest-first', () => {
    for (let i = 1; i < articles.length; i++) {
      expect(articles[i - 1].date >= articles[i].date).toBe(true);
    }
  });

  it('stores only short summaries, never full reprinted bodies', () => {
    for (const a of articles) {
      expect(a.summary.length).toBeGreaterThan(15);
      expect(a.summary.length).toBeLessThanOrEqual(350);
    }
  });
});

describe('Search, filtering, and Spanish formatting (AC3)', () => {
  it('normalizes Spanish accents and case', () => {
    expect(normalizeText('Música y Educación')).toBe('musica y educacion');
    expect(normalizeText('¿Llegó la pos-literatura?')).toBe('¿llego la pos-literatura?');
  });

  it('performs accent-insensitive keyword search', () => {
    const res = filterArticles(articles, { query: 'musica' });
    expect(res.length).toBeGreaterThan(5);
    expect(res.some((a) => a.title.includes('música') || a.categories.includes('Música'))).toBe(true);
  });

  it('filters by publication source, year, and category', () => {
    const jornada = filterArticles(articles, { sourceId: 'la-jornada-maya' });
    expect(jornada.length).toBe(134);
    expect(jornada.every((a) => a.sourceId === 'la-jornada-maya')).toBe(true);

    const y2026 = filterArticles(articles, { year: 2026 });
    expect(y2026.length).toBeGreaterThan(0);
    expect(y2026.every((a) => a.year === 2026)).toBe(true);
  });

  it('returns empty list when no article matches', () => {
    const none = filterArticles(articles, { query: 'zzzz-no-existe-12345' });
    expect(none).toEqual([]);
  });

  it('formats ISO dates into Spanish', () => {
    expect(formatDateEs('2026-11-24', 'short')).toBe('24 nov 2026');
    expect(formatDateEs('2026-11-24', 'long')).toBe('24 de noviembre de 2026');
  });

  it('computes archive facets and mixed featured highlights', () => {
    const facets = getArchiveFacets(articles);
    expect(facets.sources.length).toBe(2);
    expect(facets.years[0].year).toBe(2026);
    expect(facets.categories.length).toBeGreaterThan(3);

    const featured = getFeaturedArticles(articles, 6);
    expect(featured.length).toBe(6);
    expect(featured.some((a) => a.sourceId === 'soma')).toBe(true);
    expect(featured.some((a) => a.sourceId === 'la-jornada-maya')).toBe(true);
  });
});
