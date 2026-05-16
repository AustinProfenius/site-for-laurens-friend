/**
 * Tiny client for the Profenius shared leads backend.
 *
 * Reads its config from NEXT_PUBLIC_* env vars so the public values (API URL,
 * tenant slug, form slug, Turnstile site key) ship to the browser bundle.
 */

export type LeadsConfig = {
  apiUrl: string;
  tenantSlug: string;
  formSlug: string;
  turnstileSiteKey: string;
};

export function getLeadsConfig(): LeadsConfig {
  const apiUrl = process.env.NEXT_PUBLIC_LEADS_API_URL;
  const tenantSlug = process.env.NEXT_PUBLIC_LEADS_TENANT_SLUG;
  const formSlug = process.env.NEXT_PUBLIC_LEADS_FORM_SLUG;
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!apiUrl || !tenantSlug || !formSlug || !turnstileSiteKey) {
    throw new Error(
      "Missing leads/Turnstile config — check NEXT_PUBLIC_LEADS_* and NEXT_PUBLIC_TURNSTILE_SITE_KEY in .env.local",
    );
  }
  return { apiUrl, tenantSlug, formSlug, turnstileSiteKey };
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
  payload: InquiryPayload;
  turnstileToken: string;
  context?: InquiryContext;
}): Promise<InquiryResult> {
  const cfg = getLeadsConfig();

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
