import { Router, Request, Response, NextFunction } from "express";
import { inboxService } from "./inbox.service";

export const inboxRouter = Router();

// GET /api/v1/inbox?owner=alice
inboxRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const owner = req.query.owner as string | undefined;
    const inbox = await inboxService.getInbox(owner);
    res.json({ data: inbox });
  } catch (err) {
    next(err);
  }
});
