---
title: "Design skills for Claude Code, Cursor and Codex: what they are and how to choose"
description: What a design skill is, where each agent looks for it, and five questions to ask before you install one.
date: 2026-12-22
topic: Guide
---

A design skill is a folder of instructions that a coding agent reads when it is about to build an interface. There is no plugin to run and usually nothing to configure. It is text, sometimes with a few scripts and stylesheets.

That makes skills easy to try and hard to compare. This is what we would want to know before installing one. We make one of them, so read the last section with that in mind.

## What is inside

At minimum, a `SKILL.md` file with a name and a description at the top:

```markdown
---
name: design-skill
description: Use when building or changing any user interface...
---

Read the existing UI before editing. Then choose a direction...
```

The agent keeps only the name and description in view. When your request matches, it opens the rest. Larger skills split their guidance into separate files, so asking for a form does not load advice about landing pages.

The format is an [open standard](https://agentskills.io), which is why the same folder can work in several agents.

## Where each agent looks

| Agent | In a project | For all your projects |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `.cursor/skills/` or `.agents/skills/` | Also reads `~/.claude/skills/` and `~/.codex/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |

These paths come from the [Cursor](https://cursor.com/docs/skills) and [Codex](https://developers.openai.com/codex/skills) documentation, as of December 2026. They have changed before, so check there if a skill does not show up.

You can copy the folder by hand, or use the installer:

```bash
npx skills add sumitttt4/Design-skill
```

## Rules file, skill or design system?

They do different jobs:

- **A rules file** (`CLAUDE.md`, `AGENTS.md`) is read every time. Keep it for facts about the project.
- **A skill** is read when it is relevant. It holds a method you want in every project.
- **A `DESIGN.md`** holds the decisions of one project: these fonts, these colours, this spacing.
- **A design system** is real components. If you have one, it should win over any skill.

## Five questions before you install

**Does it look at the page?** Some skills are only advice. Others open the result and check it. Advice shapes the first draft, but checking is what finds the cut-off label on a phone.

**Does it respect what you have?** Try it on an existing project. A good skill reads your components first. A poor one gives you its own favourite font.

**What does it cost to load?** Every word it reads takes room from your code. Open the files and count. Ours was too heavy, and [we cut it by almost half](/blog/we-audited-our-own-design-skill).

**What does it cover?** Many are written for landing pages. If you build settings screens, tables and forms, look for those.

**Can it show results?** Ask for the same prompt with and without the skill. Few publish this. We have not yet either.

## Try it properly

Do not judge from a showcase. Take one real screen from your own work and do this:

1. Ask for it with no skill. Save the screenshot.
2. Start a new session with the skill and the same words. Save that.
3. Look at both on your laptop and your phone, a day later.

If you cannot tell which is which, you do not need the skill.

## Where ours fits

[Design Skill](/docs) is free and MIT licensed. It is strongest when you want a page checked in a browser, or when you build product screens as well as landing pages. It is a poor fit if you have a mature design system, or want one fixed house style. In both cases a short `DESIGN.md` will do more for you.
