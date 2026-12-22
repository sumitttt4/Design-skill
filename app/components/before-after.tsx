"use client";

import { useState } from "react";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import gate from "../generated/gate.json";

type Version = "before" | "after";

const versions: [Version, string][] = [
  ["before", "Without Design Skill"],
  ["after", "With Design Skill"],
];

// The first column quotes findings in generated/gate.json; scripts/build-gate.mjs refreshes it.
const rows = [
  {
    label: "Color",
    before: "Purple to blue gradients, and grey text at 3.65:1",
    after: "Black on white, with red kept for the deploy that caused it",
  },
  {
    label: "Headline",
    before: "Gradient text that would fit any product",
    after: "Names the question the team opens it to answer",
  },
  {
    label: "Proof",
    before: "Three icon cards with nothing behind them",
    after: "The incident itself, from deploy to rollback",
  },
  {
    label: "Keyboard",
    before: "Focus is invisible on both buttons",
    after: "Every control shows where you are",
  },
];

export function BeforeAfter() {
  const [version, setVersion] = useState<Version>("after");
  const [seen, setSeen] = useState(false);
  const { failures, warnings } = gate[version];

  return (
    <div className="ds-cmp">
      <div className="ds-cmp-header">
        <div className="ds-cmp-title-col">
          <h2 className="l-h2">Same prompt. Different discipline.</h2>
          <p className="ds-cmp-sub">
            Both pages were written by hand for this demo. The first collects the habits the skill
            blocks, and the result under each one is what its checker reported.
          </p>
        </div>
        <div className="ds-cmp-toggle" role="group" aria-label="Page version">
          {versions.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={version === id}
              onClick={() => {
                setSeen(true);
                setVersion(id);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="ds-cmp-shell">
        <div className="ds-cmp-prompt-row">
          <span className="ds-cmp-prompt-label">Brief</span>
          <code>Build a landing hero for an incident timeline tool for engineering teams.</code>
        </div>
        <div className="ds-cmp-stage">
          {versions.map(([id, label]) =>
            id === "after" || seen ? (
              <iframe
                key={id}
                className={version === id ? "is-on" : ""}
                src={`/gate/${id}.html`}
                title={`Tracebook sample page, ${label.toLowerCase()}`}
                loading="lazy"
                tabIndex={-1}
              />
            ) : null,
          )}
        </div>
        <p className={`ds-cmp-stamp ${failures ? "is-warn" : "is-pass"}`} aria-live="polite">
          {failures ? (
            <AlertTriangle size={15} aria-hidden="true" />
          ) : (
            <ShieldCheck size={15} aria-hidden="true" />
          )}
          Checker result: {failures} failures, {warnings} warnings
        </p>
        <dl className="ds-cmp-diffs">
          {rows.map((row) => (
            <div key={row.label} className="ds-cmp-diff-card">
              <dt className="ds-cmp-diff-label">{row.label}</dt>
              <dd>{row[version]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
