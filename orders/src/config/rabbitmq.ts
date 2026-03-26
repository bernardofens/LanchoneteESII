import { Channel, ChannelModel, connect } from "amqplib";

let connection: ChannelModel | null = null;
let channel: Channel | null = null;

export async function connectRabbitMQ(uri: string, queueName: string): Promise<void> {
  try {
    const rabbitConnection = await connect(uri);
    const rabbitChannel = await rabbitConnection.createChannel();
    await rabbitChannel.assertQueue(queueName, { durable: true });

    connection = rabbitConnection;
    channel = rabbitChannel;

    rabbitConnection.on("error", (error) => {
      console.error("RabbitMQ connection error:", error);
    });

    rabbitConnection.on("close", () => {
      console.error("RabbitMQ connection closed.");
      connection = null;
      channel = null;
    });

    console.log("RabbitMQ connected successfully.");
  } catch (error) {
    console.error("Error connecting to RabbitMQ:", error);
    process.exit(1);
  }
}

export async function publishToQueue(queueName: string, payload: object): Promise<void> {
  if (!channel) {
    throw new Error("RabbitMQ channel is not initialized.");
  }

  const message = Buffer.from(JSON.stringify(payload));
  channel.sendToQueue(queueName, message, { persistent: true });
}
