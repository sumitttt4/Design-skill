// Social cards. public/og.jpg is the site's own footer, with the name full of sand, so run
// `npm run build:cloudflare` first. Each blog post gets a card from scripts/og/card.html.
//   node scripts/generate-og.mjs         every card
//   node scripts/generate-og.mjs --home  only public/og.jpg
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { mkdir, readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");
const root = fileURLToPath(new URL("..", import.meta.url));
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
// Module scripts can't load from file://, so serve the repo locally.
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  // Repository files first, then the built site.
  for (const file of [path, join("out", path), join("out", path, "index.html")]) {
    try {
      const body = await readFile(join(root, file));
      res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
      return res.end(body);
    } catch {}
  }
  res.writeHead(404).end();
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const { port } = server.address();
const posts = JSON.parse(await readFile(join(root, "app/generated/blog.json"), "utf8"));
const homeOnly = process.argv.includes("--home");
const cards = homeOnly ? [] : posts.map((p) => [`public/blog/og/${p.slug}.png`, `?title=${encodeURIComponent(p.title)}`]);
await mkdir(join(root, "public/blog/og"), { recursive: true });
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });

// Reduced motion makes the footer fill at once, so the sand is complete.
const home = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce", colorScheme: "light" });
home.on("pageerror", (e) => console.error(e));
await home.addInitScript(() => localStorage.setItem("ds-snow", "off"));
await home.goto(`http://127.0.0.1:${port}/`);
await home.addStyleTag({
  content: `
    html, body { overflow: hidden !important; }
    #og { position: fixed; inset: 0; z-index: 999; overflow: hidden; background: var(--grain), var(--l-bg); color: var(--l-fg); text-align: center; }
    #og .l-band { inset: 0 0 auto; height: 200px; }
    #og .site-footer { position: absolute; inset: 176px 0 auto; display: block; width: auto; max-width: none; min-height: 0; margin: 0; padding: 0; border: 0; background: none; }
    #og .footer-sand { margin: 0; padding: 34px 0; }
    body:has(.paper) #og .site-footer .footer-word { font-size: 182px; filter: drop-shadow(0 2px 0.8px var(--l-press-hi)) drop-shadow(0 -2px 1.2px var(--l-press-lo)); }
    #og > p { position: absolute; inset: 438px 0 auto; margin: 0; font-size: 40px; font-weight: 430; letter-spacing: -0.035em; }
    #og > p + p { top: 548px; color: var(--l-muted); font-size: 24px; letter-spacing: -0.01em; }`,
});
await home.evaluate(() => {
  const card = document.createElement("div");
  card.id = "og";
  const footer = document.createElement("div");
  footer.className = "site-footer";
  const parent = document.querySelector(".site-footer").parentNode;
  footer.append(document.querySelector(".footer-sand"));
  card.append(document.querySelector(".l-band").cloneNode(true), footer);
  for (const line of ["Real interface craft for coding agents.", "designskill.site"])
    card.append(Object.assign(document.createElement("p"), { textContent: line }));
  parent.append(card);
});
await home.waitForTimeout(1500); // the footer redraws the sand at its new size
await home.screenshot({ path: join(root, "public/og.jpg"), type: "jpeg", quality: 92 });
console.log("wrote public/og.jpg");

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
