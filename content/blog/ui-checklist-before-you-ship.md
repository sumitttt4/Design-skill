---
title: A 12-point UI check before you ship an AI-built page
description: Twelve things to look at before an AI-built page goes live, how to test each one, and which of them a script can do for you.
date: 2026-12-22
topic: Checklist
---

An AI-built page usually looks finished before it is. It compiles, it is tidy, and the button does nothing on a phone. This is the list we go through. It takes about fifteen minutes by hand, and a script can do seven of the twelve.

## First screen

**1. Can a stranger tell what it is?** Open it at 1440 by 780, roughly what a laptop shows. Without scrolling, you should see what it is, who it is for and the main button.

**2. Would it still be true for a competitor?** Swap the name in your head. If nothing on the first screen becomes wrong, it is not saying anything yet.

## Honesty

**3. Is every number, name and quote real?** Agents fill gaps with "10,000+ teams" and smiling reviewers. Delete what you cannot prove. Label samples as samples.

**4. Does every link go somewhere?** Look for `href="#"` and buttons with no action.

## Reading

**5. Is the contrast enough?** Normal text needs 4.5:1 against its background, and large text needs 3:1. Pale grey captions fail most often. Check both themes.

**6. How many text sizes are there?** More than about twelve on one page means nobody chose them.

**7. Do matching things match?** Buttons in one row should be the same height. Cards in one group should have the same corners. Sections should start with the same space.

## Phone and keyboard

**8. Does anything run off the side?** Test at 390px and 320px. Long words, tables and code blocks are the usual causes.

**9. Can you use it without a mouse?** Press Tab from the top. You should always see where you are, and be able to open and close everything.

**10. Do the controls have names?** A button with only an icon needs a label a screen reader can say.

## When things go wrong

**11. What does it look like empty, loading and broken?** Turn off the network and submit the form. Try a very long name. Try no data at all.

**12. Does it respect reduced motion?** Turn that setting on in your system. Nothing should slide, spin or fade in from below.

## Let a script do the dull part

Points 4 to 10 can be measured, at least in part. That is what our checker is for. It needs no packages of its own. If your project has Playwright, it also opens the page and measures it at laptop and phone size, in light and dark:

```bash
npx skills add sumitttt4/Design-skill
```

```bash
node .claude/skills/design-skill/scripts/check-ui.mjs src/ http://localhost:3000 --shots .design-check
```

Change the path if your agent keeps skills somewhere else. The output looks like this:

```text
fail  contrast         Contrast 3.65:1, needs 4.5:1: p "Built for speed..."
fail  focus-invisible  No visible change on keyboard focus: button "Get started"
warn  control-heights  Buttons side by side are 52px and 38px tall
warn  first-screen     Headline ends 338px below a 844px tall screen
```

A failure is a defect. A warning is a reason to look. The [full list of rules](/docs/library/verification) says what each one means.

It cannot do points 1, 2, 3, 11 and most of 12. A page can pass every check and still be dull, confusing or untrue. Those are yours.

## Copy the list

```text
[ ] Clear at 1440x780 without scrolling
[ ] Could not belong to a competitor
[ ] No invented proof
[ ] Every link and button works
[ ] Contrast passes in both themes
[ ] Twelve text sizes or fewer
[ ] Matching buttons, corners and spacing
[ ] Nothing overflows at 390px or 320px
[ ] Usable with the keyboard alone
[ ] Every control has a name
[ ] Empty, loading and error states exist
[ ] Reduced motion respected
```
