import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { SendComment, sendComment, sendMessage, SendMessage } from "@/services/main/post";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";

export const sendMessageToServer = createAsyncThunk(
  "main/sendMessageToServer",
  async (data: SendMessage) => {
    const response = await sendMessage(data);
    if (response.status === 201) {
      toast.success(response.data.message, TOAST_OPTIONS);
      return response.status;
    }
  }
);

export const sendCommentToServer = createAsyncThunk(
  "main/sendCommentToServer",
  async (data: SendComment) => {
    const response = await sendComment(data);
    if (response.status === 201) {
      toast.success(response.data.message, TOAST_OPTIONS);
      return response.status;
    }
  }
);

const mainSlice = createSlice({
  name: "main",
  initialState: {},
  reducers: {},

  extraReducers: (builder) => {},
});

export default mainSlice.reducer;
