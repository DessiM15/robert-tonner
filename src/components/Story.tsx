"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Book } from "@/content/books";
import { primaryBuyLink } from "@/content/books";

/**
 * The home page story for Practically Human: a parcel from Great-Aunt Ivy
 * that the visitor opens by scrolling. All motion is driven by one number,
 * --p, the scroll progress through this section (see globals.css).
 */

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

// Where each chapter starts and ends, as a fraction of the scroll.
const BEATS = {
  title: [0.05, 0.25],
  sam: [0.26, 0.4],
  em: [0.41, 0.58],
  ban: [0.6, 0.74],
  rogue: [0.75, 0.875],
  risk: [0.89, 1.2],
} as const;

const span = ([a, b]: readonly [number, number]) => ({ "--a": a, "--b": b }) as CSSProperties;
const delay = (d: number) => ({ "--d": d }) as CSSProperties;
const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

export default function Story({ book }: { book: Book }) {
  const root = useRef<HTMLElement>(null);
  const chapter = useRef<HTMLSpanElement>(null);
  const buy = primaryBuyLink(book);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const doc = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.classList.add("is-live");

    // Going live makes this section many screens taller, after the browser has already
    // jumped to a link such as /#buy. Jump again, or the visitor lands mid-story.
    if (window.location.hash.length > 1) {
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
    }
    const beats = Array.from(el.querySelectorAll<HTMLElement>(".beat"));
    const windows = Object.values(BEATS);
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      el.style.setProperty("--p", p.toFixed(4));

      // Daylight until LumaTech arrives, dark through the rogue Bio, then dawn.
      const night = smooth((p - 0.55) / 0.07) * (1 - smooth((p - 0.86) / 0.06));
      doc.style.setProperty("--night", night.toFixed(3));
      el.style.setProperty("--dawn", smooth((p - 0.88) / 0.08).toFixed(3));

      beats.forEach((beat, i) => {
        const [a, b] = windows[i];
        beat.classList.toggle("is-on", p >= a && p <= b);
      });

      if (chapter.current) {
        let n = 0;
        windows.forEach(([a], i) => {
          if (p >= a) n = i;
        });
        chapter.current.textContent = ROMAN[n];
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      doc.style.removeProperty("--night");
      el.classList.remove("is-live");
    };
  }, []);

  return (
    <section ref={root} className="story" aria-label={`The story of ${book.title}`}>
      <div className="stage">
        <div className="glow" aria-hidden />

        <svg className="rings" viewBox="0 0 400 400" fill="none" aria-hidden>
          <g stroke="currentColor" strokeWidth="0.6">
            <circle cx="200" cy="200" r="196" strokeDasharray="1 5" />
            <circle className="draw" pathLength={1} cx="200" cy="200" r="168" />
            <circle cx="200" cy="200" r="150" strokeDasharray="22 6 2 6" />
            <circle className="draw" pathLength={1} cx="200" cy="200" r="118" strokeWidth="1.4" />
            <circle cx="200" cy="200" r="92" strokeDasharray="1 3" />
            <path className="draw" pathLength={1} d="M200 4v52M200 344v52M4 200h52M344 200h52" />
            <path d="M61 61l28 28M311 311l28 28M339 61l-28 28M89 311l-28 28" strokeDasharray="2 4" />
          </g>
        </svg>

        <div className="scan" aria-hidden />

        {/* The sealed parcel */}
        <div className="parcel" aria-hidden>
          <div className="flap flap-l">
            <span className="stamp" style={{ left: "9%", top: "14%", transform: "rotate(-7deg)" }}>
              Handle gently
            </span>
          </div>
          <div className="flap flap-r">
            <span className="stamp" style={{ right: "9%", bottom: "17%", transform: "rotate(5deg)" }}>
              This side up
            </span>
          </div>
        </div>

        <dl className="label">
          <dt>Deliver to</dt>
          <dd>Miss Samantha Kelly</dd>
          <dt>From</dt>
          <dd>Great-Aunt Ivy</dd>
          <dt>Contents</dt>
          <dd>
            One doll. <em>Sort of.</em>
          </dd>
        </dl>

        <div className="cue">
          <span className="eyebrow">Scroll to open</span>
          <span className="tick" aria-hidden />
        </div>

        {/* I. The book */}
        <div className="beat" style={span(BEATS.title)}>
          <Image
            className="book"
            src={book.cover.src}
            width={book.cover.width}
            height={book.cover.height}
            alt={book.cover.alt}
            sizes="(min-width: 768px) 19rem, 58vw"
            priority
          />
          {book.series && (
            <p className="eyebrow line text-teal" style={delay(0.05)}>
              {book.series.name} · Book {book.series.number}
            </p>
          )}
          <h1 className="mid line mt-3" style={delay(0.065)}>
            {book.title}
          </h1>
          <p className="small line mt-3 opacity-80" style={delay(0.08)}>
            A novel by Robert Tonner. Out now.
          </p>
          {buy && (
            <a className="btn btn-solid line mt-5" style={delay(0.09)} href={buy.url} target="_blank" rel="noopener">
              Buy on {buy.retailer}
            </a>
          )}
        </div>

        {/* II. Sam */}
        <div className="beat has-art" style={span(BEATS.sam)}>
          <Image className="art art-light" src="/books/practically-human/story/sam-v3.jpg" width={1024} height={1024} alt="Sam, in glasses, sitting on the floor beside her school bag, homework and an unrolled scroll phone, chin on her arms." sizes="(min-width: 768px) 46vw, 72vw" />
          <div className="copy">
            <p className="eyebrow line text-teal">Sam, age twelve</p>
            <h2 className="big line mt-5" style={delay(0.01)}>
              Samantha Kelly is barely holding it together.
            </h2>
            <p className="small line mt-7" style={delay(0.045)}>
              Her mom is ill. Her grades are slipping. Her best friend Luca is slowly fading from view.
            </p>
            <p className="small line mt-3 font-serif italic" style={delay(0.075)}>
              Then a gift arrives from her brilliant Great-Aunt Ivy.
            </p>
          </div>
        </div>

        {/* III. Em */}
        <div className="beat has-art flip" style={span(BEATS.em)}>
          <Image className="art art-light" src="/books/practically-human/story/em-v7.jpg" width={1024} height={1024} alt="Em, a small lifelike jointed doll with long auburn hair, in a tee, shorts and sandals, being lifted by two hands in grey knit sleeves out of a gift box lined with tissue paper." sizes="(min-width: 768px) 46vw, 72vw" />
          <div className="copy">
            <p className="eyebrow line text-teal">Inside the box</p>
            <h2 className="big line mt-5" style={delay(0.01)}>
              Em looks like a doll.
            </h2>
            <p className="mid line mt-2 font-serif italic" style={delay(0.04)}>
              She is no ordinary toy.
            </p>
            <p className="small line mt-7" style={delay(0.065)}>
              She is a Bio: living cells and nanomachines, alive, and capable of
            </p>
            <p className="traits mt-3" aria-label="curiosity, kindness, and empathy">
              <span style={delay(0.085)}>curiosity,</span>
              <span style={delay(0.105)}>kindness,</span>
              <span style={delay(0.125)}>empathy.</span>
            </p>
          </div>
        </div>

        {/* IV. The ban */}
        <div className="beat has-art" style={span(BEATS.ban)}>
          <Image className="art art-dark" src="/books/practically-human/story/lumatech-v2.jpg" width={1024} height={1024} alt="The LumaTech tower at night, its name lit across the facade, with searchlights and drones." sizes="(min-width: 768px) 46vw, 72vw" />
          <div className="copy">
            <div className="notice">
              <p className="eyebrow line opacity-70">Prohibited technology</p>
              <h2 className="line mt-4" style={delay(0.01)}>
                Bios were outlawed long ago.
              </h2>
              <p className="small line mt-4" style={delay(0.035)}>
                There was a catastrophic incident. Em is not supposed to exist.
              </p>
            </div>
            <p className="small line mt-8" style={delay(0.06)}>
              That hasn’t stopped <strong className="font-tech text-[0.85em] tracking-wider text-amber">LumaTech</strong>{" "}
              from hunting for the secret to their power.
            </p>
          </div>
        </div>

        {/* V. The rogue Bio */}
        <div className="beat has-art flip" style={span(BEATS.rogue)}>
          <Image className="art art-dark" src="/books/practically-human/story/rogue-v4.jpg" width={1024} height={1024} alt="A tall man in a long black coat, seen from behind in a dim glass-walled laboratory, his head turned slightly to show a trace of his profile." sizes="(min-width: 768px) 46vw, 72vw" />
          <div className="copy">
            <p className="eyebrow line pulse text-amber">And there is another one</p>
            <h2 className="big line mt-5" style={delay(0.01)}>
              A rogue Bio, capable of destroying everything.
            </h2>
            <p className="small line mt-7" style={delay(0.05)}>
              Em might be the only thing standing between it and Sam and Luca.
            </p>
          </div>
        </div>

        {/* VI. The question */}
        <div className="beat has-art" style={span(BEATS.risk)}>
          <Image className="art art-light" src="/books/practically-human/story/dawn-v5.jpg" width={1024} height={1024} alt="Sam hugging Em to her chest with both arms, looking toward the sunrise." sizes="(min-width: 768px) 46vw, 72vw" />
          <div className="copy">
            <p className="eyebrow line text-teal">A race against time</p>
            <h2 className="big line mt-5" style={delay(0.01)}>
              What would you risk for a little living doll?
            </h2>
            <a className="btn btn-solid line mt-8" style={delay(0.04)} href="#buy">
              Find out how it ends
            </a>
          </div>
        </div>

        <div className="rail eyebrow" aria-hidden>
          <span>
            <span ref={chapter}>I</span> / VI
          </span>
          <span className="bar">
            <i />
          </span>
        </div>
      </div>
    </section>
  );
}
