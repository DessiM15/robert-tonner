"use client";

import { useEffect, useRef, useState } from "react";
import type { Book } from "@/content/books";

/**
 * The Buy button that stays in the header on every page. One tap opens the
 * formats, a second tap lands on the retailer.
 */
export default function BuyMenu({ book }: { book: Book }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  if (book.status !== "out-now") return null;

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        className="btn btn-amber !min-h-10 !px-4 !text-sm"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
      >
        Buy the book
      </button>

      <div
        role="dialog"
        aria-label={`Buy ${book.title}`}
        className={`fixed inset-x-3 bottom-3 z-50 origin-bottom rounded-2xl bg-paper p-5 text-ink shadow-[0_24px_60px_-20px_rgba(31,42,48,0.55)] transition-[opacity,transform,visibility] duration-500 ease-lux sm:absolute sm:inset-x-auto sm:bottom-auto sm:right-0 sm:top-[calc(100%+0.6rem)] sm:w-80 sm:origin-top-right ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-3 scale-95 opacity-0"
        }`}
      >
        <p className="font-serif text-xl leading-tight">{book.title}</p>
        <p className="eyebrow mt-1 text-teal">Choose a format</p>
        <ul className="mt-4 divide-y divide-ink/10">
          {book.formats.map((format) => (
            <li key={format.name} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3">
              <span className="text-sm font-semibold">{format.name}</span>
              <span className="flex flex-wrap gap-2">
                {format.links.map((link) => (
                  <a
                    key={link.retailer}
                    href={link.url}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full border border-ink/25 px-3 py-2 text-xs font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                  >
                    {link.retailer}
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
