import { z } from "zod";

export const updateRiskSchema = z.object({
  riskText: z.string().min(1).optional(),
  severity: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
});

export const riskIdParamSchema = z.object({ id: z.string().uuid() });

export type UpdateRiskInput = z.infer<typeof updateRiskSchema>;
