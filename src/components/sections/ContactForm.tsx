"use client";

import { useRef, useState, type FormEvent } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

import { ContactSchema, type ContactInput } from "@/lib/validation";
import {
  collectBrowserContext,
  getLeadsConfig,
  submitInquiry,
  type LeadsConfig,
} from "@/lib/leadsClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type FieldErrors = Partial<Record<keyof ContactInput, string[]>>;

export function ContactForm() {
  const cfgResult = getLeadsConfig();

  if (!cfgResult.ok) {
    // Vercel may build with incomplete env; render a graceful fallback rather
    // than crashing prerender. Once the env vars are populated and a redeploy
    // runs, the real form takes over without any code change.
    return (
      <div className="rounded-lg border border-amber-400/50 bg-amber-400/10 p-4 text-sm">
        <p className="font-medium">Contact form is temporarily unavailable.</p>
        <p className="mt-2 text-muted">
          In the meantime, email Jack directly at{" "}
          <a href="mailto:reillyje@gmail.com" className="underline">
            reillyje@gmail.com
          </a>
          .
        </p>
        {process.env.NODE_ENV !== "production" && (
          <p className="mt-2 text-xs text-muted">
            Dev hint: missing env — {cfgResult.missing.join(", ")}
          </p>
        )}
      </div>
    );
  }

  return <ContactFormReady config={cfgResult.config} />;
}

function ContactFormReady({ config: cfg }: { config: LeadsConfig }) {
  const turnstileRef = useRef<TurnstileInstance | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});

    const formEl = event.currentTarget;
    const data = new FormData(formEl);

    const parsed = ContactSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    });

    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors as FieldErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    const honeypot = String(data.get("website") ?? "");
    // The widget exposes the current token via getResponse(); if it's missing
    // the challenge hasn't completed yet.
    const token = turnstileRef.current?.getResponse() ?? "";
    if (!token) {
      toast.error("Quick anti-spam check still loading — give it a second and try again.");
      return;
    }

    setPending(true);
    try {
      const result = await submitInquiry({
        config: cfg,
        payload: { ...parsed.data, website: honeypot },
        turnstileToken: token,
        context: collectBrowserContext(),
      });

      if (result.accepted) {
        toast.success("Thanks — Jack will be in touch.");
        formRef.current?.reset();
        // Reset Turnstile so the next submission gets a fresh token; the
        // existing one is single-use.
        turnstileRef.current?.reset();
      } else {
        toast.error(result.message);
        // Rate-limit / Turnstile failures often correlate with a stale token;
        // refresh the widget so the user can retry without reloading.
        if (result.status === 429 || result.code === "FORBIDDEN") {
          turnstileRef.current?.reset();
        }
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-xs text-red-500">
              {errors.name[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-red-500">
              {errors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Tell Jack a bit about what's on your mind."
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-red-500">
            {errors.message[0]}
          </p>
        )}
      </div>

      {/* Honeypot: visually hidden, off the tab order. Real users never see or
          fill this; bots that fill every field on a page do. The backend
          silently drops submissions where this is non-empty. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <Turnstile
        ref={turnstileRef}
        siteKey={cfg.turnstileSiteKey}
        options={{ theme: "auto", size: "flexible" }}
      />

      <div className="flex items-center justify-between gap-4 pt-2">
        <p className="text-xs text-muted">
          Replies usually come within a few business days.
        </p>
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
          {!pending && <ArrowRight className="h-4 w-4" />}
        </Button>
      </div>
    </form>
  );
}
