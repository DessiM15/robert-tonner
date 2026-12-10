import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { books } from "@/content/books";
import { Newsletter, PageIntro } from "@/components/Sections";

export const metadata: Metadata = {
  alternates: { canonical: "/books" },
  title: "Books",
  description: "Every book by Robert Tonner, starting with Practically Human, book one of the Bio-Core Chronicles.",
};

export default function Books() {
  return (
    <>
      <PageIntro eyebrow="The shelf" title="Books by Robert Tonner">
        <p>
          {books.length === 1
            ? "One book so far, and more on the way. New titles will appear here as they are announced."
            : "Every title, newest first."}
        </p>
      </PageIntro>

      <section className="px-6 pb-24 md:px-10 md:pb-36">
        <ul className="mx-auto grid max-w-6xl gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <li key={book.slug} className="reveal">
              <Link href={`/books/${book.slug}`} className="group block">
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl bg-paper p-8">
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(227,154,78,0.45),transparent)] opacity-70 transition-opacity duration-700 group-hover:opacity-100"
                  />
                  <Image
                    src={book.cover.src}
                    width={book.cover.width}
                    height={book.cover.height}
                    alt={book.cover.alt}
                    sizes="(min-width: 1024px) 20rem, (min-width: 640px) 40vw, 80vw"
                    className="relative max-h-full w-auto drop-shadow-[0_24px_26px_rgba(60,35,10,0.35)] transition-transform duration-[1200ms] ease-lux group-hover:-translate-y-2 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="eyebrow mt-5 text-teal">
                  {book.series ? `${book.series.name} · Book ${book.series.number}` : book.genre}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight">{book.title}</h2>
                <p className="mt-1 text-sm text-ink/65">
                  {book.status === "out-now" ? "Out now" : "Coming soon"} · {book.published}
                </p>
              </Link>
            </li>
          ))}

          <li className="reveal flex aspect-[4/5] flex-col justify-end rounded-2xl border border-dashed border-ink/25 p-8">
            <p className="eyebrow text-teal">Next</p>
            <p className="mt-3 font-serif text-3xl leading-tight">The next idea that refuses to leave him alone.</p>
            <Link href="/#newsletter" className="mt-5 w-fit text-sm font-semibold underline underline-offset-4">
              Tell me when it’s announced
            </Link>
          </li>
        </ul>
      </section>

      <Newsletter />
    </>
  );
}
