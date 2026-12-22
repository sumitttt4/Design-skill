import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyInline } from "../../components/controls";
import { Footer, Header } from "../../components/shell";
import { longDate, posts, site } from "../posts";
import "../../docs/docs.css";
import "../blog.css";

type Props = { params: Promise<{ slug: string }> };
const author = { name: "Sumit Sharma", url: "https://sumit-pfp.vercel.app/" };

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const { title, description, date } = post;
  const images = [{ url: `/blog/og/${slug}.png`, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", url: `/blog/${slug}`, title, description, publishedTime: date, authors: [author.url], images },
    twitter: { card: "summary_large_image", creator: "@sumitthq", title, description, images },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const index = posts.findIndex((p) => p.slug === slug);
  const post = posts[index];
  if (!post) notFound();
  const url = `${site}/blog/${slug}`;
  const more = [1, 2, 3].map((n) => posts[(index + n) % posts.length]);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        author: { "@type": "Person", ...author },
        image: `${site}/blog/og/${slug}.png`,
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  return (
    <div className="docs-site paper blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <Header page="blog" />
      <main id="main">
        <article>
          <header className="post-head">
            <p className="blog-meta">
              <Link href="/blog">Blog</Link> / {post.topic}
            </p>
            <h1>{post.title}</h1>
            <p className="post-lede">{post.description}</p>
            <p className="blog-meta">
              <a href={author.url}>{author.name}</a>, <time dateTime={post.date}>{longDate(post.date)}</time>,{" "}
              {post.minutes} min read
            </p>
          </header>
          <div className="post-layout">
            <aside className="post-toc">
              <nav aria-label="On this page">
                <strong>On this page</strong>
                {post.sections.map(([id, label]) => (
                  <a key={id} href={`#${id}`} dangerouslySetInnerHTML={{ __html: label }} />
                ))}
              </nav>
            </aside>
            <div className="doc-section doc-md post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
          </div>
        </article>
        <section className="post-end">
          <div>
            <h2>Try the skill on your next page</h2>
            <p>Free and MIT licensed. Works with Claude Code, Cursor, Codex and other agents that read skills.</p>
            <CopyInline text="npx skills add sumitttt4/Design-skill" />
          </div>
          <nav aria-label="More posts">
            <h2>Read next</h2>
            {more.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`}>
                {p.title}
              </Link>
            ))}
          </nav>
        </section>
      </main>
      <Footer />
    </div>
  );
}
