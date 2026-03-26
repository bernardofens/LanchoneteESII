import dotenv from "dotenv";
import { app } from "./app";
import { connectDatabase } from "./config/database";
import { connectRabbitMQ } from "./config/rabbitmq";

dotenv.config();

const port = Number(process.env.PORT) || 3001;
const mongoUri = process.env.MONGODB_URI;
const rabbitUri = process.env.RABBITMQ_URL;
const rabbitQueue = process.env.RABBITMQ_QUEUE || "orders.created";

async function bootstrap() {
  if (!mongoUri) {
    throw new Error("Environment variable MONGODB_URI is not defined.");
  }

  if (!rabbitUri) {
    throw new Error("Environment variable RABBITMQ_URL is not defined.");
  }

  await connectDatabase(mongoUri);
  await connectRabbitMQ(rabbitUri, rabbitQueue);

  app.listen(port, () => {
    console.log(`Orders service running on port ${port}.`);
  });
}

bootstrap();
