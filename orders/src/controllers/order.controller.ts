import { Request, Response } from "express";
import { orderService } from "../services/order.service";
import { OrderItemDTO } from "../types/order.types";

function isValidItems(items: unknown): items is OrderItemDTO[] {
  if (!Array.isArray(items) || items.length === 0) {
    return false;
  }

  return items.every((item) => {
    if (!item || typeof item !== "object") {
      return false;
    }

    const candidate = item as Record<string, unknown>;

    return (
      typeof candidate.productId === "string" &&
      candidate.productId.trim().length > 0 &&
      typeof candidate.quantity === "number" &&
      Number.isInteger(candidate.quantity) &&
      candidate.quantity > 0
    );
  });
}

class OrderController {
  async create(req: Request, res: Response): Promise<Response> {
    const { items } = req.body;

    if (!isValidItems(items)) {
      return res.status(400).json({
        message: "Required field: items (non-empty array with productId and quantity > 0).",
      });
    }

    const order = await orderService.create({ items });
    return res.status(201).json(order);
  }

  async findAll(_req: Request, res: Response): Promise<Response> {
    const orders = await orderService.findAll();
    return res.status(200).json(orders);
  }

  async findById(req: Request, res: Response): Promise<Response> {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Invalid id." });
    }

    const order = await orderService.findById(id);

    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    return res.status(200).json(order);
  }

  async update(req: Request, res: Response): Promise<Response> {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const { items } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Invalid id." });
    }

    if (items !== undefined && !isValidItems(items)) {
      return res.status(400).json({
        message: "Field items must be a non-empty array with productId and quantity > 0.",
      });
    }

    const order = await orderService.update(id, req.body);

    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    return res.status(200).json(order);
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Invalid id." });
    }

    const order = await orderService.delete(id);

    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    return res.status(204).send();
  }
}

export const orderController = new OrderController();
