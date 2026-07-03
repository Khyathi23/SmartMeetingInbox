import { z } from "zod";

export const updateDecisionSchema = z.object({
  statement: z.string().min(1).optional(),
  participants: z.array(z.string()).optional(),
});

export const decisionIdParamSchema = z.object({
  id: z.string().uuid(),
});

export type UpdateDecisionInput = z.infer<typeof updateDecisionSchema>;
