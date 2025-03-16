import axiosInstance from "@/utils/axios";
import { ADMIN_BANNER, ADMIN_MESSAGE } from "@/services/endPoints";

export const getMessageList = async function () {
  return await axiosInstance.get(`${ADMIN_MESSAGE}/list`);
};

export const getBannerList = async function () {
  return await axiosInstance.get(`${ADMIN_BANNER}/list`);
};
