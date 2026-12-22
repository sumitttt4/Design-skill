---
title: "DESIGN.md: how to stop your agent changing the font"
description: Agents forget your design decisions between sessions. A one-page DESIGN.md keeps the fonts, the colours and the things you already said no to.
date: 2026-12-22
topic: Guide
---

You settle on a font. You ask for smaller headings. You reject the dark hero. A week later a new session gives you a different font, big headings and a dark hero.

Your decisions were in a chat, and that chat is gone. The code holds the result but not the reason, so the next agent sees a font and not a choice.

`DESIGN.md` is a plain file in your project that keeps those choices.

## What it is

It is an [open format published by Google Labs](https://github.com/google-labs-code/design.md), still marked alpha. The top part holds exact values that tools can read. Below it is ordinary writing that explains how to use them.

```markdown
---
version: alpha
name: Crumb & Co.
colors:
  ground: "#f4ede2"
  ink: "#2b1e17"
  accent: "#a9482a"
typography:
  display:
    fontFamily: Fraunces
    fontSize: 60px
    fontWeight: 420
  body:
    fontFamily: Figtree
    fontSize: 16px
rounded:
  md: 24px
---

## Overview
A bakery page that leads with the bread and the opening hours.

## Colors
Accent is for the order button and links. Nothing else.

## Typography
Fraunces for headings only.

## Do's and Don'ts
- Owner asked for smaller headings on laptops (12 May). Stay under 60px.
- Owner rejected a dark hero. Keep the page light.
- Never use stock bread.
```

Crumb & Co. is made up, but the shape is real. The format also has sections for layout, elevation, shapes, motion, voice and components. Leave out what you do not need.

## The last section does the most

Colours and fonts can be recovered from the code. "We tried a dark hero and hated it" cannot. Without a note, a new session will suggest it again, because it is a reasonable idea.

Write three things there:

- what you asked for, with the date
- what you turned down
- what must never appear

## Write it from the page, not from memory

If you already have a site, ask your agent to do it this way:

```text
Write a DESIGN.md for this project in the google-labs-code/design.md
format. Use only the fonts, colours, radii and spacing the pages really
use. If you find several values for one role, list them and ask me which
to keep. Under one page. Add a Do's and Don'ts section with what I have
told you so far.
```

You will probably find more than one grey and more text sizes than you expected. We found 20 on [our own landing page](/blog/we-audited-our-own-design-skill).

## Make sure it gets read

A file only helps if the agent opens it. Add one line to `CLAUDE.md`, `AGENTS.md` or your Cursor rules:

```text
Read DESIGN.md before changing any UI. Ask me before changing a font,
colour, logo or layout it records. When I agree, update it in the same
commit.
```

## Check that it is followed

Asking is not the same as checking. Our [checker](/docs/library/check-ui) reads the font names from `DESIGN.md` and compares them with what the browser is using:

```text
warn  font-drift  Font not in DESIGN.md: Georgia
```

It does this for fonts only. For colours and spacing you still have to look.

## When you do not need one

If you have a component library with real tokens, that is already your record. A second copy will drift from it. Keep a `DESIGN.md` for the reasons and the rejections, and point to the tokens for the values.
