import "dotenv/config";
import config from "./envConfig.js";
import app from "./app.js";

app.listen(config.port, () => {
  console.log(`Server is runnig on port ${config.port}`);
  console.log(`Swagger UI http://localhost:${config.port}/api-docs`);
});
