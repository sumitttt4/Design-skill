import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Header, Footer } from "./components/shell";
import { CopyCode, CopyInline } from "./components/controls";
import { BeforeAfter } from "./components/before-after";
import { SkillStack } from "./components/skill-stack";
import { SkillWindow } from "./components/skill-window";
import { earlierExamples, examples } from "./examples/data";
import libraryNav from "./generated/library-nav.json";
import "./landing.css";

const install = "npx skills add sumitttt4/Design-skill";
const firstWords =
  "Use Design Skill to improve this page. Look at it first and keep our fonts, colours and logo.";
const referenceCount = libraryNav.filter((x) => x.file.includes("/references/")).length;
const kitCount = libraryNav.filter((x) => x.file.endsWith(".css")).length;

const faqs = [
  [
    "What is Design Skill?",
    `A free, MIT-licensed frontend design skill for AI coding assistants: one SKILL.md entry point, ${referenceCount} focused Markdown guides, ${kitCount} CSS kits and a checker script.`,
  ],
  [
    "Which assistants does it work with?",
    "Any assistant that reads Markdown skills or project instructions, including Claude Code, Cursor, Windsurf, Codex and Antigravity. Agents can also read https://designskill.site/llms.txt directly.",
  ],
  [
    "Will it change my brand?",
    "No. An existing brand and design system come first, and it keeps them unless you ask for a redesign. New projects choose from thirteen style directions matched to the audience and task.",
  ],
  [
    "What does the checker run on my machine?",
    "One Node script with no dependencies. It reads the files and opens the URLs you pass it, and changes nothing. Page checks use Playwright if your project has it; otherwise they are reported as skipped.",
  ],
  [
    "Can it judge whether a design is good?",
    "Not by script. The checker finds measurable failures and common generated-page habits. Hierarchy and composition still need the assistant, and you, to look at the screen.",
  ],
  [
    "Do I need Glaze UI?",
    "No. Glaze UI (glazeui.xyz) is a free Apache-2.0 shadcn/ui registry from the same author. The skill can use it on new React projects and otherwise works with your own stack.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Design Skill",
      url: "https://designskill.site/",
      description:
        "Open-source frontend design skill for AI coding assistants.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Design Skill",
      alternateName: ["Glyph Skill", "design-skill"],
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Cross-platform",
      url: "https://designskill.site/",
      downloadUrl: "https://github.com/sumitttt4/Design-skill",
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: {
        "@type": "Person",
        name: "Sumit Sharma",
        url: "https://sumit-pfp.vercel.app/",
        sameAs: ["https://github.com/sumitttt4", "https://x.com/sumitthq", "https://glazeui.xyz"],
      },
      description: `Open-source Markdown frontend design skill for AI coding assistants with ${referenceCount} focused references, ${kitCount} CSS kits and a checker for rendered pages.`,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const points = [
  [
    "Selective context",
    "Each task reads one to four guides, plus the two that always apply. The rest of the library stays out of context.",
  ],
  [
    "Paired with Glaze UI",
    "New React projects can use 160+ free shadcn/ui components in Normal, Glass, Frost and Aurora finishes.",
  ],
  [
    "Four request modes",
    "Start with /design-skill design, audit, vibe or prompt, or say what you want in plain language.",
  ],
  [
    "A checker for the result",
    "One Node script measures contrast, focus, overflow and common generated-page habits on the rendered page.",
  ],
];

// Faint construction lines behind the product window.
function Drawing() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M720 0V900M0 84H1440M80 0V900M1360 0V900" strokeDasharray="2 7" />
      <circle cx="720" cy="1134" r="1120" />
      <circle cx="720" cy="1134" r="1010" strokeDasharray="1 9" />
      <path d="M72 84h16M80 76v16M1352 84h16M1360 76v16M712 84h16" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <main id="main" className="landing paper">
        <section className="l-hero">
          <div className="l-band" aria-hidden="true" />
          <div className="l-wrap">
            <div className="l-hero-grid">
              <div>
                <h1 className="l-display">Real interface craft for coding agents.</h1>
                <div className="l-hero-actions">
                  <CopyInline text={install} />
                  <Link className="l-btn l-btn-primary" href="/docs">
                    Read the docs
                  </Link>
                </div>
              </div>
              <div className="l-hero-aside">
                <p className="l-lede">
                  One Markdown entry point and {referenceCount} focused guides that help Claude
                  Code, Cursor, Codex and Antigravity build interfaces with care, paired with{" "}
                  <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                    Glaze UI
                  </a>
                  .
                </p>
              </div>
            </div>
            <dl className="l-spec-strip" aria-label="What is in the skill">
              <div>
                <dt className="l-cap">Focused guides</dt>
                <dd>{referenceCount}</dd>
              </div>
              <div>
                <dt className="l-cap">Style directions</dt>
                <dd>13</dd>
              </div>
              <div>
                <dt className="l-cap">Glaze UI parts</dt>
                <dd>160+</dd>
              </div>
              <div>
                <dt className="l-cap">License</dt>
                <dd>MIT</dd>
              </div>
            </dl>
          </div>
          <div className="l-hero-panel">
            <div className="l-horizon" aria-hidden="true">
              <Drawing />
            </div>
            <div className="l-wrap">
              <SkillWindow referenceCount={referenceCount} kitCount={kitCount} />
            </div>
          </div>
        </section>

        <section id="compare" className="l-section">
          <div className="l-wrap">
            <BeforeAfter />
          </div>
        </section>

        <section id="workflow" className="l-section">
          <div className="l-wrap">
            <div className="l-head-split" id="glaze">
              <h2 className="l-h2">Five layers, loaded on demand.</h2>
              <p>
                Pick a layer to see which guides the assistant loads, or point your agent at{" "}
                <Link href="/llms">/llms</Link>.
              </p>
            </div>

            <SkillStack />

            <div className="points">
              {points.map(([title, detail]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="examples" className="l-section">
          <div className="l-wrap">
            <div className="l-head-split">
              <h2 className="l-h2">Three briefs, three different looks.</h2>
              <div className="l-head-links">
                <p>Built with the skill from a short brief. The brands are invented, the pages work: open one and press things.</p>
                <div className="l-inline-links">
                  <Link href="/examples/directions">13 starter directions</Link>
                  {earlierExamples.map((e) => (
                    <Link key={e.slug} href={`/examples/${e.slug}`}>
                      {e.name}
                    </Link>
                  ))}
                  <Link href="/examples/console">Relay</Link>
                </div>
              </div>
            </div>

            <div className="l-showcase">
              {examples.map((e, i) => (
                <article key={e.slug} className="l-show-card">
                  <Link className="l-show-shot" href={`/examples/${e.slug}`} tabIndex={-1} aria-hidden="true">
                    <img
                      src={`/examples/${e.slug}${i === 0 ? "-tall" : ""}.webp`}
                      alt=""
                      width={i === 0 ? 1000 : 1200}
                      height={i === 0 ? 1180 : 712}
                      loading="lazy"
                    />
                  </Link>
                  <div className="l-show-body">
                    <span className="l-show-kind">{e.kind}</span>
                    <h3>
                      <Link href={`/examples/${e.slug}`}>{e.name}</Link>
                    </h3>
                    <p>{e.chosen}</p>
                    <div className="l-show-links">
                      <Link href={`/examples/${e.slug}`}>
                        Open example <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                      <Link href={`/examples/${e.slug}#design-notes`}>Design notes</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="l-section l-faq-section">
          <div className="l-wrap l-faq-grid">
            <div className="l-faq-lead">
              <h2 className="l-h2">Questions</h2>
              <p>
                Everything is plain Markdown under the MIT license. Read the{" "}
                <Link href="/docs">full library</Link> or the files on GitHub.
              </p>
            </div>
            <div className="l-faq">
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="install" className="l-cta l-night">
          <div className="l-horizon" aria-hidden="true" />
          <div className="l-wrap">
            <h2 className="l-h2">Give your next build real taste.</h2>
            <p className="l-lede">
              One command to install it, then one message to your agent.
            </p>
            <div className="l-cta-cmds">
              <CopyCode label="1. Run this in your project folder" text={install} />
              <CopyCode label="2. Start a new chat and say this" text={firstWords} />
            </div>
            <p className="l-cta-hint">
              Shortcut: type <code>/design-skill</code> in Claude Code, Cursor or Antigravity,{" "}
              <code>$design-skill</code> in Codex, <code>@design-skill</code> in Windsurf.
            </p>
            <div className="l-actions">
              <Link className="l-btn l-btn-primary" href="/docs/installation">
                Installation guide
              </Link>
              <a className="l-btn l-btn-secondary" href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                Explore Glaze UI <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
