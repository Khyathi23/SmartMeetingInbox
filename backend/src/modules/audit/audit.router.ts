import { Router, Request, Response, NextFunction } from "express";
import { auditService } from "./audit.service";

export const auditRouter = Router();

// GET /api/v1/history?meetingId=xxx
auditRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { meetingId } = req.query as { meetingId?: string };
    if (!meetingId) {
      res.status(400).json({ error: "meetingId query parameter is required" });
      return;
    }
    const history = await auditService.getHistoryForMeeting(meetingId);
    res.json({ data: history });
  } catch (err) {
    next(err);
  }
});
