import { Router, Request, Response, NextFunction } from "express";
import { meetingsService } from "./meetings.service";
import { extractionService } from "../extraction/extraction.service";
import {
  createMeetingSchema,
  updateMeetingSchema,
  meetingIdParamSchema,
} from "./meetings.schemas";

export const meetingsRouter = Router();

// GET /api/v1/meetings
meetingsRouter.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const meetings = await meetingsService.listMeetings();
    res.json({ data: meetings });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/meetings/:id
meetingsRouter.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = meetingIdParamSchema.parse(req.params);
    const meeting = await meetingsService.getMeetingById(id);
    res.json({ data: meeting });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/meetings
meetingsRouter.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = createMeetingSchema.parse(req.body);
    const meeting = await meetingsService.createMeeting(body);
    res.status(201).json({ data: meeting });
  } catch (err) {
    next(err);
  }
});

// PUT /api/v1/meetings/:id
meetingsRouter.put("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = meetingIdParamSchema.parse(req.params);
    const body = updateMeetingSchema.parse(req.body);
    const meeting = await meetingsService.updateMeeting(id, body);
    res.json({ data: meeting });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/v1/meetings/:id
meetingsRouter.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = meetingIdParamSchema.parse(req.params);
    await meetingsService.deleteMeeting(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/meetings/:id/extract
meetingsRouter.post("/:id/extract", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = meetingIdParamSchema.parse(req.params);
    const run = await extractionService.triggerExtraction(id);
    res.status(202).json({ data: run });
  } catch (err) {
    next(err);
  }
});
