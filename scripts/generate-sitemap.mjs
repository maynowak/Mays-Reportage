#!/usr/bin/env node
/**
 * Erzeugt public/sitemap.xml aus der bestätigten Produktionsdomain.
 *
 * Die Routen stammen aus derselben Quelle wie die statischen HTML-Seiten
 * (src/content/static-meta.ts), damit Sitemap, hreflang und Metadaten nicht
 * auseinanderlaufen.
 *
 * Standard: alle indexierbaren Seiten inklusive Impressum/Datenschutz.
 * Während die Rechtsseiten noch noindex sind:
 *   EXCLUDE_LEGAL=true npm run sitemap
 * Abweichende Domain (nur für Tests/Preview):
 *   SITE_URL=https://example.org OUT=/tmp/sitemap.xml node scripts/generate-sitemap.mjs
 */
import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';

const siteConfig = JSON.parse(
  readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'),
);
const siteUrl = (process.env.SITE_URL ?? siteConfig.url).replace(/\/+$/, '');
const out = process.env.OUT ?? 'public/sitemap.xml';
const excludeLegal = process.env.EXCLUDE_LEGAL === 'true';

if (!siteUrl || !/^https:\/\/[^/]+$/.test(siteUrl)) {
  console.error(
    'SITE_URL fehlt oder ist ungültig (https://<domain> erwartet). Beispiel: SITE_URL=https://example.org npm run sitemap',
  );
  process.exit(1);
}

const LEGAL_PATHS = new Set([
  '/impressum',
  '/datenschutz',
  '/en/imprint',
  '/en/privacy',
]);

const result = await build({
  entryPoints: ['src/content/static-meta.ts'],
  bundle: true,
  write: false,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  logLevel: 'silent',
});

const moduleUrl = `data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`;
const { buildStaticPages } = await import(moduleUrl);

const routes = buildStaticPages().filter(
  (page) => !page.noIndex && (!excludeLegal || !LEGAL_PATHS.has(page.path)),
);

const generatedAt = new Date().toISOString().slice(0, 10);

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .map((route) => {
    const alternates = Object.entries(route.alternates ?? {})
      .map(
        ([locale, path]) =>
          `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(`${siteUrl}${path}`)}"/>`,
      )
      .join('\n');
    const xDefault = route.xDefault
      ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${siteUrl}${route.xDefault}`)}"/>`
      : '';
    return `  <url>
    <loc>${escapeXml(`${siteUrl}${route.path}`)}</loc>
    <lastmod>${route.lastModified ?? generatedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route.priority}</priority>
${alternates}${xDefault}
  </url>`;
  })
  .join('\n')}
</urlset>
`;

writeFileSync(out, xml, 'utf8');
console.log(
  `Sitemap geschrieben: ${out} (${routes.length} URLs, Basis ${siteUrl}, rechtliche Seiten: ${
    excludeLegal ? 'ausgeschlossen' : 'enthalten'
  })`,
);
