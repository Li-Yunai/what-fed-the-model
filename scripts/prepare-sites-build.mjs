import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const serverPath = join("dist", "server", "index.js");
const hostingPath = join("dist", ".openai", "hosting.json");

mkdirSync(dirname(serverPath), { recursive: true });
mkdirSync(dirname(hostingPath), { recursive: true });

copyFileSync(join(".openai", "hosting.json"), hostingPath);

// Minimal Cloudflare-style worker entrypoint for Sites. Vite still owns the static assets.
writeFileSync(
  serverPath,
  `export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;

    const url = new URL(request.url);
    url.pathname = "/index.html";
    return env.ASSETS.fetch(new Request(url, request));
  }
};
`,
);
