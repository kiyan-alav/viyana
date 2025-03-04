import axios, {AxiosError, AxiosInstance, AxiosResponse} from "axios";
import {toast} from "react-toastify";
import {TOAST_OPTIONS} from "@/utils/Toast";

const axiosInstance: AxiosInstance = axios.create({
    baseURL: "http://localhost:3002/",
    headers: {
        "Content-Type": "application/json",
    },
});

axiosInstance.interceptors.request.use(
    (config) => config,
    (error: AxiosError) => Promise.reject(error)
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
            toast.error(errorMessage.message, TOAST_OPTIONS);
        } else {
            toast.error(errorMessage.message, TOAST_OPTIONS);
        }

        return Promise.reject(errorMessage);
    }
);

export default axiosInstance;
