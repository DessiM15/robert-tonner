# Robert Tonner, Author

The website for author Robert Tonner. Next.js (App Router) and Tailwind, deployed on Vercel.

## Run it

    npm install
    npm run dev

## Where things live

- `src/content/books.ts`: every book, its formats, retailer links and reviews. Add a book here; set `featured: true` on the one that leads the home page.
- `src/content/site.ts`: navigation and site-wide details.
- `src/components/Story.tsx`: the home page story scroll for Practically Human. Its motion is in `src/app/globals.css` under "The story scroll".
- `src/lib/mail.ts`: the email provider for the newsletter and contact forms. See `.env.example` for the settings it needs.
- `public/books/<slug>/`: images for each book.
