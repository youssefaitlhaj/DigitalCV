import type { APIRoute } from "astro";
import { getContent } from "../content/repository";
import { LOCALES, pathFor } from "../i18n/locales";

// Only the home page in each language: it is the page a name search should land on.
export const GET: APIRoute = () => {
  const { siteUrl } = getContent().site;
  const href = (l: (typeof LOCALES)[number]) => new URL(pathFor(l, "/"), siteUrl).href;
  const links = LOCALES.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${href(l)}"/>`).join("");
  const urls = LOCALES.map((l) => `<url><loc>${href(l)}</loc>${links}</url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
