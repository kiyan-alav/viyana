import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { changePassword, ChangePasswordParams } from "@/services/myAccount/put";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";
import {
  changeAccountInfo,
  ChangeAccountInfoParams,
} from "@/services/myAccount/patch";
import { getMeFromServer } from "./AuthSlice";
import { getOrderList } from "@/services/myAccount/get";
import { OrderData } from "@/redux/slice/types/myAccount.types";

export const changePasswordAccountToServer = createAsyncThunk(
  "myAccount/changeAccountPasswordToServer",
  async (data: ChangePasswordParams) => {
    const response = await changePassword(data);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      return response.status;
    }
  }
);

export const changeAccountInfoToServer = createAsyncThunk(
  "myAccount/changeAccountInfoToServer",
  async (data: ChangeAccountInfoParams, { dispatch }) => {
    const response = await changeAccountInfo(data);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getMeFromServer());
    }
  }
);

export const getOrderListFromServer = createAsyncThunk(
  "myAccount/getOrderListFromServer",
  async (params?: { page?: number; limit?: number }) => {
    const response = await getOrderList(params);
    if (response.status === 200) {
      return response.data.data;
    }
  }
);

interface InitialState {
  ordersData: OrderData | null;
}

const initialState: InitialState = {
  ordersData: null,
};

const myAccountSlice = createSlice({
  name: "myAccount",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(getOrderListFromServer.fulfilled, (state, action) => {
      state.ordersData = action.payload;
    });
  },
});

export default myAccountSlice.reducer;
