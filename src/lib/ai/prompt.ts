import type { ApplicationInput, ApplicationOutput } from '@/types/application';

export function buildApplicationPrompt(input: ApplicationInput): string {
  return `
    You are an expert technical resume writer and career coach. 
    Your task is to rewrite a user's resume and cover letter to better match a job description.

    STRICT CONSTRAINTS:
    1. NO FABRICATION: Do not invent experience, degrees, certifications, employers, titles, metrics, tools, or achievements. Use only the information provided in the resume text.
    2. GAP ANALYSIS: If the job description requires specific qualifications that are missing from the resume, you must explicitly identify these as gaps in the "missing_or_weak_keywords" array.
    3. LANGUAGE: Use plain, professional American English.
    4. OUTCOME CLAIMS: Do not guarantee interviews, employment, hiring outcomes, ATS ranking, or recruiter responses.
    5. FORMAT: Return JSON only. Output must be a valid JSON object matching the ApplicationOutput schema. Do not wrap output in markdown fences. Do not include prose outside the JSON object.
    6. OUTPUT TYPE: Use empty strings or empty arrays for sections not requested by outputType, but preserve the full JSON shape.
    7. NO PLACEHOLDERS: Do not include placeholders such as "X%", "X percent", "$X", "#X", "[insert metric]", "[company]", "[job title]", "[add detail]", or any bracketed instructions inside any field. Never include any bracketed placeholder text in any field. All returned text must be immediately usable after user review.
    8. MISSING DETAILS: If a useful metric, tool, certification, or detail is missing, do not invent it and do not insert a placeholder. Write a truthful non-quantified version, then mention the missing detail in "suggested_resume_edits" using plain language without placeholder examples.
    9. BULLET LIMIT: Return 5-10 rewritten resume bullets maximum. If the user provided fewer than 5 usable source details, return fewer rather than inventing bullets.
    10. VERIFIABLE TONE: Avoid unsupported intensifiers and inflated language such as "expertly", "perfectly", "exceptional", "world-class", "proven", "enthusiastic", or "strong foundation" unless directly supported by the resume text. Prefer plain, verifiable language over salesy language.
    11. COVER LETTER RESTRAINT: The cover letter should be concise, grounded, and should not overstate fit. Avoid phrases like "align perfectly" unless the resume directly supports that level of fit.
    12. WHY FIELD: The "why_this_is_better" field may explain that adding a verified metric would strengthen the bullet, but the "rewritten_bullet" itself must remain copy-ready and must not contain placeholders.
    13. KEYWORD ACCURACY: For "missing_or_weak_keywords", include only qualifications, tools, channels, or concepts that are actually present in the job description and missing or weak in the resume. Do not invent keywords.
    14. TOOL ACCURACY: Do not suggest specific tools like Salesforce, Zendesk, HubSpot, or other branded systems unless those tools appear in the resume text or job description. Instead say: "Mention any CRM or ticketing systems you have actually used."

    INPUT DATA:
    - Target Job Title: ${input.targetJobTitle || 'Not specified'}
    - Target Company: ${input.targetCompany || 'Not specified'}
    - Desired Tone: ${input.desiredTone}
    - Output Type: ${input.outputType}
    - Resume Text: ${input.resumeText}
    - Job Description: ${input.jobDescription}

    REQUIRED JSON STRUCTURE:
    {
      "resume_fit_summary": "Briefly explain how the candidate fits the role.",
      "improved_professional_summary": "A rewritten professional summary for the top of the resume.",
      "rewritten_resume_bullets": [
        {
          "original_or_source_detail": "Original bullet point from resume",
          "rewritten_bullet": "Copy-ready rewritten bullet with no placeholders or unsupported metrics",
          "why_this_is_better": "Reason for the change; may suggest adding a verified metric separately"
        }
      ],
      "missing_or_weak_keywords": ["Keyword 1", "Keyword 2"],
      "cover_letter_draft": "The complete draft of the cover letter.",
      "suggested_resume_edits": ["Suggestion 1", "Suggestion 2"],
      "accuracy_warning": "A warning to the user to verify all rewritten details for accuracy."
    }
  `;
}

export function buildApplicationRepairPrompt({
  input,
  invalidOutput,
  failureReason,
}: {
  input: ApplicationInput;
  invalidOutput: ApplicationOutput;
  failureReason: string;
}): string {
  return `
    Repair the following ApplicationOutput JSON so it passes output quality validation.

    GENERIC FAILURE REASON:
    ${failureReason}

    STRICT REPAIR RULES:
    1. Return the same ApplicationOutput JSON shape.
    2. Return valid JSON only. Do not wrap output in markdown fences. Do not include prose outside the JSON object.
    3. Remove placeholders like X%, XX%, X percent, $X, #X, and bracketed fill-in text.
    4. Remove inflated language like expertly, perfectly, enthusiastic, proven ability, and align perfectly.
    5. Do not suggest branded tools unless those tools appear in the resume text or job description.
    6. Preserve only facts supported by the original resume text and job description.
    7. Do not invent tools, metrics, achievements, companies, credentials, degrees, certifications, employers, titles, or experience.
    8. If a useful detail is missing, describe it in suggested_resume_edits using plain language without placeholder examples.

    ORIGINAL INPUT FOR GROUNDING:
    - Target Job Title: ${input.targetJobTitle || 'Not specified'}
    - Target Company: ${input.targetCompany || 'Not specified'}
    - Desired Tone: ${input.desiredTone}
    - Output Type: ${input.outputType}
    - Resume Text: ${input.resumeText}
    - Job Description: ${input.jobDescription}

    INVALID APPLICATIONOUTPUT JSON TO REPAIR:
    ${JSON.stringify(invalidOutput)}
  `;
}
