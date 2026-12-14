import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import axe from "axe-core";
import { chromium } from "playwright-core";

const [base, output] = process.argv.slice(2);
const origin = URL.canParse(base) ? new URL(base) : null;
assert(origin?.protocol === "http:" && origin.hostname === "127.0.0.1" && output, "Browser fixtures require a loopback server and an output directory");
await mkdir(output, { recursive: true });

const pages = new Map([
  ["/", "Junk Removal"],
  ["/junk-removal/furniture-removal", "Junk Removal"],
  ["/dumpster-rental/roofing-dumpster", "Dumpster Rental"],
  ["/demolition", "Demolition"],
  ["/service-areas/gainesville", "Junk Removal"],
  ["/where-does-junk-go", "Junk Removal"],
]);
const results = [];
const browser = await chromium.launch();
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const mobile = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, reducedMotion: "reduce" });

async function checkLayout(page, path, width) {
  const result = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    visible: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    headings: document.querySelectorAll("main h1").length,
  }));
  assert.deepEqual(result, { width, visible: width, scrollWidth: width, headings: 1 }, `${path} at ${width}px`);
}

async function runFixture(page, path, startingService) {
  const form = page.locator("#quote form");
  const submit = form.locator('button[type="submit"]');
  await form.locator('input[autocomplete="name"]').fill("CI fixture");
  await form.locator('input[type="tel"]').fill("123");
  assert(await submit.isDisabled(), `${path} must reject a short phone number`);

  const original = form.locator('input[name="service"]:checked');
  await original.focus();
  await page.keyboard.press("ArrowRight");
  const changed = await original.inputValue();
  assert.notEqual(changed, startingService, `${path} must support keyboard service selection`);
  await form.locator('input[type="tel"]').fill("4045550100");
  await form.locator("textarea").fill("Fixture details retained on retry");

  const photoCount = startingService === "Dumpster Rental" ? 6 : 0;
  if (photoCount) {
    const photo = await readFile(new URL("../public/images/dumpster-trailer-hero.jpg", import.meta.url));
    const files = Array.from({ length: 7 }, (_, index) => ({ name: `fixture-${index}.jpg`, mimeType: "image/jpeg", buffer: photo }));
    await form.locator('input[type="file"]').setInputFiles(files);
    assert(await form.getByText("6 photos added").isVisible(), "Photo limit must be applied before submission");
  }

  const requests = [];
  await page.route("**/api/quote", async (route) => {
    const request = route.request();
    const body = new Response(new Uint8Array(request.postDataBuffer()), { headers: { "content-type": request.headers()["content-type"] } });
    const formData = await body.formData();
    requests.push({
      page: formData.get("page"),
      service: formData.get("service"),
      details: formData.get("details"),
      photos: formData.getAll("photos").length,
    });
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 450));
    if (requests.length === 1) await route.fulfill({ status: 500, json: { error: "CI fixture retry" } });
    else await route.fulfill({ status: 200, json: { success: true, id: "ci-fixture" } });
  });

  await submit.click();
  await form.getByRole("alert").filter({ hasText: "CI fixture retry" }).waitFor();
  assert.equal(await form.locator("textarea").inputValue(), "Fixture details retained on retry");
  await submit.click();
  assert(await submit.isDisabled(), "A retry in progress must lock the submit control");
  await submit.evaluate((button) => button.click());
  await page.getByRole("status").filter({ hasText: "Your quote request was sent." }).waitFor();
  assert.equal(requests.length, 2);
  assert.deepEqual(requests, Array.from({ length: 2 }, () => ({
    page: path, service: changed, details: "Fixture details retained on retry", photos: photoCount,
  })));
}

try {
  for (const [path, service] of pages) {
    for (const [context, width] of [[desktop, 1440], [mobile, 375]]) {
      const page = await context.newPage();
      try {
        // Block every form request by default. Individual fixture routes take priority.
        await page.route("**/api/quote", (route) => route.abort());
        const response = await page.goto(new URL(path, origin).href, { waitUntil: "domcontentloaded" });
        assert.equal(response.status(), 200, path);
        await page.evaluate(() => document.fonts.ready);
        await checkLayout(page, path, width);
        assert.equal(await page.locator('#quote input[name="service"]:checked').inputValue(), service, path);

        if (context === mobile) {
          await page.addScriptTag({ content: axe.source });
          const violations = await page.evaluate(async () => {
            const { violations } = await axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
            return violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }));
          });
          assert.deepEqual(violations, [], `${path} accessibility audit`);
        }

        const exerciseQuote = context === mobile && ["/", "/dumpster-rental/roofing-dumpster", "/demolition"].includes(path);
        if (exerciseQuote) await runFixture(page, path, service);
        results.push({ path, width, service, accessibility: context === mobile ? "passed" : "covered on mobile", quoteFixture: exerciseQuote });
      } finally {
        await page.close();
      }
    }
  }

  const review = await desktop.newPage();
  try {
    await review.route("**/api/quote", (route) => route.abort());
    for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900]]) {
      await review.setViewportSize({ width, height });
      for (const [path, filename] of [["/", "home"], ["/junk-removal", "junk-removal"], ["/dumpster-rental", "dumpster-rental"]]) {
        const response = await review.goto(new URL(path, origin).href, { waitUntil: "load" });
        assert.equal(response.status(), 200, path);
        await checkLayout(review, path, width);
        const menuButton = review.getByRole("button", { name: "Open menu" });
        assert.equal(await menuButton.isVisible(), width < 1280, `${path} menu visibility at ${width}px`);
        if (width >= 1280) {
          const linkLines = await review.getByRole("navigation", { name: "Main navigation" }).getByRole("link").evaluateAll(
            (links) => links.map((link) => {
              const text = document.createRange();
              text.selectNodeContents(link);
              return text.getClientRects().length;
            }),
          );
          assert(linkLines.every((lines) => lines === 1), `${path} navigation must fit on one line at ${width}px`);
        }
        const hero = review.locator("main figure img").first();
        assert(await hero.evaluate((image) => image.complete && image.naturalWidth > 0), `${path} hero must render at ${width}px`);
        if (width === 390 || width === 1440) {
          await review.screenshot({
            path: resolve(output, `${filename}-${width}.jpg`),
            fullPage: true,
            animations: "disabled",
            quality: 80,
          });
        }
      }
    }
  } finally {
    await review.close();
  }

  const landscape = await mobile.newPage();
  try {
    await landscape.setViewportSize({ width: 667, height: 375 });
    await landscape.goto(new URL("/", origin).href, { waitUntil: "load" });
    const menuButton = landscape.getByRole("button", { name: "Open menu" });
    await menuButton.click();
    const menu = landscape.locator("#mobile-navigation");
    await menu.waitFor({ state: "visible" });
    const menuEnd = await menu.evaluate((element) => element.getBoundingClientRect().bottom);
    const callBarTop = await landscape.getByRole("link", { name: "Call", exact: true }).evaluate(
      (element) => element.getBoundingClientRect().top,
    );
    assert(menuEnd <= callBarTop, "The scrollable mobile menu must fit above the call bar");
    await landscape.keyboard.press("Tab");
    await landscape.keyboard.press("Escape");
    await menu.waitFor({ state: "hidden" });
    assert(await menuButton.evaluate((element) => document.activeElement === element), "Escape must restore focus to the menu button");
  } finally {
    await landscape.close();
  }
  const noScript = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await noScript.newPage();
    const response = await page.goto(new URL("/", origin).href, { waitUntil: "domcontentloaded" });
    assert.equal(response.status(), 200);
    const faq = page.locator("main details").nth(1);
    const answer = faq.locator("p");
    assert((await answer.textContent()).trim(), "A closed FAQ must include its answer in the HTML");
    assert.equal(await faq.getAttribute("open"), null);
    await faq.locator("summary").click();
    await answer.waitFor({ state: "visible" });
    console.log("Closed FAQ content is present and expands without JavaScript.");
  } finally {
    await noScript.close();
  }
  console.log(`Passed ${results.length} browser checks with ${results.filter((item) => item.quoteFixture).length} mocked quote scenarios.`);
} finally {
  await writeFile(resolve(output, "browser.json"), JSON.stringify(results, null, 2) + "\n");
  await browser.close();
}
