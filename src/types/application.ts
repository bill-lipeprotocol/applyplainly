export type DesiredTone =
  | "professional"
  | "confident"
  | "warm"
  | "concise"
  | "entry-level"
  | "executive";

export type OutputType =
  | "resume_summary_only"
  | "bullet_rewrites_only"
  | "cover_letter_only"
  | "full_application_package";

export interface ApplicationInput {
  resumeText: string;
  jobDescription: string;
  targetJobTitle?: string;
  targetCompany?: string;
  desiredTone: DesiredTone;
  outputType: OutputType;
}

export interface RewrittenResumeBullet {
  original_or_source_detail: string;
  rewritten_bullet: string;
  why_this_is_better: string;
}

export interface ApplicationOutput {
  resume_fit_summary: string;
  improved_professional_summary: string;
  rewritten_resume_bullets: RewrittenResumeBullet[];
  missing_or_weak_keywords: string[];
  cover_letter_draft: string;
  suggested_resume_edits: string[];
  accuracy_warning: string;
}
