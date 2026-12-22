"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
type Mechanic = "Tom" | "Ana";
type Job = {
  id: number;
  bike: string;
  who: string;
  work: string;
  quote: number;
  promised: string;
  today: boolean;
  tone: "danger" | "info" | "success" | "warning";
  status: string;
  part: string;
  partStatus: string;
  where: string;
  mechanic?: Mechanic;
  start?: number;
  minutes?: number;
};
const jobs: Job[] = [
  { id: 1, bike: "Genesis Croix de Fer", who: "Priya Nair", work: "Bottom bracket, full service", quote: 128, promised: "Today 16:00", today: true, tone: "danger", status: "", part: "Bottom bracket", partStatus: "On the 15:10 van", where: "Stand 2", mechanic: "Tom", start: 15.667, minutes: 50 },
  { id: 2, bike: "Brompton C Line", who: "James Abbott", work: "Hinge clamp, gear cable", quote: 46, promised: "Today 17:00", today: true, tone: "info", status: "On the stand", part: "Hinge clamp, gear cable", partStatus: "In stock", where: "Stand 1", mechanic: "Ana", start: 13.833, minutes: 60 },
  { id: 3, bike: "Specialized Sirrus", who: "Lena Fox", work: "Puncture, brake pads", quote: 31.5, promised: "Today 18:00", today: true, tone: "success", status: "Ready", part: "Tube, brake pads", partStatus: "Fitted", where: "Hook 7" },
  { id: 4, bike: "Trek Domane AL 3", who: "Oskar Lind", work: "Wheel true, new chain", quote: 74, promised: "Tomorrow 12:00", today: false, tone: "info", status: "On the stand", part: "Chain", partStatus: "In stock", where: "Stand 3", mechanic: "Tom", start: 13.667, minutes: 120 },
  { id: 5, bike: "Tern GSD", who: "Mai Tran", work: "Motor fault, diagnosed", quote: 210, promised: "Thursday 17:00", today: false, tone: "warning", status: "Needs approval", part: "Motor controller", partStatus: "Quoted, not ordered", where: "Hook 2" },
];
// The day runs from 13:00 to 18:45. It is 14:20 and the shop shuts at 18:00.
const from = 13;
const to = 18.75;
const now = 14.333;
const left = (t: number) => ((t - from) / (to - from)) * 100;
const clock = (t: number) => {
  const m = Math.round(t * 60);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
};
const money = (n: number) => `£${n.toFixed(2)}`;
const views = ["Today", "Parts", "Customers"] as const;
type View = (typeof views)[number];
type Plan = "late" | "moved" | "told";
const headline: Record<Plan, string> = {
  late: "One bike will be late today",
  moved: "All three bikes will be ready on time",
  told: "Priya knows, everything else is on time",
};
export function Workshop() {
  const [view, setView] = useState<View>("Today");
  const [on, setOn] = useState(1);
  const [filter, setFilter] = useState(0);
  const [plan, setPlan] = useState<Plan>("late");
  const [writing, setWriting] = useState(false);
  const [toast, setToast] = useState("");
  const rail = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLElement>(null);
  const places = useRef(new Map<string, { x: number; y: number }>());
  // The late job moves to Ana, who is free when the part arrives.
  const list = jobs.map((j) =>
    j.id !== 1
      ? j
      : {
          ...j,
          mechanic: plan === "moved" ? ("Ana" as const) : j.mechanic,
          start: plan === "moved" ? 15.167 : j.start,
          promised: plan === "told" ? "Today 16:30" : j.promised,
          tone: plan === "late" ? ("danger" as const) : ("info" as const),
          status: plan === "late" ? "30 min late" : "Part due 15:10",
        },
  );
  const job = list.find((j) => j.id === on)!;
  const filters: [string, Job[]][] = [
    ["All", list],
    ["Due today", list.filter((j) => j.today)],
    ["Waiting", list.filter((j) => j.id === 1 || j.id === 5)],
  ];
  // Slide a job from where it was to where it is now.
  useLayoutEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.current?.querySelectorAll<HTMLElement>("[data-job]").forEach((el) => {
      const lane = el.closest<HTMLElement>(".lane")!;
      const spot = { x: el.offsetLeft, y: lane.offsetTop };
      const was = places.current.get(el.dataset.job!);
      if (was && !still && was.y !== spot.y)
        el.animate([{ transform: `translate(${was.x - spot.x}px, ${was.y - spot.y}px)` }, { transform: "none" }], {
          duration: 420,
          easing: "cubic-bezier(.2,.7,.2,1)",
        });
      places.current.set(el.dataset.job!, spot);
    });
  }, [plan]);
  // On a phone the day is wider than the screen, so start where the selected job is.
  useEffect(() => {
    const box = rail.current;
    const el = box?.querySelector<HTMLElement>(`[data-job="${on}"]`);
    if (box && el) box.scrollLeft = el.offsetLeft - (box.clientWidth - 76 - el.offsetWidth) / 2;
  }, [on, plan, view]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 9000);
    return () => clearTimeout(t);
  }, [toast]);
  const choose = (id: number) => {
    setOn(id);
    setView("Today");
    // On narrow screens the details sit above the list.
    if (matchMedia("(max-width: 1100px)").matches)
      requestAnimationFrame(() => side.current?.scrollIntoView({ block: "center" }));
  };
  const act = (next: Plan, message: string) => {
    setPlan(next);
    setWriting(false);
    setToast(message);
  };
  const nav = (className?: string) =>
    views.map((v) => (
      <button key={v} type="button" className={className} aria-current={v === view ? "page" : undefined} onClick={() => setView(v)}>
        {v}
      </button>
    ));
  const pick = (j: Job, text: string) => (
    <button type="button" onClick={() => choose(j.id)}>
      {text}
    </button>
  );
  return (
    <div className="g g-app sw" data-density="default">
      <nav className="g-sidebar" aria-label="Spoke Workshop">
        <span className="g-logo">Spoke Workshop</span>
        {nav("g-nav-item")}
      </nav>
      <header className="g-topbar">
        <span className="g-topbar-title">
          Tue<i>sday</i> 9 Sep<i>tember</i>
        </span>
        <nav className="tabs" aria-label="Views">
          {nav()}
        </nav>
      </header>
      <main className="g-main">
        <div className="g-page-head">
          <div>
            <h1>{view === "Today" ? headline[plan] : view}</h1>
            <p>
              {view === "Today" && "Three are promised before we close at 18:00. One is ready to collect."}
              {view === "Parts" && "One part is on its way and one is waiting for a yes."}
              {view === "Customers" && "Everyone with a bike in the shop. Press a bike to see the job."}
            </p>
          </div>
        </div>
        {view === "Today" && (
          <>
            <div className="rail" role="group" aria-label="Today by mechanic" ref={rail}>
              {(["Tom", "Ana"] as const).map((m) => (
                <div className="lane" key={m}>
                  <b>{m}</b>
                  <div className="track">
                    {list
                      .filter((j) => j.mechanic === m)
                      .map((j) => (
                        <button
                          key={j.id}
                          type="button"
                          data-job={j.id}
                          className={j.id === 1 && plan === "late" ? "job late" : "job"}
                          aria-pressed={on === j.id}
                          onClick={() => choose(j.id)}
                          style={{ left: `${left(j.start!)}%`, width: `${(j.minutes! / 60 / (to - from)) * 100}%` }}
                        >
                          {j.bike}
                        </button>
                      ))}
                    {list[0].mechanic === m && <span className="part" style={{ left: `${left(15.167)}%` }} />}
                  </div>
                </div>
              ))}
              <div className="over">
                <div className="shut" style={{ width: `${100 - left(18)}%` }} />
                <div className="now" style={{ left: `${left(now)}%` }} />
              </div>
              <div className="ticks">
                {[13, 15, 16, 17].map((t) => (
                  <span key={t} style={{ left: `${t === 13 ? 2.5 : left(t)}%` }}>
                    {t}:00
                  </span>
                ))}
                <span className="n" style={{ left: `${left(now)}%` }}>
                  14:20 now
                </span>
                <span className="n" style={{ left: `${left(18)}%` }}>
                  18:00 close
                </span>
              </div>
            </div>
            <div className="split">
              <div>
                <div className="tools" role="group" aria-label="Show">
                  {filters.map(([name, rows], i) => (
                    <button key={name} type="button" aria-pressed={filter === i} onClick={() => setFilter(i)}>
                      {name} {rows.length}
                    </button>
                  ))}
                </div>
                <div className="g-table-wrap">
                  <table className="g-table" data-stack>
                    <thead>
                      <tr>
                        <th scope="col">Bike</th>
                        <th scope="col">Work</th>
                        <th scope="col">Status</th>
                        <th scope="col">Promised</th>
                        <th scope="col" className="g-num">
                          Quote
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filters[filter][1].map((j) => (
                        <tr key={j.id} data-on={on === j.id ? "" : undefined} onClick={() => choose(j.id)}>
                          <td data-label="Bike">
                            <button type="button" aria-pressed={on === j.id}>
                              {j.bike}
                            </button>
                            <small>{j.who}</small>
                          </td>
                          <td data-label="Work">{j.work}</td>
                          <td data-label="Status">
                            <span className="g-badge" data-tone={j.tone}>
                              {j.status}
                            </span>
                          </td>
                          <td data-label="Promised">{j.promised}</td>
                          <td className="g-num" data-label="Quote">
                            {money(j.quote)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <section className="side" aria-label="Selected job" ref={side}>
                <h2>{job.bike}</h2>
                <p className="who">
                  {job.who}, {job.work.toLowerCase()}
                </p>
                {job.id === 1 && plan === "late" && (
                  <>
                    <div className="fix">
                      <b>Will miss 16:00 by 30 minutes</b>The part lands at 15:10, but Tom is on the Trek until 15:40.
                      Ana is free from 14:50.
                    </div>
                    <div className="acts">
                      <button type="button" className="g-btn g-btn-primary" onClick={() => act("moved", "Genesis moved to Ana.")}>
                        Give it to Ana, ready 16:00
                      </button>
                      <button
                        type="button"
                        className="g-btn g-btn-secondary"
                        aria-expanded={writing}
                        onClick={() => setWriting(!writing)}
                      >
                        Text Priya a new time
                      </button>
                    </div>
                    {writing && (
                      <form
                        className="sms"
                        onSubmit={(e) => {
                          e.preventDefault();
                          act("told", "Sample only: no text was sent.");
                        }}
                      >
                        <label htmlFor="sw-sms">Message to Priya</label>
                        <textarea
                          id="sw-sms"
                          autoFocus
                          defaultValue="Hi Priya, your Genesis will be ready at 16:30 today, not 16:00. Sorry for the wait. Spoke Workshop"
                        />
                        <button type="submit" className="g-btn g-btn-primary">
                          Send text
                        </button>
                      </form>
                    )}
                  </>
                )}
                {job.id === 1 && plan === "moved" && (
                  <div className="fix ok">
                    <b>On time for 16:00</b>Ana starts when the part arrives at 15:10.
                  </div>
                )}
                {job.id === 1 && plan === "told" && (
                  <div className="fix ok">
                    <b>Priya expects it at 16:30</b>You texted at 14:20.
                  </div>
                )}
                {job.id === 3 && (
                  <div className="fix ok">
                    <b>Ready to collect</b>On hook 7. £31.50 to pay.
                  </div>
                )}
                {job.id === 5 && (
                  <div className="fix ok">
                    <b>Waiting for Mai to approve £210</b>Quoted yesterday at 16:05. Nothing is ordered until she says
                    yes.
                  </div>
                )}
                <dl>
                  <dt>Promised</dt>
                  <dd>{job.promised}</dd>
                  <dt>Part</dt>
                  <dd>{job.partStatus}</dd>
                  {job.mechanic && (
                    <>
                      <dt>Mechanic</dt>
                      <dd>
                        {job.mechanic}, {clock(job.start!)} to {clock(job.start! + job.minutes! / 60)}
                      </dd>
                    </>
                  )}
                  <dt>Where</dt>
                  <dd>{job.where}</dd>
                  <dt>Quote</dt>
                  <dd>{money(job.quote)}</dd>
                </dl>
              </section>
            </div>
          </>
        )}
        {view === "Parts" && (
          <div className="g-table-wrap lists">
            <table className="g-table" data-stack>
              <thead>
                <tr>
                  <th scope="col">Part</th>
                  <th scope="col">For</th>
                  <th scope="col">Status</th>
                  <th scope="col">Bike is at</th>
                </tr>
              </thead>
              <tbody>
                {list.map((j) => (
                  <tr key={j.id}>
                    <td data-label="Part">{j.part}</td>
                    <td data-label="For">{pick(j, j.bike)}</td>
                    <td data-label="Status">{j.partStatus}</td>
                    <td data-label="Bike is at">{j.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {view === "Customers" && (
          <div className="g-table-wrap lists">
            <table className="g-table" data-stack>
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">Bike</th>
                  <th scope="col">Promised</th>
                  <th scope="col" className="g-num">
                    Quote
                  </th>
                </tr>
              </thead>
              <tbody>
                {list.map((j) => (
                  <tr key={j.id}>
                    <td data-label="Customer">{j.who}</td>
                    <td data-label="Bike">{pick(j, j.bike)}</td>
                    <td data-label="Promised">{j.promised}</td>
                    <td className="g-num" data-label="Quote">
                      {money(j.quote)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      <div className="done" role="status" data-empty={toast ? undefined : ""}>
        {toast && (
          <>
            {toast}
            <button
              type="button"
              onClick={() => {
                setPlan("late");
                setOn(1);
                setToast("");
              }}
            >
              Undo
            </button>
          </>
        )}
      </div>
    </div>
  );
}
