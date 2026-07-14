import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const serverPath = join("dist", "server", "index.js");
const hostingPath = join("dist", ".openai", "hosting.json");

mkdirSync(dirname(serverPath), { recursive: true });
mkdirSync(dirname(hostingPath), { recursive: true });

copyFileSync(join(".openai", "hosting.json"), hostingPath);

const html = readFileSync(join("dist", "index.html"), "utf8");
const assets = [];

function collectAssets(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      collectAssets(fullPath);
      continue;
    }

    const route = `/${relative("dist", fullPath).split(sep).join("/")}`;
    const contentType = route.endsWith(".css")
      ? "text/css; charset=utf-8"
      : route.endsWith(".js")
        ? "application/javascript; charset=utf-8"
        : "application/octet-stream";
    assets.push([route, readFileSync(fullPath, "utf8"), contentType]);
  }
}

collectAssets(join("dist", "assets"));

const assetEntries = assets
  .map(([route, body, contentType]) => `[${JSON.stringify(route)}, [${JSON.stringify(body)}, ${JSON.stringify(contentType)}]]`)
  .join(",\n  ");

// Minimal worker entrypoint for Sites. It embeds the Vite output so the public deploy is self-contained.
writeFileSync(
  serverPath,
  `const html = ${JSON.stringify(html)};
const assets = new Map([
  ${assetEntries}
]);

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const asset = assets.get(url.pathname);
    if (asset) {
      return new Response(asset[0], {
        headers: { "content-type": asset[1], "cache-control": "public, max-age=31536000, immutable" }
      });
    }

    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }
};
`,
);
