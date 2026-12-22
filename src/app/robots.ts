import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

// Search engines and the crawlers behind AI answer engines. Listed by name so the intent is explicit: this is a
// portfolio, and being found and quoted correctly is the point. Only the chat API is off limits.
const SEARCH_AND_AI_BOTS = [
  "Googlebot", "Google-Extended", "Bingbot", "DuckDuckBot", "DuckAssistBot", "Applebot", "Applebot-Extended",
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User", "MistralAI-User", "Meta-ExternalAgent", "Amazonbot", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }, ...SEARCH_AND_AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" }))],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
