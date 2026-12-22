"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { sendMessage, type ContactState, type ContactValues } from "@/app/actions/contact";
import { toast } from "@/lib/toast";

type Name = keyof ContactValues;
type Errors = Partial<ContactValues>;
const names: Name[] = ["name", "email", "message"];

// The server checks everything again; this only answers sooner.
function check(form: HTMLFormElement): Errors {
  const field = (name: Name) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
  const errors: Errors = {};
  if (!field("name").value.trim()) errors.name = "Enter your name.";
  if (!field("email").value.trim() || !field("email").validity.valid) errors.email = "Enter a valid email address.";
  if (field("message").value.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

async function send(previous: ContactState, form: FormData): Promise<ContactState> {
  try {
    return await sendMessage(previous, form);
  } catch {
    const text = (name: Name) => String(form.get(name) ?? "");
    return {
      status: "error",
      code: "NETWORK ERROR",
      message: "The message could not reach the server. Check your connection and try again.",
      values: { name: text("name"), email: text("email"), message: text("message") },
    };
  }
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ContactState, FormData>(send, { status: "idle" });
  const [edited, setEdited] = useState<Errors | null>(null); // errors found here, or cleared by typing
  const [seen, setSeen] = useState<ContactState | null>(null); // the result the button no longer shows
  const errors = edited ?? (pending ? {} : (state.fields ?? {}));
  // What the button says follows the real result. A failure stays until something is typed or sent again.
  const fresh = !pending && seen !== state;
  const failed = fresh && state.status === "error" && !state.fields;
  const label = pending ? "Sending…" : failed ? "Not sent. Try again" : fresh && state.status === "success" ? "Sent ✓" : "Send message";

  useEffect(() => {
    if (state.status === "idle") return;
    const { status, code = "", message = "", fields } = state;
    if (status === "success") {
      toast({ topic: "contact", code, message, onClose: () => setSeen(state) });
    } else if (fields) {
      const first = names.find((name) => fields[name]);
      if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
    } else {
      toast({ topic: "contact", tone: "error", code, message, onRetry: () => form.current?.requestSubmit() });
    }
  }, [state]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const found = check(e.currentTarget);
    const first = names.find((name) => found[name]);
    if (!first) return setEdited(null);
    e.preventDefault();
    setEdited(found);
    (e.currentTarget.elements.namedItem(first) as HTMLElement).focus();
  };

  const field = (name: Name) => ({
    id: `contact-${name}`,
    name,
    required: true,
    defaultValue: state.values?.[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onChange: () => errors[name] && setEdited({ ...errors, [name]: undefined }),
    className: "field",
  });
  const caption = (name: Name, text: string) => (
    <label htmlFor={`contact-${name}`} className="block text-sm font-medium">
      {text}
    </label>
  );
  const error = (name: Name) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-danger">
        {errors[name]}
      </p>
    );

  return (
    <form ref={form} action={action} onSubmit={onSubmit} onInput={() => failed && setSeen(state)} noValidate aria-label="Send a message" className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      <div>
        {caption("name", "Name")}
        <div className="field-line"><input {...field("name")} maxLength={80} autoComplete="name" /></div>
        {error("name")}
      </div>
      <div>
        {caption("email", "Email")}
        <div className="field-line"><input {...field("email")} type="email" maxLength={120} autoComplete="email" /></div>
        {error("email")}
      </div>
      <div className="sm:col-span-2">
        {caption("message", "Message")}
        <div className="field-line"><textarea {...field("message")} maxLength={3000} rows={4} /></div>
        {error("message")}
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button
        type="submit"
        disabled={pending}
        className={`btn btn-primary ${failed ? "is-error" : ""} min-h-11 min-w-36 cursor-pointer justify-self-start disabled:cursor-wait disabled:opacity-70 max-sm:w-full`}
      >
        {/* All four share one place, so the button keeps its size. */}
        <span className="grid *:[grid-area:1/1]">
          {["Send message", "Sending…", "Sent ✓", "Not sent. Try again"].map((text) => (
            <span key={text} aria-hidden={text !== label} className={`swap ${text === label ? "is-active" : ""}`}>{text}</span>
          ))}
        </span>
      </button>
    </form>
  );
}
