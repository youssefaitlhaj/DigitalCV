import type { APIRoute } from "astro";
import { getContent } from "../content/repository";

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", getContent().site.siteUrl).href}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
