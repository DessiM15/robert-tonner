
/**
 * The one place that talks to the email providers.
 *
 * Newsletter signups go to Kit (kit.com), where Robert writes and sends the
 * newsletter. Contact form messages are sent through Resend.
 *
 * Settings (Vercel → Project → Environment Variables):
 *   KIT_API_KEY          Kit → Settings → Developer → API keys (a v4 key)
 *   KIT_FORM_ID          optional: the number of a Kit form to file signups under,
 *                        so Kit shows where they came from and sends that form's
 *                        confirmation email if it has one switched on
 *   RESEND_API_KEY       the Resend API key
 *   CONTACT_TO_EMAIL     where contact form messages go
 *   CONTACT_FROM_EMAIL   a sender on a domain verified with Resend
 */

import { site } from "@/content/site";

type Result = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

async function resend(path: string, body: unknown): Promise<Result> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, reason: "not-configured" };
  try {
    const res = await fetch(`https://api.resend.com${path}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error("Email provider error", res.status, await res.text());
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (error) {
    console.error("Email provider unreachable", error);
    return { ok: false, reason: "failed" };
  }
}

async function kit(path: string, body: unknown): Promise<Result> {
  const key = process.env.KIT_API_KEY;
  if (!key) return { ok: false, reason: "not-configured" };
  try {
    const res = await fetch(`https://api.kit.com/v4${path}`, {
      method: "POST",
      headers: { "X-Kit-Api-Key": key, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error("Kit error", res.status, await res.text());
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (error) {
    console.error("Kit unreachable", error);
    return { ok: false, reason: "failed" };
  }
}

/** Adds a reader to the newsletter list. Signing up twice is harmless: Kit keeps one record per address. */
export async function addSubscriber(email: string): Promise<Result> {
  const added = await kit("/subscribers", { email_address: email });
  const form = process.env.KIT_FORM_ID;
  if (!added.ok || !form) return added;
  return kit(`/forms/${encodeURIComponent(form)}/subscribers`, {
    email_address: email,
    referrer: `${site.url}/`,
  });
}

export async function sendContactMessage(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): Promise<Result> {
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!to || !from) return { ok: false, reason: "not-configured" };
  return resend("/emails", {
    from,
    to,
    reply_to: input.email,
    subject: `[${input.topic}] Message from ${input.name}`,
    text: `${input.message}\n\n${input.name}\n${input.email}`,
  });
}
