"use server";

import { headers } from "next/headers";
import { addSubscriber, sendContactMessage } from "@/lib/mail";

export type FormState = { status: "idle" | "sent" | "error"; message: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NOT_CONNECTED =
  "This form isn’t connected to an inbox yet, so nothing was sent. Please try again soon.";
const FAILED = "Something went wrong on our side and your message wasn’t sent. Please try again.";

const TOO_FAST = "That was quick. Please wait a moment and try again.";
const TOO_MANY = "Too many tries from this connection. Please wait a few minutes and try again.";
const TOPICS = ["A question about the book", "Media or press", "School or library visit", "Book club", "Something else"];

/** One line of plain text, so nothing typed into a form can break out of an email subject. */
const oneLine = (value: FormDataEntryValue | null, max: number) =>
  String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .trim()
    .slice(0, max);

/** The browser reports how long the form was open. Scripts that post straight to the server send nothing. */
const filledByAPerson = (data: FormData) => Number(data.get("elapsed")) >= 2500;

// Best effort: each server instance keeps its own count, so this slows a flood down
// rather than stopping a determined one. The Vercel Firewall is the real backstop.
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const attempts = new Map<string, number[]>();

async function overLimit() {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW);
  recent.push(now);
  attempts.set(ip, recent);
  if (attempts.size > 5000) attempts.clear();
  return recent.length > LIMIT;
}

export async function subscribe(_: FormState, data: FormData): Promise<FormState> {
  const email = oneLine(data.get("email"), 254);
  if (data.get("company")) return { status: "sent", message: "Thank you. Watch your inbox." }; // bots fill hidden fields
  if (!filledByAPerson(data)) return { status: "error", message: TOO_FAST };
  if (await overLimit()) return { status: "error", message: TOO_MANY };
  if (!EMAIL.test(email)) return { status: "error", message: "That email address doesn’t look right." };

  const result = await addSubscriber(email);
  if (result.ok) return { status: "sent", message: "You’re on the list. Robert will be in touch." };
  return { status: "error", message: result.reason === "not-configured" ? NOT_CONNECTED : FAILED };
}

export async function contact(_: FormState, data: FormData): Promise<FormState> {
  const name = oneLine(data.get("name"), 100);
  const email = oneLine(data.get("email"), 254);
  const chosen = oneLine(data.get("topic"), 60);
  const topic = TOPICS.includes(chosen) ? chosen : "Something else";
  const message = String(data.get("message") ?? "").trim();

  if (data.get("company")) return { status: "sent", message: "Thank you. Your message is on its way." };
  if (!filledByAPerson(data)) return { status: "error", message: TOO_FAST };
  if (await overLimit()) return { status: "error", message: TOO_MANY };
  if (!name) return { status: "error", message: "Please add your name." };
  if (!EMAIL.test(email)) return { status: "error", message: "That email address doesn’t look right." };
  if (message.length < 10) return { status: "error", message: "Please write a little more in your message." };
  if (message.length > 5000) return { status: "error", message: "That message is too long. Please shorten it." };

  const result = await sendContactMessage({ name, email, topic, message });
  if (result.ok) return { status: "sent", message: "Thank you. Your message is on its way to Robert." };
  return { status: "error", message: result.reason === "not-configured" ? NOT_CONNECTED : FAILED };
}
