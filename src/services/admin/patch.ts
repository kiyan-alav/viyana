import axiosInstance from "@/utils/axios";
import {
  ADMIN_CATEGORY,
  ADMIN_COMMENT,
  ADMIN_PRODUCT,
} from "@/services/endPoints";

export const editProduct = async function (id: string, data: FormData) {
  return await axiosInstance.patch(`${ADMIN_PRODUCT}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const editCategory = async function (id: string, data: FormData) {
  return await axiosInstance.patch(`${ADMIN_CATEGORY}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const acceptComment = async function (id: string) {
  return await axiosInstance.patch(`${ADMIN_COMMENT}/${id}/accept`);
};

export const rejectComment = async function (id: string) {
  return await axiosInstance.patch(`${ADMIN_COMMENT}/${id}/reject`);
};

// export const editBanner = async function (id: string, data: FormData) {
//   return await axiosInstance.patch(`${ADMIN_BANNER}/${id}`, data, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });
// };
