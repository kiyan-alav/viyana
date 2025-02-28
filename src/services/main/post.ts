import axiosInstance from "@/utils/axios";
import { LOGIN_USER, LOGOUT_USER, REGISTER_USER } from "../endPoints";

export type LoginUser = {
  email: string;
  password: string;
};

export type RegisterUser = {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  password: string;
};

export const loginUser = async function (data: LoginUser) {
  return await axiosInstance.post(LOGIN_USER, JSON.stringify(data));
};

export const logoutUser = async function () {
  return await axiosInstance.post(LOGOUT_USER);
};

export const registerNewUser = async function (data: RegisterUser) {
  return await axiosInstance.post(REGISTER_USER, JSON.stringify(data));
};
