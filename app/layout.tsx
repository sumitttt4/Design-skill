import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import "./paper.css";

const siteUrl = "https://designskill.site";

export const metadata: Metadata = {
  title: {
    default: "Design Skill: Frontend Design Judgment for AI Coding Assistants",
    template: "%s | Design Skill",
  },
  description:
    "Open-source frontend design skill for AI coding assistants. It routes each task to a few focused guides, picks a direction that suits the product, and checks the rendered page.",
  keywords: [
    "Design Skill",
    "Glyph Skill",
    "AI coding assistant design skill",
    "frontend design skill",
    "Claude Code design skill",
    "Cursor design skill",
    "Glaze UI",
    "shadcn ui components",
    "UI audit rubric",
    "anti-slop frontend",
  ],
  authors: [{ name: "Sumit Sharma", url: "https://sumit-pfp.vercel.app/" }],
  creator: "Sumit Sharma",
  publisher: "Design Skill",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Design Skill",
    title: "Design Skill: Frontend Design Judgment for AI Coding Assistants",
    description:
      "A free design skill for Claude Code, Cursor, Codex and other coding assistants. It picks a direction that suits the product, then checks the rendered page.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Design Skill, the name filled with gold sand. Real interface craft for coding agents.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@sumitthq",
    title: "Design Skill: Frontend Design Judgment for AI Coding Assistants",
    description:
      "Real interface craft for coding agents. A free design skill for coding assistants, with a checker for the rendered page.",
    images: [
      {
        url: "/og.jpg",
        alt: "Design Skill, the name filled with gold sand. Real interface craft for coding agents.",
      },
    ],
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('ds-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}})()`;

// Snow falls from 1 December to 6 January, unless the visitor turned it off or prefers less motion.
const snowScript = `(function(){var n=new Date(),m=n.getMonth();if(m!==11&&!(m===0&&n.getDate()<7))return;var s=null;try{s=localStorage.getItem('ds-snow')}catch(e){}document.documentElement.dataset.snow=s==='on'||s==='off'?s:matchMedia('(prefers-reduced-motion:reduce)').matches?'off':'on'})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + ";" + snowScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
