import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = "skills/design-skill";
const repo = "https://github.com/sumitttt4/Glyph-Skill/blob/main";
const refs = (await readdir(path.join(root, base, "references")))
  .filter((x) => x.endsWith(".md"))
  .sort();
const assets = (await readdir(path.join(root, base, "assets")))
  .filter((x) => x.endsWith(".css"))
  .sort();
const scripts = (await readdir(path.join(root, base, "scripts")))
  .filter((x) => x.endsWith(".mjs"))
  .sort();
const names = [
  `${base}/SKILL.md`,
  ...refs.map((x) => `${base}/references/${x}`),
  ...assets.map((x) => `${base}/assets/${x}`),
  ...scripts.map((x) => `${base}/scripts/${x}`),
  `${base}/THIRD_PARTY_NOTICES.md`,
];
const files = await Promise.all(
  names.map(async (name) => ({
    name,
    text: await readFile(path.join(root, name), "utf8"),
  })),
);

// Library: one docs page per skill file, grouped for navigation.
// Files missing from `groups` still get a page under "More references".
const groups = [
  ["Start here", ["SKILL.md"]],
  [
    "Direction & composition",
    [
      "category-playbook.md",
      "style-directions.md",
      "landing-composition.md",
      "landing-page-research.md",
      "direction-composition-assets.md",
      "layout-rules.md",
    ],
  ],
  [
    "Visual craft",
    [
      "visual-craft.md",
      "starter-kit.md",
      "glaze-ui.md",
      "typography-rules.md",
      "core-color-rules.md",
      "design-tokens.md",
      "iconography-imagery.md",
      "background-rules.md",
    ],
  ],
  [
    "Product UI",
    [
      "product-ui.md",
      "ai-interfaces.md",
      "forms.md",
      "data-visualization.md",
      "component-rules.md",
      "ux-writing.md",
    ],
  ],
  [
    "Build & behavior",
    [
      "implementation.md",
      "framework-rules.md",
      "motion-rules.md",
      "svg-animations.md",
      "responsive-rules.md",
      "accessibility-rules.md",
      "performance.md",
    ],
  ],
  [
    "Quality",
    ["redesign.md", "anti-slop-rules.md", "verification.md", "audit-rubric.md", "check-ui.mjs"],
  ],
  ["CSS kits", ["starter.css", "product.css"]],
];
const descriptions = {
  "SKILL.md": "The entry point: workflow, instruction roles, what to load when and the four request modes.",
  "starter.css": "Landing-page kit: tokens, header, hero, frames, bento, pricing, FAQ, footer and twelve direction presets.",
  "product.css": "Product kit: app shell, forms, tables, badges, alerts, tabs, dialogs, toasts, density modes and dark tokens.",
  "check-ui.mjs": "The checker: scans source for generated-look tells and measures contrast, overflow, focus and names on the rendered page.",
  "THIRD_PARTY_NOTICES.md": "Attribution and licences for adapted guidance and referenced libraries.",
};
const slugFor = (file) =>
  file === "SKILL.md"
    ? "entry-point"
    : file.replace(/\.md$/, "").replace(/\.css$/, "-css").replace(/\.mjs$/, "");
const headingId = (text) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
function linkFor(href, from) {
  if (/^[a-z]+:|^#/.test(href)) return href;
  const [target, hash] = href.split("#");
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(from), target));
  const file = path.posix.basename(resolved);
  const known = files.some((f) => f.name === resolved) && !file.startsWith("THIRD_PARTY");
  if (known) return `/docs/library/${slugFor(file)}${hash ? "#" + hash : ""}`;
  return `${repo}/${resolved}`;
}
function render(file) {
  const ids = new Map();
  const outline = [];
  const marked = new Marked({ gfm: true });
  marked.use({
    walkTokens(token) {
      if (token.type === "link") token.href = linkFor(token.href, file.name);
    },
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        if (depth === 1) return "";
        let id = headingId(text) || "section";
        const n = ids.get(id) || 0;
        ids.set(id, n + 1);
        if (n) id += "-" + n;
        outline.push({ id, depth, label: text.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&") });
        return `<h${depth} id="${id}"><a href="#${id}">${text}<span aria-hidden="true">#</span></a></h${depth}>\n`;
      },
    },
  });
  const isCss = file.name.endsWith(".css");
  const isScript = file.name.endsWith(".mjs");
  const kit = path.posix.basename(file.name);
  const source = isCss
    ? `## How to use\n\n${
        kit === "product.css"
          ? "Load after `starter.css` for apps, dashboards, admin and settings screens. It reuses the same `--g-*` tokens, so direction presets still apply, and adds status tokens, density modes and dark tokens. Class reference and markup: [starter kit](../references/starter-kit.md#product-kit); guidance: [product UI](../references/product-ui.md)."
          : "Copy into the project, wrap the page in `class=\"g\"` and optionally set `data-direction` to one of the twelve presets. Class reference and markup: [starter kit](../references/starter-kit.md); recipes: [style directions](../references/style-directions.md)."
      }\n\n## Source\n\n\`\`\`css\n${file.text}\n\`\`\``
    : isScript
      ? `## How to use\n\nRun it from your project root. Options, rules and limits: [verification](../references/verification.md).\n\n\`\`\`bash\nnode <skill>/scripts/${kit} src/ http://localhost:3000 --shots .design-check\n\`\`\`\n\n## Source\n\n\`\`\`js\n${file.text}\n\`\`\``
      : file.text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
  const html = marked
    .parse(source)
    .replace(/<table>/g, '<div class="doc-table-wrap" tabindex="0" role="region" aria-label="Table"><table>')
    .replace(/<\/table>/g, "</table></div>");
  const h2 = outline.filter((x) => x.depth === 2);
  const sections = (h2.length >= 2 ? h2 : outline.filter((x) => x.depth <= 3)).map((x) => [x.id, x.label]);
  return { html, sections };
}
const library = [];
const nav = [];
for (const [group, list] of [...groups, ["More references", []]]) {
  const members =
    group === "More references"
      ? files.filter(
          (f) =>
            !groups.some(([, l]) => l.includes(path.posix.basename(f.name))) &&
            !f.name.endsWith("THIRD_PARTY_NOTICES.md"),
        )
      : list.map((n) => files.find((f) => path.posix.basename(f.name) === n)).filter(Boolean);
  for (const file of members) {
    const basename = path.posix.basename(file.name);
    const slug = slugFor(basename);
    const title = /\.(css|mjs)$/.test(file.name)
      ? basename
      : basename === "SKILL.md"
        ? "SKILL.md"
        : (file.text.match(/^# (.+)$/m)?.[1] ?? basename);
    const intro = file.text
      .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
      .split(/\r?\n\r?\n/)
      .find((p) => p.trim() && !p.startsWith("#"));
    const description =
      descriptions[basename] ??
      (intro ?? "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[*`]/g, "")
        .split(/(?<=\.)\s/)[0];
    const { html, sections } = render(file);
    const entry = { slug: `library/${slug}`, title, group, description, file: file.name, sections };
    nav.push(entry);
    library.push({ ...entry, html });
  }
}
// What each kind of task makes an assistant read, taken from the routing table
// in SKILL.md. Tokens are estimated at four characters each.
const tokens = (file) => Math.round(file.text.length / 4);
const byName = (n) => files.find((f) => path.posix.basename(f.name) === n);
const entryFile = byName("SKILL.md");
const always = ["anti-slop-rules.md", "verification.md"].map(byName);
const routeTable = entryFile.text.split("## Route the task")[1].split("\n## ")[0];
const routes = routeTable
  .split("\n")
  .filter((l) => l.startsWith("| ") && !/^\| (Task|---)/.test(l))
  .map((l) => {
    const [, task, first] = l.split(/(?<!\\)\|/).map((c) => c.trim());
    const read = [...first.matchAll(/\[([^\]]+)\]\(references\/([\w-]+\.md)\)/g)].map((m) => ({
      label: m[1],
      href: `/docs/library/${slugFor(m[2])}`,
      file: m[2],
    }));
    const missing = read.filter((r) => !byName(r.file));
    if (!read.length || missing.length) throw new Error(`SKILL.md route "${task}" has no readable references`);
    return { task, read, tokens: [entryFile, ...always, ...read.map((r) => byName(r.file))].reduce((n, f) => n + tokens(f), 0) };
  });
const allTokens = [entryFile, ...files.filter((f) => f.name.includes("/references/"))].reduce((n, f) => n + tokens(f), 0);
await mkdir(path.join(root, "app/generated"), { recursive: true });
await writeFile(
  path.join(root, "app/generated/routes.json"),
  JSON.stringify({ entry: tokens(entryFile), all: allTokens, routes }, null, 2) + "\n",
);
await writeFile(
  path.join(root, "app/generated/skill-files.json"),
  JSON.stringify(files, null, 2) + "\n",
);
await writeFile(
  path.join(root, "app/generated/library-nav.json"),
  JSON.stringify(nav, null, 2) + "\n",
);
await writeFile(
  path.join(root, "app/generated/library.json"),
  JSON.stringify(library) + "\n",
);
console.log(
  `Prepared ${files.length} source files and ${library.length} library pages for the docs.`,
);
