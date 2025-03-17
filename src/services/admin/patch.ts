import axiosInstance from "@/utils/axios";
import { ADMIN_CATEGORY } from "@/services/endPoints";
//
// export const editBanner = async function (id: string, data: FormData) {
//   return await axiosInstance.patch(`${ADMIN_BANNER}/${id}`, data, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });
// };

export const editCategory = async function (id: string, data: FormData) {
  return await axiosInstance.patch(`${ADMIN_CATEGORY}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
