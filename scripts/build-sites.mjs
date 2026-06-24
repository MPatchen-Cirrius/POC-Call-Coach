import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, "dist");

const staticFiles = [
  ["index.html", "text/html; charset=utf-8"],
  ["styles.css", "text/css; charset=utf-8"],
  ["src/app.mjs", "text/javascript; charset=utf-8"],
  ["src/data.mjs", "text/javascript; charset=utf-8"],
];

await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, "server"), { recursive: true });
await mkdir(join(dist, ".openai"), { recursive: true });

const assets = Object.fromEntries(
  await Promise.all(
    staticFiles.map(async ([path, contentType]) => {
      const content = await readFile(join(root, path), "utf8");
      return [`/${path}`, { contentType, content }];
    }),
  ),
);

const worker = `const assets = ${JSON.stringify(assets)};

function responseFor(pathname) {
  const normalized = pathname === "/" ? "/index.html" : pathname;
  const asset = assets[normalized];

  if (!asset) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(asset.content, {
    headers: {
      "content-type": asset.contentType,
      "cache-control": "public, max-age=60",
    },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    return responseFor(url.pathname);
  },
};
`;

await writeFile(join(dist, "server", "index.js"), worker);
await writeFile(
  join(dist, ".openai", "hosting.json"),
  await readFile(join(root, ".openai", "hosting.json"), "utf8"),
);
