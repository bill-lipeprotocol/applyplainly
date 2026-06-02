import { NextRequest, NextResponse } from 'next/server';

import { logGenerationEvent } from '@/lib/analytics';
import type { GenerationFailureCode } from '@/lib/analytics';
import { GenerationError } from '@/lib/ai/openai-compatible-provider';
import { createAIProviderFromEnv } from '@/lib/ai/provider';
import {
  estimateTokens,
  validateApplicationInput,
} from '@/lib/validators';
import type { DesiredTone, OutputType } from '@/types/application';

export async function POST(req: NextRequest) {
  const startedAt = Date.now();
  let analyticsMetadata: {
    output_type?: OutputType;
    tone?: DesiredTone;
    token_estimate?: number;
  } = {};

  try {
    const body = await req.json();
    const validation = validateApplicationInput(body);

    if (!validation.input) {
      logGenerationEvent({
        success: false,
        latency_ms: Date.now() - startedAt,
      });

      return NextResponse.json(
        { ok: false, error: validation.error ?? 'Invalid request.' },
        { status: 400 },
      );
    }

    analyticsMetadata = {
      output_type: validation.input.outputType,
      tone: validation.input.desiredTone,
      token_estimate: estimateTokens(validation.input),
    };

    const aiProvider = createAIProviderFromEnv();
    const result = await aiProvider.generateApplicationPackage(validation.input);

    logGenerationEvent({
      ...analyticsMetadata,
      success: true,
      latency_ms: Date.now() - startedAt,
    });

    return NextResponse.json({ ok: true, data: result });
  } catch (error) {
    const failureCode: GenerationFailureCode =
      error instanceof GenerationError ? error.code : 'unknown_error';

    logGenerationEvent({
      ...analyticsMetadata,
      success: false,
      latency_ms: Date.now() - startedAt,
      failure_code: failureCode,
    });

    return NextResponse.json(
      { ok: false, error: 'Unable to generate application materials right now.' },
      { status: 500 },
    );
  }
}
