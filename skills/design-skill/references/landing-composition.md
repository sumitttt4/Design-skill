# Landing page composition

Load when building or redesigning a landing, marketing, launch or waitlist page. The [style direction](style-directions.md) sets the layout; this guide decides what goes in it.

### Budget the first screen
**Requirement.** A common laptop shows about 1440×780 of page once the browser takes its share; many show less. At that size a visitor must see what this is, who it is for and the main action, plus the top of the thing itself. Check at 780px tall, not on a tall monitor.

| Part | Budget at 780px tall |
| --- | --- |
| Header | 64px |
| Space above the headline | 48–80px |
| Headline | 1–2 lines, at most 200px. One very large line is fine when the type is the picture |
| Supporting line and actions | 120–160px |
| Product or picture | whatever remains, at least 160px visible |

* **Bad**: 140px of padding, a pill, a three-line headline, and the button at 790px.
* **Good**: headline and actions share a row, and the product starts at 420px.

### Lead with what only this product has
**Taste hypothesis.** List three things a competitor could not put on their page: real output, a real number with a source, a photograph, a decision you made. The first screen shows one of them. If the page still reads well with the name swapped for a competitor's, it is not finished.

### Order sections by the visitor's questions
**Pattern.** What is it, is it for me, how does it work, can I trust it, what does it cost, what now. Write the questions for this product, answer each once, and stop. Four strong sections beat nine.

| Section | Earns its place when | Build it as |
| --- | --- | --- |
| Demonstration | The product can be shown working | A usable or real-looking piece, not a picture of a dashboard |
| Before and after | The change is visible | Same content both sides, same size |
| How it works | Order matters | Steps with a result each; number them only then |
| Features | There are more than two worth knowing | Vary the shapes: one large, a table, a short list |
| Proof | It is real and attributable | Name, role, source |
| Price | You have one | A plain figure first; tiers only if they exist |
| Questions | People ask them | Native `<details>`, five or so |
| Final action | The page is long | Repeat the first action, same words |

### Give sections different shapes
**Pattern.** Never use the same skeleton (label, heading, intro, three cards) twice in a row. Alternate density: a wide demonstration, then a quiet ruled list, then a dark panel. No section should need more than about one and a half screens to read at 780px tall, unless it is a table or an article.

### Keep it honest
**Requirement.** Fictional products, people, logos, ratings and numbers are labelled as samples or left out. Never invent testimonials or customers.

### Make public pages findable
**Pattern.** One `<h1>`, a clean heading order and a plain 40–60 word description near the top. Real `<table>` for comparisons. A unique title and description per page, a canonical URL that does not redirect, a sitemap listing those same URLs, and structured data that matches what is visible (`SoftwareApplication`, `BlogPosting`, `BreadcrumbList`). Every page needs a social image at 1200×630.
