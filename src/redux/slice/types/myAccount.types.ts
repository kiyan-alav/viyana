import { PaginatedResponse } from "./adminSlice.types";

export type OrderItem = {
  product: { _id: string; title: string; price: number; discount: number };
  quantity: number;
  _id: string;
};

export interface OrdersDataItem {
  _id: string;
  orderNumber: string;
  status: string;
  items: OrderItem[];
  totalQuantity: number;
  totalPrice: number;
  createdAt: string;
}

export type OrderData = PaginatedResponse<OrdersDataItem>;
