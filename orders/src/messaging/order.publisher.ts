import { publishToQueue } from "../config/rabbitmq";

const ordersQueueName = process.env.RABBITMQ_QUEUE || "orders.created";

export async function publishOrderCreated(order: unknown): Promise<void> {
  await publishToQueue(ordersQueueName, {
    event: "ORDER_CREATED",
    createdAt: new Date().toISOString(),
    data: order,
  });
}
