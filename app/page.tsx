import Link from "next/link";
import "@fontsource/anton/400.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/figtree";
import "@fontsource-variable/public-sans";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { Header, Footer } from "./components/shell";
import { CopyInline } from "./components/controls";
import { DirectionStage } from "./components/direction-stage";
import { GateDemo } from "./components/gate-demo";
import { PromptList } from "./components/prompt-list";
import { CtaShader } from "./components/shaders";
import { examples, productExample } from "./examples/data";
import libraryNav from "./generated/library-nav.json";
import routes from "./generated/routes.json";
import "../skills/design-skill/assets/starter.css";
import "./landing.css";
import "./components/direction-stage.css";

const install = "npx skills add sumitttt4/Glyph-Skill";
const glazeInstall = "npx shadcn@latest add sumitttt4/glazeui/glaze#main";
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
      downloadUrl: "https://github.com/sumitttt4/Glyph-Skill",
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

const thousands = (n: number) => `${(n / 1000).toFixed(1)}k`;

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <main id="main" className="landing">
        <section className="l-hero">
          <div className="l-wrap">
            <h1 className="l-display">Interfaces that don’t look generated.</h1>
            <div className="l-hero-row">
              <p className="l-lede">
                Design Skill is a free frontend design skill for Claude Code, Cursor, Codex and
                other coding assistants. It picks a direction that suits the product, builds it with
                real content, then checks the rendered page.
              </p>
              <div className="l-hero-actions">
                <CopyInline text={install} />
                <Link className="l-btn l-btn-primary l-btn-lg" href="/docs">
                  Read the docs
                </Link>
              </div>
            </div>
            <DirectionStage />
            <p className="stage-foot">
              Fictional brands, built for this page on the skill&apos;s own <code>starter.css</code>.{" "}
              <Link href="/examples/directions">See all thirteen directions</Link>
            </p>
          </div>
        </section>

        <section id="gate" className="l-section">
          <div className="l-wrap">
            <h2 className="l-h2">It checks its own work.</h2>
            <p>
              A script ships with the skill. It scans the source for generated-page habits, then
              measures contrast, overflow and keyboard focus on the page itself.
            </p>
            <GateDemo />
            <p className="gate-note">
              Both pages are written by hand for the same brief, to show what the checker catches.
              They are not model output or a benchmark. The findings are the script&apos;s real report.
            </p>
          </div>
        </section>

        <section id="workflow" className="l-section">
          <div className="l-wrap">
            <h2 className="l-h2">It reads what the job needs.</h2>
            <p>
              The library holds {referenceCount} guides. <code>SKILL.md</code> sends the assistant to
              one to four of them, so the rest never touches your context window.
            </p>
            <table className="routes">
              <thead>
                <tr>
                  <th scope="col">You ask for</th>
                  <th scope="col">It reads</th>
                  <th scope="col">Tokens, roughly</th>
                </tr>
              </thead>
              <tbody>
                {routes.routes.map((r) => (
                  <tr key={r.task}>
                    <td>{r.task}</td>
                    <td>
                      {r.read.map((f, i) => (
                        <span key={f.file}>
                          {i > 0 && ", "}
                          <Link href={f.href}>{f.label}</Link>
                        </span>
                      ))}
                    </td>
                    <td className="routes-cost">
                      <span
                        className="routes-bar"
                        aria-hidden="true"
                        style={{ "--w": `${(r.tokens / routes.all) * 100}%` } as React.CSSProperties}
                      />
                      {thousands(r.tokens)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>Everything, for comparison</td>
                  <td />
                  <td className="routes-cost">
                    <span className="routes-bar" aria-hidden="true" style={{ "--w": "100%" } as React.CSSProperties} />
                    {thousands(routes.all)}
                  </td>
                </tr>
              </tfoot>
            </table>
            <p className="gate-note">
              Each row includes the entry point and the two closing checks. Estimated at four
              characters a token; optional extras add more.
            </p>
          </div>
        </section>

        <section id="examples" className="l-section">
          <div className="l-wrap">
            <h2 className="l-h2">Four full examples to pick apart.</h2>
            <p>
              Each is a working page with its brief, the directions it rejected and the checks it
              passed. The products are fictional.
            </p>
            <div className="l-showcase">
              {[...examples, productExample].map((e) => (
                <article key={e.slug} className="l-show-card">
                  <Link className="l-show-shot" href={`/examples/${e.slug}`} tabIndex={-1} aria-hidden="true">
                    <img src={`/examples/${e.slug}.webp`} alt="" width={1200} height={800} loading="lazy" />
                  </Link>
                  <h3>
                    <Link href={`/examples/${e.slug}`}>{e.name}</Link>
                    <span>{e.kind}</span>
                  </h3>
                  <p>{e.chosen}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="l-section">
          <div className="l-wrap">
            <div className="l-faq-grid">
              <div className="l-faq-lead">
                <h2 className="l-h2">Questions</h2>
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
          </div>
        </section>

        <section id="install" className="l-section">
          <div className="l-wrap">
            <div className="l-start">
              <div className="l-start-art" aria-hidden="true">
                <CtaShader />
              </div>
              <div className="l-start-lead">
                <h2 className="l-h2">Try it on a real screen.</h2>
                <p>Install once, then ask in plain words. No API key and nothing running in the background.</p>
                <CopyInline text={install} />
                <p className="l-start-guide">
                  <Link href="/docs/installation">Installation guide</Link>
                </p>
              </div>
              <PromptList />
            </div>
            <div className="l-glaze" id="glaze">
              <div>
                <h3>Building in React?</h3>
                <p>
                  <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">Glaze UI</a>{" "}
                  is our free shadcn/ui registry: interface, AI and voice components in four finishes.
                  The skill knows how to use it, and works just as well without it.
                </p>
              </div>
              <CopyInline text={glazeInstall} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
