"use client";
import { useState } from "react";
type Film = { title: string; by: string; at: number; mins: number };
type Night = { day: string; low: number; note: string; films: Film[] };
const nights: Night[] = [
  {
    day: "Friday",
    low: 19.8,
    note: "Low water 19:48. Storms and shipwrecks.",
    films: [
      { title: "The Long Swell", by: "Marta Ilves", at: 20, mins: 74 },
      { title: "Harbour Lights Out", by: "Dev Okoro", at: 21.42, mins: 22 },
      { title: "Nine Knots", by: "Ana Reis", at: 22, mins: 91 },
    ],
  },
  {
    day: "Saturday",
    low: 20.63,
    note: "Low water 20:38. Love stories with boats.",
    films: [
      { title: "Two Oars", by: "Lin Achterberg", at: 20.75, mins: 82 },
      { title: "Postcard", by: "Isa Quist", at: 22.3, mins: 18 },
      { title: "The Ferryman’s Day Off", by: "Joel Marsh", at: 22.8, mins: 84 },
    ],
  },
  {
    day: "Sunday",
    low: 21.47,
    note: "Low water 21:28. Films without words.",
    films: [
      { title: "Salt", by: "Noor Haddad", at: 21.5, mins: 61 },
      { title: "Gulls", by: "Pete Rowe", at: 22.65, mins: 15 },
      { title: "A Slow Boat", by: "Yuki Tan", at: 23.1, mins: 88 },
    ],
  },
];
// The chart runs from 18:30 to 03:00. A tide goes from low to low in 12.42 hours.
const from = 18.5;
const to = 27;
const left = (t: number) => ((t - from) / (to - from)) * 100;
const clock = (t: number) => {
  const m = Math.round(t * 60);
  return `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
const seaPath = (low: number) => {
  let d = "M0 430";
  for (let k = 0; k <= 60; k++) {
    const t = from + ((to - from) * k) / 60;
    const level = (1 - Math.cos((2 * Math.PI * (t - low)) / 12.42)) / 2;
    d += `L${((k / 60) * 1000).toFixed(1)} ${(362 - level * 330).toFixed(1)}`;
  }
  return `${d}L1000 430Z`;
};
const kinds = [
  { id: "one", name: "One night", price: 14 },
  { id: "all", name: "All three nights", price: 34 },
  { id: "kid", name: "Under 16, any night", price: 5 },
] as const;
type Kind = (typeof kinds)[number]["id"];
export function Programme() {
  const [n, setN] = useState(0);
  const [count, setCount] = useState<Record<Kind, number>>({ one: 0, all: 0, kid: 0 });
  const [tried, setTried] = useState(false);
  const night = nights[n];
  const reached = night.low + 4.25;
  const total = kinds.reduce((sum, k) => sum + k.price * count[k.id], 0);
  const add = (id: Kind, by: number) => {
    setTried(false);
    setCount((c) => ({ ...c, [id]: Math.min(9, Math.max(0, c[id] + by)) }));
  };
  const chosen = [
    count.one && `${count.one} × ${night.day}`,
    count.all && `${count.all} × all three nights`,
    count.kid && `${count.kid} × under 16`,
  ].filter(Boolean);
  const alone = count.kid > 0 && !count.one && !count.all;
  let message = chosen.length ? chosen.join(", ") : "No tickets chosen yet.";
  if (tried) {
    if (!total) message = "Choose at least one ticket first.";
    else if (alone) message = "Under 16s need an adult with them. Add an adult ticket.";
    else message = "That works. Low Tide is a sample event, so nothing was booked.";
  }
  return (
    <>
      <section className="night" id="films">
        <div className="g-wrap">
          <div className="nh">
            <h2>The tide sets the times</h2>
            <div className="pick" role="group" aria-label="Night">
              {nights.map((x, i) => (
                <button key={x.day} type="button" aria-pressed={i === n} onClick={() => setN(i)}>
                  {x.day}
                </button>
              ))}
            </div>
          </div>
          <p className="about" aria-live="polite">
            {night.note}
          </p>
          <ul className="list">
            {night.films.map((f) => (
              <li key={f.title}>
                <span>{clock(f.at)}</span>
                <div>
                  <b>{f.title}</b>
                  {f.by}, {f.mins} minutes
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="chart">
          <svg viewBox="0 0 1000 430" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="sea"
              d={seaPath(night.low)}
              style={{ d: `path("${seaPath(night.low)}")` } as React.CSSProperties}
            />
          </svg>
          <div className="mark low" style={{ left: `${left(night.low)}%` }}>
            {clock(night.low)}
            <br />
            low water
          </div>
          <div className="mark end" style={{ left: `${left(reached)}%` }}>
            <b>{clock(reached)}</b>
            <br />
            water reaches
            <br />
            the front row
          </div>
          {night.films.map((f, i) => {
            const short = f.mins < 30;
            return (
              <div
                key={i}
                className={short ? "film short" : "film"}
                style={{
                  left: `${left(f.at)}%`,
                  width: `calc(${((f.mins / 60 / (to - from)) * 100).toFixed(3)}% - 4px)`,
                }}
              >
                <small>
                  {short && <strong>{f.title}</strong>}
                  {clock(f.at)}, {f.mins} minutes
                </small>
                {!short && (
                  <>
                    <b>{f.title}</b>
                    <small className="by">{f.by}</small>
                  </>
                )}
              </div>
            );
          })}
          <div className="hours" aria-hidden="true">
            {[19, 20, 21, 22, 23, 24, 25, 26].map((h) => (
              <span key={h} style={{ left: `${left(h)}%` }}>
                {clock(h)}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="tix" id="tickets">
        <div className="g-wrap">
          <h2 className="sr-only">Tickets</h2>
          <div className="stubs">
            {kinds.map((k) => (
              <div key={k.id} className={k.id === "all" ? "stub all" : "stub"}>
                <div className="name">
                  {k.name}
                  {k.id === "one" && (
                    <select aria-label="Which night" value={n} onChange={(e) => setN(Number(e.target.value))}>
                      {nights.map((x, i) => (
                        <option key={x.day} value={i}>
                          {x.day}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
                <b>£{k.price}</b>
                <div className="count" role="group" aria-label={k.name}>
                  <button type="button" aria-label={`Remove one: ${k.name}`} disabled={!count[k.id]} onClick={() => add(k.id, -1)}>
                    −
                  </button>
                  <output>{count[k.id]}</output>
                  <button type="button" aria-label={`Add one: ${k.name}`} disabled={count[k.id] === 9} onClick={() => add(k.id, 1)}>
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="sum">
            <p role="status">{message}</p>
            <button type="button" className="g-btn g-btn-primary g-btn-lg" onClick={() => setTried(true)}>
              {total ? `Book for £${total}` : "Book tickets"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
