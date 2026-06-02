# ApplyPlainly

ApplyPlainly is an AI Resume + Cover Letter Rewriter MVP. Users paste resume text and a job description, choose a tone and output type, and receive structured application materials.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Server-side API route
- OpenAI-compatible AI provider abstraction

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

```env
AI_PROVIDER=
AI_BASE_URL=
AI_API_KEY=
AI_MODEL=
NEXT_PUBLIC_STRIPE_PAYMENT_LINK=
```

- `AI_PROVIDER`: supported values are `openai-compatible`, `gemma`, and `local`.
- `AI_BASE_URL`: base URL for the provider chat completions endpoint.
- `AI_API_KEY`: server-side API key. Do not expose it in client code.
- `AI_MODEL`: model name sent to the provider.
- `NEXT_PUBLIC_STRIPE_PAYMENT_LINK`: optional placeholder payment link for the MVP CTA.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Privacy Posture

The MVP does not save resume text or job descriptions. Resume text and job descriptions are held in React state on the client while the user edits the form, then sent to the server-side generation route and configured AI provider for generation.

The app uses `sessionStorage` only for the anonymous browser-session generation count. It does not store resume text or job descriptions in `localStorage` or `sessionStorage`.

## Safety And Integrity Posture

The AI prompt instructs the model not to fabricate experience, credentials, employers, tools, degrees, certifications, metrics, or achievements. Missing qualifications should be identified as gaps.

ApplyPlainly helps rewrite and organize application materials. It does not guarantee interviews, employment, hiring outcomes, or ATS ranking.

## Payment Note

The MVP uses `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` as a placeholder payment link for the upgrade CTA. It does not implement full Stripe checkout, accounts, billing history, or subscriptions.

## Deployment

ApplyPlainly is a Vercel-ready Next.js app. Configure the required environment variables in Vercel before deploying.
