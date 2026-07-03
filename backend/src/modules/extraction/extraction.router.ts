import { Router, Request, Response, NextFunction } from "express";
import { extractionService } from "./extraction.service";
import { meetingIdParamSchema } from "../meetings/meetings.schemas";

export const extractionRouter = Router();

// GET /api/v1/meetings/:id/runs (accessed via meetings router)
extractionRouter.get(
  "/meetings/:id/runs",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = meetingIdParamSchema.parse(req.params);
      const runs = await extractionService.getRunsForMeeting(id);
      res.json({ data: runs });
    } catch (err) {
      next(err);
    }
  }
);
