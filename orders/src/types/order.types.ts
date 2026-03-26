export interface OrderItemDTO {
  productId: string;
  quantity: number;
}

export interface CreateOrderDTO {
  items: OrderItemDTO[];
}

export interface UpdateOrderDTO {
  items?: OrderItemDTO[];
}
