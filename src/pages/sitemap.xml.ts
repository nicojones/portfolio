import { getCollection } from "astro:content";
import { SITE, SECTIONS, type Section } from "../data/site";

export const GET = async () => {
  const sections = Object.keys(SECTIONS) as Section[];
  const posts = await Promise.all(
    sections.map(async (section) => (await getCollection(section)).map((post) => `/${section}/${post.id}`))
  );
  const paths = ["/", "/about", "/contact", ...sections.map((section) => `/${section}`), ...posts.flat()];
  const urls = paths.map((path) => `  <url><loc>${SITE.url}${path}</loc></url>`).join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  );
};
