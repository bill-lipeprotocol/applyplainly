# Deployment

ApplyPlainly is ready to deploy as a standard Next.js App Router project on Vercel.

## Vercel Setup

1. Import the project into Vercel.
2. Use the default Next.js framework preset.
3. Add the required environment variables.
4. Deploy.

## Required Environment Variables

```env
AI_PROVIDER=
AI_BASE_URL=
AI_API_KEY=
AI_MODEL=
NEXT_PUBLIC_STRIPE_PAYMENT_LINK=
```

`NEXT_PUBLIC_STRIPE_PAYMENT_LINK` is optional for the placeholder payment CTA. If it is empty, the app shows “Payment link coming soon.”

## Post-Deploy Smoke Test

- Open the home page.
- Confirm the form renders on desktop and mobile.
- Use “Try with sample text.”
- Submit one generation with valid provider credentials.
- Confirm results render in structured sections.
- Confirm copy buttons work.
- Confirm a second generation in the same browser session shows the payment CTA.
- Open each SEO page:
  - `/resume-rewriter`
  - `/cover-letter-generator`
  - `/job-description-resume-match`
  - `/career-change-resume-helper`
  - `/entry-level-resume-helper`

## Privacy Reminder

Do not add database, file, analytics, or browser-storage persistence for resume text or job descriptions without a deliberate privacy review.
