import type { ApplicationInput, ApplicationOutput } from '@/types/application';
import { OpenAICompatibleProvider } from './openai-compatible-provider';

export interface AIProvider {
  generateApplicationPackage(input: ApplicationInput): Promise<ApplicationOutput>;
}

const SUPPORTED_PROVIDERS = new Set(['openai-compatible', 'gemma', 'local']);

export function createAIProviderFromEnv(): AIProvider {
  const provider = process.env.AI_PROVIDER;
  const baseUrl = process.env.AI_BASE_URL;
  const apiKey = process.env.AI_API_KEY;
  const model = process.env.AI_MODEL;

  if (!provider || !SUPPORTED_PROVIDERS.has(provider)) {
    throw new Error('AI provider is not configured.');
  }

  if (!baseUrl || !apiKey || !model) {
    throw new Error('AI provider environment is incomplete.');
  }

  return new OpenAICompatibleProvider({
    apiKey,
    baseUrl: baseUrl.replace(/\/+$/, ''),
    model,
  });
}
