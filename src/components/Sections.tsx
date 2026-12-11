import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Book } from "@/content/books";
import { NewsletterForm } from "./Forms";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

/** Reader pull-quotes. With `full`, the longer reviews follow in the readers' own words. */
export function Readers({ book, full = false }: { book: Book; full?: boolean }) {
  if (!book.reviews.length) return null;
  const [lead, ...rest] = book.reviews;
  const long = full ? book.reviews.filter((review) => review.full) : [];
  return (
    <section className="bg-paper px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="eyebrow reveal text-teal">What readers are saying</h2>
        <figure className="reveal mt-8" style={delay(0.08)}>
          <blockquote className="font-serif text-[clamp(1.875rem,5.6vw,4rem)] leading-[1.08] tracking-tight text-balance">
            “{lead.quote}”
          </blockquote>
          <figcaption className="mt-6 text-sm text-ink/65">
            {lead.name} · {lead.source}
          </figcaption>
        </figure>
        <div
          className={`mt-14 grid gap-8 border-t border-ink/15 pt-10 md:gap-12 ${rest.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}
        >
          {rest.map((review, i) => (
            <figure key={review.name} className="reveal" style={delay(0.1 * i)}>
              <blockquote className="font-serif text-xl leading-snug">“{review.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-ink/65">
                {review.name} · {review.source}
              </figcaption>
            </figure>
          ))}
        </div>
        {long.length > 0 && (
          <div className="mt-20 md:mt-28">
            <h3 className="eyebrow reveal text-teal">In their own words</h3>
            <div className="mt-6 border-t border-ink/15">
              {long.map((review) => (
                <article
                  key={review.name}
                  className="reveal grid gap-4 border-b border-ink/15 py-10 md:grid-cols-[1fr_2.2fr] md:gap-16 md:py-12"
                >
                  <header>
                    <p className="font-serif text-2xl leading-tight">{review.name}</p>
                    <p className="mt-1.5 text-sm text-ink/65">
                      {review.source}
                      {review.date && (
                        <>
                          {" · "}
                          <time dateTime={review.date}>
                            {new Date(`${review.date}T12:00:00Z`).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                              timeZone: "UTC",
                            })}
                          </time>
                        </>
                      )}
                    </p>
                  </header>
                  <blockquote className="grid gap-4 text-lg leading-relaxed text-ink/80">
                    {review.full!.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </blockquote>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function Maker() {
  return (
    <section className="overflow-hidden bg-teal-deep px-6 py-20 text-cream md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_0.8fr] md:gap-20">
        <div>
          <p className="eyebrow reveal text-amber">From the man who made the dolls</p>
          <blockquote
            className="reveal mt-6 font-serif text-[clamp(1.75rem,4.8vw,3.25rem)] leading-[1.1] tracking-tight text-balance"
            style={delay(0.08)}
          >
            “I don’t know of a single case where a doll has come to life and terrorized a household.”
          </blockquote>
          <p className="reveal mt-8 max-w-lg text-lg leading-relaxed text-cream/80" style={delay(0.16)}>
            Robert Tonner spent more than thirty years designing dolls that were sold at FAO Schwarz, Saks Fifth Avenue
            and Harrods. Then he watched one killer-doll movie too many, and sat down to write the doll story he
            wanted to read.
          </p>
          <div className="reveal mt-9 flex flex-wrap gap-3" style={delay(0.24)}>
            <Link href="/why-i-wrote-it" className="btn btn-amber">
              Why I wrote it
            </Link>
            <Link href="/about" className="btn btn-line hover:!border-cream hover:!bg-cream hover:!text-ink">
              About Robert
            </Link>
          </div>
        </div>
        <div className="reveal relative mx-auto w-[min(72vw,22rem)]" style={delay(0.12)}>
          <div aria-hidden className="absolute -inset-3 rotate-3 border border-amber/50" />
          <Image
            src="/robert/portrait-v2.webp"
            width={788}
            height={984}
            alt="Robert Tonner, smiling, in round dark-framed glasses, a navy blazer and a cream shirt"
            sizes="(min-width: 768px) 22rem, 72vw"
            className="relative"
          />
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <section id="newsletter" className="scroll-mt-20 bg-night px-6 py-20 text-cream md:px-10 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="reveal max-w-xl">
          <p className="eyebrow text-amber">Follow the journey</p>
          <h2 className="mt-4 font-serif text-[clamp(2.25rem,6vw,4rem)] leading-[1.03] tracking-tight">
            Be first to hear what comes next.
          </h2>
          <p className="mt-5 text-cream/70">
            Behind-the-scenes notes and release news from Robert, a few times a year. Unsubscribe any time.
          </p>
        </div>
        <div className="reveal w-full md:w-auto md:min-w-[26rem]" style={delay(0.12)}>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}

/** The shared top of every inner page. */
export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="px-6 pb-12 pt-32 md:px-10 md:pb-20 md:pt-44">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow reveal text-teal">{eyebrow}</p>
        <h1
          className="reveal mt-5 max-w-4xl font-serif text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.0] tracking-tight text-balance"
          style={delay(0.08)}
        >
          {title}
        </h1>
        {children && (
          <div className="reveal mt-7 max-w-2xl text-lg leading-relaxed text-ink/75" style={delay(0.16)}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
