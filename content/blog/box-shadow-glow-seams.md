---
title: Why a big CSS glow can show square seams, and the one-gradient fix
description: Very large blurred box-shadows can render in tiles, with straight edges through the light. A single radial gradient avoids it.
date: 2026-12-22
topic: Craft
image: /blog/glow-seams.webp
---

The bottom of our home page has a lit horizon: a very large dark circle with blue light behind its edge. We built it with stacked box shadows. It looked right in our screenshots. On a scaled laptop, there were faint straight lines running through the glow.

## What it looks like

<figure>
<img src="/blog/glow-seams.webp" alt="Two blue arcs. The upper glow is broken into rectangular blocks with straight edges. The lower glow is smooth." width="1600" height="942">
<figcaption>Top: box shadows. Bottom: one gradient. Brightness raised 3.5 times so the blocks are easy to see.</figcaption>
</figure>

This was the code:

```css
.horizon {
  width: 2300px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #04070d;
  box-shadow:
    0 -2px 5px #e2f3ff,
    0 -7px 22px #57aeff,
    0 -22px 70px #1552f0,
    0 -60px 150px rgb(14 50 214 / .75);
}
```

## When it happens

We rendered the same page in Chromium at four pixel densities and looked for straight lines in the pixels.

| Pixel density | Straight seams |
| --- | --- |
| 1 | None we could see |
| 1.25 | Yes, at 254 and 508 pixels |
| 1.5 | Yes, at the same places |
| 2 | Yes, at 254, 508 and 762 pixels |

The gaps are always 254 device pixels. That is close to 256, a common tile size in graphics code. Our guess is that the browser blurs very large shadows in tiles and the tiles do not quite agree. We have not traced it in Chromium's source, and we only tested the headless, software-rendered version. Your browser may behave differently.

Whatever the cause, it hides well. It does not show at a density of 1, and it is faint enough to miss in a quick look.

## The fix: draw the light, do not blur it

A glow is a colour that fades with distance. A gradient does exactly that, and there is nothing to blur:

```css
.horizon {
  --halo: 210px;
  --rim: calc(100% - var(--halo));
  width: calc(2300px + 2 * var(--halo));
  aspect-ratio: 1;
  background: radial-gradient(circle closest-side,
    #04070d calc(var(--rim) - 110px),
    #0f3474 calc(var(--rim) - 1px),
    #d9efff var(--rim),
    #4a9cfb calc(var(--rim) + 7px),
    #1c5cea calc(var(--rim) + 17px),
    rgb(15 54 216 / .44) calc(var(--rim) + 62px),
    rgb(14 50 214 / 0) 100%);
}
```

`--rim` marks the edge of the planet. Everything before it is the dark body, and everything after it is light. The element is larger than the circle so the glow has room to finish.

## Three details

**Fade to the same colour, not to nothing.** End on `rgb(14 50 214 / 0)`. The browser then fades one blue out rather than passing through another colour.

**Step the stops unevenly.** Real light drops quickly and then trails off. Put most of your stops in the first 20 pixels.

**Add a little grain.** Smooth dark gradients can show bands. A faint [noise tile](/blog/css-paper-grain) on top breaks them up.

## Are box shadows bad?

No. For a card or a menu, a normal shadow is the right tool. Think again when the element is wider than the screen and the blur is over about 100px.

And check at more than one pixel density. In Playwright that is one option:

```js
const context = await browser.newContext({ deviceScaleFactor: 1.25 });
```
