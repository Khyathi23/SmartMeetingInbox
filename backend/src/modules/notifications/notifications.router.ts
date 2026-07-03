import { Router, Request, Response, NextFunction } from "express";

export const notificationsRouter = Router();

// Phase 2: Notification delivery will be implemented here.
// Placeholder endpoints to establish the routing contract.

// GET /api/v1/notifications
notificationsRouter.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    res.json({ data: [], message: "Notifications module — Phase 2" });
  } catch (err) {
    next(err);
  }
});
