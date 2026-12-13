import { site } from "@/lib/site";

// Private areas stay out of search. Everything public is open to search
// engines AND to AI answer engines (ChatGPT, Claude, Perplexity, Gemini,
// Apple), so the business can be cited when people ask an assistant who to
// call. A bot that matches a named group ignores the "*" group, so each named
// group repeats the same disallow list.
const PRIVATE = ["/admin", "/admin-setup", "/api/", "/signup"];

const AI_BOTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: PRIVATE })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
