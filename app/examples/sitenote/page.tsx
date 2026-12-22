import type { Metadata } from "next";
import "@fontsource-variable/public-sans";
import "../../../skills/design-skill/assets/starter.css";
import { ExampleBar, DesignNotes } from "../example-frame";
import { FreeTrial, SayIt } from "./parts";
import "./sitenote.css";
export const metadata: Metadata = {
  title: "Sitenote example",
  description: "A fictional voice invoicing app for electricians, designed with Design Skill.",
  alternates: { canonical: "/examples/sitenote" },
};
const invoice = [
  ["Consumer unit, 10 way", "£186.00"],
  ["Double socket, 2", "£24.00"],
  ["Labour, 5 hours", "£275.00"],
  ["Total", "£485.00"],
];
const copies = [
  {
    tone: "w",
    title: "White goes to the customer",
    text: "A link that opens on any phone. They pay by card or transfer.",
    lead: "£485.00 due",
    rows: [["Sent", "17:43"], ["Opened", "17:51"], ["Reminder, if needed", "16 September"]],
  },
  {
    tone: "y",
    title: "Yellow stays with you",
    text: "Every job by address, with photos and certificates attached.",
    lead: "14 Orchard Road",
    rows: [["Consumer unit", "9 Sep 2025"], ["Outside light", "4 Mar 2024"], ["Shower circuit", "18 Nov 2022"]],
  },
  {
    tone: "p",
    title: "Pink goes to your accountant",
    text: "One file on the first of the month. No carrier bag of receipts.",
    lead: "August",
    rows: [["31 invoices", "£9,870.00"], ["Materials", "£3,214.60"], ["Unpaid, 2", "£640.00"]],
  },
];
export default function SitenoteExample() {
  return (
    <>
      <ExampleBar slug="sitenote" />
      <div className="g sn">
        <header className="g-header">
          <div className="g-wrap">
            <a className="g-logo" href="#top">
              Sitenote
            </a>
            <nav className="g-nav" aria-label="Sitenote">
              <a href="#say">How it works</a>
              <a href="#price">Price</a>
            </nav>
            <a className="g-btn g-btn-primary" href="#start">
              Try it free
            </a>
          </div>
        </header>
        <main id="top">
          <section className="hero">
            <div className="g-wrap">
              <div className="copy">
                <h1 className="g-display">Say the job. Send the invoice.</h1>
                <p className="g-lede">
                  For electricians who do the paperwork in the van. Talk for twenty seconds. Sitenote fills
                  in the book, using your own prices.
                </p>
                <div className="g-actions">
                  <a className="g-btn g-btn-primary g-btn-lg" href="#start">
                    Send your first invoice
                  </a>
                  <a className="g-btn g-btn-secondary g-btn-lg" href="#say">
                    See it written
                  </a>
                </div>
                <p className="note">This one took 19 seconds to say, on Tuesday at 17:42.</p>
              </div>
              <div
                className="book"
                role="img"
                aria-label="A duplicate invoice book. The top sheet is invoice 0218 for Mrs Hale, total £485. Yellow and pink copies sit underneath."
              >
                <div className="sheet s3" />
                <div className="sheet s2" />
                <div className="sheet s1">
                  <div className="top">
                    <b>Invoice</b>
                    <i>0218</i>
                  </div>
                  <dl>
                    <dt>To</dt>
                    <dd>Mrs Hale</dd>
                    <dt>Address</dt>
                    <dd>14 Orchard Road</dd>
                    <dt>Date</dt>
                    <dd>9 September</dd>
                  </dl>
                  <table className="lines">
                    <tbody>
                      {invoice.map(([item, price]) => (
                        <tr key={item}>
                          <td>{item}</td>
                          <td>{price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
          <section className="g-section" id="say">
            <div className="g-wrap">
              <SayIt />
            </div>
          </section>
          <section className="g-section" data-ground="raised">
            <div className="g-wrap">
              <h2 className="g-h2 three">Three copies, same as the book you use now</h2>
              <div className="copies">
                {copies.map((c) => (
                  <div key={c.tone} className={`sheet ${c.tone}`}>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <p className="real">
                      <b>{c.lead}</b>
                    </p>
                    <ul>
                      {c.rows.map(([label, value]) => (
                        <li key={label}>
                          {label} <span>{value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section className="g-section" id="price">
            <div className="g-wrap price">
              <strong>£9</strong>
              <ul>
                <li>A month, for as many invoices as you like</li>
                <li>Your first five invoices are free</li>
                <li>No signal? It keeps the recording and sends it later</li>
              </ul>
            </div>
          </section>
          <section className="end" id="start">
            <div className="g-wrap">
              <div>
                <h2>Tonight’s invoice, sent before you start the engine.</h2>
                <FreeTrial />
                <p className="small">Sitenote is a sample product. The people and prices are invented.</p>
              </div>
              <div className="stamp">
                <b>PAID</b>11 September, 08:14
              </div>
            </div>
          </section>
        </main>
      </div>
      <DesignNotes slug="sitenote" />
    </>
  );
}
