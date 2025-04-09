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

export const getProductList = async function () {
  return await axiosInstance.get(`${ADMIN_PRODUCT}/list`);
};

export const getSingleProduct = async function (id: string) {
  return await axiosInstance.get(`${ADMIN_PRODUCT}/${id}`);
};

export const getCategoryList = async function () {
  return await axiosInstance.get(`${ADMIN_CATEGORY}/list`);
};

export const getCommentList = async function () {
  return await axiosInstance.get(`${ADMIN_COMMENT}/list`);
};

export const getBannerList = async function () {
  return await axiosInstance.get(`${ADMIN_BANNER}/list`);
};

export const getMessageList = async function () {
  return await axiosInstance.get(`${ADMIN_MESSAGE}/list`);
};

export const getUserList = async function () {
  return await axiosInstance.get(`${ADMIN_USER}/list`);
};

export const getUserOrdersList = async function (id: string) {
  return await axiosInstance.get(`${ADMIN_USER}/order/${id}`);
};
