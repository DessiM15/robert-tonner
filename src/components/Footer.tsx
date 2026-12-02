import Link from "next/link";
import { site } from "@/content/site";
import { featuredBook } from "@/content/books";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-10 md:py-20">
        <div>
          <p className="font-serif text-3xl leading-none">{site.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
            Author of <em>{featuredBook.title}</em>
            {featuredBook.series && `, book one of the ${featuredBook.series.name}`}. {site.location}.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          <p className="eyebrow mb-1 text-amber">Explore</p>
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="w-fit text-cream/85 hover:text-cream">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-3 text-sm">
          <p className="eyebrow mb-1 text-amber">The book</p>
          <Link href={`/books/${featuredBook.slug}`} className="w-fit text-cream/85 hover:text-cream">
            {featuredBook.title}
          </Link>
          <Link href="/#buy" className="w-fit text-cream/85 hover:text-cream">
            Where to buy
          </Link>
          <Link href="/#newsletter" className="w-fit text-cream/85 hover:text-cream">
            Newsletter
          </Link>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p>© 2026 Robert Tonner. All rights reserved.</p>
          <p>
            Website designed by{" "}
            <a
              href={site.credit.url}
              target="_blank"
              rel="noopener"
              className="text-cream/85 underline underline-offset-4 hover:text-cream"
            >
              {site.credit.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
