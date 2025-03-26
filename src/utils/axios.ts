import axios, { AxiosError, AxiosInstance, AxiosResponse } from "axios";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";
import store from "@/redux/store";
import { getRefreshTokenFromServer } from "@/redux/slice/AuthSlice";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: "http://localhost:3001/",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => config,
  (error: AxiosError) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    const errorMessage =
      (error.response && error.response.data) || error.message;

    if (error.response.status === 404) {
      toast.error(errorMessage.message, TOAST_OPTIONS);
    } else if (error.response.status === 400) {
      toast.error(errorMessage.message, TOAST_OPTIONS);
      return Promise.reject(errorMessage);
    } else if (error.response.status === 401) {
      store.dispatch(getRefreshTokenFromServer());
    } else {
      toast.error(errorMessage.message, TOAST_OPTIONS);
    }

    return Promise.reject(errorMessage);
  },
);

export default axiosInstance;
