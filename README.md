<a href="https://designskill.site/video/design-skill-launch.mp4"><img src=".github/media/launch-video.webp" alt="The launch video: install Design Skill, ask for a page, see three sample sites and thirteen directions, watch the checker find eight failures, then gold sand fills the name" width="100%"></a>

<p align="center">
  <b>Real interface craft for coding agents.</b><br>
  <a href="https://designskill.site/video/design-skill-launch.mp4">Watch the launch video with sound (36 seconds)</a> ·
  <a href="https://designskill.site">Website</a> ·
  <a href="https://designskill.site/docs">Docs</a> ·
  <a href="https://designskill.site/examples/directions">13 directions</a> ·
  <a href="https://designskill.site/blog">Blog</a>
</p>

# Design Skill

Coding agents can build a working page in minutes, and most of those pages look the same. Design Skill gives your agent what a designer brings: a point of view, 33 focused guides, and a checker that opens the finished page and measures it.

It is free, open source, and needs no API key or account.

## Install

```bash
npx skills add sumitttt4/Design-skill
```

Run it in your project folder. The installer finds the agents on your computer; accept its list or pick your own. Then start a new chat and say what you want:

| Agent | Type this, then describe the job |
| --- | --- |
| Claude Code, Cursor, Antigravity | `/design-skill` |
| Codex | `$design-skill` |
| Windsurf | `@design-skill` |
| Anything else | "Use Design Skill to…" |

Prefer not to use the terminal? Paste this into your agent:

```text
Install Design Skill in this project by running: npx skills add sumitttt4/Design-skill. Then open its SKILL.md, tell me in two sentences what it can do, and ask me what I want to design first.
```

Not showing up? See the [installation guide](https://designskill.site/docs/installation).

<details>
<summary>Other ways to install</summary>

From a local checkout:

```bash
npx skills add /absolute/path/to/Design-skill
```

By hand: copy the whole `skills/design-skill/` folder into your agent's skills location. Keep `SKILL.md`, `references/`, `assets/`, `scripts/`, `LICENSE` and the notices together, then ask the agent to load Design Skill and open one reference to confirm it can read them.

The project used to be called Glyph. If you installed it under that name, see [MIGRATION.md](MIGRATION.md).

</details>

## Use it

Describe the job in plain words, or start with one of these:

| Ask for | You get |
| --- | --- |
| `/design-skill design` | Design decisions and a layout ready to build |
| `/design-skill audit` | Problems found in your current UI, each with a fix |
| `/design-skill vibe` | A complete prompt for building the page |
| `/design-skill prompt` | Reusable instructions from decisions you approved |

The second word tells the skill which kind of help you want. Plain words work just as well.

A good brief names the user, the main task and what must stay:

> Use Design Skill to build an operations dashboard for dispatchers. The main task is spotting the next delivery that needs attention. Keep our existing brand, use the queue data I gave you, and check keyboard and mobile.

## What it builds

![Three pages built with the skill: a beach film festival, an invoicing app for tradespeople and a bike workshop dashboard](.github/media/built-with-it.webp)

Three briefs, three different looks. Open them and press things: [Low Tide](https://designskill.site/examples/low-tide), [Sitenote](https://designskill.site/examples/sitenote) and [Spoke Workshop](https://designskill.site/examples/spoke). The brands are samples. [How we tested it, including what went wrong](https://designskill.site/blog/we-audited-our-own-design-skill).

## What is inside

![33 guides in five layers: brief, direction, type, components and checks](.github/media/layers.webp)

[`SKILL.md`](skills/design-skill/SKILL.md) is the single entry point. It sends each task to one to four guides, so the agent reads only what the job needs.

| Layer | Covers |
| --- | --- |
| **Brief** | Product category, landing page research, `DESIGN.md` for your existing brand |
| **Direction** | 13 style directions, composition, layout, backgrounds, materials and light |
| **Type** | Typography, colour, tokens and dark mode, icons, logos, imagery |
| **Components** | Apps, dashboards, tables, forms, charts, AI and chat interfaces, UX writing |
| **Checks** | Motion, responsive, accessibility, performance, verification and a scored audit |

Two plain CSS kits come with it: `starter.css` for landing pages and `product.css` for app screens, forms, tables and dark mode. [Read every guide online](https://designskill.site/docs/library).

### 13 directions, or your own brand first

[![Thirteen style directions, from Dark technical to Clean product](.github/media/directions.webp)](https://designskill.site/examples/directions)

If your project already has fonts and colours, the skill keeps them. A direction is only for when there is nothing to start from. [Open all thirteen](https://designskill.site/examples/directions).

### A checker that opens the page

![The checker marks eight failures on a demo page, including contrast, missing focus and gradient text](.github/media/checker.webp)

```bash
node skills/design-skill/scripts/check-ui.mjs src http://localhost:3000
```

It has no dependencies. It scans your source for generated-page habits such as purple-blue gradients, dead links and stock phrases. If your project has Playwright, it also opens each page on phone and desktop, in light and dark, and measures contrast, overflow, clipped text, target size and keyboard focus.

It exits with 1 when something fails, so it can run in CI. Allow a deliberate exception with a `design-skill-ignore <rule>` comment.

## What it does not do

A clean check means the page has none of the faults the checker can measure. It does not mean the page has taste. The guides mark what is a requirement, what is a pattern to adapt and what is only an opinion, so your agent can tell them apart. We have not yet run a blind comparison against other skills, so we do not claim to beat them.

## Good to know

- **React components:** [Glaze UI](https://glazeui.xyz) is our free shadcn/ui registry, and the skill knows how to use it: `npx shadcn@latest add sumitttt4/glazeui/glaze#main`
- **Contributing:** [CONTRIBUTING.md](CONTRIBUTING.md) covers changing a guide and running the website.
- **License:** [MIT](LICENSE). Adapted work, including Emil Kowalski's guidance, is credited in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Made by [Sumit Sharma](https://sumit-pfp.vercel.app/) · [X](https://x.com/sumitthq). If it helped, a star helps other people find it.
