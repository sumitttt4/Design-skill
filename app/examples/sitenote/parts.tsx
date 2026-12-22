"use client";
import { useState } from "react";
// Each phrase of the recording, the line it becomes, and why.
const lines: { item: string; price: string; why: string }[] = [
  { item: "Mrs Hale, 14 Orchard Road", price: "", why: "Name and address come from your customer list. New ones are added for you." },
  { item: "Consumer unit, 10 way", price: "£186.00", why: "You fit the 10 way unit most often, so it picked that one from your price list." },
  { item: "Double socket, 2", price: "£24.00", why: "“A couple” is 2. If it is not sure, it asks before you send." },
  { item: "Labour, 5 hours", price: "£275.00", why: "Five hours at your rate of £55." },
  { item: "Bank transfer", price: "£485.00", why: "Your bank details go on the invoice, and the card button is left off." },
];
export function SayIt() {
  const [on, setOn] = useState(1);
  const phrase = (i: number, text: string) => (
    <button type="button" aria-pressed={on === i} onClick={() => setOn(i)}>
      {text}
    </button>
  );
  return (
    <div className="say">
      <div>
        <blockquote>
          “{phrase(0, "Mrs Hale, 14 Orchard Road.")} {phrase(1, "Swapped the consumer unit,")} tested the lot,{" "}
          {phrase(2, "couple of double sockets")} in the kitchen. {phrase(3, "Took me five hours.")}{" "}
          {phrase(4, "She’s paying by transfer.")}”
        </blockquote>
        <p className="hint">Press a phrase to see where it went.</p>
      </div>
      <div className="sheet">
        <table className="lines">
          <tbody>
            {lines.map((l, i) => (
              <tr key={l.item} className={on === i ? "on" : undefined}>
                <td>{l.item}</td>
                <td>{l.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="why" aria-live="polite">
          {lines[on].why}
        </p>
      </div>
    </div>
  );
}
export function FreeTrial() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "bad" | "done">("idle");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? "done" : "bad");
  }
  const message = {
    idle: "Your first five invoices are free. No card needed.",
    bad: "Enter an email address like name@example.com.",
    done: "That works. This is a sample page, so nothing was sent or saved.",
  }[state];
  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="sn-email" className="sr-only">
        Email address
      </label>
      <input
        id="sn-email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setState("idle");
        }}
        aria-invalid={state === "bad"}
        aria-describedby="sn-msg"
      />
      <button className="g-btn g-btn-primary g-btn-lg" type="submit">
        Start free
      </button>
      <p id="sn-msg" className={state === "bad" ? "msg bad" : "msg"} role="status">
        {message}
      </p>
    </form>
  );
}
