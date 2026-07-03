import "dotenv/config";
import config from "./envConfig.js";
import app from "./app.js";
import { connectDB } from "./db/connect.js";

// Connect to database and start server
connectDB()
  .then(() => {
    app.listen(config.port, () => {
      console.log(`✅ Server is running on port http://localhost:${config.port}`);
      console.log(`📚 Swagger UI available at http://localhost:${config.port}/api-docs`);
      console.log(`❤️  Environment: ${config.nodeEnv}`);
    });
  })
  .catch((error) => {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  });
