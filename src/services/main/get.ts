import axiosInstance from "@/utils/axios";
import { REFRESH_TOKEN } from "../endPoints";

// export const getMe = async function () {
//   return await axiosInstance.get(ME);
// };

export const getRefreshToken = async function () {
  return await axiosInstance.get(REFRESH_TOKEN);
};
