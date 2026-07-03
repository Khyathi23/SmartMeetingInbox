import { Request, Response, NextFunction } from "express";
import { logger } from "../shared/utils/logger";

export function requestLogger(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const start = Date.now();

  res.on("finish", () => {
    const durationMs = Date.now() - start;
    const logLevel = res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info";

    logger[logLevel](`${req.method} ${req.path}`, {
      statusCode: res.statusCode,
      durationMs,
      ip: req.ip,
    });
  });

  next();
}
