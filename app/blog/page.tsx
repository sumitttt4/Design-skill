import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../components/shell";
import { longDate, posts } from "./posts";
import "../docs/docs.css";
import "./blog.css";

const title = "Blog: Better Interfaces from AI Coding Agents";
const description =
  "Guides and tests from building Design Skill: how to stop generic AI UI, choose a design skill, keep decisions in DESIGN.md and check a page before it ships.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: { type: "website", url: "/blog", title, description, images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function BlogIndex() {
  const [lead, ...rest] = posts;
  return (
    <div className="docs-site paper blog">
      <Header page="blog" />
      <main id="main">
        <header className="blog-mast">
          <h1>What we learn making agents design better</h1>
          <p>
            Guides, tests and mistakes from building Design Skill. <a href="/blog/rss.xml">RSS feed</a>
          </p>
        </header>
        <Link className="blog-lead" href={`/blog/${lead.slug}`}>
          <img src={lead.image} alt="" width={1900} height={641} />
          <span className="blog-meta">
            {lead.topic}, {lead.minutes} min
          </span>
          <h2>{lead.title}</h2>
          <p>{lead.description}</p>
        </Link>
        <ul className="blog-list">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <span className="blog-meta">
                  {post.topic}, {post.minutes} min
                </span>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="blog-dates">Latest post: {longDate(lead.date)}</p>
      </main>
      <Footer />
    </div>
  );
}
