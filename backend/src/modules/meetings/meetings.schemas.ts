import { z } from "zod";

export const createMeetingSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  dateTime: z.string().datetime("Invalid date format"),
  participants: z
    .array(
      z.object({
        name: z.string().min(1),
        email: z.string().email().optional(),
      })
    )
    .min(1, "At least one participant is required"),
  rawContent: z.string().min(1, "Transcript/notes content is required"),
  attachments: z
    .array(
      z.object({
        name: z.string(),
        url: z.string().url(),
      })
    )
    .optional(),
});

export const updateMeetingSchema = createMeetingSchema.partial();

export const meetingIdParamSchema = z.object({
  id: z.string().uuid("Invalid meeting ID"),
});

export type CreateMeetingInput = z.infer<typeof createMeetingSchema>;
export type UpdateMeetingInput = z.infer<typeof updateMeetingSchema>;
