import { Router, Request, Response, NextFunction } from "express";
import { decisionsService } from "./decisions.service";
import { updateDecisionSchema, decisionIdParamSchema } from "./decisions.schemas";

export const decisionsRouter = Router();

decisionsRouter.patch("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = decisionIdParamSchema.parse(req.params);
    const body = updateDecisionSchema.parse(req.body);
    const decision = await decisionsService.updateDecision(id, body);
    res.json({ data: decision });
  } catch (err) {
    next(err);
  }
});

decisionsRouter.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = decisionIdParamSchema.parse(req.params);
    await decisionsService.deleteDecision(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
