import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BuyPanel from "@/components/BuyPanel";
import { PageIntro, Readers } from "@/components/Sections";
import { books, getBook } from "@/content/books";
import { site } from "@/content/site";

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: PageProps<"/books/[slug]">): Promise<Metadata> {
  const book = getBook((await params).slug);
  if (!book) return {};
  return {
    title: book.title,
    description: book.tagline,
    alternates: { canonical: `/books/${book.slug}` },
    openGraph: {
      type: "book",
      url: `/books/${book.slug}`,
      title: `${book.title} by Robert Tonner`,
      description: book.tagline,
      images: [{ url: book.cover.src, width: book.cover.width, height: book.cover.height, alt: book.cover.alt }],
    },
  };
}

export default async function BookPage({ params }: PageProps<"/books/[slug]">) {
  const book = getBook((await params).slug);
  if (!book) notFound();

  const [first, ...rest] = book.blurb;
  const details = [
    ["Genre", book.genre],
    ["For", book.ages],
    ["Publisher", book.publisher],
    ["Published", book.published],
    ...book.formats.filter((f) => f.isbn).map((f) => [`${f.name} ISBN`, f.isbn!]),
  ];

  const url = `${site.url}/books/${book.slug}`;
  const author = { "@type": "Person", name: "Robert Tonner", url: `${site.url}/about` };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": url,
    url,
    name: book.title,
    author,
    publisher: { "@type": "Organization", name: book.publisher },
    genre: book.genre,
    inLanguage: "en",
    image: `${site.url}${book.cover.src}`,
    description: book.blurb.join(" "),
    ...(book.series && {
      isPartOf: { "@type": "BookSeries", name: book.series.name },
      position: book.series.number,
    }),
    workExample: book.formats
      .filter((format) => format.isbn)
      .map((format) => ({
        "@type": "Book",
        isbn: format.isbn!.replaceAll("-", ""),
        bookFormat: `https://schema.org/${format.name === "Kindle" ? "EBook" : format.name === "Audiobook" ? "AudiobookFormat" : format.name}`,
        ...(format.pages && { numberOfPages: format.pages }),
        ...(format.links[0] && { url: format.links[0].url }),
      })),
    // Written reviews only. No star ratings are claimed, because none were given to us.
    review: book.reviews.map((review) => ({
      "@type": "Review",
      author: { "@type": "Person", name: review.name.split(",")[0] },
      reviewBody: review.full?.join(" ") ?? review.quote,
      ...(review.date && { datePublished: review.date }),
      ...(review.source === "Goodreads" && { publisher: { "@type": "Organization", name: "Goodreads" } }),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageIntro
        eyebrow={book.series ? `${book.series.name} · Book ${book.series.number}` : book.genre}
        title={book.title}
      >
        <p>{book.tagline}</p>
        <a href="#buy" className="btn btn-solid mt-7">
          Buy the book
        </a>
      </PageIntro>

      <section className="px-6 pb-20 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.5fr_1fr] md:gap-20">
          <div>
            <p className="reveal font-serif text-[clamp(1.75rem,4.4vw,2.75rem)] leading-[1.12] tracking-tight">
              {first}
            </p>
            <div className="mt-8 grid gap-5 text-lg leading-relaxed text-ink/80">
              {rest.map((paragraph) => (
                <p key={paragraph} className="reveal">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <dl className="reveal h-fit border-t border-ink/15 md:sticky md:top-28">
            {details.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-6 border-b border-ink/15 py-3.5 text-sm">
                <dt className="text-ink/60">{term}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <BuyPanel book={book} />
      <Readers book={book} full />
    </>
  );
}
