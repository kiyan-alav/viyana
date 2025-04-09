import axiosInstance from "@/utils/axios";
import { ORDERS_ACCOUNT } from "@/services/endPoints";

export const getOrderList = async function () {
  return await axiosInstance.get(`${ORDERS_ACCOUNT}/list`);
};
