import { canonicalUrl } from "@/lib/site";

const privatePaths = ["/admin", "/admin-setup", "/api$", "/api/", "/signup", "/p/"];
const searchAndRetrieval = [
  "Googlebot", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot", "Applebot",
  "ChatGPT-User", "Claude-User", "Perplexity-User",
];
// Preserve the existing public access policy for model-use controls.
const modelUse = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"];

export default function robots() {
  return {
    rules: ["*", searchAndRetrieval, modelUse].map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: privatePaths,
    })),
    sitemap: canonicalUrl("/sitemap.xml"),
  };
}
