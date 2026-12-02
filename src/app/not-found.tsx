import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="eyebrow text-teal">Page not found</p>
      <h1 className="mt-5 font-serif text-[clamp(2.5rem,8vw,5rem)] leading-none tracking-tight">
        This parcel went astray.
      </h1>
      <Link href="/" className="btn btn-solid mt-9">
        Back to the beginning
      </Link>
    </section>
  );
}
