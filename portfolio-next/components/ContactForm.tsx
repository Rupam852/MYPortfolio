"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { profile } from "@/data/portfolio";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    // Open mailto fallback prefilled with the user's message
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Your Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="form-control mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm"
          />
          <p className="error-msg mt-1.5 items-center gap-1 text-xs text-rose-500">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Error: Please enter your name (at least 2 characters).</span>
          </p>
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="form-control mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm"
          />
          <p className="error-msg mt-1.5 items-center gap-1 text-xs text-rose-500">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Error: Enter a valid email like you@example.com.</span>
          </p>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Project or Opportunity Details
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your project, role, or collaboration idea..."
          className="form-control mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm resize-none"
        />
        <p className="error-msg mt-1.5 items-center gap-1 text-xs text-rose-500">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Error: Please write at least 10 characters.</span>
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Send Message
        </button>

        {submitted && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Mail client opened! Looking forward to connecting.
          </span>
        )}
      </div>
    </form>
  );
}
