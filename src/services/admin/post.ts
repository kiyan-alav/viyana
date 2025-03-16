import axiosInstance from "@/utils/axios";
import { ADMIN_BANNER } from "@/services/endPoints";

export const createNewBanner = async function (data: FormData) {
  return await axiosInstance.post(`${ADMIN_BANNER}/new`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
