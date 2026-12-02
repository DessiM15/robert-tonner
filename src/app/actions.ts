"use server";

import { addSubscriber, sendContactMessage } from "@/lib/mail";

export type FormState = { status: "idle" | "sent" | "error"; message: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NOT_CONNECTED =
  "This form isn’t connected to an inbox yet, so nothing was sent. Please try again soon.";
const FAILED = "Something went wrong on our side and your message wasn’t sent. Please try again.";

export async function subscribe(_: FormState, data: FormData): Promise<FormState> {
  const email = String(data.get("email") ?? "").trim();
  if (data.get("company")) return { status: "sent", message: "Thank you. Watch your inbox." }; // bots fill hidden fields
  if (!EMAIL.test(email)) return { status: "error", message: "That email address doesn’t look right." };

  const result = await addSubscriber(email);
  if (result.ok) return { status: "sent", message: "You’re on the list. Robert will be in touch." };
  return { status: "error", message: result.reason === "not-configured" ? NOT_CONNECTED : FAILED };
}

export async function contact(_: FormState, data: FormData): Promise<FormState> {
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const topic = String(data.get("topic") ?? "General").trim();
  const message = String(data.get("message") ?? "").trim();

  if (data.get("company")) return { status: "sent", message: "Thank you. Your message is on its way." };
  if (!name) return { status: "error", message: "Please add your name." };
  if (!EMAIL.test(email)) return { status: "error", message: "That email address doesn’t look right." };
  if (message.length < 10) return { status: "error", message: "Please write a little more in your message." };
  if (message.length > 5000) return { status: "error", message: "That message is too long. Please shorten it." };

  const result = await sendContactMessage({ name, email, topic, message });
  if (result.ok) return { status: "sent", message: "Thank you. Your message is on its way to Robert." };
  return { status: "error", message: result.reason === "not-configured" ? NOT_CONNECTED : FAILED };
}
