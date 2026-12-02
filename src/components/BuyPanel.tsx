import Image from "next/image";
import type { Book } from "@/content/books";

/** Cover, formats and retailer links for one book. */
export default function BuyPanel({ book, id = "buy" }: { book: Book; id?: string }) {
  return (
    <section id={id} className="scroll-mt-20 bg-cream px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <div className="reveal relative mx-auto w-[min(70vw,22rem)]">
          <div
            aria-hidden
            className="absolute inset-[-12%] rounded-full bg-[radial-gradient(closest-side,rgba(227,154,78,0.5),transparent)]"
          />
          <Image
            src={book.cover.src}
            width={book.cover.width}
            height={book.cover.height}
            alt={book.cover.alt}
            sizes="(min-width: 768px) 22rem, 70vw"
            className="relative drop-shadow-[0_34px_36px_rgba(60,35,10,0.35)]"
          />
        </div>

        <div>
          <p className="eyebrow reveal text-teal">
            {book.status === "out-now" ? "Out now" : "Coming soon"}
            {book.series && ` · ${book.series.name}, Book ${book.series.number}`}
          </p>
          <h2
            className="reveal mt-4 font-serif text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.02] tracking-tight"
            style={{ "--delay": "0.08s" } as React.CSSProperties}
          >
            Get your copy.
          </h2>
          <p
            className="reveal mt-5 max-w-md text-lg leading-relaxed text-ink/75"
            style={{ "--delay": "0.16s" } as React.CSSProperties}
          >
            {book.tagline}
          </p>

          <ul className="reveal mt-9 border-t border-ink/15" style={{ "--delay": "0.24s" } as React.CSSProperties}>
            {book.formats.map((format) => (
              <li
                key={format.name}
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-ink/15 py-4"
              >
                <div>
                  <p className="font-serif text-2xl leading-none">{format.name}</p>
                  {format.pages && <p className="mt-1.5 text-xs text-ink/60">{format.pages} pages</p>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {format.links.map((link, i) => (
                    <a
                      key={link.retailer}
                      href={link.url}
                      target="_blank"
                      rel="noopener"
                      className={`btn ${i === 0 ? "btn-solid" : "btn-line"}`}
                      aria-label={`Buy the ${format.name.toLowerCase()} on ${link.retailer}`}
                    >
                      {link.retailer}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>

          {book.shelves && (
            <p className="reveal mt-6 text-sm text-ink/65">
              Keeping a reading list? Add it on{" "}
              {book.shelves.map((shelf, i) => (
                <span key={shelf.name}>
                  {i > 0 && " or "}
                  <a href={shelf.url} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-ink">
                    {shelf.name}
                  </a>
                </span>
              ))}
              .
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
