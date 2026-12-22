"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const prompts = [
  ["Build something new", "Use design-skill to build a landing page for [product]. Visitors should [one action]."],
  ["Improve what you have", "Use design-skill to redesign our pricing page. Keep the brand and show me before and after."],
  ["Get a second opinion", "Use design-skill to audit this app. List the worst problems first, with fixes."],
] as const;

export function PromptList() {
  const [state, setState] = useState<{ i: number; ok: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copy(i: number) {
    if (timer.current) clearTimeout(timer.current);
    let ok = true;
    try {
      await navigator.clipboard.writeText(prompts[i][1]);
    } catch {
      ok = false;
    }
    setState({ i, ok });
    timer.current = setTimeout(() => setState(null), 2500);
  }

  return (
    <ul className="l-prompts">
      {prompts.map(([label, text], i) => (
        <li key={label}>
          <button type="button" onClick={() => copy(i)}>
            <small>{state?.i === i ? (state.ok ? "Copied" : "Copy was blocked. Select the text instead.") : label}</small>
            <span>{text}</span>
            {state?.i === i && state.ok ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          </button>
        </li>
      ))}
      <li className="sr-only" role="status">{state?.ok ? "Prompt copied" : ""}</li>
    </ul>
  );
}
