# Haul It All | Codex Instructions
Read docs/BUSINESS_PROFILE.md, docs/IMPLEMENTATION_PLAN.md, docs/KEYWORD_MAP.md and all universal standards in docs/ before editing. Inspect existing AGENTS.md and BRAND.md; merge instructions rather than overwrite conflicting user work. Actual repository and verified business facts take precedence over stale handoff. Report conflicts.

Goal: substantive visible copy and conversion improvements plus accurate local SEO and AI retrieval. No keyword stuffing, fake reviews, invented prices, equipment sizes, swap-outs, locations, credentials or guarantees. One descriptive H1, Title Case headings/card titles, no em dashes, no "tackle" or "guru", no all-caps headlines, balanced heading wrapping. Preserve brand and avoid repetitive card grids. No native select; accessible custom controls. No orphan grid items. Use full canonical domain in public references.

Git: inspect status, fetch latest, reconcile seo-website-rebuild with main, preserve uncommitted user changes. Work in a scoped development branch. User authorizes routine Git operations, superseding old manual file delivery instructions. Do not merge main or deploy production until reviewed. Never force push. Do not commit secrets. Protect admin, authentication, database, CRM, rental management, quote API and SMS. Do not mutate production data or send real SMS for tests without an approved test plan. Document risks separately. Run build and relevant checks before claiming success. Report exact changed files, commit, tests, failures and unknown facts. Do not claim live verification without evidence.

## Repository Sources Of Truth

Use the live design tokens in `app/globals.css` and the voice guidance in `BRAND.md`. The brand document also includes historical positioning and equipment assumptions. Use the claim register and verified operating facts for public copy. Apply the website heading convention above when it differs from the older brand notes. Keep new customer-facing claims and changes to public routes traceable in the SEO audit.

The initial milestone consists of the homepage and three core service hubs, plus the shared copy and technical corrections needed to support them. Record results in `docs/SEO_AUDIT.md` and use `docs/IMPLEMENTATION_PLAN.md` for subsequent work.

## Approved Phased Work

Continue through the phases Gibson has approved without awaiting routine permission at every transition. Verify each phase in a testing or preview environment with automated checks and normal and edge-case scenarios. Fix recoverable failures, preserve the evidence, and move to the next approved phase. Add reusable scripts or CI checks for repeatable verification. Give Gibson one consolidated review handoff and flag meaningful blockers while working. Keep releases, production data writes and notifications behind their applicable authorization and review. For website rollout, follow [the release runbook](docs/SEO_RELEASE.md).
