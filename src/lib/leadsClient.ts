/**
 * Tiny client for the Profenius shared leads backend.
 *
 * Reads its config from NEXT_PUBLIC_* env vars so the public values (API URL,
 * tenant slug, form slug, Turnstile site key) ship to the browser bundle.
 *
 * `getLeadsConfig()` returns a result object instead of throwing — Next.js
 * prerenders /contact at build time, and a missing-config throw there would
 * break the entire deploy. With a result type the component can render a
 * graceful "contact form unavailable" fallback when env is incomplete.
 */

export type LeadsConfig = {
  apiUrl: string;
  tenantSlug: string;
  formSlug: string;
  turnstileSiteKey: string;
};

export type LeadsConfigResult =
  | { ok: true; config: LeadsConfig }
  | { ok: false; missing: string[] };

export function getLeadsConfig(): LeadsConfigResult {
  const apiUrl = process.env.NEXT_PUBLIC_LEADS_API_URL;
  const tenantSlug = process.env.NEXT_PUBLIC_LEADS_TENANT_SLUG;
  const formSlug = process.env.NEXT_PUBLIC_LEADS_FORM_SLUG;
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const missing: string[] = [];
  if (!apiUrl) missing.push("NEXT_PUBLIC_LEADS_API_URL");
  if (!tenantSlug) missing.push("NEXT_PUBLIC_LEADS_TENANT_SLUG");
  if (!formSlug) missing.push("NEXT_PUBLIC_LEADS_FORM_SLUG");
  if (!turnstileSiteKey) missing.push("NEXT_PUBLIC_TURNSTILE_SITE_KEY");

  if (missing.length > 0) return { ok: false, missing };
  return {
    ok: true,
    config: {
      apiUrl: apiUrl!,
      tenantSlug: tenantSlug!,
      formSlug: formSlug!,
      turnstileSiteKey: turnstileSiteKey!,
    },
  };
}

export type InquiryPayload = {
  name: string;
  email: string;
  message: string;
  // Honeypot field — server checks form.spam_rules.honeypotField (currently
  // "website"). Real users never fill this; bots do.
  website?: string;
};

export type InquiryContext = {
  sourceUrl?: string;
  referrer?: string;
  landingPage?: string;
  pageTitle?: string;
  screenWidth?: number;
  screenHeight?: number;
};

export type InquirySuccess = { accepted: true; submissionId: string };
export type InquiryFailure = {
  accepted: false;
  status: number;
  code: string;
  message: string;
};
export type InquiryResult = InquirySuccess | InquiryFailure;

export async function submitInquiry(args: {
  config: LeadsConfig;
  payload: InquiryPayload;
  turnstileToken: string;
  context?: InquiryContext;
}): Promise<InquiryResult> {
  const { config: cfg } = args;

  let response: Response;
  try {
    response = await fetch(`${cfg.apiUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tenantSlug: cfg.tenantSlug,
        formSlug: cfg.formSlug,
        turnstileToken: args.turnstileToken,
        payload: args.payload,
        context: args.context,
      }),
    });
  } catch (err) {
    return {
      accepted: false,
      status: 0,
      code: "NETWORK",
      message: err instanceof Error ? err.message : "network error",
    };
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (response.ok) {
    return body as InquirySuccess;
  }

  const errBody = body as
    | { error?: { code?: string; message?: string } }
    | null;
  return {
    accepted: false,
    status: response.status,
    code: errBody?.error?.code ?? "UNKNOWN",
    message:
      errBody?.error?.message ??
      `Submission failed (${response.status}). Please try again.`,
  };
}

export function collectBrowserContext(): InquiryContext {
  if (typeof window === "undefined") return {};
  return {
    sourceUrl: window.location.href,
    referrer: document.referrer || undefined,
    landingPage: window.location.pathname,
    pageTitle: document.title || undefined,
    screenWidth: window.screen?.width,
    screenHeight: window.screen?.height,
  };
}
