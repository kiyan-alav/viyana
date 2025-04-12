import axiosInstance from "@/utils/axios";
import {
  COMMENT,
  LOGIN_USER,
  LOGOUT_USER,
  MESSAGE,
  ORDER,
  REGISTER_USER,
} from "../endPoints";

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

export type SendMessage = {
  sender: string;
  email: string;
  title: string;
  text: string;
};

export type SendComment = {
  rate: number;
  commentBody: string;
  email: string;
  productId: string;
};

export type ApplyOrder = {
  items: { product: string; quantity: number }[];
};

export const loginUser = async function (data: LoginUser) {
  return await axiosInstance.post(LOGIN_USER, data);
};

export const logoutUser = async function () {
  return await axiosInstance.post(LOGOUT_USER);
};

export const registerNewUser = async function (data: RegisterUser) {
  return await axiosInstance.post(REGISTER_USER, data);
};

export const sendMessage = async function (data: SendMessage) {
  return await axiosInstance.post(MESSAGE, data);
};

export const sendComment = async function (data: SendComment) {
  return await axiosInstance.post(COMMENT, data);
};

export const applyOrder = async function (data: ApplyOrder) {
  return await axiosInstance.post(`${ORDER}/create`, {
    items: data,
  });
};
