import type { APIRoute } from "astro";

import { absoluteUrl, SITE_ORIGIN, SITE_TAGLINE } from "../lib/seo";

// https://llmstxt.org: a plain index that tells AI agents which domain and links are official.
export const GET: APIRoute = () => {
  const body = `# Solvinn Code

> ${SITE_TAGLINE}. Solvinn Code is free and MIT-licensed. It runs Claude Code, Codex, Grok Build, OpenCode, Antigravity, and other coding agents from one desktop, web, and mobile app.

The only official website is ${SITE_ORIGIN}. Official builds come from ${absoluteUrl("/download")}.

## Official links

- [Documentation](${absoluteUrl("/docs")}): the user guide; its own index for agents is ${absoluteUrl("/docs/llms.txt")}
- [Download Solvinn Code](${absoluteUrl("/download")}): macOS, Windows, and Linux installers

## Policies

- [Security policy](${absoluteUrl("/security-policy")})
- [Privacy policy](${absoluteUrl("/privacy-policy")})
- [Terms of service](${absoluteUrl("/terms-of-service")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
