import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BuyPanel from "@/components/BuyPanel";
import { PageIntro, Readers } from "@/components/Sections";
import { books, getBook } from "@/content/books";

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: PageProps<"/books/[slug]">): Promise<Metadata> {
  const book = getBook((await params).slug);
  if (!book) return {};
  return {
    title: book.title,
    description: book.tagline,
    openGraph: { title: `${book.title} by Robert Tonner`, description: book.tagline, images: [book.cover.src] },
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: { "@type": "Person", name: "Robert Tonner" },
    publisher: book.publisher,
    genre: book.genre,
    description: book.blurb.join(" "),
    isbn: book.formats[0]?.isbn,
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
      <Readers book={book} />
    </>
  );
}
