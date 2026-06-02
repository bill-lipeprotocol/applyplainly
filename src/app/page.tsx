import { ApplicationForm } from '@/components/ApplicationForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <section className="py-8 sm:py-12">
          <p className="text-sm font-semibold uppercase tracking-normal text-gray-500">ApplyPlainly</p>
          <div className="mt-4 max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-normal text-gray-950 sm:text-5xl">
              Turn your resume into a stronger job application.
            </h1>
            <p className="mt-5 text-lg leading-8 text-gray-700">
              Paste your resume and a job description. Get tailored bullet rewrites, a professional
              summary, and a cover letter draft.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2 text-sm text-gray-600 sm:flex-row sm:items-center sm:gap-6">
            <span>No account required for the first draft.</span>
            <span>
              This tool helps rewrite and organize your materials. It does not guarantee interviews
              or employment.
            </span>
          </div>
        </section>

        <ApplicationForm />
      </div>
    </main>
  );
}
