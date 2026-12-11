import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import BuyPanel from "@/components/BuyPanel";
import { PageIntro } from "@/components/Sections";
import { featuredBook } from "@/content/books";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Robert",
  description:
    "Robert Tonner trained at Parsons, designed for Bill Blass, founded the Robert Tonner Doll Company in 1991, and is now a novelist.",
};

const path = [
  ["Parsons", "A graduate of Parsons School of Design."],
  ["Seventh Avenue", "New York fashion, designing for Bill Blass."],
  ["1991", "Founds the Robert Tonner Doll Company."],
  ["The shelves", "FAO Schwarz, Saks Fifth Avenue, Harrods, and licensed characters from some of the world’s best-known entertainment companies."],
  ["2026", "Practically Human, his first novel."],
];

export default function About() {
  return (
    <>
      <PageIntro eyebrow="About Robert" title="A lifetime of designing characters. Now one of them talks back." />

      <section className="px-6 pb-20 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div className="reveal relative mx-auto h-fit w-[min(78vw,24rem)] md:sticky md:top-28">
            <div aria-hidden className="absolute -inset-3 -rotate-2 border border-teal/50" />
            <Image
              src="/robert/portrait-v2.webp"
              width={788}
              height={984}
              alt="Robert Tonner, smiling, in round dark-framed glasses, a navy blazer and a cream shirt"
              sizes="(min-width: 768px) 24rem, 78vw"
              className="relative"
              priority
            />
          </div>

          <div className="grid h-fit gap-6 text-lg leading-[1.75] text-ink/85">
            <p className="reveal font-serif text-[clamp(1.5rem,3.6vw,2.25rem)] leading-[1.2] tracking-tight text-ink">
              Robert Tonner has spent most of his creative life designing characters, fashions, and dolls for
              collectors around the world.
            </p>
            <p className="reveal">
              A graduate of Parsons School of Design, Robert began his career in New York fashion, working for Bill
              Blass before launching his own path as an artist and designer. His love of sculpting and doll art
              eventually led him from Seventh Avenue into the world of collectible dolls, where he founded the Robert
              Tonner Doll Company in 1991.
            </p>
            <p className="reveal">
              Over the years, Robert’s dolls and characters have been sold in stores such as FAO Schwarz, Saks Fifth
              Avenue, and Harrods, and his licensed work has included characters from some of the world’s best-known
              entertainment companies. But whether designing fashion, sculpting a face, or creating a doll with an
              elaborate backstory, his work has always been rooted in one thing: character.
            </p>
            <p className="reveal">
              His debut middle-grade science fiction novel, <em>Practically Human</em>, grew from that same lifelong
              fascination. After years of seeing dolls portrayed as creepy or dangerous, Robert began imagining a
              different kind of story—one where a doll coming to life wasn’t terrifying, but deeply human.
            </p>
            <p className="reveal">
              The result is a story about friendship, family, empathy, and a very unusual doll named Em.
            </p>
            <p className="reveal">
              Robert lives and works in Kingston, New York, where he continues to design, write, and follow the next
              idea that refuses to leave him alone.
            </p>
            <div className="reveal mt-3 flex flex-wrap gap-3">
              <Link href="/why-i-wrote-it" className="btn btn-solid">
                Why I wrote it
              </Link>
              <Link href="/contact" className="btn btn-line">
                Press and events
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-teal-deep px-6 py-20 text-cream md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow reveal text-amber">The path here</p>
          <ol className="mt-10 grid gap-10 md:grid-cols-5 md:gap-6">
            {path.map(([when, what], i) => (
              <li
                key={when}
                className="reveal border-t border-cream/30 pt-5"
                style={{ "--delay": `${i * 0.08}s` } as CSSProperties}
              >
                <p className="font-serif text-3xl leading-none">{when}</p>
                <p className="mt-3 text-sm leading-relaxed text-cream/75">{what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BuyPanel book={featuredBook} />
    </>
  );
}
