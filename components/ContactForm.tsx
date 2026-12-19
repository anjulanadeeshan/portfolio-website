"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions/contact";

const field = "mt-1 w-full rounded-md border border-line-strong bg-bg px-3 py-2";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });
  return (
    <form action={action} className="card space-y-4 p-6">
      <label className="block text-sm font-medium">
        Name
        <input name="name" required maxLength={80} autoComplete="name" defaultValue={state.values?.name} className={field} />
      </label>
      <label className="block text-sm font-medium">
        Email
        <input name="email" type="email" required maxLength={120} autoComplete="email" defaultValue={state.values?.email} className={field} />
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea name="message" required minLength={10} maxLength={3000} rows={5} defaultValue={state.values?.message} className={field} />
      </label>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button type="submit" disabled={pending} className="btn btn-primary">
        {pending ? "Sending…" : "Send message"}
      </button>
      <p role="status" className={`text-sm ${state.status === "error" ? "text-danger" : "text-green"}`}>
        {state.message}
      </p>
    </form>
  );
}
