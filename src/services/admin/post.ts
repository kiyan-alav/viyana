import axiosInstance from "@/utils/axios";
import {
  ADMIN_BANNER,
  ADMIN_CATEGORY,
  ADMIN_PRODUCT,
} from "@/services/endPoints";

export const createNewProduct = async function (data: FormData) {
  return await axiosInstance.post(`${ADMIN_PRODUCT}/new`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const createNewCategory = async function (data: FormData) {
  return await axiosInstance.post(`${ADMIN_CATEGORY}/new`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const createNewBanner = async function (data: FormData) {
  return await axiosInstance.post(`${ADMIN_BANNER}/new`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
