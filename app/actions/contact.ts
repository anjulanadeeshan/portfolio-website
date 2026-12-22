"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";

export type ContactValues = { name: string; email: string; message: string };
export type ContactState = {
  status: "idle" | "success" | "error";
  code?: string;
  message?: string;
  fields?: Partial<ContactValues>; // what is wrong with each field
  values?: ContactValues;
};

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(80, "Use 80 characters or fewer."),
  email: z.email("Enter a valid email address.").max(120, "Use 120 characters or fewer."),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(3000, "Use 3000 characters or fewer."),
});

// Per server instance only; add Turnstile or a shared store if spam appears.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const sent: ContactState = { status: "success", code: "200 OK", message: "Message sent. Thank you." };

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const values = {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    message: String(form.get("message") ?? ""),
  };
  const fail = (code: string, message: string): ContactState => ({ status: "error", code, message, values });

  if (form.get("company")) return sent;

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    return {
      ...fail("400 BAD REQUEST", "Check the marked fields."),
      fields: { name: fieldErrors.name?.[0], email: fieldErrors.email?.[0], message: fieldErrors.message?.[0] },
    };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return fail("429 TOO MANY REQUESTS", "Too many messages. Please try again in a few minutes.");

  const instead = `Please email ${site.email} instead.`;
  const key = process.env.RESEND_API_KEY;
  if (!key) return fail("503 UNAVAILABLE", `The email service is not set up on this site. ${instead}`);

  try {
    const { error } = await new Resend(key).emails.send({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO ?? site.email,
      replyTo: parsed.data.email,
      subject: `Portfolio message from ${parsed.data.name}`,
      text: `${parsed.data.message}\n\n${parsed.data.name} <${parsed.data.email}>`,
    });
    if (error) {
      // The full reason stays in the server log; visitors get the part that concerns them.
      console.error("Contact form:", error.name, error.message);
      if (/quota|rate_limit/.test(error.name)) return fail("503 UNAVAILABLE", `The email service has reached its sending limit. ${instead}`);
      if (/api_key/.test(error.name)) return fail("503 UNAVAILABLE", `The email service refused this site's key. ${instead}`);
      return fail("502 BAD GATEWAY", `The email service did not accept the message. ${instead}`);
    }
  } catch (error) {
    console.error("Contact form:", error);
    return fail("504 NO RESPONSE", `The email service could not be reached. ${instead}`);
  }
  return sent;
}
