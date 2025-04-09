import axiosInstance from "@/utils/axios";
import { ADMIN_USER } from "@/services/endPoints";

export const banUser = async (id: string) => {
  return await axiosInstance.put(`${ADMIN_USER}/ban/${id}`);
};

export const orderStatus = async ({
  id,
  status,
}: {
  id: string;
  status: string;
}) => {
  return await axiosInstance.put(`${ADMIN_USER}/order/status/${id}`, {
    status,
  });
};
