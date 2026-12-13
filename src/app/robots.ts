import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/**
 * Allow every crawler, and name the major AI bots explicitly (ECC playbook §4).
 * A bare User-agent: * Allow: / is enough in theory; listing bots stops over-cautious
 * defaults some vendors ship with, and makes intent obvious in Search Console / Bing.
 */
const AI_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "cohere-ai",
  "meta-externalagent",
  "FacebookBot",
  "Diffbot",
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" })),
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
