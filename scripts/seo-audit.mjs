import { load } from "cheerio";
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { canonicalUrl, site } from "../lib/site.js";

const businessId = "https://choosehaulitall.com/#business";
const privatePath = /^\/(?:admin(?:\/|$)|admin-setup(?:\/|$)|api(?:\/|$)|signup(?:\/|$))/;
const privatePages = ["/admin", "/admin/leads", "/admin-setup", "/signup", "/api/auth/me"];
const crawlers = [
  "Googlebot", "Bingbot", "Applebot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot",
  "ChatGPT-User", "Claude-User", "Perplexity-User",
  "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "ExampleCrawler",
];
const preloadedFonts = ["/fonts/anton-latin.woff2", "/fonts/hanken-grotesk-latin.woff2"];
const rentalGuides = new Set(["/dumpster-rental-cost", "/dumpster-weight-limits", "/what-size-dumpster", "/what-can-go-in-a-dumpster"]);
// Opening hours were confirmed by Gibson on December 14, 2026 (open 7 days, 8 AM to 8 PM), so they are allowed.
const operationalClaims = ["address", "geo", "priceRange", "areaServed", "aggregateRating", "review"];
const normalize = (value) => value.trim().replace(/\s+/g, " ");
const quoteDefault = (path) => {
  if (path === "/about" || path === "/service-areas") return null;
  if (path === "/demolition") return "Demolition";
  if (/^\/dumpster-rental(?:\/|$)/.test(path) || rentalGuides.has(path)) return "Dumpster Rental";
  return "Junk Removal";
};

export function sameAbsolutePageUrl(actual, expected) {
  return URL.canParse(actual) && new URL(actual).href === expected;
}

export function readRobots(text) {
  const groups = [];
  const sitemaps = [];
  let group;
  for (const line of text.split(/\r?\n/)) {
    const colon = line.indexOf(":");
    if (colon < 0) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).split("#")[0].trim();
    if (key === "sitemap") sitemaps.push(value);
    if (key === "user-agent") {
      if (!group || group.rules.length) {
        group = { agents: [], rules: [] };
        groups.push(group);
      }
      group.agents.push(value.toLowerCase());
    }
    if (group && value && (key === "allow" || key === "disallow")) group.rules.push({ key, value });
  }
  return { groups, sitemaps };
}

export function robotsAllows(groups, agent, path) {
  const named = groups.filter((group) => group.agents.includes(agent.toLowerCase()));
  const matching = named.length ? named : groups.filter((group) => group.agents.includes("*"));
  const rules = matching.flatMap((group) => group.rules).filter(({ value }) =>
    value.endsWith("$") ? path === value.slice(0, -1) : path.startsWith(value));
  rules.sort((a, b) => b.value.length - a.value.length || Number(b.key === "allow") - Number(a.key === "allow"));
  return rules[0]?.key !== "disallow";
}

export function inspectHtml(html) {
  const $ = load(html);
  const schemas = [];
  let invalidJsonLd = 0;
  $('script[type="application/ld+json"]').each((_, element) => {
    try {
      const node = JSON.parse($(element).text());
      for (const item of Array.isArray(node) ? node : node?.["@graph"] ?? [node]) {
        if (!item || typeof item !== "object" || !item["@type"]) throw new Error("Expected a schema node");
        schemas.push(item);
      }
    } catch {
      invalidJsonLd++;
    }
  });
  const text = (selector) => normalize($(selector).first().text());
  const values = (selector, attr) => $(selector).map((_, element) => $(element).attr(attr) ?? "").get();
  const visibleFaqs = $("main details").map((_, detail) => JSON.stringify([
    normalize($(detail).children("summary").text()),
    normalize($(detail).children("p").first().text()),
  ])).get();
  const schemaFaqs = schemas.filter((node) => node["@type"] === "FAQPage").flatMap((node) =>
    (Array.isArray(node.mainEntity) ? node.mainEntity : []).map((question) => JSON.stringify([
      normalize(question?.name ?? ""), normalize(question?.acceptedAnswer?.text ?? ""),
    ])));
  const faqMatches = visibleFaqs.length === schemaFaqs.length && visibleFaqs.every((pair, i) => pair === schemaFaqs[i]);
  return {
    title: text("head title"), description: $('head meta[name="description"]').attr("content") ?? "",
    canonicals: values('link[rel="canonical"]', "href"),
    canonicalInHead: $('head link[rel="canonical"]').length === 1,
    fontPreloads: values('head link[rel="preload"][as="font"][crossorigin]', "href"),
    ogUrls: values('meta[property="og:url"]', "content"),
    robots: values('meta[name="robots"], meta[name="googlebot"], meta[name="bingbot"]', "content").join(", "),
    h1Count: $("h1").length, h1: text("main h1"), invalidJsonLd, schemas, faqMatches,
    missingAlt: $("img:not([alt])").length, quoteForm: $("#quote form").length,
    quoteService: $('#quote form input[name="service"][checked]').attr("value") ?? null,
    mainText: text("main"), ids: values("[id]", "id"), links: [...new Set(values("a[href]", "href"))],
  };
}

const sitemapUrls = (xml) => load(xml, { xml: true })("urlset > url > loc").map((_, node) =>
  node.children[0]?.data ?? "").get();
const noindex = (value) => /(?:^|[\s,:])(?:noindex|none)(?=$|[\s,])/.test(value.toLowerCase());
const auditHeaders = { "User-Agent": "Googlebot" };

async function audit(base, manifestFile) {
  const read = (path) => fetch(new URL(path, base), { headers: auditHeaders, redirect: "manual", signal: AbortSignal.timeout(15000) });
  const issues = [];
  const check = (condition, path, message) => { if (!condition) issues.push({ path, message }); };
  const [sitemapResponse, robotsResponse, llmsResponse] = await Promise.all(["/sitemap.xml", "/robots.txt", "/llms.txt"].map(read));
  const [xml, robotsText, llms] = await Promise.all([sitemapResponse, robotsResponse, llmsResponse].map((response) => response.text()));
  const locations = sitemapUrls(xml);
  const urls = locations.map((location) => new URL(location));
  const paths = new Set(urls.map(({ pathname }) => pathname));
  check(sitemapResponse.ok && /xml/.test(sitemapResponse.headers.get("content-type") ?? ""), "/sitemap.xml", "Expected HTTP 200 XML");
  check(urls.length > 0 && paths.size === urls.length, "/sitemap.xml", "Empty sitemap or duplicate paths");
  check(urls.every((url) => !privatePath.test(url.pathname) && url.href === canonicalUrl(url.pathname) && !url.pathname.includes(".")), "/sitemap.xml", "Unexpected origin, parameter, fragment or non-page URL");
  check(!/<(?:lastmod|priority|changefreq)\b/.test(xml), "/sitemap.xml", "Unexpected freshness or priority field");
  if (manifestFile) {
    const { routes } = JSON.parse(await readFile(manifestFile, "utf8"));
    const rendered = Object.keys(routes).filter((path) => !privatePath.test(path) && !path.includes(".") && !path.startsWith("/_"));
    check(rendered.length === paths.size && rendered.every((path) => paths.has(path)), "/sitemap.xml", "Sitemap differs from prerendered public page routes");
  }

  const { groups, sitemaps } = readRobots(robotsText);
  check(robotsResponse.ok && sitemaps.length === 1 && sitemaps[0] === canonicalUrl("/sitemap.xml"), "/robots.txt", "Missing canonical sitemap directive");
  for (const agent of crawlers) {
    check([...paths, "/llms.txt", "/_next/static/test.css"].every((path) => robotsAllows(groups, agent, path)), "/robots.txt", `Public access blocked for ${agent}`);
    check([...privatePages, "/api", "/admin/settings", "/api/quote"].every((path) => !robotsAllows(groups, agent, path)), "/robots.txt", `Missing private rules for ${agent}`);
  }
  const llmsUrls = new Set([...llms.matchAll(/\((https?:\/\/[^\s)]+)\)/g)].map((match) => match[1]));
  check(llmsResponse.ok && /text\/plain/.test(llmsResponse.headers.get("content-type") ?? "") &&
    llmsUrls.size === locations.length && locations.every((url) => llmsUrls.has(url)), "/llms.txt", "Plain-text directory diverges from sitemap");

  for (const path of preloadedFonts) {
    const response = await read(path);
    const signature = Buffer.from(await response.arrayBuffer()).subarray(0, 4).toString("ascii");
    check(response.ok && signature === "wOF2", path, "Bundled webfont missing or invalid");
  }

  const rows = [];
  const list = [...paths];
  for (let offset = 0; offset < list.length; offset += 8) {
    rows.push(...await Promise.all(list.slice(offset, offset + 8).map(async (path) => {
      const response = await read(path);
      const html = inspectHtml(await response.text());
      return { path, status: response.status, xRobotsTag: response.headers.get("x-robots-tag") ?? "", ...html };
    })));
  }
  const byPath = new Map(rows.map((row) => [row.path, row]));
  const incoming = new Set(["/"]);
  const allCatalogUrls = ["/junk-removal", "/dumpster-rental", "/demolition"].map(canonicalUrl);
  for (const row of rows) {
    const { path } = row;
    const expected = canonicalUrl(path);
    const expectedQuote = quoteDefault(path);
    check(row.status === 200 && !!row.title && !!row.description && row.h1Count === 1 && !!row.h1 && !!row.mainText && !row.missingAlt, path, "HTTP, headline, main text, metadata or alt check failed");
    check(row.canonicalInHead && row.canonicals.length === 1 && sameAbsolutePageUrl(row.canonicals[0], expected), path, "Expected one absolute self-canonical in head");
    check(preloadedFonts.every((font) => row.fontPreloads.includes(font)), path, "Missing brand font preload");
    check(row.ogUrls.length === 1 && sameAbsolutePageUrl(row.ogUrls[0], expected), path, "Expected one matching Open Graph URL");
    check(!noindex(row.robots) && !noindex(row.xRobotsTag), path, "Unexpected noindex");
    check(row.quoteForm === Number(!!expectedQuote) && row.quoteService === expectedQuote, path, "Quote form or initial service changed");
    check(!row.invalidJsonLd && row.faqMatches, path, "Invalid JSON-LD or FAQ mismatch");
    const business = row.schemas.filter((node) => node["@type"] === "LocalBusiness");
    const offers = business[0]?.hasOfferCatalog?.itemListElement?.map((item) => item.itemOffered) ?? [];
    check(business.length === 1 && business[0]["@id"] === businessId && business[0].url === canonicalUrl("/") && offers.length === allCatalogUrls.length &&
      offers.every((offer, i) => offer.url === allCatalogUrls[i] && offer["@id"] === offer.url + "#service" && offer.provider?.["@id"] === businessId), path, "Business identity or service catalog mismatch");
    const services = row.schemas.filter((node) => node["@type"] === "Service");
    const serviceExpected = /^\/(?:junk-removal|dumpster-rental)(?:\/|$)|^\/demolition$|^\/service-areas\//.test(path);
    check(services.length === Number(serviceExpected) && services.every((node) =>
      node.url === expected && node["@id"] === expected + "#service" && node.provider?.["@id"] === businessId), path, "Missing or inconsistent service reference");
    check([...business, ...services].every((node) => operationalClaims.every((key) => !(key in node))), path, "Unsupported operational claims in schema");
    if (path === "/about" || path === "/") {
      const type = path === "/" ? "WebSite" : "AboutPage";
      const entity = row.schemas.find((node) => node["@type"] === type);
      check(entity?.url === expected && (entity.publisher ?? entity.mainEntity)?.["@id"] === businessId, path, "Unresolved business reference");
    }
    if (path.startsWith("/service-areas/")) {
      const localGuide = row.schemas.find((node) => node["@type"] === "WebPage");
      check(localGuide?.spatialCoverage?.["@type"] === "Place" && localGuide.url === expected &&
        localGuide.mainEntity?.["@id"] === expected + "#service", path, "Missing city guide context");
    }
    if (path === "/service-areas") {
      const cityLinks = row.schemas.find((node) => node["@type"] === "ItemList")?.itemListElement ?? [];
      const cities = locations.filter((url) => new URL(url).pathname.startsWith("/service-areas/"));
      check(cityLinks.length === cities.length && new Set(cityLinks.map((item) => item.url)).size === cities.length &&
        cityLinks.every((item, i) => item.position === i + 1 && cities.includes(item.url) && row.links.includes(new URL(item.url).pathname)), path, "Service area directory and schema differ");
    }
    for (const breadcrumb of row.schemas.filter((node) => node["@type"] === "BreadcrumbList")) {
      const items = breadcrumb.itemListElement ?? [];
      check(items.at(-1)?.item === expected && items.every((item, index) => item.position === index + 1 && locations.includes(item.item)), path, "Breadcrumb expects canonical page URLs");
    }
    for (const href of row.links) {
      let link;
      try { link = new URL(href, expected); } catch { check(false, path, `Invalid link ${href}`); continue; }
      if (link.origin !== site.url) {
        check(link.hostname !== "www." + new URL(site.url).hostname, path, `Link uses redirecting host ${href}`);
        continue;
      }
      if (link.pathname !== path) incoming.add(link.pathname);
      const target = byPath.get(link.pathname);
      if (!target && !link.hash && /\.[a-z]+$/i.test(link.pathname)) continue;
      check(target && (!link.hash || target.ids.includes(decodeURIComponent(link.hash.slice(1)))), path, `Invalid internal link ${href}`);
    }
  }

  for (const row of rows) {
    check(incoming.has(row.path), row.path, "No internal inbound link");
    for (const key of ["title", "description", "mainText"]) {
      check(rows.every((other) => other === row || other[key] !== row[key]), row.path, `Duplicate ${key}`);
    }
  }

  const privateResults = [];
  for (const path of privatePages) {
    const response = await read(path);
    const header = response.headers.get("x-robots-tag") ?? "";
    const html = await response.text();
    const isApi = path.startsWith("/api/");
    privateResults.push({ path, status: response.status, robots: header });
    check(response.status === (isApi ? 401 : 200) && noindex(header), path, "Private status or noindex header missing");
    check(isApi || !html.includes('application/ld+json') && inspectHtml(html).canonicals.length === 0, path, "Private HTML contains marketing metadata");
  }

  const redirects = [];
  for (const size of [10, 15, 20, 30, 40]) {
    const path = `/dumpster-rental/${size}-yard-dumpster`;
    const response = await read(path);
    const location = response.headers.get("location");
    redirects.push({ path, status: response.status, location });
    check(response.status === 308 && location === "/what-size-dumpster" && paths.has(location), path, "Legacy size redirect changed");
  }

  const invalid = ["/junk-removal/no-such-service", "/dumpster-rental/no-such-project", "/service-areas/no-such-city"];
  for (const path of invalid) check((await read(path)).status === 404, path, "Expected HTTP 404 for an unknown slug");
  return { base, sitemapCount: rows.length, manifestChecked: !!manifestFile, privateResults, redirects, issues, rows };
}

async function main() {
  const [base, output, manifest] = process.argv.slice(2);
  if (!base || !output) throw new Error("Usage: node scripts/seo-audit.mjs BASE_URL OUTPUT_PREFIX [PRERENDER_MANIFEST]");
  const report = await audit(base, manifest);
  await writeFile(output + ".json", JSON.stringify(report, null, 2) + "\n");
  const clean = report.rows.map(({ ids, links, mainText, schemas, canonicals, ogUrls, ...row }) => ({
    ...row, canonical: canonicals.join(" "), ogUrl: ogUrls.join(" "),
    schemaTypes: schemas.map((node) => node["@type"]).join(" "), linkCount: links.length,
  }));
  if (clean.length) {
    const csv = (value) => '"' + String(value ?? "").replaceAll('"', '""') + '"';
    await writeFile(output + ".csv", [Object.keys(clean[0]).join(","), ...clean.map((row) => Object.values(row).map(csv).join(","))].join("\n") + "\n");
  }
  console.log(JSON.stringify({ sitemapCount: report.sitemapCount, issues: report.issues, redirects: report.redirects }, null, 2));
  if (report.issues.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
