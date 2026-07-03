import { Router } from "express";
import { meetingsRouter } from "../modules/meetings/meetings.router";
import { actionsRouter } from "../modules/actions/actions.router";
import { decisionsRouter } from "../modules/decisions/decisions.router";
import { risksRouter } from "../modules/risks/risks.router";
import { inboxRouter } from "../modules/inbox/inbox.router";
import { notificationsRouter } from "../modules/notifications/notifications.router";
import { auditRouter } from "../modules/audit/audit.router";

export const v1Router = Router();

v1Router.use("/meetings", meetingsRouter);
v1Router.use("/actions", actionsRouter);
v1Router.use("/decisions", decisionsRouter);
v1Router.use("/risks", risksRouter);
v1Router.use("/inbox", inboxRouter);
v1Router.use("/notifications", notificationsRouter);
v1Router.use("/history", auditRouter);
