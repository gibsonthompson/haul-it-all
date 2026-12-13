import { load } from 'cheerio';
import { writeFile } from 'node:fs/promises';

const [base, output] = process.argv.slice(2);
if (!base || !output) throw new Error('Usage: node seo-audit.mjs BASE_URL OUTPUT_PREFIX');
const read = (path) => fetch(new URL(path, base), { headers: {'User-Agent': 'Googlebot'}, redirect: 'manual' });
const xml = await (await read('/sitemap.xml')).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
const canonicalHost = urls[0]?.origin;
if (!canonicalHost) throw new Error('No URLs found in sitemap');
const normal = value => value.trim().replace(/\s+/g, ' ');
const isPrivate = path => /^\/(admin(?:[/-]|$)|api(?:\/|$)|signup(?:\/|$))/.test(path);
const rows = await Promise.all(urls.map(async (url) => {
  const r = await read(url.pathname);
  const $ = load(await r.text());
  const schemas = [];
  let invalidJsonLd = 0;
  $('script[type="application/ld+json"]').each((_, el) => {
    try { const data = JSON.parse($(el).text()); schemas.push(...(data['@graph'] ?? [data])); } catch { invalidJsonLd++; }
  });
  const text = (s) => $(s).first().text().trim().replace(/\s+/g, ' ');
  const faq = new Set($('main h3').map((_, el) => {
    const detail = $(el).closest('details');
    const body = detail.length ? detail.find('p').first() : $(el).next('p');
    return JSON.stringify([$(el).text().trim(), body.text().trim()]);
  }).get());
  return {
    path: url.pathname, status: r.status, title: text('title'),
    description: $('meta[name="description"]').attr('content') || '',
    canonical: $('link[rel="canonical"]').attr('href') || '',
    ogUrl: $('meta[property="og:url"]').attr('content') || '',
    robots: $('meta[name="robots"]').attr('content') || '',
    h1Count: $('h1').length, h1: text('h1'), invalidJsonLd,
    schemaTypes: schemas.map((s) => s['@type']).join(' '),
    faqMismatches: schemas.filter(s => s['@type'] === 'FAQPage').flatMap(s => s.mainEntity).filter(q => !faq.has(JSON.stringify([q.name, q.acceptedAnswer.text]))).length,
    missingAlt: $('img:not([alt])').length,
    quoteForm: $('#quote form').length > 0,
    mainText: normal($('main').first().text()),
    images: $('main img').map((_, el) => $(el).attr('src')).get(),
    claimsToReview: [
      ['timing', /same[- ](?:day|week)|next[- ]day|on.time.{0,12}every time/i],
      ['rental terms', /flat rate|tonnage allowance|no surprise fees/i],
      ['credentials', /licensed (?:and|&) insured/i],
      ['disposal', /donation receipt|sort every load|donation.first/i],
      ['placement', /placed on boards|set on boards|fits (?:in )?(?:a|most|any) (?:standard|normal|driveways?)/i],
    ].filter(([, pattern]) => pattern.test($('main').first().text())).map(([name]) => name),
    ids: $('[id]').map((_, el) => $(el).attr('id')).get(),
    links: [...new Set($('a[href]').map((_, el) => $(el).attr('href')).get())],
  };
}));
const byPath = new Map(rows.map(row => [row.path, row]));
const issues = [];
if (urls.some(url => url.origin !== canonicalHost || isPrivate(url.pathname))) issues.push(['/sitemap.xml', 'unexpected host or private route']);
if (byPath.size !== urls.length) issues.push(['/sitemap.xml', 'duplicate URLs']);
const incoming = new Set(['/']);
for (const row of rows) {
  const expected = new URL(row.path, canonicalHost).href;
  if (row.status !== 200 || row.h1Count !== 1 || !row.title || !row.description || !row.h1 || !row.canonical.startsWith('https://') || row.invalidJsonLd || row.missingAlt || /noindex/.test(row.robots) || new URL(row.canonical || '/', canonicalHost).href !== expected)
    issues.push([row.path, 'required page checks']);
  if (!row.ogUrl || new URL(row.ogUrl, canonicalHost).href !== expected) issues.push([row.path, 'OG URL']);
  if (row.faqMismatches) issues.push([row.path, 'FAQ mismatch', row.faqMismatches]);
  for (const href of row.links) {
    const link = new URL(href, new URL(row.path, canonicalHost));
    if (link.origin !== canonicalHost) continue;
    if (link.pathname !== row.path) incoming.add(link.pathname);
    const target = byPath.get(link.pathname);
    if (!target && !link.hash && /\.[a-z]+$/i.test(link.pathname)) continue;
    if (!target || (link.hash && !target.ids.includes(decodeURIComponent(link.hash.slice(1))))) issues.push([row.path, 'internal link', href]);
  }
}
for (const row of rows) {
  if (!incoming.has(row.path)) issues.push([row.path, 'no internal inbound link']);
  for (const key of ['title', 'description', 'mainText']) {
    if (rows.some((other) => other !== row && other[key] === row[key])) issues.push([row.path, 'duplicate ' + key]);
  }
}
const redirectStatuses = await Promise.all([10,15,20,30,40].map(async (n) => {
  const response = await read('/dumpster-rental/' + n + '-yard-dumpster');
  return [n, response.status, response.headers.get('location')];
}));
for (const [size, status, location] of redirectStatuses) {
  if (status !== 308 || location !== '/what-size-dumpster') issues.push([`/dumpster-rental/${size}-yard-dumpster`, 'legacy redirect']);
}
const report = { base, sitemapCount: rows.length, lastmodCount: (xml.match(/<lastmod>/g) || []).length, redirectStatuses, issues, rows };
await writeFile(output + '.json', JSON.stringify(report, null, 2) + '\n');
const cleanRows = rows.map(({ ids, links, images, mainText, ...row }) => ({ ...row, imageCount: images.length, linkCount: links.length }));
const quote = value => '"' + String(value).replaceAll('"', '""') + '"';
await writeFile(output + '.csv', [Object.keys(cleanRows[0]).join(','), ...cleanRows.map(row => Object.values(row).map(quote).join(','))].join('\n') + '\n');
console.log(JSON.stringify({count:rows.length, issues, redirectStatuses}, null, 2));

if (issues.length) process.exitCode = 1;
