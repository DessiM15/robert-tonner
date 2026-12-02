
/**
 * The one place that talks to the email provider.
 *
 * The provider has not been chosen yet. This is wired for Resend because it
 * needs no extra package; to use something else, change only this file.
 *
 * Settings (Vercel → Project → Environment Variables):
 *   RESEND_API_KEY       the API key
 *   CONTACT_TO_EMAIL     where contact form messages go
 *   CONTACT_FROM_EMAIL   a sender on a domain verified with the provider
 *   RESEND_AUDIENCE_ID   the list newsletter signups are added to
 */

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

export async function addSubscriber(email: string): Promise<Result> {
  const audience = process.env.RESEND_AUDIENCE_ID;
  if (!audience) return { ok: false, reason: "not-configured" };
  return resend(`/audiences/${audience}/contacts`, { email, unsubscribed: false });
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
