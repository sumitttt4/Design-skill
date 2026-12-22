import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ThemeControl } from "./controls";
import { GitHubStars } from "./github-stars";
// The mark: a D with an S cut through it. Same path as public/mark.svg and app/icon.svg.
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <path d="M8 8H32A24 24 0 0 1 50.32 16.5H28A9.75 9.75 0 0 0 28 36H36A1.75 1.75 0 0 1 36 39.5H8ZM54.8 24.5H28A1.75 1.75 0 0 0 28 28H36A9.75 9.75 0 0 1 36 47.5H8V56H32A24 24 0 0 0 54.8 24.5Z" />
    </svg>
  );
}
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Design Skill home">
      <Mark />
      <strong>Design Skill</strong>
    </Link>
  );
}
export function Header({
  docs = false,
  page = docs ? "docs" : undefined,
  search,
}: {
  docs?: boolean;
  page?: "docs" | "blog";
  search?: React.ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`site-header ${docs ? "docs-header" : ""}`}>
        <Brand />
        <nav aria-label="Main">
          <Link href="/#examples">Examples</Link>
          <Link href="/#workflow" className="how-link">
            How it works
          </Link>
          <Link href="/docs" aria-current={page === "docs" ? "page" : undefined}>
            Docs
          </Link>
          <Link href="/blog" aria-current={page === "blog" ? "page" : undefined}>
            Blog
          </Link>
          <a href="https://glazeui.xyz" className="how-link" target="_blank" rel="noopener noreferrer">
            Glaze UI <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </nav>
        <div className="header-end">
          {search}
          <a
            className="github-link"
            href="https://github.com/sumitttt4/Design-skill"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="gh-label">GitHub</span> <GitHubStars />
          </a>
          <ThemeControl />
        </div>
      </header>
    </>
  );
}
const projects = [
  {
    name: "IconsLab",
    href: "https://iconslab.site",
    image: "/projects/iconslab.webp",
    text: "Animated icons, stickers and soft interface sounds.",
  },
  {
    name: "Glaze Pro",
    href: "https://glazeui.xyz/pro",
    image: "/projects/glazepro.webp",
    text: "Finished React screens with every state built.",
  },
  {
    name: "Glyph",
    href: "https://glyph.software",
    image: "/projects/glyph.webp",
    text: "An AI design team for your logo, brand and home page.",
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <h2 className="footer-title">More from Sumit</h2>
      <ul className="footer-projects">
        {projects.map((project) => (
          <li key={project.name}>
            <a href={project.href}>
              <img src={project.image} alt="" width={960} height={600} loading="lazy" />
              <strong>
                {project.name} <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
              </strong>
              <span>{project.text}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="footer-word" aria-hidden="true">
        <Mark />
        Design Skill
      </p>
      <div className="footer-end">
        <span>
          Built by <a href="https://sumit-pfp.vercel.app/">Sumit Sharma</a>, MIT licensed
        </span>
        <nav aria-label="Footer">
          <Link href="/docs">Docs</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/examples/directions">Directions</Link>
          <Link href="/llms">llms.txt</Link>
          <a href="https://glazeui.xyz">Glaze UI</a>
          <a href="https://github.com/sumitttt4/Design-skill">GitHub</a>
          <a href="https://x.com/sumitthq">X</a>
        </nav>
      </div>
    </footer>
  );
}
