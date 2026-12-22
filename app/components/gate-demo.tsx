"use client";

import { useState } from "react";
import gate from "../generated/gate.json";

type Finding = { level: string; rule: string; message: string };
const titles: Record<string, string> = {
  contrast: "Unreadable text",
  "focus-invisible": "Keyboard focus is invisible",
  "focus-removed": "Focus outline removed",
  "purple-blue": "Purple and blue gradient",
  "gradient-text": "Gradient headline",
  "sparkle-icon": "Sparkle decoration", // design-skill-ignore sparkle-icon
  buzzword: "Empty claim",
  "dead-link": "Button goes nowhere",
  "em-dash": "Em dash in copy",
};
const pages = [
  ["before", "First draft"],
  ["after", "After the gate"],
] as const;

export function GateDemo() {
  const [page, setPage] = useState<"before" | "after">("before");
  const [seen, setSeen] = useState(false);
  const report = gate[page] as { failures: number; warnings: number; findings: Finding[] };

  return (
    <>
      <div className="gate-toggle" role="group" aria-label="Page version">
        {pages.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={page === id}
            onClick={() => {
              setSeen(true);
              setPage(id);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="gate">
        <div className="gate-page">
          {pages.map(([id, label]) =>
            id === "before" || seen ? (
              <iframe
                key={id}
                className={page === id ? "is-on" : ""}
                src={`/gate/${id}.html`}
                title={`Tracebook sample page, ${label.toLowerCase()}`}
                loading="lazy"
                tabIndex={-1}
              />
            ) : null,
          )}
        </div>
        <div className="gate-report" aria-live="polite">
          <p className="gate-score">
            {report.failures} failures, {report.warnings} warnings
          </p>
          {report.findings.length ? (
            <ul tabIndex={0} aria-label="Checker findings">
              {report.findings.map((f) => (
                <li key={f.message} data-level={f.level}>
                  <b>{titles[f.rule] ?? f.rule}</b>
                  <small>{f.message}</small>
                </li>
              ))}
            </ul>
          ) : (
            <div className="gate-clean">
              <p>
                The gradient, the badge and the three empty cards are gone. In their place: the
                incident a team would open this product to understand.
              </p>
              <p>
                A clean run only clears the floor. The skill still has the assistant open the
                screenshots and judge the page.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
