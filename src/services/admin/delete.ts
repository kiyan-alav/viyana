import axiosInstance from "@/utils/axios";
import {
  ADMIN_BANNER,
  ADMIN_CATEGORY,
  ADMIN_MESSAGE,
  ADMIN_PRODUCT,
} from "@/services/endPoints";

export const deleteProduct = async function (id: string) {
  return await axiosInstance.delete(`${ADMIN_PRODUCT}/${id}`);
};

export const deleteCategory = async function (id: string) {
  return await axiosInstance.delete(`${ADMIN_CATEGORY}/${id}`);
};

export const deleteBanner = async function (id: string) {
  return await axiosInstance.delete(`${ADMIN_BANNER}/${id}`);
};


export const deleteMessage = async function (id: string) {
  return await axiosInstance.delete(`${ADMIN_MESSAGE}/${id}`);
};