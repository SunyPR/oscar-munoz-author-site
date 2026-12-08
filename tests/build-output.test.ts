import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import rawArticles from '../src/data/articles.json';
import rawJornadaPrint from '../src/data/jornada-print-articles.json';
import type { Article, PrintArticle } from '../src/lib/articles';

const distDir = join(process.cwd(), 'dist');
const hasDist = existsSync(distDir);
const articles = rawArticles as Article[];
const jornadaPrintArticles = rawJornadaPrint as PrintArticle[];

describe.skipIf(!hasDist)('Built static site verification (AC1–AC6)', () => {
  const routes = [
    'index.html',
    'archivo/index.html',
    'jornada-maya/index.html',
    'entrevistas/index.html',
    'trayectoria/index.html',
    'contacto/index.html',
    '404.html',
    ...jornadaPrintArticles.map((d) => `jornada-maya/${d.slug}/index.html`),
  ];

  it('renders all static Spanish routes with <html lang="es"> and safe target="_blank" links', () => {
    for (const rel of routes) {
      const full = join(distDir, rel);
      expect(existsSync(full), `Missing built route ${rel}`).toBe(true);
      const html = readFileSync(full, 'utf-8');
      expect(html).toContain('<html lang="es"');

      // Every target="_blank" link must include rel="noopener noreferrer"
      const blankTags = html.match(/<a\b[^>]*target="_blank"[^>]*>/g) ?? [];
      for (const tag of blankTags) {
        expect(tag, `Unsafe target="_blank" in ${rel}: ${tag}`).toContain('rel="noopener noreferrer"');
      }
    }
  });

  it('renders all 225 article URLs in the centralized archive page', () => {
    const archiveHtml = readFileSync(join(distDir, 'archivo/index.html'), 'utf-8');
    for (const art of articles) {
      expect(archiveHtml, `Missing URL in archive: ${art.url}`).toContain(art.url);
    }
  });

  it('renders full preserved La Jornada Maya print article pages', () => {
    for (const art of jornadaPrintArticles) {
      const html = readFileSync(join(distDir, `jornada-maya/${art.slug}/index.html`), 'utf-8');
      expect(html).toContain(art.title);
      expect(html).toContain('La Jornada Maya');
      expect(html).toContain(art.blocks[0].text.slice(0, 40));
    }
  });

  it('includes prefers-reduced-motion support in built CSS', () => {
    const astroDir = join(distDir, '_astro');
    const cssFiles = readdirSync(astroDir).filter((f) => f.endsWith('.css'));
    expect(cssFiles.length).toBeGreaterThan(0);
    const combinedCss = cssFiles.map((f) => readFileSync(join(astroDir, f), 'utf-8')).join('\n');
    expect(combinedCss).toContain('prefers-reduced-motion');
  });
});
