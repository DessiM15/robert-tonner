import type { Metadata } from "next";
import { ContactForm } from "@/components/Forms";
import { PageIntro } from "@/components/Sections";
import { featuredBook } from "@/content/books";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact & Press",
  description: "Get in touch with Robert Tonner about Practically Human, media requests, school visits and book clubs.",
};

export default function Contact() {
  const book = featuredBook;
  return (
    <>
      <PageIntro eyebrow="Contact & press" title="Write to Robert.">
        <p>
          For questions about <em>{book.title}</em>, media inquiries, school or book club interest, or anything else,
          use the form below.
        </p>
      </PageIntro>

      <section className="px-6 pb-24 md:px-10 md:pb-36">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1.25fr_0.75fr] md:gap-20">
          <div className="reveal">
            <ContactForm />
          </div>

          <aside className="reveal h-fit rounded-2xl bg-paper p-7 md:p-9">
            <p className="eyebrow text-teal">For the press</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight">The short version</h2>
            <dl className="mt-6 grid gap-4 text-sm">
              {[
                ["Title", book.title],
                ["Series", book.series ? `${book.series.name}, Book ${book.series.number}` : "—"],
                ["Author", "Robert Tonner"],
                ["Genre", book.genre],
                ["Publisher", book.publisher],
                ["Published", book.published],
                ["Paperback ISBN", book.formats[0]?.isbn ?? "—"],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-6 border-b border-ink/12 pb-3">
                  <dt className="text-ink/60">{term}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={book.cover.src} download className="btn btn-line !text-sm">
                Download the cover
              </a>
              <a href="/robert/portrait-v2.webp" download className="btn btn-line !text-sm">
                Author photo
              </a>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink/65">
              Interviews, readings and school visits are by request. Choose “Media or press” in the form and Robert
              will reply.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
