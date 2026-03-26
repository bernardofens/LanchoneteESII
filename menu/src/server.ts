import dotenv from "dotenv";
import { app } from "./app";
import { connectDatabase } from "./config/database";

dotenv.config();

const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI;

async function bootstrap() {
  if (!mongoUri) {
    throw new Error("Environment variable MONGODB_URI is not defined.");
  }

  await connectDatabase(mongoUri);

  app.listen(port, () => {
    console.log(`Menu service running on port ${port}.`);
  });
}

bootstrap();
