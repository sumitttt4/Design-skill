"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

const layers = [
  {
    id: "contract",
    title: "Brief and contract",
    detail:
      "Reads the repository first and keeps any brand it finds. Then it fixes the audience, real copy, neutrals and one accent before writing code.",
    files: [
      ["SKILL.md", "/docs/library/entry-point"],
      ["direction-composition-assets.md", "/docs/library/direction-composition-assets"],
    ],
  },
  {
    id: "direction",
    title: "Direction and anti-slop gate",
    detail:
      "Matches the brief to one of thirteen directions, chosen for the visitor and not a house template. Blocks unrequested purple gradients, badge clutter and invented claims.",
    files: [
      ["category-playbook.md", "/docs/library/category-playbook"],
      ["anti-slop-rules.md", "/docs/library/anti-slop-rules"],
    ],
  },
  {
    id: "craft",
    title: "Type, spacing and SVG",
    detail:
      "Applies measured type scales, spacing and surfaces, with small diagrams drawn for the page when they explain something.",
    files: [
      ["visual-craft.md", "/docs/library/visual-craft"],
      ["svg-animations.md", "/docs/library/svg-animations"],
    ],
  },
  {
    id: "states",
    title: "Components and states",
    detail:
      "Builds loading, empty, error and focus states along with the main screen. New React projects can start from 160+ Glaze UI components.",
    files: [
      ["glaze-ui.md", "/docs/library/glaze-ui"],
      ["ai-interfaces.md", "/docs/library/ai-interfaces"],
    ],
  },
  {
    id: "verify",
    title: "Rendered checks",
    detail:
      "Opens the page at desktop and phone width in light and dark, and measures contrast, overflow and keyboard focus. A green build is not the finish line.",
    files: [
      ["verification.md", "/docs/library/verification"],
      ["audit-rubric.md", "/docs/library/audit-rubric"],
    ],
  },
] as const;

// What is printed on each plate, drawn flat on a 230 unit square.
const line = { fill: "none", stroke: "currentColor", strokeWidth: 3 } as const;
const prints: Record<string, React.ReactNode> = {
  contract: (
    <>
      <path d="M26 40H142M26 74H204M26 96H204M26 118H168M26 168H60" {...line} />
      <rect x="164" y="26" width="40" height="28" fill="currentColor" />
      <path d="M26 196H204" {...line} strokeDasharray="6 7" />
    </>
  ),
  direction: (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={26 + (i % 4) * 47}
          y={26 + Math.floor(i / 4) * 63}
          width="37"
          height="52"
          {...line}
          fill={i === 6 ? "currentColor" : "none"}
        />
      ))}
    </>
  ),
  craft: (
    <>
      <path d="M26 58H204M26 142H204" {...line} strokeWidth={2} strokeDasharray="5 6" />
      <text x="22" y="142" fontSize="118" fontWeight="500" letterSpacing="-6" fill="currentColor">
        Aa
      </text>
      <path d="M26 176H76M26 198H134M176 176h28v22h-28z" {...line} />
    </>
  ),
  states: (
    <>
      <rect x="26" y="26" width="108" height="84" {...line} />
      <path d="M42 50H98M42 70H118M42 90H84" {...line} />
      <rect x="152" y="26" width="52" height="24" fill="currentColor" />
      <rect x="152" y="66" width="52" height="24" rx="12" {...line} />
      <circle cx="192" cy="78" r="7" fill="currentColor" />
      <rect x="26" y="132" width="178" height="28" {...line} />
      <path d="M40 146H86" {...line} />
      <path d="M26 186H112M26 204H74" {...line} />
    </>
  ),
  verify: (
    <>
      <rect x="26" y="34" width="120" height="86" {...line} />
      <path d="M26 54H146" {...line} />
      <rect x="164" y="34" width="40" height="86" {...line} />
      <path d="M32 172l26 24 48-52" {...line} strokeWidth={8} />
      <path d="M130 160H204M130 184H180" {...line} />
    </>
  ),
};

const S = 230;
const DROP = 0.45;
const GAP = 60;
const OPEN = 112;
const H = S * 2 * DROP;
const T = 12;

export function SkillStack() {
  const [active, setActive] = useState(2);
  // Plates above the open one lift away so its print can be seen; the stack stays centred.
  const lift = active === 0 ? 0 : OPEN;

  return (
    <div className="stack">
      <svg
        className="stack-art"
        viewBox={`-4 -4 ${S * 2 + 8} ${H + GAP * 4 + OPEN + T + 8}`}
        aria-hidden="true"
      >
        {layers
          .map((layer, i) => ({ layer, i }))
          .reverse()
          .map(({ layer, i }) => (
            <g
              key={layer.id}
              className={`plate ${i === active ? "is-on" : ""}`}
              style={{ transform: `translateY(${(OPEN - lift) / 2 + i * GAP + (i >= active ? lift : 0)}px)` }}
              onClick={() => setActive(i)}
            >
              <path
                className="plate-side"
                d={`M0 ${H / 2}L${S} ${H}L${S * 2} ${H / 2}V${H / 2 + T}L${S} ${H + T}L0 ${H / 2 + T}Z`}
              />
              <path className="plate-face" d={`M${S} 0L${S * 2} ${H / 2}L${S} ${H}L0 ${H / 2}Z`} />
              <g className="plate-ink" transform={`matrix(1 ${DROP} -1 ${DROP} ${S} 0)`}>
                {prints[layer.id]}
              </g>
            </g>
          ))}
      </svg>

      <ul className="stack-list">
        {layers.map((layer, i) => (
          <li key={layer.id}>
            <button
              type="button"
              aria-expanded={i === active}
              aria-controls={`layer-${layer.id}`}
              onClick={() => setActive(i)}
            >
              {layer.title}
              <Plus size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <div id={`layer-${layer.id}`} className="stack-body" hidden={i !== active}>
              <p>{layer.detail}</p>
              <div className="stack-files">
                {layer.files.map(([file, href]) => (
                  <Link key={href} href={href}>
                    {file}
                  </Link>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
