// Each example records the Design Skill workflow behind it: the brief, the
// directions compared, the hero pattern and craft baseline applied, and checks.
export type Example = {
  slug: string;
  name: string;
  kind: string;
  brief: string;
  task: string;
  chosen: string;
  rejected: string[];
  pattern: string;
  type: string;
  color: string;
  visual: string;
  checks: string[];
  references: string[];
};
const baseRefs = ["visual-craft.md", "landing-composition.md"];
export const examples: Example[] = [
  {
    slug: "low-tide",
    name: "Low Tide",
    kind: "Film festival on a beach",
    brief: "Build a site for a film festival on a beach. Nine films, three nights.",
    task: "See what is on each night, then get tickets.",
    chosen: "The tide runs the page. It crosses the headline, sets the start times and ends the night.",
    rejected: [
      "First attempt: a big headline on black, then plain lists. Nothing below it said beach.",
    ],
    pattern: "Full-width headline standing in water, with the date and the two actions under it.",
    type: "Anton for headlines and film titles, Inter for everything people read.",
    color: "Sand, ink and two depths of sea. Flare orange only for tickets and the moment the water arrives.",
    visual: "A tide curve for each night, with the films placed on it at their real times and lengths.",
    checks: [
      "Changing the night redraws the tide, the films and the ticket",
      "On a phone the chart becomes a plain list of times",
      "The rising water stays still under reduced motion",
    ],
    references: ["category-playbook.md", "landing-composition.md", "starter-kit.md"],
  },
  {
    slug: "sitenote",
    name: "Sitenote",
    kind: "Voice invoicing for electricians",
    brief: "Launch an app that turns a spoken note into an invoice, for electricians.",
    task: "Understand that talking is enough, then start free.",
    chosen: "Use the duplicate invoice book they already carry: white, yellow and pink copies.",
    rejected: [
      "First attempt: a headline and text on white. It passed every check and nobody would remember it.",
    ],
    pattern: "Split first screen: the promise on the left, the finished invoice on the right.",
    type: "Public Sans only. Figures line up in every price column.",
    color: "The book's own yellow and pink with ink blue. Red only for the invoice number and the PAID stamp.",
    visual: "The invoice book, a spoken note you can press, and three copies that each show what they are for.",
    checks: [
      "Each phrase is a button and the reason is announced",
      "The copies stack in order on a phone",
      "The email form checks the address and says nothing was sent",
    ],
    references: ["category-playbook.md", "landing-composition.md", "starter-kit.md"],
  },
  {
    slug: "spoke",
    name: "Spoke Workshop",
    kind: "Job board for a bike workshop",
    brief: "Show a small bike workshop what is on today and what needs attention.",
    task: "Spot the bike that will be late and fix it before the customer turns up.",
    chosen: "Open with the problem, the reason and the fix on one screen.",
    rejected: [
      "First attempt: a table above an empty half-screen. It listed the jobs and left the thinking to you.",
    ],
    pattern: "App screen: the day by mechanic, then the job list beside the selected job.",
    type: "Inter only, at small working sizes, with figures that line up for times and prices.",
    color: "Neutral screen and one green action. Red, amber and green only for job status, always with a word.",
    visual: "No picture. The day is drawn to scale, so you can see the late job run past its promise.",
    checks: [
      "Moving a job can be undone",
      "The table becomes labelled rows on a phone",
      "Jobs, filters and views all work from the keyboard",
    ],
    references: ["product-ui.md", "starter-kit.md"],
  },
];
// Built with earlier versions of the skill. Linked from the landing page, not featured.
export const earlierExamples: Example[] = [
  {
    slug: "ledgerline",
    name: "Ledgerline",
    kind: "B2B finance software",
    brief: "Introduce a month-end close tool to controllers at 20–200 person companies.",
    task: "See how the product handles unmatched transactions, then book a demo.",
    chosen: "Show the real product first: a working close view, calm and dense.",
    rejected: [
      "Editorial ROI story: leans on claims a new product cannot prove.",
      "Logo wall up top: there are no real customers to show.",
    ],
    pattern: "A · Centered headline with a large framed product UI over a mesh field.",
    type: "Inter only. Display 70px weight 500 at −0.045em; UI 14px; tabular figures for amounts.",
    color: "White and warm grey neutrals, black primary button, green only for matched, amber only for exceptions.",
    visual: "The close view built in code with sample data, plus mini UI fragments in every feature card.",
    checks: [
      "One family, one button style, one radius family",
      "Filter works by keyboard and announces the count",
      "Table scrolls inside its window at 390px",
    ],
    references: [...baseRefs, "component-rules.md"],
  },
  {
    slug: "halo",
    name: "Halo",
    kind: "AI meeting notes",
    brief: "Launch an assistant that turns meetings into decisions and action items.",
    task: "Understand what Halo produces after a call, then start a free trial.",
    chosen: "Lead with the output: a finished meeting summary, not a chatbot promise.",
    rejected: [
      "Abstract AI orb hero: says nothing about the result.",
      "Feature list first: hides the summary people actually want.",
    ],
    pattern: "B · Split hero: copy left, summary window right over a dark mesh field.",
    type: "Geist for everything; Geist Mono only for timestamps and owners.",
    color: "Pure black, near-black cards, one amber accent for the primary action and live state.",
    visual: "A meeting summary window with decisions, owners and timestamps.",
    checks: [
      "Dark text pairs pass contrast",
      "Shader freezes under reduced motion",
      "Split hero stacks with copy first on mobile",
    ],
    references: [...baseRefs, "core-color-rules.md"],
  },
  {
    slug: "lumen",
    name: "Lumen",
    kind: "Consumer savings app",
    brief: "Build a waitlist for a savings app that rounds up spending into goals.",
    task: "Grasp the idea in one screen and join the waitlist.",
    chosen: "A calm waitlist page around the app itself, shown in a phone.",
    rejected: [
      "Stock lifestyle photography: no licensed images and it hides the app.",
      "Dense fintech dashboard look: wrong mood for personal saving.",
    ],
    pattern: "E · Waitlist: centered headline, inline email form, phone mockup below.",
    type: "Inter for UI and text; Instrument Serif for one accent phrase only.",
    color: "Warm off-white, ink text, one deep green accent for the action and progress.",
    visual: "A phone built in code showing goals and round-ups over a soft mesh field.",
    checks: [
      "Email field validates and confirms without pretending to send",
      "Serif used once, never for body",
      "Phone mockup scales without overflow at 390px",
    ],
    references: [...baseRefs, "typography-rules.md"],
  },
];
// Product-kit example: an app screen rather than a landing page. Kept out of
// the landing showcase grid, linked separately.
export const productExample: Example = {
  slug: "console",
  name: "Relay",
  kind: "Delivery operations console",
  brief: "Help dispatchers at a regional courier keep same-day deliveries on time.",
  task: "Spot the deliveries that need attention and reassign them in one or two actions.",
  chosen: "Lead with the exception queue; KPIs are a compact strip, not the headline.",
  rejected: [
    "Map-first view: looks impressive, but hides which stop is late and why.",
    "Eight-tile KPI dashboard: answers 'how are we doing' instead of 'what do I do next'.",
  ],
  pattern: "Product shell · sidebar, top bar, KPI strip, filterable table with inline actions.",
  type: "Inter only. 14px UI, 13px compact; tabular figures for times and counts.",
  color: "Neutral shell, black primary action; red, amber and green only for delivery status, always with a word.",
  visual: "No hero visual: the queue is the product. Status badges, deltas and an Undo toast carry feedback.",
  checks: [
    "Filters, density and theme switch work by keyboard",
    "Reassign gives instant feedback with Undo",
    "Sidebar becomes a drawer at 390px; Escape closes it",
    "Status pairs pass contrast in light and dark",
  ],
  references: ["product-ui.md", "data-visualization.md", "ux-writing.md", "starter-kit.md"],
};
const allExamples = [...examples, ...earlierExamples, productExample];
export const getExample = (slug: string) => allExamples.find((e) => e.slug === slug)!;
