import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans, Michroma } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveals from "@/components/Reveals";
import { featuredBook } from "@/content/books";
import { site } from "@/content/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
const michroma = Michroma({ variable: "--font-michroma", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${featuredBook.title} by Robert Tonner`,
    template: "%s · Robert Tonner",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: "Robert Tonner, Author",
    title: `${featuredBook.title} by Robert Tonner`,
    description: featuredBook.tagline,
    images: [{ url: featuredBook.cover.src, width: featuredBook.cover.width, height: featuredBook.cover.height }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f6ede2",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrument.variable} ${michroma.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-svh flex-col">
        {/* Marks that scripts are running, so content is never hidden without them. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Header book={featuredBook} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Reveals />
      </body>
    </html>
  );
}
