---
title: CSS paper grain that stays even at every zoom level
description: One line of SVG noise gives a page a paper texture. Shrinking the tile makes it patchy on scaled laptops. Here is the version that works.
date: 2026-12-22
topic: Craft
image: /blog/grain-map.webp
---

The background of this site has a fine paper grain. It is one CSS background, with no image file. The first version looked right on our screens and blotchy on a laptop set to 125% scaling. This is what went wrong and what we use now.

## The recipe

SVG has a noise generator built in, called `feTurbulence`. Put it in a small tile, turn it into faint black specks and repeat it:

```css
.paper {
  --grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320'%3E%3Cfilter id='g' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .16 0 0 0 -.062'/%3E%3C/filter%3E%3Crect width='320' height='320' filter='url(%23g)'/%3E%3C/svg%3E");
  background: var(--grain), #efeeea;
}
```

The parts that matter:

- `baseFrequency='.7'` sets how fine the grain is. Higher is finer.
- `stitchTiles='stitch'` makes the edges match, so you do not see a grid.
- The last row of the matrix sets the strength. `.16` is how dark a speck can get. `-.062` removes the faintest noise, so you see specks and not a grey film.

## The mistake: shrinking the tile

To make the grain finer, we drew a 320px tile and displayed it smaller with `background-size: 180px`. It looked good at 100% and at 200%.

At 125%, the browser has to resample the noise onto a pixel grid that does not line up. In some places the specks survive. In others they blur together. The result is soft patches that repeat across the page.

We measured it by splitting a screenshot into 16-pixel squares and recording the contrast inside each one:

<figure>
<img src="/blog/grain-map.webp" alt="Two contrast maps. The left one has bright blobs repeating in a grid. The right one is even." width="1288" height="384">
<figcaption>Grain contrast at 125% scaling. Left: tile shrunk to 180px, with weak patches showing as light areas. Right: tile at its own size.</figcaption>
</figure>

| At 125% scaling | Variation between squares |
| --- | --- |
| Tile shrunk to 180px | 14.2% |
| Tile at its own size | 3.8% |

At 100% and 150% the two were about the same, which is why it was easy to miss. The test ran in Chromium.

**The fix is to delete `background-size`.** Let the tile show at the size it was drawn. For finer grain, raise `baseFrequency`.

## Make it weaker than you think

Our first strength was three times higher. It looked like paper in a screenshot and like dirt on a real screen. We were told it was too heavy, and that was right.

You should notice the page first and the texture second. If someone mentions the grain before the headline, halve it.

## Dark mode

Black specks vanish on a dark ground, so use white ones and less of them. Change the first three rows of the matrix so each ends in `1`:

```text
0 0 0 0 1
0 0 0 0 1
0 0 0 0 1
.1 0 0 0 -.039
```

## Where to leave it out

- **On top of text.** It lowers contrast. Keep it on the ground.
- **On cards and buttons.** Grain everywhere stops meaning anything.
- **On a very large fixed layer that animates.** Repeating a small tile is cheap. Running the filter over the whole screen on every frame is not.

This recipe, and a few others for light and depth, are in the skill's [materials guide](/docs/library/background-rules).
