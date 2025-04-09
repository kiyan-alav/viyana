import axiosInstance from "@/utils/axios";
import {
  ADMIN_BANNER,
  ADMIN_CATEGORY,
  ADMIN_COMMENT,
  ADMIN_DASHBOARD,
  ADMIN_MESSAGE,
  ADMIN_PRODUCT,
  ADMIN_USER,
} from "@/services/endPoints";

export const getDashboardData = async function () {
  return await axiosInstance.get(`${ADMIN_DASHBOARD}`);
};

export const getProductList = async function (params?: {
  page?: number;
  limit?: number;
}) {
  return await axiosInstance.get(`${ADMIN_PRODUCT}/list`, {
    params,
  });
};

export const getSingleProduct = async function (id: string) {
  return await axiosInstance.get(`${ADMIN_PRODUCT}/${id}`);
};

export const getCategoryList = async function (params?: {
  page?: number;
  limit?: number;
}) {
  return await axiosInstance.get(`${ADMIN_CATEGORY}/list`, {
    params,
  });
};

export const getCommentList = async function (params?: {
  page?: number;
  limit?: number;
}) {
  return await axiosInstance.get(`${ADMIN_COMMENT}/list`, {
    params,
  });
};

export const getBannerList = async function () {
  return await axiosInstance.get(`${ADMIN_BANNER}/list`);
};

export const getMessageList = async function (params?: {
  page?: number;
  limit?: number;
}) {
  return await axiosInstance.get(`${ADMIN_MESSAGE}/list`, {
    params,
  });
};

export const getUserList = async function (params?: {
  page?: number;
  limit?: number;
}) {
  return await axiosInstance.get(`${ADMIN_USER}/list`, {
    params,
  });
};

export const getUserOrdersList = async function ({
  id,
  params,
}: {
  id: string;
  params?: { page?: number; limit?: number };
}) {
  return await axiosInstance.get(`${ADMIN_USER}/order/${id}`, {
    params,
  });
};
