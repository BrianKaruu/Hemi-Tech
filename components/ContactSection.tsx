"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

type Status = "idle" | "sending" | "sent" | "mailto";

const inputClass =
  "w-full rounded-lg border border-surface-dark-border bg-surface-dark-input px-4 py-3 text-base text-surface-dark-foreground placeholder:text-surface-dark-muted/60 focus:border-primary focus:outline-none";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    const m = message.trim();

    if (!n || !em || !m) {
      setError("Please fill in your name, email, and a short note about your project.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: n, email: em, message: m }),
      });
      if (!res.ok) throw new Error(`Contact API responded ${res.status}`);
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      // Fall back to the visitor's email app so no enquiry is lost.
      const subject = encodeURIComponent(`Project inquiry from ${n}`);
      const body = encodeURIComponent(`Name: ${n}\nEmail: ${em}\n\n${m}`);
      window.location.href = `mailto:${siteConfig.brand.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-surface-dark py-24 text-surface-dark-foreground md:py-36">
      <div className="container-hemi">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-5 font-mono text-xs font-medium tracking-wide text-primary">
              {siteConfig.contact.eyebrow}
            </p>
            <h2 className="text-4xl leading-[1.06] sm:text-5xl md:text-6xl">{siteConfig.contact.headline}</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-surface-dark-muted">
              {siteConfig.contact.subline}
            </p>
            <div className="mt-8">
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="inline-flex items-center gap-1.5 text-base font-medium text-surface-dark-foreground underline decoration-surface-dark-border underline-offset-8 transition-colors hover:text-primary hover:decoration-primary"
              >
                {siteConfig.brand.email}
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-surface-dark-muted">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Weber"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-surface-dark-muted">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-surface-dark-muted">
                Project details
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What are you building, and what timeline do you have in mind?"
                className={`${inputClass} resize-none`}
              />
            </div>

            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}

            {status === "sent" ? (
              <p role="status" className="text-sm text-primary">
                Thanks! Your message is on its way. We&apos;ll reply within 24 hours.
              </p>
            ) : null}

            {status === "mailto" ? (
              <p role="status" className="text-sm text-surface-dark-muted">
                Your email app should open now. You can also write directly to {siteConfig.brand.email}.
              </p>
            ) : null}

            <div className="pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
