'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

import type {
  ApplicationInput,
  ApplicationOutput,
  DesiredTone,
  OutputType,
} from '@/types/application';
import {
  canGenerateInSession,
  getSessionGenerationCount,
  incrementSessionGenerationCount,
} from '@/lib/session-limit';
import { ApplicationResults } from './ApplicationResults';
import { Disclaimer } from './Disclaimer';
import { PaymentCTA } from './PaymentCTA';

const INITIAL_INPUT: ApplicationInput = {
  resumeText: '',
  jobDescription: '',
  targetJobTitle: '',
  targetCompany: '',
  desiredTone: 'professional',
  outputType: 'full_application_package',
};

const SAMPLE_RESUME = `Jordan Lee
Customer Operations Specialist

Professional Summary
Customer operations specialist with 4 years of experience supporting business clients, resolving account issues, improving support workflows, and collaborating with sales and product teams. Known for clear communication, careful documentation, and steady follow-through in fast-moving environments.

Experience
Customer Operations Specialist, Northstar Desk Solutions
- Managed a queue of business customer requests related to onboarding, billing questions, account setup, and service changes.
- Documented recurring customer issues and shared patterns with product and operations teammates during weekly review meetings.
- Helped update internal help center articles so support representatives could answer common questions more consistently.
- Coordinated with account managers to prepare renewal notes and summarize customer needs before scheduled check-ins.

Client Support Associate, Harborline Software
- Responded to customer questions by email and chat while maintaining a professional and calm tone.
- Tracked support cases in a CRM and escalated technical issues with clear reproduction notes.
- Assisted with training materials for new support hires, including response templates and process checklists.

Skills
Customer support, CRM documentation, account coordination, written communication, workflow improvement, cross-functional collaboration, onboarding support, issue escalation.`;

const SAMPLE_JOB_DESCRIPTION = `Role: Customer Success Coordinator
Company: Fictional Growth Platform

We are hiring a Customer Success Coordinator to help business customers onboard successfully, understand product features, and receive timely support. The ideal candidate has experience in customer operations, account coordination, CRM documentation, and written communication. This person will partner with sales, support, and product teams to identify customer needs, document trends, and improve internal workflows.

Responsibilities include responding to customer inquiries, preparing onboarding notes, tracking account health details, escalating technical issues with clear context, maintaining help center resources, and supporting renewal preparation. Strong candidates are organized, professional, comfortable managing multiple customer requests, and able to translate customer feedback into practical process improvements.

Preferred qualifications include experience with B2B software customers, CRM tools, customer onboarding, support documentation, and cross-functional communication.`;

type ApiResponse =
  | {
      ok: true;
      data: ApplicationOutput;
    }
  | {
      ok: false;
      error: string;
    };

const TONE_OPTIONS: Array<{ label: string; value: DesiredTone }> = [
  { label: 'Professional', value: 'professional' },
  { label: 'Confident', value: 'confident' },
  { label: 'Warm', value: 'warm' },
  { label: 'Concise', value: 'concise' },
  { label: 'Entry-level', value: 'entry-level' },
  { label: 'Executive', value: 'executive' },
];

const OUTPUT_OPTIONS: Array<{ label: string; value: OutputType }> = [
  { label: 'Resume summary only', value: 'resume_summary_only' },
  { label: 'Bullet rewrites only', value: 'bullet_rewrites_only' },
  { label: 'Cover letter only', value: 'cover_letter_only' },
  { label: 'Full application package', value: 'full_application_package' },
];

export function ApplicationForm() {
  const [input, setInput] = useState<ApplicationInput>(INITIAL_INPUT);
  const [result, setResult] = useState<ApplicationOutput | null>(null);
  const [error, setError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasUsedFreeGeneration, setHasUsedFreeGeneration] = useState(false);

  useEffect(() => {
    setHasUsedFreeGeneration(getSessionGenerationCount() >= 1);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canGenerateInSession()) {
      setHasUsedFreeGeneration(true);
      return;
    }

    setIsGenerating(true);
    setError('');
    setResult(null);

    const payload: ApplicationInput = {
      resumeText: input.resumeText,
      jobDescription: input.jobDescription,
      desiredTone: input.desiredTone,
      outputType: input.outputType,
      targetCompany: input.targetCompany?.trim() || undefined,
      targetJobTitle: input.targetJobTitle?.trim() || undefined,
    };

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const body = (await response.json()) as ApiResponse;

      if (!response.ok || !body.ok) {
        setError(body.ok ? 'Unable to generate application materials right now.' : body.error);
        return;
      }

      setResult(body.data);
      incrementSessionGenerationCount();
      setHasUsedFreeGeneration(true);
    } catch {
      setError('Unable to generate application materials right now.');
    } finally {
      setIsGenerating(false);
    }
  }

  function handleSampleText() {
    setInput({
      resumeText: SAMPLE_RESUME,
      jobDescription: SAMPLE_JOB_DESCRIPTION,
      targetJobTitle: 'Customer Success Coordinator',
      targetCompany: 'Fictional Growth Platform',
      desiredTone: 'professional',
      outputType: 'full_application_package',
    });
    setError('');
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-gray-900">Current resume text</span>
            <textarea
              value={input.resumeText}
              onChange={(event) => setInput({ ...input, resumeText: event.target.value })}
              className="mt-2 min-h-72 w-full rounded-md border border-gray-300 bg-white px-3 py-3 text-sm leading-6 text-gray-950 shadow-sm focus:border-gray-950 focus:outline-none focus:ring-1 focus:ring-gray-950"
              placeholder="Paste your resume text here."
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-gray-900">Target job description</span>
            <textarea
              value={input.jobDescription}
              onChange={(event) => setInput({ ...input, jobDescription: event.target.value })}
              className="mt-2 min-h-72 w-full rounded-md border border-gray-300 bg-white px-3 py-3 text-sm leading-6 text-gray-950 shadow-sm focus:border-gray-950 focus:outline-none focus:ring-1 focus:ring-gray-950"
              placeholder="Paste the target job description here."
              required
            />
          </label>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-gray-900">Desired tone</span>
            <select
              value={input.desiredTone}
              onChange={(event) =>
                setInput({ ...input, desiredTone: event.target.value as DesiredTone })
              }
              className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-950 shadow-sm focus:border-gray-950 focus:outline-none focus:ring-1 focus:ring-gray-950"
            >
              {TONE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-gray-900">Output type</span>
            <select
              value={input.outputType}
              onChange={(event) =>
                setInput({ ...input, outputType: event.target.value as OutputType })
              }
              className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-950 shadow-sm focus:border-gray-950 focus:outline-none focus:ring-1 focus:ring-gray-950"
            >
              {OUTPUT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-gray-900">Target company name</span>
            <input
              value={input.targetCompany ?? ''}
              onChange={(event) => setInput({ ...input, targetCompany: event.target.value })}
              className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-950 shadow-sm focus:border-gray-950 focus:outline-none focus:ring-1 focus:ring-gray-950"
              placeholder="Optional"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-gray-900">Target job title</span>
            <input
              value={input.targetJobTitle ?? ''}
              onChange={(event) => setInput({ ...input, targetJobTitle: event.target.value })}
              className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-950 shadow-sm focus:border-gray-950 focus:outline-none focus:ring-1 focus:ring-gray-950"
              placeholder="Optional"
            />
          </label>
        </div>

        <div className="mt-5">
          <Disclaimer />
        </div>

        {error ? (
          <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            {error}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={isGenerating || hasUsedFreeGeneration}
            className="inline-flex justify-center rounded-md bg-gray-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isGenerating ? 'Generating...' : 'Rewrite my application'}
          </button>
          <button
            type="button"
            onClick={handleSampleText}
            className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2"
          >
            Try with sample text
          </button>
        </div>
      </form>

      {result ? <ApplicationResults output={result} /> : null}
      {hasUsedFreeGeneration ? <PaymentCTA /> : null}
    </div>
  );
}
