import { ILLMClient, LLMMessage, LLMResponse } from "./types";
import { env } from "../config/env";
import { logger } from "../shared/utils/logger";

/**
 * Provider-agnostic LLM client stub.
 * Phase 2: Replace with concrete implementations for Gemini / OpenAI.
 *
 * Factory pattern: getClient() returns the configured provider's client.
 */
export class GeminiClient implements ILLMClient {
  async complete(_messages: LLMMessage[]): Promise<LLMResponse> {
    // Phase 2: implement using @google/generative-ai
    logger.warn("GeminiClient.complete() is not yet implemented");
    throw new Error("Gemini integration not implemented in Phase 1");
  }
}

export class OpenAIClient implements ILLMClient {
  async complete(_messages: LLMMessage[]): Promise<LLMResponse> {
    // Phase 2: implement using openai package
    logger.warn("OpenAIClient.complete() is not yet implemented");
    throw new Error("OpenAI integration not implemented in Phase 1");
  }
}

export function getLLMClient(): ILLMClient {
  switch (env.AI_PROVIDER) {
    case "gemini":
      return new GeminiClient();
    case "openai":
      return new OpenAIClient();
    default:
      throw new Error(`Unknown AI provider: ${env.AI_PROVIDER}`);
  }
}
