import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "./components/shell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="paper lost l-night">
        <div className="l-horizon" aria-hidden="true" />
        <h1>This page is not here.</h1>
        <p>The address may be mistyped or out of date. Try one of these.</p>
        <div className="lost-actions">
          <Link className="l-btn l-btn-primary" href="/docs">
            Documentation
          </Link>
          <Link className="l-btn l-btn-secondary" href="/docs/library">
            Skill library
          </Link>
          <Link className="l-btn l-btn-secondary" href="/">
            Home
          </Link>
        </div>
      </main>
    </>
  );
}
