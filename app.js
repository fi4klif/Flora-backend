import cors from "cors";
import express from "express";
import morgan from "morgan";
import swaggerUI from "swagger-ui-express";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

import config from "./envConfig.js";
import { bouquetRouter, feedbackRouter, orderRouter } from "./routes/api/index.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const swagger = JSON.parse(readFileSync(path.join(__dirname, "swagger.json"), "utf8"));

const app = express();

// Middleware - Request logging
const loggerFormat = config.nodeEnv === "development" ? "dev" : "short";
app.use(morgan(loggerFormat));

// Middleware - CORS
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || config.corsOrigin.includes("*") || config.corsOrigin.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`CORS: origin ${origin} is not allowed`));
    },
    credentials: true,
  })
);

// Middleware - JSON parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware - Static files
app.use(express.static("public"));

// Routes
app.use("/api/bouquets", bouquetRouter);
app.use("/api/feedback", feedbackRouter);
app.use("/api/feedbacks", feedbackRouter);
app.use("/api/order", orderRouter);
app.use("/api/orders", orderRouter);

// Swagger documentation
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swagger));

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ message: "Server is running" });
});

// 404 handler
app.use("*", notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

export default app;
