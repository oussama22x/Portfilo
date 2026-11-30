"use client";

import * as React from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { DATA } from "@/data/resume";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type SubmitState =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; text: string }
  | { type: "error"; text: string; mailtoHref?: string };

export function ContactSection() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [status, setStatus] = React.useState<SubmitState>({ type: "idle" });

  const buildMailtoHref = React.useCallback(
    (senderName: string, senderEmail: string, body: string) => {
      const subject = encodeURIComponent(
        `Portfolio inquiry${senderName ? ` from ${senderName}` : ""}`
      );
      const formattedBody = encodeURIComponent(
        `From: ${senderName || "Visitor"} (${senderEmail || "no email provided"})\n\n${body}`
      );
      return `mailto:${DATA.contact.email}?subject=${subject}&body=${formattedBody}`;
    },
    []
  );

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        fallbackMailto?: boolean;
      };

      if (res.ok && data.ok) {
        setName("");
        setEmail("");
        setMessage("");
        setStatus({
          type: "success",
          text: "Message sent. I will get back to you shortly.",
        });
        return;
      }

      const mailtoHref = data.fallbackMailto
        ? buildMailtoHref(name, email, message)
        : undefined;

      setStatus({
        type: "error",
        text: data.error ?? "Something went wrong. Please email me directly.",
        mailtoHref,
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please use the direct email link instead.",
        mailtoHref: buildMailtoHref(name, email, message),
      });
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* Direct channels */}
      <Card className="flex flex-col justify-between p-6 lg:col-span-2">
        <div className="space-y-5">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Direct contact
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Available for full-stack engineering roles, freelance builds, and
              application security audits.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-background/60 px-3 py-2.5">
              <a
                href={`mailto:${DATA.contact.email}`}
                className="flex min-w-0 items-center gap-2 text-foreground hover:text-primary transition-colors"
              >
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="truncate">{DATA.contact.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="size-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="size-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 px-1 text-muted-foreground">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{DATA.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-border/60 pt-5">
          <a
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <Github className="size-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <Linkedin className="size-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <Mail className="size-3.5" aria-hidden="true" />
            <span>Mailto</span>
          </a>
        </div>
      </Card>

      {/* Contact form */}
      <Card className="p-6 lg:col-span-3">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium text-foreground"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium text-foreground"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={200}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-foreground"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              minLength={10}
              maxLength={4000}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the project, role, or security audit scope..."
              className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
            />
          </div>

          {status.type !== "idle" && status.type !== "submitting" && (
            <div
              role="status"
              aria-live="polite"
              className={
                status.type === "success"
                  ? "rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300"
                  : "rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-800 dark:text-amber-300"
              }
            >
              <p>{status.text}</p>
              {status.type === "error" && status.mailtoHref && (
                <a
                  href={status.mailtoHref}
                  className="mt-1.5 inline-flex items-center gap-1 font-semibold underline underline-offset-2"
                >
                  Open pre-filled email in your mail app
                </a>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Button
              type="submit"
              disabled={status.type === "submitting"}
              className="gap-2"
            >
              <Send className="size-3.5" aria-hidden="true" />
              <span>
                {status.type === "submitting" ? "Sending..." : "Send message"}
              </span>
            </Button>

            <a
              href={buildMailtoHref(name, email, message)}
              className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Or send via mailto
            </a>
          </div>
        </form>
      </Card>
    </div>
  );
}
