import cors from "cors";
import express from "express";
import morgan from "morgan";
import swaggerUI from "swagger-ui-express";

import config from "./envConfig.js";
import { feedbackRouter } from "./routes/api/index.js";

const app = express();

const loggerFormat = app.get("env" == "development" ? "dev" : "short");

app.use(morgan(loggerFormat));
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || config.corsOrigin.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`Cors: origin ${origin} is not allowed`));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.static("public"));
app.use("/api/feedback", feedbackRouter);

export default app;
