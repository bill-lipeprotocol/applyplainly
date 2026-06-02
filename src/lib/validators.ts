import type {
  ApplicationInput,
  ApplicationOutput,
  DesiredTone,
  OutputType,
} from '@/types/application';

const DESIRED_TONES: DesiredTone[] = [
  'professional',
  'confident',
  'warm',
  'concise',
  'entry-level',
  'executive',
];

const OUTPUT_TYPES: OutputType[] = [
  'resume_summary_only',
  'bullet_rewrites_only',
  'cover_letter_only',
  'full_application_package',
];

const MIN_RESUME_CHARS = 80;
const MIN_JOB_DESCRIPTION_CHARS = 120;
const MAX_TEXT_CHARS = 24000;
const BRACKETED_PLACEHOLDER_PATTERN =
  /\[[^\]]*\b(platform|insert|add|company|job|title|metric|percentage|number|detail|date|name|phone|email|customize|replace|fill)\b[^\]]*\]/i;
const PLACEHOLDER_METRIC_PATTERN =
  /(?:\bX{1,3}\s*(?:%|percent)\b|\[\s*X{1,3}\s*%\s*\]|\bby\s+X{1,3}\b|\$X{1,3}\b|#X{1,3}\b|\b(?:handled|managed|served|supported|processed|completed|resolved|closed|saved|increased|decreased|reduced|improved|generated|delivered|coordinated|trained|onboarded|scheduled|followed up with)\s+X{1,3}\b|\bN\/A\b\s*(?:placeholder|fill|replace|customize|insert|add))/i;
const FORBIDDEN_PROMOTIONAL_LANGUAGE_PATTERN =
  /\b(expertly|perfectly|exceptional|world-class|enthusiastic|proven ability|align perfectly|perfectly align|ideal candidate|uniquely qualified)\b/i;

export interface ValidationResult {
  input?: ApplicationInput;
  error?: string;
}

export function validateApplicationInput(body: unknown): ValidationResult {
  if (!isRecord(body)) {
    return { error: 'Request body must be a JSON object.' };
  }

  const resumeText = normalizeText(body.resumeText);
  const jobDescription = normalizeText(body.jobDescription);

  if (!resumeText) {
    return { error: 'Resume text is required.' };
  }

  if (!jobDescription) {
    return { error: 'Job description is required.' };
  }

  if (resumeText.length < MIN_RESUME_CHARS) {
    return { error: 'Resume text is too short to generate reliable results.' };
  }

  if (jobDescription.length < MIN_JOB_DESCRIPTION_CHARS) {
    return {
      error: 'Job description is too short to generate reliable results.',
    };
  }

  if (resumeText.length > MAX_TEXT_CHARS || jobDescription.length > MAX_TEXT_CHARS) {
    return { error: 'Resume text and job description must each be under 24,000 characters.' };
  }

  if (!isDesiredTone(body.desiredTone)) {
    return { error: 'Desired tone is invalid.' };
  }

  if (!isOutputType(body.outputType)) {
    return { error: 'Output type is invalid.' };
  }

  return {
    input: {
      resumeText,
      jobDescription,
      targetJobTitle: optionalText(body.targetJobTitle),
      targetCompany: optionalText(body.targetCompany),
      desiredTone: body.desiredTone,
      outputType: body.outputType,
    },
  };
}

export function estimateTokens(input: ApplicationInput): number {
  const totalCharacters =
    input.resumeText.length +
    input.jobDescription.length +
    (input.targetJobTitle?.length ?? 0) +
    (input.targetCompany?.length ?? 0);

  return Math.ceil(totalCharacters / 4);
}

export function validateApplicationOutput(value: unknown): value is ApplicationOutput {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.resume_fit_summary === 'string' &&
    typeof value.improved_professional_summary === 'string' &&
    isRewrittenResumeBulletArray(value.rewritten_resume_bullets) &&
    isStringArray(value.missing_or_weak_keywords) &&
    typeof value.cover_letter_draft === 'string' &&
    isStringArray(value.suggested_resume_edits) &&
    typeof value.accuracy_warning === 'string'
  );
}

export function validateApplicationOutputQuality(output: ApplicationOutput):
  | {
      ok: true;
    }
  | {
      ok: false;
      reason: string;
    } {
  const visibleStrings = collectGeneratedVisibleStrings(output);

  if (visibleStrings.some((text) => BRACKETED_PLACEHOLDER_PATTERN.test(text))) {
    return { ok: false, reason: 'Generated output contained a placeholder.' };
  }

  if (visibleStrings.some((text) => PLACEHOLDER_METRIC_PATTERN.test(text))) {
    return { ok: false, reason: 'Generated output contained a placeholder metric.' };
  }

  if (visibleStrings.some((text) => FORBIDDEN_PROMOTIONAL_LANGUAGE_PATTERN.test(text))) {
    return { ok: false, reason: 'Generated output contained unsupported promotional language.' };
  }

  return { ok: true };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function optionalText(value: unknown): string | undefined {
  const text = normalizeText(value);
  return text.length > 0 ? text : undefined;
}

function isDesiredTone(value: unknown): value is DesiredTone {
  return typeof value === 'string' && DESIRED_TONES.includes(value as DesiredTone);
}

function isOutputType(value: unknown): value is OutputType {
  return typeof value === 'string' && OUTPUT_TYPES.includes(value as OutputType);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isRewrittenResumeBulletArray(value: unknown): boolean {
  return (
    Array.isArray(value) &&
    value.length <= 10 &&
    value.every(
      (item) =>
        isRecord(item) &&
        typeof item.original_or_source_detail === 'string' &&
        typeof item.rewritten_bullet === 'string' &&
        typeof item.why_this_is_better === 'string',
    )
  );
}

function collectGeneratedVisibleStrings(output: ApplicationOutput): string[] {
  return [
    output.resume_fit_summary,
    output.improved_professional_summary,
    ...output.rewritten_resume_bullets.flatMap((bullet) => [
      bullet.rewritten_bullet,
      bullet.why_this_is_better,
    ]),
    ...output.missing_or_weak_keywords,
    output.cover_letter_draft,
    ...output.suggested_resume_edits,
    output.accuracy_warning,
  ];
}
