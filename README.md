# jackreilly.org

A multi-page portfolio site highlighting **Jack Reilly** — Finance Risk Associate at Wells Fargo, Mizzou alum.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (restrained scroll-reveal)
- **Zod** + Server Actions for the contact form
- **next-themes** light/dark
- Deploys to **Vercel** with zero config

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: set NEXT_PUBLIC_SITE_URL
npm run dev
```

App runs at <http://localhost:3000>.

## Routes

- `/` — Hero, "Currently" highlight, "What drives me"
- `/about` — Full bio + strengths
- `/experience` — Timeline of every role
- `/education` — Mizzou + Kirkwood
- `/contact` — Contact form (currently logs to server console — see below)

## Source of truth

All resume content lives in [`src/lib/profile.ts`](src/lib/profile.ts). Edit one file to update name, headline, experience, education, skills, and the LinkedIn URL.

The headshot is [`public/jack.jpg`](public/jack.jpg).

## Wiring real email delivery

The contact server action ([`src/actions/contact.ts`](src/actions/contact.ts)) currently validates input with Zod and `console.log`s the payload — no email is sent. To turn it on:

1. `npm install resend`
2. In Vercel project settings (or `.env.local` for local dev), set:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` (where messages should be delivered)
3. Replace the `console.log("[contact]", parsed.data);` line with:

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
await resend.emails.send({
  from: "Jack's Site <noreply@jackreilly.org>",
  to: process.env.CONTACT_TO_EMAIL!,
  replyTo: parsed.data.email,
  subject: `New message from ${parsed.data.name}`,
  text: parsed.data.message,
});
```

That's the entire integration — no schema changes, no DB.

## Deployment

```bash
npx vercel link
npx vercel deploy --prod
```

Set `NEXT_PUBLIC_SITE_URL` to your production domain so OG / canonical URLs resolve correctly.

## Build

```bash
npm run build
npm run start
```

## Lint

```bash
npm run lint
```
