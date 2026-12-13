# Haul It All SEO Release

## Review And Deployment Gate

The five phase drafts are review history. Review the combined release candidate against `main` and use that single PR for the eventual production release. Merging the individual drafts would expose intermediate stages and make rollback harder. Leave all six PRs open during review. Keep the release candidate in draft until Gibson approves production. GitHub did not report branch protection on `main` during preflight. The draft and the owner review are the release gate. No repository settings were changed.

| PR | Scope | Reviewed head |
| --- | --- | --- |
| [#1](https://github.com/gibsonthompson/haul-it-all/pull/1) | Homepage and core service hubs | `bc63b0b` |
| [#2](https://github.com/gibsonthompson/haul-it-all/pull/2) | 23 service detail pages | `7a11d89` |
| [#3](https://github.com/gibsonthompson/haul-it-all/pull/3) | 25 local service-area pages | `f57fd40` |
| [#4](https://github.com/gibsonthompson/haul-it-all/pull/4) | Eight customer guides | `0a7bdc0` |
| [#5](https://github.com/gibsonthompson/haul-it-all/pull/5) | Technical SEO, sitemap, crawler rules and CI | `028acfe` |

All five PRs are open, draft and clean against the preceding head. Their exact-head Vercel builds succeeded. Unauthenticated requests to six URLs per preview returned a Vercel sign-in redirect and `X-Robots-Tag: noindex`. Those responses establish preview protection. The production-build CI and isolated browser fixtures validate page content and quote behavior. No recorded human approval was present when the stack was checked.

The production baseline at preparation was `main` SHA `ad0724c20a7ee2420672aae44e3fafbbb02aa6fe`, with GitHub Production deployment ID `8515580404`. The live sitemap had 62 page URLs and generated dates. The candidate retains the same 62 paths and omits those dates. Reconfirm the current deployment and Git SHA just before release. [Previous production deployment](https://haul-it-2xfb36srh-gibsons-projects-5e8518d1.vercel.app) · [Technical audit](SEO_PHASE_6.md)

The integrated diff changes the quote form’s visible labels, keyboard controls and completion copy. It keeps the request contract, admin and API modules, database and auth code, lead pipeline and SMS implementation. Staff notification links now use the apex domain at the existing lead path. Preview and CI tests must use intercepted requests or isolated fixtures so no real lead or SMS is created.

## Rollout After Owner Approval

1. Confirm the release candidate is current with `main`. Run the read-only preflight below. Resolve any changed head, stale base, conflict, failing test or unprotected preview. Archive the audit artifact and obtain an explicit go-ahead for the exact candidate.
2. Record the live deployment ID, current Git SHA, release candidate head, approver and release time in the PR. Confirm the previous production deployment is available for Instant Rollback. Check that Vercel’s production target is still `main`. [Vercel Git deployment behavior](https://vercel.com/docs/git)
3. Squash-merge the integrated release PR to `main` once. Keep the phase drafts as review records until live validation is complete. Record the resulting single squash commit and Vercel production deployment ID.
4. Watch the Vercel production deployment and the read-only Production SEO smoke workflow. It runs on a successful GitHub Production deployment status, with manual dispatch available in Actions once the workflow is on the default branch. If the integration does not emit the event, run the workflow once after the deployment is serving the production domain. [GitHub manual workflow dispatch](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)
5. Check the homepage, one service detail, a city page, a guide, the old size redirect, robots, sitemap, the plain-text directory, and the unauthenticated admin boundary. Confirm the quote form loads and the service defaults match. Use the pre-release quote fixtures and production error logs for lead health. A real production lead or SMS test requires its own authorization.
6. Once smoke checks pass, record the live deployment and zero-failure audit in the release PR. With access and approval, submit `https://choosehaulitall.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools and inspect the homepage plus representative service, city and guide URLs. Preserve the phase PRs as historical review links and mark them as released in the team’s chosen workflow. [Google sitemap submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) · [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)

## Reusable Checks

The PR workflow runs parser and release-gate fixtures, a fresh production build, the compiled quote handler against fixtures, the 62-route HTML and sitemap audit and Chromium checks. Chromium covers desktop and mobile layouts, mobile axe checks, initial quote selection, keyboard operation, invalid phone input, the six-photo limit, failure and retry, retained details, correct service and page tracking and duplicate-submit prevention. All browser quote submissions are intercepted. Reports are retained in the workflow artifact.

```sh
mkdir -p seo-results
node scripts/release-preflight.mjs seo-results/preflight.json RELEASE_PR 1 2 3 4 5
```

The preflight reads the PR chain, exact heads, base commits, required candidate checks and Vercel deployments. It rejects stale or conflicted PRs and previews missing sign-in protection or `noindex`. Use `--stack-only` in place of `RELEASE_PR` when reviewing the phase stack without a candidate. For future releases, pass that release’s PR numbers or just the candidate PR for unstacked work. Run it again if `main` or any reviewed head changes.

The production smoke job verifies the three `www` redirects, compares the public sitemap to the checked-out release’s build manifest and reuses the route crawler. The crawler uses GET requests. It records canonicals, robots, indexability, redirects, structured data and quote defaults. The only auth check is the expected anonymous 401 on the session read endpoint. It sends no quote submissions, login attempts or messages.

## Rollback And Recovery

Roll back on a confirmed widespread public 5xx, wrong-host or `noindex` regression on public pages, broken quote behavior, lost protected-route boundary, or repeated operational failures traceable to the release. Investigate expected search reporting fluctuations and single URL anomalies before choosing a recovery action.

1. Capture the failing URL, deployment ID, status, timestamp and error log. Freeze further production changes. The authorized release owner can use Vercel Instant Rollback to the recorded, previously live deployment if service needs immediate restoration. Check eligibility before release. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)
2. Re-run public smoke checks against the restored version’s baseline. The old release may intentionally lack the new metadata and private crawl headers. Compare with its recorded baseline, verify the quote UI and inspect relevant operational logs. Rollback changes which build serves traffic. Existing leads or notifications are unaffected by the rollback operation.
3. Open and verify a revert of the single release commit, or validate a forward fix on a new preview. Vercel turns off production domain auto-assignment after Instant Rollback. The release owner should restore normal promotion only after the Git state and the intended known-good deployment agree. [Vercel rollback recovery](https://vercel.com/docs/deployments/rollback-production-deployment)

## Monitoring Cadence

| When | What To Check | Evidence And Action |
| --- | --- | --- |
| Before release | Record the prior deployment, live route set, redirect behavior and 28-day search and qualified-lead baselines where access exists | Save aggregate numbers and URLs. Search Console, Bing, analytics and lead totals were unavailable during preparation, so the baseline workbook starts blank |
| First 15 minutes and first day | Vercel status, read-only smoke results, 5xx, quote API errors, lead storage and notification failures | Linked CI report and environment-specific logs. Escalate persistent failures under the rollback criteria |
| First week | Sitemap processing, coverage, canonical selection and impressions on representative home, service, city and guide pages | Compare Google Search Console and Bing reports to the validated route inventory. Record differences by route before making additional changes |
| Weekly for the first four weeks | Impressions, clicks, CTR, indexed URLs and qualified leads by grouping and landing URL. Run a fixed AI prompt panel and count citations and mentions separately | Compare rolling 28-day windows against the pre-release baseline with market and seasonal context. Prioritize broken paths, lead loss and credible trends. Do not infer rankings or attribution from the audit |

Use the [monitoring CSV template](seo-audit/release-monitoring-template.csv) for aggregate metrics and the [fixed prompt panel](seo-audit/ai-monitoring-prompts.csv) for AI observations. Keep a consistent platform, session mode, location and date for each series. Record the linked URL, brand mention and factual errors separately. Avoid collecting customer information in either report. [Vercel runtime logs](https://vercel.com/docs/observability/runtime-logs) · [Search Console Performance report](https://support.google.com/webmasters/answer/7576553) · [Bing AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)
