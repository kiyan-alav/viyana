import { PaginatedResponse } from "./adminSlice.types";

export interface BannerItem {
  _id: string;
  link: string;
  image: string;
  type: string;
}

export interface CategoryItem {
  _id: string;
  name: string;
  image: string;
  productCount: number;
}

export interface ProductItem {
  _id: string;
  title: string;
  price: number;
  category: string;
  stock: number;
  discount: number;
  specifications: string;
  details: string;
  productImages: string[];
}

export type ProductDataCollection = PaginatedResponse<ProductItem>;

export interface InitialData {
  discountProduct: ProductItem[] | [];
  newestProduct: ProductItem[] | [];
}

export type ProductData = {
  _id: string;
  title: string;
  price: number;
  category: {
    _id: string;
    name: string;
  };
  stock: number;
  discount: number;
  specifications: string;
  details: string;
  productImages: string[];
};

export type CommentProductData = {
  _id: string;
  rate: number;
  commentBody: string;
  user: {
    _id: string;
    firstName: string;
    lastName: string;
    avatar: string;
  };
};

export interface ProductDetails {
  product: ProductData;
  commentProduct: CommentProductData[];
}
