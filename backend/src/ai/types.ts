/**
 * Core types for the AI extraction abstraction layer.
 * These interfaces define the contract between the AI pipeline
 * and the rest of the application, enabling provider-agnostic implementation.
 */

export interface ExtractedActionItem {
  taskText: string;
  owner?: string | null;
  dueDate?: string | null;
  confidence: number;
  sourceText: string;
  sourceStart: number;
  sourceEnd: number;
}

export interface ExtractedDecision {
  statement: string;
  participants: string[];
  confidence: number;
  sourceText: string;
  sourceStart: number;
  sourceEnd: number;
}

export interface ExtractedRisk {
  riskText: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  confidence: number;
  sourceText: string;
  sourceStart: number;
  sourceEnd: number;
}

export interface ExtractionResult {
  actionItems: ExtractedActionItem[];
  decisions: ExtractedDecision[];
  risks: ExtractedRisk[];
  rawResponse: string;
}

export interface LLMMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface LLMResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface ILLMClient {
  complete(messages: LLMMessage[]): Promise<LLMResponse>;
}

export interface IPromptBuilder {
  buildExtractionPrompt(transcript: string): LLMMessage[];
}

export interface IResponseValidator {
  validate(raw: string): ExtractionResult;
}

export interface IExtractionPipeline {
  run(extractionRunId: string, transcript: string): Promise<ExtractionResult>;
}
