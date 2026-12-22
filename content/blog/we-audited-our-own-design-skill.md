---
title: "We audited our own design skill. Here is what was weak"
description: A page with 25 planted flaws, a word count and three trial builds showed what our skill did well and what it did not do at all.
date: 2026-12-22
topic: Audit
image: /blog/directions-after.webp
---

Design Skill tells coding agents how to build better interfaces. We had never measured whether it was any good. So we stopped adding to it and tested what was there.

The short version: it was good at finding defects, weak at judging size, and its "thirteen directions" were one page in thirteen colours.

## Test 1: 25 planted flaws

We made a bad page on purpose, with 25 separate faults, and ran the skill's checker on it.

| Kind of flaw | Planted | Found before | Found now |
| --- | --- | --- | --- |
| Contrast, focus, labels, overflow, dead links, stock phrases | 18 | 18 | 18 |
| Size and consistency | 7 | 0 | 7 |

It missed every question of size: a headline too tall for a laptop, fifteen text sizes, buttons of three heights side by side, mismatched corners, uneven section padding, a section three screens tall with six words in it, and fonts nobody had agreed to.

Those are the faults people actually complain about. "Too big" was the first thing our own redesign was told.

One caution. We wrote the test page and the new checks, so 25 out of 25 means they do what we intended. It does not mean they catch everything on your page.

## Test 2: does each direction look different?

The skill offers thirteen style directions, from editorial to brutalist. We rendered six of them at laptop size using the kit's own example.

<figure>
<img src="/blog/directions-before.webp" alt="Six pages with different colours and fonts. All have the same centred pill, headline, two buttons and framed window." width="1900" height="641">
<figcaption>Before. Every headline, button row and frame sat at the same height.</figcaption>
</figure>

A bakery, a jeweller and a children's app had the same page. We had written rules against that exact template and then shipped it as the starting point.

Now each direction has its own layout. The markup did not change, only the stylesheet:

<figure>
<img src="/blog/directions-after.webp" alt="Six different layouts: a table under a split headline, code beside copy, very large serif type, an arched picture on the left, a full-width picture, and a yellow block with a tilted card." width="1900" height="641">
<figcaption>After, with sample content. Striped areas mark where a photograph belongs.</figcaption>
</figure>

You can [open all thirteen](/examples/directions).

## Test 3: how much does an agent have to read?

For one landing page, the skill told the agent to read 8,991 words before starting. A lot of it repeated itself. Purple gradients came up 36 times in seven files.

The same task is now about 5,100 words. The four guides that matter most were rewritten to say things once. The longest table is now searched for one row rather than read from top to bottom.

## Test 4: is the result as good as our own site?

Then we used it. Three briefs, following the skill step by step: a voice invoicing app for electricians, a film festival on a beach, and a job board for a bike workshop. We kept the first attempts exactly as they came out.

<figure>
<img src="/blog/builds-before-after.webp" alt="Two rows of three pages. The top row is plain headings and text on white or black, and a short table. The bottom row has an invoice book with coloured copies, a festival page with the headline standing in water and films drawn on a tide curve, and a workshop screen showing which bike will be late and how to fix it." width="1520" height="1330">
<figcaption>Top: first attempts. Bottom: the same briefs after we changed the skill. All three products are invented.</figcaption>
</figure>

You can open the finished pages and use them: [Low Tide](/examples/low-tide), [Sitenote](/examples/sitenote) and [Spoke Workshop](/examples/spoke).

The first attempts passed every check and were not good enough. The first screens were fine. Below them, there was nothing to remember and nothing to use. The job board was a table above an empty half-screen.

Our own home page is better because it does things the skill never asked for. So we wrote those down:

- **Carry one idea through the page.** Take something from the subject's world and use it at least three times. For the invoicing app it is the duplicate book, with its white, yellow and pink copies. For the festival it is the tide.
- **Build three pieces, not one.** At least one of them should respond to the visitor.
- **Check the bottom half on its own.** It should still say whose page this is.
- **Finish the screen, not the table.** Show the problem, the reason and the fix together.

One caution here too. The same agent built both rounds and knew what the first had missed, so this shows what the new rules ask for. It does not prove that every agent will reach it.

## What we found by reading

Some problems do not need a test:

- **It disagreed with itself.** One guide said no fixed padding was required. Another said every section needs 120px.
- **It had nothing about logos**, favicons or social images.
- **It had no steps for a reference.** "Make it feel like this site" is one of the most common requests there is.
- **It had no steps for feedback**, and nowhere to record a decision. So a font could change between sessions without anyone asking.

Each of those now has a guide. The last one uses [`DESIGN.md`](/blog/design-md-keep-your-fonts).

## We failed our own check

With the new rules in place, we ran the checker on this website. The landing page used 20 different text sizes, including 11.5, 12.5, 13.5, 14.5 and 15.5. Nobody chose those. They built up one small fix at a time. The page now uses a single scale.

## What we still do not know

We have not shown that a page built with the skill is better than one built without it. That takes the same briefs, given to the same agent, with and without the skill, judged by someone who does not know which is which. We plan to do it and publish the result either way.

Until then, treat the skill as a careful method with a useful checker. The [checker's source](/docs/library/check-ui) is there to read, and [issues are welcome](https://github.com/sumitttt4/Design-skill/issues).
