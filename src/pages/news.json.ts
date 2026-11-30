import type { APIRoute } from "astro";
import { getAllPosts } from "../data/allPosts";

// Machine-readable blog feed for Linxira Welcome (system news page).
// Static endpoint: https://linxira-os.github.io/news.json
export const GET: APIRoute = async () => {
  const posts = await getAllPosts();
  const payload = posts.filter((post) => post.welcome).slice(0, 12).map((post) => ({
    slug: post.slug,
    date: post.date,
    tag: post.tag,
    title: post.zh.title,
    title_en: post.en.title,
    desc: post.zh.desc,
    desc_en: post.en.desc,
    url: `/zh/blog/${post.slug}/`,
    url_en: `/en/blog/${post.slug}/`,
  }));
  return new Response(JSON.stringify(payload, null, 2) + "\n", {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
