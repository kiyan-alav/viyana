import { Paginate } from "./base.types";

export interface PaginatedResponse<T> extends Paginate {
  data: T[];
}


export type EditFormDataToServerParam = {
  id: string;
  data: FormData;
};

export interface DashboardData {
  usersCount: number;
  productsCount: number;
  categoriesCount: number;
  commentsCount: number;
  messagesCount: number;
  ordersCount: number;
}

export interface ProductItem {
  _id: string;
  title: string;
  price: number;
  category: {
    name: string;
    _id: string;
  };
  stock: number;
  discount: number;
  specifications: string;
  details: string;
  productImages: string[];
  createdAt: string;
}

export interface CategoryItem {
  _id: string;
  image: string;
  name: string;
}

export interface CommentItem {
  _id: string;
  rate: number;
  commentBody: string;
  email: string;
  status: string;
  createdAt: Date | string;
  product: {
    _id: string;
    title: string;
    category: {
      _id: string;
      name: string;
    };
  };
  user: {
    _id: string;
    firstName: string;
    lastName: string;
  };
}

export interface BannerItem {
  _id: string;
  link: string;
  image: string;
  type: string;
}

export interface MessageItem {
  _id: string;
  sender: string;
  email: string;
  title: string;
  text: string;
  createdAt: string;
}

export interface UserItem {
  _id: string;
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  createdAt: string;
  isActive: boolean;
  role: string;
}

export interface UserOrderItem {
  _id: string;
  orderNumber: string;
  status: string;
  totalPrice: number;
  totalQuantity: number;
  createdAt: string;
  user: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  items: {
    _id: string;
    quantity: number;
    product: {
      _id: string;
      discount: number;
      price: number;
      title: string;
    };
  }[];
}

export type UserOrderData = PaginatedResponse<UserOrderItem>;
export type UserData = PaginatedResponse<UserItem>;
export type ProductData = PaginatedResponse<ProductItem>;
export type CategoryData = PaginatedResponse<CategoryItem>;
export type CommentData = PaginatedResponse<CommentItem>;
export type MessageData = PaginatedResponse<MessageItem>;