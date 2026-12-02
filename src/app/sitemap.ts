import type { MetadataRoute } from "next";
import { books } from "@/content/books";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/books", "/why-i-wrote-it", "/about", "/contact", ...books.map((b) => `/books/${b.slug}`)];
  return pages.map((path) => ({ url: `${site.url}${path}` }));
}
