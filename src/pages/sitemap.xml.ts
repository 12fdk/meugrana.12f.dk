import type { APIContext } from "astro";
import { getPublishedPosts, postUrl } from "../utils/blog";
import { SITE } from "../consts";
import { paginas, paginaUrl, HUB_URL } from "../data/paginas";

// Hand-built sitemap so /sitemap.xml (already referenced by robots.txt and
// search consoles) keeps its URL while blog posts are included automatically.
const day = (d: Date) => d.toISOString().slice(0, 10);

const xml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function GET(_context: APIContext) {
  const posts = await getPublishedPosts();

  // Homepage and blog index surface the latest posts, so their lastmod
  // tracks the newest post (getPublishedPosts sorts newest first).
  const newestPostDate = posts[0] ? day(posts[0].data.updatedDate ?? posts[0].data.publishDate) : null;
  const lastmod = newestPostDate ? `\n    <lastmod>${newestPostDate}</lastmod>` : "";

  const staticUrls = `  <url>
    <loc>${SITE}/</loc>${lastmod}
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${SITE}/images/og-image.jpg</image:loc>
      <image:title>MeuGrana — Parcelas &amp; Finanças</image:title>
    </image:image>
${[1, 2, 3, 4, 5]
  .map(
    (n) => `    <image:image>
      <image:loc>${SITE}/images/screenshots/pt-BR/screenshot-${n}.webp</image:loc>
    </image:image>`,
  )
  .join("\n")}
  </url>
  <url>
    <loc>${SITE}/blog/</loc>${lastmod}
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${SITE}/sobre.html</loc>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>${SITE}/privacy-policy.html</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>${SITE}/terms-of-use.html</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>`;

  const landingUrls = [
    { url: HUB_URL, atualizado: paginas.map((p) => p.atualizado).sort().at(-1) },
    ...paginas.map((p) => ({ url: paginaUrl(p.slug), atualizado: p.atualizado })),
  ]
    .map(
      (p) => `  <url>
    <loc>${SITE}${p.url}</loc>
    <lastmod>${p.atualizado}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`,
    )
    .join("\n");

  const postUrls = posts
    .map((post) => {
      const cover = post.data.cover
        ? `
    <image:image>
      <image:loc>${SITE}${post.data.cover}</image:loc>
      <image:title>${xml(post.data.title)}</image:title>
      ${
        post.data.coverAlt
          ? `<image:caption>${xml(post.data.coverAlt)}</image:caption>`
          : ""
      }
    </image:image>`
        : "";
      return `  <url>
    <loc>${SITE}${postUrl(post)}</loc>
    <lastmod>${day(post.data.updatedDate ?? post.data.publishDate)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>${cover}
  </url>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticUrls}
${landingUrls}
${postUrls}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
