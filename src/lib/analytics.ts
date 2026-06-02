import type { DesiredTone, OutputType } from '@/types/application';

interface GenerationAnalyticsEvent {
  output_type?: OutputType;
  tone?: DesiredTone;
  success: boolean;
  latency_ms: number;
  token_estimate?: number;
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
    }),
  );
}
