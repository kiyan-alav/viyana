import axiosInstance from "@/utils/axios";
import { ADMIN_MESSAGE } from "@/services/endPoints";

export const deleteMessage = async function (id: string) {
  return await axiosInstance.delete(`${ADMIN_MESSAGE}/${id}`);
};
