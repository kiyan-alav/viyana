import axiosInstance from "@/utils/axios";
import { BANNER, CATEGORY, INITIAL, ME, REFRESH_TOKEN } from "../endPoints";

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

export const getInitialData = async function () {
  return await axiosInstance.get(INITIAL);
};
