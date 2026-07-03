import { IExtractionPipeline, ExtractionResult } from "./types";
import { getLLMClient } from "./llm.client";
import { extractionPromptBuilder } from "./prompt.builder";
import { extractionResponseValidator } from "./response.validator";
import { logger } from "../shared/utils/logger";

/**
 * ExtractionPipeline orchestrates the full AI extraction flow:
 *   Transcript → PromptBuilder → LLMClient → ResponseValidator → ExtractionResult
 *
 * Phase 2: This pipeline will be called by ExtractionService.triggerExtraction()
 * and will feed into the matching/merge logic before writing to the database.
 */
export class ExtractionPipeline implements IExtractionPipeline {
  async run(extractionRunId: string, transcript: string): Promise<ExtractionResult> {
    logger.info(`Starting extraction pipeline for run ${extractionRunId}`);

    const client = getLLMClient();
    const messages = extractionPromptBuilder.buildExtractionPrompt(transcript);

    logger.debug(`Sending prompt to LLM`, { runId: extractionRunId, messageCount: messages.length });

    const llmResponse = await client.complete(messages);
    const result = extractionResponseValidator.validate(llmResponse.content);

    logger.info(`Extraction completed for run ${extractionRunId}`, {
      actionItems: result.actionItems.length,
      decisions: result.decisions.length,
      risks: result.risks.length,
    });

    return result;
  }
}

export const extractionPipeline = new ExtractionPipeline();
