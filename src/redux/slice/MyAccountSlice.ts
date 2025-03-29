import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { changePassword, ChangePasswordParams } from "@/services/myAccount/put";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";
import {
  changeAccountInfo,
  ChangeAccountInfoParams,
} from "@/services/myAccount/patch";
import { getMeFromServer } from "./AuthSlice";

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
  async (data: ChangeAccountInfoParams, {dispatch}) => {
    const response = await changeAccountInfo(data);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getMeFromServer())
    }
  }
);

const myAccountSlice = createSlice({
  name: "myAccount",
  initialState: {},
  reducers: {},

  extraReducers: (builder) => {},
});

export default myAccountSlice.reducer;
