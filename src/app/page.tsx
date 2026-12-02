import Story from "@/components/Story";
import BuyPanel from "@/components/BuyPanel";
import { Maker, Newsletter, Readers } from "@/components/Sections";
import { featuredBook } from "@/content/books";

export default function Home() {
  const book = featuredBook;
  return (
    <>
      <Story book={book} />
      <BuyPanel book={book} />
      <Readers book={book} />
      <Maker />
      <Newsletter />
    </>
  );
}
