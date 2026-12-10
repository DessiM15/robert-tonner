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
  /** The short pull-quote shown wherever reviews appear. */
  quote: string;
  name: string;
  source: string;
  /** The longer review in the reader's own words, one paragraph per entry. Shown on the book page. */
  full?: string[];
  /** When the review was posted, as YYYY-MM-DD, where known. */
  date?: string;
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
    // Goodreads reviews are quoted as posted. Joe C. and Lisa G. wrote to Robert directly
    // and agreed to be quoted; they are credited by first name and initial on purpose.
    reviews: [
      {
        quote: "Instead of the tired theme of the ‘bad doll,’ we get a doll who is a heroine!",
        name: "Tammy Powley",
        source: "Goodreads",
        date: "2026-11-20",
        full: [
          "I typically don’t read YA/middle-grade or very much sci-fi, but since I know Robert Tonner from the world of collectible fashion dolls and this novel centers around a doll, I was curious. I’m so glad I picked this up because it was very hard to put down.",
          "Samantha (Sam), the protagonist, experiences so much for such a young person. Her mother is deathly ill; a bully at school targets her; and she struggles with her emotions. Her aunt gives her a special doll as a gift, and that’s when the story really starts to get interesting.",
          "I appreciate the different take on stories about dolls that Robert Tonner wove into this novel. Instead of the tired theme of the “bad doll,” we get a doll who is a heroine!",
        ],
      },
      {
        quote: "Not only are you one of my favorite doll designers, you are officially one of my favorite authors.",
        name: "Joe C.",
        source: "Letter to Robert",
        full: [
          "I love this book, honestly my 13 year old self is loving it too, now at 57 I still can identify with Luca and Sam. Not only that, this book draws me in like all of my favorite books do.",
          "Not only are you one of my favorite doll designers, you are officially one of my favorite authors.",
        ],
      },
      {
        quote: "A heartwarming and action packed upper middle grade adventure!",
        name: "Dakota Bri",
        source: "Goodreads",
      },
      {
        quote: "I recommend reading the book with a friend and sharing notes.",
        name: "Lisa G.",
        source: "Letter to Robert",
        full: [
          "I recommend reading the book with a friend and sharing notes. It was a very enjoyable book. Positive, good prevails. I am looking forward to the next book in the series. I bought an extra copy in the hardback edition to keep in my library.",
        ],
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
