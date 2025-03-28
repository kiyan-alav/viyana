export interface MessageItem {
  _id: string;
  sender: string;
  email: string;
  title: string;
  text: string;
  createdAt: string;
}

export type EditFormDataToServerParam = {
  id: string;
  data: FormData;
};

export interface BannerItem {
  _id: string;
  link: string;
  image: string;
  type: string;
}

export interface CategoryItem {
  _id: string;
  image: string;
  name: string;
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
