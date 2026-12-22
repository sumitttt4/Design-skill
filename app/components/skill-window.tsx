"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  Compass,
  Layers,
  LayoutGrid,
  ShieldCheck,
} from "lucide-react";

import { Mark } from "./shell";

type Tab = "all" | "glaze" | "product" | "quality";
type Finish = "solid" | "glass" | "frost" | "aurora";

// file, what it covers, area, tab, when the assistant reads it
const rows: [string, string, string, Tab, string][] = [
  ["SKILL.md", "Routes the task to the few guides it needs", "Entry", "all", "Always"],
  ["anti-slop-rules.md", "Defaults that mark a page as generated", "Gate", "quality", "Always"],
  ["verification.md", "Rendered checks at desktop and phone width", "Audit", "quality", "Always"],
  ["visual-craft.md", "Type scale, spacing, surfaces and contrast", "Craft", "product", "On demand"],
  ["product-ui.md", "Shells, tables, queues and density", "Product", "product", "On demand"],
  ["glaze-ui.md", "shadcn/ui parts in four surface finishes", "Components", "glaze", "On demand"],
  ["ai-interfaces.md", "Streaming, tool traces, approvals and voice", "AI UI", "glaze", "On demand"],
  ["ux-writing.md", "Labels, errors and honest claims", "Copy", "quality", "On demand"],
];

const finishes: { id: Finish; label: string }[] = [
  { id: "solid", label: "Normal" },
  { id: "glass", label: "Glass" },
  { id: "frost", label: "Frost" },
  { id: "aurora", label: "Aurora" },
];

const sidebar: [typeof Compass, string, Tab][] = [
  [Compass, "Overview", "all"],
  [Layers, "Glaze UI", "glaze"],
  [LayoutGrid, "Product UI", "product"],
  [ShieldCheck, "Quality", "quality"],
];

export function SkillWindow({ referenceCount, kitCount }: { referenceCount: number; kitCount: number }) {
  const [tab, setTab] = useState<Tab>("all");
  const [finish, setFinish] = useState<Finish>("solid");
  const shown = tab === "all" ? rows : rows.filter((r) => r[3] === tab);

  return (
    <div className="ds-win" data-glaze-finish={finish} role="group" aria-label="Guides in Design Skill">
      <div className="ds-win-bar">
        <span className="ds-win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ds-win-title">skills/design-skill + glazeui.xyz</span>
        <div className="ds-win-finishes" role="group" aria-label="Preview Glaze UI surface finish">
          {finishes.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={finish === f.id}
              onClick={() => setFinish(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="ds-win-grid">
        <aside className="ds-win-side" aria-label="Skill categories">
          <span className="ds-win-org">
            <Mark size={18} /> design-skill
          </span>
          {sidebar.map(([Icon, label, id]) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              className={tab === id ? "is-active" : ""}
              onClick={() => setTab(id)}
            >
              <Icon size={15} aria-hidden="true" />
              {label}
            </button>
          ))}
          <a
            className="ds-win-glaze-link"
            href="https://glazeui.xyz"
            target="_blank"
            rel="noopener noreferrer"
          >
            glazeui.xyz <ArrowUpRight size={13} />
          </a>
        </aside>

        <div className="ds-win-main">
          <div className="ds-win-head">
            <div>
              <h2>What the assistant reads</h2>
              <span>
                Finish: <code>data-material=&quot;{finish}&quot;</code>
              </span>
            </div>
            <div className="ds-seg" role="group" aria-label="Filter skill guides">
              {(
                [
                  ["all", "All"],
                  ["glaze", "Glaze UI"],
                  ["product", "Product"],
                  ["quality", "Quality"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={tab === id}
                  onClick={() => setTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <dl className="ds-stats">
            <div>
              <dt>Guides</dt>
              <dd>{referenceCount}</dd>
            </div>
            <div>
              <dt>Glaze UI</dt>
              <dd>160+</dd>
            </div>
            <div>
              <dt>Directions</dt>
              <dd>13</dd>
            </div>
            <div>
              <dt>CSS kits</dt>
              <dd>{kitCount}</dd>
            </div>
          </dl>

          <div className="ds-table-wrap">
            <table className="ds-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>What it guides</th>
                  <th>Area</th>
                  <th>Loaded</th>
                </tr>
              </thead>
              <tbody>
                {shown.map(([file, desc, area, cat, status]) => (
                  <tr key={file}>
                    <td className="ds-mono">{file}</td>
                    <td>{desc}</td>
                    <td>
                      <span className={`ds-cat ds-cat-${cat}`}>{area}</span>
                    </td>
                    <td>
                      <span className={`ds-status ${status === "Always" ? "is-always" : ""}`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
