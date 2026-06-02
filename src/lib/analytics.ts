import type { DesiredTone, OutputType } from '@/types/application';

export type GenerationFailureCode =
  | 'provider_error'
  | 'invalid_json'
  | 'invalid_output_shape'
  | 'quality_repair_failed'
  | 'missing_model_content'
  | 'unknown_error';

interface GenerationAnalyticsEvent {
  output_type?: OutputType;
  tone?: DesiredTone;
  success: boolean;
  latency_ms: number;
  token_estimate?: number;
  failure_code?: GenerationFailureCode;
}

export function logGenerationEvent(event: GenerationAnalyticsEvent): void {
  console.info(
    JSON.stringify({
      event: 'application_generation',
      output_type: event.output_type,
      tone: event.tone,
      success: event.success,
      latency_ms: event.latency_ms,
      token_estimate: event.token_estimate,
      failure_code: event.failure_code,
    }),
  );
}
