import axiosInstance from "@/utils/axios";
import { ADMIN_MESSAGE } from "@/services/endPoints";

export const getMessageList = async function () {
  return await axiosInstance.get(`${ADMIN_MESSAGE}/list`);
};
