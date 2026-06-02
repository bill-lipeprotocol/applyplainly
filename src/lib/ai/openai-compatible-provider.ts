import type { AIProvider } from './provider';
import type { ApplicationInput, ApplicationOutput } from '@/types/application';
import type { GenerationFailureCode } from '@/lib/analytics';
import { buildApplicationPrompt, buildApplicationRepairPrompt } from './prompt';
import {
  validateApplicationOutput,
  validateApplicationOutputQuality,
} from '@/lib/validators';

export class GenerationError extends Error {
  constructor(
    message: string,
    public readonly code: GenerationFailureCode,
  ) {
    super(message);
    this.name = 'GenerationError';
  }
}

export class OpenAICompatibleProvider implements AIProvider {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly model: string;

  constructor(config: { apiKey: string; baseUrl: string; model: string }) {
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl;
    this.model = config.model;
  }

  async generateApplicationPackage(input: ApplicationInput): Promise<ApplicationOutput> {
    const prompt = buildApplicationPrompt(input);
    const parsedOutput = await this.requestAndValidateShape(prompt);
    const qualityValidation = validateApplicationOutputQuality(parsedOutput);

    if (qualityValidation.ok) {
      return parsedOutput;
    }

    const repairPrompt = buildApplicationRepairPrompt({
      input,
      invalidOutput: parsedOutput,
      failureReason: qualityValidation.reason,
    });
    const repairedOutput = await this.requestAndValidateShape(repairPrompt);
    const repairQualityValidation = validateApplicationOutputQuality(repairedOutput);

    if (!repairQualityValidation.ok) {
      throw new GenerationError(
        'AI repaired output failed quality validation.',
        'quality_repair_failed',
      );
    }

    return repairedOutput;
  }

  private async requestAndValidateShape(prompt: string): Promise<ApplicationOutput> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      throw new GenerationError('AI provider request failed.', 'provider_error');
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (typeof content !== 'string') {
      throw new GenerationError('AI provider returned no content.', 'missing_model_content');
    }

    let parsedOutput: unknown;

    try {
      parsedOutput = JSON.parse(content);
    } catch {
      throw new GenerationError('AI output was not valid JSON.', 'invalid_json');
    }

    if (!validateApplicationOutput(parsedOutput)) {
      throw new GenerationError(
        'AI output did not match the expected shape.',
        'invalid_output_shape',
      );
    }

    return parsedOutput;
  }
}
