import { randomUUID } from "crypto";
import { Schema, model } from "mongoose";

export interface Product {
  title: string;
  description: string;
  price: number;
}

const productSchema = new Schema<Product>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  }
);

export const ProductModel = model<Product>("Product", productSchema);
