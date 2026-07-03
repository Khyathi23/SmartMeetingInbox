import { z } from "zod";

export const updateActionItemSchema = z.object({
  taskText: z.string().min(1).optional(),
  owner: z.string().nullable().optional(),
  dueDate: z.string().datetime().nullable().optional(),
  status: z.enum(["OPEN", "IN_PROGRESS", "DONE"]).optional(),
  ownerLocked: z.boolean().optional(),
  dueLocked: z.boolean().optional(),
  textLocked: z.boolean().optional(),
});

export const actionItemIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const addCommentSchema = z.object({
  author: z.string().min(1),
  body: z.string().min(1),
});

export type UpdateActionItemInput = z.infer<typeof updateActionItemSchema>;
export type AddCommentInput = z.infer<typeof addCommentSchema>;
