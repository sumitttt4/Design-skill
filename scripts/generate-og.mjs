// Render the social card from scripts/og/card.html: the headline over
// the landing page's horizon,
// plus one card per blog post. Run after `npm install`: node scripts/generate-og.mjs
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { mkdir, readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");
const root = fileURLToPath(new URL("..", import.meta.url));
const types = { ".html": "text/html", ".js": "text/javascript", ".woff2": "font/woff2" };
// Module scripts can't load from file://, so serve the repo locally.
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const { port } = server.address();
const posts = JSON.parse(await readFile(join(root, "app/generated/blog.json"), "utf8"));
const cards = [["public/og.png", ""], ...posts.map((p) => [`public/blog/og/${p.slug}.png`, `?title=${encodeURIComponent(p.title)}`])];
await mkdir(join(root, "public/blog/og"), { recursive: true });
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
page.on("pageerror", (e) => console.error(e));
for (const [file, query] of cards) {
  await page.goto(`http://127.0.0.1:${port}/scripts/og/card.html${query}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector("body[data-ready]");
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(root, file) });
  console.log("wrote", file);
}
await browser.close();
server.close();
