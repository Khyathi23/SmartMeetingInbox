import { Router, Request, Response, NextFunction } from "express";
import { risksService } from "./risks.service";
import { updateRiskSchema, riskIdParamSchema } from "./risks.schemas";

export const risksRouter = Router();

risksRouter.patch("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = riskIdParamSchema.parse(req.params);
    const body = updateRiskSchema.parse(req.body);
    const risk = await risksService.updateRisk(id, body);
    res.json({ data: risk });
  } catch (err) {
    next(err);
  }
});

risksRouter.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = riskIdParamSchema.parse(req.params);
    await risksService.deleteRisk(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
