export interface MessageList {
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

export interface BannerList {
  _id: string;
  link: string;
  image: string;
  type: string;
}

export interface CategoryList {
  _id: string;
  image: string;
  name: string;
}
