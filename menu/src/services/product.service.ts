import { ProductModel } from "../models/Product";
import { CreateProductDTO, UpdateProductDTO } from "../types/product.types";

class ProductService {
  async create(data: CreateProductDTO) {
    return ProductModel.create(data);
  }

  async findAll() {
    return ProductModel.find();
  }

  async findById(_id: string) {
    return ProductModel.findOne({ _id });
  }

  async update(_id: string, data: UpdateProductDTO) {
    return ProductModel.findOneAndUpdate({ _id }, data, { new: true, runValidators: true });
  }

  async delete(_id: string) {
    return ProductModel.findOneAndDelete({ _id });
  }
}

export const productService = new ProductService();
