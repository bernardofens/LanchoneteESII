import { OrderModel } from "../models/Order";
import { publishOrderCreated } from "../messaging/order.publisher";
import { CreateOrderDTO, UpdateOrderDTO } from "../types/order.types";

class OrderService {
  async create(data: CreateOrderDTO) {
    const order = await OrderModel.create(data);

    try {
      await publishOrderCreated(order.toObject());
      return order;
    } catch (error) {
      await OrderModel.deleteOne({ _id: order._id });
      throw error;
    }
  }

  async findAll() {
    return OrderModel.find();
  }

  async findById(_id: string) {
    return OrderModel.findOne({ _id });
  }

  async update(_id: string, data: UpdateOrderDTO) {
    return OrderModel.findOneAndUpdate({ _id }, data, { new: true, runValidators: true });
  }

  async delete(_id: string) {
    return OrderModel.findOneAndDelete({ _id });
  }
}

export const orderService = new OrderService();
