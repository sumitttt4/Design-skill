import type { Metadata } from "next";
import "@fontsource/anton/400.css";
import "@fontsource-variable/inter";
import "../../../skills/design-skill/assets/starter.css";
import { ExampleBar, DesignNotes } from "../example-frame";
import { Programme } from "./programme";
import "./low-tide.css";
export const metadata: Metadata = {
  title: "Low Tide example",
  description: "A fictional film festival on a beach, timed by the tide. Designed with Design Skill.",
  alternates: { canonical: "/examples/low-tide" },
};
const headline = (
  <>
    Films until the
    <br />
    sea comes in
  </>
);
// The waterline that crosses the headline. The tide variable lifts it into place on load.
const wave = Array.from({ length: 49 }, (_, k) => {
  const u = (k / 48) * Math.PI;
  const y = Math.sin(u * 5) * 7 + Math.sin(u * 11 + 1) * 3;
  return `${((k / 48) * 100).toFixed(2)}% calc(var(--lt-tide) + ${y.toFixed(1)}px)`;
}).join(",");
export default function LowTideExample() {
  return (
    <>
      <ExampleBar slug="low-tide" />
      <div className="g lt" data-direction="bold">
        <header className="g-header">
          <div className="g-wrap">
            <a className="g-logo" href="#top">
              Low Tide
            </a>
            <nav className="g-nav" aria-label="Low Tide">
              <a href="#films">Films</a>
              <a href="#travel">Getting here</a>
            </nav>
            <a className="g-btn g-btn-primary" href="#tickets">
              Get tickets
            </a>
          </div>
        </header>
        <main id="top">
          <section>
            <div className="title">
              <h1>{headline}</h1>
              <div className="under" aria-hidden="true" style={{ clipPath: `polygon(${wave},100% 101%,0 101%)` }}>
                <span>{headline}</span>
              </div>
            </div>
            <div className="info">
              <div className="g-wrap">
                <b>
                  4 to 6 September
                  <br />
                  Marram Bay beach
                </b>
                <p>
                  Nine films on a screen in the sand. We start at low water and stop when the waves reach the
                  front row.
                </p>
                <div className="g-actions">
                  <a className="g-btn g-btn-primary g-btn-lg" href="#tickets">
                    Get tickets
                  </a>
                  <a className="g-btn g-btn-secondary g-btn-lg" href="#films">
                    See the films
                  </a>
                </div>
              </div>
            </div>
          </section>
          <Programme />
          <section className="get" id="travel">
            <div className="g-wrap">
              <h2>Ten minutes from the train</h2>
              <dl>
                <dt>Train</dt>
                <dd>Marram Bay station, then down the bank to the pier. A late train waits for the last film.</dd>
                <dt>Bring</dt>
                <dd>A blanket and a coat. The sand is cold after ten.</dd>
                <dt>If it rains</dt>
                <dd>We carry on. If the wind is too strong for the screen, you get your money back.</dd>
                <dt>Access</dt>
                <dd>Matting runs from the slipway to the front row. Beach wheelchairs are free to borrow.</dd>
              </dl>
            </div>
          </section>
        </main>
        <footer className="last">
          <p className="big" aria-hidden="true">
            See you at low water
          </p>
          <div className="sub">
            <div className="g-wrap">
              Low Tide is a sample event. The beach, films, times and prices are invented.
            </div>
          </div>
        </footer>
      </div>
      <DesignNotes slug="low-tide" />
    </>
  );
}
