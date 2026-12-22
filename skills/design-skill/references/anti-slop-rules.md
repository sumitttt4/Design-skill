# Avoid unconsidered defaults and AI slop

Load when choosing a visual direction, whenever output risks looking generic, and as a mandatory pre-ship gate before finishing.

### Reject default purple-and-blue AI slop
* **Confidence Level**: Requirement (default reject unless user explicitly supplies the brand colors)
* **Purpose**: Eliminate the single strongest visual tell of unconsidered AI-generated interfaces.
* **Reasoning**: Language models heavily default to mixing purple, violet, indigo and blue across backgrounds, hero glows, badges and buttons. Saying "purple gradients are allowed if considered" acts as a loophole that models exploit immediately.
* **Constraint**: Do not combine purple/violet and blue together as co-equal accents, gradient washes, dark navy-to-purple backgrounds, or purple badges paired with blue CTAs. Keep 85-95% of the interface in calibrated light or dark neutrals and pick ONE domain-appropriate primary accent hue (for example ink black, deep forest green, warm terracotta, crisp cobalt alone, ochre, crimson, or slate). Only use purple or a purple-blue palette when the user explicitly provides those brand hex codes or specifically asks for them.
* **Example**:
  * **Bad**: Dark navy `#0b1026` background with violet mesh glow, purple-to-blue gradient headline, indigo badges and a blue primary CTA on a generic SaaS or developer tool.
  * **Good**: Neutral `#ffffff` or `#09090b` canvas, crisp hairline borders, one clear primary action color (such as `#0a0a0a`, `#14532d`, or `#b45309`), and semantic colors reserved strictly for real status indicators.
* **Exceptions**: An existing brand identity whose documented brand colors explicitly include purple or blue-purple, or a user who directly asks for purple/blue.

### Reject random rainbow decoration
* **Confidence Level**: Pattern
* **Purpose**: Make color carry clear hierarchy instead of turning neutral UI into confetti.
* **Reasoning**: Assigning a different bright color (blue, purple, green, amber) to every step badge, eyebrow pill, feature icon or command tag breaks visual hierarchy and makes status colors meaningless.
* **Constraint**: Keep eyebrows, step numbers, neutral pills and command chips uniform and neutral. Reserve bright semantic hues (green, amber, red) strictly for genuine status states (pass, warning, error) or data visualizations with a legend.
* **Example**:
  * **Bad**: Step 1 in blue, Step 2 in purple, Step 3 in green; blue/amber/violet/green pill chips on neutral commands.
  * **Good**: Uniform neutral bordered step badges and monospace pills; one primary CTA color; green/amber/red used only on real status values.
* **Exceptions**: Intentional categorical data charts or explicitly playful consumer brands (see [style directions](style-directions.md) §8).

### Notice the second-generation defaults
* **Confidence Level**: Taste hypothesis
* **Purpose**: Catch the look models reach for once purple gradients are banned.
* **Reasoning**: Avoiding one cliché tends to produce the next one. Each item below is fine when chosen for a reason. Several together, on a product that did not ask for them, read as generated.
* **Constraint**: If three or more of these appear, remove or replace until each survivor has a reason tied to this product:
  - Cream background, serif headline and terracotta accent for a product that is not a bakery, a book or a studio.
  - One italic serif phrase inside an otherwise sans headline.
  - Small uppercase tracked label above every section heading.
  - 01 / 02 / 03 numbering on things that have no order.
  - A pill with a pulsing dot above the headline.
  - Hairline grid boxes and a four-number stat strip where the numbers say little.
  - Monospace for ordinary labels, to look technical.
  - Cards with a coloured stripe down one side.
  - A fake terminal or dashboard whose content means nothing when read.
  - Copy in threes, or "Not X. Just Y." rhythm.
  - Two-line headline of the form "Noun phrase. Opposite noun phrase."
* **Example**:
  * **Bad**: A payroll tool with a cream page, an italic serif accent, numbered sections and a stat strip reading "4 / 13 / 160+".
  * **Good**: The same tool opening on an actual payslip with the deduction people always ask about explained in place.
* **Exceptions**: A direction chosen for the category, such as Editorial for a publication, may use its own signatures in full.

### Show something true
* **Confidence Level**: Requirement
* **Purpose**: Avoid fabricated proof.
* **Reasoning**: A realistic-looking mockup can be mistaken for shipped results.
* **Constraint**: Label illustrative samples, fictional data and concepts. Do not fabricate testimonials, ratings, customer logos, metrics or intentionally bad baselines. Keep claims and attribution accurate.
* **Example**:
  * **Bad**: A hand-built comparison is presented as a measured model benchmark.
  * **Good**: A walkthrough says it is illustrative and lists what is untested.

### Earn the decoration
* **Confidence Level**: Taste hypothesis
* **Purpose**: Make visual details support the whole composition.
* **Reasoning**: Adding generic sparkles, floating badges or unrelated illustrations clutters the screen without explaining the product.
* **Constraint**: Choose one personality carrier deliberately (typography, real product UI, photography, or one restrained interactive surface). Remove any decoration that competes with the primary task.
* **Example**:
  * **Bad**: Adding `Sparkles` icons next to headings and tilted floating pills around a hero card.
  * **Good**: Showing real product UI or an interactive control that demonstrates what the product actually does.

## Mandatory pre-ship reject gate

Before reporting a UI as done, run the [checker](verification.md), inspect the rendered page and **replace** any of the following unless explicitly requested by the user. Rows the script can detect are marked ✓; the rest need your eyes.

| Tell (default reject) | Replace with |
| --- | --- |
| ✓ Mixed purple + blue / violet + indigo gradients, glows, or buttons + badges | Neutral canvas (85-95%) + ONE chosen accent hue suited to the domain ([color](core-color-rules.md)) |
| Rainbow-colored step numbers, eyebrows, or feature icon circles | Uniform neutral chrome; color reserved for primary CTA and real status |
| ✓ `Sparkles`, magic wand, or glowing orb AI clichés | Concrete UI output, real status indicators, or plain typography |
| ✓ Gradient text on headlines (`bg-clip-text text-transparent`) | Solid high-contrast ink; let type scale and spacing carry emphasis |
| Centred hero, three equal icon cards, logo strip, testimonial carousel, CTA band | Composition chosen from [category playbook](category-playbook.md) and [landing composition](landing-composition.md) |
| ✓ "Unlock", "seamless", "revolutionize", "next-level", "supercharge", "elevate" | Specific claim with a number, capability, or concrete example ([UX writing](ux-writing.md)) |
| ✓ Em dashes in headlines, subtitles, UI copy, or metadata | Periods, colons, commas or parentheses for clean human cadence ([UX writing](ux-writing.md)) |
| Glassmorphism, glow and noise plastered on every surface | One surface treatment, used only where depth layering means something |
| `rounded-2xl` and `shadow-lg` on every element | One radius family and elevation only where something floats |
| Fake logos, "10,000+ happy customers", five-star ratings without a source | Real proof, or none, or clearly labelled samples |
| Dashboard of eight equal KPI tiles with sparklines | Lead with the exception queue or next decision ([product UI](product-ui.md)) |
| Tilted floating status pills scattered around a hero card | Let the live interface frame carry the proof without sticker clutter |
| Animated everything on scroll, bouncing buttons, parallax text | Motion only where it explains, transitions or confirms ([motion](motion-rules.md)) |
| Dark mode made by inverting light mode | Designed dark tokens ([design tokens](design-tokens.md)) |
| Hand-drawn SVG "illustrations" of real objects | Product UI, licensed photography or a restrained generative field |
