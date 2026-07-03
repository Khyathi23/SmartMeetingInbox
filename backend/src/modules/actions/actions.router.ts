import { Router, Request, Response, NextFunction } from "express";
import { actionsService } from "./actions.service";
import {
  updateActionItemSchema,
  actionItemIdParamSchema,
  addCommentSchema,
} from "./actions.schemas";

export const actionsRouter = Router();

// PATCH /api/v1/actions/:id
actionsRouter.patch("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = actionItemIdParamSchema.parse(req.params);
    const body = updateActionItemSchema.parse(req.body);
    const item = await actionsService.updateActionItem(id, body);
    res.json({ data: item });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/v1/actions/:id
actionsRouter.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = actionItemIdParamSchema.parse(req.params);
    await actionsService.deleteActionItem(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/actions/:id/comments
actionsRouter.post("/:id/comments", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = actionItemIdParamSchema.parse(req.params);
    const body = addCommentSchema.parse(req.body);
    const comment = await actionsService.addComment(id, body);
    res.status(201).json({ data: comment });
  } catch (err) {
    next(err);
  }
});
