"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  values?: { name: string; email: string; message: string };
};

const schema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.email().max(120),
  message: z.string().trim().min(10).max(3000),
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

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const values = {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    message: String(form.get("message") ?? ""),
  };
  const fail = (message: string): ContactState => ({ status: "error", message, values });

  if (form.get("company")) return { status: "success", message: "Thanks, your message was sent." };

  const parsed = schema.safeParse(values);
  if (!parsed.success) return fail("Enter your name, a valid email and at least 10 characters.");

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return fail("Too many messages. Please try again in a few minutes.");

  const unavailable = fail(`The form could not send. Please email ${site.email} instead.`);
  const key = process.env.RESEND_API_KEY;
  if (!key) return unavailable;

  try {
    const { error } = await new Resend(key).emails.send({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO ?? site.email,
      replyTo: parsed.data.email,
      subject: `Portfolio message from ${parsed.data.name}`,
      text: `${parsed.data.message}\n\n${parsed.data.name} <${parsed.data.email}>`,
    });
    if (error) return unavailable;
  } catch {
    return unavailable;
  }
  return { status: "success", message: "Thanks, your message was sent." };
}
