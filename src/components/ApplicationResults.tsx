import type { ApplicationOutput, RewrittenResumeBullet } from '@/types/application';
import type { ReactNode } from 'react';
import { CopyButton } from './CopyButton';
import { Disclaimer } from './Disclaimer';

interface ApplicationResultsProps {
  output: ApplicationOutput;
}

export function ApplicationResults({ output }: ApplicationResultsProps) {
  const allBulletsText = formatBullets(output.rewritten_resume_bullets);

  return (
    <section className="space-y-5" aria-labelledby="results-heading">
      <div>
        <h2 id="results-heading" className="text-2xl font-semibold text-gray-950">
          Your application draft
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Review every detail before using it in an application.
        </p>
      </div>

      <Disclaimer />

      <ResultSection title="Resume Fit Summary" copyText={output.resume_fit_summary}>
        <p>{output.resume_fit_summary || 'No resume fit summary requested.'}</p>
      </ResultSection>

      <ResultSection
        title="Improved Professional Summary"
        copyText={output.improved_professional_summary}
      >
        <p>{output.improved_professional_summary || 'No professional summary requested.'}</p>
      </ResultSection>

      <ResultSection title="Rewritten Resume Bullets" copyText={allBulletsText}>
        {output.rewritten_resume_bullets.length > 0 ? (
          <div className="space-y-4">
            {output.rewritten_resume_bullets.map((bullet, index) => (
              <div key={`${bullet.rewritten_bullet}-${index}`} className="border-l-2 border-gray-200 pl-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-gray-500">
                  Source detail
                </p>
                <p className="mt-1 text-gray-700">{bullet.original_or_source_detail}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-normal text-gray-500">
                  Rewritten bullet
                </p>
                <p className="mt-1 text-gray-950">{bullet.rewritten_bullet}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-normal text-gray-500">
                  Why this is better
                </p>
                <p className="mt-1 text-gray-700">{bullet.why_this_is_better}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No bullet rewrites requested.</p>
        )}
      </ResultSection>

      <ResultSection
        title="Missing or Weak Keywords"
        copyText={output.missing_or_weak_keywords.join('\n')}
      >
        {output.missing_or_weak_keywords.length > 0 ? (
          <ul className="list-disc space-y-1 pl-5">
            {output.missing_or_weak_keywords.map((keyword) => (
              <li key={keyword}>{keyword}</li>
            ))}
          </ul>
        ) : (
          <p>No missing or weak keywords identified.</p>
        )}
      </ResultSection>

      <ResultSection title="Cover Letter Draft" copyText={output.cover_letter_draft}>
        <p className="whitespace-pre-wrap">{output.cover_letter_draft || 'No cover letter requested.'}</p>
      </ResultSection>

      <ResultSection title="Suggested Resume Edits" copyText={output.suggested_resume_edits.join('\n')}>
        {output.suggested_resume_edits.length > 0 ? (
          <ul className="list-disc space-y-1 pl-5">
            {output.suggested_resume_edits.map((edit) => (
              <li key={edit}>{edit}</li>
            ))}
          </ul>
        ) : (
          <p>No additional edits suggested.</p>
        )}
      </ResultSection>

      <section className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="text-lg font-semibold">Accuracy Warning</h3>
          <CopyButton
            text={`${output.accuracy_warning}\n\nDo not include claims, metrics, tools, or achievements you cannot honestly support.`}
          />
        </div>
        <p className="mt-3 whitespace-pre-wrap">
          {output.accuracy_warning || 'Review the generated content carefully for accuracy.'}
        </p>
        <p className="mt-3 font-medium">
          Do not include claims, metrics, tools, or achievements you cannot honestly support.
        </p>
      </section>
    </section>
  );
}

function ResultSection({
  title,
  copyText,
  children,
}: {
  title: string;
  copyText: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="text-lg font-semibold text-gray-950">{title}</h3>
        <CopyButton text={copyText} />
      </div>
      <div className="mt-4 text-sm leading-6 text-gray-700">{children}</div>
    </section>
  );
}

function formatBullets(bullets: RewrittenResumeBullet[]): string {
  return bullets
    .map(
      (bullet) =>
        `Source: ${bullet.original_or_source_detail}\nRewrite: ${bullet.rewritten_bullet}\nWhy: ${bullet.why_this_is_better}`,
    )
    .join('\n\n');
}
