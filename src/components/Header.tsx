"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import type { Book } from "@/content/books";
import BuyMenu from "./BuyMenu";

export default function Header({ book }: { book: Book }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Slide away on the way down, come back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-lux ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
        style={{ color: onHome && !open ? "var(--fg)" : undefined }}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-10 md:py-5">
          <Link href="/" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
            <span className="whitespace-nowrap font-serif text-xl leading-none tracking-tight sm:text-2xl">{site.name}</span>
            <span className="eyebrow hidden opacity-60 sm:inline">{site.role}</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm lg:flex" aria-label="Main">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-1"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-lux group-hover:scale-x-100 ${
                    pathname === item.href ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 pr-[8.25rem] lg:pr-[7.75rem]">
            <button
              type="button"
              className="absolute right-2 top-3 flex h-10 w-11 flex-col items-center justify-center gap-1.5 sm:right-4 md:top-5 lg:hidden"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className={`h-px w-6 bg-current transition-transform duration-500 ease-lux ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-6 bg-current transition-transform duration-500 ease-lux ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* The Buy button never scrolls away. */}
      <div className="fixed right-[3.75rem] top-3 z-50 sm:right-[4.5rem] md:top-5 lg:right-10">
        <BuyMenu book={book} />
      </div>

      <div
        id="menu"
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-cream px-6 text-ink transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-2" aria-label="Menu">
          {[{ href: "/", label: "Home" }, ...site.nav].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`font-serif text-[clamp(2rem,10vw,3.5rem)] leading-tight transition-[opacity,transform] duration-700 ease-lux ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
