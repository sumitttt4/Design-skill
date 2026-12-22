import blog from "../generated/blog.json";

// Written by scripts/prepare-docs.mjs from content/blog/*.md, newest first.
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  topic: string;
  image?: string;
  minutes: number;
  sections: [string, string][];
  html: string;
};
export const posts = blog as unknown as Post[];
export const site = "https://designskill.site";
export const longDate = (date: string) =>
  new Date(date + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
