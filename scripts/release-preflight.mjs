import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

const exec = promisify(execFile);
const previewPaths = ["/", "/junk-removal", "/service-areas/gainesville", "/robots.txt", "/sitemap.xml", "/llms.txt"];

async function github(...args) {
  const { stdout } = await exec("gh", args, { timeout: 15000 });
  return JSON.parse(stdout);
}

function checkStatus(pr, name) {
  const check = pr.statusCheckRollup.find((item) => (item.context ?? item.name) === name);
  assert.equal(check?.state ?? check?.conclusion, "SUCCESS", `PR #${pr.number} requires a successful ${name} check`);
}

export function previewIsProtected(response) {
  const { status, headers } = response;
  const location = headers.get("location");
  const destination = URL.canParse(location) ? new URL(location) : null;
  const signIn = [302, 303, 307, 308].includes(status) &&
    destination?.origin === "https://vercel.com" &&
    ["/sso-api", "/login"].includes(destination.pathname);
  return Boolean(signIn && headers.get("x-robots-tag")?.split(",").some((rule) => rule.trim().toLowerCase() === "noindex"));
}

async function checkPreview(repository, pr) {
  const endpoint = `repos/${repository}/deployments`;
  const deployments = await github("api", `${endpoint}?sha=${pr.headRefOid}&environment=Preview&per_page=20`);
  let preview;
  for (const { id } of deployments) {
    const [latest] = await github("api", `${endpoint}/${id}/statuses?per_page=1`);
    if (latest?.state === "success" && latest.environment_url) {
      preview = new URL(latest.environment_url);
      break;
    }
  }
  assert(preview?.protocol === "https:" && preview.hostname.endsWith(".vercel.app") && !preview.username && !preview.password,
    `PR #${pr.number} has no successful Vercel preview for its exact head`);
  const checks = await Promise.all(previewPaths.map(async (path) => {
    const url = new URL(path, preview);
    const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(12000) });
    const protectedPreview = previewIsProtected(response);
    const noindex = response.headers.get("x-robots-tag");
    await response.body?.cancel();
    assert(protectedPreview, `PR #${pr.number} preview ${path} lacks the sign-in gate or noindex`);
    return { path, status: response.status, noindex };
  }));
  return { pr: pr.number, phaseHead: pr.headRefOid, base: pr.baseRefName, draft: pr.isDraft, preview: preview.origin, checks };
}

async function readPr(repository, number) {
  assert(/^\d+$/.test(number), `Invalid PR number ${number}`);
  const fields = "number,baseRefName,baseRefOid,headRefName,headRefOid,state,isDraft,isCrossRepository,mergeStateStatus,reviewDecision,statusCheckRollup";
  const pr = await github("pr", "view", number, "--repo", repository, "--json", fields);
  assert(pr.state === "OPEN" && !pr.isCrossRepository && pr.mergeStateStatus !== "DIRTY", `PR #${number} is closed, external or conflicted`);
  assert(pr.reviewDecision !== "CHANGES_REQUESTED", `PR #${number} has review changes requested`);
  checkStatus(pr, "Vercel");
  return pr;
}

async function main() {
  const [output, candidateNumber, ...stackNumbers] = process.argv.slice(2);
  if (!output || !candidateNumber || (candidateNumber === "--stack-only" && !stackNumbers.length)) {
    throw new Error("Usage: node scripts/release-preflight.mjs REPORT_JSON CANDIDATE_PR [STACK_PRS...]");
  }
  const { nameWithOwner: repository, defaultBranchRef: { name: main } } =
    await github("repo", "view", "--json", "nameWithOwner,defaultBranchRef");
  const { commit, protected: branchProtected } = await github("api", `repos/${repository}/branches/${main}`);
  const stack = await Promise.all(stackNumbers.map((number) => readPr(repository, number)));
  let expectedBase = { name: main, oid: commit.sha };
  for (const pr of stack) {
    assert(pr.baseRefName === expectedBase.name && pr.baseRefOid === expectedBase.oid, `PR #${pr.number} has a stale or incorrect stack base`);
    expectedBase = { name: pr.headRefName, oid: pr.headRefOid };
  }

  let candidate;
  if (candidateNumber !== "--stack-only") {
    candidate = await readPr(repository, candidateNumber);
    assert(candidate.baseRefName === main && candidate.baseRefOid === commit.sha, "Candidate must target current main");
    checkStatus(candidate, "audit");
    if (stack.length) {
      const compare = await github("api", `repos/${repository}/compare/${expectedBase.oid}...${candidate.headRefOid}`);
      assert(["ahead", "identical"].includes(compare.status), "Candidate does not contain the reviewed stack");
    }
  }
  const previews = await Promise.all([...stack, ...(candidate ? [candidate] : [])].map((pr) => checkPreview(repository, pr)));
  const report = { repository, branch: main, baseSha: commit.sha, branchProtected, candidate: candidate?.number ?? null, previews };
  await writeFile(output, JSON.stringify(report, null, 2) + "\n");
  console.log(`Verified ${previews.length} exact-head Vercel previews and ${previews.length * previewPaths.length} protected public responses against ${main} at ${commit.sha.slice(0, 7)}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
