import express, { Application } from "express";
import { corsMiddleware } from "./middleware/cors";
import { requestLogger } from "./middleware/requestLogger";
import { errorHandler } from "./middleware/errorHandler";
import { healthRouter } from "./routes/health.router";
import { v1Router } from "./routes/v1.router";

export function createApp(): Application {
  const app = express();

  // Body parsing
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));

  // Middleware
  app.use(corsMiddleware);
  app.use(requestLogger);

  // Routes
  app.use("/health", healthRouter);
  app.use("/api/v1", v1Router);

  // Error handling (must be last)
  app.use(errorHandler);

  return app;
}
