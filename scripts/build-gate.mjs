// Runs the skill's checker on the two fixture pages and saves what it said, for
// the landing page. Needs Playwright, so run it by hand after changing either the
// fixtures or the checker: node scripts/build-gate.mjs
// `npm run check:references` fails when the saved output is stale.
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const checker = "skills/design-skill/scripts/check-ui.mjs";
const pages = ["before", "after"];
const server = createServer(async (req, res) => {
  const file = path.join(root, "public", path.normalize(new URL(req.url, "http://x").pathname));
  try {
    res.setHeader("Content-Type", file.endsWith(".html") ? "text/html" : "application/octet-stream");
    res.end(await readFile(file));
  } catch {
    res.statusCode = req.url === "/favicon.ico" ? 204 : 404;
    res.end();
  }
}).listen(0);
await new Promise((r) => server.once("listening", r));
const origin = `http://localhost:${server.address().port}`;
const check = (name) =>
  new Promise((resolve, reject) =>
    execFile("node", [checker, `public/gate/${name}.html`, `${origin}/gate/${name}.html`, "--json"], { cwd: root }, (_, out, err) => {
      try {
        const r = JSON.parse(out);
        if (r.notes.some((n) => n.startsWith("SKIPPED"))) throw new Error(r.notes.join("\n"));
        resolve({ failures: r.failures, warnings: r.warnings, findings: r.findings.map(({ level, rule, message }) => ({ level, rule, message })) });
      } catch (e) {
        reject(new Error(err || e.message));
      }
    }),
  );
const [before, after] = await Promise.all(pages.map(check));
server.close();
const hash = createHash("sha256");
for (const f of [checker, ...pages.map((p) => `public/gate/${p}.html`)]) hash.update(await readFile(path.join(root, f)));
await writeFile(path.join(root, "app/generated/gate.json"), JSON.stringify({ source: hash.digest("hex"), before, after }, null, 2) + "\n");
console.log(`before: ${before.failures} failures, ${before.warnings} warnings. after: ${after.failures} failures, ${after.warnings} warnings.`);
