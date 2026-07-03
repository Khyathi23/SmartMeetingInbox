import { IPromptBuilder, LLMMessage } from "./types";

export class ExtractionPromptBuilder implements IPromptBuilder {
  buildExtractionPrompt(transcript: string): LLMMessage[] {
    return [
      {
        role: "system",
        content: `You are an expert meeting analyst. Extract structured information from meeting transcripts.
Return a JSON object with exactly this structure:
{
  "actionItems": [
    {
      "taskText": "string",
      "owner": "string or null",
      "dueDate": "ISO 8601 date string or null",
      "confidence": 0.0-1.0,
      "sourceText": "exact quote from transcript",
      "sourceStart": character_offset_integer,
      "sourceEnd": character_offset_integer
    }
  ],
  "decisions": [
    {
      "statement": "string",
      "participants": ["string"],
      "confidence": 0.0-1.0,
      "sourceText": "exact quote from transcript",
      "sourceStart": character_offset_integer,
      "sourceEnd": character_offset_integer
    }
  ],
  "risks": [
    {
      "riskText": "string",
      "severity": "LOW | MEDIUM | HIGH | CRITICAL",
      "confidence": 0.0-1.0,
      "sourceText": "exact quote from transcript",
      "sourceStart": character_offset_integer,
      "sourceEnd": character_offset_integer
    }
  ]
}
Rules:
- Only extract information explicitly stated in the transcript.
- sourceStart and sourceEnd must be character offsets within the provided transcript.
- confidence reflects how certain you are this is a genuine action/decision/risk.
- Do not hallucinate owners or due dates not mentioned in the text.`,
      },
      {
        role: "user",
        content: `Extract all action items, decisions, and risks from this meeting transcript:\n\n${transcript}`,
      },
    ];
  }
}

export const extractionPromptBuilder = new ExtractionPromptBuilder();
