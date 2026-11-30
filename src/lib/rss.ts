import { getAllPosts } from "../data/allPosts";

const SITE = "https://linxira-os.github.io";

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function rssXml(lang: "zh" | "en"): Promise<string> {
  const posts = await getAllPosts();
  const zh = lang === "zh";
  const channelPath = zh ? "/zh/blog/" : "/en/blog/";
  const selfPath = zh ? "/rss.xml" : "/en/rss.xml";
  const items = posts
    .map((post) => {
      const title = zh ? post.zh.title : post.en.title;
      const desc = zh ? post.zh.desc : post.en.desc;
      const link = `${SITE}${zh ? `/zh/blog/${post.slug}/` : `/en/blog/${post.slug}/`}`;
      const pubDate = new Date(`${post.date}T00:00:00Z`).toUTCString();
      return [
        "    <item>",
        `      <title>${xmlEscape(title)}</title>`,
        `      <link>${xmlEscape(link)}</link>`,
        `      <guid isPermaLink="true">${xmlEscape(link)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <category>${xmlEscape(post.tag)}</category>`,
        `      <description>${xmlEscape(desc)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");
  const latest = posts[0]?.date;
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${zh ? "Linxira OS 博客" : "Linxira OS Blog"}</title>`,
    `    <link>${SITE}${channelPath}</link>`,
    `    <description>${zh ? "Linxira OS 项目公告、版本更新与技术文章" : "Linxira OS announcements, releases, and technical articles"}</description>`,
    `    <language>${zh ? "zh-CN" : "en-US"}</language>`,
    `    <atom:link href="${SITE}${selfPath}" rel="self" type="application/rss+xml" />`,
    latest ? `    <lastBuildDate>${new Date(`${latest}T00:00:00Z`).toUTCString()}</lastBuildDate>` : "",
    items,
    "  </channel>",
    "</rss>",
    "",
  ]
    .filter(Boolean)
    .join("\n");
}
