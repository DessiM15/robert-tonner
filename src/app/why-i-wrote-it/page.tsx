import type { Metadata } from "next";
import type { CSSProperties } from "react";
import BuyPanel from "@/components/BuyPanel";
import { PageIntro } from "@/components/Sections";
import { featuredBook } from "@/content/books";

export const metadata: Metadata = {
  alternates: { canonical: "/why-i-wrote-it" },
  title: "Why I Wrote It",
  description:
    "Robert Tonner on killer-doll movies, thirty years of doll design, and the ten years it took to write Practically Human.",
};

// Robert's essay, in his own words, from roberttonnerauthor.com.
const opening = [
  "Since sharing my plans to publish Practically Human, I’ve been asked a pretty simple question: why did you write this book?",
  "There were a few other comments mixed in—some supportive, some… let’s just say not entirely convinced—but I’ll stick with the question.",
  "The idea started more than ten years ago. I had just seen yet another “killer doll” movie. You know the kind—Child’s Play, Annabelle, M3GAN. I don’t even remember which one it was. But I do remember being annoyed.",
  "Now, to be fair, I say that as someone who will absolutely see every one of those movies the minute it comes out. I can’t resist. But still… the premise always bugs me.",
];

const middle = [
  "What I have seen is creativity, friendship, and community. I’ve met artists who use dolls as a serious creative outlet, people who found comfort in them during difficult times, and families who built traditions around collecting. More than anything, I’ve seen how something as simple as a doll can connect people in surprisingly meaningful ways.",
  "So I started wondering what might happen if someone told a different kind of doll story—one where the doll wasn’t something creepy, but something you could actually care about.",
  "And since nobody else seemed to be jumping at the idea, I thought maybe I should give it a shot.",
  "At the time, I definitely didn’t think of myself as a writer. But I sat down and started anyway.",
];

const closing = [
  "Not exactly the reaction you dream about after spending six years writing a book.",
  "But by that point, something had changed. The story—and the characters—had started to matter to me in a way they hadn’t at the beginning. I realized I didn’t just want to say I’d written a book. I wanted it to be good.",
  "Looking back, Practically Human started because I was tired of seeing dolls treated as creepy or dangerous.",
  "Somewhere along the way, though, the book became about more than a kinder kind of doll story. It became a story about connection, empathy, family, and all the messy ways we learn to care about each other.",
];

const timeline = [
  ["Six years", "The first manuscript. “What I thought might take a year turned into six.”"],
  ["Two weeks", "An Instagram ad: “Have a finished manuscript and no idea what to do next? Talk to me.” That’s how he met Stacy, his writing coach."],
  ["Page one", "Her verdict. She liked the idea, but he needed to start over."],
  ["One year", "The rewrite."],
  ["Two more", "Shaping the story, tightening it, and figuring out what it really wanted to be."],
];

const Prose = ({ paragraphs }: { paragraphs: string[] }) => (
  <div className="mx-auto grid max-w-2xl gap-6 text-lg leading-[1.75] text-ink/85">
    {paragraphs.map((p) => (
      <p key={p} className="reveal">
        {p}
      </p>
    ))}
  </div>
);

export default function WhyIWroteIt() {
  return (
    <>
      <PageIntro eyebrow="Why I wrote Practically Human" title="Dolls aren’t monsters. They never were." />

      <article className="px-6 pb-20 md:px-10 md:pb-32">
        <Prose paragraphs={opening} />

        <blockquote className="reveal mx-auto my-16 max-w-5xl text-center font-serif text-[clamp(1.875rem,5.4vw,4rem)] leading-[1.08] tracking-tight text-balance md:my-24">
          “I’ve spent over thirty years as a professional doll designer. Strangely, I don’t know of a single case
          where a doll has come to life and terrorized a household.”
        </blockquote>

        <Prose paragraphs={middle} />

        <ol className="mx-auto my-16 grid max-w-5xl gap-px overflow-hidden rounded-2xl bg-ink/15 md:my-24 md:grid-cols-5">
          {timeline.map(([when, what], i) => (
            <li
              key={when}
              className="reveal bg-paper p-6"
              style={{ "--delay": `${i * 0.08}s` } as CSSProperties}
            >
              <p className="eyebrow text-teal">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-3 font-serif text-2xl leading-tight">{when}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{what}</p>
            </li>
          ))}
        </ol>

        <Prose paragraphs={closing} />

        <p className="reveal mx-auto mt-14 max-w-2xl font-serif text-[clamp(1.75rem,4.4vw,2.75rem)] italic leading-tight">
          And honestly? I just wanted to see if I could pull it off.
        </p>
        <p className="reveal mx-auto mt-5 max-w-2xl text-sm text-ink/60">Robert Tonner</p>
      </article>

      <BuyPanel book={featuredBook} />
    </>
  );
}
