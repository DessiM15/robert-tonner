/**
 * Every book on the site lives in this file.
 *
 * To add a book: copy an entry, give it a new slug, put its images in
 * /public/books/<slug>/, and set `featured: true` on the one that should
 * lead the home page (only one at a time).
 */

export type Format = {
  name: "Paperback" | "Hardcover" | "Kindle" | "Audiobook";
  isbn?: string;
  pages?: number;
  links: { retailer: string; url: string }[];
};

export type Review = {
  quote: string;
  name: string;
  source: string;
};

export type Book = {
  slug: string;
  title: string;
  series?: { name: string; number: number };
  featured?: boolean;
  status: "out-now" | "coming-soon";
  tagline: string;
  genre: string;
  ages: string;
  publisher: string;
  published: string;
  cover: { src: string; width: number; height: number; alt: string };
  /** The official jacket copy, one paragraph per entry. */
  blurb: string[];
  formats: Format[];
  reviews: Review[];
  /** Where readers can track the book rather than buy it. */
  shelves?: { name: string; url: string }[];
};

export const books: Book[] = [
  {
    slug: "practically-human",
    title: "Practically Human",
    series: { name: "Bio-Core Chronicles", number: 1 },
    featured: true,
    status: "out-now",
    tagline: "A story about friendship, empathy, and what it really means to be human.",
    genre: "Middle-grade science fiction",
    ages: "Ages 10 and up",
    publisher: "Lounsbury Press",
    published: "October 2026",
    cover: {
      src: "/books/practically-human/book-3d.webp",
      width: 1458,
      height: 1838,
      alt: "The cover of Practically Human by Robert Tonner: a red-haired girl in a school uniform, and in front of her a small, ornate doll-like figure.",
    },
    blurb: [
      "Samantha Kelly is barely holding it together.",
      "Between her mom’s illness, bad grades and her best friend Luca slowly fading from view, her life isn’t going the way she hoped, or planned.",
      "But an unusual gift from her brilliant Great-Aunt Ivy could soon change all that.",
      "Em looks like a doll. But she’s no ordinary toy.",
      "She is a Bio—a forbidden biomechanoid being made of living cells and nanomachines, alive and capable of curiosity, kindness, and empathy. Bios were outlawed long ago after a catastrophic incident, but that hasn’t stopped corporations like LumaTech hunting for the secret to their power.",
      "As Sam and Luca are pulled into a hidden world of corporate secrets and outlawed tech, they discover that Em is more than just a miracle of science. She might be the only thing standing between them and a rogue Bio capable of destroying everything.",
      "In a race against time, Sam must decide what she is willing to risk to protect her family, her friends, and a little living doll.",
    ],
    formats: [
      {
        name: "Paperback",
        isbn: "979-8-9948757-0-4",
        pages: 240,
        links: [
          { retailer: "Amazon", url: "https://www.amazon.com/dp/B0HNMW56D9" },
          {
            retailer: "Barnes & Noble",
            url: "https://www.barnesandnoble.com/w/practically-human-robert-tonner/1151733572?ean=9798994875704",
          },
        ],
      },
      {
        name: "Hardcover",
        isbn: "979-8-9948757-2-8",
        pages: 240,
        links: [
          { retailer: "Amazon", url: "https://www.amazon.com/dp/B0HP3J159G" },
          {
            retailer: "Barnes & Noble",
            url: "https://www.barnesandnoble.com/w/practically-human-robert-tonner/1151733572?ean=9798994875728",
          },
        ],
      },
      {
        name: "Kindle",
        isbn: "979-8-9948757-1-1",
        links: [{ retailer: "Amazon", url: "https://www.amazon.com/dp/B0HN2S1K8N" }],
      },
    ],
    // Reader reviews as posted on Goodreads. Confirm with Robert before launch.
    reviews: [
      {
        quote: "Instead of the tired theme of the ‘bad doll,’ we get a doll who is a heroine!",
        name: "Tammy Powley",
        source: "Goodreads",
      },
      {
        quote: "A heartwarming and action packed upper middle grade adventure!",
        name: "Dakota Bri",
        source: "Goodreads",
      },
      {
        quote: "A great book for both adolescents and adults.",
        name: "Linda Perry, retired middle school teacher",
        source: "Goodreads",
      },
      {
        quote: "Strong themes of friendship, self discovery, and standing up for what is right.",
        name: "Alison Sprague",
        source: "Goodreads",
      },
    ],
    shelves: [
      {
        name: "The StoryGraph",
        url: "https://app.thestorygraph.com/books/470da26b-dbf8-4553-ab45-c9f7fa8c2daf",
      },
      { name: "Goodreads", url: "https://www.goodreads.com/book/show/258532628-practically-human" },
    ],
  },
];

export const featuredBook = books.find((b) => b.featured) ?? books[0];

export function getBook(slug: string) {
  return books.find((b) => b.slug === slug);
}

/** The one link the big Buy buttons use: first retailer of the first format. */
export function primaryBuyLink(book: Book) {
  return book.formats[0]?.links[0];
}
