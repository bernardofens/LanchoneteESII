import { Request, Response } from "express";
import { productService } from "../services/product.service";

class ProductController {
  async create(req: Request, res: Response): Promise<Response> {
    const { title, description, price } = req.body;

    if (!title || !description || typeof price !== "number") {
      return res.status(400).json({
        message: "Required fields: title, description and price (number).",
      });
    }

    const product = await productService.create({ title, description, price });
    return res.status(201).json(product);
  }

  async findAll(_req: Request, res: Response): Promise<Response> {
    const products = await productService.findAll();
    return res.status(200).json(products);
  }

  async findById(req: Request, res: Response): Promise<Response> {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Invalid id." });
    }

    const product = await productService.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    return res.status(200).json(product);
  }

  async update(req: Request, res: Response): Promise<Response> {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Invalid id." });
    }

    const product = await productService.update(id, req.body);

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    return res.status(200).json(product);
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Invalid id." });
    }

    const product = await productService.delete(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    return res.status(204).send();
  }
}

export const productController = new ProductController();
