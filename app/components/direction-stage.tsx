"use client";

import { useRef, useState } from "react";
import { Check } from "lucide-react";

// Six fictional briefs, each built on one preset of the bundled starter.css.
// The layouts differ on purpose: a direction is a composition, not a palette.

function Festival() {
  const days = [
    ["Fri 14", ["Mira Vance", "Low Tide", "Hollow Coast"]],
    ["Sat 15", ["The Paper Kings", "Ossia", "Night Ferry"]],
    ["Sun 16", ["Juno Abara", "Field Radio", "Slow Parade"]],
  ] as const;
  return (
    <div className="sc-fest">
      <div className="sc-fest-top">
        <div className="sc-fest-bar">
          <b>Northern Lights</b>
          <span>14–16 August, Riverside Park</span>
        </div>
        <p className="sc-fest-title">
          Three nights
          <br />
          by the river
        </p>
        <div className="sc-fest-buy">
          <span className="sc-fest-price">£95</span>
          <span>
            Weekend pass
            <br />
            Day tickets from £38
          </span>
          <span className="g-btn sc-fest-btn">Get tickets</span>
        </div>
      </div>
      <div className="sc-fest-days">
        {days.map(([day, acts]) => (
          <div key={day}>
            <span>{day}</span>
            {acts.map((a) => (
              <b key={a}>{a}</b>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const bakes = [
  ["Country sourdough", "Out at 6:10", 5.2],
  ["Rye and caraway", "Out at 6:40", 5.8],
  ["Cardamom bun", "Out at 7:15", 3.1],
  ["Almond croissant", "Out at 7:30", 3.6],
] as const;

function Bakery() {
  const [order, setOrder] = useState<number[]>([1, 0, 2, 0]);
  const count = order.reduce((a, b) => a + b, 0);
  const total = order.reduce((a, n, i) => a + n * bakes[i][2], 0);
  const change = (i: number, by: number) =>
    setOrder((o) => o.map((n, j) => (j === i ? Math.min(9, Math.max(0, n + by)) : n)));
  return (
    <div className="sc-bake">
      <div className="sc-bake-copy">
        <b className="sc-bake-name">Crumb &amp; Co.</b>
        <p className="sc-title">Still warm if you hurry.</p>
        <p className="sc-sub">
          Four things from this morning&apos;s oven. Order now, collect from Mill Lane until 3.
        </p>
      </div>
      <div className="sc-bake-board">
        {bakes.map(([name, out, price], i) => (
          <div className="sc-bake-row" key={name}>
            <div>
              <b>{name}</b>
              <small>
                {out}, £{price.toFixed(2)}
              </small>
            </div>
            <div className="sc-step">
              <button type="button" onClick={() => change(i, -1)} disabled={!order[i]} aria-label={`Remove one ${name}`}>
                −
              </button>
              <span aria-live="polite">{order[i]}</span>
              <button type="button" onClick={() => change(i, 1)} aria-label={`Add one ${name}`}>
                +
              </button>
            </div>
          </div>
        ))}
        <span className="g-btn g-btn-primary g-btn-lg sc-bake-total">
          {count ? `Collect ${count} for £${total.toFixed(2)}` : "Pick something first"}
        </span>
      </div>
    </div>
  );
}

const slots = [
  ["Today", ["15:40", "16:20"]],
  ["Tomorrow", ["09:10", "11:30", "14:00"]],
  ["Thursday", ["08:50", "10:20"]],
] as const;

function Clinic() {
  const [slot, setSlot] = useState("Tomorrow at 11:30");
  return (
    <div className="sc-clinic">
      <div className="sc-clinic-copy">
        <b>Harbor Health</b>
        <p className="sc-title">See your own doctor this week.</p>
        <ul>
          <li>
            <Check size={18} aria-hidden="true" /> 20 minutes, in person or by video
          </li>
          <li>
            <Check size={18} aria-hidden="true" /> Results explained in plain language
          </li>
          <li>
            <Check size={18} aria-hidden="true" /> Interpreter on request, no charge
          </li>
        </ul>
      </div>
      <div className="sc-clinic-card">
        <div className="sc-clinic-doc">
          <b>Dr Lena Osei</b>
          <span>Family medicine, your doctor since 2021</span>
        </div>
        {slots.map(([day, times]) => (
          <div className="sc-clinic-day" key={day} role="group" aria-label={day}>
            <span>{day}</span>
            <div>
              {times.map((t) => {
                const value = `${day} at ${t}`;
                return (
                  <button type="button" key={t} aria-pressed={slot === value} aria-label={value} onClick={() => setSlot(value)}>
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <span className="g-btn g-btn-primary g-btn-lg" aria-live="polite">
          Book {slot.toLowerCase().replace("thursday", "Thursday")}
        </span>
      </div>
    </div>
  );
}

const regions = [
  ["fra", "Frankfurt", 18],
  ["bom", "Mumbai", 24],
  ["iad", "Virginia", 21],
  ["gru", "São Paulo", 47],
  ["syd", "Sydney", 39],
] as const;

function DevTool() {
  return (
    <div className="sc-dev">
      <div className="sc-dev-copy">
        <b>halyard</b>
        <p className="sc-title">Ship the function. Watch it land.</p>
        <p className="sc-sub">One command puts a handler in every region and shows you how fast it answers.</p>
      </div>
      <div className="sc-dev-term">
        <p>
          <span>$</span> halyard deploy api/quote.ts
        </p>
        <p className="is-quiet">Built in 0.8s, 14 kB. Previous version kept for rollback.</p>
        <div className="sc-dev-table">
          {regions.map(([id, city, ms]) => (
            <div key={id}>
              <span>{id}</span>
              <span className="is-quiet">{city}</span>
              <i style={{ width: `${ms * 1.7}%` }} />
              <span>{ms} ms</span>
            </div>
          ))}
        </div>
        <p>
          Live at quote.halyard.example <span className="sc-dev-caret" />
        </p>
      </div>
    </div>
  );
}

function Studio() {
  const work = [
    ["Osterley Museum", "Identity, wayfinding", "2026"],
    ["Fenwick Salt", "Packaging", "2026"],
    ["The Harbour Review", "Magazine, website", "2025"],
    ["Lund Chairs", "Catalogue", "2024"],
  ];
  return (
    <div className="sc-studio">
      <div className="sc-studio-bar">
        <span>Atelier North</span>
        <span>Work</span>
        <span>Studio</span>
        <span>Write to us</span>
      </div>
      <p className="sc-studio-title">Quiet brands for loud markets</p>
      <div className="sc-studio-index">
        {work.map(([name, kind, year]) => (
          <div key={name}>
            <b>{name}</b>
            <span>{kind}</span>
            <span>{year}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const lanes = [
  ["Self-serve billing", "Priya", 0, 5, "Shipped"],
  ["Import from spreadsheets", "Tom", 2, 6, "On track"],
  ["Audit log", "Wen", 5, 5, "Two days late"],
  ["Mobile approvals", "Sara", 7, 5, "Waiting on audit log"],
] as const;

function Planner() {
  return (
    <div className="sc-plan">
      <div className="sc-plan-copy">
        <p className="sc-title">One slip moves the quarter. See which.</p>
        <span className="g-btn g-btn-primary g-btn-lg">Start with your roadmap</span>
      </div>
      <div className="sc-plan-win">
        <div className="sc-plan-head">
          <b>Q3 roadmap</b>
          <span>Jul</span>
          <span>Aug</span>
          <span>Sep</span>
        </div>
        {lanes.map(([name, who, start, len, state], i) => (
          <div className="sc-plan-row" key={name}>
            <div>
              <b>{name}</b>
              <small>{who}</small>
            </div>
            <div className="sc-plan-track">
              <span
                data-state={i === 2 ? "late" : i === 3 ? "wait" : i === 0 ? "done" : "ok"}
                style={{ left: `${(start / 12) * 100}%`, width: `${(len / 12) * 100}%` }}
              >
                {state}
              </span>
            </div>
          </div>
        ))}
        <i className="sc-plan-today" aria-hidden="true" />
      </div>
    </div>
  );
}

const briefs = [
  {
    id: "bold",
    tab: "Festival",
    brief: "Sell weekend passes for a three-night city festival.",
    direction: "Bold expressive",
    type: "Anton, Inter",
    accent: ["#ff4f2b", "Signal orange"],
    Scene: Festival,
  },
  {
    id: "warm-organic",
    tab: "Bakery",
    brief: "Let regulars order this morning's bread for pickup.",
    direction: "Warm organic",
    type: "Fraunces, Figtree",
    accent: ["#a9482a", "Baked clay"],
    Scene: Bakery,
  },
  {
    id: "trust",
    tab: "Clinic",
    brief: "Help patients book their own doctor, fast.",
    direction: "Trust and clarity",
    type: "Public Sans",
    accent: ["#1d4ed8", "Clinical blue"],
    Scene: Clinic,
  },
  {
    id: "dark-technical",
    tab: "Developer tool",
    brief: "Get engineers to try one deploy command.",
    direction: "Dark technical",
    type: "Geist, Geist Mono",
    accent: ["#fafafa", "White on black"],
    Scene: DevTool,
  },
  {
    id: "editorial",
    tab: "Design studio",
    brief: "Win brand projects with the work itself.",
    direction: "Editorial",
    type: "Instrument Serif, Inter",
    accent: ["#161513", "Ink"],
    Scene: Studio,
  },
  {
    id: "",
    tab: "Planning app",
    brief: "Show product teams what a delay does to the plan.",
    direction: "Clean product",
    type: "Inter",
    accent: ["#0a0a0a", "Ink"],
    Scene: Planner,
  },
];

export function DirectionStage() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = briefs[index];

  function onKeyDown(e: React.KeyboardEvent) {
    const last = briefs.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="stage">
      <div className="stage-tabs" role="tablist" aria-label="Choose a brief" onKeyDown={onKeyDown}>
        {briefs.map((b, i) => (
          <button
            key={b.tab}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`brief-${i}`}
            aria-controls="stage-panel"
            aria-selected={i === index}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
          >
            {b.tab}
          </button>
        ))}
      </div>
      <div id="stage-panel" role="tabpanel" aria-labelledby={`brief-${index}`}>
        <div className="g stage-canvas" data-direction={active.id || undefined}>
          <active.Scene key={active.tab} />
        </div>
        <dl className="stage-notes">
          <div>
            <dt>Brief</dt>
            <dd>{active.brief}</dd>
          </div>
          <div>
            <dt>Direction</dt>
            <dd>{active.direction}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>{active.type}</dd>
          </div>
          <div>
            <dt>Accent</dt>
            <dd>
              <i style={{ background: active.accent[0] }} aria-hidden="true" />
              {active.accent[1]}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
