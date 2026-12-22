---
title: How to stop AI coding agents making generic UI
description: Why every AI-built page looks the same, and six things to put in your prompt or project so the next one does not.
date: 2026-12-22
topic: Guide
---

Ask three coding agents for a landing page and you will probably get the same one three times. A small pill, a centred headline, two buttons, a framed screenshot, three cards with icons. The colours change. The page does not.

It happens because the agent has nothing else to go on. "Make a modern landing page for my app" describes thousands of pages, so you get the average of them. The fix is to give it facts, a structure and a way to see its own work.

## 1. Give it facts, not adjectives

"Clean, modern, premium" tells an agent nothing. Write down what only your product has:

- one real piece of output, such as an actual report, message or order
- one number you can prove
- who opens this page, and what they were doing a minute earlier
- the one thing they should do next

Compare these two requests:

```text
Build a modern landing page for my invoicing app.
```

```text
Build a landing page for an invoicing app used by freelance builders.
They read it on a phone, between jobs. Show a real invoice: 3 items,
£840, sent from a van at 18:10, paid at 18:42. The main action is
"Send your first invoice". No logos or reviews, we have none yet.
```

The second one can only be about one product. The layout starts to follow from it.

## 2. Choose the layout before the colours

Most advice about generic AI design is about purple gradients. Banning purple helps, but the same page in green is still the same page.

Ask for the structure first. A bakery can start with a tall photograph and opening hours. A developer tool can put working code beside the headline. A festival can fill the screen with type. A clinic can put bookable times on the first screen. We keep [thirteen of these layouts](/examples/directions) so an agent has something to choose from.

A quick test: if you could swap the colours of two of your pages and nobody would notice, you only changed the paint.

## 3. Name what is not allowed

A short list works better than a long one. Ours, in order of how often we see them:

- purple and blue mixed in gradients and glows
- gradient text
- sparkle icons
- words like "unlock", "seamless" and "supercharge"
- three equal icon cards
- invented reviews, logos and user counts

Expect the next habit to appear when you ban the first. Cream backgrounds with a serif headline and a terracotta accent are now just as common. Any of these is fine if you have a reason for it.

## 4. Design for the laptop your visitor has

Agents often check their work in a tall window. A common laptop shows about 780 pixels of page once the browser takes its share. If your headline is 72px and there is 140px of space above it, the button is off the screen.

Ask for this directly: "At 1440 by 780, the headline, the main action and the top of the product must be visible without scrolling."

## 5. Make it look at the result

A page that compiles is not a page that works. The agent should open it, take screenshots at desktop and phone width, in light and dark, and fix what it sees.

Some of this can be measured: contrast, text cut off, buttons with no focus state, fifteen text sizes on one page. Our [checker](/docs/library/check-ui) does that part. It cannot tell you whether the page is boring. You still have to look.

## 6. Write down what you decided

You asked for smaller headings on Monday. On Thursday, in a new session, they are big again and the font is different. The agent did not ignore you. It never knew.

Keep a short `DESIGN.md` in the project with the fonts, the colours and the things you turned down. [Here is how we write ours](/blog/design-md-keep-your-fonts).

## A prompt you can copy

```text
Before you write code:
1. Read DESIGN.md if it exists, then the current UI.
2. Tell me the visitor, the one action, and what only this product can show.
3. Name a layout and why it suits this product. Name one you rejected.
Then build it with real copy. No invented proof.
Check it at 1440x780 and 390x844, in light and dark.
Show me the screenshots and list what you could not check.
```

That works in any agent, with nothing installed. If you would rather not paste it each time, [Design Skill](/docs/installation) puts the same steps in a form your agent loads by itself.
