import Link from 'next/link';

import type { SeoPageContent } from '@/lib/seo-pages';

interface SeoLandingPageProps {
  page: SeoPageContent;
}

export function SeoLandingPage({ page }: SeoLandingPageProps) {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-gray-950">
          Back to ApplyPlainly
        </Link>

        <section className="py-10">
          <h1 className="text-4xl font-semibold tracking-normal text-gray-950 sm:text-5xl">
            {page.heading}
          </h1>
          <p className="mt-5 text-lg leading-8 text-gray-700">{page.intro}</p>
          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex rounded-md bg-gray-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2"
            >
              Rewrite my application
            </Link>
          </div>
        </section>

        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-950">How it helps</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-gray-700">
            {page.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-6 text-amber-950">
          <h2 className="text-xl font-semibold">Important notes</h2>
          <p className="mt-3">
            This tool helps rewrite and organize your materials. It does not guarantee interviews or
            employment.
          </p>
          <p className="mt-3">
            Your resume text is used to generate this response. The MVP does not save your resume or
            job description.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-950">FAQ</h2>
          <div className="mt-5 space-y-4">
            {page.faqs.map((faq) => (
              <article key={faq.question} className="rounded-lg border border-gray-200 bg-white p-5">
                <h3 className="font-semibold text-gray-950">{faq.question}</h3>
                <p className="mt-2 leading-7 text-gray-700">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
