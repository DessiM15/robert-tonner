"use client";

import { useActionState, useEffect, useRef } from "react";
import { contact, subscribe, type FormState } from "@/app/actions";

const idle: FormState = { status: "idle", message: "" };

function Status({ state }: { state: FormState }) {
  if (state.status === "idle") return null;
  return (
    <p role="status" className={`mt-3 text-sm ${state.status === "error" ? "text-[#ffb59a]" : "text-amber"}`}>
      {state.message}
    </p>
  );
}

// Hidden from people, tempting to bots.
const Trap = () => (
  <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px]" />
);

/** Adds how long the form has been open to what is sent, which the server uses to tell people from scripts. */
function useTimed(action: (data: FormData) => void) {
  const opened = useRef(0);
  useEffect(() => {
    opened.current = Date.now();
  }, []);
  return (data: FormData) => {
    data.set("elapsed", String(Date.now() - opened.current));
    action(data);
  };
}

export function NewsletterForm() {
  const [state, send, pending] = useActionState(subscribe, idle);
  const action = useTimed(send);
  if (state.status === "sent") return <p className="font-serif text-2xl text-amber">{state.message}</p>;
  return (
    <form action={action} className="relative w-full max-w-md">
      <Trap />
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-h-12 w-full flex-1 rounded-full border border-cream/30 bg-transparent px-5 text-base text-cream placeholder:text-cream/40 focus:border-amber focus:outline-none"
        />
        <button type="submit" disabled={pending} className="btn btn-amber disabled:opacity-60">
          {pending ? "Adding you" : "Sign me up"}
        </button>
      </div>
      <Status state={state} />
    </form>
  );
}

const field =
  "min-h-12 w-full rounded-xl border border-ink/20 bg-paper px-4 py-3 text-base text-ink placeholder:text-ink/35 focus:border-teal focus:outline-none";

export function ContactForm() {
  const [state, send, pending] = useActionState(contact, idle);
  const action = useTimed(send);
  if (state.status === "sent")
    return (
      <p role="status" className="rounded-2xl bg-paper p-8 font-serif text-2xl leading-snug">
        {state.message}
      </p>
    );
  return (
    <form action={action} className="relative grid gap-5">
      <Trap />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">
          Your name
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold">
        What is this about?
        <select name="topic" className={field} defaultValue="A question about the book">
          <option>A question about the book</option>
          <option>Media or press</option>
          <option>School or library visit</option>
          <option>Book club</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Message
        <textarea name="message" required maxLength={5000} rows={6} className={field} />
      </label>
      <div>
        <button type="submit" disabled={pending} className="btn btn-solid disabled:opacity-60">
          {pending ? "Sending" : "Send message"}
        </button>
        {state.status === "error" && (
          <p role="status" className="mt-3 text-sm text-[#a5391c]">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
