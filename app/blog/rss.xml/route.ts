import { posts, site } from "../posts";

export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = posts.map(
    (p) => `<item>
<title>${esc(p.title)}</title>
<link>${site}/blog/${p.slug}</link>
<guid isPermaLink="true">${site}/blog/${p.slug}</guid>
<pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate>
<description>${esc(p.description)}</description>
</item>`,
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Design Skill blog</title>
<link>${site}/blog</link>
<atom:link href="${site}/blog/rss.xml" rel="self" type="application/rss+xml"/>
<description>Guides and tests on getting better interfaces from AI coding agents.</description>
<language>en</language>
${items.join("\n")}
</channel></rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
