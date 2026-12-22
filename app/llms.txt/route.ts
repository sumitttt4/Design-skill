import { posts } from "../blog/posts";
import { groupId, libraryGroups, libraryPages } from "../docs/navigation";

export const dynamic = "force-static";

const site = "https://designskill.site";
const raw = "https://raw.githubusercontent.com/sumitttt4/Design-skill/main/";

export function GET() {
  const refCount = libraryPages.filter((p) => p.file.includes("/references/")).length;
  const lines = [
    "# Design Skill",
    "",
    "> Open-source frontend design skill for AI coding assistants (https://designskill.site). One SKILL.md entry point routes each task to a few focused Markdown guides on direction, composition, real content, working states, redesign and accessibility, and a zero-dependency script checks the source and the rendered page.",
    "",
    "## Quick facts",
    "",
    "- Author: Sumit Sharma (https://sumit-pfp.vercel.app/, @sumitthq)",
    "- License: MIT (free, open source, zero API keys or background services)",
    "- Repository: https://github.com/sumitttt4/Design-skill",
    `- Bundle size: 1 entry point (SKILL.md), ${refCount} focused references, 2 CSS starter kits (13 style directions), 1 checker script`,
    "- Install command: `npx skills add sumitttt4/Design-skill` (skill name: `design-skill`)",
    "- Checker: `node <skill>/scripts/check-ui.mjs <source paths> <page URLs>`; source scan always, rendered checks when the project has Playwright",
    "- Request modes: `/design-skill design`, `/design-skill audit`, `/design-skill vibe`, `/design-skill prompt`",
    "- Sister component library: Glaze UI (https://glazeui.xyz) with ~65 UI components, ~26 AI and voice components, ~65 animated icons and ~12 blocks in four finishes (Normal, Glass, Frost, Aurora)",
    "- Glaze UI install: `npx shadcn@latest add sumitttt4/glazeui/glaze#main`",
    "",
    "## Core workflow",
    "",
    "1. Understand and choose: inspect existing UI, lock the neutral ramp and one accent hue, and reject unrequested purple-blue AI gradients or rainbow badges.",
    "2. Compose and express: write real copy first, resolve hierarchy, density, typography, lightweight SVG diagrams and surface finish.",
    "3. Build and interact: use the real stack (or pair with Glaze UI when no library exists), implement loading/empty/error/focus states, add purposeful motion.",
    "4. Verify and revise: run the checker, fix failures, then inspect real desktop and 320px mobile renders, keyboard order, WCAG AA contrast and reduced motion.",
    "",
    ...libraryGroups.flatMap((group) => [
      `## ${group}`,
      "",
      ...libraryPages
        .filter((p) => p.group === group)
        .map((p) => `- [${p.title}](${raw}${p.file}): ${p.description} Docs: ${site}/docs/${p.slug}`),
      "",
    ]),
    "## Blog",
    "",
    ...posts.map((p) => `- [${p.title}](${site}/blog/${p.slug}): ${p.description}`),
    "",
    "## Ecosystem and optional links",
    "",
    `- [Skill library index](${site}/docs/library#${groupId(libraryGroups[0])}): every skill file rendered as searchable documentation`,
    `- [Live examples](${site}/#examples): Low Tide (film festival), Sitenote (invoicing app), Spoke Workshop (job board), four earlier pages and 13 starter directions`,
    "- [Glaze UI](https://glazeui.xyz): free Apache-2.0 React + shadcn/ui component registry from the same author",
    "- [Glaze UI llms.txt](https://glazeui.xyz/llms.txt): machine-readable index of every Glaze UI component and install command",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
