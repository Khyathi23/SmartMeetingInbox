import { z } from "zod";
import { IResponseValidator, ExtractionResult } from "./types";
import { AppError } from "../middleware/errorHandler";

const extractedActionItemSchema = z.object({
  taskText: z.string().min(1),
  owner: z.string().nullable().optional(),
  dueDate: z.string().nullable().optional(),
  confidence: z.number().min(0).max(1),
  sourceText: z.string(),
  sourceStart: z.number().int().min(0),
  sourceEnd: z.number().int().min(0),
});

const extractedDecisionSchema = z.object({
  statement: z.string().min(1),
  participants: z.array(z.string()),
  confidence: z.number().min(0).max(1),
  sourceText: z.string(),
  sourceStart: z.number().int().min(0),
  sourceEnd: z.number().int().min(0),
});

const extractedRiskSchema = z.object({
  riskText: z.string().min(1),
  severity: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  confidence: z.number().min(0).max(1),
  sourceText: z.string(),
  sourceStart: z.number().int().min(0),
  sourceEnd: z.number().int().min(0),
});

const extractionResultSchema = z.object({
  actionItems: z.array(extractedActionItemSchema),
  decisions: z.array(extractedDecisionSchema),
  risks: z.array(extractedRiskSchema),
});

export class ExtractionResponseValidator implements IResponseValidator {
  validate(raw: string): ExtractionResult {
    let parsed: unknown;
    try {
      // Strip markdown code fences if present
      const cleaned = raw.replace(/```json\n?|\n?```/g, "").trim();
      parsed = JSON.parse(cleaned);
    } catch {
      throw new AppError(422, "LLM returned invalid JSON", "INVALID_LLM_RESPONSE");
    }

    const result = extractionResultSchema.safeParse(parsed);
    if (!result.success) {
      throw new AppError(
        422,
        "LLM response failed schema validation",
        "INVALID_EXTRACTION_SCHEMA"
      );
    }

    return { ...result.data, rawResponse: raw };
  }
}

export const extractionResponseValidator = new ExtractionResponseValidator();
