import { Schema, model } from "mongoose";

export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface Order {
  items: OrderItem[];
}

const orderItemSchema = new Schema<OrderItem>(
  {
    productId: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: false }
);

const orderSchema = new Schema<Order>({
  items: {
    type: [orderItemSchema],
    required: true,
    validate: {
      validator: (items: OrderItem[]) => Array.isArray(items) && items.length > 0,
      message: "Order must contain at least one item.",
    },
  },
});

export const OrderModel = model<Order>("Order", orderSchema);
