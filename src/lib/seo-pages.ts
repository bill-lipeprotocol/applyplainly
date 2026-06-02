export interface SeoPageContent {
  slug: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  bullets: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export const seoPages: Record<string, SeoPageContent> = {
  'resume-rewriter': {
    slug: 'resume-rewriter',
    title: 'AI Resume Rewriter | ApplyPlainly',
    description:
      'Rewrite resume summaries and bullet points with honest, job-relevant wording using ApplyPlainly.',
    heading: 'AI Resume Rewriter',
    intro:
      'ApplyPlainly helps turn plain resume text into clearer summaries and stronger bullet points based on the job description you provide.',
    bullets: [
      'Rewrite resume summaries in plain, professional American English.',
      'Improve bullet points without inventing employers, credentials, metrics, tools, or achievements.',
      'Make relevant experience easier for a hiring team to scan.',
    ],
    faqs: [
      {
        question: 'Can this rewrite my entire resume?',
        answer:
          'The MVP can help rewrite summaries and bullets, but you should review every line before using it.',
      },
      {
        question: 'Will it add missing experience?',
        answer:
          'No. The prompt instructs the model to identify gaps instead of fabricating experience.',
      },
      {
        question: 'Does this guarantee interviews?',
        answer:
          'No. This tool helps organize and rewrite materials, but it does not guarantee interviews or employment.',
      },
    ],
  },
  'cover-letter-generator': {
    slug: 'cover-letter-generator',
    title: 'AI Cover Letter Generator | ApplyPlainly',
    description:
      'Create a concise cover letter draft from your resume and a job description, with accuracy checks before use.',
    heading: 'AI Cover Letter Generator',
    intro:
      'ApplyPlainly drafts a focused cover letter from the resume details and job description you paste into the app.',
    bullets: [
      'Create a concise draft that reflects the target role.',
      'Avoid generic cover letter copy by grounding the draft in your provided resume.',
      'Review the draft for accuracy before sending it to an employer.',
    ],
    faqs: [
      {
        question: 'Can I send the draft as-is?',
        answer:
          'You should review and edit the draft so it accurately reflects your background and voice.',
      },
      {
        question: 'Does it write from scratch?',
        answer:
          'It uses the resume and job description you provide, rather than inventing qualifications.',
      },
      {
        question: 'Is the cover letter guaranteed to improve my chances?',
        answer:
          'No. It can help with clarity and structure, but hiring outcomes are never guaranteed.',
      },
    ],
  },
  'job-description-resume-match': {
    slug: 'job-description-resume-match',
    title: 'Job Description Resume Match Tool | ApplyPlainly',
    description:
      'Compare a resume with a job description to identify fit, missing keywords, and honest qualification gaps.',
    heading: 'Job Description Resume Match Tool',
    intro:
      'ApplyPlainly compares your resume text with a target job description to highlight fit, weak keywords, and possible gaps.',
    bullets: [
      'Summarize how your current resume fits the target role.',
      'Identify missing or weak keywords without claiming ATS ranking certainty.',
      'Call out gaps clearly so you can decide how to address them honestly.',
    ],
    faqs: [
      {
        question: 'Does this predict ATS ranking?',
        answer:
          'No. It can identify keywords and gaps, but it does not guarantee or predict ATS ranking.',
      },
      {
        question: 'What happens when a qualification is missing?',
        answer:
          'The tool is instructed to label missing qualifications as gaps instead of fabricating them.',
      },
      {
        question: 'Should I tailor my resume for every job?',
        answer:
          'Tailoring can improve clarity, but all claims must remain accurate and supportable.',
      },
    ],
  },
  'career-change-resume-helper': {
    slug: 'career-change-resume-helper',
    title: 'Career Change Resume Helper | ApplyPlainly',
    description:
      'Translate transferable experience for a career change while keeping qualifications honest and clear.',
    heading: 'Career Change Resume Helper',
    intro:
      'ApplyPlainly helps career changers explain transferable experience in terms that fit a new target role.',
    bullets: [
      'Translate relevant prior work into clearer language for a new field.',
      'Avoid inventing role-specific qualifications you do not have.',
      'Identify missing requirements so you can plan training, projects, or honest positioning.',
    ],
    faqs: [
      {
        question: 'Can it make me look qualified for a new field?',
        answer:
          'It can clarify transferable experience, but it should not invent qualifications or credentials.',
      },
      {
        question: 'Will it hide gaps?',
        answer:
          'No. Missing role requirements should be identified honestly as gaps.',
      },
      {
        question: 'Is this useful for nontraditional backgrounds?',
        answer:
          'Yes, especially when you need help explaining transferable work in plain language.',
      },
    ],
  },
  'entry-level-resume-helper': {
    slug: 'entry-level-resume-helper',
    title: 'Entry-Level Resume Helper | ApplyPlainly',
    description:
      'Help students and entry-level applicants describe projects, internships, coursework, part-time work, and volunteer experience clearly.',
    heading: 'Entry-Level Resume Helper',
    intro:
      'ApplyPlainly helps early-career applicants describe real projects, internships, coursework, part-time work, and volunteer experience more clearly.',
    bullets: [
      'Turn early experience into organized, readable resume bullets.',
      'Describe projects and coursework without inflating claims.',
      'Make part-time, internship, and volunteer experience easier to connect to a target role.',
    ],
    faqs: [
      {
        question: 'What if I do not have much work experience?',
        answer:
          'You can use real coursework, projects, internships, part-time work, and volunteer experience as source material.',
      },
      {
        question: 'Will it exaggerate my background?',
        answer:
          'No. The prompt tells the model not to fabricate achievements, metrics, tools, or credentials.',
      },
      {
        question: 'Can entry-level applicants use the cover letter draft?',
        answer:
          'Yes, but they should review the draft carefully and keep every claim accurate.',
      },
    ],
  },
};
