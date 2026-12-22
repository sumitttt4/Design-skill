"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Menu,
  Search,
  X,
} from "lucide-react";
import { Header } from "./shell";
import { CopyInline } from "./controls";
import { CopyPage } from "./copy-page";
import { LayerKey } from "./layer-key";
import {
  docPages,
  hrefFor,
  layerOf,
  legacyAnchors,
  libraryGroups,
  rawFor,
} from "../docs/navigation";

const repo = "https://github.com/sumitttt4/Design-skill";
const guideGroups = Array.from(new Set(docPages.filter((x) => !x.file).map((x) => x.group)));
export function DocsFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const slug = pathname.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  const page = docPages.find((x) => x.slug === slug) || docPages[0];
  const index = docPages.indexOf(page);
  const [menu, setMenu] = useState(false);
  const [outline, setOutline] = useState(false);
  const [active, setActive] = useState<string>("");
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [shortcut, setShortcut] = useState("Ctrl K");
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.userAgent)) setShortcut("⌘ K");
  }, []);
  useEffect(() => {
    setMenu(false);
    setOutline(false);
    setActive(page.sections[0][0]);
  }, [pathname, page, router]);
  useEffect(() => {
    function redirectLegacy() {
      if (pathname === "/docs" || pathname === "/docs/") {
        const target = legacyAnchors[location.hash.slice(1)];
        if (target) router.replace(target);
      }
    }
    redirectLegacy();
    addEventListener("hashchange", redirectLegacy);
    return () => removeEventListener("hashchange", redirectLegacy);
  }, [pathname, router]);
  useEffect(() => {
    let frame = 0;
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current: string = page.sections[0][0];
        for (const [id] of page.sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 160) current = id;
        }
        if (
          scrollY > 0 &&
          innerHeight + scrollY >= document.documentElement.scrollHeight - 8
        )
          current = page.sections.at(-1)![0];
        setActive(current);
      });
    }
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [page]);
  // Keep the current page visible in a sidebar taller than the window.
  useEffect(() => {
    const side = document.getElementById("docs-navigation");
    const here = side?.querySelector<HTMLElement>('a[aria-current="page"]');
    if (side && here) side.scrollTop = here.offsetTop - side.clientHeight / 2;
  }, [pathname]);
  function openSearch() {
    setQuery("");
    dialog.current?.showModal();
  }
  useEffect(() => {
    function hotkey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenu(false);
        setOutline(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialog.current?.open ? dialog.current.close() : openSearch();
      }
    }
    addEventListener("keydown", hotkey);
    return () => removeEventListener("keydown", hotkey);
  }, []);
  const q = query.trim().toLowerCase();
  const results = docPages
    .flatMap((p) => [
      { label: p.title, detail: p.description, href: hrefFor(p.slug) },
      ...p.sections.map(([id, label]) => ({
        label,
        detail: p.title,
        href: hrefFor(p.slug) + "#" + id,
      })),
    ])
    .filter((x) => !q || (x.label + " " + x.detail).toLowerCase().includes(q));
  // Arrow keys walk the results; Up from the first one returns to the field.
  function moveInResults(e: React.KeyboardEvent<HTMLDialogElement>) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const stops = Array.from(
      e.currentTarget.querySelectorAll<HTMLElement>("input, .search-results > a"),
    );
    const next = stops.indexOf(document.activeElement as HTMLElement) + (e.key === "ArrowDown" ? 1 : -1);
    if (!stops[next]) return;
    e.preventDefault();
    stops[next].focus();
  }
  const link = (x: (typeof docPages)[number]) => (
    <Link
      key={x.slug}
      href={hrefFor(x.slug)}
      aria-current={x.slug === slug ? "page" : undefined}
      onClick={() => setMenu(false)}
    >
      {x.title}
    </Link>
  );
  const home = page.slug === "";
  return (
    <div className="docs-site paper">
      <Header
        docs
        search={
          <button
            ref={trigger}
            className="docs-search-trigger"
            aria-label="Search documentation"
            onClick={openSearch}
          >
            <Search size={15} aria-hidden="true" />
            <span>Search</span>
            <kbd>{shortcut}</kbd>
          </button>
        }
      />
      <div className="docs-mobile-bar">
        <button
          onClick={() => {
            setMenu(!menu);
            setOutline(false);
          }}
          aria-expanded={menu}
          aria-controls="docs-navigation"
        >
          <Menu size={16} /> Documentation <ChevronDown size={14} />
        </button>
        <button
          onClick={() => {
            setOutline(!outline);
            setMenu(false);
          }}
          aria-expanded={outline}
          aria-controls="page-outline"
        >
          On this page <ChevronDown size={14} />
        </button>
      </div>
      {home ? (
        <section className="docs-mast l-night" aria-labelledby="docs-title">
          <div className="l-horizon" aria-hidden="true" />
          <h1 id="docs-title">Documentation</h1>
          <p>Install the skill, learn how a request runs, and read every file your assistant loads.</p>
          <div className="docs-mast-actions">
            <CopyInline text="npx skills add sumitttt4/Design-skill" />
            <Link className="l-btn l-btn-primary" href="/docs/installation">
              Installation
            </Link>
          </div>
        </section>
      ) : (
        <div className="l-band docs-band" aria-hidden="true" />
      )}
      <div className={`docs-layout ${home ? "is-home" : ""}`}>
        <aside
          className={`docs-sidebar ${menu ? "is-open" : ""}`}
          id="docs-navigation"
        >
          <nav aria-label="Documentation">
            {guideGroups.slice(0, 2).map((group) => (
              <div className="nav-group" key={group}>
                <span>{group}</span>
                {docPages.filter((x) => x.group === group && !x.file).map(link)}
              </div>
            ))}
            <div className="nav-group nav-library">
              <span>The five layers</span>
              {libraryGroups.map((group) => (
                <details
                  key={group + (page.group === group)}
                  data-layer={layerOf(group)}
                  open={page.group === group && Boolean(page.file)}
                >
                  <summary>
                    <LayerKey />
                    {group}
                    <ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  {docPages.filter((x) => x.group === group && x.file).map(link)}
                </details>
              ))}
            </div>
            {guideGroups.slice(2).map((group) => (
              <div className="nav-group" key={group}>
                <span>{group}</span>
                {docPages.filter((x) => x.group === group && !x.file).map(link)}
              </div>
            ))}
          </nav>
        </aside>
        <main id="main" className="docs-main">
          {!home && (
            <header className="docs-intro" data-layer={page.layer}>
              <p className="docs-breadcrumb">
                {page.layer && <LayerKey />}
                {page.group}
              </p>
              <h1>{page.title}</h1>
              <p className="docs-lede">{page.description}</p>
              {page.file && (
                <div className="doc-tools">
                  <CopyPage
                    href={rawFor(page.file)}
                    label={page.file.endsWith(".md") ? "Copy Markdown" : "Copy file"}
                  />
                  <a className="doc-tool" href={rawFor(page.file)}>
                    <Code2 size={15} aria-hidden="true" /> Raw file
                  </a>
                  <a className="doc-tool" href={`${repo}/blob/main/${page.file}`}>
                    GitHub <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              )}
            </header>
          )}
          {children}
          <nav aria-label="Previous and next guide" className="docs-pagination">
            {index > 0 ? (
              <Link href={hrefFor(docPages[index - 1].slug)}>
                <span>
                  <ArrowLeft size={14} /> Previous
                </span>
                {docPages[index - 1].title}
              </Link>
            ) : (
              <span />
            )}
            {index < docPages.length - 1 && (
              <Link href={hrefFor(docPages[index + 1].slug)}>
                <span>
                  Next <ArrowRight size={14} />
                </span>
                {docPages[index + 1].title}
              </Link>
            )}
          </nav>
          <footer className="docs-footer">
            <span>
              Built by <a href="https://sumit-pfp.vercel.app/">Sumit Sharma</a>, MIT licensed
            </span>
            <a href={repo}>Source on GitHub</a>
          </footer>
        </main>
        <aside
          className={`docs-toc ${outline ? "is-open" : ""}`}
          id="page-outline"
        >
          <nav aria-label="On this page">
            <strong>On this page</strong>
            {page.sections.map(([id, label]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={id === active ? "location" : undefined}
                onClick={() => setOutline(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </aside>
      </div>
      <dialog
        className="docs-search-dialog"
        ref={dialog}
        aria-label="Search documentation"
        onClose={() => trigger.current?.focus()}
        onKeyDown={moveInResults}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="search-dialog-top">
          <Search size={18} />
          <input
            autoFocus
            aria-label="Search documentation titles and sections"
            placeholder="Search guides and sections…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            aria-label="Close search"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
        <p className="search-scope">Titles and sections across every guide</p>
        <div className="search-results">
          {results.length ? (
            results.map((x) => (
              <Link
                key={x.href}
                href={x.href}
                onClick={() => dialog.current?.close()}
              >
                <span>
                  {x.label}
                  <small>{x.detail}</small>
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            ))
          ) : (
            <p role="status">
              No matching guides. Try “install”, “motion” or “files”.
            </p>
          )}
        </div>
        <div className="search-dialog-foot">
          Arrow keys to move, Enter to open, Esc to close
        </div>
      </dialog>
    </div>
  );
}
