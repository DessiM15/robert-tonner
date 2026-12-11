import Story from "@/components/Story";
import BuyPanel from "@/components/BuyPanel";
import { Maker, Newsletter, Readers } from "@/components/Sections";
import type { Metadata } from "next";
import { featuredBook } from "@/content/books";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines who the site belongs to and what it is called.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: "Robert Tonner, Author" },
    {
      "@type": "Person",
      "@id": `${site.url}/#robert`,
      name: site.name,
      jobTitle: site.role,
      url: `${site.url}/about`,
      image: `${site.url}/robert/portrait-v2.webp`,
    },
  ],
};

export default function Home() {
  const book = featuredBook;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Story book={book} />
      <BuyPanel book={book} />
      <Readers book={book} />
      <Maker />
      <Newsletter />
    </>
  );
}
