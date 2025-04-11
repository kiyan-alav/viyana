import axiosInstance from "@/utils/axios";
import {
  BANNER,
  CATEGORY,
  INITIAL,
  ME,
  PRODUCT,
  REFRESH_TOKEN,
} from "../endPoints";

export const getMe = async function () {
  return await axiosInstance.get(ME);
};

export const getRefreshToken = async function () {
  return await axiosInstance.get(REFRESH_TOKEN);
};

export const getBannerList = async function () {
  return await axiosInstance.get(`${BANNER}/list`);
};

export const getCategoryList = async function () {
  return await axiosInstance.get(`${CATEGORY}/list`);
};

export const getSingleCategory = async function (id: string) {
  return await axiosInstance.get(`${CATEGORY}/${id}`);
};

export const getInitialData = async function () {
  return await axiosInstance.get(INITIAL);
};

export const getProductList = async function (params?: {
  page?: number;
  limit?: number;
  categoryId?: string;
  inStockOnly?: boolean;
}) {
  return await axiosInstance.get(`${PRODUCT}/list`, { params });
};

export const getProductDetails = async function (id: string) {
  return await axiosInstance.get(`${PRODUCT}/${id}`);
};
