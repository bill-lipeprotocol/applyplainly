import type { AIProvider } from './provider';
import type { ApplicationInput, ApplicationOutput } from '@/types/application';
import { buildApplicationPrompt } from './prompt';
import {
  validateApplicationOutput,
  validateApplicationOutputQuality,
} from '@/lib/validators';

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
      throw new Error('AI provider request failed.');
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (typeof content !== 'string') {
      throw new Error('AI provider returned an invalid response.');
    }

    let parsedOutput: unknown;

    try {
      parsedOutput = JSON.parse(content);
    } catch {
      throw new Error('AI provider returned invalid JSON.');
    }

    if (!validateApplicationOutput(parsedOutput)) {
      throw new Error('AI provider returned an invalid output shape.');
    }

    const qualityValidation = validateApplicationOutputQuality(parsedOutput);

    if (!qualityValidation.ok) {
      throw new Error('AI output failed quality validation.');
    }

    return parsedOutput;
  }
}
