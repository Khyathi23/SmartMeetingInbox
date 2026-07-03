import { IExtractionPipeline, ExtractionResult } from "./types";
import { extractionPipeline } from "./extraction.pipeline";
import { getLLMClient } from "./llm.client";

/**
 * AIService is the high-level facade for AI capabilities.
 * Other modules call this service rather than the pipeline directly,
 * keeping the pipeline implementation detail internal to the ai/ module.
 */
export class AIService {
  private readonly pipeline: IExtractionPipeline;

  constructor(pipeline: IExtractionPipeline = extractionPipeline) {
    this.pipeline = pipeline;
  }

  async extractFromTranscript(
    extractionRunId: string,
    transcript: string
  ): Promise<ExtractionResult> {
    return this.pipeline.run(extractionRunId, transcript);
  }

  getProviderName(): string {
    // Returns the name of the configured LLM provider
    const client = getLLMClient();
    return client.constructor.name;
  }
}

export const aiService = new AIService();
