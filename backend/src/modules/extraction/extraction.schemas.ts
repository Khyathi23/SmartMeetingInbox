import { z } from "zod";

export const triggerExtractionSchema = z.object({
  meetingId: z.string().uuid(),
});

export const extractionRunIdParamSchema = z.object({
  id: z.string().uuid(),
});

export type TriggerExtractionInput = z.infer<typeof triggerExtractionSchema>;
