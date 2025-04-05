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

export interface InitialData {
  discountProduct: ProductItem[] | [];
  newestProduct: ProductItem[] | [];
}

export interface ProductDetails {
  product: [];
  commentProduct: [];
}
