import assert from "node:assert/strict";
import test from "node:test";
import { inspectHtml, readRobots, robotsAllows, sameAbsolutePageUrl } from "./seo-audit.mjs";

test("reads named crawler groups without falling through to the wildcard group", () => {
  const { groups, sitemaps } = readRobots(`
User-agent: *
Disallow: /
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
Allow: /
Disallow: /api$
Disallow: /api/
Sitemap: https://choosehaulitall.com/sitemap.xml
`);
  assert.deepEqual(sitemaps, ["https://choosehaulitall.com/sitemap.xml"]);
  assert.equal(robotsAllows(groups, "OAI-SearchBot", "/service-areas/gainesville"), true);
  assert.equal(robotsAllows(groups, "Claude-SearchBot", "/api/quote"), false);
  assert.equal(robotsAllows(groups, "OAI-SearchBot", "/api"), false);
  assert.equal(robotsAllows(groups, "OAI-SearchBot", "/apiary"), true);
  assert.equal(robotsAllows(groups, "Unknown", "/service-areas/gainesville"), false);
});

test("detects duplicate or misplaced canonicals and visible FAQ mismatches", () => {
  const faq = { "@type": "FAQPage", mainEntity: [{ name: "Can I ask?", acceptedAnswer: { text: "Yes & you can." } }] };
  const markup = `<title>Test</title><link rel="canonical" href="https://choosehaulitall.com/example">
    <main><h1>Test</h1><details><summary><h3>Can I ask?</h3></summary><p>Yes &amp; you can.</p></details></main>
    <script type="application/ld+json">${JSON.stringify(faq)}</script>`;
  assert.equal(inspectHtml(markup).faqMatches, true);
  assert.equal(inspectHtml(markup.replace("Yes &amp; you can.", "Different")).faqMatches, false);
  assert.equal(inspectHtml(markup + '<link rel="canonical" href="https://example.com/">').canonicals.length, 2);
  assert.equal(inspectHtml('<main><link rel="canonical" href="https://example.com/"></main>').canonicalInHead, false);
});

test("records invalid JSON-LD and preserves the checked service", () => {
  const result = inspectHtml(`<script type="application/ld+json">{broken}</script>
    <main><section id="quote"><form><input name="service" value="Junk Removal">
    <input name="service" value="Dumpster Rental" checked></form></section><img src="/no-alt.png"></main>`);
  assert.equal(result.invalidJsonLd, 1);
  assert.equal(result.quoteService, "Dumpster Rental");
  assert.equal(result.quoteForm, 1);
  assert.equal(result.missingAlt, 1);
});


test("accepts the framework’s equivalent apex homepage URL and keeps child URLs strict", () => {
  const root = "https://choosehaulitall.com/";
  assert.equal(sameAbsolutePageUrl("https://choosehaulitall.com", root), true);
  assert.equal(sameAbsolutePageUrl("https://www.choosehaulitall.com/", root), false);
  assert.equal(sameAbsolutePageUrl("/", root), false);
  assert.equal(sameAbsolutePageUrl("https://choosehaulitall.com/about?ref=test", root + "about"), false);
  assert.equal(sameAbsolutePageUrl("https://choosehaulitall.com/about/", root + "about"), false);
});
